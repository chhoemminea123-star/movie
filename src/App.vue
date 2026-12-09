<script setup>
import { computed, ref } from 'vue'

const genres = ['All', 'Action', 'Sci-Fi', 'Drama', 'Thriller', 'Animation']
const activeGenre = ref('All')
const search = ref('')
const favorites = ref(new Set())
const selectedMovie = ref(null)

const movies = [
  {
    title: 'Dune: Part Two',
    year: 2024,
    genre: 'Sci-Fi',
    rating: 8.5,
    duration: '2h 46m',
    poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
  },
  {
    title: 'The Batman',
    year: 2022,
    genre: 'Action',
    rating: 7.8,
    duration: '2h 56m',
    poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg',
    description: 'A masked vigilante follows a trail of cryptic clues into Gotham City’s underworld.',
  },
  {
    title: 'Oppenheimer',
    year: 2023,
    genre: 'Drama',
    rating: 8.3,
    duration: '3h 00m',
    poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    description: 'The story of physicist J. Robert Oppenheimer and his role in the creation of the atomic bomb.',
  },
  {
    title: 'Spider-Man: Across the Spider-Verse',
    year: 2023,
    genre: 'Animation',
    rating: 8.6,
    duration: '2h 20m',
    poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
    description: 'Miles Morales is catapulted across the Multiverse to join a team of Spider-People.',
  },
  {
    title: 'John Wick: Chapter 4',
    year: 2023,
    genre: 'Action',
    rating: 7.7,
    duration: '2h 49m',
    poster: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/i3XG5qTohJc8TQU6xA1UYIv5B9d.jpg',
    description: 'John Wick uncovers a path to defeating The High Table and earning his freedom.',
  },
  {
    title: 'The Creator',
    year: 2023,
    genre: 'Sci-Fi',
    rating: 7.0,
    duration: '2h 13m',
    poster: 'https://image.tmdb.org/t/p/w500/vBZ0qvaRxqEhZwl6LWmruJqWE8Z.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/k1KrbaCMACQiq7EA0Yhw3bdzMv7.jpg',
    description: 'A hardened ex-special forces agent discovers a world-changing secret inside a machine in human form.',
  },
  {
    title: 'Everything Everywhere All at Once',
    year: 2022,
    genre: 'Sci-Fi',
    rating: 7.8,
    duration: '2h 20m',
    poster: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/rKvCys0mG9Vg8hK3Gz5hX1w4y7n.jpg',
    description: 'An exhausted laundromat owner is swept into an insane adventure across multiple universes.',
  },
  {
    title: 'The Banshees of Inisherin',
    year: 2022,
    genre: 'Drama',
    rating: 7.5,
    duration: '1h 54m',
    poster: 'https://image.tmdb.org/t/p/w500/4yFG6cSPaCaPhyJ1vtGOtmdgkFq.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/tqYgCj7xKVt4lQ6t1t5Z3R6vI0G.jpg',
    description: 'Two lifelong friends find themselves at an impasse when one abruptly ends their relationship.',
  },
]

const filteredMovies = computed(() => {
  const term = search.value.trim().toLowerCase()
  return movies.filter((movie) => {
    const genreMatch = activeGenre.value === 'All' || movie.genre === activeGenre.value
    const searchMatch = !term || `${movie.title} ${movie.genre}`.toLowerCase().includes(term)
    return genreMatch && searchMatch
  })
})

function toggleFavorite(title) {
  const next = new Set(favorites.value)
  next.has(title) ? next.delete(title) : next.add(title)
  favorites.value = next
}
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Cineva home">
        <span class="brand-mark">C</span>
        <span>CINEVA</span>
      </a>

      <nav class="nav-links" aria-label="Main navigation">
        <a class="active" href="#discover">Discover</a>
        <a href="#popular">Popular</a>
        <a href="#genres">Genres</a>
      </nav>

      <div class="header-actions">
        <label class="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.35-4.35m1.35-5.15a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z"/></svg>
          <input v-model="search" type="search" placeholder="Search movies" aria-label="Search movies" />
        </label>
        <button class="profile-button" aria-label="Open profile">AM</button>
      </div>
    </header>

    <main>
      <section id="discover" class="hero-section">
        <img
          class="hero-backdrop"
          src="https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg"
          alt=""
        />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="hero-kicker"><span></span> Featured today</div>
          <h1>Dune: <em>Part Two</em></h1>
          <div class="hero-meta">
            <span class="rating"><b>★</b> 8.5</span>
            <span>2024</span>
            <span>2h 46m</span>
            <span class="age-rating">PG-13</span>
          </div>
          <p>Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.</p>
          <div class="hero-actions">
            <button class="primary-button" @click="selectedMovie = movies[0]">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7Z"/></svg>
              Watch now
            </button>
            <button class="icon-button" :class="{ saved: favorites.has('Dune: Part Two') }" aria-label="Add Dune to favorites" @click="toggleFavorite('Dune: Part Two')">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.35-7-10.1A4.9 4.9 0 0 1 12 7.7a4.9 4.9 0 0 1 7 3.2C19 16.65 12 21 12 21Z"/></svg>
            </button>
          </div>
        </div>
      </section>

      <section id="popular" class="catalog-section">
        <div class="catalog-heading">
          <div>
            <p class="eyebrow">Explore</p>
            <h2>Popular movies</h2>
          </div>
          <button class="view-all">View all <span>→</span></button>
        </div>

        <div id="genres" class="genre-filters" role="group" aria-label="Filter by genre">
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
                :class="{ saved: favorites.has(movie.title) }"
                :aria-label="favorites.has(movie.title) ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`"
                @click.stop="toggleFavorite(movie.title)"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.35-7-10.1A4.9 4.9 0 0 1 12 7.7a4.9 4.9 0 0 1 7 3.2C19 16.65 12 21 12 21Z"/></svg>
              </button>
            </div>
            <h3>{{ movie.title }}</h3>
            <p><span>{{ movie.year }}</span><i></i>{{ movie.genre }}</p>
          </article>
        </div>
        <div v-else class="empty-state">
          <p>No movies found for “{{ search }}”</p>
          <button @click="search = ''; activeGenre = 'All'">Clear filters</button>
        </div>
      </section>
    </main>

    <div v-if="selectedMovie" class="modal-backdrop" @click.self="selectedMovie = null">
      <section class="movie-modal" role="dialog" aria-modal="true" :aria-label="selectedMovie.title">
        <button class="modal-close" aria-label="Close" @click="selectedMovie = null">×</button>
        <img :src="selectedMovie.backdrop" :alt="selectedMovie.title" />
        <div class="modal-details">
          <p class="eyebrow">{{ selectedMovie.genre }} · {{ selectedMovie.year }}</p>
          <h2>{{ selectedMovie.title }}</h2>
          <div class="hero-meta">
            <span class="rating"><b>★</b> {{ selectedMovie.rating }}</span>
            <span>{{ selectedMovie.duration }}</span>
          </div>
          <p>{{ selectedMovie.description }}</p>
          <button class="primary-button" @click="selectedMovie = null">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7Z"/></svg>
            Play trailer
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
