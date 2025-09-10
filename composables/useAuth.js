import { ref } from 'vue'

const user = ref(null)

export function useAuth() {
  const login = (username) => {
    user.value = { name: username }
  }

  const logout = () => {
    user.value = null
  }

  return { user, login, logout }
}
