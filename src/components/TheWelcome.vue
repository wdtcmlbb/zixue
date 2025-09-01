<script setup lang="ts">
import{reactive, ref, toRefs} from"vue"
import { storeToRefs } from 'pinia'
import WelcomeItem from './WelcomeItem.vue'
import DocumentationIcon from './icons/IconDocumentation.vue'
import  { userCountStore } from '@/store/count'

let  n =ref(1)
function add(){
  conuStore.$patch((state) => {
    state.sum = conuStore.sum+n.value
    state.school = 'dsafs'
    state.address = 'dsa'
  })
  // conuStore.increment(n.value)
}
function  minus()
{
  conuStore.sum -= n.value
}
const conuStore =userCountStore()

const {sum,school,address,getSum,getSum2,getSum3} = storeToRefs(conuStore)
console.log('!!!',toRefs(conuStore)) //不提倡 这样  所有属性 都 变成 ref对象 了 
console.log('ddd',storeToRefs(conuStore))///提倡 这样  只有存储的 store变量 变成 ref对象 了 
const a= ref(30)  
const ab= reactive({a:50}) 
const a2= ref({a:30})
ab.a=90
function as(){
  console.log(ab)
}
as()
</script>

<template>
  <WelcomeItem>
    <template #icon>
      <DocumentationIcon />
    </template>
    <template #heading>Documentation{{ ab }}</template>
<div>{{ sum }}</div>
<div>{{ school }}</div>
<div>{{ address }}</div>
<div>{{ getSum }}</div>
<div>{{ getSum2 }}</div>
<div>{{ getSum3 }}</div>
<select v-model.number="n" >
  <option  value="1">1</option>
  <option  value="2">2</option>
  <option  value="3">3</option>
</select>
<button @click="minus"></button>
<button @click="add"></button>
    Vue’s
    <a href="https://vuejs.org/" target="_blank" rel="noopener">official documentation</a>
    provides you with all information you need to get started.
  </WelcomeItem>

</template>
