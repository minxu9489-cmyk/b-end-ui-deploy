import {createApp} from 'vue'
import {createRouter,createWebHashHistory} from 'vue-router'
import App from './App.vue'
import Icon from './Icon.vue'
import './style.css'
const router=createRouter({history:createWebHashHistory(),routes:[{path:'/:id?',component:App}],scrollBehavior:(_to,_from,saved)=>saved||{top:0}})
createApp(App).component('Icon',Icon).use(router).mount('#app')

import './funds.css'
