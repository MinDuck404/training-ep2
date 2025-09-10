<template>
  <div class="about-page">
    <h1>ℹ️ Giới thiệu</h1>
    <div class="content">
      <p>Đây là trang About - một ví dụ về static page trong Nuxt.js</p>
      <p>🎯 Mục tiêu: Học cách tạo pages cơ bản trong Nuxt.js</p>
      
      <div class="features">
        <h3>✨ Tính năng đã học:</h3>
        <ul>
          <li>Tạo pages từ thư mục pages/</li>
          <li>Routing tự động</li>
          <li>NuxtLink navigation</li>
          <li>Dynamic routes</li>
        </ul>
      </div>

      <div class="navigation">
        <NuxtLink to="/" class="btn btn-primary">🏠 Về trang chủ</NuxtLink>
        <NuxtLink to="/contact" class="btn btn-secondary">📞 Liên hệ</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
}

.content {
  line-height: 1.6;
}

.features {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  margin: 2rem 0;
}

.features ul {
  margin: 0;
  padding-left: 1.5rem;
}

.navigation {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.btn {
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

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
</style>
