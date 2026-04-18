<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-box">
      <div class="modal-header">
        <h2 class="modal-title">{{ esEdicion ? 'Editar libro' : 'Agregar libro' }}</h2>
        <button class="modal-close" @click="$emit('close')">✕</button>
      </div>

      <div v-if="error" class="alert alert-error">⚠️ {{ error }}</div>

      <form @submit.prevent="guardar" novalidate>
        <div class="form-grid">
          <div class="form-group span-2">
            <label class="form-label">Título *</label>
            <input v-model="form.titulo" type="text" class="form-input" placeholder="Título del libro" />
            <span v-if="v.titulo" class="form-error">{{ v.titulo }}</span>
          </div>

          <div class="form-group span-2">
            <label class="form-label">Autor *</label>
            <input v-model="form.autor" type="text" class="form-input" placeholder="Nombre del autor" />
            <span v-if="v.autor" class="form-error">{{ v.autor }}</span>
          </div>

          <div class="form-group">
            <label class="form-label">Año de publicación</label>
            <input v-model.number="form.anio" type="number" class="form-input" placeholder="2024" min="1000" max="2099" />
          </div>

          <div class="form-group">
            <label class="form-label">Número de páginas</label>
            <input v-model.number="form.paginas" type="number" class="form-input" placeholder="300" min="1" />
          </div>

          <div class="form-group">
            <label class="form-label">Categoría *</label>
            <select v-model.number="form.categoriaId" class="form-select">
              <option value="" disabled>Selecciona una categoría</option>
              <option v-for="cat in categorias" :key="cat.id" :value="cat.id">
                {{ cat.nombre }}
              </option>
            </select>
            <span v-if="v.categoriaId" class="form-error">{{ v.categoriaId }}</span>
          </div>

          <div class="form-group">
            <label class="form-label">Calificación (1-5)</label>
            <div class="rating-picker">
              <button
                v-for="n in 5"
                :key="n"
                type="button"
                class="rating-star"
                :class="{ active: n <= form.calificacion }"
                @click="form.calificacion = n"
              >★</button>
            </div>
          </div>

          <div class="form-group span-2">
            <label class="form-label">Sinopsis</label>
            <textarea v-model="form.sinopsis" class="form-textarea" placeholder="Escribe una breve descripción..." rows="3"></textarea>
          </div>

          <div class="form-group span-2">
            <label class="form-label">Estado de lectura</label>
            <div class="toggle-group">
              <button
                type="button"
                class="toggle-btn-opt"
                :class="{ active: !form.leido }"
                @click="form.leido = false"
              >
                📖 Pendiente
              </button>
              <button
                type="button"
                class="toggle-btn-opt"
                :class="{ active: form.leido }"
                @click="form.leido = true"
              >
                ✅ Leído
              </button>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="$emit('close')">Cancelar</button>
          <button type="submit" class="btn btn-primary" :disabled="guardando">
            {{ guardando ? 'Guardando...' : (esEdicion ? 'Guardar cambios' : 'Agregar libro') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import libroService from '@/services/libroService'

const props = defineProps({
  libro: { type: Object, default: null },
  categorias: { type: Array, default: () => [] }
})

const emit = defineEmits(['close', 'saved'])

const esEdicion = computed(() => !!props.libro?.id)

const form = reactive({
  titulo: props.libro?.titulo || '',
  autor: props.libro?.autor || '',
  anio: props.libro?.anio || new Date().getFullYear(),
  paginas: props.libro?.paginas || '',
  categoriaId: props.libro?.categoriaId || '',
  calificacion: props.libro?.calificacion || 3,
  sinopsis: props.libro?.sinopsis || '',
  leido: props.libro?.leido ?? false
})

const v = reactive({ titulo: '', autor: '', categoriaId: '' })
const error = ref('')
const guardando = ref(false)

function validate() {
  v.titulo = ''; v.autor = ''; v.categoriaId = ''
  let valid = true
  if (!form.titulo.trim()) { v.titulo = 'El título es requerido'; valid = false }
  if (!form.autor.trim()) { v.autor = 'El autor es requerido'; valid = false }
  if (!form.categoriaId) { v.categoriaId = 'Selecciona una categoría'; valid = false }
  return valid
}

async function guardar() {
  if (!validate()) return
  guardando.value = true
  error.value = ''
  try {
    let result
    const data = { ...form }
    if (esEdicion.value) {
      result = await libroService.update(props.libro.id, data)
    } else {
      result = await libroService.create(data)
    }
    emit('saved', result)
  } catch {
    error.value = 'Error al guardar el libro. Intenta de nuevo.'
  } finally {
    guardando.value = false
  }
}
</script>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 16px;
}

.span-2 {
  grid-column: span 2;
}

.rating-picker {
  display: flex;
  gap: 6px;
  padding: 4px 0;
}

.rating-star {
  background: transparent;
  border: none;
  font-size: 24px;
  color: var(--text-muted);
  cursor: pointer;
  padding: 0;
  transition: color 0.15s, transform 0.1s;
  line-height: 1;
}

.rating-star.active,
.rating-star:hover {
  color: var(--gold);
  transform: scale(1.15);
}

.toggle-group {
  display: flex;
  gap: 8px;
}

.toggle-btn-opt {
  flex: 1;
  padding: 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.toggle-btn-opt.active {
  border-color: var(--gold);
  background: var(--gold-dim);
  color: var(--gold);
  font-weight: 500;
}

@media (max-width: 480px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .span-2 {
    grid-column: span 1;
  }
}
</style>
