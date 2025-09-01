import './assets/main.css'
import './assets/index.scss'
import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router/index'
import global from '../global'
import store from './store'

const app = createApp(App)
const pinia = createPinia()
app.use(store)



app.use(pinia)
app.use(router)
global(app)

app.mount('#app')
import mycomponent from './vuextest/component.vue'
app.component('mycomponent', mycomponent)
console.log(app)