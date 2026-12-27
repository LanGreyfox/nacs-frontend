<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'

import type { FilesData } from '@/api/backend'
import FileTreeNode from '@/components/FileTreeNode.vue'
import { buildFileTree } from '@/utils/fileTree'

const props = defineProps<{
  files?: FilesData | null
}>()

const emit = defineEmits<{
  'load-more': []
}>()

const tree = computed(() => (props.files ? buildFileTree(props.files.resources) : []))

const sentinel = ref<HTMLElement | null>(null)
const observer =
  typeof IntersectionObserver === 'undefined'
    ? null
    : new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) emit('load-more')
      })

// Re-observing after each page makes the observer report a still-visible sentinel again.
watch(
  [sentinel, () => props.files?.resources.length],
  ([element]) => {
    observer?.disconnect()
    if (element) observer?.observe(element)
  },
  { flush: 'post' },
)

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section class="files-info card" aria-labelledby="files-heading">
    <header class="files-header card-header">
      <div>
        <p class="eyebrow">Storage</p>
        <h1 id="files-heading" class="card-title">Files</h1>
      </div>
      <span class="endpoint">GET /api/v1/files</span>
    </header>

    <p class="connection-state" :class="{ available: files }" role="status">
      <span class="status-indicator" aria-hidden="true"></span>
      {{ files ? 'Files available' : 'Files unavailable' }}
    </p>

    <dl class="files-details detail-list">
      <div class="files-row detail-row">
        <dt>Loaded</dt>
        <dd>{{ files ? `${files.resources.length} of ${files.pagination.total}` : '—' }}</dd>
      </div>
      <div class="files-row detail-row">
        <dt>Tombstones</dt>
        <dd>{{ files ? files.tombstones.length : '—' }}</dd>
      </div>
    </dl>

    <div v-if="tree.length > 0" class="tree-container">
      <FileTreeNode :nodes="tree" class="file-tree" />
    </div>
    <p v-else-if="files" class="files-empty">No files</p>
    <div v-if="files?.pagination.has_more" ref="sentinel" class="files-sentinel" role="status">
      Loading more files…
    </div>
  </section>
</template>

<style scoped>
.tree-container {
  max-height: 30rem;
  margin-top: 1rem;
  overflow-y: auto;
  border: 1px solid var(--nacs-border);
  border-radius: var(--nacs-radius-sm);
  background: rgba(9, 21, 36, 0.3);
}

.tree-container .file-tree {
  margin: 0;
  padding: 0.75rem;
}

.files-empty {
  margin-top: 1rem;
  color: var(--nacs-text-muted);
}

.files-sentinel {
  padding: 1rem 0;
  color: var(--nacs-accent);
  font-size: 0.875rem;
  text-align: center;
}
</style>
