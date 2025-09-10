// useCounter.js - Simple counter composable
export const useCounter = (initialValue = 0) => {
  const count = ref(initialValue)

  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  const reset = () => {
    count.value = initialValue
  }

  const double = () => {
    count.value = count.value * 2
  }

  return {
    count: readonly(count),
    increment,
    decrement,
    reset,
    double
  }
}
