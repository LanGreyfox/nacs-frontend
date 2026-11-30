<script setup lang="ts">
import HealthInfo from '@/components/HealthInfo.vue'
import FilesInfo from '@/components/FilesInfo.vue'
import PeersInfo from '@/components/PeersInfo.vue'
import StatusInfo from '@/components/StatusInfo.vue'
import { useFiles } from '@/composables/useFiles'
import { useHealth } from '@/composables/useHealth'
import { usePeers } from '@/composables/usePeers'
import { useStatus } from '@/composables/useStatus'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const { files, loadMore } = useFiles()
const { health } = useHealth()
const { peers } = usePeers()
const { status } = useStatus()
const authStore = useAuthStore()
const router = useRouter()

async function logout() {
  authStore.logout()
  await router.replace({ name: 'login' })
}
</script>

<template>
  <main>
    <div class="page-header">
      <button class="logout-button" type="button" @click="logout">Log out</button>
    </div>
    <div class="cards">
      <StatusInfo :status="status" />
      <PeersInfo :peers="peers" />
      <HealthInfo :health="health" />
    </div>
    <FilesInfo :files="files" @load-more="loadMore" />
  </main>
</template>

<style scoped>
main {
  box-sizing: border-box;
  padding: 1.5rem;
}

.page-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 1.5rem;
}

.logout-button {
  padding: 0.5rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  cursor: pointer;
}

.logout-button:hover {
  border-color: var(--color-border-hover);
  background: var(--color-background-soft);
}

.logout-button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, 24rem);
  justify-content: space-between;
  align-items: start;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}
</style>
