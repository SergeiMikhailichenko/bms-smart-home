
<script setup lang="ts">
const currentYear = new Date().getFullYear()

const navigation = [
  { label: 'Главная', href: '#home' },
  { label: 'Решения', href: '#solutions' },
  { label: 'О нас', href: '#about' },
  { label: 'Этапы работы', href: '#process' },
  { label: 'Сертификаты', href: '#certificates' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Контакты', href: '#contacts' },
]

const socialLinks = [
  { label: 'Telegram', href: '#' },
  { label: 'WhatsApp', href: '#' },
]
</script>

<template>
  <footer class="bg-bg-deep text-text">

    <!-- Main footer -->
    <div class="mx-auto max-w-7xl px-5 pt-16 sm:px-6 sm:pt-20 lg:pt-24">

      <!-- Top -->
      <div
        class="flex flex-col justify-between gap-10 border-b border-border pb-14 md:flex-row md:items-start lg:pb-20"
      >
        <!-- Brand -->
        <div class="max-w-md">
          <a href="#home" 
          class="text-2xl font-bold text-text"
          > 
          BMS<span class="text-accent">.</span>
          </a>

          <p class="mt-7 max-w-sm text-sm leading-relaxed text-text-muted">
            Создаём интеллектуальные пространства, в которых технологии
            работают незаметно, а комфорт становится естественной частью жизни.
          </p>
        </div>

        <!-- Navigation -->
        <div class="grid grid-cols-2 gap-x-12 gap-y-4 sm:grid-cols-3">
          <a
            v-for="item in navigation"
            :key="item.href"
            :href="item.href"
            class="text-sm text-text-muted transition-colors duration-300 hover:text-accent"
          >
            {{ item.label }}
          </a>
        </div>
      </div>

      <!-- Contacts -->
      <div
        class="grid grid-cols-1 gap-10 border-b border-border py-12 sm:grid-cols-2 lg:grid-cols-3 lg:py-14"
      >
        <div>
          <p class="mb-4 text-[10px] tracking-[0.2em] text-text-muted">
            СВЯЗАТЬСЯ С НАМИ
          </p>

          <a
            href="tel:+70000000000"
            class="text-lg transition-colors hover:text-accent"
          >
            +7 (000) 000-00-00
          </a>
        </div>

        <div>
          <p class="mb-4 text-[10px] tracking-[0.2em] text-text-muted">
            ЭЛЕКТРОННАЯ ПОЧТА
          </p>

          <a
            href="mailto:info@example.com"
            class="text-lg transition-colors hover:text-accent"
          >
            info@example.com
          </a>
        </div>

        <div>
          <p class="mb-4 text-[10px] tracking-[0.2em] text-text-muted">
            МЫ В СОЦСЕТЯХ
          </p>

          <div class="flex flex-wrap gap-5">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm text-text-muted transition-colors hover:text-accent"
            >
              {{ social.label }} 
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div
        class="flex flex-col justify-between gap-5 border-t border-border py-6 sm:flex-row sm:items-center"
      >
        <p class="text-xs text-text-muted">
          © {{ currentYear }} BMS. Все права защищены.
        </p>

        <div class="flex flex-wrap gap-x-6 gap-y-3">
          <a
            href="/privacy"
            class="text-xs text-text-muted transition-colors hover:text-accent"
          >
            Политика конфиденциальности
          </a>

          
        </div>
      </div>
    </div>
  </footer>
</template>
