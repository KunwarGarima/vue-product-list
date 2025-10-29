<template>
  <v-container class="mt-8">
    <v-row justify="center" v-if="loading" class="mt-8">
      <v-col cols="auto" class="text-center">
        <v-progress-circular indeterminate color="primary" size="64" />
        <p class="mt-2 text-subtitle-2">Loading products...</p>
      </v-col>
    </v-row>
    <v-row justify="center" v-else-if="!productStore.filteredProducts.length" class="mt-8">
      <v-col>
        <v-alert type="info" border="start" variant="tonal" class="pa-6 text-center">
          No products found
        </v-alert>
      </v-col>
    </v-row>
    <template v-else>
      <v-row class="mt-8">
        <v-col cols="12" md="4" lg="3">
          <v-select
            label="Filter by Category"
            :items="productStore.categories"
            v-model="productStore.selectedCategory"
            clearable
          />
        </v-col>
      </v-row>

      <v-row class="mt-8">
        <v-col v-for="product in paginationProducts" :key="product.id" cols="12" sm="6" md="4">
          <v-card>
            <v-img :src="product.image" height="200px" />
            <v-card-title>{{ product.title }}</v-card-title>
            <v-card-subtitle>${{ product.price }}</v-card-subtitle>
            <v-card-actions>
              <v-btn color="primary" @click="addToCart(product)"> Add to Cart </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>

      <v-row justify="center" class="mt-6">
        <v-pagination
          v-model="currentPage"
          :length="totalPages"
          total-visible="5"
          rounded="circle"
          color="primary"
        />
      </v-row>
    </template>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/card'

const productStore = useProductStore()
const cartStore = useCartStore()

const currentPage = ref(1)
const itemsPerPage = 6
const loading = ref(true)
const loadProducts = async () => {
  loading.value = true
  await productStore.fetchProducts()
  loading.value = false
}
onMounted(loadProducts)

watch(
  () => productStore.selectedCategory,
  () => {
    currentPage.value = 1
  },
)

const totalPages = computed(() => Math.ceil(productStore.filteredProducts.length / itemsPerPage))

const paginationProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return productStore.filteredProducts.slice(start, end)
})

const addToCart = (product) => {
  cartStore.addToCart(product)
}
</script>
