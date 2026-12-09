import { createRouter, createWebHistory } from 'vue-router'
import DiscoverView from './views/DiscoverView.vue'
import FavoritesView from './views/FavoritesView.vue'
import PopularView from './views/PopularView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/discover' },
    { path: '/discover', name: 'discover', component: DiscoverView },
    { path: '/popular', name: 'popular', component: PopularView },
    { path: '/favorites', name: 'favorites', component: FavoritesView },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})
