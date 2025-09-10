<script setup lang="ts">
import { formatCurrency, slugify } from '~/utils/format'
const { products, loading, error, fetchProducts } = useProducts()

onMounted(() => {
  fetchProducts()
})
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Danh sách sản phẩm</h1>

    <div v-if="loading">⏳ Đang tải...</div>
    <div v-else-if="error" class="text-red-500">❌ {{ error }}</div>
    <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div v-for="p in products" :key="p.id" class="border rounded-xl p-4 shadow">
        <img :src="p.image" :alt="p.title" class="h-32 mx-auto object-contain" />
        <h2 class="text-lg font-semibold mt-2">{{ p.title }}</h2>
        <p class="text-gray-600">{{ formatCurrency(p.price, 'USD') }}</p>
        <NuxtLink
          :to="`/product/${slugify(p.title)}`"
          class="text-blue-500 hover:underline"
        >
          Xem chi tiết
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
