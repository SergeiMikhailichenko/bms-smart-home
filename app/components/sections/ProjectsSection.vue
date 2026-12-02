
<script setup lang="ts">
import { ref } from 'vue'

interface Project {
  number: string
  title: string
  category: string
  location: string
  description: string
  systems: string[]
  image: string
  gallery: string[]
  size: 'large' | 'small'
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Частная резиденция',
    category: 'УМНЫЙ ДОМ',
    location: 'Московская область',
    description:
      'Комплексная автоматизация загородного дома. Объединили освещение, климат, безопасность и мультимедиа в единую систему управления.',
    systems: [
      'Управление освещением',
      'Климат-контроль',
      'Мультирум',
      'Безопасность',
      'Управление шторами',
    ],
    image: '/images/projects/residence-1.jpeg',
    gallery: [
      '/images/projects/residence-1.jpeg',
      '/images/projects/residence-2.jpg',
      '/images/projects/residence-3.jpg',
      '/images/projects/residence-3.jpg',
      '/images/projects/residence-3.jpg',
      '/images/projects/residence-3.jpg',
    ],
    size: 'large',
  },
  {
    number: '02',
    title: 'Современная квартира',
    category: 'АВТОМАТИЗАЦИЯ',
    location: 'Москва',
    description:
      'Продуманное управление световыми сценариями и климатом в современном жилом пространстве.',
    systems: ['Световые сценарии', 'Климат', 'Управление шторами'],
    image: '/images/projects/residence-2.jpg',
    gallery: ['/images/projects/apartment.jpg'],
    size: 'small',
  },
  {
    number: '03',
    title: 'Загородный дом',
    category: 'ИНЖЕНЕРНЫЕ СИСТЕМЫ',
    location: 'Московская область',
    description:
      'Интеграция инженерных систем и создание единого интерфейса управления домом.',
    systems: ['Освещение', 'Отопление', 'Вентиляция', 'Безопасность'],
    image: '/images/projects/residence-3.jpeg',
    gallery: ['/images/projects/country-house.jpg'],
    size: 'small',
  },
]

const selectedProject = ref<Project | null>(null)

function openProject(project: Project) {
  selectedProject.value = project
  document.body.style.overflow = 'hidden'
}

function closeProject() {
  selectedProject.value = null
  document.body.style.overflow = ''
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && selectedProject.value) {
    closeProject()
  }
}

