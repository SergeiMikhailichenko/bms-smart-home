<script setup lang="ts">
const navigation = [
  { label: 'Решения', href: '#solutions' },
  { label: 'О компании', href: '#about' },
  { label: 'Этапы работы', href: '#process' },
  { label: 'Сертификаты', href: '#certificates' },
  { label: 'Контакты', href: '#contacts' },
]
const isMenuOpen = ref(false)
const activeHref = ref('')
const menuButton = ref<HTMLButtonElement | null>(null)

function closeMenu() {
  isMenuOpen.value = false
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}

function updateHeader() {
  const current = navigation.find(({ href }) => {
    const rect = document.querySelector(href)?.getBoundingClientRect()
    return rect && rect.top <= 100 && rect.bottom > 100
  })
  activeHref.value = current?.href ?? ''
}

onMounted(() => {
  updateHeader()
  window.addEventListener('keydown', handleEscape)
  window.addEventListener('scroll', updateHeader, { passive: true })
  window.addEventListener('resize', updateHeader)
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleEscape)
  window.removeEventListener('scroll', updateHeader)
  window.removeEventListener('resize', updateHeader)
})
</script>

<template>
  <header class="site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-bg-main text-text">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-5 px-5 lg:h-20 lg:px-8">
      <a href="#home" class="text-2xl font-bold" aria-label="BMS, главная" @click="closeMenu">
        BMS<span class="text-accent">.</span>
      </a>
      <nav aria-label="Основная навигация" class="hidden items-center gap-8 lg:flex xl:gap-10">
        <a
          v-for="item in navigation"
          :key="item.href"
          :href="item.href"
          :aria-current="activeHref === item.href ? 'location' : undefined"
          class="border-b border-transparent py-2 text-sm transition-colors hover:text-accent aria-[current=location]:border-accent aria-[current=location]:text-accent"
        >{{ item.label }}</a>
      </nav>
      <a
        :href="contactPhoneHref"
        class="hidden items-center gap-3 rounded-md border border-accent px-5 py-3 text-sm font-medium text-text transition-colors hover:bg-accent hover:text-bg-deep lg:inline-flex"
      >
        {{ contactPhone }}
      </a>
      <div class="flex gap-2 lg:hidden">
        <a
          :href="contactPhoneHref"
          class="grid size-11 place-items-center text-accent"
          aria-label="Позвонить в BMS"
          @click="closeMenu"
        >
          <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-17.7-17.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.26-1.26a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.9Z" />
          </svg>
        </a>
        <button
          ref="menuButton"
          type="button"
          class="grid size-11 place-items-center"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-navigation"
          :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
          @click="isMenuOpen = !isMenuOpen"
        >
          <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path v-if="isMenuOpen" d="M6 6l12 12M18 6 6 18" />
            <path v-else d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>
    </div>
    <nav
      v-show="isMenuOpen"
      id="mobile-navigation"
      aria-label="Мобильная навигация"
      class="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-bg-deep px-5 py-3 lg:hidden"
    >
      <a
        v-for="item in navigation"
        :key="item.href"
        :href="item.href"
        :aria-current="activeHref === item.href ? 'location' : undefined"
        class="block border-b border-border py-3 aria-[current=location]:text-accent"
        @click="closeMenu"
      >{{ item.label }}</a>
    </nav>
  </header>
</template>
