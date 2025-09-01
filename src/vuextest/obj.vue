<template>
    <div>
        <div>{{ obj1 }}</div>
        <div>{{ obj2 }}</div>
        <button @click="assign">assign</button>
        <button @click="create">create</button>
        <button @click="defineProperties">defineProperties</button>
        <button @click="entries">entries</button>
        <button @click="keys">keys</button>
        <button @click="values">values</button>
        <button @click="fromEntries">fromEntries</button>
        <button @click="freeze">freeze</button>
        <button @click="getOwnPropertyDescriptor">getOwnPropertyDescriptor</button>
        <button @click="getOwnPropertyNames">getOwnPropertyNames</button>
        <button @click="getOwnPropertySymbols">getOwnPropertySymbols</button>
        <button @click="getPrototypeOf">getPrototypeOf</button>
        <button @click="setPrototypeOf">setPrototypeOf</button>
        <button @click="groupBy">groupBy</button>
        <button @click="hasOwn">hasOwn</button>
        <button @click="is">is</button>
        <button @click="isExtensible">isExtensible</button>
        <button @click="isFrozen">isFrozen</button>
        <button @click="isSealed">isSealed</button>
         <button @click="seal">seal</button>
        <button @click="preventExtensions">preventExtensions</button>

        <div>{{ obj3 }}</div>
    </div>
</template>

<script setup lang="ts">

import { Value } from 'sass'
import { ref, reactive, toRaw, toRef } from 'vue'
let obj1 = ref({
    a: 1, b: 2
})
let obj2 = ref({
    b: 4, c: 5
})
let obj3 = ref()
const assign = () => {
    obj3.value = Object.assign(obj1.value, obj2.value)
}
const create = () => {
    const a = {
        age: '旧对象',
        bb: "新对象 "
    }
    const b = Object.create(a, { age: { value: '新对象', enumerable: true, } })

    obj3.value = b
    console.log(obj3)
}
const defineProperties = () => {
    const c = {}
    obj3.value = c
    console.log(obj3.value)
    Object.defineProperty(c, 'age', {
        value: '新对象',
        writable: true,
        enumerable: true,
        configurable: true
    })
    console.log(obj3.value)
}
const entries = () => {
    obj3.value = Object.entries({
        age: '旧对象',
        bb: "新对象 "
    })
    console.log(obj3.value[1])
}
const fromEntries = () => {
    obj3.value = Object.fromEntries([['a', 1], ['b', 2]])
    console.log(obj3.value)
}
const freeze = () => {
    obj3.value = {
        age: '旧对象',
        bb: "新对象 "
    }
    Object.freeze(obj3.value)
    obj3.value.age = '新对象2'
    console.log(obj3.value)
}
const getOwnPropertyDescriptor = () => {
    obj3.value = {
        age: '旧对象',
        bb: "新对象 "
    }
    console.log(Object.getOwnPropertyDescriptor(obj3.value, 'age'))
}
const getOwnPropertyNames = () => {
    const aa = {
        age: '旧对象',
        bb: "新对象 "
    }
    obj3.value = Object.getOwnPropertyNames(aa)
}
const getOwnPropertySymbols = () => {
    const aa = {

    }
    const a = Symbol('a')// 唯一 不共享 
    const b = Symbol.for('bdd') //全局 注册共享
    aa[a] = 'dfasf'
    aa[b] = 'dsafasdf'
    obj3.value = Object.getOwnPropertySymbols(aa)
    console.log(aa[b])
}
const getPrototypeOf = () => {
    const a = {
        age: '原型对象',
        bb: "获取原型对象 "
    }
    const b = Object.create(a, { age: { value: '新对象', enumerable: true, } })

    obj3.value = Object.getPrototypeOf(b)

}
const setPrototypeOf = () => {
    const a = {
        age: '旧对象',
        bb: "新对象 "
    }
    const c = {
        age: '新原型对象 ',
        bb: "修改原型对象  "
    }
    const b = Object.create(a, { age: { value: '新对象', enumerable: true, } })
    Object.setPrototypeOf(b, c)
    obj3.value = Object.getPrototypeOf(b)

}
const groupBy = () => {
    const a = [{ a: 1 }, { a: 2 }, { a: 3 }, { a: 4 }, { a: 5 }, { a: 6 }, { a: 7 }, { a: 8 }, { a: 9 }, { a: 10 }]
    const b = Object.groupBy(a, (item) => item.a > 5 ? 'a' : 'b')
    obj3.value = b
}
const hasOwn = () => {
    const a = {
        age: '旧对象',
        bb: "新对象 "
    }
    const b = Object.create(a, { age: { value: '新对象', enumerable: true, } })

    obj3.value = Object.hasOwn(b, 'age')

}
const is = () => {
    obj3.value = Object.is(55, 55)
}
const isExtensible = () => {
    const a = {}
    obj3.value = Object.isExtensible(Object.freeze(a))
}
const isFrozen = () => {
    const a = {}
    obj3.value = Object.isFrozen(Object.freeze(a))
}
const preventExtensions = () => {
    const a = {}
    Object.preventExtensions(a)
    Object.defineProperty(a, 'name', {
        value: '张三',
        writable: true,
        enumerable: true,
        configurable: true
    })
    obj3.value = a
}
const seal = () => {
    const a = {}
    Object.seal(a)
    Object.defineProperty(a, 'name', {
        value: '张三',
      })
    obj3.value = a
}
const isSealed = () => {
    const a = {
        name: '张三',
    }
    Object.defineProperty(a, 'name', {
        value: '张三',
        configurable: false
    })
    Object.freeze(a)
    obj3.value = Object.isSealed(a)
}
const keys = () => {
    const a = {
        name: '张三',   
        age:18
    }
    obj3.value = Object.keys(a)
}
const values = () => {
    const a = {
        name: '张三',   
        age:18
    }
    obj3.value = Object.values(a)
}
</script>

<style lang="scss" scoped>
#canvas {
    position: fixed;
    top: 0;
    left: 0;
}
</style>