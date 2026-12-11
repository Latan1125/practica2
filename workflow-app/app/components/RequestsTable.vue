<script setup lang="ts">
import type { RequestViewModel } from '~/types'

defineProps<{ items: RequestViewModel[] }>()
</script>

<template>
  <div class="table" role="table" aria-label="Список заявок">
    <div class="table__head table__grid" role="row">
      <span role="columnheader">Номер</span>
      <span role="columnheader">Заявка</span>
      <span role="columnheader">Клиент</span>
      <span role="columnheader">Исполнитель</span>
      <span role="columnheader">Статус</span>
      <span role="columnheader">Приоритет</span>
    </div>

    <NuxtLink
      v-for="item in items"
      :key="item.id"
      :to="`/requests/${item.id}`"
      class="table__row table__grid"
      role="row"
    >
      <span class="table__number" role="cell">{{ item.number }}</span>
      <span class="table__title" role="cell" :title="item.title">{{ item.title }}</span>
      <span class="table__small" role="cell" :title="item.customerName">{{ item.customerName }}</span>
      <span
        class="table__small"
        :class="{ 'table__muted': item.assigneeName === NO_ASSIGNEE_LABEL }"
        role="cell"
        :title="item.assigneeName"
      >
        {{ item.assigneeName }}
      </span>
      <span role="cell"><StatusBadge :status="item.status" /></span>
      <span role="cell"><PriorityBadge :priority="item.priority" /></span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.table {
  min-width: 880px;
}

.table__grid {
  display: grid;
  grid-template-columns: 62px minmax(0, 1fr) 140px 110px 120px 130px;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
}

.table__head {
  height: 48px;
  background: var(--octagon-color-bg-subtle);
  color: var(--octagon-color-text-secondary);
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
}

.table__row {
  height: 54px;
  background: var(--octagon-color-bg-surface);
}

.table__row:hover,
.table__row:focus-visible {
  background: #2a2660;
  outline: none;
}

.table__number {
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--octagon-color-text-secondary);
}

.table__title {
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.table__small {
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.table__muted {
  color: var(--octagon-color-text-secondary);
}
</style>
