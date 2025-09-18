import { createRouter, createMemoryHistory } from "vue-router";
import index1 from "@/view/Layout/index1.vue";
import test from "@/components/test.vue";


//定义路由规则
const routes = [
    {
        path: "/",
        component: index1,
        meta: {
            breadcrumbs: [
                { label: '首页1', to: '/' }
            ]
        },
        children: [
            { path: '', component: test }
        ]
    },

]

//创建路由实例
export const router = createRouter({
    history: createMemoryHistory(),
    routes
})




