// useToggle.js - Simple toggle composable
export const useToggle = (initialValue = false) => {
  const state = ref(initialValue)

  const toggle = () => {
    state.value = !state.value
  }

  const setTrue = () => {
    state.value = true
  }

  const setFalse = () => {
    state.value = false
  }

  return {
    state: readonly(state),
    toggle,
    setTrue,
    setFalse
  }
}
