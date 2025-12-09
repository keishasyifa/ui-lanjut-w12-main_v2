// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

import Todo from '@/views/Todo.vue'
import Completed from '@/views/Completed.vue'
// NEW IMPORTS
import Priority from '@/views/Priority.vue'
import DueDate from '@/views/DueDate.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Todo },
    { path: '/completed', component: Completed },
    // NEW ROUTES
    { path: '/priority', component: Priority },
    { path: '/due-date', component: DueDate }
  ]
})

export default router