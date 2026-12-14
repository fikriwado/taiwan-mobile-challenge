import { defineStore } from 'pinia'

const DURATION = 2000
let nextId = 1

export const useNotificationStore = defineStore('notifications', {
  state: () => ({ items: [] }), // [{ id, message, type }]

  actions: {
    push(message, type = 'success') {
      const id = nextId++
      this.items.push({ id, message, type })
      setTimeout(() => this.dismiss(id), DURATION)
    },
    dismiss(id) {
      this.items = this.items.filter((n) => n.id !== id)
    },
  },
})
