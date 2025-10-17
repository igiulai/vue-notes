<template>
  <div class="container">
    <h1>📒 Мои заметки</h1>
    <button @click="goToAdd">Добавить заметку</button>

    <div v-if="notes.length" style="margin-top: 20px;">
      <NoteCard v-for="note in notes" :key="note.id" :note="note" />
    </div>
    <p v-else style="margin-top: 20px;">Нет заметок</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NoteCard from '../components/NoteCard.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const notes = ref(JSON.parse(localStorage.getItem('notes') || '[]'))

const goToAdd = () => router.push('/add')
</script>
