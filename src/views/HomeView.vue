<template>
  <div>
    <!-- Hero -->
    <div class="hero">
      <div class="hero-text">
        <p class="hero-greeting">Bienvenido, <span class="gold-accent">{{ userName }}</span></p>
        <h1 class="page-title">Tu Biblioteca Personal</h1>
        <p class="page-subtitle">Organiza y descubre tu colección de libros</p>
      </div>
      <div class="hero-actions">
        <RouterLink to="/libros" class="btn btn-primary">Ver todos los libros</RouterLink>
        <RouterLink to="/categorias" class="btn btn-secondary">Gestionar categorías</RouterLink>
      </div>
    </div>

    <!-- Stats -->
    <div v-if="!loading" class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">📚</div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.total }}</div>
          <div class="stat-label">Libros en total</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.leidos }}</div>
          <div class="stat-label">Libros leídos</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📖</div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.pendientes }}</div>
          <div class="stat-label">Por leer</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🏷️</div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.categorias }}</div>
          <div class="stat-label">Categorías</div>
        </div>
      </div>
    </div>

    <!-- Recientes -->
    <div class="section-header">
      <h2 class="section-title">Libros recientes</h2>
      <RouterLink to="/libros" class="link-gold">Ver todos →</RouterLink>
    </div>

    <div v-if="loading" class="spinner-overlay"><div class="spinner"></div></div>

    <div v-else class="libros-grid">
      <RouterLink
        v-for="libro in recientes"
        :key="libro.id"
        :to="`/libros/${libro.id}`"
        class="libro-card"
      >
        <div class="libro-cover" :style="{ background: getCategoriaColor(libro.categoriaId) }">
          <span class="libro-cover-letter">{{ libro.titulo[0] }}</span>
        </div>
        <div class="libro-info">
          <h3 class="libro-titulo">{{ libro.titulo }}</h3>
          <p class="libro-autor">{{ libro.autor }}</p>
          <div class="libro-meta">
            <span class="badge" :class="libro.leido ? 'badge-success' : 'badge-muted'">
              {{ libro.leido ? 'Leído' : 'Pendiente' }}
            </span>
            <div class="stars">
              <span
                v-for="n in 5"
                :key="n"
                class="star"
                :class="{ filled: n <= libro.calificacion }"
              >★</span>
            </div>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import libroService from '@/services/libroService'
import categoriaService from '@/services/categoriaService'

const authStore = useAuthStore()
const libros = ref([])
const categorias = ref([])
const loading = ref(true)

const userName = computed(() => authStore.user?.email?.split('@')[0] || 'Usuario')

const stats = computed(() => ({
  total: libros.value.length,
  leidos: libros.value.filter(l => l.leido).length,
  pendientes: libros.value.filter(l => !l.leido).length,
  categorias: categorias.value.length
}))

const recientes = computed(() => libros.value.slice(0, 4))

function getCategoriaColor(id) {
  const cat = categorias.value.find(c => c.id === id)
  return cat ? `${cat.color}33` : '#1a1a2e'
}

onMounted(async () => {
  try {
    const [l, c] = await Promise.all([libroService.getAll(), categoriaService.getAll()])
    libros.value = l
    categorias.value = c
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding: 40px 0 32px;
  flex-wrap: wrap;
}

.hero-greeting {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.hero-actions {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 40px;
}

.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.2s;
}

.stat-card:hover {
  border-color: var(--border-accent);
  box-shadow: var(--shadow-gold);
}

.stat-icon { font-size: 28px; }

.stat-value {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--gold);
  line-height: 1;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 4px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.section-title {
  font-family: var(--font-display);
  font-size: 1.4rem;
  color: var(--cream);
}

.link-gold {
  color: var(--gold);
  font-size: 14px;
  text-decoration: none;
}

.link-gold:hover { text-decoration: underline; }

.libros-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.libro-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
  text-decoration: none;
  display: block;
  transition: all 0.25s;
}

.libro-card:hover {
  border-color: var(--border-accent);
  transform: translateY(-3px);
  box-shadow: var(--shadow-gold);
}

.libro-cover {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.libro-cover-letter {
  font-family: var(--font-display);
  font-size: 3rem;
  font-weight: 800;
  color: rgba(255,255,255,0.7);
}

.libro-info { padding: 16px; }

.libro-titulo {
  font-family: var(--font-display);
  font-size: 0.95rem;
  color: var(--cream);
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.libro-autor {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.libro-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

@media (max-width: 1024px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .libros-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .hero { flex-direction: column; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .libros-grid { grid-template-columns: 1fr 1fr; }
}
</style>
