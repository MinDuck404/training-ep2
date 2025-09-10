<template>
  <div class="hello-component">
    <div class="card">
      <div class="card-header">
        <h3>👋 Hello Component</h3>
        <span class="component-type">Regular Component</span>
      </div>
      
      <div class="card-body">
        <p>Đây là một component thông thường trong Nuxt.js</p>
        
        <div class="features">
          <div class="feature">
            ✅ Render ở server (SSR)
          </div>
          <div class="feature">
            ✅ Hydrate ở client
          </div>
          <div class="feature">
            ✅ Auto-import từ thư mục components/
          </div>
        </div>

        <div class="demo-counter">
          <p>Demo counter: <strong>{{ count }}</strong></p>
          <div class="counter-controls">
            <button @click="decrement" class="btn btn-secondary">-</button>
            <button @click="increment" class="btn btn-primary">+</button>
            <button @click="reset" class="btn btn-outline">Reset</button>
          </div>
        </div>

        <div class="timestamp">
          <small>🕐 Component created at: {{ createdAt }}</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Reactive state
const count = ref(0)
const createdAt = ref('')

// Methods
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}

// Set creation time when component mounts
onMounted(() => {
  createdAt.value = new Date().toLocaleTimeString('vi-VN')
})
</script>

<style scoped>
.hello-component {
  margin: 1rem 0;
}

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  overflow: hidden;
  border: 2px solid #e9ecef;
  transition: all 0.3s;
}

.card:hover {
  border-color: #007bff;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
}

.card-header {
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  font-size: 1.2rem;
}

.component-type {
  background: rgba(255,255,255,0.2);
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-size: 0.8rem;
}

.card-body {
  padding: 1.5rem;
}

.features {
  display: grid;
  gap: 0.5rem;
  margin: 1rem 0;
}

.feature {
  background: #f8f9fa;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 0.9rem;
  border-left: 3px solid #28a745;
}

.demo-counter {
  background: #e9ecef;
  padding: 1rem;
  border-radius: 6px;
  margin: 1rem 0;
  text-align: center;
}

.counter-controls {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  margin-top: 1rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-primary:hover {
  background: #0056b3;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #545b62;
}

.btn-outline {
  background: transparent;
  border: 2px solid #007bff;
  color: #007bff;
}

.btn-outline:hover {
  background: #007bff;
  color: white;
}

.timestamp {
  margin-top: 1rem;
  text-align: center;
  color: #666;
}
</style>
