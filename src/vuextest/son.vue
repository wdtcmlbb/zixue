<template>
    <div>
        <h1>{{ $parent.key }}</h1>
<button @click="add">add</button>
    </div>
</template>
<script setup lang="ts">
import { ref,defineEmits } from 'vue'
const emit = defineEmits(['e1','e2'])

const add = () => {
emit('e1',111)
emit('e2',222)
}

</script>
