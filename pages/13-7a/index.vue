<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6">📚 Lesson 13.7a - Utils & Composables Demo</h1>
    
    <div class="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
      <h2 class="text-xl font-semibold mb-2">🎯 Mục tiêu</h2>
      <p class="text-gray-700">
        Demo kết hợp <code class="bg-gray-200 px-2 py-1 rounded">utils</code> và 
        <code class="bg-gray-200 px-2 py-1 rounded">composables</code> để thấy rõ cách sử dụng trong Nuxt 3.
      </p>
    </div>

    <div class="grid md:grid-cols-2 gap-6">
      <div class="border rounded-lg p-6 shadow-sm">
        <h3 class="text-xl font-semibold mb-3">🔧 Utils</h3>
        <ul class="space-y-2 text-gray-700">
          <li>• <code>formatCurrency()</code> - Format tiền tệ</li>
          <li>• <code>slugify()</code> - Tạo slug từ text</li>
        </ul>
        <p class="text-sm text-gray-600 mt-3">
          Utils là các function helper thuần, không có reactive state.
        </p>
      </div>

      <div class="border rounded-lg p-6 shadow-sm">
        <h3 class="text-xl font-semibold mb-3">🎯 Composables</h3>
        <ul class="space-y-2 text-gray-700">
          <li>• <code>useProducts()</code> - Quản lý state & fetch API</li>
          <li>• Reactive: products, loading, error</li>
          <li>• Method: fetchProducts()</li>
        </ul>
        <p class="text-sm text-gray-600 mt-3">
          Composables có reactive state và business logic.
        </p>
      </div>
    </div>

    <div class="mt-8">
      <NuxtLink 
        to="/13-7a/products" 
        class="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
      >
        🚀 Xem Demo Products
      </NuxtLink>
    </div>

    <div class="mt-8 bg-gray-50 p-4 rounded-lg">
      <h3 class="font-semibold mb-2">📂 Cấu trúc files:</h3>
      <div class="text-sm font-mono text-gray-700">
        <div>📁 /utils/format.ts</div>
        <div>📁 /composables/useProducts.ts</div>
        <div>📁 /pages/13-7a/products.vue</div>
        <div>📁 /pages/product/[slug].vue</div>
      </div>
    </div>
  </div>
</template>
