<script setup lang="ts">
import { REQUEST_PRIORITIES, REQUEST_SORTS, REQUEST_STATUSES } from '~~/shared/types/api'
import type { RequestFilters, RequestPriority, RequestSort, RequestStatus } from '~/types'

defineProps<{ filters: RequestFilters }>()
const search = defineModel<string>('search', { required: true })

const emit = defineEmits<{
  'update:status': [value: RequestStatus | '']
  'update:priority': [value: RequestPriority | '']
  'update:sort': [value: RequestSort]
}>()

function onStatus(event: Event) {
  emit('update:status', (event.target as HTMLSelectElement).value as RequestStatus | '')
}
function onPriority(event: Event) {
  emit('update:priority', (event.target as HTMLSelectElement).value as RequestPriority | '')
}
function onSort(event: Event) {
  emit('update:sort', (event.target as HTMLSelectElement).value as RequestSort)
}
</script>

<template>
  <form class="filters" role="search" @submit.prevent>
    <FormField class="filters__search" label="Поиск" for-id="filter-search">
      <input
        id="filter-search"
        v-model="search"
        class="control"
        type="search"
        placeholder="Номер или название заявки"
        autocomplete="off"
      />
    </FormField>

    <FormField class="filters__narrow" label="Статус" for-id="filter-status">
      <select id="filter-status" class="control" :value="filters.status" @change="onStatus">
        <option value="">Все статусы</option>
        <option v-for="status in REQUEST_STATUSES" :key="status" :value="status">
          {{ statusLabels[status] }}
        </option>
      </select>
    </FormField>

    <FormField class="filters__narrow" label="Приоритет" for-id="filter-priority">
      <select id="filter-priority" class="control" :value="filters.priority" @change="onPriority">
        <option value="">Все приоритеты</option>
        <option v-for="priority in REQUEST_PRIORITIES" :key="priority" :value="priority">
          {{ priorityLabels[priority] }}
        </option>
      </select>
    </FormField>

    <FormField class="filters__sort" label="Сортировка" for-id="filter-sort">
      <select id="filter-sort" class="control control--arrow" :value="filters.sort" @change="onSort">
        <option v-for="sort in REQUEST_SORTS" :key="sort" :value="sort">{{ sortLabels[sort] }}</option>
      </select>
    </FormField>
  </form>
</template>

<style scoped>
.filters {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
}

.filters__search {
  flex: 1 0 0;
}
.filters__narrow {
  flex: 0 0 180px;
}
.filters__sort {
  flex: 0 0 276px;
}

.control {
  width: 100%;
  padding: 14px;
  border: 1px solid var(--octagon-color-border-default);
  border-radius: var(--octagon-radius-md);
  background-color: var(--octagon-color-bg-surface);
  color: var(--octagon-color-text-primary);
  font-size: 14px;
  line-height: 20px;
  appearance: none;
  outline: none;
}

.control::placeholder {
  color: var(--octagon-color-text-secondary);
}

select.control {
  color: var(--octagon-color-text-secondary);
  cursor: pointer;
}

select.control option {
  background: var(--octagon-color-bg-surface);
  color: var(--octagon-color-text-primary);
}

.control--arrow {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='6' viewBox='0 0 8 6'%3E%3Cpath d='M0 0h8L4 6z' fill='%23b9b3d4'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 34px;
}

.control:focus-visible {
  border-color: var(--octagon-color-text-accent);
  box-shadow: 0 0 0 2px rgb(121 206 232 / 25%);
}

@media (max-width: 960px) {
  .filters {
    flex-wrap: wrap;
  }
  .filters__search {
    flex: 1 0 100%;
  }
  .filters__narrow,
  .filters__sort {
    flex: 1 0 calc(50% - 6px);
  }
}
</style>
