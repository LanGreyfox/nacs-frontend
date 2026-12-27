<script setup lang="ts">
import type { HealthData } from '@/api/health'

defineProps<{
  health?: HealthData | null
}>()

const formatUptime = (seconds: number) => {
  const days = Math.floor(seconds / 86_400)
  const hours = Math.floor((seconds % 86_400) / 3_600)
  const minutes = Math.floor((seconds % 3_600) / 60)
  const remainingSeconds = seconds % 60

  return [
    days > 0 ? `${days}d` : null,
    hours > 0 ? `${hours}h` : null,
    minutes > 0 ? `${minutes}m` : null,
    `${remainingSeconds}s`,
  ]
    .filter(Boolean)
    .join(' ')
}
</script>

<template>
  <section class="health-info card" aria-labelledby="health-heading">
    <header class="health-header card-header">
      <div>
        <p class="eyebrow">Service</p>
        <h1 id="health-heading" class="card-title">Health</h1>
      </div>
      <span class="endpoint">GET /health</span>
    </header>

    <p class="connection-state" :class="{ available: health }" role="status">
      <span class="status-indicator" aria-hidden="true"></span>
      {{ health ? 'Service available' : 'API not connected' }}
    </p>

    <dl class="health-details detail-list">
      <div class="health-row detail-row">
        <dt>Status</dt>
        <dd>{{ health?.status ?? '—' }}</dd>
      </div>
      <div class="health-row detail-row">
        <dt>Version</dt>
        <dd>{{ health?.version ?? '—' }}</dd>
      </div>
      <div class="health-row detail-row">
        <dt>Uptime</dt>
        <dd>{{ health ? formatUptime(health.uptime_seconds) : '—' }}</dd>
      </div>
    </dl>
  </section>
</template>
