<script setup>
const route = useRoute()
const slug = route.params.slug

// Mock data cho blog posts (thông thường sẽ fetch từ API hoặc CMS)
const blogData = {
  'nuxt-js-basic': {
    title: 'Nuxt.js Cơ Bản',
    content: `
      <h2>🚀 Giới thiệu về Nuxt.js</h2>
      <p>Nuxt.js là một framework mạnh mẽ được xây dựng trên Vue.js, giúp bạn tạo ra các ứng dụng web hiện đại với nhiều tính năng tuyệt vời.</p>
      
      <h3>✨ Các tính năng chính:</h3>
      <ul>
        <li><strong>Server-Side Rendering (SSR)</strong> - Tăng SEO và performance</li>
        <li><strong>Auto-routing</strong> - Tự động tạo routes từ thư mục pages/</li>
        <li><strong>Component auto-import</strong> - Import components tự động</li>
        <li><strong>Built-in CSS support</strong> - Hỗ trợ CSS, SCSS, Less...</li>
        <li><strong>TypeScript support</strong> - Hỗ trợ TypeScript out-of-the-box</li>
      </ul>

      <h3>🏗️ Cấu trúc thư mục:</h3>
      <pre><code>my-nuxt-app/
├── assets/          # CSS, images, fonts
├── components/      # Vue components
├── layouts/         # Layout files
├── pages/          # Page components (auto-routing)
├── plugins/        # Plugins
├── public/         # Static files
└── nuxt.config.ts  # Configuration file</code></pre>

      <p>Với Nuxt.js, bạn có thể tập trung vào việc phát triển ứng dụng mà không cần lo lắng về cấu hình phức tạp!</p>
    `,
    author: 'Dev Team',
    date: '2024-01-15',
    category: 'tutorial',
    tags: ['nuxt', 'vue', 'basic'],
    readTime: '5 phút đọc'
  },
  'vue-composition-api': {
    title: 'Vue Composition API',
    content: `
      <h2>🔥 Vue Composition API là gì?</h2>
      <p>Composition API là một tập hợp các API mới trong Vue 3, cho phép bạn tổ chức logic component một cách linh hoạt hơn.</p>
      
      <h3>📝 Ví dụ cơ bản:</h3>
      <pre><code>&lt;script setup&gt;
import { ref, computed, onMounted } from 'vue'

// Reactive state
const count = ref(0)
const message = ref('Hello Vue 3!')

// Computed property
const doubleCount = computed(() => count.value * 2)

// Methods
const increment = () => {
  count.value++
}

// Lifecycle
onMounted(() => {
  console.log('Component mounted!')
})
&lt;/script&gt;</code></pre>

      <h3>🎯 Ưu điểm của Composition API:</h3>
      <ul>
        <li><strong>Better Logic Reuse</strong> - Tái sử dụng logic dễ dàng hơn</li>
        <li><strong>Better TypeScript Support</strong> - Type inference tốt hơn</li>
        <li><strong>More Flexible</strong> - Tổ chức code linh hoạt hơn</li>
        <li><strong>Smaller Bundle Size</strong> - Tree-shaking hiệu quả hơn</li>
      </ul>

      <p>Composition API giúp bạn viết code Vue.js một cách hiệu quả và dễ bảo trì hơn!</p>
    `,
    author: 'Vue Expert',
    date: '2024-01-10',
    category: 'programming',
    tags: ['vue', 'composition-api', 'advanced'],
    readTime: '8 phút đọc'
  },
  'typescript-guide': {
    title: 'TypeScript Căn Bản',
    content: `
      <h2>💎 TypeScript - JavaScript với Types</h2>
      <p>TypeScript là một superset của JavaScript, thêm static type checking để giúp bạn viết code an toàn hơn.</p>
      
      <h3>🏁 Bắt đầu nhanh:</h3>
      <pre><code>// Basic types
let name: string = "John"
let age: number = 30
let isStudent: boolean = true

// Array types
let numbers: number[] = [1, 2, 3]
let names: Array&lt;string&gt; = ["Alice", "Bob"]

// Object types
interface User {
  id: number
  name: string
  email?: string  // optional property
}

const user: User = {
  id: 1,
  name: "John Doe"
}</code></pre>

      <h3>🚀 Advanced Types:</h3>
      <pre><code>// Union types
type Status = "loading" | "success" | "error"

// Generic types
function identity&lt;T&gt;(arg: T): T {
  return arg
}

// Utility types
type PartialUser = Partial&lt;User&gt;
type RequiredUser = Required&lt;User&gt;</code></pre>

      <h3>✅ Lợi ích của TypeScript:</h3>
      <ul>
        <li><strong>Static Type Checking</strong> - Phát hiện lỗi sớm</li>
        <li><strong>Better IDE Support</strong> - Autocomplete và refactoring</li>
        <li><strong>Self-documenting Code</strong> - Types như documentation</li>
        <li><strong>Easier Refactoring</strong> - Refactor code an toàn hơn</li>
      </ul>
    `,
    author: 'TS Master',
    date: '2024-01-05',
    category: 'technology',
    tags: ['typescript', 'javascript', 'programming'],
    readTime: '12 phút đọc'
  },
  'ssr-vs-spa': {
    title: 'SSR vs SPA - So Sánh',
    content: `
      <h2>⚖️ SSR vs SPA - Chọn gì cho dự án của bạn?</h2>
      <p>Hiểu rõ sự khác biệt giữa Server-Side Rendering và Single Page Application để đưa ra quyết định đúng.</p>
      
      <h3>🌐 Server-Side Rendering (SSR):</h3>
      <div class="comparison-section">
        <h4>✅ Ưu điểm:</h4>
        <ul>
          <li>SEO tuyệt vời - Content được render sẵn</li>
          <li>First Contentful Paint nhanh</li>
          <li>Tốt cho low-end devices</li>
          <li>Social media sharing tốt hơn</li>
        </ul>
        
        <h4>❌ Nhược điểm:</h4>
        <ul>
          <li>Server load cao hơn</li>
          <li>Time to Interactive chậm hơn</li>
          <li>Complexity trong development</li>
          <li>Caching phức tạp hơn</li>
        </ul>
      </div>

      <h3>📱 Single Page Application (SPA):</h3>
      <div class="comparison-section">
        <h4>✅ Ưu điểm:</h4>
        <ul>
          <li>User experience mượt mà</li>
          <li>Navigation nhanh sau lần load đầu</li>
          <li>Development đơn giản hơn</li>
          <li>Tách biệt frontend/backend</li>
        </ul>
        
        <h4>❌ Nhược điểm:</h4>
        <ul>
          <li>SEO khó khăn hơn</li>
          <li>Initial load time chậm</li>
          <li>JavaScript dependency</li>
          <li>Memory leaks potential</li>
        </ul>
      </div>

      <h3>🎯 Khi nào dùng gì?</h3>
      <table class="comparison-table">
        <tr>
          <th>Dự án</th>
          <th>Khuyến nghị</th>
        </tr>
        <tr>
          <td>Blog, News, E-commerce</td>
          <td>SSR (SEO quan trọng)</td>
        </tr>
        <tr>
          <td>Dashboard, Admin panel</td>
          <td>SPA (UX quan trọng hơn SEO)</td>
        </tr>
        <tr>
          <td>Marketing site</td>
          <td>SSR hoặc Static Generation</td>
        </tr>
        <tr>
          <td>Web app phức tạp</td>
          <td>Hybrid (SSR + SPA)</td>
        </tr>
      </table>
    `,
    author: 'Web Architect',
    date: '2024-01-01',
    category: 'technology',
    tags: ['ssr', 'spa', 'performance'],
    readTime: '10 phút đọc'
  }
}

