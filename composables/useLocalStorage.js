// useLocalStorage.js - LocalStorage composable
export const useLocalStorage = (key, defaultValue = null) => {
  const data = ref(defaultValue)

  // Load data from localStorage on client side
  onMounted(() => {
    if (process.client) {
      const saved = localStorage.getItem(key)
      if (saved) {
        try {
          data.value = JSON.parse(saved)
        } catch (e) {
          data.value = saved
        }
      }
    }
  })

  // Watch for changes and save to localStorage
  watch(data, (newValue) => {
    if (process.client) {
      localStorage.setItem(key, JSON.stringify(newValue))
    }
  }, { deep: true })

  const clear = () => {
    data.value = defaultValue
    if (process.client) {
      localStorage.removeItem(key)
    }
  }

  return {
    data,
    clear
  }
}
