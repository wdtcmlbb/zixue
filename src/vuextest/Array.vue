<template>
    <div>
        <div>{{ arry }}</div>
        <div>{{ arry2 }}</div>
        <button @click="concat">concat</button>
        <button @click="copyWithin">copyWithin</button>

        <button @click="entries">entries</button> 
          <button @click="keys"> keys</button>
          <button @click="values"> values</button>
          <button @click="iterator"> [Symbol.iterator]</button>

        <button @click="every"> every</button>
        <button @click="fill"> fill</button>
        <button @click="filter"> filter</button>


        <button @click="forEach"> forEach</button>
        <button @click="from"> from</button>
        <button @click="fromAsync"> fromAsync</button>

        <button @click="includes"> includes</button>
        <button @click="find"> find</button>
        <button @click="findindex"> findindex</button>
        <button @click="findLastIndex"> findLastIndex</button>
        <button @click="findLast"> findLast</button>
        <button @click="indexOf"> indexOf</button>
        <button @click="lastIndexOf"> lastIndexOf</button>
        <button @click="isArray"> isArray</button>
        <button @click="join"> join</button>
     

        <button @click="map"> map</button>
        <button @click="pop"> pop</button>
        <button @click="push"> push</button>
        <button @click="reduce"> reduce</button>
        <button @click="reduceRight"> reduceRight</button>
        <button @click="reverse"> reverse</button>
        <button @click="shift"> shift</button>
        <button @click="slice"> slice</button>
        <button @click="some"> some</button>
        <button @click="sort"> sort</button>
        <button @click="splice"> splice</button>
        <button @click="toString"> toString</button>
        <button @click="toLocaleString"> toLocaleString</button>
        <button @click="unshift"> unshift</button>
        <button @click="Arrayof">Array of</button>
        <button @click="at">at</button>
        <button @click="flat">flat</button>
        <button @click="flatMap">flatMap</button>
        <button @click="withmethod">with</button>
        <div>{{ arry3 }}</div>
        <div>{{ arry4 }}</div>

    </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRaw } from 'vue'
let arry = ref<Array<number | { a: number }>>([10, 242, 30, 445, 572, 445])
let arry2 = ref<Array<number | { a: number }>>([{ a: 2 }, { a: 3 }, { a: 7 }])

let obj={
    name:'张三',
    age:18
}
console.log(Object.entries(obj))

let arry3 = ref()
let arry4 = ref()

const concat = () => {

    arry3.value = arry2.value.concat(arry.value)
}
const copyWithin = () => {
    arry3.value = arry2.value.copyWithin(0, 2)
}
const entries = () => {
    const a = arry2.value.entries()
       console.log(a)
    arry3.value = a.next()
    arry4.value = a.next()
}
const every = () => {

    arry3.value = arry.value.every((item: number) => {
        console.log(item)
        return item >= 10
    })
}
const fill = () => {
    arry3.value = arry.value.fill(99, 1, 3)
}
const filter = () => {
    arry3.value = arry.value.filter((item: number) => {
        console.log(item)
        return item > 100
    })
}
const find = () => {
    arry3.value = arry.value.find((item: number) => {
        return item > 100
    })
}
const findindex = () => {
    arry3.value = arry.value.findIndex((item: number) => {
        return item > 100
    })
}
const forEach = () => {
    let a = []
    arry.value.forEach((item: number) => {
        a.push(item + 20)
    })
    arry3.value = a
}
const from = () => {
    let a = 'asdbfadbf'
    arry3.value = Array.from(a)
}
const fromAsync = async () => {
    let a = 'asdbfadbf'
    arry3.value = await Array.from(a, (item) => {
        return item + 'bb'
    })
}
const includes = () => {
    arry3.value = arry.value.includes(10, 1)
}
const indexOf = () => {
    arry3.value = arry.value.indexOf(10)
}
const isArray = () => {
    arry3.value = Array.isArray(arry.value)
}
const join = () => {
    arry3.value = arry.value.join('')
}
const keys = () => {
    const a = arry2.value.keys()
       console.log(a)
    arry3.value = a.next()
    arry4.value = a.next()
}
const lastIndexOf = () => {
    arry3.value = arry.value.lastIndexOf(445)
}
const map = () => {
    arry3.value = arry.value.map((item: number) => {
        return item + 100
    })
}
const pop = () => {
    arry3.value = arry.value.pop()
    arry4.value = arry.value
}
const push = () => {
    arry3.value = arry.value.push(260)

}
const reduce = () => {
    arry3.value = arry.value.reduce((pre: number, cur: number) => {
        console.log(pre, cur)
        return pre + cur
    }, 50)

}
const reduceRight = () => {
    arry3.value = arry.value.reduceRight((pre: number, cur: number) => {
        console.log(pre, cur)
        return pre + cur
    }, 50)

}
const reverse = () => {
    arry3.value = arry.value.reverse()

}
const shift = () => {
    arry3.value = arry.value.shift()
    arry4.value = arry.value
}
const slice = () => {
    arry3.value = arry.value.slice(-2, -1)
    arry4.value = arry.value
}
const some = () => {

    arry3.value = arry.value.some((item: number) => {
        return item >= 450
    })
}
const sort = () => {
    arry3.value = arry.value.sort(function (a: number, b: number) { return a - b })
}
const splice = () => {
    arry3.value = arry.value.splice(1, 2, 1000, 98, 363)
}
const toString = () => {
    arry3.value = arry.value.toString()
}
const toLocaleString = () => {
    arry3.value = arry.value.toLocaleString('en-US')
}
const unshift = () => {
    arry3.value = arry.value.unshift(2, 3, 6)
}
const Arrayof = () => {
    arry3.value = Array.of('内容', '内容2', '内容3')
}
const at = () => {
    arry3.value = arry.value.at(-2)
}
const flat = () => {
    arry3.value = [1, 2, 3, [4, 5, 6, [8, 9, 6, [8, 36, 36, 98]]]]
    arry4.value = arry3.value.flat(2)
}
function a(x) {
    if (typeof x == 'number') {
        return x
    }
    else {
        return x.flatMap((b) => {
            return a(b)
        })
    }
}
const flatMap = () => {
    arry3.value = [1, 2, 3, [4, 5, 6, [8, 9, 6, [8, 36, 36, 98]]]]
    arry4.value = arry3.value.flatMap((item) => {
        return a(item)
    })
}
const withmethod = () => {

    arry3.value = arry.value.with(1, 2)
}
const  findLast=()=>{
    arry3.value = arry.value.findLast((item:number)=>{
        return item>100
    })
}
const  findLastIndex=()=>{
    arry3.value = arry.value.findLastIndex((item:number)=>{
        return item>100
    })
}
const  values=()=>{
   const a = arry2.value.values()
   console.log(a)
    arry3.value = a.next()
    arry4.value = a.next()
}
const  iterator=()=>{
   const a = arry2.value[Symbol.iterator]()
   console.log(a)
    arry3.value = a.next()
    arry4.value = a.next()
}
</script>

<style lang="scss" scoped>
#canvas {
    position: fixed;
    top: 0;
    left: 0;
}
</style>