import { createRouter, createMemoryHistory } from "vue-router";
import login from "@/view/login/login.vue";
import index1 from "@/view/Layout/index1.vue";
import test from "@/components/test.vue";

//定义路由规则
const routes = [
    { path: "/", component: index1, children: [{ path: '', component: test }] },
    { path: "/login/:id", component: login, children: [{ path: 'user', component: test }] }
]

//创建路由实例
export const router = createRouter({
    history: createMemoryHistory(),
    routes
})




