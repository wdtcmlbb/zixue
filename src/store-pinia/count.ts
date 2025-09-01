import { defineStore } from "pinia";

export const userCountStore =  defineStore('count',{
    actions:{
 increment(value: number){
    console.log('increment被调用 ',value)
    if(this.sum<50){
        this.sum+= value
    }
 }
    },
    state(){
        return{
            sum:6,
            school:'',
            address:''
        }
    },getters:{
        getSum(state){
            return state.sum*100
        },
        getSum2:state=>{
            return state.sum*200
        }, 
        getSum3():number{
            return this.sum*300
        }
    }
})
