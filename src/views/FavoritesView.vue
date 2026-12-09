<script setup>
import { computed } from 'vue'
import MovieCatalog from '../components/MovieCatalog.vue'
import { movies } from '../data/movies'
import { favoriteMovies } from '../state/movieState'

const savedMovies = computed(() => movies.filter((movie) => favoriteMovies.value.has(movie.title)))
</script>

<template>
  <div class="page-catalog">
    <MovieCatalog
      :movies="savedMovies"
      kicker="Your collection"
      title="Favorite movies"
      empty-message="Your favorites will show up here. Save a movie with the heart button."
    />
  </div>
</template>
