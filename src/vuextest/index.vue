<template>
    <div>
        <div>支持人分数{{ supNUM }}</div>
        <div>反对人分数{{ opppNUM }}</div>
        <div>{{ ratio }}</div>
        <div>{{ num }}</div>
        <div>A模块支持人分数{{ supNUM2 }}</div>
        <div>A模块反对人分数{{ opppNUM2 }}</div>
        <div>A模块{{ ratio2 }}</div>
        <button @click="handleClick('sup')">支持 </button> <button @click="handleClick('opp')">反对 </button>
        <div><button @click="handleClick2('sup')">支持 </button> <button @click="handleClick2('opp')">反对 </button><button
                @click="handleClick3()">支持 </button></div>

        <div>
            <input type="text" v-model="prompt">
            <button @click="handleClick5(prompt)">调用openai</button>
        </div>
        <ul>
            <li v-for="item in list" :key="item">{{ item.content }}</li>
        </ul>
        <canvas id="canvas"></canvas>

        <div id="button">d'd'dddd</div>
        <div>{{ prompt2 }}</div>
        <div>{{ prompt3 }}</div>
        <router-link to="/Array">
            数组方法
        </router-link>
          <router-link to="/obj">
            对象方法
        </router-link>
          <router-link to="/vueapi">
         vuepai
        </router-link>
        <button @click="prompt2[1].name = 'dd'">调用openai</button>
    </div>

    <div>{{ age }}</div>
    <div>{{ newage }}</div>
    <input type="text" v-model="newage">
</template>

<script setup lang="ts">
import { toRefs, ref, watch, nextTick, onMounted, watchEffect, reactive, toRaw, computed } from 'vue';
import { useStore } from 'vuex';
import { openai, openai2 } from '../api/index2'
// import * as fs from 'fs';
const store = useStore()
console.log(store)
let prompt = ref('蟹堡王员工第一条')
let prompt2 = ref([
    { name: 'dsfd', age: 18 }, { name: 'dsfd', age: 18 }
])
let prompt3 = reactive([
    { name: 'dsfd', age: 18 }, { name: 'dsfd', age: 18 }, {

        list: [{ a: 18 }], name: 'ddd'
    }


])
let age = ref(16)
let newage = computed({
    get() {
        return +age.value + 1
    },
    set(value) {
        age.value = value
    }
}

)
let list = ref([])
let ratio = toRefs(store.getters).ratio;
let num = toRefs(store.getters).getnum;
let ratio2 = toRefs(store.getters)["a/ratio2"];
let { supNUM, opppNUM } = toRefs(store.state)
let { supNUM2, opppNUM2 } = toRefs(store.state.a)


const handleClick = (type) => {
    // 调用 Vuex 中的 action 方法
    if (type === 'sup') {
        store.commit('change', { type, step: 10 });
        return
    }
    let res = store.dispatch('changeAsync', { type, step: 2 });
    console.log(res)
};
const handleClick2 = (type) => {
    // 调用 Vuex 中的 action 方法
    if (type === 'sup') {
        store.commit('a/change2', { type, step: 10 });
        return
    }
    let res = store.dispatch('a/changeAsync2', { type, step: 2 });
    console.log(res)
};
const handleClick3 = () => {
    store.commit('a/changenum2');
}

function func() {

    let a = 1
    console.log('dd')
    console.log(a)
    return function () {
        a++;
        console.log(a)
    }
}
var  f= func()
f()


async function handleClick4(params) {
    const decoder = new TextDecoder('utf-8');
    openai2(params).then(response => {

        list.value.push(
            {
                name: 'robt',
                content: ''
            })
        const reader = response.body.getReader();
        console.log(reader.read().then())
        // 读取数据
        return reader.read().then(function process({ done, value }) {
            if (done) {
                console.log('Stream finished');
                return;
            }
            const text = decoder.decode(value);
            if (JSON.parse(text.trim().substring(5)).choices[0].delta.content == null || JSON.parse(text.trim().substring(5)) == '[DONE]') {

                return;
            }
            console.log(text);
            list.value[list.value.length - 1].content += JSON.parse(text.trim().substring(5)).choices[0].delta.content;



            // 读取下一段数据
            return reader.read().then(process);
        });

    }

    )
}

async function handleClick5(params) {
    openai(params).then(response => {
        const fs = require('fs');
        const readStream = fs.createReadStream(response.data);
        readStream.on('data', (chunk) => {
            console.log(chunk)
        });
    })
}

onMounted(() => {
    nextTick(() => {
        // 在这里访问对象
        const canvas = document.getElementById('canvas') as HTMLCanvasElement;
        const button = document.getElementById('button');
        console.log(button)
        // button.addEventListener('click', function() {
        //     console.log('点击了')

        // });
        const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;

        // canvas.width = window.innerWidth;
        // canvas.height = window.innerHeight;
        console.log(ctx)
        button.addEventListener('click', function () {
            console.log('点击了')
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(canvas, 0, 0);
            const imgData = canvas.toDataURL();
            console.log(imgData);
        });
    });


    watch(prompt2, (newVal, oldVal) => {
        console.log(newVal)
        console.log(prompt2)
    }
        , { immediate: true, deep: true });

    watch(prompt3, (newVal, oldVal) => {
        console.log(newVal)
        console.log(prompt3)
        console.log(toRaw(prompt3))
    }
        , { immediate: true, deep: true });
    watchEffect(() => {
        console.log(prompt2.value[1])
    })

})

// watch(list.value, () => nextTick());
</script>

<style lang="scss" scoped>
#canvas {
    position: fixed;
    top: 0;
    left: 0;
}
</style>