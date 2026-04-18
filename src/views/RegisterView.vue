<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <div class="auth-icon">📚</div>
        <h1 class="auth-title">Crear cuenta</h1>
        <p class="auth-subtitle">Registra tu cuenta para gestionar tu biblioteca</p>
      </div>

      <div v-if="error" class="alert alert-error">
        ⚠️ {{ error }}
      </div>

      <form @submit.prevent="handleRegister" novalidate>
        <div class="form-group">
          <label class="form-label">Correo electrónico</label>
          <input
            v-model="form.email"
            type="email"
            class="form-input"
            placeholder="tu@correo.com"
          />
          <span v-if="v.email" class="form-error">{{ v.email }}</span>
        </div>

        <div class="form-group">
          <label class="form-label">Contraseña</label>
          <input
            v-model="form.password"
            type="password"
            class="form-input"
            placeholder="Mínimo 4 caracteres"
          />
          <span v-if="v.password" class="form-error">{{ v.password }}</span>
        </div>

        <div class="form-group">
          <label class="form-label">Confirmar contraseña</label>
          <input
            v-model="form.confirm"
            type="password"
            class="form-input"
            placeholder="Repite tu contraseña"
          />
          <span v-if="v.confirm" class="form-error">{{ v.confirm }}</span>
        </div>

        <button type="submit" class="btn btn-primary w-full" :disabled="loading">
          <span v-if="loading" class="spinner-sm"></span>
          {{ loading ? 'Registrando...' : 'Crear cuenta' }}
        </button>
      </form>

      <p class="auth-footer">
        ¿Ya tienes cuenta?
        <RouterLink to="/login" class="link-gold">Inicia sesión</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({ email: '', password: '', confirm: '' })
const v = reactive({ email: '', password: '', confirm: '' })
const error = ref('')
const loading = ref(false)

function validate() {
  v.email = ''; v.password = ''; v.confirm = ''
  let valid = true
  if (!form.email) { v.email = 'El correo es requerido'; valid = false }
  else if (!/\S+@\S+\.\S+/.test(form.email)) { v.email = 'Correo inválido'; valid = false }
  if (!form.password) { v.password = 'La contraseña es requerida'; valid = false }
  else if (form.password.length < 4) { v.password = 'Mínimo 4 caracteres'; valid = false }
  if (!form.confirm) { v.confirm = 'Confirma tu contraseña'; valid = false }
  else if (form.password !== form.confirm) { v.confirm = 'Las contraseñas no coinciden'; valid = false }
  return valid
}

async function handleRegister() {
  if (!validate()) return
  loading.value = true
  error.value = ''
  try {
    await authStore.register(form.email, form.password)
    router.push('/')
  } catch (e) {
    error.value = e.response?.data || 'Error al registrar. El correo puede estar en uso.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--bg-base);
}

.auth-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 40px;
  width: 100%;
  max-width: 420px;
  animation: slideUp 0.3s ease;
}

.auth-header {
  text-align: center;
  margin-bottom: 32px;
}

.auth-icon { font-size: 48px; margin-bottom: 12px; }

.auth-title {
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: var(--cream);
  margin-bottom: 8px;
}

.auth-subtitle { color: var(--text-secondary); font-size: 14px; }

.w-full { width: 100%; justify-content: center; margin-top: 4px; }

.auth-footer {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: var(--text-secondary);
}

.link-gold { color: var(--gold); text-decoration: none; font-weight: 500; }
.link-gold:hover { text-decoration: underline; }

.spinner-sm {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(0,0,0,0.3);
  border-top-color: #0d0d14;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
}
</style>
