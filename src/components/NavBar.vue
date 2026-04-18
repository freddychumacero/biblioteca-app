<template>
  <header class="navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="navbar-brand">
        <span class="brand-icon">📚</span>
        <span class="brand-name">Biblioteca<span class="brand-dot gold-accent">.</span></span>
      </RouterLink>

      <nav class="navbar-links">
        <RouterLink to="/" class="nav-link" active-class="nav-link--active" exact>
          Inicio
        </RouterLink>
        <RouterLink to="/libros" class="nav-link" active-class="nav-link--active">
          Libros
        </RouterLink>
        <RouterLink to="/categorias" class="nav-link" active-class="nav-link--active">
          Categorías
        </RouterLink>
      </nav>

      <div class="navbar-user">
        <span class="user-email">{{ authStore.user?.email }}</span>
        <button class="btn btn-secondary btn-sm" @click="handleLogout">
          Salir
        </button>
      </div>

      <!-- Mobile menu button -->
      <button class="mobile-menu-btn" @click="menuOpen = !menuOpen">
        {{ menuOpen ? '✕' : '☰' }}
      </button>
    </div>

    <!-- Mobile menu -->
    <div v-if="menuOpen" class="mobile-menu">
      <RouterLink to="/" class="nav-link" @click="menuOpen = false">Inicio</RouterLink>
      <RouterLink to="/libros" class="nav-link" @click="menuOpen = false">Libros</RouterLink>
      <RouterLink to="/categorias" class="nav-link" @click="menuOpen = false">Categorías</RouterLink>
      <button class="btn btn-secondary btn-sm" @click="handleLogout">Salir</button>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const router = useRouter()
const menuOpen = ref(false)

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  gap: 32px;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--cream);
  text-decoration: none;
  flex-shrink: 0;
}

.brand-dot {
  font-size: 1.5rem;
  line-height: 0;
}

.navbar-links {
  display: flex;
  gap: 4px;
  flex: 1;
}

.nav-link {
  padding: 6px 14px;
  border-radius: var(--radius-sm);
  font-size: 14px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.2s;
}

.nav-link:hover,
.nav-link--active {
  color: var(--cream);
  background: var(--bg-hover);
}

.nav-link--active {
  color: var(--gold);
}

.navbar-user {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.user-email {
  font-size: 13px;
  color: var(--text-muted);
  max-width: 160px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mobile-menu-btn {
  display: none;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: 20px;
  cursor: pointer;
  margin-left: auto;
  padding: 4px;
}

.mobile-menu {
  display: none;
  flex-direction: column;
  gap: 4px;
  padding: 12px 24px 16px;
  border-top: 1px solid var(--border);
}

@media (max-width: 768px) {
  .navbar-links,
  .navbar-user {
    display: none;
  }

  .mobile-menu-btn {
    display: block;
  }

  .mobile-menu {
    display: flex;
  }
}
</style>
