
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Certificate {
  title: string
  organization: string
  year: string
  image: string
}

const certificates: Certificate[] = [
  {
    title: 'Сертификат специалиста',
    organization: 'Профессиональная квалификация',
    year: '2024',
    image: '/images/certificates/certificate-1.jpg',
  },
  {
    title: 'Сертификат о прохождении обучения',
    organization: 'Повышение квалификации',
    year: '2023',
    image: '/images/certificates/certificate-2.jpg',
  },
  {
    title: 'Сертификат партнёра',
    organization: 'Оборудование и технологии',
    year: '2023',
    image: '/images/certificates/certificate-3.jpg',
  },
  {
    title: 'Сертификат соответствия',
    organization: 'Профессиональная подготовка',
    year: '2022',
    image: '/images/certificates/certificate-4.jpg',
  },
  {
    title: 'Сертификат соответствия',
    organization: 'Профессиональная подготовка',
    year: '2022',
    image: '/images/certificates/certificate-4.jpg',
  },
  {
    title: 'Сертификат соответствия',
    organization: 'Профессиональная подготовка',
    year: '2022',
    image: '/images/certificates/certificate-4.jpg',
  },
  {
    title: 'Сертификат соответствия',
    organization: 'Профессиональная подготовка',
    year: '2022',
    image: '/images/certificates/certificate-4.jpg',
  },
  {
    title: 'Сертификат соответствия',
    organization: 'Профессиональная подготовка',
    year: '2022',
    image: '/images/certificates/certificate-4.jpg',
  },
  {
    title: 'Сертификат соответствия',
    organization: 'Профессиональная подготовка',
    year: '2022',
    image: '/images/certificates/certificate-4.jpg',
  },
  {
    title: 'Сертификат соответствия',
    organization: 'Профессиональная подготовка',
    year: '2022',
    image: '/images/certificates/certificate-4.jpg',
  },
  {
    title: 'Сертификат соответствия',
    organization: 'Профессиональная подготовка',
    year: '2022',
    image: '/images/certificates/certificate-4.jpg',
  },
]

const carousel = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const canPrev = ref(false)
const canNext = ref(true)

const selectedCertificate = ref<Certificate | null>(null)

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
    behavior: 'smooth',
  })
}

// Lightbox
function openCertificate(certificate: Certificate) {
  selectedCertificate.value = certificate
  document.body.style.overflow = 'hidden'
}

function closeCertificate() {
  selectedCertificate.value = null
  document.body.style.overflow = ''
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && selectedCertificate.value) {
    closeCertificate()
  }
}

onMounted(() => {
  updateCarouselState()
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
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
          <div class="hidden shrink-0 gap-2 sm:flex">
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

            <span class="shrink-0 pt-1 text-sm text-accent">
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
                {{ selectedCertificate.organization }} ·
                {{ selectedCertificate.year }}
              </p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
