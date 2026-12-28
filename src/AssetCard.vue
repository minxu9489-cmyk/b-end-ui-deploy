<script setup lang="ts">
import {ref} from 'vue'
import {pic,hidden,toggle,quick,user} from './model'
import {expanded,types,money,total,available,loading,error,refresh,time,statusText,held,unknown} from './funds'
import Sheet from './Sheet.vue'
const emit=defineEmits(['toast'])
const info=ref<keyof typeof types>()
async function reload(){await refresh();if(!error.value)emit('toast','刷新成功')}
</script>
<template>
<section class="wallet">
<div class="fund">
<img :src="pic('wallet-ip')" alt="">
<div class="caption">总资产（元）<button class="privacy" :class="{off:hidden}" :aria-label="hidden?'显示资产':'隐藏资产'" @click="toggle"><Icon name="eye"/></button>
<button @click="$router.push('/detail')">资产明细 ›</button></div>
<div v-if="loading&&!time" class="skeleton"></div>
<div v-else-if="error==='error'" class="failure">暂无法获取资产</div>
<button v-else class="sum" :key="String(hidden)" @click="$router.push('/detail')">{{money(total)}}</button>
<div class="cash"><div>可提现金额（元）
<div class="sub" :key="String(hidden)">{{loading&&!time?'…':error?'暂无法获取':money(available)}}</div></div>
<button v-if="error" @click="reload">重新加载</button>
<button v-else :disabled="loading||!available" @click="$router.push(unknown?'/withdrawal':user.verified?'/apply':'/verify')">{{unknown?'查询结果':available?'提现':'暂不可提现'}}</button></div>
<p v-if="error==='partial'">部分资产信息更新失败</p>
<button v-if="statusText" class="progress" @click="$router.push('/withdrawal')">{{statusText}}　查看进度 ›</button>
<template v-if="!error && time">
<div class="breakdown" :class="{open:expanded}" :inert="!expanded"><div>
<div class="line" v-for="(item,k) in types" :key="k"><button @click="info=k">{{item.name}}金额 ⓘ</button><button @click="$router.push('/'+k)">{{money(item.value)}}　›</button></div>
<div class="line" v-if="held">提现处理中 <span>{{money(held)}}</span></div>
<p v-if="!total">暂无资产，结算后可提现</p><p v-else-if="available===total">全部资产可提现</p>
<button :disabled="loading" @click="reload">{{loading?'更新中…':'数据更新于 '+time+'　↻'}}</button>
</div></div>
<button class="fold" :aria-expanded="expanded" @click="expanded=!expanded">{{expanded?'收起资产构成':available?'查看资产构成':'查看不可提现原因'}} <span>⌄</span></button>
</template>
</div>
<div class="quick panel"><button v-for="(title,key) in quick" :key="key" @click="$router.push('/'+key)"><img :src="pic(key)" alt="">{{title}}</button></div>
</section>
<Transition name="sheet"><Sheet v-if="info" @close="info=undefined"><h3>什么是{{types[info].name}}金额？</h3><p>{{types[info].desc}}</p><p>当前金额（元）　{{money(types[info].value)}}</p><button class="primary" @click="$router.push('/'+info)">查看{{types[info].name}}记录</button></Sheet></Transition>
</template>
