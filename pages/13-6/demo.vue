<script setup>
// Sử dụng các plugins đã tạo
const { $formatDate, $formatMoney, $capitalize, $generateId } = useNuxtApp()

// Simple toast system trong component
const toasts = ref([])

const showToast = (message, type = 'info') => {
  const id = Math.random().toString(36).substring(2, 15)
  const toast = {
    id,
    message,
    type,
    timestamp: Date.now()
  }
  
  toasts.value.push(toast)
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    removeToast(id)
  }, 3000)
  
  return id
}

const removeToast = (id) => {
  const index = toasts.value.findIndex(toast => toast.id === id)
  if (index > -1) {
    toasts.value.splice(index, 1)
  }
}

// Sample data
const sampleDate = new Date()
const sampleAmount = 1500000
const sampleText = "hello world"
const items = ref([
  { id: 1, name: "Laptop", price: 25000000, date: "2024-01-15" },
  { id: 2, name: "Mouse", price: 500000, date: "2024-01-20" },
  { id: 3, name: "Keyboard", price: 1500000, date: "2024-01-25" }
])

// Methods
const showSuccessToast = () => {
  showToast('Thành công! Dữ liệu đã được lưu.', 'success')
}

const showErrorToast = () => {
  showToast('Lỗi! Có gì đó không đúng.', 'error')
}

const showWarningToast = () => {
  showToast('Cảnh báo! Kiểm tra lại dữ liệu.', 'warning')
}

const showInfoToast = () => {
  showToast('Thông tin: Plugin đang hoạt động tốt!', 'info')
}

const addNewItem = () => {
  const newItem = {
    id: items.value.length + 1,
    name: $capitalize('new item'),
    price: Math.floor(Math.random() * 10000000),
    date: new Date().toISOString().split('T')[0]
  }
  items.value.push(newItem)
  showToast(`Đã thêm: ${newItem.name}`, 'success')
}

// Reactive ID for demo
const currentId = ref($generateId())
const generateNewId = () => {
  currentId.value = $generateId()
}

// Page title
useHead({
  title: 'Plugins Demo - Nuxt.js'
})
</script>

