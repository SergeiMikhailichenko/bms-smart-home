
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Certificate {
  title: string
  organization: string
  year?: string
  image: string
}

const certificates: Certificate[] = [
  {
    title: 'Партнёр KNX',
    organization: 'KNX Association',
    year: '2017',
    image: '/images/certificates/certificate-01.webp',
  },
  {
    title: 'Партнёр KNX',
    organization: 'KNX Association',
    year: '2022',
    image: '/images/certificates/certificate-02.webp',
  },
  {
    title: 'Семинар для проектировщиков систем автоматизации',
    organization: 'Beckhoff',
    year: '2017',
    image: '/images/certificates/certificate-03.webp',
  },
  {
    title: 'Основы программирования Crestron (CTI-P101)',
    organization: 'Crestron Technical Institute',
    year: '2019',
    image: '/images/certificates/certificate-04.webp',
  },
  {
    title: 'InFusion Certification Training',
    organization: 'Vantage',
    year: '2011',
    image: '/images/certificates/certificate-05.webp',
  },
  {
    title: 'Инженер-технолог в области аудио- и видеотехнологий',
    organization: 'InfoComm International',
    year: '2014',
    image: '/images/certificates/certificate-06.webp',
  },
  {
    title: 'Специалист по автоматизации и видеонаблюдению',
    organization: 'Университет звука А.Т. Трейд',
    image: '/images/certificates/certificate-07.webp',
  },
  {
    title: 'Конференц-системы и системы оповещения TOA',
    organization: 'АВС Электроникс',
    year: '2016',
    image: '/images/certificates/certificate-08.webp',
  },
  {
    title: 'Специалист по домашнему кинотеатру',
    organization: 'Университет звука А.Т. Трейд',
    year: '2022',
    image: '/images/certificates/certificate-09.webp',
  },
  {
    title: 'Проектирование систем управления зданиями SmartStruxure',
    organization: 'Schneider Electric',
    year: '2016',
    image: '/images/certificates/certificate-10.webp',
  },
  {
    title: 'KNX. Продукты и решения. Базовый курс',
    organization: 'Schneider Electric',
    year: '2015',
    image: '/images/certificates/certificate-11.webp',
  },
  {
    title: 'Курс по системе Buspro',
    organization: 'HDL',
    year: '2020',
    image: '/images/certificates/certificate-12.webp',
  },
  {
    title: 'Влияние кабелей и аксессуаров на Hi-Fi-системы',
    organization: 'Nordost',
    image: '/images/certificates/certificate-13.webp',
  },
  {
    title: 'Vantage Advanced Training',
    organization: 'ANS Group',
    year: '2015',
    image: '/images/certificates/certificate-14.webp',
  },
  {
    title: 'Vantage Advanced Training',
    organization: 'ANS Group',
    year: '2015',
    image: '/images/certificates/certificate-15.webp',
  },
  {
    title: 'Обучение по продукции Berker',
    organization: 'Беркер Рус',
    image: '/images/certificates/certificate-16.webp',
  },
  {
    title: 'Основы AV-технологий',
    organization: 'InfoComm International',
    year: '2014',
    image: '/images/certificates/certificate-17.webp',
  },
  {
    title: 'Программирование мультирум-систем RTI, уровень IV',
    organization: 'Advanced Control University',
    year: '2014',
    image: '/images/certificates/certificate-18.webp',
  },
  {
    title: 'Программирование мультирум-систем RTI, уровень IV',
    organization: 'Advanced Control University',
    year: '2014',
    image: '/images/certificates/certificate-19.webp',
  },
  {
    title: 'Технический семинар My Home',
    organization: 'Legrand',
    year: '2016',
    image: '/images/certificates/certificate-20.webp',
  },
  {
    title: 'Pre-Programming Part 1 (PMG1-PRE)',
    organization: 'Crestron Technical Institute',
    year: '2019',
    image: '/images/certificates/certificate-21.webp',
  },
  {
    title: 'Crestron Technician Fundamentals (CTI-CTF)',
    organization: 'Crestron Technical Institute',
    year: '2019',
    image: '/images/certificates/certificate-22.webp',
  },
  {
    title: 'DM Certified Designer — 4K (DMC-D-4K)',
    organization: 'Crestron Technical Institute',
    year: '2020',
    image: '/images/certificates/certificate-23.webp',
  },
  {
    title: 'Основы программирования Crestron (CTI-P101)',
    organization: 'Crestron Technical Institute',
    year: '2019',
    image: '/images/certificates/certificate-24.webp',
  },
]

