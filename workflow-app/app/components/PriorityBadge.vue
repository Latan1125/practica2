<script setup lang="ts">
import type { RequestPriority } from '~/types'

defineProps<{ priority: RequestPriority }>()
</script>

<template>
  <span class="priority" :class="`priority--${priority}`">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <template v-if="priority === 'critical'">
        <path d="M8 2.5 14.2 13H1.8L8 2.5Z" />
        <path d="M8 6.5v3" />
        <path d="M8 11.2h.01" />
      </template>
      <template v-else-if="priority === 'high'">
        <path d="m4 8 4-4 4 4" />
        <path d="m4 12 4-4 4 4" />
      </template>
      <path v-else-if="priority === 'medium'" d="m4 10 4-4 4 4" />
      <path v-else d="m4 6 4 4 4-4" />
    </svg>
    {{ priorityLabels[priority] }}
  </span>
</template>

<style scoped>
.priority {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  white-space: nowrap;
}

.priority--critical {
  color: var(--octagon-priority-critical);
}
.priority--high {
  color: var(--octagon-priority-high);
}
.priority--medium {
  color: var(--octagon-priority-medium);
}
.priority--low {
  color: var(--octagon-priority-low);
}
</style>
