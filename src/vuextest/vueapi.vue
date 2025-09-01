<template>
    <div>
        <div id="view">

        </div>
        <h1>{{ $translate('greetings.hello') }}</h1>


        <button @click="create">createApp</button>
        <div>createSSRApp() 用于创建一个 Vue 应用实例，用于服务端渲染</div>
        <div>app.mount() 方法用于将 Vue 应用实例挂载到指定的 DOM 元素上</div>
        <button @click="unmount">unmount 取消挂载的实例</button>

        <button @click="component">component</button>
        <button @click="directive">directive</button>

        <div>use 插件</div>
        <button @click="shallowRefApi">shallowRef </button>
        <button @click="shallowRefApi2">shallowRef2 </button>
        <div :key=key>{{ state }}</div>
        <div ref="countRef">{{ state2.count }}</div>



        <div>{{ b }}</div>
        <div>{{ a }}</div>
        <div>{{ attrs.dd }}</div>


        <mycomponent></mycomponent>
        <son @e1="e1" @e2="e2"></son>
      <div   v-if="state2.count > 1">
        大于0
      </div>
    </div>
</template>
<script setup lang="ts">

import { onMounted, onUpdated, onUnmounted, onBeforeUpdate, onActivated, onDeactivated, onErrorCaptured, onServerPrefetch, onRenderTracked, onRenderTriggered, onBeforeUnmount, createApp, ref, h, resolveComponent, shallowRef, nextTick, reactive, triggerRef, effectScope, watch, onScopeDispose, getCurrentScope, onBeforeMount, useAttrs } from 'vue';

useAttrs()
const attrs = useAttrs()
console.log(son)


let a = ref()
let b = ref()
let countRef = ref()

const e1 = (num) => {

    console.log(num) // 200
    a.value = num
}
const e2 = (num) => {

    console.log(num) // 200
    b.value = num

}





import son from './son.vue'


import App2 from './app2.vue'
import mycomponent from './component.vue'

let state = shallowRef({ count: 5, a: { b: { c: 2 } } })
let state2 = reactive({ count: 1 })
let key = ref<number>(0)
defineExpose({
    key
})

let app2
const create = () => {
    app2 = createApp(App2, {
        message: 'hello vue',
    })
    app2.directive('dddd', {
        mounted(el, binding) {
            console.log(binding.value.text)
        },
    })
    app2.mount('#view')
}
const unmount = () => {
    app2.unmount()
}
const component = () => {
    app2.unmount()
    app2 = createApp(App2, {
        message: 'hello dd',
    })
    app2.component('mycomponent', mycomponent)
    app2.mount('#view')
    console.log(app2)
}
const directive = () => {
    console.log(app2)
}
const shallowRefApi = () => {
    state.value.a.b.c = state.value.a.b.c + 1
    state.value.a.b.c = state.value.a.b.c + 1
    state.value.a.b.c = state.value.a.b.c + 1
    // triggerRef(state)

    // key.value++

    // 会触发更改
    // state2.value = { count: 2 }
    // console.log(state2.value.count)
}


const shallowRefApi2 = () => {
    // state.value.count = 8
    // key.value++

    // 会触发更改
    state2.count = state2.count + 1
        console.log(countRef.value.textContent)
    nextTick(() => {
       
        console.log(countRef.value.textContent)

    })

    state2.count = state2.count + 1
    state2.count = state2.count + 1
    console.log(state2.count)
}
const scopeA = effectScope()
scopeA.run(() => {
    const aCount = ref(0) // 仅在 A 内部可见（通过闭包隔离）
    watch(aCount, val => console.log('A 内部:', val))
    aCount.value = 100
    console.log(getCurrentScope() === scopeA)

})

// 作用域 B 内的私有数据
const scopeB = effectScope()
scopeB.run(() => {
    const bCount = ref(0) // 仅在 B 内部可见
    watch(bCount, val => console.log('B 内部:', val))
    bCount.value = 100
    onScopeDispose(() => {
        console.log('B 作用域已被销毁')
    })

})
scopeB.stop()
onMounted(() => {
    console.log('挂载  ')
            console.log(countRef.value.textContent)
})

onUpdated(() => {
    console.log('更新  ')
            console.log(countRef.value.textContent)
})
onUnmounted(() => {
    console.log('卸载  ')
})
onBeforeMount(() => {
    console.log('beforeMount  ')
})
onBeforeUpdate(() => {
    console.log('beforeUpdate  ')
})
onActivated(() => {
    console.log('activated  ')
})
onDeactivated(() => {
    console.log('deactivated  ')
})
onErrorCaptured(() => {
    console.log('errorCaptured  ')
})
onServerPrefetch(() => {
    console.log('onServerPrefetch  ')
})
onRenderTracked(() => {
    console.log('onRenderTracked  ')
     
})
onRenderTriggered(() => {
    console.log('onRenderTriggered  ')
})
onBeforeUnmount(() => {
    console.log('beforeUnmount  ')
})
onUnmounted(() => {
    console.log('unmounted  ')
})
onBeforeUnmount(() => {
    console.log('beforeUnmount  ')
})
onUnmounted(() => {
    console.log('unmounted  ')
})
onBeforeUnmount(() => {
    console.log('beforeUnmount  ')
})
onUnmounted(() => {
    console.log('unmounted  ')
})
onBeforeUnmount(() => {
    console.log('beforeUnmount  ')
})
onUnmounted(() => {
    console.log('unmounted  ')
})


</script>