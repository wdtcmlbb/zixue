

<script setup lang="ts" name="HelloWorld ">
import  { userTalkStore } from '@/store/talk'
import  { userCountStore } from '@/store/count'
import { ref,onMounted, reactive, toRefs } from 'vue'
import axios from 'axios';
import {nanoid} from 'nanoid'
import { storeToRefs } from 'pinia'
 defineProps(
  ['send','father']
)
const conuStore =userCountStore()
const {sum} = toRefs(conuStore)
const  son = ref('sonrrr')
const  bb = ref(1)
const  msg = ref(0)
const dd = ref(1)
defineExpose({bb,dd})

const talkStore = userTalkStore()
const {talklist} = storeToRefs(talkStore)

 async function gettalklist(){
  localStorage.setItem('talklist',JSON.stringify(talkStore.talklist))
  console.log(localStorage.getItem('talklist'))
  const {data} = await axios.get('https://api.uomg.com/api/rand.qinghua?format=json')
  let obj = {id:nanoid(),msg:data.content}
  talkStore.talklist.unshift(obj)
  console.log(obj)

 }
talkStore.$subscribe((mutate,state)=>{
  console.log('talkStore里面数据 发生变化',mutate,state)

  
})

</script>
<template>
  <div class="greetings">
    <div>{{ sum }}</div>
    <h1 class="green">{{ msg }}</h1>
    <button @click="send(son)"></button>
    <h3>
{{ son }}
      You’ve successfully created a project with
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
    </h3>

    <button @click="gettalklist"></button>
    <ul>
      <li v-for="talk in  talklist" :key="talk.id">
        <div>{{ talk.id }}</div>
        <div>{{ talk.msg }}</div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

.greetings h1,
.greetings h3 {
  text-align: center;
}

@media (min-width: 1024px) {
  .greetings h1,
  .greetings h3 {
    text-align: left;
  }
}
</style>
