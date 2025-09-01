import { createStore ,createLogger} from "vuex";
import {Module } from "vuex";
import API from "../api";
import astore  from "./a";
const env = process.env.NODE_ENV
let  plugins = [];
if (env === 'development') {
    plugins.push(createLogger())    }

 const store
 
 = createStore({
    state: {
        supNUM: 10,
        opppNUM: 10,
        num:100, // 假设这是一个需要被修改的状态，我们将其命名为
    },
    getters: {
        ratio(state) {
            let { supNUM, opppNUM } = state,
                total = supNUM + opppNUM;
            return total === 0 ? '_' : (supNUM / total * 100).toFixed(2) + '%';
        },
        getnum(state){
            return state.num+state.a.num2; // 返回num的值
        }
    },
    mutations: {
        change(state, { type, step = 1 }) {
            if (type === 'sup') {
                state.supNUM += step;
                return;
            }
            state.opppNUM += step;
        },
    },
    actions:{
        async changeAsync({commit},{type, step = 1}){    
            try{
                await API.query(2000);
            }
            catch(e){}
            commit('change',{type, step})
          
        }
    },
    modules:{
        a:{...astore,namespaced:true}
    },
    plugins
}) 

    // 导出store对象，在main.ts中引入并挂载到Vue实例上，然后在组件中可以通过this.$store来访问store对象的state、getters、mutations和actions。
    export default store