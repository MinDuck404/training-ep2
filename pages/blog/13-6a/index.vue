<script setup>
const { $dayjs } = useNuxtApp()

// Try different approach
try {
  const articles = await queryContent("articles").find()
  console.log('Direct query articles:', articles)
} catch (error) {
  console.error('Query error:', error)
}

// Original query
const { data: articles } = await useAsyncData("articles", () =>
  queryContent("articles").find()
)

// Debug - log articles
console.log('Articles loaded:', articles.value)
console.log('Articles type:', typeof articles.value)
console.log('Articles length:', articles.value?.length)

// Page title
useHead({
  title: 'Blog - Nuxt Content Demo'
})
</script>

<template>
  <div class="blog-page">
    <div class="container">
      <h1>📚 Blog</h1>
      <p class="subtitle">Demo Nuxt Content + Plugin dayjs</p>

      <div class="articles-list">
        <div v-if="!articles || articles.length === 0" class="no-articles">
          <p>🚀 Đang load bài viết...</p>
          <p>Hoặc chưa có bài viết nào.</p>
          <p><strong>Debug:</strong> Articles count: {{ articles?.length || 0 }}</p>
          
          <!-- Fallback demo articles -->
          <div class="fallback-articles">
            <h3>Demo Articles (Fallback):</h3>
            <div class="demo-article">
              <NuxtLink to="/articles/hello-world" class="article-title">
                Hello World 🚀
              </NuxtLink>
              <p class="article-meta">📅 30/08/2025 • 👤 Thanh Nguyen</p>
            </div>
            <div class="demo-article">
              <NuxtLink to="/articles/nuxt-intro" class="article-title">
                Giới thiệu NuxtJS
              </NuxtLink>
              <p class="article-meta">📅 28/08/2025 • 👤 Thanh Nguyen</p>
            </div>
            <div class="demo-article">
              <NuxtLink to="/articles/vue-composables" class="article-title">
                Composables trong Vue 3
              </NuxtLink>
              <p class="article-meta">📅 01/09/2025 • 👤 Thanh Nguyen</p>
            </div>
          </div>
        </div>
        
        <div v-for="article in articles" :key="article._path" class="article-card">
          <NuxtLink :to="article._path" class="article-title">
            {{ article.title }}
          </NuxtLink>
          <p class="article-meta">
            📅 {{ $dayjs(article.date).format("DD/MM/YYYY") }} • 
            👤 {{ article.author }}
          </p>
          <p class="article-excerpt">
            {{ article.description || 'Nhấp để đọc toàn bộ bài viết...' }}
          </p>
        </div>
      </div>

      <!-- Navigation -->
      <div class="navigation">
        <NuxtLink to="/">🏠 Home</NuxtLink>
        <NuxtLink to="/13-6/demo">🔌 Plugins Demo</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blog-page {
  min-height: 100vh;
  background: #f8fafc;
  padding: 20px 0;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

h1 {
  color: #1e40af;
  text-align: center;
  margin-bottom: 10px;
  font-size: 2.5rem;
}

.subtitle {
  text-align: center;
  color: #6b7280;
  margin-bottom: 40px;
  font-size: 1.1rem;
}

.articles-list {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.no-articles {
  background: white;
  border-radius: 8px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border: 2px dashed #e5e7eb;
}

.no-articles p {
  margin: 10px 0;
  color: #6b7280;
}

.fallback-articles {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

.fallback-articles h3 {
  color: #1e40af;
  margin-bottom: 15px;
}

.demo-article {
  background: #f8fafc;
  padding: 15px;
  margin: 10px 0;
  border-radius: 6px;
  border-left: 3px solid #3b82f6;
}

.demo-article .article-title {
  font-size: 1.2rem;
  color: #1e40af;
  text-decoration: none;
  display: block;
  margin-bottom: 5px;
}

.demo-article .article-meta {
  font-size: 0.9rem;
  color: #6b7280;
}

.article-card {
  background: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-left: 4px solid #3b82f6;
  transition: all 0.3s ease;
}

.article-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
}

.article-title {
  display: block;
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e40af;
  text-decoration: none;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.article-title:hover {
  color: #2563eb;
}

.article-meta {
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.article-excerpt {
  color: #4b5563;
  line-height: 1.6;
  font-size: 1rem;
}

.navigation {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 50px;
  padding-top: 30px;
  border-top: 2px solid #e5e7eb;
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
  .container {
    padding: 0 15px;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .article-card {
    padding: 20px;
  }
  
  .article-title {
    font-size: 1.3rem;
  }
  
  .navigation {
    flex-direction: column;
    align-items: center;
  }
}
</style>
