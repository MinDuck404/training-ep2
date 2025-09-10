<script setup>
const route = useRoute()
const categoryName = route.params.name
const pageNumber = parseInt(route.params.num) || 1

// Mock data cho các categories và posts
const categoryData = {
  technology: {
    name: 'Technology',
    description: 'Các bài viết về công nghệ mới nhất',
    icon: '💻',
    posts: [
      {
        slug: 'typescript-guide',
        title: 'TypeScript Căn Bản',
        excerpt: 'Hướng dẫn TypeScript từ A-Z cho người mới bắt đầu',
        author: 'TS Master',
        date: '2024-01-05',
        readTime: '12 phút'
      },
      {
        slug: 'ssr-vs-spa',
        title: 'SSR vs SPA - So Sánh',
        excerpt: 'Phân tích ưu nhược điểm giữa SSR và SPA',
        author: 'Web Architect',
        date: '2024-01-01',
        readTime: '10 phút'
      },
      {
        slug: 'web-performance-tips',
        title: 'Tối Ưu Performance Web',
        excerpt: 'Các kỹ thuật tối ưu hiệu suất website hiệu quả',
        author: 'Performance Expert',
        date: '2023-12-28',
        readTime: '15 phút'
      },
      {
        slug: 'javascript-es2024',
        title: 'JavaScript ES2024 Features',
        excerpt: 'Khám phá các tính năng mới trong JavaScript ES2024',
        author: 'JS Developer',
        date: '2023-12-25',
        readTime: '8 phút'
      }
    ]
  },
  programming: {
    name: 'Programming',
    description: 'Các kỹ thuật lập trình và best practices',
    icon: '🔧',
    posts: [
      {
        slug: 'vue-composition-api',
        title: 'Vue Composition API',
        excerpt: 'Tìm hiểu về Composition API trong Vue 3',
        author: 'Vue Expert',
        date: '2024-01-10',
        readTime: '8 phút'
      },
      {
        slug: 'clean-code-principles',
        title: 'Nguyên Tắc Clean Code',
        excerpt: 'Cách viết code sạch và dễ bảo trì',
        author: 'Code Reviewer',
        date: '2023-12-30',
        readTime: '20 phút'
      },
      {
        slug: 'design-patterns-js',
        title: 'Design Patterns trong JavaScript',
        excerpt: 'Các pattern phổ biến trong JavaScript development',
        author: 'Pattern Master',
        date: '2023-12-22',
        readTime: '25 phút'
      }
    ]
  },
  tutorial: {
    name: 'Tutorial',
    description: 'Hướng dẫn từng bước cho người mới',
    icon: '📚',
    posts: [
      {
        slug: 'nuxt-js-basic',
        title: 'Nuxt.js Cơ Bản',
        excerpt: 'Hướng dẫn cơ bản về Nuxt.js framework cho Vue.js',
        author: 'Dev Team',
        date: '2024-01-15',
        readTime: '5 phút'
      },
      {
        slug: 'git-workflow-beginner',
        title: 'Git Workflow cho Người Mới',
        excerpt: 'Hướng dẫn sử dụng Git từ cơ bản đến nâng cao',
        author: 'Git Master',
        date: '2023-12-20',
        readTime: '18 phút'
      },
      {
        slug: 'responsive-design-guide',
        title: 'Responsive Design 101',
        excerpt: 'Cách tạo website responsive với CSS và JavaScript',
        author: 'UI Designer',
        date: '2023-12-15',
        readTime: '12 phút'
      }
    ]
  }
}

// Lấy data cho category hiện tại
const category = categoryData[categoryName]

if (!category) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Category not found'
  })
}

// Pagination logic
const postsPerPage = 2
const totalPosts = category.posts.length
const totalPages = Math.ceil(totalPosts / postsPerPage)
const startIndex = (pageNumber - 1) * postsPerPage
const endIndex = startIndex + postsPerPage
const currentPosts = category.posts.slice(startIndex, endIndex)

// SEO meta
useHead({
  title: `${category.name} - Trang ${pageNumber}`,
  meta: [
    { name: 'description', content: `${category.description} - Trang ${pageNumber}` }
  ]
})

// Pagination helpers
const getPaginationRange = () => {
  const range = []
  const delta = 2 // Number of pages to show around current page
  
  for (let i = Math.max(1, pageNumber - delta); i <= Math.min(totalPages, pageNumber + delta); i++) {
    range.push(i)
  }
  
  return range
}

const paginationRange = getPaginationRange()
</script>

