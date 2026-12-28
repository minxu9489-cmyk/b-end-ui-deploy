import {computed,ref,watch} from 'vue'
import {hidden,user} from './model'
const params=new URLSearchParams(location.search)
export const original=params.get('mode')==='original'
export const scenario=params.get('demo')||'normal'
export const expanded=ref(false)
export const format=(cents:number)=>(Math.round(cents)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
export const money=(n:number)=>hidden.value?'******':format(n)
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('private',document.hidden))
export type Order={id:number,cents:number,fee:number,bank:string,state:string,seen?:boolean}
const key='mockOrders:'+scenario
export const orders=ref<Order[]>(JSON.parse(localStorage.getItem(key)||'[]'))
watch(orders,v=>localStorage.setItem(key,JSON.stringify(v)),{deep:true,flush:'sync'})
window.addEventListener('storage',e=>{
 if(e.key===key) orders.value=JSON.parse(e.newValue||'[]')
})
const initial=scenario==='zero'?0:Math.round(user.balance*100)
export const pending=['all','zero'].includes(scenario)?0:scenario==='locked'?76000000:20000000
export const frozen=['all','zero'].includes(scenario)?0:2567789
const sum=(state:string)=>orders.value.reduce((n,o)=>n+(o.state===state?o.cents:0),0)
export const total=computed(()=>initial-sum('已到账'))
export const held=computed(()=>sum('处理中'))
export const available=computed(()=>total.value-pending-frozen-held.value)
export const unknown=computed(()=>orders.value.find(o=>o.state==='待确认'))
export const statusText=computed(()=>{
 if(unknown.value)return '结果待确认'
 const count=orders.value.filter(o=>o.state==='处理中').length
 if(count)return count+' 笔处理中'
 return orders.value.find(o=>!o.seen)?.state||''
})
export const loading=ref(true),error=ref(''),time=ref('')
let first=true
export async function refresh(){
 loading.value=true
 await new Promise(r=>setTimeout(r,450))
 error.value=first && ['error','partial'].includes(scenario)?scenario:''
 first=false
 if(!error.value) time.value=new Date().toTimeString().slice(0,5)
 loading.value=false
}
refresh()
export const blocked=computed(()=>loading.value?'正在更新':error.value?'请重新加载资产':unknown.value?'请先查询上笔申请':!user.verified?'请先实名认证':available.value<=0?'暂无可提现资金':'')
export const types={pending:{name:'待结算',value:pending,desc:'订单收入尚未结算。结算完成后，款项转入可提现余额。'},frozen:{name:'冻结',value:frozen,desc:'订单售后审核中，相关款项暂时冻结。审核结束后按处理结果解除冻结。'}}
