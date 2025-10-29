import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
  }),

  actions: {
    addToCart(product) {
      const existing = this.items.find((i) => i.id === product.id)
      if (existing) {
        existing.qty++
      } else {
        this.items.push({ ...product, qty: 1 })
      }
    },
    removeFromCart(id) {
      this.items = this.items.filter((i) => i.id !== id)
    },

    increment(id) {
      const item = this.items.find((i) => i.id === id)
      if (item) {
        item.qty++
      }
    },

    decrement(id) {
      const item = this.items.find((i) => i.id === id)
      if (item && item.qty > 1) {
        item.qty--
      }
    },
  },

  getters: {
    totalCount: (state) => state.items.reduce((a, c) => a + c.qty, 0),
    totalPrice: (state) => state.items.reduce((a, c) => a + c.qty * c.price, 0).toFixed(2),
  },

  persist: true,
})
