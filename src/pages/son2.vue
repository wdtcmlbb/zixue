<template>
    <div>
        <h1>son props</h1>
        <div>{{ msg }}</div>
<button @click="sendtofather(son)">发送</button>
        <h1>son 自定义</h1>
        <div>{{ msg2 }}</div>
        <button @click="emit('bangding','emit传值')">发送</button> 

        <h1>son mitt</h1>
        <div>{{ msg3 }}</div>
        <h1>son  v-model 双向绑定 传参</h1>
      <input type="text" :value="username"
      @input="emit('update:username',($event.target as HTMLInputElement).value)">
      <input type="text" :value="username2"
      @input="emit('update:username2',($event.target as HTMLInputElement).value)">
    </div>

    <h1>son  子prop不接受的 用$attrs 接收</h1>
    <div>{{ $attrs }}</div>
</template>

<script setup lang="ts" name="son">
import {ref,onUnmounted } from 'vue'
import emitter from '@/utils/emitter'

const son = ref('props传值 ') 
const msg2 = ref('原值')
const msg3 = ref('')
defineProps(['msg','sendtofather','username','username2'])
defineExpose({
    son,msg2,msg3
})  

const emit=defineEmits(['bangding','update:username','update:username2'])

emitter.on('cc',(value:any)=>{
    msg3.value = value
})  
onUnmounted(()=>{ // 卸载组件时 移除事件    
    emitter.off('cc')
})
</script>
<style scoped>

</style>
