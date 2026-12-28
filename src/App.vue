<script setup lang="ts">
import {computed,ref,watch} from 'vue'
import {useRouter,useRoute} from 'vue-router'
import {titles,tabs,preview,list} from './model'
import Home from './Home.vue'
import Finance from './Finance.vue'
import Detail from './Detail.vue'
import StatusBar from './StatusBar.vue'
const route=useRoute(), router=useRouter()
const id=computed(()=>String(route.params.id||'me'))
const drawer=ref(false),toast=ref('')
let timer:number
function show(t:string){toast.value=t;clearTimeout(timer);timer=window.setTimeout(()=>toast.value='',2000)}
watch(id,()=>{drawer.value=false;document.title=titles[id.value]||'我的'})
function back(){history.state?.back?router.back():router.replace('/')}
</script>
<template>
<main :class="{preview}">
<StatusBar v-if="preview"/>
<Home v-if="id==='me'" @drawer="drawer=true" @toast="show"/>
<template v-else><h2><button v-if="!(id in tabs)" aria-label="返回" @click="back"><Icon name="arrow"/></button>{{titles[id]}}</h2>
<Finance v-if="['withdrawal','apply','result','detail','pending','frozen'].includes(id)" :id="id" :key="$route.fullPath"/><Detail v-else :key="id" :id="id" @toast="show"/></template>
<nav v-if="id in tabs"><button v-for="(title,key) in tabs" :key="key" :class="{active:key===id}" @click="router.replace('/'+key)"><Icon :name="key"/>{{title}}</button></nav>
<footer v-if="preview"/>
<Transition><div class="mask" v-if="drawer" @click.self="drawer=false"><aside><button @click="drawer=false">关闭</button><button v-for="(text,k) in {...list,settings:'设置'}" :key="k" @click="router.push('/'+k)">{{text}}</button></aside></div></Transition>
<Transition><output v-if="toast">{{toast}}</output></Transition>
</main></template>

