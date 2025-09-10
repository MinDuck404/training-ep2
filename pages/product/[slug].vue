<script setup lang="ts">
const route = useRoute()
const productSlug = route.params.slug

// Fetch lại product từ API theo slug
const { data: product, pending } = await useFetch(`https://fakestoreapi.com/products`)

// Tìm product theo slug (giả sử)
const currentProduct = computed(() => {
  if (!product.value) return null
  return (product.value as any[]).find(p => {
    const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    return slug === productSlug
  })
})
</script>

<template>
  <div class="p-6">
    <NuxtLink to="/13-7a/products" class="text-blue-500 hover:underline mb-4 inline-block">
      ← Quay lại danh sách
    </NuxtLink>
    
    <div v-if="pending">⏳ Đang tải...</div>
    <div v-else-if="!currentProduct" class="text-red-500">❌ Không tìm thấy sản phẩm</div>
    <div v-else class="max-w-2xl">
      <div class="grid md:grid-cols-2 gap-6">
        <img :src="currentProduct.image" :alt="currentProduct.title" class="w-full max-w-md mx-auto" />
        <div>
          <h1 class="text-3xl font-bold mb-4">{{ currentProduct.title }}</h1>
          <p class="text-2xl text-green-600 font-semibold mb-4">${{ currentProduct.price }}</p>
          <p class="text-gray-700 mb-4">{{ currentProduct.description }}</p>
          <div class="bg-gray-100 p-4 rounded-lg">
            <p><strong>Danh mục:</strong> {{ currentProduct.category }}</p>
            <p><strong>Đánh giá:</strong> {{ currentProduct.rating?.rate }}/5 ({{ currentProduct.rating?.count }} reviews)</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
