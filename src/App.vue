<template>
  <!-- <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld  ref="fff"  :send="get" />
      {{ son }}

      {{ msg }}
      <button @click="get(son)"></button>
    </div>
  </header> -->

  <main>
    <!-- <TheWelcome /> -->
    <router-view :dd="msg"></router-view>
<!-- <chart></chart> -->
  </main>
</template>

<script setup lang="ts">
import {ref, reactive, onMounted, watch} from 'vue'
import chart from './chart/index.vue'
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
const fff = ref()
const msg = ref('You did it!')
const  son = ref('sonrrr111')
onMounted(()=>{
  // console.log(fff.value.bb)
})
window.document.documentElement.setAttribute('data-theme', 'default')
function get(value:string){
//  msg.value=value
 console.log(son)
}
// watch(son, (newVal: string, oldVal: string) => {
//   console.log(newVal, oldVal)
// })


</script>



<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
