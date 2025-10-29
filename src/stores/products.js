import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
    error: null,
    categories: [],
    selectedCategory: 'all',
  }),

  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json()
        this.products = data
        console.log('data', data)
        const cardsCategory = data
          .map((item) => item.category)
          .filter((cat, index, arr) => arr.indexOf(cat) === index)

        this.categories = ['all', ...cardsCategory]
      } catch (err) {
        this.error = 'Failed to load products'
      } finally {
        this.loading = false
      }
    },
  },

  getters: {
    filteredProducts: (state) => {
      if (state.selectedCategory === 'all') return state.products
      return state.products.filter((p) => p.category === state.selectedCategory)
    },
  },
})
