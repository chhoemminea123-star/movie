import { ref, watch } from 'vue'

export const searchQuery = ref('')
const savedFavorites = JSON.parse(localStorage.getItem('cineva-favorites') || '[]')
export const favoriteMovies = ref(new Set(savedFavorites.filter((title) => typeof title === 'string')))

watch(favoriteMovies, (favorites) => {
  localStorage.setItem('cineva-favorites', JSON.stringify([...favorites]))
})

export function toggleFavorite(title) {
  const nextFavorites = new Set(favoriteMovies.value)
  if (nextFavorites.has(title)) {
    nextFavorites.delete(title)
  } else {
    nextFavorites.add(title)
  }
  favoriteMovies.value = nextFavorites
}
