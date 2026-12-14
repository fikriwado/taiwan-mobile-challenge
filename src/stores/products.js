import { defineStore } from 'pinia'
import { products } from '../data/products'
import { filterByKeyword } from '../utils/search'
import { wait } from '../utils/wait'

export const useProductStore = defineStore('products', {
  state: () => ({ items: [], loading: false, keyword: '' }),

  getters: {
    filtered: (state) => filterByKeyword(state.items, state.keyword),
  },

  actions: {
    // Simulasi API call seperti pada sample (delay 1.5 detik)
    async load(delay = 1500) {
      this.loading = true
      await wait(delay)
      this.items = products
      this.loading = false
    },
  },
})
