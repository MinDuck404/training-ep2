<script setup>
const { $dayjs } = useNuxtApp()
const route = useRoute()

const { data: article } = await useAsyncData(`article-${route.params.slug}`, () =>
  queryContent("articles", ...route.params.slug).findOne()
)

// Handle 404
if (!article.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Bài viết không tồn tại'
  })
}

// Page title
useHead({
  title: article.value.title
})
</script>

<template>
  <div class="article-page">
    <div class="container">
      <!-- Header -->
      <header class="article-header">
        <h1 class="article-title">{{ article.title }}</h1>
        <div class="article-meta">
          <span class="date">📅 {{ $dayjs(article.date).format("DD/MM/YYYY") }}</span>
          <span class="author">👤 {{ article.author }}</span>
        </div>
      </header>

      <!-- Content -->
      <article class="article-content">
        <ContentRenderer :value="article" />
      </article>

      <!-- Navigation -->
      <div class="navigation">
        <NuxtLink to="/blog/13-6a">⬅️ Quay lại Blog</NuxtLink>
        <NuxtLink to="/">🏠 Home</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.article-page {
  min-height: 100vh;
  background: #f8fafc;
  padding: 20px 0;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

.article-header {
  background: white;
  border-radius: 8px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-left: 4px solid #3b82f6;
}

.article-title {
  color: #1e40af;
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 15px;
  line-height: 1.3;
}

.article-meta {
  display: flex;
  gap: 20px;
  color: #6b7280;
  font-size: 0.95rem;
  flex-wrap: wrap;
}

.article-content {
  background: white;
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  line-height: 1.8;
}

/* Content styling */
.article-content :deep(h1) {
  color: #1e40af;
  font-size: 2rem;
  margin: 30px 0 20px 0;
  border-bottom: 2px solid #e5e7eb;
  padding-bottom: 10px;
}

.article-content :deep(h2) {
  color: #059669;
  font-size: 1.5rem;
  margin: 25px 0 15px 0;
}

.article-content :deep(h3) {
  color: #374151;
  font-size: 1.25rem;
  margin: 20px 0 12px 0;
}

.article-content :deep(p) {
  margin: 15px 0;
  color: #4b5563;
}

.article-content :deep(ul),
.article-content :deep(ol) {
  margin: 15px 0;
  padding-left: 30px;
}

.article-content :deep(li) {
  margin: 8px 0;
  color: #4b5563;
}

.article-content :deep(strong) {
  color: #1f2937;
  font-weight: 600;
}

.article-content :deep(code) {
  background: #f3f4f6;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', monospace;
  color: #dc2626;
  font-size: 0.9em;
}

.article-content :deep(pre) {
  background: #1f2937;
  color: #f9fafb;
  padding: 20px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 20px 0;
  font-family: 'Monaco', 'Menlo', monospace;
}

.article-content :deep(pre code) {
  background: none;
  color: inherit;
  padding: 0;
}

.article-content :deep(blockquote) {
  border-left: 4px solid #3b82f6;
  background: #f8fafc;
  padding: 15px 20px;
  margin: 20px 0;
  font-style: italic;
  color: #4b5563;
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
  
  .article-header,
  .article-content {
    padding: 20px;
  }
  
  .article-title {
    font-size: 1.8rem;
  }
  
  .article-meta {
    flex-direction: column;
    gap: 8px;
  }
  
  .navigation {
    flex-direction: column;
    align-items: center;
  }
  
  .article-content :deep(h1) {
    font-size: 1.5rem;
  }
  
  .article-content :deep(h2) {
    font-size: 1.3rem;
  }
}
</style>
