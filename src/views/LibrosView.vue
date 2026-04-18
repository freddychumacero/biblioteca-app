<template>
  <div>
    <!-- Encabezado -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Libros</h1>
        <p class="page-subtitle">Gestiona tu colección de libros</p>
      </div>
      <button class="btn btn-primary" @click="abrirModalCrear">
        + Agregar libro
      </button>
    </div>

    <!-- Toolbar: buscador + filtro -->
    <div class="toolbar">
      <div class="search-bar">
        <span class="search-icon">🔍</span>
        <input
          v-model="busqueda"
          type="text"
          class="search-input"
          placeholder="Buscar por título o autor..."
        />
      </div>

      <select v-model="filtroCategoria" class="form-select filter-select">
        <option value="">Todas las categorías</option>
        <option v-for="cat in categorias" :key="cat.id" :value="cat.id">
          {{ cat.nombre }}
        </option>
      </select>

      <select v-model="filtroLeido" class="form-select filter-select">
        <option value="">Todos los estados</option>
        <option value="true">Leídos</option>
        <option value="false">Pendientes</option>
      </select>
    </div>

    <!-- Conteo de resultados -->
    <p class="results-count">
      {{ librosFiltrados.length }} libro{{ librosFiltrados.length !== 1 ? 's' : '' }} encontrado{{ librosFiltrados.length !== 1 ? 's' : '' }}
    </p>

    <!-- Loading -->
    <div v-if="loading" class="spinner-overlay">
      <div class="spinner"></div>
    </div>

    <!-- Tabla de libros -->
    <div v-else-if="librosFiltrados.length > 0" class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Categoría</th>
            <th>Año</th>
            <th>Calificación</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="libro in librosFiltrados" :key="libro.id">
            <td>
              <RouterLink :to="`/libros/${libro.id}`" class="titulo-link">
                {{ libro.titulo }}
              </RouterLink>
            </td>
            <td class="text-secondary">{{ libro.autor }}</td>
            <td>
              <span
                class="categoria-chip"
                :style="{ background: getCategoriaColor(libro.categoriaId) + '33', color: getCategoriaColor(libro.categoriaId) }"
              >
                {{ getCategoriaNombre(libro.categoriaId) }}
              </span>
            </td>
            <td class="text-secondary">{{ libro.anio }}</td>
            <td>
              <div class="stars">
                <span
                  v-for="n in 5"
                  :key="n"
                  class="star"
                  :class="{ filled: n <= libro.calificacion }"
                >★</span>
              </div>
            </td>
            <td>
              <span class="badge" :class="libro.leido ? 'badge-success' : 'badge-muted'">
                {{ libro.leido ? 'Leído' : 'Pendiente' }}
              </span>
            </td>
            <td>
              <div class="action-btns">
                <RouterLink :to="`/libros/${libro.id}`" class="btn-icon" title="Ver detalle">
                  👁️
                </RouterLink>
                <button class="btn-icon" title="Editar" @click="abrirModalEditar(libro)">
                  ✏️
                </button>
                <button class="btn-icon" title="Eliminar" @click="confirmarEliminar(libro)">
                  🗑️
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Estado vacío -->
    <div v-else class="empty-state">
      <div class="empty-icon">📚</div>
      <h3>No se encontraron libros</h3>
      <p>{{ busqueda || filtroCategoria ? 'Prueba con otros filtros' : 'Agrega tu primer libro' }}</p>
    </div>

    <!-- Modal CRUD -->
    <LibroModal
      v-if="modalVisible"
      :libro="libroSeleccionado"
      :categorias="categorias"
      @close="cerrarModal"
      @saved="onGuardado"
    />

    <!-- Confirm delete -->
    <div v-if="confirmVisible" class="modal-overlay" @click.self="confirmVisible = false">
      <div class="modal-box confirm-box">
        <h3 class="modal-title">¿Eliminar libro?</h3>
        <p class="confirm-text">
          Vas a eliminar <strong>{{ libroAEliminar?.titulo }}</strong>. Esta acción no se puede deshacer.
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
import { RouterLink } from 'vue-router'
import libroService from '@/services/libroService'
import categoriaService from '@/services/categoriaService'
import LibroModal from '@/components/LibroModal.vue'

const libros = ref([])
const categorias = ref([])
const loading = ref(true)
const busqueda = ref('')
const filtroCategoria = ref('')
const filtroLeido = ref('')
const modalVisible = ref(false)
const libroSeleccionado = ref(null)
const confirmVisible = ref(false)
const libroAEliminar = ref(null)
const eliminando = ref(false)

const librosFiltrados = computed(() => {
  let result = libros.value

  if (busqueda.value.trim()) {
    const q = busqueda.value.toLowerCase()
    result = result.filter(l =>
      l.titulo.toLowerCase().includes(q) ||
      l.autor.toLowerCase().includes(q)
    )
  }

  if (filtroCategoria.value) {
    result = result.filter(l => l.categoriaId === Number(filtroCategoria.value))
  }

  if (filtroLeido.value !== '') {
    const leido = filtroLeido.value === 'true'
    result = result.filter(l => l.leido === leido)
  }

  return result
})

function getCategoriaColor(id) {
  const cat = categorias.value.find(c => c.id === id)
  return cat?.color || '#8b8a99'
}

function getCategoriaNombre(id) {
  const cat = categorias.value.find(c => c.id === id)
  return cat?.nombre || 'Sin categoría'
}

function abrirModalCrear() {
  libroSeleccionado.value = null
  modalVisible.value = true
}

function abrirModalEditar(libro) {
  libroSeleccionado.value = { ...libro }
  modalVisible.value = true
}

function cerrarModal() {
  modalVisible.value = false
  libroSeleccionado.value = null
}

function onGuardado(libro) {
  const idx = libros.value.findIndex(l => l.id === libro.id)
  if (idx !== -1) {
    libros.value[idx] = libro
  } else {
    libros.value.push(libro)
  }
  cerrarModal()
}

function confirmarEliminar(libro) {
  libroAEliminar.value = libro
  confirmVisible.value = true
}

async function eliminarLibro() {
  if (!libroAEliminar.value) return
  eliminando.value = true
  try {
    await libroService.delete(libroAEliminar.value.id)
    libros.value = libros.value.filter(l => l.id !== libroAEliminar.value.id)
    confirmVisible.value = false
    libroAEliminar.value = null
  } finally {
    eliminando.value = false
  }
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
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 32px 0 24px;
  gap: 16px;
  flex-wrap: wrap;
}

.filter-select {
  width: auto;
  min-width: 180px;
}

.results-count {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.titulo-link {
  color: var(--cream);
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}

.titulo-link:hover {
  color: var(--gold);
}

.text-secondary {
  color: var(--text-secondary);
}

.categoria-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 500;
}

.action-btns {
  display: flex;
  gap: 6px;
}

.confirm-box {
  max-width: 400px;
}

.confirm-text {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.6;
  margin-top: 8px;
}
</style>
