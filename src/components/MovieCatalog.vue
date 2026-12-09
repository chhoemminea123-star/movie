<script setup>
import { computed, ref } from 'vue'
import { favoriteMovies, searchQuery, toggleFavorite } from '../state/movieState'

const props = defineProps({
  movies: { type: Array, required: true },
  title: { type: String, required: true },
  kicker: { type: String, required: true },
  showGenres: { type: Boolean, default: false },
  emptyMessage: { type: String, default: 'No movies found.' },
})

const genres = ['All', 'Action', 'Sci-Fi', 'Drama', 'Thriller', 'Animation']
const activeGenre = ref('All')
const selectedMovie = ref(null)

const filteredMovies = computed(() => {
  const term = searchQuery.value.trim().toLowerCase()
  return props.movies.filter((movie) => {
    const genreMatch = !props.showGenres || activeGenre.value === 'All' || movie.genre === activeGenre.value
    const searchMatch = !term || `${movie.title} ${movie.genre}`.toLowerCase().includes(term)
    return genreMatch && searchMatch
  })
})
</script>

<template>
  <section class="catalog-section">
    <div class="catalog-heading">
      <div>
        <p class="eyebrow">{{ kicker }}</p>
        <h1>{{ title }}</h1>
      </div>
      <span class="movie-count">{{ filteredMovies.length }} movies</span>
    </div>

    <div v-if="showGenres" class="genre-filters" role="group" aria-label="Filter by genre">
      <button
        v-for="genre in genres"
        :key="genre"
        :class="{ active: activeGenre === genre }"
        @click="activeGenre = genre"
      >
        {{ genre }}
      </button>
    </div>

    <div v-if="filteredMovies.length" class="movie-grid">
      <article v-for="movie in filteredMovies" :key="movie.title" class="movie-card" @click="selectedMovie = movie">
        <div class="poster-wrap">
          <img :src="movie.poster" :alt="`${movie.title} poster`" />
          <span class="card-rating">★ {{ movie.rating }}</span>
          <button
            class="card-favorite"
            :class="{ saved: favoriteMovies.has(movie.title) }"
            :aria-label="favoriteMovies.has(movie.title) ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`"
            @click.stop="toggleFavorite(movie.title)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.35-7-10.1A4.9 4.9 0 0 1 12 7.7a4.9 4.9 0 0 1 7 3.2C19 16.65 12 21 12 21Z"/></svg>
          </button>
        </div>
        <h2>{{ movie.title }}</h2>
        <p><span>{{ movie.year }}</span><i></i>{{ movie.genre }}</p>
      </article>
    </div>
    <div v-else class="empty-state">
      <p>{{ searchQuery ? `No movies found for “${searchQuery}”.` : emptyMessage }}</p>
      <button v-if="searchQuery || activeGenre !== 'All'" @click="searchQuery = ''; activeGenre = 'All'">Clear filters</button>
    </div>
  </section>

  <div v-if="selectedMovie" class="modal-backdrop" @click.self="selectedMovie = null">
    <section class="movie-modal" role="dialog" aria-modal="true" :aria-label="selectedMovie.title">
      <button class="modal-close" aria-label="Close" @click="selectedMovie = null">×</button>
      <img :src="selectedMovie.backdrop" :alt="`${selectedMovie.title} backdrop`" />
      <div class="modal-details">
        <p class="eyebrow">{{ selectedMovie.genre }} · {{ selectedMovie.year }}</p>
        <h2>{{ selectedMovie.title }}</h2>
        <div class="hero-meta">
          <span class="rating"><b>★</b> {{ selectedMovie.rating }}</span>
          <span>{{ selectedMovie.duration }}</span>
        </div>
        <p>{{ selectedMovie.description }}</p>
        <button class="primary-button" @click="selectedMovie = null">Close details</button>
      </div>
    </section>
  </div>
</template>
