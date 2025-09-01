<template>
    <div>
       <button>上传 </button>
       <input type="file"  @change="filechange">
    </div>
</template>

<script setup lang="ts">
import { ref,watch } from 'vue';
import  {cutFile} from './cutFile'

const filechange =async (e:any)=>{   
const file = e.target.files[0];
console.time('cutFile');
console.log(e.target)
const   chunks = await cutFile(file);
console.timeEnd('cutFile');
console.log(chunks)
}
</script>

<style scoped lang="sass">

</style>    
