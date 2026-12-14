<script setup>
import { useNotificationStore } from '../../stores/notifications'
import Toast from './Toast.vue'

const notifications = useNotificationStore()
</script>

<template>
  <div class="fixed top-4 right-4 z-[70] flex flex-col gap-2">
    <Toast v-for="n in notifications.items" :key="n.id" :type="n.type">{{ n.message }}</Toast>
  </div>
</template>
