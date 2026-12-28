<script setup lang="ts">
defineProps<{name:string}>()
const icons=import.meta.glob('./assets/icons/*.svg',{query:'?raw',import:'default',eager:true})
</script>
<template><i aria-hidden="true" v-html="icons['./assets/icons/'+name+'.svg']"/></template>
