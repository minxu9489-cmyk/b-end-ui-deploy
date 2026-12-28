<script setup lang="ts">
import {pic,amount,hidden,toggle,quick,user} from './model'
</script>
<template>
<section class="wallet">
<svg width="0" height="0" style="position:absolute"><clipPath id="curve" clipPathUnits="objectBoundingBox"><path d="M0 1V.184Q0 0 .06 0H.58C.604 0 .622 .043 .631 .102Q.645 .2 .68 .2H.94Q1 .2 1 .384V1Z"/></clipPath></svg>
<button class="balance" @click="$router.push('/detail')">
<img :src="pic('wallet-ip')" alt="">
<strong>总计资产</strong>
<div class="number" v-if="!hidden"><span>{{user.balance.toLocaleString('en-IN').split('.')[0]}}</span><span>.</span><small>{{amount[1]}}</small><b>{{user.currency}}</b></div><div class="number" v-else>******</div>
</button>
<button class="eye" :aria-label="hidden?'显示资产':'隐藏资产'" @click="toggle"><Icon name="eye"/></button>
<div class="quick panel"><button v-for="(title,key) in quick" :key="key" @click="$router.push('/'+key)"><img :src="pic(key)" alt="">{{title}}</button></div>
</section></template>

