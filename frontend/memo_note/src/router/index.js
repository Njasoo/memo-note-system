import { createRouter, createWebHashHistory } from 'vue-router';

const routes = [
    {
        path: "/",
        name: "login",
        component: () => import("../components/Login.vue")
    },
    {
        path: "/notebooks",
        name: "notebooks",
        component: () => import("../components/notebooks.vue")
    },
    {
        path: "/memos",
        name: "memos",
        component: () => import("../components/memos.vue")
    },
    {
        path: "/edit",
        name: "edit",
        component: () => import("../components/edit.vue")
    },
    {
        path: "/view",
        name: "view",
        component: () => import('../components/view.vue')
    }
]

export default createRouter({
    history: createWebHashHistory(),
    routes, //routes:routes的简化
})