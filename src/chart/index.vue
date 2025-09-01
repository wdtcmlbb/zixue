<template>
    <div>

    </div>
</template>

<script setup lang="ts">
import { connect } from 'http2';
import {ref,onMounted} from 'vue'
import { useWebSocket } from '@vueuse/core'

onMounted(()=>{
    aa()

})
  const aa=( )=>{
    const socket  = new WebSocket('ws://127.0.0.1:8080');
    socket.onopen = ()=>{
        alert('  ')
    }
    socket.onerror  = ()=>{
        alert('连接错误  ')
    }
  }
 
  

   

</script>

<style scoped>

</style>