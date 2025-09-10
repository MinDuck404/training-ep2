<script setup>
// Import composables
import { useAuth } from '~/composables/useAuth'
import { useTheme } from '~/composables/useTheme'
import { useFetchPosts } from '~/composables/useFetchPosts'
import { usePagination } from '~/composables/usePagination'
import { useDebounce } from '~/composables/useDebounce'

const auth = useAuth()
const theme = useTheme()
const { posts, loading, fetchPosts } = useFetchPosts()
const pagination = usePagination()

const username = ref('')
const search = ref('')

const loadPosts = () => {
  fetchPosts(pagination.page.value, pagination.perPage.value, search.value)
}

// Watch pagination changes
watch([() => pagination.page.value], () => {
  loadPosts()
})

// Debounced search
const debounceSearch = useDebounce(() => {
  pagination.reset() // Reset to page 1 when searching
  loadPosts()
}, 600)

watch(search, () => {
  debounceSearch()
})

// Load posts on mount
onMounted(() => {
  loadPosts()
})

// Page title
useHead({
  title: '13.5b Advanced Composables Demo - Nuxt.js'
})
</script>

<template>
  <div class="demo-container" :class="theme.theme.value">
    <h1>🚀 Advanced Composables Demo</h1>
    <p>Đăng nhập, Dark mode, API fetch với phân trang và tìm kiếm</p>

    <!-- Auth Section -->
    <section class="demo-section">
      <h2>🔐 Authentication</h2>
      <div class="demo-box">
        <div v-if="auth.user.value">
          <p>👋 Xin chào, <strong>{{ auth.user.value.name }}</strong>!</p>
          <button @click="auth.logout" class="btn btn-danger">
            🚪 Logout
          </button>
        </div>
        <div v-else class="login-form">
          <input 
            v-model="username" 
            placeholder="Nhập username..." 
            class="input"
            @keyup.enter="auth.login(username)"
          />
          <button @click="auth.login(username)" class="btn btn-primary">
            🔓 Login
          </button>
        </div>
      </div>
    </section>

    <!-- Theme Section -->
    <section class="demo-section">
      <h2>🌓 Theme Toggle</h2>
      <div class="demo-box">
        <p>Current theme: <strong>{{ theme.theme.value }}</strong></p>
        <button @click="theme.toggle" class="btn btn-theme">
          {{ theme.theme.value === 'light' ? '🌙 Switch to Dark' : '☀️ Switch to Light' }}
        </button>
      </div>
    </section>

    <!-- Posts Section -->
    <section class="demo-section">
      <h2>📰 Posts with Pagination & Search</h2>
      <div class="demo-box">
        <!-- Search -->
        <div class="search-section">
          <input 
            v-model="search" 
            placeholder="🔍 Search posts (debounced)..." 
            class="input search-input"
          />
          <p class="search-hint">
            Search với debounce 600ms - gõ và đợi...
          </p>
        </div>

        <!-- Loading -->
        <div v-if="loading.value" class="loading">
          <p>⏳ Đang tải dữ liệu...</p>
        </div>

        <!-- Posts List -->
        <div v-else class="posts-list">
          <div v-if="!posts.value || posts.value.length === 0" class="no-posts">
            📭 Không có bài viết nào
          </div>
          <div v-else>
            <div 
              v-for="post in posts.value" 
              :key="post.id" 
              class="post-item"
            >
              <h4>{{ post.title }}</h4>
              <p>{{ post.body ? post.body.substring(0, 100) + '...' : 'No content' }}</p>
              <small>Post ID: {{ post.id }}</small>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div class="pagination">
          <button 
            @click="pagination.prev" 
            :disabled="pagination.page.value === 1"
            class="btn btn-secondary"
          >
            ⬅️ Previous
          </button>
          <span class="page-info">
            📄 Page {{ pagination.page.value }} ({{ pagination.perPage.value }} per page)
          </span>
          <button 
            @click="pagination.next" 
            class="btn btn-secondary"
          >
            Next ➡️
          </button>
        </div>
      </div>
    </section>

    <!-- Navigation -->
    <div class="navigation">
      <NuxtLink to="/">🏠 Home</NuxtLink>
      <NuxtLink to="/13-example">📚 Lesson 13</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
