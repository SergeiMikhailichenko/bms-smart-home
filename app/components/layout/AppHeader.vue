<script setup lang="ts">
const isMenuOpen = ref(false)
const navigation = [
  { label: 'Главная', href: '#home' },
  { label: 'Решения', href: '#solutions' },
  { label: 'О компании', href: '#about' },
  { label: 'Этапы', href: '#process' },
  { label: 'Сертификаты', href: '#certificates' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Контакты', href: '#contacts' },
]
const menuButton = ref<HTMLButtonElement | null>(null)
function closeMenu() { isMenuOpen.value = false }
function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}
onMounted(() => window.addEventListener('keydown', handleEscape))
onUnmounted(() => window.removeEventListener('keydown', handleEscape))
</script>

<template>
  <header class="site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-bg-main/95 text-text backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-5 px-5 lg:h-20 lg:px-8">
      <a href="#home" class="shrink-0 text-2xl font-bold" aria-label="BMS, главная" @click="closeMenu">BMS<span class="text-accent">.</span></a>
      <nav aria-label="Основная навигация" class="hidden items-center gap-5 lg:flex xl:gap-8">
        <a v-for="item in navigation" :key="item.href" :href="item.href" class="py-3 text-sm text-text-muted transition-colors hover:text-accent">{{ item.label }}</a>
      </nav>
      <a href="#contacts" class="hidden rounded-md bg-accent px-5 py-3 text-sm font-semibold text-bg-deep transition-colors hover:bg-[#c5aa7d] lg:inline-flex">Обсудить проект</a>
      <button ref="menuButton" type="button" class="flex h-11 w-11 items-center justify-center rounded-md border border-border lg:hidden" :aria-expanded="isMenuOpen" aria-controls="mobile-navigation" :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'" @click="isMenuOpen = !isMenuOpen">
        <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path v-if="isMenuOpen" d="M6 6l12 12M18 6 6 18" />
          <path v-else d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
    </div>
    <nav v-show="isMenuOpen" id="mobile-navigation" aria-label="Мобильная навигация" class="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-bg-deep px-5 py-3 lg:hidden">
      <a v-for="item in navigation" :key="item.href" :href="item.href" class="block border-b border-border py-3 text-base text-text" @click="closeMenu">{{ item.label }}</a>
    </nav>
  </header>
</template>
