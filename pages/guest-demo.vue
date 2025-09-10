<script setup>
definePageMeta({
  layout: 'guest'
})

// Data cho demo
const guestFeatures = [
  {
    icon: '🎨',
    title: 'Layout riêng biệt',
    description: 'Guest layout có thiết kế và cấu trúc khác hoàn toàn so với default layout.'
  },
  {
    icon: '🔧',
    title: 'definePageMeta',
    description: 'Sử dụng definePageMeta({ layout: "guest" }) để áp dụng layout này.'
  },
  {
    icon: '🎯',
    title: 'Flexible Design',
    description: 'Có thể tùy chỉnh layout theo từng loại trang hoặc user role.'
  },
  {
    icon: '📱',
    title: 'Responsive',
    description: 'Layout responsive, hoạt động tốt trên mọi thiết bị.'
  }
]

const layoutComparison = [
  {
    layout: 'Default Layout',
    file: 'layouts/default.vue',
    features: ['Full navigation', 'Rich footer', 'Complete header', 'Sidebar support'],
    usage: 'Trang chính, blog, nội dung công khai'
  },
  {
    layout: 'Guest Layout',
    file: 'layouts/guest.vue', 
    features: ['Minimal header', 'Side panel', 'Backdrop blur', 'Limited navigation'],
    usage: 'Trang guest, demo, preview content'
  }
]

const currentTime = ref(new Date().toLocaleTimeString())

// Update time every second
onMounted(() => {
  setInterval(() => {
    currentTime.value = new Date().toLocaleTimeString()
  }, 1000)
})
</script>

<template>
  <div class="guest-demo-page">
    <div class="page-header">
      <h1>🔓 Guest Layout Demo</h1>
      <p class="page-subtitle">
        Ví dụ về cách sử dụng layout riêng biệt trong Nuxt.js
      </p>
      <div class="current-time">
        <span class="time-icon">🕐</span>
        <span>{{ currentTime }}</span>
      </div>
    </div>

    <div class="demo-content">
      <!-- Guest Features Section -->
      <section class="features-section">
        <h2>✨ Tính năng Guest Layout</h2>
        <div class="features-grid">
          <div 
            v-for="feature in guestFeatures" 
            :key="feature.title"
            class="feature-card"
          >
            <div class="feature-icon">{{ feature.icon }}</div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </div>
        </div>
      </section>

      <!-- Code Example Section -->
      <section class="code-section">
        <h2>💻 Cách sử dụng</h2>
        <div class="code-example">
          <div class="code-header">
            <span class="file-name">pages/guest-demo.vue</span>
            <span class="code-lang">Vue</span>
          </div>
          <pre class="code-content"><code>&lt;script setup&gt;
