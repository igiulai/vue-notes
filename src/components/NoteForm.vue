<template>
  <form @submit.prevent="handleSubmit">
    <input v-model="title" placeholder="Заголовок" />
    <textarea v-model="text" rows="6" placeholder="Текст заметки"></textarea>
    <button type="submit">Сохранить</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
const emit = defineEmits(['save'])
const title = ref('')
const text = ref('')

const handleSubmit = () => {
  if (!title.value || !text.value) return alert('Заполните все поля!')
  emit('save', { title: title.value, text: text.value })
}
</script>
