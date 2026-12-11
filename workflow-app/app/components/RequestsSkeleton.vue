<script setup lang="ts">
withDefaults(defineProps<{ rows?: number }>(), { rows: 6 })
</script>

<template>
  <div class="skeleton" role="status" aria-live="polite" aria-busy="true">
    <span class="sr-only">Загрузка заявок…</span>
    <div class="skeleton__head skeleton__grid" aria-hidden="true">
      <span v-for="n in 6" :key="n" class="bar bar--head" />
    </div>
    <div v-for="row in rows" :key="row" class="skeleton__row skeleton__grid" aria-hidden="true">
      <span class="bar bar--short" />
      <span class="bar bar--wide" />
      <span class="bar" />
      <span class="bar" />
      <span class="bar bar--pill" />
      <span class="bar" />
    </div>
  </div>
</template>

<style scoped>
.skeleton {
  min-width: 880px;
}

.skeleton__grid {
  display: grid;
  grid-template-columns: 62px minmax(0, 1fr) 140px 110px 120px 130px;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
}

.skeleton__head {
  height: 48px;
  background: var(--octagon-color-bg-subtle);
}

.skeleton__row {
  height: 54px;
  background: var(--octagon-color-bg-surface);
}

.bar {
  display: block;
  height: 12px;
  border-radius: var(--octagon-radius-md);
  background: linear-gradient(
    90deg,
    var(--octagon-color-border-default) 0%,
    #55528c 50%,
    var(--octagon-color-border-default) 100%
  );
  background-size: 200% 100%;
  opacity: 0.55;
  animation: shimmer 1.4s linear infinite;
}

.bar--head {
  height: 10px;
  width: 60%;
}
.bar--short {
  width: 70%;
}
.bar--wide {
  width: 55%;
}
.bar--pill {
  height: 22px;
  width: 90px;
  border-radius: var(--octagon-radius-full);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bar {
    animation: none;
  }
}
</style>
