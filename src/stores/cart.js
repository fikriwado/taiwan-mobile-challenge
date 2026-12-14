import { defineStore } from 'pinia'
import { findItem, calcQuantity, calcTotal } from '../utils/cart'

export const useCartStore = defineStore('cart', {
  state: () => ({ items: [] }), // [{ product, quantity }]

  getters: {
    totalQuantity: (state) => calcQuantity(state.items),
    totalPrice: (state) => calcTotal(state.items),
    isEmpty: (state) => state.items.length === 0,
  },

  actions: {
    add(product) {
      const item = findItem(this.items, product.id)
      if (item) item.quantity++
      else this.items.push({ product, quantity: 1 })
    },
    increase(productId) {
      const item = findItem(this.items, productId)
      if (item) item.quantity++
    },
    // Quantity minimum 1; untuk menghilangkan item gunakan remove() (dengan konfirmasi di UI)
    decrease(productId) {
      const item = findItem(this.items, productId)
      if (item && item.quantity > 1) item.quantity--
    },
    remove(productId) {
      this.items = this.items.filter((i) => i.product.id !== productId)
    },
    clear() {
      this.items = []
    },
  },
})
