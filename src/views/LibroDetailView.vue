<template>
  <div>
    <!-- Breadcrumb -->
    <div class="breadcrumb">
      <RouterLink to="/libros" class="breadcrumb-link">← Volver a libros</RouterLink>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="spinner-overlay">
      <div class="spinner"></div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="empty-state">
      <div class="empty-icon">⚠️</div>
      <h3>Libro no encontrado</h3>
      <RouterLink to="/libros" class="btn btn-secondary" style="margin-top: 16px; display: inline-flex">
        Regresar
      </RouterLink>
    </div>

    <!-- Detalle del libro -->
    <div v-else-if="libro" class="detail-layout">
      <!-- Portada -->
      <div class="cover-column">
        <div class="book-cover" :style="{ background: categoriaColor + '33' }">
          <span class="cover-letter">{{ libro.titulo[0] }}</span>
        </div>

        <div class="cover-actions">
          <button class="btn btn-primary w-full" @click="abrirModal">
            ✏️ Editar libro
          </button>
          <button class="btn btn-danger w-full" @click="confirmVisible = true">
            🗑️ Eliminar
          </button>
        </div>

        <!-- Meta rápida -->
        <div class="meta-list">
          <div class="meta-item">
            <span class="meta-label">Estado</span>
            <span class="badge" :class="libro.leido ? 'badge-success' : 'badge-muted'">
              {{ libro.leido ? '✅ Leído' : '📖 Pendiente' }}
            </span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Calificación</span>
            <div class="stars">
              <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= libro.calificacion }">★</span>
            </div>
          </div>
          <div class="meta-item">
            <span class="meta-label">Año</span>
            <span class="meta-value">{{ libro.anio }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Páginas</span>
            <span class="meta-value">{{ libro.paginas }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Categoría</span>
            <span
              class="categoria-chip"
              :style="{ background: categoriaColor + '33', color: categoriaColor }"
            >
              {{ categoriaNombre }}
            </span>
          </div>
        </div>
      </div>

      <!-- Info principal -->
      <div class="info-column">
        <h1 class="detail-title">{{ libro.titulo }}</h1>
        <p class="detail-autor">{{ libro.autor }}</p>

        <div class="divider"></div>

        <h3 class="sinopsis-title">Sinopsis</h3>
        <p class="sinopsis-text">{{ libro.sinopsis || 'Sin sinopsis disponible.' }}</p>
      </div>
    </div>

    <!-- Modal editar -->
    <LibroModal
      v-if="modalVisible"
      :libro="libro"
      :categorias="categorias"
      @close="modalVisible = false"
      @saved="onGuardado"
    />

    <!-- Confirm eliminar -->
    <div v-if="confirmVisible" class="modal-overlay" @click.self="confirmVisible = false">
      <div class="modal-box" style="max-width: 400px">
        <h3 class="modal-title">¿Eliminar libro?</h3>
        <p style="color: var(--text-secondary); font-size: 14px; margin-top: 8px;">
          Esta acción eliminará <strong>{{ libro?.titulo }}</strong> permanentemente.
        </p>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="confirmVisible = false">Cancelar</button>
          <button class="btn btn-danger" @click="eliminarLibro" :disabled="eliminando">
            {{ eliminando ? 'Eliminando...' : 'Eliminar' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import libroService from '@/services/libroService'
import categoriaService from '@/services/categoriaService'
import LibroModal from '@/components/LibroModal.vue'

const route = useRoute()
const router = useRouter()

const libro = ref(null)
const categorias = ref([])
const loading = ref(true)
const error = ref(false)
const modalVisible = ref(false)
const confirmVisible = ref(false)
const eliminando = ref(false)

const categoriaNombre = computed(() => {
  if (!libro.value) return ''
  const cat = categorias.value.find(c => c.id === libro.value.categoriaId)
  return cat?.nombre || 'Sin categoría'
})

const categoriaColor = computed(() => {
  if (!libro.value) return '#8b8a99'
  const cat = categorias.value.find(c => c.id === libro.value.categoriaId)
  return cat?.color || '#8b8a99'
})

function abrirModal() {
  modalVisible.value = true
}

function onGuardado(libroActualizado) {
  libro.value = libroActualizado
  modalVisible.value = false
}

async function eliminarLibro() {
  eliminando.value = true
  try {
    await libroService.delete(libro.value.id)
    router.push('/libros')
  } finally {
    eliminando.value = false
  }
}

onMounted(async () => {
  try {
    const [l, c] = await Promise.all([
      libroService.getById(route.params.id),
      categoriaService.getAll()
    ])
    libro.value = l
    categorias.value = c
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.breadcrumb {
  padding: 24px 0 8px;
}

.breadcrumb-link {
  color: var(--text-secondary);
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s;
}

.breadcrumb-link:hover {
  color: var(--gold);
}

.detail-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
  padding-bottom: 64px;
}

.cover-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.book-cover {
  width: 100%;
  aspect-ratio: 2/3;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
}

.cover-letter {
  font-family: var(--font-display);
  font-size: 6rem;
  font-weight: 800;
  color: rgba(255,255,255,0.5);
}

.cover-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.w-full {
  width: 100%;
  justify-content: center;
}

.meta-list {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.meta-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.meta-label {
  font-size: 12px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.meta-value {
  font-size: 14px;
  color: var(--text-primary);
}

.categoria-chip {
  display: inline-flex;
  padding: 2px 10px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 500;
}

.info-column {
  padding-top: 8px;
}

.detail-title {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3vw, 2.8rem);
  font-weight: 800;
  color: var(--cream);
  line-height: 1.15;
  margin-bottom: 8px;
}

.detail-autor {
  font-size: 1.1rem;
  color: var(--gold);
  margin-bottom: 24px;
}

.divider {
  height: 1px;
  background: var(--border);
  margin-bottom: 24px;
}

.sinopsis-title {
  font-family: var(--font-display);
  font-size: 1rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 12px;
}

.sinopsis-text {
  font-size: 1rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

@media (max-width: 768px) {
  .detail-layout {
    grid-template-columns: 1fr;
  }

  .book-cover {
    max-width: 200px;
    margin: 0 auto;
  }
}
</style>
