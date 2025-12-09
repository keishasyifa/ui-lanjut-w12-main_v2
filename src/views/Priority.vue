<template>
  <h3>Priority Tasks 🌟 (Sorted by Due Date)</h3>
  <div v-if="priorityTodos.length > 0">
    <ul>
      <li v-for="priorityTodo in priorityTodos" :key="priorityTodo.id" style="margin: 8px 0; border: 1px solid #ff0000; padding: 5px; border-radius: 5px;">
        <button @click="togglePriority(priorityTodo.id)" style="margin: 0 4px;">
          ⭐
        </button>
        <span style="font-weight: bold; margin-right: 8px;">{{ priorityTodo.text }}</span>
        <span v-if="priorityTodo.dueDate" style="font-size: 0.8em; color: #555;">Due: {{ formatDate(priorityTodo.dueDate) }}</span>
        
        <button @click="updateTodo({ ...priorityTodo, isCompleted: true})" style="margin-left: 10px;">✅</button>
        <button @click="destroyTodo(priorityTodo.id)" style="margin-left: 4px;">❌</button>
      </li>
    </ul>
  </div>
  <p v-else>Tidak ada tugas Prioritas saat ini. Tandai dengan ⭐ di halaman Todo.</p>
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  computed: {
    ...mapState(useTodos, [
      'priorityTodos'
    ])
  },
  methods: {
    ...mapActions(useTodos, [
      'updateTodo',
      'destroyTodo',
      'togglePriority'
    ]),
    formatDate(dateString) {
      if (!dateString) return 'No Date';
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('id-ID', options);
    }
  }
}
</script>