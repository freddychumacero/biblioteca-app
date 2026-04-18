<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-box" style="max-width: 460px">
      <div class="modal-header">
        <h2 class="modal-title">{{ esEdicion ? 'Editar categoría' : 'Nueva categoría' }}</h2>
        <button class="modal-close" @click="$emit('close')">✕</button>
      </div>

      <div v-if="error" class="alert alert-error">⚠️ {{ error }}</div>

      <form @submit.prevent="guardar" novalidate>
        <div class="form-group">
          <label class="form-label">Nombre *</label>
          <input v-model="form.nombre" type="text" class="form-input" placeholder="Ej: Ciencia Ficción" />
          <span v-if="v.nombre" class="form-error">{{ v.nombre }}</span>
        </div>

        <div class="form-group">
          <label class="form-label">Descripción</label>
          <textarea
            v-model="form.descripcion"
            class="form-textarea"
            placeholder="Descripción breve de la categoría..."
            rows="3"
          ></textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Color de identificación</label>
          <div class="color-picker">
            <button
              v-for="color in coloresPredefinidos"
              :key="color"
              type="button"
              class="color-dot"
              :style="{ background: color }"
              :class="{ selected: form.color === color }"
              @click="form.color = color"
            ></button>
            <input
              v-model="form.color"
              type="color"
              class="color-input-native"
              title="Color personalizado"
            />
          </div>
          <div class="color-preview" :style="{ background: form.color + '22', borderColor: form.color + '66' }">
            <span :style="{ color: form.color }">● {{ form.nombre || 'Vista previa' }}</span>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="$emit('close')">Cancelar</button>
          <button type="submit" class="btn btn-primary" :disabled="guardando">
            {{ guardando ? 'Guardando...' : (esEdicion ? 'Guardar cambios' : 'Crear categoría') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import categoriaService from '@/services/categoriaService'

const props = defineProps({
  categoria: { type: Object, default: null }
})

const emit = defineEmits(['close', 'saved'])

const esEdicion = computed(() => !!props.categoria?.id)

const coloresPredefinidos = [
  '#6366f1', '#0ea5e9', '#f59e0b', '#10b981',
  '#ec4899', '#f97316', '#8b5cf6', '#14b8a6',
  '#ef4444', '#84cc16'
]

const form = reactive({
  nombre: props.categoria?.nombre || '',
  descripcion: props.categoria?.descripcion || '',
  color: props.categoria?.color || '#6366f1'
})

const v = reactive({ nombre: '' })
const error = ref('')
const guardando = ref(false)

function validate() {
  v.nombre = ''
  if (!form.nombre.trim()) { v.nombre = 'El nombre es requerido'; return false }
  return true
}

async function guardar() {
  if (!validate()) return
  guardando.value = true
  error.value = ''
  try {
    let result
    const data = { ...form }
    if (esEdicion.value) {
      result = await categoriaService.update(props.categoria.id, data)
    } else {
      result = await categoriaService.create(data)
    }
    emit('saved', result)
  } catch {
    error.value = 'Error al guardar. Intenta de nuevo.'
  } finally {
    guardando.value = false
  }
}
</script>

<style scoped>
.color-picker {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 0;
}

.color-dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.15s;
  flex-shrink: 0;
}

.color-dot:hover {
  transform: scale(1.15);
}

.color-dot.selected {
  border-color: white;
  box-shadow: 0 0 0 2px var(--bg-base);
  transform: scale(1.2);
}

.color-input-native {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  padding: 0;
  cursor: pointer;
  background: transparent;
  overflow: hidden;
}

.color-input-native::-webkit-color-swatch-wrapper {
  padding: 0;
  border-radius: 50%;
}

.color-input-native::-webkit-color-swatch {
  border: none;
  border-radius: 50%;
}

.color-preview {
  margin-top: 8px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid;
  font-size: 13px;
  font-weight: 500;
}
</style>
