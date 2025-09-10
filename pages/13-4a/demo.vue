<script setup>
// Import CSS file
import '~/assets/css/main.css'

// Page meta
useHead({
  title: 'CSS, Image & SVG Demo - Nuxt.js',
  meta: [
    { name: 'description', content: 'Demo how to use CSS, Images and SVG in Nuxt.js 3' }
  ]
})

// Reactive data
const showModal = ref(false)
const imageLoaded = ref(false)

// Methods
const toggleModal = () => {
  showModal.value = !showModal.value
}

const onImageLoad = () => {
  imageLoaded.value = true
}
</script>

<template>
  <div class="container">
    <!-- Header Section -->
    <header class="card fade-in">
      <div class="header-content">
        <div class="header-text">
          <h1>🎨 CSS, Image & SVG Demo</h1>
          <p>Learn how to use CSS, Images and SVG in Nuxt.js 3</p>
          <button class="btn" @click="toggleModal">View Details</button>
        </div>
        
        <!-- SVG Icon -->
        <div class="header-icon">
          <svg width="100" height="100" viewBox="0 0 100 100" class="nuxt-icon">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#00DC82"/>
                <stop offset="100%" style="stop-color:#003543"/>
              </linearGradient>
            </defs>
            <rect x="10" y="10" width="80" height="80" rx="20" fill="url(#gradient)"/>
            <text x="50" y="60" text-anchor="middle" fill="white" font-size="24" font-weight="bold">N</text>
          </svg>
        </div>
      </div>
    </header>

    <!-- CSS Demo Section -->
    <section class="card fade-in">
      <h2>📝 CSS Demo</h2>
      <p>This page uses:</p>
      <ul class="demo-list">
        <li>✅ Global CSS from <code>assets/css/main.css</code></li>
        <li>✅ CSS Variables for theming</li>
        <li>✅ Scoped CSS in components</li>
        <li>✅ CSS animations and transitions</li>
        <li>✅ Responsive design</li>
      </ul>
      
      <div class="css-demo-box">
        <p>This box uses CSS variables and hover effects!</p>
      </div>
    </section>

    <!-- Image Demo Section -->
    <section class="card fade-in">
      <h2>🖼️ Image Demo</h2>
      
      <div class="image-grid">
        <!-- Image from assets (processed by Vite) -->
        <div class="image-item">
          <h3>Assets Image</h3>
          <p>From <code>~/assets/images/</code> (processed by Vite)</p>
          <img 
            src="~/assets/images/nuxt-overview.png" 
            alt="Nuxt Overview from Assets"
            class="responsive-image"
            :class="{ 'loaded': imageLoaded }"
            @load="onImageLoad"
          />
        </div>

        <!-- Image from public (static) -->
        <div class="image-item">
          <h3>Public Image</h3>
          <p>From <code>/public/images/</code> (static)</p>
          <img 
            src="/images/nuxt-logo.png" 
            alt="Nuxt Logo from Public"
            class="responsive-image"
          />
        </div>
      </div>
    </section>

    <!-- SVG Demo Section -->
    <section class="card fade-in">
      <h2>🎯 SVG Demo</h2>
      
      <div class="svg-gallery">
        <!-- Inline SVG -->
        <div class="svg-item">
          <h3>Inline SVG</h3>
          <svg width="150" height="150" viewBox="0 0 150 150" class="svg-demo">
            <circle cx="75" cy="75" r="60" fill="#00DC82" opacity="0.3"/>
            <circle cx="75" cy="75" r="40" fill="#00DC82" opacity="0.6"/>
            <circle cx="75" cy="75" r="20" fill="#00DC82"/>
            <text x="75" y="80" text-anchor="middle" fill="white" font-weight="bold">CSS</text>
          </svg>
        </div>

        <!-- Animated SVG -->
        <div class="svg-item">
          <h3>Animated SVG</h3>
          <svg width="150" height="150" viewBox="0 0 150 150" class="svg-animated">
            <rect x="25" y="25" width="100" height="100" rx="15" fill="#003543">
              <animate attributeName="fill" values="#003543;#00DC82;#003543" dur="3s" repeatCount="indefinite"/>
            </rect>
            <text x="75" y="85" text-anchor="middle" fill="white" font-weight="bold">SVG</text>
          </svg>
        </div>

        <!-- SVG with CSS hover -->
        <div class="svg-item">
          <h3>Interactive SVG</h3>
          <svg width="150" height="150" viewBox="0 0 150 150" class="svg-interactive">
            <polygon points="75,20 130,130 20,130" fill="#00DC82" class="triangle"/>
            <text x="75" y="100" text-anchor="middle" fill="white" font-weight="bold">HOVER</text>
          </svg>
        </div>
      </div>
    </section>

    <!-- Modal Demo -->
    <div v-if="showModal" class="modal-overlay" @click="toggleModal">
      <div class="modal-content" @click.stop>
        <h3>📚 Nuxt.js Assets Guide</h3>
        <div class="modal-body">
          <h4>Assets vs Public:</h4>
          <ul>
            <li><strong>~/assets/</strong> - Processed by Vite (optimization, bundling)</li>
            <li><strong>/public/</strong> - Static files served directly</li>
          </ul>
          
          <h4>CSS Import Methods:</h4>
          <ul>
            <li>Global CSS in <code>nuxt.config.ts</code></li>
            <li>Import in components with <code>import</code></li>
            <li>Scoped CSS with <code>&lt;style scoped&gt;</code></li>
          </ul>
        </div>
        <button class="btn" @click="toggleModal">Close</button>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="navigation">
      <NuxtLink to="/" class="btn">🏠 Home</NuxtLink>
      <NuxtLink to="/13-example" class="btn">📚 Lesson 13</NuxtLink>
    </nav>
  </div>
