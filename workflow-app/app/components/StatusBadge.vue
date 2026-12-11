<script setup lang="ts">
import type { RequestStatus } from '~/types'

defineProps<{ status: RequestStatus }>()
</script>

<template>
  <span class="badge" :class="`badge--${status}`">
    <span class="badge__dot" aria-hidden="true" />
    {{ statusLabels[status] }}
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: var(--octagon-spacing-xs) 10px;
  border-radius: var(--octagon-radius-full);
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  white-space: nowrap;
}

.badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.badge--new {
  background: var(--octagon-status-new-bg);
  color: var(--octagon-status-new-fg);
}
.badge--assigned {
  background: var(--octagon-status-assigned-bg);
  color: var(--octagon-status-assigned-fg);
}
.badge--in_progress {
  background: var(--octagon-status-in-progress-bg);
  color: var(--octagon-status-in-progress-fg);
}
.badge--resolved {
  background: var(--octagon-status-resolved-bg);
  color: var(--octagon-status-resolved-fg);
}
.badge--closed {
  background: var(--octagon-status-closed-bg);
  color: var(--octagon-status-closed-fg);
}
</style>
