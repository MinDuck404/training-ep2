<script setup>
// Sử dụng các composables - tự động import
const { count, increment, decrement, reset } = useCounter()
const { movies, filteredMovies, fetchMovies, isLoading, searchTerm, addMovie } = useMovies()
const { theme, toggleTheme } = useTheme()

// Form data cho thêm movie
const newMovieTitle = ref('')
const newMovieYear = ref('')

// Methods
const handleAddMovie = () => {
  if (newMovieTitle.value && newMovieYear.value) {
    addMovie(newMovieTitle.value, newMovieYear.value)
    newMovieTitle.value = ''
    newMovieYear.value = ''
  }
}

// Page meta
useHead({
  title: 'Composables Demo - Nuxt.js',
  meta: [
    { name: 'description', content: 'Demo of Nuxt.js Composables - reusable logic functions' }
  ]
})
</script>

<template>
  <div class="page" :class="theme">
    <div class="container">
      <header>
        <h1>🧩 Composables Demo</h1>
        <p>Reusable logic functions in Nuxt.js</p>
        <button @click="toggleTheme" class="theme-btn">
          Switch to {{ theme === 'light' ? 'Dark' : 'Light' }} Theme
        </button>
      </header>

      <!-- Counter Composable Demo -->
      <section class="demo-section">
        <h2>📊 useCounter() Composable</h2>
        <div class="counter-demo">
          <p>Count: <strong>{{ count }}</strong></p>
          <div class="buttons">
            <button @click="increment">+1</button>
            <button @click="decrement">-1</button>
            <button @click="reset">Reset</button>
          </div>
        </div>
        <div class="code-info">
          <p><strong>File:</strong> <code>composables/useCounter.ts</code></p>
          <p><strong>Auto-import:</strong> No need to import manually</p>
        </div>
      </section>

      <!-- Movies Composable Demo -->
      <section class="demo-section">
        <h2>🎬 useMovies() Composable</h2>
        
        <!-- Search -->
        <div class="search-section">
          <input 
            v-model="searchTerm" 
            placeholder="Search movies..." 
            class="search-input"
          />
          <button @click="fetchMovies" :disabled="isLoading" class="fetch-btn">
            {{ isLoading ? 'Loading...' : 'Refresh Movies' }}
          </button>
        </div>

        <!-- Add Movie Form -->
        <div class="add-movie-section">
          <h3>Add New Movie</h3>
          <div class="form-row">
            <input 
              v-model="newMovieTitle" 
              placeholder="Movie title" 
              class="form-input"
            />
            <input 
              v-model="newMovieYear" 
              placeholder="Year" 
              type="number"
              class="form-input"
            />
            <button @click="handleAddMovie" class="add-btn">Add</button>
          </div>
        </div>

        <!-- Movies List -->
        <div class="movies-list">
          <h3>Movies ({{ filteredMovies.length }})</h3>
          <div v-if="isLoading" class="loading">Loading movies...</div>
          <ul v-else class="movies">
            <li v-for="movie in filteredMovies" :key="movie.id" class="movie-item">
              <span class="movie-title">{{ movie.title }}</span>
              <span class="movie-year">({{ movie.year }})</span>
            </li>
          </ul>
        </div>

        <div class="code-info">
          <p><strong>Features:</strong> Reactive state, computed properties, async operations</p>
        </div>
      </section>

      <!-- Theme Composable Demo -->
      <section class="demo-section">
        <h2>🌙 useTheme() Composable</h2>
        <div class="theme-demo">
          <p>Current theme: <strong>{{ theme }}</strong></p>
          <p>This composable uses:</p>
          <ul>
            <li>✅ useState() for global state</li>
            <li>✅ localStorage for persistence</li>
            <li>✅ Auto-applied to entire page</li>
          </ul>
        </div>
        <div class="code-info">
          <p><strong>Global state:</strong> Shared across all components</p>
        </div>
      </section>

      <!-- Navigation -->
      <nav class="navigation">
        <NuxtLink to="/" class="nav-btn">🏠 Home</NuxtLink>
        <NuxtLink to="/13-example" class="nav-btn">📚 Lesson 13</NuxtLink>
      </nav>
    </div>
  </div>
