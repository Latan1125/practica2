<template>
  <header class="header">
    <NuxtLink to="/" class="header__brand">WorkFlow</NuxtLink>

    <nav class="header__nav" aria-label="Разделы">
      <NuxtLink to="/" class="header__link" exact-active-class="header__link--active">Обзор</NuxtLink>
      <NuxtLink to="/requests" class="header__link" active-class="header__link--active">Заявки</NuxtLink>
    </nav>

    <button type="button" class="header__bell" aria-label="Уведомления">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 8a5 5 0 0 1 10 0c0 4 1.5 5.5 1.5 5.5h-13S5 12 5 8Z" />
        <path d="M8.3 16.5a1.9 1.9 0 0 0 3.4 0" />
      </svg>
    </button>

    <span class="header__avatar" aria-hidden="true">ББ</span>
    <span class="header__role">Исполнитель</span>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 64px;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
}

.header__brand {
  flex: 1 0 0;
  min-width: 0;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: var(--octagon-spacing-lg);
  font-weight: 500;
  white-space: nowrap;
}

.header__link {
  color: var(--octagon-color-text-primary);
}

.header__link:hover,
.header__link--active {
  color: var(--octagon-color-text-accent);
}

.header__bell {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--octagon-color-text-secondary);
  cursor: pointer;
}

.header__avatar {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--octagon-radius-full);
  background: var(--octagon-color-bg-accent-soft);
  color: var(--octagon-color-text-accent);
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
}

.header__role {
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--octagon-color-text-secondary);
  white-space: nowrap;
}

@media (max-width: 720px) {
  .header {
    padding: 16px;
  }
  .header__role {
    display: none;
  }
}
</style>
