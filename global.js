import { createApp } from 'vue';
import i18nPlugin from './src/vuextest/plugin'




export default  function global (app) {
    //全局注册
app.component("Title", {})

//全局自定义指令
app.directive("")

//使用插件 
app.use(i18nPlugin,{
     greetings: {
    hello: 'Bonjour!'
  }
})

//全局混入   类似于vue2的mixins   vue3内有混入
app.mixin({})
//全局配置  类似于vue2的vue.property  this.$API
// app.config.globalProperties ={
//     // Since the 'API' is not found, we can initialize it as an empty object for now.
//     // You may need to import the actual 'API' object later.
//     $API: {},
// }


}