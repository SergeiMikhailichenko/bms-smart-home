<script setup lang="ts">
const solutions = [
  { title: 'Умный дом', category: 'Домашняя автоматизация', image: '/images/solutions/smarthome.jpeg', description: 'Объединяем инженерные системы в единую среду с удобными сценариями для повседневной жизни.', features: ['Управление освещением и шторами', 'Климат и вентиляция', 'Управление с панели и смартфона'] },
  { title: 'Инфраструктура', category: 'Сети и безопасность', image: '/images/solutions/infrastructure.jpeg', description: 'Проектируем надёжные сети и системы безопасности для дома и объектов недвижимости.', features: ['Локальная сеть и Wi-Fi', 'Видеонаблюдение и контроль доступа', 'Защита от протечек'] },
  { title: 'Звук и видео', category: 'Мультимедиа', image: '/images/solutions/multimedia.jpg', description: 'Создаём мультимедийные пространства с удобным управлением звуком и изображением.', features: ['Домашний кинотеатр', 'Мультирум и Hi-Fi', 'Световые и мультимедийные сценарии'] },
  { title: 'Мониторинг и контроль', category: 'Диспетчеризация', image: '/images/solutions/security.jpeg', description: 'Собираем данные инженерных систем в одном интерфейсе для контроля состояния оборудования.', features: ['Контроль электроснабжения', 'Мониторинг отопления и вентиляции', 'Учёт энергоресурсов'] },
]
const activeIndex = ref<number | null>(null)
</script>

<template>
  <section id="solutions" class="bg-bg-main py-16 text-text sm:py-24">
    <div class="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
      <p class="mb-4 text-xs font-semibold tracking-[0.18em] text-accent uppercase">Наши решения</p>
      <h2 class="mb-10 text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">Ваш дом. Ваши <em class="font-serif font-normal text-accent">правила.</em></h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="(item, index) in solutions" :key="item.title">
          <button type="button" class="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border text-left" :class="activeIndex === index ? 'border-accent' : 'border-border'" :aria-expanded="activeIndex === index" :aria-controls="'solution-mobile-' + index + ' solution-desktop-' + index" @click="activeIndex = activeIndex === index ? null : index">
            <img :src="item.image" alt="" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" aria-hidden="true"></span>
            <span class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
              <span><span class="mb-1 block text-xs text-[#e2c58d]">0{{ index + 1 }}</span><span class="block text-lg font-medium text-white">{{ item.title }}</span></span>
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/60 text-white" aria-hidden="true">{{ activeIndex === index ? '−' : '+' }}</span>
            </span>
          </button>
          <div :id="'solution-mobile-' + index" v-show="activeIndex === index" class="mt-3 sm:hidden">
            <SectionsSolutionDetails :item="item" />
          </div>
        </div>
      </div>
      <template v-for="(item, index) in solutions" :key="item.title">
        <div :id="'solution-desktop-' + index" v-show="activeIndex === index" class="mt-6 hidden sm:block">
          <SectionsSolutionDetails :item="item" />
        </div>
      </template>
    </div>
  </section>
</template>
