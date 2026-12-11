<script setup lang="ts">
defineProps<{ label: string; forId: string }>()
</script>

<template>
  <div class="field">
    <label class="field__label" :for="forId">{{ label }}</label>
    <slot />
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  min-height: 80px;
}

.field__label {
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
}
</style>
