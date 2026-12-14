import { defineStore } from 'pinia'

// Navigasi sederhana tanpa router: 'shop' | 'checkout'
export const useUiStore = defineStore('ui', {
  state: () => ({ page: 'shop', cartOpen: false }),

  actions: {
    openCart() { this.cartOpen = true },
    closeCart() { this.cartOpen = false },
    goToCheckout() {
      this.cartOpen = false
      this.page = 'checkout'
    },
    goToShop() { this.page = 'shop' },
  },
})
