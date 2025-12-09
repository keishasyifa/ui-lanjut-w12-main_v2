// src/stores/todos.js
import { defineStore } from "pinia"

export const useTodos = defineStore('useTodos', {
  state: () => ({
    nextId: 0,
    todos: [],
  }),
  getters: {
    pendingTodos: (state) => {
      return state.todos
        .filter(todo => !todo.isCompleted)
        .sort((a, b) => {
          if (!a.dueDate) return 1
          if (!b.dueDate) return -1
          return new Date(a.dueDate) - new Date(b.dueDate)
        })
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.isCompleted)
    },

    priorityTodos: (state) => {
      return state.todos
        .filter(todo => !todo.isCompleted && todo.isPriority)
        .sort((a, b) => {
          if (!a.dueDate) return 1
          if (!b.dueDate) return -1
          return new Date(a.dueDate) - new Date(b.dueDate)
        })
    },

    dueTodosSorted: (state) => {
      return state.todos
        .filter(todo => !todo.isCompleted)
        .sort((a, b) => {
          if (!a.dueDate) return 1 
          if (!b.dueDate) return -1 
          return new Date(a.dueDate) - new Date(b.dueDate) 
        })
    }
  },
  actions: {
    storeTodo(payload) {
      this.todos.push({ 
        id: this.nextId++, 
        text: payload.text, 
        isCompleted: false,
        isPriority: payload.isPriority || false,
        dueDate: payload.dueDate || null         
      })
    },
    updateTodo(payload) {
      const index = this.todos.findIndex(item => item.id == payload.id)
      if (index != -1) {
        this.todos[index] = { 
            ...this.todos[index], 
            text: payload.text, 
            isCompleted: payload.isCompleted, 
            isPriority: payload.isPriority, 
            dueDate: payload.dueDate
        }
      }
    },
    togglePriority(id) {
      const index = this.todos.findIndex(item => item.id == id)
      if (index != -1) {
        this.todos[index].isPriority = !this.todos[index].isPriority
      }
    },
    destroyTodo(id) {
      const index = this.todos.findIndex(item => item.id == id)

      if (index > -1 && index < this.todos.length) {
        this.todos.splice(index, 1)
      }
    }
  },
})