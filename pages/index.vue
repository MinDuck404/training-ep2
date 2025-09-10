<template>
  <div class="home-page">
    <h1>🏠 Trang Chủ - Bài Tập Nuxt.js</h1>
    <div class="menu">
      <h2>📚 Danh sách bài học:</h2>
      <div class="lesson-links">
        <NuxtLink to="/13-example" class="lesson-link">
          📖 Bài 13: Pages & Routing
        </NuxtLink>
        <NuxtLink to="/13-4a/demo" class="lesson-link">
          🎨 Bài 13.4a: CSS, Image & SVG Demo
        </NuxtLink>
        <NuxtLink to="/13-5/demo" class="lesson-link">
          🧩 Bài 13.5: Composables Demo
        </NuxtLink>
        <NuxtLink to="/13-5b/demo" class="lesson-link">
          🔧 Bài 13.5b: Composables Demo (Advanced)
        </NuxtLink>
        <NuxtLink to="/13-6/demo" class="lesson-link">
          🔌 Bài 13.6: Plugins Demo
        </NuxtLink>
        <NuxtLink to="/blog/13-6a" class="lesson-link">
          📚 Bài 13.6a: Blog với Nuxt Content
        </NuxtLink>
        <NuxtLink to="/13-7" class="lesson-link">
          🛠️ Bài 13.7: Utils trong Nuxt.js 3
        </NuxtLink>
        <NuxtLink to="/13-7a" class="lesson-link">
          🛠️ Bài 13.7a: Utils & Composables Demo
        </NuxtLink>
        <NuxtLink to="/components-demo" class="lesson-link">
          🧩 Components Demo
        </NuxtLink>
        <NuxtLink to="/guest-demo" class="lesson-link">
          🔓 Guest Layout Demo
        </NuxtLink>
        <NuxtLink to="/about" class="lesson-link">
          ℹ️ About Page
        </NuxtLink>
        <NuxtLink to="/contact" class="lesson-link">
          📞 Contact Page
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

.menu {
  margin-top: 2rem;
}

.lesson-links {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}

.lesson-link {
  display: block;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: transform 0.2s;
}

.lesson-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}
</style>
