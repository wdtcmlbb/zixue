<template>
    <div>
        <h1>URL测试</h1>
    </div>
</template>

<script setup lang="ts" name="urltest">

import { ref, reactive } from 'vue';
const urls = reactive<string[]>([]);  // 指定类型为 string[]
for (let i = 1; i < 10; i++) {
    urls[i] = `https://jsonplaceholder.typicode.com/todos/${i}`;  // 直接赋值
}

//并发请求

function aa(urls: Array<string>, max: number) {
    return new Promise((resolve) => {
        const result: any[] = [];
        let count = 0;
        let index = 1;

        async function fetchData() {
            if (index === urls.length) {
                return;
            }
            const url = urls[index];
            index++;
            try {

                const res = await fetch(url)
                    .then(response => response.json())
                    .then(json => console.log(json))

                result[index] = res;
            } catch (error) {
                result[index] = error;
            } finally {
                count++;
                if (count === urls.length) {
                    resolve(result)
                }

                fetchData()
            }

        }
        const times = Math.min(max, urls.length)
        for (let i = 0; i < times; i++) {

            fetchData()

        }
    })
}

aa(urls, 3)


//节流函数
function throttle(fn: Function, delay: number) {
    let timer: any = null;
    return function (this: any, ...args: any[]) {  // 添加 this 类型注解
        const now = Date.now();
        
        if (timer === null || now - timer > delay) {
            timer = now;
            return fn.apply(this, args);
        }
    };
}

function cc(abc:number,bcd:string) {

    console.log(abc,bcd)
}
//节流函数2
// function throttle(fn: Function, delay: number) {
//    var timer:any;
//     return function (this: any, ...args: any[]) {  
//         if(!timer){
//            timer = setTimeout(() => {
//             fn.apply(this, args);
//             timer = null;
//         }, delay);
        
//         }else{
//             return
//         }
        
      
//     };
// }
function Debounce(fn: Function, delay: number) {
   var timer:any;
   let count = 0;
    return function (this: any, ...args: any[]) {  
       
       clearTimeout(timer)
       
         timer = setTimeout(() => {
            fn.apply(this, args);
             count++;
            console.log(count)
        }, delay);
        
      
          
      
    };
}

const log = throttle(cc, 1000)  // 包装在箭头函数中
log(2,'ddd')
  // 直接调用，不需要传参数
setTimeout(() => {  
    log(2,'ddd')
}, 500)


//函数防抖 
const log2 = Debounce(cc,10)  // 包装在箭头函数中
log2(4,'ddd')

log2(4,'ddd')

log2(4,'ddd')
log2(4,'ddd')
log2(4,'ddd')
log2(4,'ddd')
log2(4,'ddd')
log2(4,'ddd')
log2(4,'ddd')
log2(4,'ddd')
log2(4,'ddd')

log2(4,'ddd')             


  // 直接调用，不需要传参数
  let obj1 = {a: 1, b: {c: 2}};
let obj2 = {...obj1};
obj1.b.c = 3;
console.log(obj2.b.c); // 3

for (var i = 0; i < 3; i++) {
    function a(i:number){
 return setTimeout(() => {
   console.log(i)
}, 0)

 }
a(i)
}

class A{
    name: string;
    height: number;
    constructor(name: string,height:number) {
        this.name = name;
        this.height = 170;
    }
    sayHello() {  
        console.log( `sdfsdf${this.name}`)
    }
}   

class C extends  A{
    age: string;

    constructor(age: string,name:string,height:number) { 
        super(name,height);
        this.age = age;
    }
    
}  



const xsa = new C('ddd','dddd',170)  
console.log()
console.log(Object.getPrototypeOf(xsa))




// function Person(this:any, name: string) {
//     this.name = name;
// }
// Person.prototype.sayHello = function(name: string) {
//     console.log(name);
// }

// const person1 = new (Person as any)('John');
// const person2 = new (Person as any)('Jane');
// console.log(Person.arguments)
// person1.sayHello('John');
// person2.sayHello();

// function myTag(strings:any, ...values: any[]) {
//     let result = '';
//     for (let i = 0; i < values.length; i++) {
//         result += strings[i] + values[i].toUpperCase();
//     }
//     result += strings[strings.length - 1];
//     return result;
// }
// const name = 'Bob';
// const age = 25;
// const message = myTag`My name is ${name} and I'm ${age} years old.`;
// console.log(message); 
const array = [10, 20, 30];
for (const element of array) {
  console.log(element); 
}
for (const index in array) {
  console.log(index); 
}

// 对象遍历
const obj = { a: 1, b: 2, c: 3 };
for (const value of Object.values(obj)) {
  console.log(value); 
}
for (const key in obj) {
  console.log(key); 
}




function curry(fn:Function) {
    return function curried(this:any,...args:any[]) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
      
        } else {
            return function (this:any,...nextArgs:any[]) {
                return curried.apply(this, args.concat(nextArgs));
            };
        }
    };
}

function add(x:number, y:number) {
    return x + y;
}

const curriedAdd = curry(add);
console.log(curriedAdd(3,5));







</script>























<style scoped lang="sass"></style>
