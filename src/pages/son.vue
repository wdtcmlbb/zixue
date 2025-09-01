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

    <h1>son  refs</h1>
    <button @click="getparent($parent)">发送</button> 

    <h1>son  provied inject</h1>
    <div>{{ providemsg.providemsg.value }}</div>
    <button @click="providemsg.providemethods('传回的')">发送</button> 

    <h1>son  默认插槽</h1>
    <slot></slot>

    <h1>son  具名插槽</h1>
    <slot name="s2"></slot>

    
    <h1>son  具名作用插槽</h1>
    <slot name="s3" :msg3="msg3"></slot>
    <h1>son  作用插槽</h1>
    <slot :msg3="msg3"></slot>

</template>

<script setup lang="ts" name="son">
import {ref,onUnmounted, inject } from 'vue'
import emitter from '@/utils/emitter'


const son = ref('props传值 ') 
const msg2 = ref('原值')
const msg3 = ref('ddd')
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
function getparent($parent) {
    console.log($parent.msg)
}
const providemsg = inject('providemsg',{providemsg:ref(''),providemethods:(x:string)=>{}})
</script>
<style scoped>

</style>