if (import.meta.client) {
  window.addEventListener('keydown', handleKeydown)
}

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <section
    id="projects"
    class="overflow-hidden bg-bg-deep py-20 sm:py-24 lg:py-32"
  >
    <div class="mx-auto max-w-7xl px-5 sm:px-6">

      <!-- Header -->
      <div class="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
        <div class="max-w-3xl">
          <p class="mb-5 text-xs font-medium tracking-[0.25em] text-accent">
            ИСТОРИИ ПРОЕКТОВ
          </p>

          <h2 class="text-3xl leading-tight font-medium tracking-tight text-text sm:text-4xl md:text-5xl">
            Пространства, где<br />
            <span class="font-serif font-normal italic text-accent">
              технологии обретают смысл.
            </span>
          </h2>
        </div>

        <p class="max-w-sm text-sm leading-relaxed text-text-muted">
          Каждый проект — это индивидуальный подход, инженерная точность и
          технологии, созданные вокруг образа жизни человека.
        </p>
      </div>

      <!-- Projects -->
      <div class="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-6 md:gap-y-14">

        <article
          v-for="(project, index) in projects"
          :key="project.number"
          class="group"
          :class="project.size === 'large' ? 'md:col-span-2' : ''"
        >
          <!-- Image -->
          <button
            type="button"
            class="relative block w-full cursor-pointer overflow-hidden rounded-xl bg-[#1b1c19] text-left"
            :class="project.size === 'large' ? 'aspect-[16/8]' : 'aspect-[4/3]'"
            :aria-label="`Посмотреть проект: ${project.title}`"
            @click="openProject(project)"
          >
            <img
              :src="project.image"
              :alt="project.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

            <span class="absolute top-5 left-5 rounded-lg border bg-bg-main border-border px-4 py-2 text-xs tracking-widest font-medium shadow-lg text-text">
            <!-- absolute bottom-5 left-2 rounded-lg border border-border bg-bg-main px-4 py-2 text-xs font-medium text-text shadow-lg backdrop-blur-md md:bottom-5 md:left-5 -->
              Проект / {{ project.number }}
            </span>

            <span class="absolute right-5 bottom-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-[#111210]">
              <svg viewBox="0 0 24 24" fill="none" class="h-5 w-5" stroke="currentColor" stroke-width="1.5">
                <path d="M7 17L17 7M7 7h10v10" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </button>

          <!-- Info -->
          <div class="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <p class="mb-2 text-[10px] tracking-[0.2em] text-accent">
                {{ project.category }}
              </p>

              <h3 class="text-xl font-medium text-text sm:text-2xl">
                {{ project.title }}
              </h3>

              <p class="mt-2 text-sm text-text-muted">
                {{ project.location }}
              </p>
            </div>

            <button
              type="button"
              class="group rounded-md border border-border px-6 py-3 text-sm font-medium text-text transition-colors hover:bg-card"
              @click="openProject(project)"
            >
              Смотреть проект
            </button>
          </div>
        </article>
      </div>

      <!-- Bottom -->
      <div class="mt-16 border-t border-border pt-6">
        <p class="text-xs tracking-wider text-text-muted">
          КАЖДЫЙ ОБЪЕКТ — ОТДЕЛЬНАЯ ИСТОРИЯ
        </p>
      </div>
    </div>

    <!-- Project modal -->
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
          v-if="selectedProject"
          class="fixed inset-0 z-[100] overflow-y-auto bg-bg-deep p-5 backdrop-blur-md sm:p-10"
          role="dialog"
          aria-modal="true"
          @click.self="closeProject"
        >
          <button
            type="button"
            aria-label="Закрыть проект"
            class="fixed top-5 right-5 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-border text-text transition hover:border-accent hover:text-accent sm:top-8 sm:right-8"
            @click="closeProject"
          >
            <svg viewBox="0 0 24 24" fill="none" class="h-6 w-6" stroke="currentColor" stroke-width="1.5">
              <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" />
            </svg>
          </button>

          <div class="mx-auto max-w-5xl py-12">
            <p class="mb-4 text-xs tracking-[0.25em] text-accent">
              {{ selectedProject.category }} · {{ selectedProject.location }}
            </p>

            <h3 class="mb-8 text-3xl font-medium text-text sm:text-5xl">
              {{ selectedProject.title }}
            </h3>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <img
                v-for="(image, index) in selectedProject.gallery"
                :key="image + index"
                :src="image"
                :alt="`${selectedProject.title} — фото ${index + 1}`"
                class="w-full rounded-xl object-cover"
                :class="index === 0 && selectedProject.gallery.length > 1 ? 'sm:col-span-2 aspect-[16/8]' : 'aspect-[4/3]'"
              />
            </div>

            <div class="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                <p class="mb-4 text-xs tracking-[0.2em] text-accent">
                  О ПРОЕКТЕ
                </p>
                <p class="text-sm leading-relaxed text-text-muted">
                  {{ selectedProject.description }}
                </p>
              </div>

              <div>
                <p class="mb-4 text-xs tracking-[0.2em] text-accent">
                  РЕАЛИЗОВАННЫЕ СИСТЕМЫ
                </p>

                <ul class="space-y-3">
                  <li
                    v-for="system in selectedProject.systems"
                    :key="system"
                    class="flex items-center gap-3 border-b border-border pb-3 text-sm text-text"
                  >
                    <span class="h-1 w-1 rounded-full bg-accent" />
                    {{ system }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
