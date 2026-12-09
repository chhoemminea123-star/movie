<script setup>
import MovieCatalog from '../components/MovieCatalog.vue'
import { movies } from '../data/movies'
</script>

<template>
  <div class="page-catalog">
    <MovieCatalog
      :movies="movies"
      kicker="The audience favorites"
      title="Popular movies"
      :show-genres="true"
    />
  </div>
</template>