const carousel = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const canPrev = ref(false)
const canNext = ref(true)

const selectedCertificate = ref<Certificate | null>(null)
useDialogAccessibility(computed(() => !!selectedCertificate.value), '#certificate-dialog')

function updateCarouselState() {
  const element = carousel.value
  if (!element) return

  const cards = Array.from(
    element.querySelectorAll<HTMLElement>('[data-certificate]')
  )

  if (!cards.length) return

  const containerLeft = element.getBoundingClientRect().left
  let closestIndex = 0
  let closestDistance = Infinity

  cards.forEach((card, index) => {
    const distance = Math.abs(
      card.getBoundingClientRect().left - containerLeft
    )

    if (distance < closestDistance) {
      closestDistance = distance
      closestIndex = index
    }
  })

  activeIndex.value = closestIndex
  canPrev.value = element.scrollLeft > 2
  canNext.value =
    element.scrollLeft + element.clientWidth < element.scrollWidth - 2
}

function scrollCarousel(direction: number) {
  const element = carousel.value
  if (!element) return

  const cards = element.querySelectorAll<HTMLElement>('[data-certificate]')
  const targetIndex = Math.max(
    0,
    Math.min(certificates.length - 1, activeIndex.value + direction)
  )

  const target = cards[targetIndex]
  if (!target) return

  const left =
    target.getBoundingClientRect().left -
    element.getBoundingClientRect().left +
    element.scrollLeft

  element.scrollTo({
    left,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

// Lightbox
function openCertificate(certificate: Certificate) {
  selectedCertificate.value = certificate
}

function closeCertificate() {
  selectedCertificate.value = null
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && selectedCertificate.value) {
    closeCertificate()
  }
}

onMounted(() => {
  updateCarouselState()
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', updateCarouselState)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', updateCarouselState)
})
</script>

<template>
  <section
    id="certificates"
    class="overflow-hidden bg-bg-deep py-20 sm:py-24 lg:py-32"
  >
    <div class="mx-auto max-w-7xl px-5 sm:px-6">

      <!-- Header -->
      <div
        class="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end"
      >
        <div class="max-w-2xl">
          <p class="mb-5 text-xs font-medium tracking-[0.25em] text-accent">
            ПОДТВЕРЖДЁННАЯ КВАЛИФИКАЦИЯ
          </p>

          <h2
            class="text-3xl leading-tight font-medium tracking-tight text-text sm:text-4xl md:text-5xl"
          >
            Знания и опыт,<br />
            <span class="font-serif font-normal italic text-accent">
              подтверждённые делом.
            </span>
          </h2>
        </div>

        <div class="flex items-center justify-between gap-6 md:justify-end">
          <p class="max-w-xs text-sm leading-relaxed text-text-muted">
            Профессиональная подготовка, сертификация и работа с современными
            технологиями.
          </p>

          <!-- Navigation -->
          <div class="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Предыдущий сертификат"
              :disabled="!canPrev"
              class="flex h-12 w-12 items-center justify-center rounded-full border border-border text-text transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30"
              @click="scrollCarousel(-1)"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                class="h-5 w-5"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path
                  d="M15 18l-6-6 6-6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Следующий сертификат"
              :disabled="!canNext"
              class="flex h-12 w-12 items-center justify-center rounded-full border border-border text-text transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30"
              @click="scrollCarousel(1)"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                class="h-5 w-5"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path
                  d="M9 18l6-6-6-6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Carousel -->
      <div
        ref="carousel"
        class="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 sm:gap-6"
        @scroll.passive="updateCarouselState"
      >
        <article
          v-for="(certificate, index) in certificates"
          :key="index"
          data-certificate
          class="w-[85%] shrink-0 snap-start sm:w-[55%] lg:w-[calc((100%-3rem)/3)]"
        >
          <!-- Certificate image -->
          <button
            type="button"
            class="group relative mb-6 flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-border bg-bg-main p-5 text-left sm:p-7"
            :aria-label="`Увеличить изображение: ${certificate.title}`"
            @click="openCertificate(certificate)"
          >
            <img
              :src="certificate.image"
              :alt="certificate.title"
              loading="lazy"
              class="h-full w-full object-contain transition duration-700 group-hover:scale-[1.04]"
            />

            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition group-hover:opacity-100"
            />

            <!-- Zoom icon -->
            <span
              class="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-black/40 text-text opacity-0 backdrop-blur-sm transition group-hover:opacity-100"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                class="h-5 w-5"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path
                  d="M11 5H5v6M13 19h6v-6M5 5l6 6M19 19l-6-6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>

            <span
              class="absolute top-4 left-4 text-xs tracking-widest text-text-muted"
            >
              {{ String(index + 1).padStart(2, '0') }}
            </span>
          </button>

          <!-- Description -->
          <div class="flex items-start justify-between gap-4">
            <div>
              <h3 class="mb-2 text-base font-medium text-text sm:text-lg">
                {{ certificate.title }}
              </h3>

              <p class="text-sm text-text-muted">
                {{ certificate.organization }}
              </p>
            </div>

            <span v-if="certificate.year" class="shrink-0 pt-1 text-sm text-accent">
              {{ certificate.year }}
            </span>
          </div>
        </article>
      </div>

      <!-- Progress -->
      <div
        class="mt-8 flex items-center justify-between border-t border-border pt-5"
      >
        <div class="flex items-center gap-3">
          <span class="text-sm tabular-nums text-text">
            {{ String(activeIndex + 1).padStart(2, '0') }}
          </span>

          <div class="h-px w-16 bg-border sm:w-24">
            <div
              class="h-px bg-accent transition-all duration-300"
              :style="{
                width: `${((activeIndex + 1) / certificates.length) * 100}%`,
              }"
            />
          </div>

          <span class="text-sm tabular-nums text-text-muted">
            {{ String(certificates.length).padStart(2, '0') }}
          </span>
        </div>

        <p class="text-xs tracking-wider text-text-muted">
          СЕРТИФИКАТЫ И ДОПУСКИ
        </p>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="selectedCertificate"
          class="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5 backdrop-blur-md sm:p-10"
          id="certificate-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр сертификата"
          @click.self="closeCertificate"
        >
          <!-- Close button -->
          <button
            type="button"
            aria-label="Закрыть просмотр"
            class="absolute top-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border text-text transition hover:border-accent hover:text-accent sm:top-8 sm:right-8"
            @click="closeCertificate"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              class="h-6 w-6"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>

          <!-- Image -->
          <div class="flex max-h-full max-w-full flex-col items-center">
            <img
              :src="selectedCertificate.image"
              :alt="selectedCertificate.title"
              class="max-h-[80vh] max-w-full rounded-lg object-contain shadow-2xl"
            />

            <div class="mt-5 text-center">
              <p class="text-sm font-medium text-text">
                {{ selectedCertificate.title }}
              </p>
              <p class="mt-1 text-xs text-text-muted">
                {{ selectedCertificate.organization }}
                <span v-if="selectedCertificate.year"> · {{ selectedCertificate.year }}</span>
              </p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
