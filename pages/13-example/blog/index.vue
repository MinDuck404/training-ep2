<script setup>
// Mock data cho blog posts
const blogPosts = [
  {
    slug: 'nuxt-js-basic',
    title: 'Nuxt.js Cơ Bản',
    excerpt: 'Hướng dẫn cơ bản về Nuxt.js framework cho Vue.js',
    author: 'Dev Team',
    date: '2024-01-15',
    category: 'tutorial',
    tags: ['nuxt', 'vue', 'basic']
  },
  {
    slug: 'vue-composition-api',
    title: 'Vue Composition API',
    excerpt: 'Tìm hiểu về Composition API trong Vue 3',
    author: 'Vue Expert',
    date: '2024-01-10',
    category: 'programming',
    tags: ['vue', 'composition-api', 'advanced']
  },
  {
    slug: 'typescript-guide',
    title: 'TypeScript Căn Bản',
    excerpt: 'Hướng dẫn TypeScript từ A-Z cho người mới bắt đầu',
    author: 'TS Master',
    date: '2024-01-05',
    category: 'technology',
    tags: ['typescript', 'javascript', 'programming']
  },
  {
    slug: 'ssr-vs-spa',
    title: 'SSR vs SPA - So Sánh',
    excerpt: 'Phân tích ưu nhược điểm giữa SSR và SPA',
    author: 'Web Architect',
    date: '2024-01-01',
    category: 'technology',
    tags: ['ssr', 'spa', 'performance']
  }
]

const categories = ['all', 'tutorial', 'programming', 'technology']
const selectedCategory = ref('all')

const filteredPosts = computed(() => {
  if (selectedCategory.value === 'all') {
    return blogPosts
  }
  return blogPosts.filter(post => post.category === selectedCategory.value)
})
</script>

<template>
  <div class="blog-page">
    <div class="header">
      <h1>📚 Blog</h1>
      <p>Khám phá các bài viết về lập trình và công nghệ</p>
    </div>

    <!-- Category Filter -->
    <div class="category-filter">
      <h3>🗂️ Danh mục:</h3>
      <div class="category-buttons">
        <button 
          v-for="category in categories" 
          :key="category"
          @click="selectedCategory = category"
          :class="['category-btn', { active: selectedCategory === category }]"
        >
          {{ category === 'all' ? 'Tất cả' : category }}
        </button>
      </div>
    </div>

    <!-- Blog Posts Grid -->
    <div class="posts-grid">
      <article 
        v-for="post in filteredPosts" 
        :key="post.slug"
        class="post-card"
      >
        <div class="post-header">
          <h2>
            <NuxtLink :to="`/13-example/blog/${post.slug}`" class="post-title">
              {{ post.title }}
            </NuxtLink>
          </h2>
          <div class="post-meta">
            <span class="author">👤 {{ post.author }}</span>
            <span class="date">📅 {{ post.date }}</span>
            <span class="category">🏷️ {{ post.category }}</span>
          </div>
        </div>

        <p class="post-excerpt">{{ post.excerpt }}</p>

        <div class="post-tags">
          <span v-for="tag in post.tags" :key="tag" class="tag">
            #{{ tag }}
          </span>
        </div>

        <div class="post-actions">
          <NuxtLink :to="`/13-example/blog/${post.slug}`" class="read-more">
            📖 Đọc tiếp
          </NuxtLink>
        </div>
      </article>
    </div>

    <!-- Quick Category Navigation -->
    <div class="quick-nav">
      <h3>🚀 Duyệt theo danh mục:</h3>
      <div class="nav-links">
        <NuxtLink to="/13-example/blog/category/technology/page/1" class="nav-link">
          💻 Technology
        </NuxtLink>
        <NuxtLink to="/13-example/blog/category/programming/page/1" class="nav-link">
          🔧 Programming
        </NuxtLink>
        <NuxtLink to="/13-example/blog/category/tutorial/page/1" class="nav-link">
          📚 Tutorial
        </NuxtLink>
      </div>
    </div>

    <div class="navigation">
      <NuxtLink to="/13-example" class="btn btn-back">← Quay lại Bài 13</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.blog-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
}

.header h1 {
  margin: 0 0 0.5rem 0;
  font-size: 2.5rem;
}

.category-filter {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.category-filter h3 {
  margin: 0 0 1rem 0;
}

.category-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.category-btn {
  padding: 0.5rem 1rem;
  border: 2px solid #007bff;
  background: white;
  color: #007bff;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  text-transform: capitalize;
}

.category-btn:hover,
.category-btn.active {
  background: #007bff;
  color: white;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.post-card {
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 1.5rem;
  transition: all 0.3s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.post-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}

.post-title {
  color: #333;
  text-decoration: none;
  font-size: 1.3rem;
  font-weight: bold;
}

.post-title:hover {
  color: #007bff;
}

.post-meta {
  display: flex;
  gap: 1rem;
  margin: 0.5rem 0 1rem 0;
  font-size: 0.9rem;
  color: #666;
  flex-wrap: wrap;
}

.post-excerpt {
  color: #555;
  line-height: 1.5;
  margin-bottom: 1rem;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.tag {
  background: #e9ecef;
  color: #495057;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
}

.read-more {
  display: inline-block;
  padding: 0.6rem 1.2rem;
  background: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s;
}

.read-more:hover {
  background: #0056b3;
  transform: translateY(-1px);
}

.quick-nav {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.quick-nav h3 {
  margin: 0 0 1rem 0;
}

.nav-links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.nav-link {
  display: block;
  padding: 0.8rem 1.5rem;
  background: white;
  color: #333;
  text-decoration: none;
  border-radius: 6px;
  border: 2px solid #dee2e6;
  transition: all 0.2s;
}

.nav-link:hover {
  border-color: #007bff;
  color: #007bff;
  transform: translateY(-2px);
}

.btn-back {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background: #6c757d;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s;
}

.btn-back:hover {
  background: #5a6268;
}

.navigation {
  text-align: center;
}
</style>
