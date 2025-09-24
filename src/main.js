// import './assets/main.css'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/src/index.scss'
import { router } from './router/router.js'
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import App from './App.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { imgLazy } from './utils/imgLazy.js'


const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component) //注册全局组件，通过它注册的组件，可以在整个应用中的任意模版中直接使用，无需再单独导入
}

//定义自定义全局指令,懒加载!
app.directive('img-lazy', imgLazy())

//注册路由插件
app.use(router)

//注册element-plus组件
app.use(ElementPlus, { size: 'small', zIndex: 3000 })


app.mount('#app')
