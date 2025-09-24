import { createRouter, createWebHistory } from "vue-router";
import index1 from "@/view/Layout/index1.vue";
import test from "@/components/test.vue";
import Tes66 from "@/components/tes66.vue";
import Slider from "@/components/slider.vue";
import Continer1 from "@/components/continer1.vue";
import HomeProduct from "@/components/HomeProduct.vue";




//定义路由规则
const routes = [
    {
        path: "/index/:id",
        component: test,
        name: "蔬菜",
        params: { id: 10001 },
        meta: {
            breadcrumbs: [
                { label: '首页1', to: '/' }
            ]
        },
    },
    {
        path: "/",
        component: HomeProduct,
        name: '首页',
        meta: {
            breadcrumbs: [
                { label: '首页1', to: '/' }
            ]
        }
    },
    {
        path: "/index/:id",
        component: Tes66,
        name: '你好',
        params: { id: 10002 },
        meta: {
            breadcrumbs: [
                { label: '首页1', to: '/' }
            ]
        }
    },
    {
        path: "/index/:id",
        component: Tes66,
        name: '粮油',
        // params: { id: 10003 },
        meta: {
            breadcrumbs: [
                { label: '首页1', to: '/' }
            ]
        }
    },
    {
        path: "/index/:id",
        component: Tes66,
        name: '生鲜',
        params: { id: 10004 },
        meta: {
            breadcrumbs: [
                { label: '首页1', to: '/' }
            ]
        }
    },
    {
        path: "/index/:id",
        component: Continer1,
        params: { id: 10005 },
        meta: {
            breadcrumbs: [
                { label: '首页1', to: '/' }
            ]
        },
        children: [
            { path: '', component: Slider, name: '冻品' }
        ]
    },
    {
        path: "/index/:id",
        component: Tes66,
        name: '水果',
        params: { id: 10006 },
        meta: {
            breadcrumbs: [
                { label: '首页1', to: '/' }
            ]
        }
    },

]

//创建路由实例
export const router = createRouter({
    history: createWebHistory(),
    routes
})




