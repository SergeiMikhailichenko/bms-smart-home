
<template>
  <section id="about" class="bg-bg-deep text-text">
    <div class="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:py-28">

      <!-- Header -->
      <div class="mb-12 sm:mb-14 xl:mb-20">
        <p class="mb-5 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          О НАС / НАШ ПОДХОД
        </p>

        <h2 class="max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-4xl md:text-5xl xl:text-6xl">
          Инженерия, которая
          <em class="font-serif font-normal text-accent">
            работает для вас.
          </em>
        </h2>
      </div>

      <!-- Main content -->
      <div class="grid grid-cols-1 gap-12 xl:grid-cols-[0.85fr_1.15fr] xl:gap-24">

        <!-- Mission and philosophy -->
        <div class="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 xl:grid-cols-1 xl:gap-12">

          <!-- Mission -->
          <div>
            <span class="mb-5 block text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              МИССИЯ
            </span>

            <h3 class="mb-5 text-2xl leading-snug font-medium md:text-xl lg:text-2xl xl:text-3xl">
              Технологии должны служить человеку, а не наоборот.
            </h3>

            <p class="max-w-lg text-sm leading-relaxed text-text-muted md:text-base">
              Делать высокотехнологичные инженерные системы доступными
              и невидимыми. Создавать пространства, в которых хочется
              жить и работать, где комфорт становится естественной
              частью повседневной жизни.
            </p>
          </div>

          <!-- Philosophy -->
          <div class="border-t border-border pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-8 xl:border-t xl:border-l-0 xl:pt-10 xl:pl-0">
            <span class="mb-5 block text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              ФИЛОСОФИЯ
            </span>

            <h3 class="mb-5 text-2xl leading-snug font-medium md:text-xl lg:text-2xl xl:text-3xl">
              Инженерное искусство в каждой детали.
            </h3>

            <p class="max-w-lg text-sm leading-relaxed text-text-muted md:text-base">
              Мы относимся к каждому объекту как к произведению
              инженерного искусства. Чистая документация, аккуратный
              монтаж и продуманные сценарии — это наш почерк
              и стандарт работы.
            </p>
          </div>

        </div>

        <!-- Advantages -->
        <div>
          <div class="mb-6 flex items-center justify-between border-b border-border pb-5 sm:mb-8">
            <h3 class="text-xl font-medium sm:text-2xl">
              Наши преимущества
            </h3>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1">
            <div
              v-for="(advantage, index) in advantages"
              :key="index"
              class="group flex items-start gap-3 border-b border-border py-4 transition-colors duration-300 hover:border-accent"
            >
              <div class="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent transition-colors duration-300 group-hover:bg-accent">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  class="h-3 w-3 text-accent transition-colors duration-300 group-hover:text-[#111210]"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </div>

              <p class="min-w-0 flex-1 text-sm leading-relaxed text-text transition-colors group-hover:text-text md:text-base">
                {{ advantage }}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const advantages = [
  'Опыт более 14 лет, профильное образование и постоянное обучение.',
  'Детальные, продуманные и надёжные проекты.',
  'Чёткие технические задания, в том числе для смежных организаций.',
  'Исчерпывающий пакет рабочей и исполнительной документации.',
  'Внимание к качеству, эстетике и каждой детали.',
  'Чётко выстроенные процессы, CRM и собственная база данных.',
  'Лицензированное оборудование от ведущих производителей.',
  'Гарантия и сервисное обслуживание после сдачи.',
]
</script>
