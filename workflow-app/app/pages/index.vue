<script setup lang="ts">
useHead({ title: 'Обзор — WorkFlow' })
</script>

<template>
  <section class="overview">
    <h1 class="overview__title">Обзор</h1>
    <p class="overview__subtitle">Здесь будет сводка по вашим обращениям.</p>
    <NuxtLink to="/requests" class="overview__link">Перейти к заявкам</NuxtLink>
  </section>
</template>

<style scoped>
.overview {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.overview__title {
  margin: 0;
  font-size: 28px;
  line-height: 36px;
  font-weight: 700;
}

.overview__subtitle {
  margin: 0;
  color: var(--octagon-color-text-secondary);
}

.overview__link {
  color: var(--octagon-color-text-accent);
  font-weight: 500;
}
</style>
