<script setup lang="ts">
import {onMounted,onUnmounted,ref} from 'vue'
defineProps<{locked?:boolean}>()
const emit=defineEmits(['close'])
const sheet=ref<HTMLDialogElement>()
let y=0
onMounted(()=>sheet.value?.showModal())
onUnmounted(()=>sheet.value?.close())
</script>
<template><dialog ref="sheet" @cancel.prevent="emit('close')" @click.self="emit('close')">
<section @touchstart="y=$event.touches[0].clientY" @touchend="($event.changedTouches[0].clientY-y>65)&&emit('close')">
<button class="close" v-if="!locked" aria-label="关闭" @click="emit('close')">×</button>
<slot/>
</section></dialog></template>

