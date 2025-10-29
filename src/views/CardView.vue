<template>
  <v-container class="mt-8">
    <v-row v-if="cart.items.length" class="mt-8">
      <v-col cols="12" v-for="item in cart.items" :key="item.id" class="d-flex justify-center">
        <v-card class="pa-4 mb-4" width="800" elevation="3">
          <v-row align="center">
            <v-col cols="2">
              <v-img :src="item.image" height="80" contain />
            </v-col>

            <v-col cols="4" class="font-weight-medium">
              {{ item.title }}
            </v-col>

            <v-col cols="2" class="text-subtitle-1"> ${{ item.price }} </v-col>

            <v-col cols="2" class="d-flex align-center">
              <v-btn
                icon="mdi-minus"
                color="deep-purple-accent-4"
                variant="tonal"
                size="small"
                :disabled="item.qty === 1"
                @click="cart.decrement(item.id)"
              />
              <span class="mx-3 font-weight-bold">{{ item.qty }}</span>
              <v-btn
                color="green-accent-4"
                icon="mdi-plus"
                variant="flat"
                size="small"
                @click="cart.increment(item.id)"
              />
            </v-col>

            <v-col cols="2" class="text-right">
              <v-btn
                color="red-accent-4"
                variant="flat"
                size="small"
                @click="cart.removeFromCart(item.id)"
              >
                <v-icon start>mdi-delete</v-icon>
                Remove
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12" class="text-center mt-10">
        <v-alert type="info" border="start" elevation="2" variant="tonal">
          <v-icon>mdi-cart</v-icon> Your cart is empty
        </v-alert>
      </v-col>
    </v-row>
    <v-divider class="my-6" />

    <v-row v-if="cart.items.length" justify="end">
      <v-col cols="auto" class="text-right">
        <h3 class="mb-3">Total: ${{ cart.totalPrice }}</h3>
        <v-btn color="blue-accent-4" variant="elevated" size="large">
          <v-icon start>mdi-cart</v-icon>
          Buy now
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useCartStore } from '../stores/card'

const cart = useCartStore()
</script>
