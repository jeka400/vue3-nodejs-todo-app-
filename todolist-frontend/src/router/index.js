import { createRouter, createWebHashHistory } from "vue-router";
import TheWelcomeView from '../views/TheWelcomeView.vue';
import TodoView from '../views/TodoView.vue';

const routes = [
    { path: '/', component: TheWelcomeView },
    { path: '/todo-app', component: TodoView }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router;