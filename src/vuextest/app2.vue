<template>
<div v-dddd="{text:'ddd'}">
 app实力

      <button @click="shallowRefApi2">shallowRef2 </button>
{{ message }}
<mycomponent></mycomponent>

<div>{{ state2.count }}</div>


</div>
</template>
<script setup lang="ts">
import { text } from 'stream/consumers';
import { reactive,shallowRef ,triggerRef,useAttrs} from 'vue'



useAttrs()
const attrs = useAttrs()
console.log(attrs.dd)
let state2 = shallowRef({ count: 5 ,a:{b:{c:2}}})

const shallowRefApi2 = () => {

state2.value.count = 2

}


defineProps({
    message: {
        type: String,
        default: ''
    },
})


</script>