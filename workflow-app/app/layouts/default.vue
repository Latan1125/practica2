<template>
  <div class="shell">
    <AppHeader />
    <main class="shell__content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.shell__content {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px 64px 48px;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
}

@media (max-width: 720px) {
  .shell__content {
    padding: 16px 16px 32px;
  }
}
</style>