<template>
  <div class="plugins-demo">
    <div class="container">
      <h1>🔌 Plugins Demo - Bài 13.6</h1>
      <p>Sử dụng Plugins để mở rộng chức năng Nuxt.js</p>

      <!-- Global Functions Demo -->
      <section class="demo-section">
        <h2>🛠️ Global Functions Plugin</h2>
        <div class="demo-box">
          <div class="function-demo">
            <h3>Format Date:</h3>
            <p>Raw: {{ sampleDate }}</p>
            <p>Formatted: <strong>{{ $formatDate(sampleDate) }}</strong></p>
          </div>

          <div class="function-demo">
            <h3>Format Money:</h3>
            <p>Raw: {{ sampleAmount }}</p>
            <p>Formatted: <strong>{{ $formatMoney(sampleAmount) }}</strong></p>
          </div>

          <div class="function-demo">
            <h3>Capitalize Text:</h3>
            <p>Raw: "{{ sampleText }}"</p>
            <p>Formatted: <strong>"{{ $capitalize(sampleText) }}"</strong></p>
          </div>

          <div class="function-demo">
            <h3>Generate ID:</h3>
            <p>Random ID: <strong>{{ currentId }}</strong></p>
            <button @click="generateNewId" class="btn btn-primary">
              Generate New ID
            </button>
          </div>
        </div>
      </section>

      <!-- Toast Plugin Demo -->
      <section class="demo-section">
        <h2>🍞 Toast Plugin</h2>
        <div class="demo-box">
          <p>Click các button để test toast notifications:</p>
          <div class="toast-buttons">
            <button @click="showSuccessToast" class="btn btn-success">
              ✅ Success Toast
            </button>
            <button @click="showErrorToast" class="btn btn-error">
              ❌ Error Toast
            </button>
            <button @click="showWarningToast" class="btn btn-warning">
              ⚠️ Warning Toast
            </button>
            <button @click="showInfoToast" class="btn btn-info">
              ℹ️ Info Toast
            </button>
          </div>
        </div>
      </section>

      <!-- Data Table Demo -->
      <section class="demo-section">
        <h2>📊 Plugin Functions + Data</h2>
        <div class="demo-box">
          <div class="table-header">
            <h3>Danh sách sản phẩm</h3>
            <button @click="addNewItem" class="btn btn-primary">
              ➕ Thêm sản phẩm
            </button>
          </div>
          
          <div class="table-container">
            <table class="simple-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tên sản phẩm</th>
                  <th>Giá</th>
                  <th>Ngày</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in items" :key="item.id">
                  <td>{{ item.id }}</td>
                  <td>{{ $capitalize(item.name) }}</td>
                  <td>{{ $formatMoney(item.price) }}</td>
                  <td>{{ $formatDate(item.date) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Navigation -->
      <div class="navigation">
        <NuxtLink to="/">🏠 Home</NuxtLink>
        <NuxtLink to="/13-5b/demo">🔧 Lesson 13.5b</NuxtLink>
      </div>
    </div>

    <!-- Toast Container -->
    <div class="toast-container">
      <!-- Debug info -->
      <div v-if="toasts.length === 0" class="toast-debug">
        <p>No toasts yet - Click buttons to test!</p>
      </div>
      
      <div 
        v-for="toast in toasts" 
        :key="toast.id"
        class="toast"
        :class="`toast-${toast.type}`"
        @click="removeToast(toast.id)"
      >
        <span>{{ toast.message }}</span>
        <button class="toast-close" @click.stop="removeToast(toast.id)">×</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.plugins-demo {
  min-height: 100vh;
  background: #f8fafc;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  color: #1e40af;
  text-align: center;
  margin-bottom: 10px;
  font-size: 2rem;
}

h2 {
  color: #059669;
  margin-bottom: 15px;
  font-size: 1.25rem;
}

h3 {
  color: #374151;
  margin-bottom: 10px;
  font-size: 1.1rem;
}

.demo-section {
  margin: 30px 0;
}

.demo-box {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  background: white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.function-demo {
  margin: 15px 0;
  padding: 15px;
  background: #f9fafb;
  border-radius: 6px;
  border-left: 4px solid #3b82f6;
}

.function-demo p {
  margin: 5px 0;
}

.toast-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-primary:hover {
  background: #2563eb;
}

.btn-success {
  background: #10b981;
  color: white;
}

.btn-success:hover {
  background: #059669;
}

.btn-error {
  background: #ef4444;
  color: white;
}

.btn-error:hover {
  background: #dc2626;
}

.btn-warning {
  background: #f59e0b;
  color: white;
}

.btn-warning:hover {
  background: #d97706;
}

.btn-info {
  background: #6366f1;
  color: white;
}

.btn-info:hover {
  background: #4f46e5;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.table-container {
  overflow-x: auto;
}

.simple-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
}

.simple-table th,
.simple-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e5e7eb;
}

.simple-table th {
  background: #f3f4f6;
  font-weight: 600;
  color: #374151;
}

.simple-table tr:hover {
  background: #f9fafb;
}

.navigation {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 40px;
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

/* Toast Styles */
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.toast-debug {
  background: #374151;
  color: white;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
}

.toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 6px;
  color: white;
  min-width: 300px;
  cursor: pointer;
  animation: slideIn 0.3s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.toast-success {
  background: #10b981;
}

.toast-error {
  background: #ef4444;
}

.toast-warning {
  background: #f59e0b;
}

.toast-info {
  background: #6366f1;
}

.toast-close {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  margin-left: 10px;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .container {
    padding: 15px;
  }
  
  .toast-buttons {
    flex-direction: column;
  }
  
  .table-header {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
  
  .navigation {
    flex-direction: column;
    align-items: center;
  }
  
  .toast {
    min-width: 250px;
  }
}
</style>
