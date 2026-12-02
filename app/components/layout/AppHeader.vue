
<script setup lang="ts">
const { isVisible } = useScrollDirection()

const isMenuOpen = ref(false)

const navigation = [
  { label: 'Главная', href: '#home' },
  { label: 'О компании', href: '#about' },
  { label: 'Услуги', href: '#services' },
  { label: 'Сертификаты', href: '#certificates' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Контакты', href: '#contacts' },
]

// Закрываем мобильное меню
const closeMenu = () => {
  isMenuOpen.value = false
}

// Блокировка прокрутки страницы
watch(isMenuOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

// Закрытие по Escape
const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleEscape)
  document.body.style.overflow = ''
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-bg-main/90 backdrop-blur-md transition-transform duration-300"
    :class="isVisible ? 'translate-y-0' : '-translate-y-full'"
  >
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

      <!-- Logo -->
      <a
        href="#home"
        class="text-2xl font-bold text-text"
        @click="closeMenu"
      >
        BMS<span class="text-accent">.</span>
      </a>

      <!-- Desktop navigation -->
      <nav class="hidden items-center gap-8 md:flex">
        <a
          v-for="item in navigation"
          :key="item.href"
          :href="item.href"
          class="text-sm text-slate-300 transition hover:text-accent"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Contact button -->
      <a
        href="tel:+79999999999"
        $class="hidden rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 md:inline-flex"
        class="hidden rounded-md bg-accent px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-[#c5aa7d] md:inline-flex"
        >
        +7 (999) 999-99-99
      </a>

      <!-- Mobile menu button -->
      <button
        type="button"
        class="flex h-10 w-10 items-center justify-center text-2xl text-text md:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span v-if="!isMenuOpen">☰</span>
        <span v-else>✕</span>
      </button>
    </div>

    <!-- Mobile navigation -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-3"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-3"
    >
      <div
        v-if="isMenuOpen"
        id="mobile-navigation"
        class="border-t border-border bg-bg-deep px-6 py-8 md:hidden"
      >
        <nav class="flex flex-col gap-6">
          <a
            v-for="item in navigation"
            :key="item.href"
            :href="item.href"
            class="text-lg text-text-muted transition hover:text-accent"
            @click="closeMenu"
          >
            {{ item.label }}
          </a>

          <a
            href="tel:+79999999999"
            class="mt-2 rounded-md border border-border px-6 py-3 text-center font-medium text-text transition-colors hover:bg-card"
            @click="closeMenu"
          >
            +7 (999) 999-99-99
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>
