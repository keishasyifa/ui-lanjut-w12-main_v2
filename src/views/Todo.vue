<template>
  <h3>To-Do ⏳</h3>
  <form @submit.prevent="submitTodo">
    <input v-model="todo.text" type="text" name="text" placeholder="Nama tugas" style="width: 250px; margin-right: 8px;" />
    <input v-model="todo.dueDate" type="date" name="dueDate" style="margin-right: 8px;" />
    
    <button :disabled="!todo.text" type="submit" style="margin: 0 8px;">Add</button>
  </form>
  <div>
    <ul>
      <li v-for="pendingTodo in pendingTodos" :key="pendingTodo.id" style="margin: 8px 0">
        
        <button @click="togglePriority(pendingTodo.id)" style="margin: 0 4px;">
          {{ pendingTodo.isPriority ? '⭐' : '☆' }}
        </button>
        
        <span style="margin: 0 8px;">{{ pendingTodo.text }}</span>
        
        <span v-if="pendingTodo.dueDate" style="font-size: 0.8em; color: gray; margin-right: 8px;">
          ({{ formatDate(pendingTodo.dueDate) }})
        </span>

        <button @click="updateTodo({ ...pendingTodo, isCompleted: true})" style="margin: 0 4px;">✅</button>
        <button @click="destroyTodo(pendingTodo.id)">❌</button>
      </li>
    </ul>
  </div>
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  data: () => ({
    todo: {
      id: null,
      text: null,
      isCompleted: false,
      isPriority: false, 
      dueDate: null      
    }
  }),
  computed: {
    ...mapState(useTodos, [
      'pendingTodos', 
      'completedTodos'
    ])
  },
  methods: {
    ...mapActions(useTodos, [
      'storeTodo', 
      'updateTodo',
      'destroyTodo',
      'togglePriority' 
    ]),
    submitTodo() {
      this.storeTodo(this.todo)
      this.todo.text = null
      this.todo.dueDate = null
    },
    formatDate(dateString) {
      if (!dateString) return 'No Date';
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('id-ID', options);
    }
  }
}
</script>