<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { searchQuery } from './state/movieState'

const route = useRoute()
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <RouterLink class="brand" to="/discover" aria-label="Cineva home">
        <span class="brand-mark">C</span>
        <span>CINEVA</span>
      </RouterLink>

      <nav class="nav-links" aria-label="Main navigation">
        <RouterLink :class="{ active: route.name === 'discover' }" to="/discover">Discover</RouterLink>
        <RouterLink :class="{ active: route.name === 'popular' }" to="/popular">Popular</RouterLink>
        <RouterLink :class="{ active: route.name === 'favorites' }" to="/favorites">Favorites</RouterLink>
      </nav>

      <div class="header-actions">
        <label class="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.35-4.35m1.35-5.15a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z"/></svg>
          <input v-model="searchQuery" type="search" placeholder="Search movies" aria-label="Search movies" />
        </label>
        <span class="profile-button" aria-label="Movie fan profile">M</span>
      </div>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>
