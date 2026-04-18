<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Categorías</h1>
        <p class="page-subtitle">Organiza tus libros por categorías</p>
      </div>
      <button class="btn btn-primary" @click="abrirModalCrear">
        + Nueva categoría
      </button>
    </div>

    <!-- Buscador -->
    <div class="toolbar">
      <div class="search-bar">
        <span class="search-icon">🔍</span>
        <input
          v-model="busqueda"
          type="text"
          class="search-input"
          placeholder="Buscar categoría..."
        />
      </div>
    </div>

    <p class="results-count">
      {{ categoriasFiltradas.length }} categoría{{ categoriasFiltradas.length !== 1 ? 's' : '' }}
    </p>

    <!-- Loading -->
    <div v-if="loading" class="spinner-overlay">
      <div class="spinner"></div>
    </div>

    <!-- Grid de categorías -->
    <div v-else-if="categoriasFiltradas.length > 0" class="cat-grid">
      <div
        v-for="cat in categoriasFiltradas"
        :key="cat.id"
        class="cat-card"
        :style="{ borderColor: cat.color + '44' }"
      >
        <div class="cat-color-bar" :style="{ background: cat.color }"></div>
        <div class="cat-body">
          <div class="cat-header">
            <h3 class="cat-nombre">{{ cat.nombre }}</h3>
            <div class="action-btns">
              <button class="btn-icon" title="Editar" @click="abrirModalEditar(cat)">✏️</button>
              <button class="btn-icon" title="Eliminar" @click="confirmarEliminar(cat)">🗑️</button>
            </div>
          </div>
          <p class="cat-desc">{{ cat.descripcion || 'Sin descripción' }}</p>
          <div class="cat-footer">
            <span class="libros-count">
              📚 {{ contarLibros(cat.id) }} libro{{ contarLibros(cat.id) !== 1 ? 's' : '' }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Estado vacío -->
    <div v-else class="empty-state">
      <div class="empty-icon">🏷️</div>
      <h3>No hay categorías</h3>
      <p>Crea tu primera categoría para organizar tus libros</p>
    </div>

    <!-- Modal CRUD -->
    <CategoriaModal
      v-if="modalVisible"
      :categoria="catSeleccionada"
      @close="cerrarModal"
      @saved="onGuardado"
    />

    <!-- Confirm eliminar -->
    <div v-if="confirmVisible" class="modal-overlay" @click.self="confirmVisible = false">
      <div class="modal-box" style="max-width: 400px">
        <h3 class="modal-title">¿Eliminar categoría?</h3>
        <p style="color: var(--text-secondary); font-size: 14px; margin-top: 8px; line-height: 1.6;">
          Vas a eliminar <strong>{{ catAEliminar?.nombre }}</strong>.
          Los libros asociados quedarán sin categoría.
        </p>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="confirmVisible = false">Cancelar</button>
          <button class="btn btn-danger" @click="eliminarCategoria" :disabled="eliminando">
            {{ eliminando ? 'Eliminando...' : 'Eliminar' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import categoriaService from '@/services/categoriaService'
import libroService from '@/services/libroService'
import CategoriaModal from '@/components/CategoriaModal.vue'

const categorias = ref([])
const libros = ref([])
const loading = ref(true)
const busqueda = ref('')
const modalVisible = ref(false)
const catSeleccionada = ref(null)
const confirmVisible = ref(false)
const catAEliminar = ref(null)
const eliminando = ref(false)

const categoriasFiltradas = computed(() => {
  if (!busqueda.value.trim()) return categorias.value
  const q = busqueda.value.toLowerCase()
  return categorias.value.filter(c =>
    c.nombre.toLowerCase().includes(q) ||
    (c.descripcion && c.descripcion.toLowerCase().includes(q))
  )
})

function contarLibros(catId) {
  return libros.value.filter(l => l.categoriaId === catId).length
}

function abrirModalCrear() {
  catSeleccionada.value = null
  modalVisible.value = true
}

function abrirModalEditar(cat) {
  catSeleccionada.value = { ...cat }
  modalVisible.value = true
}

function cerrarModal() {
  modalVisible.value = false
  catSeleccionada.value = null
}

function onGuardado(cat) {
  const idx = categorias.value.findIndex(c => c.id === cat.id)
  if (idx !== -1) {
    categorias.value[idx] = cat
  } else {
    categorias.value.push(cat)
  }
  cerrarModal()
}

function confirmarEliminar(cat) {
  catAEliminar.value = cat
  confirmVisible.value = true
}

async function eliminarCategoria() {
  eliminando.value = true
  try {
    await categoriaService.delete(catAEliminar.value.id)
    categorias.value = categorias.value.filter(c => c.id !== catAEliminar.value.id)
    confirmVisible.value = false
  } finally {
    eliminando.value = false
  }
}

onMounted(async () => {
  try {
    const [c, l] = await Promise.all([categoriaService.getAll(), libroService.getAll()])
    categorias.value = c
    libros.value = l
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 32px 0 24px;
  gap: 16px;
  flex-wrap: wrap;
}

.results-count {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.cat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.cat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: all 0.25s;
}

.cat-card:hover {
  box-shadow: var(--shadow-gold);
  transform: translateY(-2px);
}

.cat-color-bar {
  height: 4px;
  width: 100%;
}

.cat-body {
  padding: 20px;
}

.cat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.cat-nombre {
  font-family: var(--font-display);
  font-size: 1.1rem;
  color: var(--cream);
}

.action-btns {
  display: flex;
  gap: 4px;
}

.cat-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 16px;
  min-height: 38px;
}

.cat-footer {
  border-top: 1px solid var(--border);
  padding-top: 12px;
}

.libros-count {
  font-size: 12px;
  color: var(--text-muted);
}
</style>