</template>

<style scoped>
/* Base styles */
.page {
  min-height: 100vh;
  transition: all 0.3s ease;
}

.page.light {
  background: #f8fafc;
  color: #1f2937;
}

.page.dark {
  background: #1f2937;
  color: #f9fafb;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

/* Header */
header {
  text-align: center;
  margin-bottom: 3rem;
}

header h1 {
  margin-bottom: 0.5rem;
  font-size: 2.5rem;
}

header p {
  margin-bottom: 1rem;
  opacity: 0.7;
}

.theme-btn {
  padding: 0.5rem 1rem;
  border: 1px solid currentColor;
  background: transparent;
  color: inherit;
  border-radius: 4px;
  cursor: pointer;
}

.theme-btn:hover {
  background: currentColor;
  color: var(--bg-color);
}

/* Demo sections */
.demo-section {
  margin-bottom: 3rem;
  padding: 2rem;
  border: 1px solid rgba(128, 128, 128, 0.2);
  border-radius: 8px;
}

.demo-section h2 {
  margin-bottom: 1rem;
  color: #2563eb;
}

.page.dark .demo-section h2 {
  color: #60a5fa;
}

.demo-section h3 {
  margin: 1rem 0 0.5rem 0;
  font-size: 1.1rem;
}

/* Counter demo */
.counter-demo {
  margin-bottom: 1rem;
}

.counter-demo p {
  font-size: 1.2rem;
  margin-bottom: 1rem;
}

.buttons {
  display: flex;
  gap: 0.5rem;
}

.buttons button {
  padding: 0.5rem 1rem;
  border: 1px solid #2563eb;
  background: #2563eb;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

.buttons button:hover {
  background: #1d4ed8;
}

/* Movies demo */
.search-section {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 1rem;
}

.page.dark .search-input {
  background: #374151;
  border-color: #4b5563;
  color: #f9fafb;
}

.fetch-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #059669;
  background: #059669;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

.fetch-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.add-movie-section {
  margin-bottom: 2rem;
}

.form-row {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}

.form-input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
}

.page.dark .form-input {
  background: #374151;
  border-color: #4b5563;
  color: #f9fafb;
}

.add-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #7c3aed;
  background: #7c3aed;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

.movies {
  list-style: none;
  padding: 0;
}

.movie-item {
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(128, 128, 128, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.movie-title {
  font-weight: 500;
}

.movie-year {
  opacity: 0.7;
  font-size: 0.9rem;
}

.loading {
  text-align: center;
  padding: 2rem;
  opacity: 0.7;
}

/* Theme demo */
.theme-demo ul {
  margin: 1rem 0;
  padding-left: 2rem;
}

.theme-demo li {
  margin: 0.25rem 0;
}

/* Code info */
.code-info {
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 4px;
  font-size: 0.9rem;
}

.page.dark .code-info {
  background: rgba(255, 255, 255, 0.05);
}

.code-info code {
  background: rgba(0, 0, 0, 0.1);
  padding: 0.1rem 0.3rem;
  border-radius: 2px;
  font-family: monospace;
}

.page.dark .code-info code {
  background: rgba(255, 255, 255, 0.1);
}

/* Navigation */
.navigation {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(128, 128, 128, 0.2);
}

.nav-btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #2563eb;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s;
}

.nav-btn:hover {
  background: #1d4ed8;
  transform: translateY(-1px);
}

/* Responsive */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .search-section, .form-row {
    flex-direction: column;
  }
  
  .navigation {
    flex-direction: column;
  }
  
  header h1 {
    font-size: 2rem;
  }
}
</style>
