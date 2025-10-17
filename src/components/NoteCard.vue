<template>
  <div class="note-card" @click="openNote">
    <h3>{{ note.title }}</h3>
    <p>{{ note.text.slice(0, 80) }}{{ note.text.length > 80 ? '...' : '' }}</p>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const props = defineProps({ note: Object })
const router = useRouter()
const openNote = () => router.push(`/note/${props.note.id}`)
</script>
