import { ref, computed } from 'vue'

const movies = ref([
  { id: 1, title: 'The Matrix', year: 1999, genre: 'Sci-Fi' },
  { id: 2, title: 'Inception', year: 2010, genre: 'Sci-Fi' },
  { id: 3, title: 'Interstellar', year: 2014, genre: 'Sci-Fi' },
  { id: 4, title: 'The Dark Knight', year: 2008, genre: 'Action' },
  { id: 5, title: 'Pulp Fiction', year: 1994, genre: 'Crime' }
])

const searchTerm = ref('')
const isLoading = ref(false)

export function useMovies() {
  const filteredMovies = computed(() => {
    if (!searchTerm.value) return movies.value
    return movies.value.filter(movie =>
      movie.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      movie.genre.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
  })

  const fetchMovies = () => {
    isLoading.value = true
    // Simulate API call
    setTimeout(() => {
      isLoading.value = false
    }, 1000)
  }

  const addMovie = (title, year) => {
    const newMovie = {
      id: movies.value.length + 1,
      title,
      year: parseInt(year),
      genre: 'Unknown'
    }
    movies.value.push(newMovie)
  }

  const removeMovie = (id) => {
    const index = movies.value.findIndex(movie => movie.id === id)
    if (index > -1) {
      movies.value.splice(index, 1)
    }
  }

  return {
    movies,
    filteredMovies,
    searchTerm,
    isLoading,
    fetchMovies,
    addMovie,
    removeMovie
  }
}
