<template>
  <v-app-bar app color="primary" dark>
    <v-toolbar-title> <v-icon class="mr-2">mdi-cart</v-icon>Product Catalog</v-toolbar-title>
    <v-spacer></v-spacer>
    <v-btn to="/" text>Products</v-btn>
    <v-btn to="/cart" text>
      <span class="mr-4">Cart</span>
      <v-badge :content="cartCount" color="red" />
    </v-btn>
  </v-app-bar>
</template>

<script setup>
import { useCartStore } from '../stores/card'
import { computed } from 'vue'

const cart = useCartStore()
const cartCount = computed(() => cart.totalCount)
</script>
