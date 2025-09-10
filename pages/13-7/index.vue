<template>
  <div class="p-6 max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">🛠️ Lesson 13.7 - Utils trong Nuxt.js 3</h1>
    
    <div class="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
      <h2 class="text-xl font-semibold mb-2">📝 Khái niệm</h2>
      <p class="text-gray-700">
        Trong <strong>Nuxt 3</strong>, <code class="bg-gray-200 px-2 py-1 rounded">utils</code> 
        chứa các <strong>hàm helper thuần túy</strong>, không phụ thuộc reactive system của Vue.
        Khác với <strong>composables</strong> (chứa logic reactive).
      </p>
    </div>

    <div class="grid md:grid-cols-2 gap-6 mb-8">
      <div class="border rounded-lg p-6 shadow-sm">
        <h3 class="text-xl font-semibold mb-3 text-green-600">✅ Utils dùng khi:</h3>
        <ul class="space-y-2 text-gray-700">
          <li>• Hàm thuần (pure function)</li>
          <li>• Không cần reactive</li>
          <li>• Xử lý dữ liệu (format, tính toán)</li>
          <li>• Dùng nhiều chỗ</li>
        </ul>
      </div>

      <div class="border rounded-lg p-6 shadow-sm">
        <h3 class="text-xl font-semibold mb-3 text-blue-600">🎯 Composables dùng khi:</h3>
        <ul class="space-y-2 text-gray-700">
          <li>• Cần ref, reactive, watch</li>
          <li>• Dùng useFetch, useState</li>
          <li>• Chia sẻ logic reactive</li>
          <li>• Business logic phức tạp</li>
        </ul>
      </div>
    </div>

    <div class="bg-gray-50 p-6 rounded-lg mb-6">
      <h3 class="text-xl font-semibold mb-4">📂 Cấu trúc thư mục utils/</h3>
      <div class="bg-gray-800 text-green-400 p-4 rounded font-mono text-sm">
        <div>/utils</div>
        <div>&nbsp;├─ format.ts</div>
        <div>&nbsp;├─ math.ts</div>
        <div>&nbsp;└─ string.ts</div>
      </div>
    </div>

    <div class="grid md:grid-cols-2 gap-6 mb-8">
      <div class="bg-white border rounded-lg p-4">
        <h4 class="font-semibold mb-3">🔹 Ví dụ utils/format.ts:</h4>
        <pre class="bg-gray-100 p-3 rounded text-sm overflow-x-auto"><code>// utils/format.ts
export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value)
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}</code></pre>
      </div>

      <div class="bg-white border rounded-lg p-4">
        <h4 class="font-semibold mb-3">🔹 Cách sử dụng:</h4>
        <pre class="bg-gray-100 p-3 rounded text-sm overflow-x-auto"><code>&lt;script setup&gt;
import { formatCurrency, slugify } from '~/utils/format'

const price = formatCurrency(1999)
const slug = slugify('Hello World!')
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;Giá: &#123;&#123; price &#125;&#125;&lt;/p&gt;
    &lt;p&gt;Slug: &#123;&#123; slug &#125;&#125;&lt;/p&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
      </div>
    </div>

    <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
      <h3 class="font-semibold mb-2">⚡ Auto-import trong Nuxt 3:</h3>
      <p class="text-gray-700">
        Nuxt 3 tự động import các file trong <code class="bg-gray-200 px-2 py-1 rounded">utils/</code>, 
        nên bạn không cần import thủ công trong component!
      </p>
    </div>

    <div class="flex gap-4 mt-8">
      <NuxtLink 
        to="/13-7a" 
        class="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
      >
        🚀 Xem Demo Thực Tế (13.7a)
      </NuxtLink>
      
      <NuxtLink 
        to="/" 
        class="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
      >
        ← Quay lại trang chủ
      </NuxtLink>
    </div>
  </div>
</template>
