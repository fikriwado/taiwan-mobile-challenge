<script setup>
import { useUiStore } from './stores/ui'
import ShopPage from './pages/ShopPage.vue'
import CheckoutPage from './pages/CheckoutPage.vue'
import ToastList from './components/ui/ToastList.vue'

const ui = useUiStore()
</script>

<template>
  <div class="mx-auto min-h-screen max-w-300 bg-surface p-2.5 md:p-5">
    <ShopPage v-if="ui.page === 'shop'" />
    <CheckoutPage v-else />
    <ToastList />
  </div>
</template>
