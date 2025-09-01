
import {Module } from "vuex";
import API from "../api";
interface CounterState {
    supNUM2: number,
    opppNUM2: number,

    num2: number;
  }
  
 const astore:Module<CounterState,any > = {
    state: {
        supNUM2: 5,
        opppNUM2: 10,
        num2:50
    },
    getters: {
        ratio2(state) {
            let { supNUM2, opppNUM2 } = state,
                total = supNUM2 + opppNUM2;
            return total === 0 ? '_' : (supNUM2 / total * 100).toFixed(2) + '%';
        }
    },
    mutations: {
        change2(state, { type, step = 1 }) {
            if (type === 'sup') {
                state.supNUM2 += step;
                return;
            }
            state.opppNUM2 += step;
        },
        changenum2(state) {
            state.num2 += 10
        }
    },
    actions:{
        async changeAsync2({commit},{type, step = 1}){    
            try{
                await API.query(2000);
            }
            catch(e){}
            commit('change2',{type, step})
          
        }
    }}

    // 导出store对象，在main.ts中引入并挂载到Vue实例上，然后在组件中可以通过this.$store来访问store对象的state、getters、mutations和actions。
    export default astore