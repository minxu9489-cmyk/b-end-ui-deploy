<script setup lang="ts">
import Original from './Original.vue'
import {original,statusText} from './funds'
import AssetCard from './AssetCard.vue'
import {user,pic,list,unread} from './model'
const emit=defineEmits(['drawer','toast'])
async function copy(){
 try{await navigator.clipboard.writeText(user.account);emit('toast','复制成功')}
 catch{emit('toast','复制失败，请手动复制 '+user.account)}
}
</script>
<template>
<div class="tools"><button aria-label="消息中心" :class="{dot:unread}" @click="$router.push('/notification')"><Icon name="notification"/></button>
<button aria-label="设置" @click="$router.push('/settings')"><Icon name="settings"/></button>
<button aria-label="菜单" @click="emit('drawer')"><Icon name="menu"/></button></div>
<div class="profile">
<button class="person" @click="$router.push('/profile')"><img :src="pic('avatar')" alt=""><Icon name="arrow"/></button>
<div class="info"><button @click="$router.push('/profile')">{{user.name}}</button><button class="badge" @click="$router.push('/verify')">{{user.verified?'实名认证':'未认证'}}</button>
<div class="account"><button @click="$router.push('/profile')">账号: {{user.account}}</button><button aria-label="复制账号" @click="copy"><Icon name="copy"/></button></div></div>
</div>
<Original v-if="original"/><AssetCard v-else @toast="emit('toast',$event)"/>
<section class="panel list"><button v-for="(title,key) in list" :key="key" @click="$router.push('/'+key)"><Icon :name="key"/>{{title}}<small v-if="key==='withdrawal' && !original">{{statusText}}</small><Icon name="arrow"/></button></section>
</template>

