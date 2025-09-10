<script setup>
const formData = ref({
  name: '',
  email: '',
  message: ''
})

const submitted = ref(false)

const submitForm = () => {
  if (formData.value.name && formData.value.email && formData.value.message) {
    submitted.value = true
    setTimeout(() => {
      submitted.value = false
      formData.value = { name: '', email: '', message: '' }
    }, 3000)
  }
}
</script>

<template>
  <div class="contact-page">
    <h1>📞 Liên hệ</h1>
    
    <div v-if="submitted" class="success-message">
      ✅ Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.
    </div>

    <form v-else @submit.prevent="submitForm" class="contact-form">
      <div class="form-group">
        <label for="name">Họ tên:</label>
        <input 
          id="name"
          v-model="formData.name" 
          type="text" 
          placeholder="Nhập họ tên của bạn"
          required
        >
      </div>

      <div class="form-group">
        <label for="email">Email:</label>
        <input 
          id="email"
          v-model="formData.email" 
          type="email" 
          placeholder="your@email.com"
          required
        >
      </div>

      <div class="form-group">
        <label for="message">Tin nhắn:</label>
        <textarea 
          id="message"
          v-model="formData.message" 
          placeholder="Nội dung tin nhắn..."
          rows="5"
          required
        ></textarea>
      </div>

      <button type="submit" class="btn btn-submit">
        📩 Gửi tin nhắn
      </button>
    </form>

    <div class="navigation">
      <NuxtLink to="/" class="btn btn-back">🏠 Về trang chủ</NuxtLink>
      <NuxtLink to="/about" class="btn btn-back">ℹ️ Giới thiệu</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.contact-page {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
}

.success-message {
  background: #d4edda;
  color: #155724;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #c3e6cb;
  margin-bottom: 2rem;
}

.contact-form {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #ced4da;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

.btn {
  padding: 0.8rem 1.5rem;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s;
  display: inline-block;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.btn-submit {
  background: #28a745;
  color: white;
  width: 100%;
}

.btn-submit:hover {
  background: #218838;
}

.btn-back {
  background: #6c757d;
  color: white;
  margin-right: 1rem;
}

.btn-back:hover {
  background: #5a6268;
  transform: translateY(-1px);
}

.navigation {
  margin-top: 2rem;
}
</style>
