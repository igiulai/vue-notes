import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import AddNote from '../pages/AddNote.vue'
import NoteDetails from '../pages/NoteDetails.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/add', name: 'add', component: AddNote },
  { path: '/note/:id', name: 'note-details', component: NoteDetails, props: true },
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