</template>

<style scoped>
/* Header Styles */
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
}

.header-text h1 {
  color: var(--secondary-color);
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

.header-text p {
  color: var(--text-color);
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.nuxt-icon {
  transition: transform 0.3s ease;
}

.nuxt-icon:hover {
  transform: rotate(360deg) scale(1.1);
}

/* Demo List */
.demo-list {
  margin: 1rem 0;
  padding-left: 2rem;
}

.demo-list li {
  margin: 0.5rem 0;
  color: var(--text-color);
}

.demo-list code {
  background: #f1f5f9;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Fira Code', monospace;
  color: #e11d48;
}

/* CSS Demo Box */
.css-demo-box {
  background: linear-gradient(135deg, var(--primary-color), #00b768);
  color: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  text-align: center;
  font-weight: 600;
  margin: 1rem 0;
  transition: all 0.3s ease;
  cursor: pointer;
}

.css-demo-box:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 25px rgba(0, 220, 130, 0.3);
}

/* Image Grid */
.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.image-item h3 {
  color: var(--secondary-color);
  margin-bottom: 0.5rem;
}

.image-item p {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.image-item img.loaded {
  animation: imageLoadAnimation 0.5s ease-out;
}

@keyframes imageLoadAnimation {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

/* SVG Gallery */
.svg-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.svg-item {
  text-align: center;
}

.svg-item h3 {
  color: var(--secondary-color);
  margin-bottom: 1rem;
}

.svg-demo, .svg-animated {
  border: 2px solid #e2e8f0;
  border-radius: var(--border-radius);
  padding: 1rem;
  background: white;
}

.svg-interactive {
  border: 2px solid #e2e8f0;
  border-radius: var(--border-radius);
  padding: 1rem;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.svg-interactive:hover .triangle {
  fill: #003543;
  transform-origin: center;
  animation: triangleRotate 0.5s ease;
}

@keyframes triangleRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(180deg); }
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  max-width: 500px;
  width: 90%;
  animation: modalSlideIn 0.3s ease;
}

.modal-body {
  margin: 1rem 0;
}

.modal-body h4 {
  color: var(--secondary-color);
  margin: 1rem 0 0.5rem 0;
}

.modal-body ul {
  margin-left: 1.5rem;
}

.modal-body li {
  margin: 0.3rem 0;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes modalSlideIn {
  from { transform: translateY(-50px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Navigation */
.navigation {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    text-align: center;
  }
  
  .header-text h1 {
    font-size: 2rem;
  }
  
  .image-grid, .svg-gallery {
    grid-template-columns: 1fr;
  }
  
  .navigation {
    flex-direction: column;
  }
}
</style>