// Lấy data cho post hiện tại
const post = blogData[slug]

// Nếu không tìm thấy post, redirect hoặc show 404
if (!post) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Blog post not found'
  })
}

// Meta tags cho SEO
useHead({
  title: post.title,
  meta: [
    { name: 'description', content: post.content.substring(0, 160) },
    { name: 'author', content: post.author }
  ]
})

// Related posts
const relatedPosts = Object.entries(blogData)
  .filter(([key]) => key !== slug)
  .slice(0, 3)
  .map(([key, data]) => ({ slug: key, ...data }))
</script>

<template>
  <article class="blog-post">
    <!-- Header -->
    <header class="post-header">
      <div class="breadcrumb">
        <NuxtLink to="/13-example">Bài 13</NuxtLink>
        <span>/</span>
        <NuxtLink to="/13-example/blog">Blog</NuxtLink>
        <span>/</span>
        <span>{{ post.title }}</span>
      </div>
      
      <h1 class="post-title">{{ post.title }}</h1>
      
      <div class="post-meta">
        <div class="meta-item">
          <span class="icon">👤</span>
          <span>{{ post.author }}</span>
        </div>
        <div class="meta-item">
          <span class="icon">📅</span>
          <span>{{ post.date }}</span>
        </div>
        <div class="meta-item">
          <span class="icon">⏱️</span>
          <span>{{ post.readTime }}</span>
        </div>
        <div class="meta-item">
          <span class="icon">🏷️</span>
          <span>{{ post.category }}</span>
        </div>
      </div>

      <div class="post-tags">
        <span v-for="tag in post.tags" :key="tag" class="tag">
          #{{ tag }}
        </span>
      </div>
    </header>

    <!-- Content -->
    <div class="post-content" v-html="post.content"></div>

    <!-- Related Posts -->
    <section class="related-posts">
      <h3>📚 Bài viết liên quan</h3>
      <div class="related-grid">
        <div 
          v-for="relatedPost in relatedPosts" 
          :key="relatedPost.slug"
          class="related-card"
        >
          <h4>
            <NuxtLink :to="`/13-example/blog/${relatedPost.slug}`">
              {{ relatedPost.title }}
            </NuxtLink>
          </h4>
          <div class="related-meta">
            <span>{{ relatedPost.author }}</span>
            <span>•</span>
            <span>{{ relatedPost.date }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Navigation -->
    <nav class="post-navigation">
      <NuxtLink to="/13-example/blog" class="nav-btn">
        ← Quay lại Blog
      </NuxtLink>
      <NuxtLink to="/13-example" class="nav-btn">
        📚 Bài 13 chính
      </NuxtLink>
    </nav>
  </article>
</template>

<style scoped>
.blog-post {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  line-height: 1.6;
}

.post-header {
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #e9ecef;
}

.breadcrumb {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 1rem;
}

.breadcrumb a {
  color: #007bff;
  text-decoration: none;
}

.breadcrumb span {
  margin: 0 0.5rem;
}

.post-title {
  font-size: 2.5rem;
  font-weight: bold;
  margin: 1rem 0;
  color: #333;
}

.post-meta {
  display: flex;
  gap: 1.5rem;
  margin: 1rem 0;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #666;
  font-size: 0.9rem;
}

.icon {
  font-size: 1rem;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.tag {
  background: #007bff;
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
}

.post-content {
  font-size: 1.1rem;
  margin: 2rem 0;
}

.post-content :deep(h2) {
  color: #333;
  margin: 2rem 0 1rem 0;
  font-size: 1.8rem;
}

.post-content :deep(h3) {
  color: #555;
  margin: 1.5rem 0 1rem 0;
  font-size: 1.4rem;
}

.post-content :deep(h4) {
  color: #666;
  margin: 1rem 0 0.5rem 0;
  font-size: 1.2rem;
}

.post-content :deep(p) {
  margin: 1rem 0;
}

.post-content :deep(ul) {
  margin: 1rem 0;
  padding-left: 2rem;
}

.post-content :deep(li) {
  margin: 0.5rem 0;
}

.post-content :deep(pre) {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
  overflow-x: auto;
  margin: 1rem 0;
  border-left: 4px solid #007bff;
}

.post-content :deep(code) {
  background: #f8f9fa;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}

.post-content :deep(pre code) {
  background: none;
  padding: 0;
}

.post-content :deep(.comparison-section) {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  margin: 1rem 0;
}

.post-content :deep(.comparison-table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
}

.post-content :deep(.comparison-table th),
.post-content :deep(.comparison-table td) {
  border: 1px solid #dee2e6;
  padding: 0.8rem;
  text-align: left;
}

.post-content :deep(.comparison-table th) {
  background: #e9ecef;
  font-weight: bold;
}

.related-posts {
  margin: 3rem 0;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.related-posts h3 {
  margin: 0 0 1.5rem 0;
  color: #333;
}

.related-grid {
  display: grid;
  gap: 1rem;
}

.related-card {
  background: white;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #e9ecef;
}

.related-card h4 {
  margin: 0 0 0.5rem 0;
}

.related-card a {
  color: #007bff;
  text-decoration: none;
}

.related-card a:hover {
  text-decoration: underline;
}

.related-meta {
  font-size: 0.9rem;
  color: #666;
}

.post-navigation {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin: 3rem 0;
  flex-wrap: wrap;
}

.nav-btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s;
}

.nav-btn:hover {
  background: #0056b3;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .post-title {
    font-size: 2rem;
  }
  
  .post-meta {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .post-navigation {
    flex-direction: column;
  }
}
</style>
