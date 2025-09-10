<script setup>
const route = useRoute()

// Reactive navigation state
const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

// Close menu when route changes
watch(() => route.path, () => {
  isMenuOpen.value = false
})

// Navigation items
const navigationItems = [
  { path: '/', label: '🏠 Trang chủ', icon: '🏠' },
  { path: '/about', label: 'ℹ️ Giới thiệu', icon: 'ℹ️' },
  { path: '/contact', label: '📞 Liên hệ', icon: '📞' },
  { path: '/13-example', label: '📚 Bài 13', icon: '📚' }
]

// Current year for footer
const currentYear = new Date().getFullYear()
</script>

<template>
  <div class="default-layout">
    <!-- Header -->
    <header class="header">
      <div class="header-container">
        <!-- Logo -->
        <div class="logo">
          <NuxtLink to="/" class="logo-link">
            <span class="logo-icon">🚀</span>
            <span class="logo-text">Nuxt Learning</span>
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <nav class="desktop-nav">
          <NuxtLink
            v-for="item in navigationItems"
            :key="item.path"
            :to="item.path"
            :class="['nav-link', { active: route.path === item.path }]"
          >
            <span class="nav-icon">{{ item.icon }}</span>
            <span class="nav-text">{{ item.label.replace(/^[^\s]+ /, '') }}</span>
          </NuxtLink>
        </nav>

        <!-- Mobile Menu Button -->
        <button 
          class="mobile-menu-btn"
          @click="toggleMenu"
          :class="{ active: isMenuOpen }"
        >
          <span class="menu-line"></span>
          <span class="menu-line"></span>
          <span class="menu-line"></span>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <Transition name="mobile-menu">
        <nav v-show="isMenuOpen" class="mobile-nav">
          <NuxtLink
            v-for="item in navigationItems"
            :key="item.path"
            :to="item.path"
            :class="['mobile-nav-link', { active: route.path === item.path }]"
            @click="isMenuOpen = false"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </Transition>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-content">
          <div class="footer-section">
            <h3>📚 Nuxt Learning</h3>
            <p>Học Nuxt.js từ cơ bản đến nâng cao với các ví dụ thực tế</p>
          </div>
          
          <div class="footer-section">
            <h4>🔗 Liên kết nhanh</h4>
            <div class="footer-links">
              <NuxtLink to="/">Trang chủ</NuxtLink>
              <NuxtLink to="/about">Giới thiệu</NuxtLink>
              <NuxtLink to="/contact">Liên hệ</NuxtLink>
              <NuxtLink to="/13-example">Bài học</NuxtLink>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>📖 Chương trình học</h4>
            <div class="footer-links">
              <span>Bài 13: Pages & Routing</span>
              <span>Bài 13.2: Layouts</span>
              <span>Bài 13.3: Components</span>
              <span>Và nhiều hơn nữa...</span>
            </div>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} Nuxt Learning. Made with ❤️ for education.</p>
          <div class="footer-meta">
            <span>Powered by Nuxt.js</span>
            <span>•</span>
            <span>Default Layout</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.default-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;
}

/* Header Styles */
.header {
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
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

.logo-text {
  display: none;
}

@media (min-width: 768px) {
  .logo-text {
    display: inline;
  }
}

.desktop-nav {
  display: none;
  gap: 1rem;
}

@media (min-width: 768px) {
  .desktop-nav {
    display: flex;
  }
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  text-decoration: none;
  color: #666;
  border-radius: 6px;
  transition: all 0.2s;
  font-weight: 500;
}

.nav-link:hover,
.nav-link.active {
  background: #007bff;
  color: white;
  transform: translateY(-1px);
}

.nav-icon {
  font-size: 1rem;
}

.mobile-menu-btn {
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  width: 2rem;
  height: 2rem;
  position: relative;
}

@media (min-width: 768px) {
  .mobile-menu-btn {
    display: none;
  }
}

.menu-line {
  width: 100%;
  height: 2px;
  background: #333;
  transition: all 0.3s;
  transform-origin: center;
}

.mobile-menu-btn.active .menu-line:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.mobile-menu-btn.active .menu-line:nth-child(2) {
  opacity: 0;
}

.mobile-menu-btn.active .menu-line:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

.mobile-nav {
  background: white;
  border-top: 1px solid #e9ecef;
  padding: 1rem 0;
}

.mobile-nav-link {
  display: block;
  padding: 0.8rem 2rem;
  text-decoration: none;
  color: #333;
  border-bottom: 1px solid #f8f9fa;
  transition: all 0.2s;
}

.mobile-nav-link:hover,
.mobile-nav-link.active {
  background: #007bff;
  color: white;
}

/* Mobile menu transitions */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Main Content */
.main-content {
  flex: 1;
  padding: 2rem 0;
}

/* Footer Styles */
.footer {
  background: #343a40;
  color: white;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem 1rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section h3,
.footer-section h4 {
  margin: 0 0 1rem 0;
  color: #fff;
}

.footer-section h3 {
  font-size: 1.3rem;
}

.footer-section h4 {
  font-size: 1.1rem;
}

.footer-section p {
  color: #adb5bd;
  line-height: 1.5;
  margin: 0;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-links a {
  color: #adb5bd;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: #007bff;
}

.footer-links span {
  color: #6c757d;
  font-size: 0.9rem;
}

.footer-bottom {
  border-top: 1px solid #495057;
  padding-top: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-bottom p {
  margin: 0;
  color: #adb5bd;
}

.footer-meta {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  color: #6c757d;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
  
  .header-container {
    padding: 1rem;
  }
  
  .footer-container {
    padding: 2rem 1rem 1rem;
  }
}

/* Global styles for pages using this layout */
:global(body) {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
}

:global(*) {
  box-sizing: border-box;
}
</style>
