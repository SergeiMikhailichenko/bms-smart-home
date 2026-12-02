
<template>
  <section id="solutions" class="bg-bg-main text-text">
    <div class="mx-auto max-w-7xl px-6 py-20 md:py-28">

      <!-- Header -->
      <div class="mb-12 md:mb-16">
        <p class="mb-5 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          ОДНА СИСТЕМА — БЕСКОНЕЧНО ВОЗМОЖНОСТЕЙ
        </p>

        <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 class="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
            Ваш дом. Ваши
            <em class="font-serif font-normal text-accent">правила.</em>
          </h2>
        </div>
      </div>

      <!-- Accordion -->
      <div
        class="flex min-h-[560px] flex-col gap-3 md:h-[600px] md:flex-row md:gap-2"
      >
        <article
          v-for="(item, index) in solutions"
          :key="item.number"
          class="group relative min-h-[110px] cursor-pointer overflow-hidden rounded-xl transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:min-h-0"
          :class="
            activeIndex === index
              ? 'md:flex-[5]'
              : activeIndex === null
                ? 'md:flex-1'
                : 'md:flex-[0.65]'
          "
          @mouseenter="activeIndex = index"
          @focusin="activeIndex = index"
          @click="activeIndex = activeIndex === index ? null : index"
          tabindex="0"
          role="button"
          :aria-expanded="activeIndex === index"
        >

          <!-- Background image -->
          <img
            :src="item.image"
            :alt="item.title"
            class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            :class="activeIndex === index ? 'scale-105' : 'scale-100'"
            loading="lazy"
          />

          <!-- Overlay -->
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 transition-colors duration-500"
            :class="activeIndex === index ? 'bg-black/20' : ''"
          ></div>

          <!-- Inactive content -->
          <div
            class="absolute inset-x-0 bottom-0 p-5 transition-opacity duration-300 md:p-6"
            :class="activeIndex === index ? 'opacity-0 md:opacity-0' : 'opacity-100'"
          >
            <span class="mb-3 block text-xs tracking-widest text-accent">
              {{ item.number }}
            </span>

            <h3 class="text-xl font-medium md:whitespace-nowrap">
              {{ item.title }}
            </h3>

            <p class="mt-2 max-w-xs text-sm text-text-muted md:hidden lg:block">
              {{ item.short }}
            </p>
          </div>

          <!-- Expanded content -->
          <div
            class="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-500 md:p-10 bg-bg-deep/80"
            :class="activeIndex === index ? 'opacity-100' : 'pointer-events-none opacity-0'"
          >
            <div class="max-w-xl">

              <span class="mb-5 block text-xs font-semibold tracking-[0.2em] text-accent">
                {{ item.number }} / {{ item.category }}
              </span>

              <h3
                class="mb-5 text-3xl font-medium tracking-tight transition-all duration-700 delay-100 md:text-5xl"
                :class="activeIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'"
              >
                {{ item.title }}
              </h3>

              <p
                class="mb-6 max-w-lg text-sm leading-relaxed text-text-muted transition-all duration-700 delay-200 md:text-base"
                :class="activeIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'"
              >
                {{ item.description }}
              </p>

              <ul class="mb-8 space-y-3">
                <li
                  v-for="(feature, featureIndex) in item.features"
                  :key="feature"
                  class="flex items-center gap-3 text-sm text-text transition-all duration-500"
                  :style="{ transitionDelay: `${300 + featureIndex * 150}ms` }"
                  :class="activeIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
                >
                  <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
                  {{ feature }}
                </li>
              </ul>

              <a
                href="#contact"
                $class="inline-flex items-center gap-3 border-b border-[#d6f36a]/60 pb-2 text-sm text-[#d6f36a] transition hover:border-[#d6f36a]"
                class="inline-flex rounded-md bg-accent px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-[#c5aa7d]"

                @click.stop
              >
                Обсудить решение
              </a>

            </div>
          </div>
        </article>
      </div>

      <p class="mt-5 text-xs tracking-wide text-text-muted">
        Наведите на изображение, чтобы узнать больше
      </p>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Solution {
  number: string
  category: string
  title: string
  short: string
  description: string
  image: string
  features: string[]
}

const activeIndex = ref<number | null>(null)

const solutions: Solution[] = [
  {
    number: '01',
    category: 'Система домашней автоматизации',
    title: 'Умный дом',
    short: 'Дом, который понимает вас',
    description:
      'Объединяем инженерные системы в единую интеллектуальную среду. Дом самостоятельно адаптируется к вашему образу жизни.',
    image: '/images/solutions/smarthome.jpeg',
    features: [
      'Визуализация и система управления',
      'Автоматизация освещения',
      'Автоматизация приводов штор',
      'Автоматизация отопления и теплых полов',
      'Автоматизация вентиляции и кондиционирования',
      'Автоматизация системы увлажнения',
      'Автоматизация гидротехнических систем (бассейн, джакузи, сауна, хамам)',
      'Автоматизация мультимедиа систем',

    ],
  },
  {
    number: '02',
    category: 'Слаботочные системы и системы безопасности',
    title: 'Инфраструктура',
    short: 'Свет под ваше настроение',
    description:
      'Создаём атмосферу для каждого момента. Освещение меняется в зависимости от времени суток, событий и ваших предпочтений.',
    image: '/images/solutions/infrastructure.jpeg',
    features: [
        'Охранно-пожарная сигнализация',
        'Видеонаблюдение',
        'Локальная компьютерная и Wi-Fi сеть',
        'Домофония и система контроля доступа',
        'Система защиты от затопления',
        'Периметральная охрана',
        'Комплексные системы безопасности и АРМ (автоматическое рабочее место для охраны)',
    ],
  },
  {
    number: '03',
    category: 'Мультимедиа системы',
    title: 'Звук и видео',
    short: 'Спокойствие в любой ситуации',
    description:
      'Интеллектуальная система безопасности контролирует происходящее и своевременно уведомляет о любых нестандартных ситуациях.',
    image: '/images/solutions/multimedia.jpg',
    features: [
        'Видеонаблюдение и удалённый контроль',
        'Датчики движения и открытия',
        'Оповещения о важных событиях',
        'Система мультирум',
        'Домашний кинотеатр',
        'Светодиодные LED панели',
        'Hi-Fi и Hi-End аудиосистемы',
        'Профессиональные системы караоке',
        'Профессиональная озвучка',
        'Светотехнические системы',
    ],
  },
  {
    number: '04',
    category: 'Системы диспетчиризации',
    title: 'Мониторинг и контроль',
    short: 'Идеальная атмосфера дома',
    description:
      'Поддерживаем комфортную температуру и качество воздуха, учитывая ваши привычки и условия окружающей среды.',
    image: '/images/solutions/security.jpeg',
    features: [
        'Диспетчеризация котельного оборудования',
        'Диспетчеризация систем общеобменной вентиляции и кондиционирования',
        'Диспетчеризация системы электроснабжения',
        'Диспетчеризация гидротехнического оборудования (Бассейн, джакузи, сауна, хамам)',
        'Система сбора расхода энергоресурсов',
    ],
  },
]
</script>