<template>
  <div class="category-page">
    <!-- Header -->
    <header class="category-header">
      <div class="breadcrumb">
        <NuxtLink to="/13-example">Bài 13</NuxtLink>
        <span>/</span>
        <NuxtLink to="/13-example/blog">Blog</NuxtLink>
        <span>/</span>
        <span>{{ category.name }}</span>
        <span>/</span>
        <span>Trang {{ pageNumber }}</span>
      </div>
      
      <div class="category-info">
        <span class="category-icon">{{ category.icon }}</span>
        <div class="category-text">
          <h1>{{ category.name }}</h1>
          <p>{{ category.description }}</p>
          <div class="category-stats">
            <span>📄 {{ totalPosts }} bài viết</span>
            <span>•</span>
            <span>📖 Trang {{ pageNumber }} / {{ totalPages }}</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Posts List -->
    <section class="posts-section">
      <div class="posts-grid">
        <article 
          v-for="post in currentPosts" 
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
              <span class="read-time">⏱️ {{ post.readTime }}</span>
            </div>
          </div>

          <p class="post-excerpt">{{ post.excerpt }}</p>

          <div class="post-actions">
            <NuxtLink :to="`/13-example/blog/${post.slug}`" class="read-more">
              📖 Đọc bài viết
            </NuxtLink>
          </div>
        </article>
      </div>

      <!-- Empty state -->
      <div v-if="currentPosts.length === 0" class="empty-state">
        <div class="empty-icon">📭</div>
        <h3>Không có bài viết nào</h3>
        <p>Trang này chưa có bài viết nào.</p>
      </div>
    </section>

    <!-- Pagination -->
    <nav v-if="totalPages > 1" class="pagination">
      <h3>📄 Phân trang</h3>
      <div class="pagination-controls">
        <!-- Previous button -->
        <NuxtLink 
          v-if="pageNumber > 1"
          :to="`/13-example/blog/category/${categoryName}/page/${pageNumber - 1}`"
          class="pagination-btn prev"
        >
          ← Trang trước
        </NuxtLink>

        <!-- Page numbers -->
        <div class="page-numbers">
          <!-- First page -->
          <NuxtLink 
            v-if="paginationRange[0] > 1"
            :to="`/13-example/blog/category/${categoryName}/page/1`"
            class="page-number"
          >
            1
          </NuxtLink>
          
          <!-- Ellipsis before current range -->
          <span v-if="paginationRange[0] > 2" class="ellipsis">...</span>
          
          <!-- Current range -->
          <NuxtLink
            v-for="page in paginationRange"
            :key="page"
            :to="`/13-example/blog/category/${categoryName}/page/${page}`"
            :class="['page-number', { active: page === pageNumber }]"
          >
            {{ page }}
          </NuxtLink>
          
          <!-- Ellipsis after current range -->
          <span v-if="paginationRange[paginationRange.length - 1] < totalPages - 1" class="ellipsis">...</span>
          
          <!-- Last page -->
          <NuxtLink 
            v-if="paginationRange[paginationRange.length - 1] < totalPages"
            :to="`/13-example/blog/category/${categoryName}/page/${totalPages}`"
            class="page-number"
          >
            {{ totalPages }}
          </NuxtLink>
        </div>

        <!-- Next button -->
        <NuxtLink 
          v-if="pageNumber < totalPages"
          :to="`/13-example/blog/category/${categoryName}/page/${pageNumber + 1}`"
          class="pagination-btn next"
        >
          Trang tiếp →
        </NuxtLink>
      </div>
    </nav>

    <!-- Other Categories -->
    <section class="other-categories">
      <h3>🗂️ Danh mục khác</h3>
      <div class="categories-grid">
        <NuxtLink
          v-for="(cat, key) in categoryData"
          :key="key"
          :to="`/13-example/blog/category/${key}/page/1`"
          :class="['category-card', { active: key === categoryName }]"
        >
          <span class="category-icon">{{ cat.icon }}</span>
          <div class="category-info">
            <h4>{{ cat.name }}</h4>
            <p>{{ cat.posts.length }} bài viết</p>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Navigation -->
    <nav class="page-navigation">
      <NuxtLink to="/13-example/blog" class="nav-btn">
        ← Quay lại Blog
      </NuxtLink>
      <NuxtLink to="/13-example" class="nav-btn">
        📚 Bài 13 chính
      </NuxtLink>
    </nav>
  </div>
</template>

<style scoped>
.category-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

.category-header {
  margin-bottom: 3rem;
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

.category-info {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 12px;
}

.category-icon {
  font-size: 3rem;
}

.category-text h1 {
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
}

.category-text p {
  margin: 0 0 1rem 0;
  opacity: 0.9;
}

.category-stats {
  font-size: 0.9rem;
  opacity: 0.8;
}

.category-stats span {
  margin-right: 0.5rem;
}

.posts-section {
  margin-bottom: 3rem;
}

.posts-grid {
  display: grid;
  gap: 2rem;
}

.post-card {
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 2rem;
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
  font-size: 1.4rem;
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
  line-height: 1.6;
  margin-bottom: 1.5rem;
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

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.pagination {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 3rem;
}

.pagination h3 {
  margin: 0 0 1.5rem 0;
  text-align: center;
}

.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.pagination-btn {
  padding: 0.6rem 1.2rem;
  background: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s;
}

.pagination-btn:hover {
  background: #0056b3;
}

.page-numbers {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.page-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  background: white;
  color: #007bff;
  text-decoration: none;
  border: 2px solid #007bff;
  border-radius: 6px;
  transition: all 0.2s;
}

.page-number:hover,
.page-number.active {
  background: #007bff;
  color: white;
}

.ellipsis {
  padding: 0 0.5rem;
  color: #666;
}

.other-categories {
  margin-bottom: 3rem;
}

.other-categories h3 {
  margin-bottom: 1.5rem;
  text-align: center;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.category-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  text-decoration: none;
  color: #333;
  transition: all 0.2s;
}

.category-card:hover,
.category-card.active {
  border-color: #007bff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.category-card .category-icon {
  font-size: 1.5rem;
}

.category-card h4 {
  margin: 0;
  font-size: 1rem;
}

.category-card p {
  margin: 0;
  font-size: 0.8rem;
  color: #666;
}

.page-navigation {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.nav-btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background: #6c757d;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s;
}

.nav-btn:hover {
  background: #5a6268;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .category-info {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .category-text h1 {
    font-size: 1.5rem;
  }
  
  .post-meta {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .pagination-controls {
    flex-direction: column;
    gap: 1rem;
  }
  
  .page-navigation {
    flex-direction: column;
  }
}
</style>
