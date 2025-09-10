// Plugin để tạo toast notifications đơn giản
import { ref, readonly } from 'vue'

export default defineNuxtPlugin(() => {
  const toasts = ref([])

  const showToast = (message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 15)
    const toast = {
      id,
      message,
      type, // 'success', 'error', 'warning', 'info'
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

  return {
    provide: {
      toast: {
        show: showToast,
        remove: removeToast,
        list: readonly(toasts)
      }
    }
  }
})
