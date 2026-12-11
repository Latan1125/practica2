<script setup lang="ts">
withDefaults(defineProps<{ title: string; message?: string; tone?: 'default' | 'error' }>(), {
  message: '',
  tone: 'default'
})
</script>

<template>
  <div class="state" :class="`state--${tone}`" :role="tone === 'error' ? 'alert' : 'status'">
    <p class="state__title">{{ title }}</p>
    <p v-if="message" class="state__message">{{ message }}</p>
    <div v-if="$slots.default" class="state__actions">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 56px 24px;
  text-align: center;
}

.state__title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}

.state--error .state__title {
  color: var(--octagon-color-text-danger);
}

.state__message {
  margin: 0;
  max-width: 460px;
  color: var(--octagon-color-text-secondary);
}

.state__actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}
</style>
