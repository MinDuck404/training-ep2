import { ref } from 'vue'

export function useFetchPosts() {
  const posts = ref([])
  const loading = ref(false)

  const fetchPosts = async (page = 1, limit = 5, search = '') => {
    loading.value = true
    try {
      let url = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`
      if (search) {
        url += `&q=${search}`
      }
      const res = await fetch(url)
      posts.value = await res.json()
    } catch (error) {
      console.error('Error fetching posts:', error)
      posts.value = []
    }
    loading.value = false
  }

  return { posts, loading, fetchPosts }
}
