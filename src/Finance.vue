<script setup lang="ts">
import {computed,ref} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import {orders,scenario,money,format,available,total,types,held,blocked,refresh,error,unknown,loading} from './funds'
import Sheet from './Sheet.vue'
const props=defineProps<{id:string}>()
const router=useRouter(),route=useRoute()
const banks=['招商银行（8888）','建设银行（6628）']
const bank=ref(banks[0]),input=ref(''),confirm=ref(false),busy=ref(false),notice=ref('')
const cents=computed(()=>Math.round(Number(input.value)*100))
const fee=computed(()=>bank.value===banks[0]?0:100)
const invalid=computed(()=>{
 if(blocked.value)return blocked.value
 if(!input.value)return ''
 if(!/^\d+(\.\d{1,2})?$/.test(input.value)||cents.value<=0)return '请输入正数，最多保留两位小数'
 if(cents.value>available.value)return '输入金额超过可提现余额'
 if(cents.value<=fee.value)return '金额需大于手续费'
 return ''
})
const rows=computed(()=>({'到账账户':bank.value,'提现金额':'¥'+format(cents.value),'手续费':'¥'+format(fee.value),'实际到账':'¥'+format(cents.value-fee.value),'预计到账':bank.value===banks[0]?'当日':'次日'}))
const record=computed(()=>orders.value.find(o=>o.id===Number(route.query.order)))
const type=types[props.id as keyof typeof types]
let snapshot=0
function next(){
 if(invalid.value||!input.value)return
 notice.value=''
 snapshot=available.value
 confirm.value=true
}
async function submit(){
 if(busy.value)return
 if(invalid.value||available.value!==snapshot){confirm.value=false;notice.value='余额已变化，请重新核对';return}
 busy.value=true
 const id=Date.now()
 const state=scenario==='fail'?'提现失败':scenario==='timeout'?'待确认':'处理中'
 orders.value.unshift({id,bank:bank.value,fee:fee.value,cents:cents.value,state:'待确认'})
 await new Promise(r=>setTimeout(r,900))
 const saved=orders.value.find(o=>o.id===id)
 if(saved?.state==='待确认')saved.state=state
 if(route.params.id==='apply')router.replace('/result?order='+id)
}
function query(){
 const o=record.value
 if(!o)return
 if(o.state==='待确认')o.state='处理中'
 else if(o.state==='处理中')o.state=scenario==='return'?'已退回':'已到账'
 else o.seen=true
}
</script>
<template>
<section class="panel finance">
<small>本地模拟 · 不发生真实交易</small>
<template v-if="id==='apply'">
<button class="link" @click="router.push('/withdrawal')">提现记录 ›</button>
<p>到账账户 <select v-model="bank" aria-label="到账账户"><option v-for="b in banks" :key="b">{{b}}</option></select></p>
<label>提现金额（元）<input inputmode="decimal" v-model.trim="input" placeholder="0.00" @input="notice=''"></label>
<p role="alert" v-if="invalid||notice">{{invalid||notice}}</p>
<div class="line">可提现 {{error||loading?'—':format(available)}}<button class="link" :disabled="!!blocked" @click="input=(available/100).toFixed(2);notice=''">{{cents>available?'使用最大金额':'全部提现'}}</button></div>
<p>手续费　¥{{format(fee)}}</p><p>预计到账金额　{{invalid||!input?'—':'¥'+format(cents-fee)}}</p><p>预计到账时间　{{rows.预计到账}}</p>
<button v-if="error" class="primary" @click="refresh">重新加载</button>
<button v-else-if="unknown" class="primary" @click="router.push('/withdrawal')">查询进度</button>
<button v-else class="primary" :disabled="!input||!!invalid||busy" @click="next">下一步</button>
<Transition name="sheet"><Sheet :locked="busy" v-if="confirm" @close="!busy&&(confirm=false)">
<template v-if="busy"><h3>正在提交提现申请</h3>请勿重复提交<button class="primary" disabled>提交中…</button></template>
<template v-else><h3>确认提现信息</h3>
<div v-for="(v,k) in rows" :key="k" class="line">{{k}}<span>{{v}}</span></div>
<div class="line"><button @click="confirm=false">返回修改</button><button class="primary" style="width:60%" @click="submit">确认提现</button></div></template>
</Sheet></Transition>
</template>
<template v-else-if="id==='result' && record">
<h3>{{record.state==='提现失败'?'提现申请失败':record.state==='处理中'?'提现申请已提交':record.state==='待确认'?'正在确认提交结果':record.state}}</h3>
<p>{{record.bank}}</p><p>申请金额　¥{{money(record.cents)}}</p><p>手续费　¥{{money(record.fee)}}</p>
<p>当前状态　{{record.state}}</p>
<template v-if="record.state==='提现失败'"><p>银行通道暂不可用，请更换账户或联系客服。</p><button class="link" @click="router.replace('/apply')">重新确认金额</button>　<button @click="router.push('/service')">联系客服</button></template>
<p v-if="record.state==='已退回'">银行未能入账，额度已恢复。</p>
<p v-if="record.state==='待确认'">暂时无法确认申请状态，请先查询，避免重复提交。</p>
<p v-if="record.state==='已到账'">实际到账　¥{{money(record.cents-record.fee)}}</p>
<button class="primary" @click="query" v-if="!record.seen">{{record.state==='待确认'?'查询结果':record.state==='处理中'?'查看进度':'我知道了'}}</button>
<button class="link" @click="router.replace('/me')">返回我的</button>
</template>
<template v-else-if="type"><h3>{{type.name}}金额　{{money(type.value)}}</h3><p>{{type.value?type.desc:'暂无记录'}}</p><p v-if="type.value">订单 A001　{{type.name}}中</p></template>
<template v-else>
<h3 v-if="id==='detail'">总资产（元）　{{error==='error'||loading?'—':money(total)}}</h3>
<p>可提现（元）　{{error||loading?'—':money(available)}}</p>
<p v-if="held">提现处理中　{{money(held)}}</p>
<button class="line" v-for="(t,k) in types" :key="k" @click="router.push('/'+k)">{{t.name}}记录 <span>{{money(t.value)}} ›</span></button>
<button class="primary" v-if="error" @click="refresh">重新加载</button>
<button class="primary" v-else :disabled="!!blocked&&!unknown" @click="router.push(unknown?'/result?order='+unknown.id:'/apply')">{{blocked||'提现'}}</button>
<template v-if="id==='detail'"><h3>资金流水（元）</h3><div class="line">期初可用余额 <span>{{money(available+held+orders.filter(o=>o.state==='已到账').reduce((s,o)=>s+o.cents,0))}}</span></div></template><h3>提现记录</h3><p v-if="!orders.length">暂无提现申请</p>
<button class="line" v-for="o in orders" :key="o.id" @click="router.push('/result?order='+o.id)"><span>{{money(o.cents)}}<br><small>{{new Date(o.id).toLocaleString()}}</small></span>{{o.state}} ›</button>
</template>
</section></template>


