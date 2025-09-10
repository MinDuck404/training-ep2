<template>
  <div class="lesson-page">
    <h1>📖 Bài 13: Pages & Routing trong Nuxt.js</h1>
    
    <div class="intro">
      <p>🎯 Khám phá các kỹ thuật tạo page và routing trong Nuxt.js</p>
    </div>

    <div class="examples">
      <div class="example-card">
        <h3>🧩 Components Demo</h3>
        <p>Ví dụ về các loại components trong Nuxt.js</p>
        <NuxtLink to="/components-demo" class="btn btn-primary">
          🔧 Xem Components
        </NuxtLink>
      </div>

      <div class="example-card">
        <h3>🔓 Guest Layout Demo</h3>
        <p>Ví dụ về layout riêng biệt</p>
        <NuxtLink to="/guest-demo" class="btn btn-primary">
          🎨 Xem Guest Layout
        </NuxtLink>
      </div>

      <div class="example-card">
        <h3>📝 Blog System</h3>
        <p>Ví dụ về dynamic routes và nested routes</p>
        <NuxtLink to="/13-example/blog" class="btn btn-primary">
          📚 Xem Blog
        </NuxtLink>
      </div>

      <div class="example-card">
        <h3>🔗 Dynamic Routes</h3>
        <p>Demo các loại dynamic routes:</p>
        <div class="route-examples">
          <NuxtLink to="/13-example/blog/nuxt-js-basic" class="route-link">
            /blog/nuxt-js-basic
          </NuxtLink>
          <NuxtLink to="/13-example/blog/vue-composition-api" class="route-link">
            /blog/vue-composition-api
          </NuxtLink>
          <NuxtLink to="/13-example/blog/typescript-guide" class="route-link">
            /blog/typescript-guide
          </NuxtLink>
        </div>
      </div>

      <div class="example-card">
        <h3>📂 Nested Routes</h3>
        <p>Category với pagination:</p>
        <div class="route-examples">
          <NuxtLink to="/13-example/blog/category/technology/page/1" class="route-link">
            /category/technology/page/1
          </NuxtLink>
          <NuxtLink to="/13-example/blog/category/programming/page/2" class="route-link">
            /category/programming/page/2
          </NuxtLink>
          <NuxtLink to="/13-example/blog/category/tutorial/page/1" class="route-link">
            /category/tutorial/page/1
          </NuxtLink>
        </div>
      </div>
    </div>

    <div class="navigation">
      <NuxtLink to="/" class="btn btn-back">🏠 Về trang chủ</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.lesson-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.intro {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  text-align: center;
}

.examples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.example-card {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.example-card h3 {
  margin-top: 0;
  color: #495057;
}

.route-examples {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1rem;
}

.route-link {
  display: block;
  padding: 0.5rem 1rem;
  background: #e9ecef;
  color: #495057;
  text-decoration: none;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.route-link:hover {
  background: #007bff;
  color: white;
  transform: translateX(4px);
}

.btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-primary:hover {
  background: #0056b3;
  transform: translateY(-2px);
}

.btn-back {
  background: #6c757d;
  color: white;
}

.btn-back:hover {
  background: #5a6268;
}

.navigation {
  text-align: center;
  margin-top: 2rem;
}
</style>
