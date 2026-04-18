<template>
  <div class="app-wrapper">
    <NavBar v-if="authStore.isAuthenticated" />
    <main class="main-content">
      <div class="page-container">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </div>
    </main>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
</script>
