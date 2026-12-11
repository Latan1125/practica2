<script setup lang="ts">
const {
  filters,
  searchInput,
  items,
  pagination,
  viewState,
  errorInfo,
  isFiltered,
  setStatus,
  setPriority,
  setSort,
  setPage,
  resetFilters,
  retry
} = useRequestsList()

useHead({ title: 'Заявки — WorkFlow' })

function onPageChange(page: number) {
  setPage(page)
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <section class="page">
    <header class="page__head">
      <h1 class="page__title">Заявки</h1>
      <p class="page__subtitle">Назначенные вам обращения</p>
    </header>

    <RequestFilters
      v-model:search="searchInput"
      :filters="filters"
      @update:status="setStatus"
      @update:priority="setPriority"
      @update:sort="setSort"
    />

    <div class="panel" :aria-busy="viewState === 'loading'">
      <RequestsSkeleton v-if="viewState === 'loading'" />

      <StateMessage
        v-else-if="viewState === 'error' && errorInfo"
        tone="error"
        :title="errorInfo.title"
        :message="errorInfo.message"
      >
        <AppButton v-if="errorInfo.retryable" @click="retry">Повторить запрос</AppButton>
      </StateMessage>

      <StateMessage
        v-else-if="viewState === 'empty'"
        :title="isFiltered ? 'Ничего не найдено' : 'Заявок пока нет'"
        :message="
          isFiltered
            ? 'По вашему запросу нет заявок. Измените условия поиска или сбросьте фильтры.'
            : 'Назначенные вам обращения появятся здесь.'
        "
      >
        <AppButton v-if="isFiltered" @click="resetFilters">Сбросить фильтры</AppButton>
      </StateMessage>

      <RequestsTable v-else :items="items" />
    </div>

    <PaginationBar
      v-if="viewState === 'ready'"
      :page="pagination.page"
      :total-pages="pagination.totalPages"
      :total="pagination.total"
      @change="onPageChange"
    />
  </section>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page__head {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page__title {
  margin: 0;
  font-size: 28px;
  line-height: 36px;
  font-weight: 700;
}

.page__subtitle {
  margin: 0;
  color: var(--octagon-color-text-secondary);
}

.panel {
  overflow-x: auto;
  border: 1px solid var(--octagon-color-border-default);
  border-radius: var(--octagon-radius-md);
  background: var(--octagon-color-bg-surface);
}
</style>
