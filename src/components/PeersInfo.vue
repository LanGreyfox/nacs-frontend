<script setup lang="ts">
import type { Peer, PeersData } from '@/api/backend'

defineProps<{
  peers?: PeersData | null
}>()

// Peer fields are not known yet (see `Peer` in `@/api/backend`), so each peer
// is rendered generically as key-value rows.
const peerEntries = (peer: Peer): [string, unknown][] => Object.entries(peer)

const formatValue = (value: unknown): string => (value === null ? '—' : String(value))
</script>

<template>
  <section class="peers-info card" aria-labelledby="peers-heading">
    <header class="peers-header card-header">
      <div>
        <p class="eyebrow">Network</p>
        <h1 id="peers-heading" class="card-title">Peers</h1>
      </div>
      <span class="endpoint">GET /api/v1/peers</span>
    </header>

    <p class="connection-state" :class="{ available: peers }" role="status">
      <span class="status-indicator" aria-hidden="true"></span>
      {{ peers ? 'Peers available' : 'Peers unavailable' }}
    </p>

    <dl class="peers-details detail-list">
      <div class="peers-row detail-row">
        <dt>Connected</dt>
        <dd>{{ peers ? `${peers.peers.length} of ${peers.pagination.total}` : '—' }}</dd>
      </div>
    </dl>

    <ul v-if="peers && peers.peers.length > 0" class="peer-list" aria-label="Connected peers">
      <li v-for="(peer, index) in peers.peers" :key="index" class="peer-item">
        <dl>
          <div v-for="[key, value] in peerEntries(peer)" :key="key" class="peer-row">
            <dt>{{ key }}</dt>
            <dd>{{ formatValue(value) }}</dd>
          </div>
        </dl>
      </li>
    </ul>
    <p v-else-if="peers" class="peer-empty">No peers connected</p>
  </section>
</template>

<style scoped>
.peer-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.peer-item {
  padding: 0.75rem;
  border: 1px solid var(--nacs-border);
  border-radius: var(--nacs-radius-sm);
  background: rgba(9, 21, 36, 0.35);
}

.peer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.25rem 0;
}

.peer-row dt {
  color: var(--nacs-text-muted);
}

.peer-row dd {
  color: var(--nacs-text);
  font-family: var(--font-mono);
  text-align: right;
  overflow-wrap: anywhere;
}

.peer-empty {
  margin: 1rem 0 0;
  color: var(--nacs-text-muted);
}
</style>
