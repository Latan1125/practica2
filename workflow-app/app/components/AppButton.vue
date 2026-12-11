<template>
  <button type="button" class="btn">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  padding: 10px 20px;
  border: 1px solid var(--octagon-color-border-default);
  border-radius: var(--octagon-radius-md);
  background: var(--octagon-color-bg-subtle);
  color: var(--octagon-color-text-primary);
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
}

.btn:hover:not(:disabled) {
  border-color: var(--octagon-color-text-accent);
}

.btn:focus-visible {
  outline: 2px solid var(--octagon-color-text-accent);
  outline-offset: 2px;
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
