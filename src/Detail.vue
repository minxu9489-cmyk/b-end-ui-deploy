<script setup lang="ts">
import {money,total,format} from './funds'
import {ref} from 'vue'
import {user,hidden,amount,unread,preview,toggle} from './model'
defineProps<{id:string}>()
const emit=defineEmits(['toast'])
const value=ref<number>(), dialog=ref(false), expanded=ref(false)
function markRead(){localStorage.readNotice='yes'}
const enabled=ref(localStorage.notifications!=='off')
function notify(){enabled.value=!enabled.value;localStorage.notifications=enabled.value?'on':'off'}
const links:Record<string,Record<string,string>>={
profile:{verify:'实名认证'},security:{verify:'实名认证',settings:'设置'},message:{notification:'消息中心'},
assets:{detail:'资产详情','asset-management':'资产管理'},detail:{withdrawal:'结算与提现'},
'asset-management':{withdrawal:'结算与提现','income-assessment':'收益评估'},'rights-protection':{security:'查看账户安全',service:'联系客服'}}
const faq:Record<string,string[]>={
service:['如何查看结算记录？','进入「结算与提现」查看模拟结算信息。'],
'smart-assistant':['怎样隐藏我的资产？','在「我的」点击总计资产旁的眼睛，或在设置中隐藏金额。'],
business:['本月订单 · 12 笔','已完成 10 笔，处理中 2 笔'],clients:['张女士','本月成交 3 笔 · 最近联系于昨天']}
</script>
<template><section class="panel detail">
<p v-if="['profile','security'].includes(id)">{{user.name}} · {{user.account}}</p>
<p v-if="id==='verify'">{{user.verified?'已通过实名认证':'尚未认证'}}</p>
<p v-if="['assets','detail','asset-management','withdrawal'].includes(id)">总计资产　{{money(total)}}</p>
<p v-if="id==='rights-protection'">账户安全保障已开启</p>
<template v-if="id==='settings'"><button @click="preview=!preview">设计稿预览　{{preview?'开':'关'}}</button><button @click="toggle">隐藏资产　{{hidden?'开':'关'}}</button></template>
<button v-if="id==='message'" @click="notify">消息提醒　{{enabled?'开':'关'}}</button>
<button v-if="id==='notification'" @click="unread=false;markRead();expanded=!expanded">账户安全提醒 · {{unread?'未读':'已读'}}</button>
<p v-if="id==='notification' && expanded">请妥善保管账号信息，切勿泄露验证码。</p>
<template v-if="faq[id]"><button @click="expanded=!expanded">{{faq[id][0]}}　{{expanded?'–':'+'}}</button><p v-if="expanded">{{faq[id][1]}}</p></template>
<template v-if="id==='income-assessment'"><label>模拟年收益率（%）<input type="number" v-model.number="value" placeholder="输入收益率"></label><p>预计一年收益　{{hidden?'******':format(total*(value||0)/100)+' 元'}}</p></template>
<button v-for="(t,k) in links[id]" :key="k" @click="$router.push('/'+k)">{{t}}　›</button>
</section>
</template>
