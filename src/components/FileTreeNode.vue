<script setup lang="ts">
import { formatBytes, type FileTreeNode } from '@/utils/fileTree'

defineProps<{
  nodes: FileTreeNode[]
}>()

const formatDate = (iso: string): string => new Date(iso).toLocaleString()
</script>

<template>
  <ul class="tree">
    <li v-for="node in nodes" :key="node.path" class="tree-node">
      <details v-if="node.isFolder" class="folder">
        <summary>
          <span class="name">{{ node.name }}/</span>
        </summary>
        <FileTreeNode :nodes="node.children" />
      </details>
      <div v-else class="file">
        <span class="name">{{ node.name }}</span>
        <span class="meta">
          {{ formatBytes(node.resource!.size) }} · {{ formatDate(node.resource!.updated_at) }}
        </span>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.tree {
  list-style: none;
  margin: 0;
  padding: 0;
}

.tree .tree {
  padding-left: 1.25rem;
}

summary,
.file {
  padding: 0.3rem 0;
}

summary {
  position: relative;
  padding-left: 1.25rem;
  list-style: none;
  cursor: pointer;
  transition: color 0.2s ease;
}

summary::-webkit-details-marker {
  display: none;
}

summary::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0.25rem;
  width: 0.4rem;
  height: 0.4rem;
  border-right: 2px solid var(--nacs-accent);
  border-bottom: 2px solid var(--nacs-accent);
  transform: translateY(-60%) rotate(-45deg);
  transition: transform 0.2s ease;
}

details[open] > summary::before {
  transform: translateY(-30%) rotate(45deg);
}

summary:hover,
summary:hover .name {
  color: var(--nacs-accent-bright);
}

.file {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-left: 1.25rem;
}

.name {
  overflow-wrap: anywhere;
}

.meta {
  flex: 0 0 auto;
  color: var(--nacs-text-muted);
  font-size: 0.8rem;
}
</style>