/* Light theme (default) */
.demo-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  transition: all 0.3s ease;
}

.demo-container.light {
  background: #ffffff;
  color: #1f2937;
}

.demo-container.dark {
  background: #111827;
  color: #f9fafb;
}

h1 {
  text-align: center;
  margin-bottom: 10px;
  font-size: 2rem;
}

.demo-container.light h1 {
  color: #1e40af;
}

.demo-container.dark h1 {
  color: #60a5fa;
}

h2 {
  margin-bottom: 15px;
  font-size: 1.25rem;
}

.demo-container.light h2 {
  color: #059669;
}

.demo-container.dark h2 {
  color: #34d399;
}

.demo-section {
  margin: 30px 0;
}

.demo-box {
  border: 1px solid;
  border-radius: 8px;
  padding: 20px;
  transition: all 0.3s ease;
}

.demo-container.light .demo-box {
  background: #f9fafb;
  border-color: #e5e7eb;
}

.demo-container.dark .demo-box {
  background: #1f2937;
  border-color: #374151;
}

/* Buttons */
.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  margin: 5px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #2563eb;
}

.btn-danger {
  background: #ef4444;
  color: white;
}

.btn-danger:hover:not(:disabled) {
  background: #dc2626;
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover:not(:disabled) {
  background: #4b5563;
}

.btn-theme {
  background: #8b5cf6;
  color: white;
}

.btn-theme:hover {
  background: #7c3aed;
}

/* Inputs */
.input {
  padding: 10px 15px;
  border: 1px solid;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s ease;
  width: 100%;
  max-width: 300px;
}

.demo-container.light .input {
  background: white;
  border-color: #d1d5db;
  color: #1f2937;
}

.demo-container.dark .input {
  background: #374151;
  border-color: #4b5563;
  color: #f9fafb;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}

/* Login form */
.login-form {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

/* Search section */
.search-section {
  margin-bottom: 20px;
}

.search-input {
  max-width: 400px;
  margin-bottom: 5px;
}

.search-hint {
  font-size: 12px;
  opacity: 0.7;
  margin: 0;
}

/* Loading */
.loading {
  text-align: center;
  padding: 40px;
  font-size: 18px;
}

/* Posts */
.posts-list {
  margin: 20px 0;
}

.no-posts {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  opacity: 0.7;
}

.post-item {
  border: 1px solid;
  border-radius: 6px;
  padding: 15px;
  margin-bottom: 15px;
  transition: all 0.2s ease;
}

.demo-container.light .post-item {
  background: white;
  border-color: #e5e7eb;
}

.demo-container.dark .post-item {
  background: #374151;
  border-color: #4b5563;
}

.post-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.post-item h4 {
  margin: 0 0 10px 0;
  font-size: 16px;
  font-weight: 600;
}

.post-item p {
  margin: 8px 0;
  line-height: 1.5;
  opacity: 0.8;
}

.post-item small {
  opacity: 0.6;
  font-size: 12px;
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-container.light .pagination {
  border-color: #e5e7eb;
}

.demo-container.dark .pagination {
  border-color: #374151;
}

.page-info {
  font-weight: 500;
  text-align: center;
}

/* Navigation */
.navigation {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 40px;
  padding-top: 30px;
  border-top: 2px solid;
}

.demo-container.light .navigation {
  border-color: #e5e7eb;
}

.demo-container.dark .navigation {
  border-color: #374151;
}

.navigation a {
  display: inline-block;
  padding: 12px 24px;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.navigation a:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .demo-container {
    padding: 15px;
  }
  
  .login-form {
    flex-direction: column;
    align-items: stretch;
  }
  
  .login-form .input {
    max-width: none;
  }
  
  .pagination {
    flex-direction: column;
    text-align: center;
  }
  
  .navigation {
    flex-direction: column;
    align-items: center;
  }
  
  .search-input {
    max-width: none;
  }
}

/* Dark mode global styles */
:global(.dark) {
  background: #111827;
  color: #f9fafb;
}

:global(.dark body) {
  background: #111827;
  color: #f9fafb;
}
</style>
