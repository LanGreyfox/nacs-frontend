<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from 'vue-router'

import BackgroundDecor from '@/components/BackgroundDecor.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

async function onLogout() {
  auth.logout()
  await router.push({ name: 'login' })
}
</script>

<template>
  <BackgroundDecor />

  <header v-if="auth.isAuthenticated" class="app-header">
    <div class="app-header-inner">
      <RouterLink to="/" class="brand">
        <img class="brand-icon" src="/icon.svg" alt="" width="36" height="36" />
        <span class="brand-text">
          <span class="brand-name">NACS</span>
          <span class="brand-subtitle">Network Attached Client Storage</span>
        </span>
      </RouterLink>

      <div class="session">
        <span class="session-user">{{ auth.credentials?.username }}</span>
        <button type="button" class="btn-ghost" @click="onLogout">Log out</button>
      </div>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 2;
  border-bottom: 1px solid var(--nacs-border);
  background: rgba(9, 21, 36, 0.72);
  backdrop-filter: blur(12px);
}

.app-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.75rem clamp(1rem, 3vw, 2.5rem);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  color: var(--nacs-text);
}

.brand:hover {
  color: var(--nacs-text);
}

.brand-icon {
  flex: 0 0 auto;
  border-radius: 0.5rem;
  box-shadow: 0 0 18px rgba(112, 222, 219, 0.25);
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.15;
}

.brand-name {
  color: var(--nacs-text);
  font-weight: 700;
  letter-spacing: 0.08em;
}

.brand-subtitle {
  overflow: hidden;
  color: var(--nacs-text-muted);
  font-size: 0.72rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.session {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 0 0 auto;
  font-size: 0.875rem;
}

.session-user {
  color: var(--nacs-text-muted);
}

@media (max-width: 640px) {
  .brand-subtitle {
    display: none;
  }
}
</style>
