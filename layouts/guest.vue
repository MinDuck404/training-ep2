<template>
  <div class="guest-layout">
    <!-- Header -->
    <header class="guest-header">
      <div class="header-container">
        <div class="logo">
          <NuxtLink to="/" class="logo-link">
            <span class="logo-icon">🔓</span>
            <span class="logo-text">Guest Mode</span>
          </NuxtLink>
        </div>
        
        <div class="header-actions">
          <span class="welcome-text">👋 Chào mừng khách viếng thăm!</span>
        </div>
      </div>
    </header>

    <!-- Main Content Area -->
    <main class="guest-main">
      <!-- Content Wrapper -->
      <div class="content-wrapper">
        <!-- Side Panel -->
        <aside class="side-panel">
          <div class="panel-content">
            <h3>🌟 Chế độ khách</h3>
            <p>Bạn đang xem trang trong chế độ khách. Đây là ví dụ về layout riêng biệt trong Nuxt.js.</p>
            
            <div class="guest-features">
              <div class="feature">
                <span class="feature-icon">👁️</span>
                <span>Chỉ xem nội dung</span>
              </div>
              <div class="feature">
                <span class="feature-icon">🔒</span>
                <span>Quyền hạn chế</span>
              </div>
              <div class="feature">
                <span class="feature-icon">📱</span>
                <span>Giao diện đơn giản</span>
              </div>
            </div>

            <div class="quick-actions">
              <h4>🚀 Hành động nhanh</h4>
              <NuxtLink to="/" class="action-btn">
                🏠 Về trang chủ
              </NuxtLink>
              <NuxtLink to="/about" class="action-btn">
                ℹ️ Tìm hiểu thêm
              </NuxtLink>
            </div>
          </div>
        </aside>

        <!-- Main Content -->
        <div class="main-content">
          <slot />
        </div>
      </div>
    </main>

    <!-- Simple Footer -->
    <footer class="guest-footer">
      <div class="footer-container">
        <div class="footer-info">
          <span>🔓 Guest Layout</span>
          <span>•</span>
          <span>Nuxt.js Layout Demo</span>
          <span>•</span>
          <span>{{ new Date().getFullYear() }}</span>
        </div>
        
        <div class="layout-indicator">
          <span class="indicator-dot"></span>
          <span>Layout: guest.vue</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.guest-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-attachment: fixed;
}

/* Header */
.guest-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
}

.logo-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #333;
  font-weight: bold;
  font-size: 1.2rem;
}

.logo-icon {
  font-size: 1.5rem;
}

.welcome-text {
  color: #666;
  font-size: 0.9rem;
  font-weight: 500;
}

/* Main Content */
.guest-main {
  flex: 1;
  padding: 2rem 0;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  padding: 0 2rem;
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}

/* Side Panel */
.side-panel {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 0;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  height: fit-content;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.panel-content {
  padding: 2rem;
}

.panel-content h3 {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.3rem;
}

.panel-content p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.guest-features {
  margin-bottom: 2rem;
}

.feature {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 0.8rem;
  color: #555;
}

.feature-icon {
  font-size: 1.2rem;
  width: 1.5rem;
  text-align: center;
}

.quick-actions h4 {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.1rem;
}

.action-btn {
  display: block;
  padding: 0.6rem 1rem;
  background: rgba(0, 123, 255, 0.1);
  color: #007bff;
  text-decoration: none;
  border-radius: 6px;
  margin-bottom: 0.5rem;
  border: 1px solid rgba(0, 123, 255, 0.2);
  transition: all 0.2s;
  font-size: 0.9rem;
}

.action-btn:hover {
  background: #007bff;
  color: white;
  transform: translateX(4px);
}

/* Main Content Area */
.main-content {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  min-height: 400px;
}

/* Footer */
.guest-footer {
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  color: white;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
}

.layout-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
}

.indicator-dot {
  width: 8px;
  height: 8px;
  background: #28a745;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(40, 167, 69, 0.7);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(40, 167, 69, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(40, 167, 69, 0);
  }
}

@media (max-width: 768px) {
  .header-container,
  .footer-container {
    padding: 1rem;
  }
  
  .content-wrapper {
    padding: 0 1rem;
  }
  
  .panel-content,
  .main-content {
    padding: 1.5rem;
  }
  
  .welcome-text {
    display: none;
  }
  
  .footer-container {
    flex-direction: column;
    text-align: center;
  }
}

/* Additional responsive adjustments */
@media (max-width: 1024px) {
  .side-panel {
    order: 2;
  }
  
  .main-content {
    order: 1;
  }
}
</style>
