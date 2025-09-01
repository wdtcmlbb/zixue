<template>
    <div style="display: flex;gap:50px;">
        <div>
            <h1 class="box">father props</h1>
            <button @click="changecolor('red')">默认</button>
            <div>{{ son }}</div>

            <h1>father 自定义</h1>
            <div>{{ msg2 }}</div>
            <h1>father mitt</h1>
            <h1>father mitt</h1>

            <button @click="emitter.emit('cc', 'mitt可任意组件传值')">发送</button>
            <h1>father v-model 双向绑定 传参</h1>
            <div>{{ username }}</div>
            <div>{{ username2 }}</div>

            <!-- // 双向绑定 实现// -->
            <!-- <input type="text" v-model="username"> -->
            <!-- 响应式数据 展示数据 与输入 数据绑定 -->
            <!-- <input type="text" 
     :value="username" 
     @input="username = (<HTMLInputElement> $event.target).value">  -->
            <h1>father $refs $parent</h1>
            <button @click="getref($refs)">发送</button>

            <h1>father provied inject 组件传值 </h1>
            <div>{{ providemsg2 }}</div>

        </div>
        <!-- 给子组件绑定 时间 -->
        <SonComponent :msg="msg" :sendtofather="sendtofather" @bangding="ddd" v-model:username="username"
            v-model:username2="username2" ref="sonref">
            <!-- <div>插过去的 东西 位置 自己找slot</div> -->

            <template #s2>
                <div>具名插槽传入 </div>
            </template>

            <template v-slot:s3='{ msg3 }'>
                <div>具名作用域插槽传入{{ msg3 }}
                    数据在子组件 父组件使用并插入
                </div>
            </template>
            <template v-slot='params'>
                <div>作用域插槽传入 {{ params.msg3 }}
                    不具名 占用默认插槽 位置
                </div>
            </template>

        </SonComponent>
        <son2 ref="sonref2"></son2>
    </div>

</template>

<script setup lang="ts" name="father">
import SonComponent from './son.vue'
import Son2 from './son2.vue'
// 假设 emitter 是从项目 utils 目录下的 emitter 文件导入，若路径有误请确认文件实际位置
// 若没有此文件，需先创建 @/utils/emitter 文件
import emitter from '@/utils/emitter'
import { ref, provide, shallowRef, shallowReactive, shallowReadonly, readonly, toRaw, toRef, toRefs, markRaw, onMounted } from 'vue'
const msg = ref('父亲给的 props')
const msg2 = ref('原值')
const username = ref('')
const username2 = ref('')
const son = ref('')
const sonref: any = ref('')

const sonref2 = ref('')
const providemsg = ref('传来的')
const providemsg2 = ref('')
onMounted(() => {
console.log(sonref.value.son);
});
function sendtofather(value: string) {
    console.log(value)
    son.value = value
}
window.document.documentElement.setAttribute('data-theme', 'default')
function ddd(value: any) {
    msg2.value = value
}
function getref(value: any) {
    console.log(value)
}
defineExpose({
    msg
})
function providemethods(value: string) {
    providemsg2.value = value
}
provide('providemsg', { providemsg, providemethods })
function changecolor(value: string) {
    window.document.documentElement.setAttribute('data-theme', value)
}
</script>
<style scoped></style>
