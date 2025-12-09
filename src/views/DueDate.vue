<template>
  <h3>Tasks by Due Date 🗓️</h3>
  <div v-if="dueTodosSorted.length > 0">
    <ul>
      <li v-for="dueTodo in dueTodosSorted" :key="dueTodo.id" style="margin: 8px 0; border-bottom: 1px dashed #ccc; padding-bottom: 5px;">
        <span style="font-weight: bold; margin-right: 8px;">
            {{ dueTodo.isPriority ? '⭐' : '' }} {{ dueTodo.text }}
        </span>
        <span v-if="dueTodo.dueDate" :style="{ color: isOverdue(dueTodo.dueDate) ? 'red' : 'green', fontWeight: 'bold' }">
          {{ formatDate(dueTodo.dueDate) }} 
          <span v-if="isOverdue(dueTodo.dueDate)">(Terlewat!)</span>
        </span>
        <span v-else style="color: gray;">(Tidak ada Due Date)</span>

        <button @click="updateTodo({ ...dueTodo, isCompleted: true})" style="margin-left: 10px;">✅</button>
        <button @click="destroyTodo(dueTodo.id)" style="margin-left: 4px;">❌</button>
      </li>
    </ul>
  </div>
  <p v-else>Semua tugas telah diselesaikan atau tidak ada tugas yang tersisa.</p>
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  computed: {
    ...mapState(useTodos, [
      'dueTodosSorted'
    ])
  },
  methods: {
    ...mapActions(useTodos, [
      'updateTodo',
      'destroyTodo'
    ]),
    formatDate(dateString) {
      if (!dateString) return '';
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('id-ID', options);
    },
    isOverdue(dateString) {
      if (!dateString) return false;
      const today = new Date();
      today.setHours(0, 0, 0, 0); 
      const dueDate = new Date(dateString);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate < today;
    }
  }
}
</script>