definePageMeta({
  layout: 'guest'
})
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;h1&gt;Trang sử dụng Guest Layout&lt;/h1&gt;
    &lt;p&gt;Nội dung sẽ được render trong guest.vue&lt;/p&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
        </div>
      </section>

      <!-- Layout Comparison -->
      <section class="comparison-section">
        <h2>⚖️ So sánh Layouts</h2>
        <div class="comparison-grid">
          <div 
            v-for="layout in layoutComparison" 
            :key="layout.layout"
            class="comparison-card"
          >
            <h3>{{ layout.layout }}</h3>
            <div class="layout-file">📁 {{ layout.file }}</div>
            
            <h4>🔧 Tính năng:</h4>
            <ul class="features-list">
              <li v-for="feature in layout.features" :key="feature">
                ✓ {{ feature }}
              </li>
            </ul>
            
            <h4>🎯 Sử dụng cho:</h4>
            <p class="usage-text">{{ layout.usage }}</p>
          </div>
        </div>
      </section>

      <!-- Interactive Demo -->
      <section class="interactive-section">
        <h2>🎮 Demo tương tác</h2>
        <div class="demo-box">
          <div class="demo-info">
            <h3>🧪 Thử nghiệm Layout</h3>
            <p>Bạn có thể thấy sự khác biệt khi chuyển đổi giữa các layout:</p>
          </div>
          
          <div class="demo-actions">
            <NuxtLink to="/" class="demo-btn default">
              🏠 Xem Default Layout
            </NuxtLink>
            <NuxtLink to="/guest-demo" class="demo-btn guest active">
              🔓 Guest Layout (hiện tại)
            </NuxtLink>
          </div>

          <div class="layout-info">
            <div class="info-item">
              <span class="info-label">📄 Trang hiện tại:</span>
              <span class="info-value">Guest Demo Page</span>
            </div>
            <div class="info-item">
              <span class="info-label">🎨 Layout đang dùng:</span>
              <span class="info-value">guest.vue</span>
            </div>
            <div class="info-item">
              <span class="info-label">📱 Route:</span>
              <span class="info-value">{{ $route.path }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Navigation -->
      <section class="navigation-section">
        <h2>🧭 Điều hướng</h2>
        <div class="nav-links">
          <NuxtLink to="/13-example" class="nav-link primary">
            📚 Quay lại Bài 13
          </NuxtLink>
          <NuxtLink to="/13-example/blog" class="nav-link secondary">
            📝 Xem Blog
          </NuxtLink>
          <NuxtLink to="/" class="nav-link tertiary">
            🏠 Trang chủ
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.guest-demo-page {
  max-width: 100%;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid rgba(0, 123, 255, 0.1);
}

.page-header h1 {
  margin: 0 0 1rem 0;
  font-size: 2.5rem;
  color: #333;
  font-weight: bold;
}

.page-subtitle {
  color: #666;
  font-size: 1.1rem;
  margin: 0 0 1rem 0;
}

.current-time {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(0, 123, 255, 0.1);
  color: #007bff;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-family: monospace;
  font-weight: bold;
}

.time-icon {
  animation: tick 1s infinite;
}

@keyframes tick {
  0%, 50% { transform: rotate(0deg); }
  51%, 100% { transform: rotate(6deg); }
}

.demo-content {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

/* Features Section */
.features-section h2 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.8rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.feature-card {
  background: rgba(255, 255, 255, 0.7);
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  background: rgba(255, 255, 255, 0.9);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
  font-size: 1.2rem;
}

.feature-card p {
  color: #666;
  line-height: 1.5;
  margin: 0;
}

/* Code Section */
.code-section h2 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.8rem;
}

.code-example {
  background: #282c34;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
}

.code-header {
  background: #21252b;
  padding: 0.8rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #181a1f;
}

.file-name {
  color: #abb2bf;
  font-family: monospace;
  font-size: 0.9rem;
}

.code-lang {
  background: #007bff;
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: bold;
}

.code-content {
  margin: 0;
  padding: 1.5rem;
  color: #abb2bf;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.5;
  overflow-x: auto;
}

/* Comparison Section */
.comparison-section h2 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.8rem;
}

.comparison-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.comparison-card {
  background: rgba(255, 255, 255, 0.8);
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.comparison-card h3 {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.3rem;
}

.layout-file {
  background: rgba(0, 123, 255, 0.1);
  color: #007bff;
  padding: 0.5rem;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.comparison-card h4 {
  margin: 1.5rem 0 0.5rem 0;
  color: #555;
  font-size: 1rem;
}

.features-list {
  margin: 0;
  padding-left: 1rem;
  color: #666;
}

.features-list li {
  margin-bottom: 0.3rem;
}

.usage-text {
  color: #666;
  font-style: italic;
  margin: 0;
}

/* Interactive Section */
.interactive-section h2 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.8rem;
}

.demo-box {
  background: rgba(255, 255, 255, 0.8);
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.demo-info h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
}

.demo-info p {
  color: #666;
  margin: 0 0 1.5rem 0;
}

.demo-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.demo-btn {
  padding: 0.8rem 1.5rem;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.demo-btn.default {
  background: #6c757d;
  color: white;
}

.demo-btn.guest {
  background: #007bff;
  color: white;
}

.demo-btn.active {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.demo-btn:hover {
  transform: translateY(-2px);
}

.layout-info {
  background: rgba(0, 123, 255, 0.05);
  padding: 1.5rem;
  border-radius: 6px;
  border-left: 4px solid #007bff;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.8rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(0, 123, 255, 0.1);
}

.info-item:last-child {
  margin-bottom: 0;
  border-bottom: none;
}

.info-label {
  font-weight: 500;
  color: #333;
}

.info-value {
  color: #007bff;
  font-family: monospace;
  background: rgba(0, 123, 255, 0.1);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

/* Navigation Section */
.navigation-section h2 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.8rem;
}

.nav-links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.nav-link {
  padding: 0.8rem 1.5rem;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s;
}

.nav-link.primary {
  background: #007bff;
  color: white;
}

.nav-link.secondary {
  background: #28a745;
  color: white;
}

.nav-link.tertiary {
  background: #6c757d;
  color: white;
}

.nav-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .comparison-grid {
    grid-template-columns: 1fr;
  }
  
  .demo-actions {
    flex-direction: column;
  }
  
  .nav-links {
    flex-direction: column;
  }
  
  .info-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}
</style>
