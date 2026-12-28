import {reactive,ref,computed} from 'vue'
export const user=reactive({name:'用户_A001',account:'1696790909',verified:true,balance:785677.89,currency:'元'})
export const amount=computed(()=>user.balance.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}).split('.'))
export const tabs={assets:'资产',business:'经营',clients:'客户',me:'我的'}
export const quick={'asset-management':'资产管理','rights-protection':'权益保障','income-assessment':'收益评估','smart-assistant':'智能助手'}
export const list={security:'账户与安全',withdrawal:'结算与提现',message:'消息通知',service:'帮助与客服'}
export const titles:Record<string,string>={...tabs,...quick,...list,profile:'个人资料',verify:'实名认证',apply:'提现',result:'提现结果',pending:'待结算记录',frozen:'冻结记录',detail:'资产明细',settings:'设置',notification:'消息中心'}
const images=import.meta.glob('./assets/images/*.png',{eager:true,import:'default'}) as Record<string,string>
export const pic=(key:string)=>images['./assets/images/'+key+'.png']
export const hidden=ref(localStorage.hiddenAmount==='true')
export function toggle(){hidden.value=!hidden.value;localStorage.hiddenAmount=String(hidden.value)}
export const unread=ref(localStorage.readNotice!=='yes')
export const preview=ref(new URLSearchParams(location.search).get('mode')!=='h5')

