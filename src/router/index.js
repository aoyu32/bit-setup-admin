import { createRouter, createWebHistory } from "vue-router";
import Layout from "../views/layout/Layout.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path:'/',
            component:Layout,
            children:[
                {
                    path:'/index',
                    
                }
            ]
        }
    ]
})

export default router