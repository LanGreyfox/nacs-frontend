<script setup lang="ts">
import type { StatusData } from '@/api/backend'

defineProps<{
  status?: StatusData | null
}>()

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KiB', 'MiB', 'GiB', 'TiB']
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit++
  }
  return `${value.toFixed(1)} ${units[unit]}`
}

const progressPercent = (progress: number, total: number) =>
  total > 0 ? Math.min(100, Math.round((progress / total) * 100)) : 0

const peerIdChunks = (peerId: string) => peerId.match(/.{1,12}/g) ?? []
</script>

<template>
  <section class="status-info card" aria-labelledby="status-heading">
    <header class="status-header card-header">
      <div>
        <p class="eyebrow">Sync</p>
        <h1 id="status-heading" class="card-title">Status</h1>
      </div>
      <span class="endpoint">GET /api/v1/status</span>
    </header>

    <p class="connection-state" :class="{ available: status }" role="status">
      <span class="status-indicator" aria-hidden="true"></span>
      {{ status ? 'Status available' : 'Status unavailable' }}
    </p>

    <dl class="status-details detail-list">
      <div class="status-row detail-row">
        <dt>Sync</dt>
        <dd>{{ status ? (status.sync.is_active ? 'Active' : 'Idle') : '—' }}</dd>
      </div>
      <div class="status-row detail-row">
        <dt>Queue length</dt>
        <dd>{{ status?.sync.queue_length ?? '—' }}</dd>
      </div>
      <div class="status-row detail-row">
        <dt>Peers connected</dt>
        <dd>{{ status?.peers_connected ?? '—' }}</dd>
      </div>
    </dl>

    <div v-if="status?.sync.current_transfer" class="transfer" aria-label="Current transfer">
      <h2>Current transfer</h2>
      <p class="transfer-path">{{ status.sync.current_transfer.path }}</p>
      <p class="transfer-meta">
        {{ status.sync.current_transfer.event_kind }} · peer
        <span class="peer-id">
          <template
            v-for="(chunk, index) in peerIdChunks(status.sync.current_transfer.peer_id)"
            :key="index"
          >
            <wbr v-if="index > 0" />{{ chunk }}
          </template>
        </span>
        · {{ status.sync.current_transfer.username }}
      </p>
      <progress
        :value="status.sync.current_transfer.progress_bytes"
        :max="status.sync.current_transfer.total_bytes"
      ></progress>
      <p class="transfer-meta">
        {{ formatBytes(status.sync.current_transfer.progress_bytes) }} /
        {{ formatBytes(status.sync.current_transfer.total_bytes) }} ({{
          progressPercent(
            status.sync.current_transfer.progress_bytes,
            status.sync.current_transfer.total_bytes,
          )
        }}%)
      </p>
    </div>
  </section>
</template>

<style scoped>
.transfer {
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid var(--nacs-border);
  border-radius: var(--nacs-radius-sm);
  background: rgba(9, 21, 36, 0.35);
}

.transfer h2 {
  margin-bottom: 0.25rem;
  color: var(--nacs-text);
  font-size: 0.95rem;
  font-weight: 600;
}

.transfer-path {
  color: var(--nacs-text);
  font-family: var(--font-mono);
  overflow-wrap: anywhere;
}

.transfer-meta {
  color: var(--nacs-text-muted);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}

progress {
  width: 100%;
  height: 0.5rem;
  margin: 0.5rem 0;
  overflow: hidden;
  border: 0;
  border-radius: 999px;
  background: rgba(9, 21, 36, 0.6);
  appearance: none;
}

progress::-webkit-progress-bar {
  border-radius: 999px;
  background: rgba(9, 21, 36, 0.6);
}

progress::-webkit-progress-value {
  border-radius: 999px;
  background: var(--nacs-accent-gradient);
}

progress::-moz-progress-bar {
  border-radius: 999px;
  background: var(--nacs-accent-gradient);
}
</style>
