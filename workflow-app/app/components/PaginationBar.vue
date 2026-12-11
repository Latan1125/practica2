<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number; total: number }>()
const emit = defineEmits<{ change: [page: number] }>()

/** Окно из номеров страниц с многоточиями: 1 … 4 5 6 … 12 */
const pages = computed<(number | '…')[]>(() => {
  const { page, totalPages } = props
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
  const set = new Set([1, totalPages, page - 1, page, page + 1])
  const sorted = [...set].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b)
  const result: (number | '…')[] = []
  sorted.forEach((n, i) => {
    const prev = sorted[i - 1]
    if (prev !== undefined && n - prev > 1) result.push('…')
    result.push(n)
  })
  return result
})
</script>

<template>
  <nav class="pager" aria-label="Страницы списка">
    <span class="pager__total">Всего заявок: {{ total }}</span>

    <div v-if="totalPages > 1" class="pager__controls">
      <button type="button" class="pager__btn" :disabled="page <= 1" @click="emit('change', page - 1)">
        Назад
      </button>

      <template v-for="(item, index) in pages" :key="`${item}-${index}`">
        <span v-if="item === '…'" class="pager__gap" aria-hidden="true">…</span>
        <button
          v-else
          type="button"
          class="pager__btn pager__btn--num"
          :class="{ 'pager__btn--current': item === page }"
          :aria-current="item === page ? 'page' : undefined"
          @click="item !== page && emit('change', item)"
        >
          {{ item }}
        </button>
      </template>

      <button type="button" class="pager__btn" :disabled="page >= totalPages" @click="emit('change', page + 1)">
        Вперёд
      </button>
    </div>
  </nav>
</template>

<style scoped>
.pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.pager__total {
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--octagon-color-text-secondary);
}

.pager__controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pager__btn {
  min-height: 32px;
  padding: 6px 12px;
  border: 1px solid var(--octagon-color-border-default);
  border-radius: var(--octagon-radius-md);
  background: var(--octagon-color-bg-surface);
  color: var(--octagon-color-text-primary);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
}

.pager__btn--num {
  min-width: 32px;
  padding-inline: 8px;
}

.pager__btn--current {
  background: var(--octagon-color-bg-subtle);
  border-color: var(--octagon-color-text-accent);
  color: var(--octagon-color-text-accent);
}

.pager__btn:hover:not(:disabled) {
  border-color: var(--octagon-color-text-accent);
}

.pager__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.pager__btn:focus-visible {
  outline: 2px solid var(--octagon-color-text-accent);
  outline-offset: 2px;
}

.pager__gap {
  padding: 0 4px;
  color: var(--octagon-color-text-secondary);
}
</style>
