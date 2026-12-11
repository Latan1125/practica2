<script setup lang="ts">
const route = useRoute()
const { request, viewState, errorInfo, retry } = useRequestDetails(() => String(route.params.id))

useHead({ title: computed(() => (request.value ? `${request.value.number} — WorkFlow` : 'Заявка — WorkFlow')) })
</script>

<template>
  <section class="page">
    <NuxtLink to="/requests" class="page__back">← Ко всем заявкам</NuxtLink>

    <div v-if="viewState === 'loading'" class="card card--loading" role="status" aria-busy="true">
      <span class="sr-only">Загрузка заявки…</span>
      <span class="bar bar--title" />
      <span class="bar" />
      <span class="bar" />
      <span class="bar bar--wide" />
    </div>

    <div v-else-if="viewState === 'error' && errorInfo" class="card">
      <StateMessage tone="error" :title="errorInfo.title" :message="errorInfo.message">
        <AppButton v-if="errorInfo.retryable" @click="retry">Повторить запрос</AppButton>
      </StateMessage>
    </div>

    <article v-else-if="request" class="card">
      <header class="card__head">
        <span class="card__number">{{ request.number }}</span>
        <h1 class="card__title">{{ request.title }}</h1>
      </header>

      <dl class="card__grid">
        <div>
          <dt>Статус</dt>
          <dd><StatusBadge :status="request.status" /></dd>
        </div>
        <div>
          <dt>Приоритет</dt>
          <dd><PriorityBadge :priority="request.priority" /></dd>
        </div>
        <div>
          <dt>Клиент</dt>
          <dd>{{ request.customerName }}</dd>
        </div>
        <div>
          <dt>Исполнитель</dt>
          <dd :class="{ muted: request.assigneeName === NO_ASSIGNEE_LABEL }">{{ request.assigneeName }}</dd>
        </div>
        <div>
          <dt>Категория</dt>
          <dd :class="{ muted: !request.categoryName }">{{ request.categoryName ?? 'Не указана' }}</dd>
        </div>
        <div>
          <dt>Создана</dt>
          <dd>{{ formatDate(request.createdAt) }}</dd>
        </div>
        <div>
          <dt>Обновлена</dt>
          <dd :class="{ muted: !request.updatedAt }">{{ formatDate(request.updatedAt) }}</dd>
        </div>
      </dl>

      <section class="card__description">
        <h2>Описание</h2>
        <p v-if="request.description">{{ request.description }}</p>
        <p v-else class="muted">Описание не указано.</p>
      </section>
    </article>
  </section>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page__back {
  align-self: flex-start;
  color: var(--octagon-color-text-secondary);
  font-weight: 500;
}

.page__back:hover {
  color: var(--octagon-color-text-accent);
}

.card {
  border: 1px solid var(--octagon-color-border-default);
  border-radius: var(--octagon-radius-md);
  background: var(--octagon-color-bg-surface);
}

.card:not(.card--loading) > :not(:first-child) {
  border-top: 1px solid var(--octagon-color-border-default);
}

.card__head {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px;
}

.card__number {
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--octagon-color-text-secondary);
}

.card__title {
  margin: 0;
  font-size: 28px;
  line-height: 36px;
  font-weight: 700;
}

.card__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin: 0;
  padding: 24px;
}

.card__grid dt {
  margin-bottom: 8px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: var(--octagon-color-text-secondary);
}

.card__grid dd {
  margin: 0;
  font-weight: 500;
}

.card__description {
  padding: 24px;
}

.card__description h2 {
  margin: 0 0 8px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: var(--octagon-color-text-secondary);
}

.card__description p {
  margin: 0;
}

.muted {
  color: var(--octagon-color-text-secondary);
}

.card--loading {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
}

.bar {
  display: block;
  height: 14px;
  width: 40%;
  border-radius: var(--octagon-radius-md);
  background: var(--octagon-color-border-default);
  opacity: 0.55;
  animation: pulse 1.4s ease-in-out infinite;
}

.bar--title {
  height: 28px;
  width: 55%;
}

.bar--wide {
  width: 80%;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes pulse {
  50% {
    opacity: 0.25;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bar {
    animation: none;
  }
}
</style>
