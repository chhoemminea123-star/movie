<script setup>
import { RouterLink } from 'vue-router'
import MovieCatalog from '../components/MovieCatalog.vue'
import { movies } from '../data/movies'
import { favoriteMovies, toggleFavorite } from '../state/movieState'

const featuredMovie = movies[0]
</script>

<template>
  <section class="hero-section">
    <img class="hero-backdrop" :src="featuredMovie.backdrop" alt="" />
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-kicker"><span></span> Featured today</div>
      <h1>Dune: <em>Part Two</em></h1>
      <div class="hero-meta">
        <span class="rating"><b>★</b> {{ featuredMovie.rating }}</span>
        <span>{{ featuredMovie.year }}</span>
        <span>{{ featuredMovie.duration }}</span>
        <span class="age-rating">PG-13</span>
      </div>
      <p>{{ featuredMovie.description }}</p>
      <div class="hero-actions">
        <RouterLink class="primary-button" to="/popular">Explore movies <span aria-hidden="true">→</span></RouterLink>
        <button
          class="icon-button"
          :class="{ saved: favoriteMovies.has(featuredMovie.title) }"
          :aria-label="favoriteMovies.has(featuredMovie.title) ? 'Remove Dune from favorites' : 'Add Dune to favorites'"
          @click="toggleFavorite(featuredMovie.title)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.35-7-10.1A4.9 4.9 0 0 1 12 7.7a4.9 4.9 0 0 1 7 3.2C19 16.65 12 21 12 21Z"/></svg>
        </button>
      </div>
    </div>
  </section>
  <MovieCatalog :movies="movies.slice(1, 5)" kicker="Picked for you" title="Discover movies" />
</template>
