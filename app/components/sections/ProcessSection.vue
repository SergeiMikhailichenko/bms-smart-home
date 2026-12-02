
<template>
  <section id="process" class="bg-bg-main text-text">
    <div class="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-24 lg:py-28">

      <!-- Header -->
      <div class="mb-14 md:mb-20">
        <p class="mb-5 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          ПРОСТО И ПОНЯТНО
        </p>

        <div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 class="max-w-3xl text-4xl leading-tight font-medium tracking-tight sm:text-5xl lg:text-6xl">
            От идеи до
            <em class="font-serif font-normal text-accent">
              умного дома.
            </em>
          </h2>

          <p class="max-w-sm text-sm leading-relaxed text-[#a5a69e] md:text-base">
            Четыре шага к пространству, которое заботится о вас.
          </p>
        </div>
      </div>

      <!-- Process steps -->
      <div class="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-6">

        <article
          v-for="(step, index) in steps"
          :key="step.number"
          class="group relative"
        >

          <!-- Number and line -->
          <div class="mb-7 flex items-center gap-4">
            <span class="text-4xl font-light tracking-tight text-accent">
              {{ step.number }}
            </span>

            <div class="h-px flex-1 bg-border transition-colors duration-500 group-hover:bg-accent"></div>
          </div>

          <!-- Step label -->
          <p class="mb-4 text-[10px] font-semibold tracking-[0.18em] text-text-muted uppercase sm:text-xs">
            {{ step.label }}
          </p>

          <!-- Title -->
          <h3 class="mb-4 text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-accent">
            {{ step.title }}
          </h3>

          <!-- Description -->
          <p class="mb-7 min-h-[72px] text-sm leading-relaxed text-text-muted">
            {{ step.description }}
          </p>

          <!-- Image -->
          <div
            v-if="step.image"
            class="relative aspect-[4/5] overflow-hidden rounded-xl bg-bg-main"
          >
            <img
              :src="step.image"
              :alt="step.imageAlt"
              class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />

            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-70"></div>
            
            <!-- <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 transition-colors duration-500 rounded-2xl"></div> -->
            
            <span class="absolute bottom-5 left-2 rounded-lg border border-border bg-bg-main px-4 py-2 text-xs font-medium text-text shadow-lg backdrop-blur-md md:bottom-5 md:left-5">
              {{ step.imageCaption }}
            </span>
          </div>

          <!-- Placeholder for steps without image -->
          <div
            v-else
            class="flex aspect-[4/5] flex-col justify-between rounded-xl border border-border bg-bg-main p-6 transition-colors duration-500 group-hover:border-border"
          >
            <span class="text-5xl font-light text-text-muted">
              {{ step.number }}
            </span>

            <div>
              <span class="mb-3 block text-xs tracking-widest text-accent">
                {{ step.label }}
              </span>

              <p class="text-lg font-medium">
                {{ step.shortDescription }}
              </p>
            </div>
          </div>

        </article>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    number: '01',
    label: 'ШАГ ПЕРВЫЙ',
    title: 'Знакомство',
    description:
      'Обсуждаем ваш образ жизни, пожелания и особенности пространства.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Дизайн-проект современного умного дома',
    imageCaption: 'Дизайн-проект умного дома',
    shortDescription: 'Знакомимся с вашим пространством.',
  },
  {
    number: '02',
    label: 'ШАГ ВТОРОЙ',
    title: 'Проектирование',
    description:
      'Подбираем устройства и создаём понятный план с точной сметой.',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Инженерное проектирование',
    imageCaption: 'Инженерная проработка',
    shortDescription: 'Продумываем каждую деталь.',
  },
  {
    number: '03',
    label: 'ШАГ ТРЕТИЙ',
    title: 'Монтаж и настройка',
    description:
      'Устанавливаем систему и объединяем всё в удобные сценарии.',
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Монтаж инженерных систем',
    imageCaption: 'Реализация проекта',
    shortDescription: 'Превращаем проект в реальность.',
  },
  {
    number: '04',
    label: 'ШАГ ЧЕТВЁРТЫЙ',
    title: 'Запуск и поддержка',
    description:
      'Показываем, как всё работает, и остаёмся на связи.',
    image:
      'https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Управление умным домом',
    imageCaption: 'Ваш дом готов',
    shortDescription: 'Наслаждайтесь комфортом.',
  },
]
</script>
