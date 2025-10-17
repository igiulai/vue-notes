<template>
  <div class="container">
    <h1>Добавить заметку</h1>
    <NoteForm @save="addNote" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import NoteForm from '../components/NoteForm.vue'

const router = useRouter()
const notes = ref(JSON.parse(localStorage.getItem('notes') || '[]'))

const addNote = (newNote) => {
  notes.value.push({ ...newNote, id: Date.now() })
  localStorage.setItem('notes', JSON.stringify(notes.value))
  router.push('/')
}
</script>
