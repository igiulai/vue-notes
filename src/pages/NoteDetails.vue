<template>
  <div class="container">
    <h1>{{ note?.title }}</h1>
    <p>{{ note?.text }}</p>
    <button @click="goHome">Назад</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const notes = ref(JSON.parse(localStorage.getItem('notes') || '[]'))
const note = notes.value.find(n => n.id == route.params.id)

const goHome = () => router.push('/')
</script>
