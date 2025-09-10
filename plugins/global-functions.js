// Plugin để thêm global functions
export default defineNuxtPlugin(() => {
  return {
    provide: {
      // Format ngày đơn giản
      formatDate: (date) => {
        return new Date(date).toLocaleDateString('vi-VN')
      },
      
      // Format tiền tệ
      formatMoney: (amount) => {
        return new Intl.NumberFormat('vi-VN', {
          style: 'currency',
          currency: 'VND'
        }).format(amount)
      },
      
      // Capitalize text
      capitalize: (text) => {
        return text.charAt(0).toUpperCase() + text.slice(1)
      },
      
      // Random ID generator
      generateId: () => {
        return Math.random().toString(36).substring(2, 15)
      }
    }
  }
})
