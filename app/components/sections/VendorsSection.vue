
<script setup lang="ts">
interface Vendor {
  name: string
  className?: string
}

const vendors: Vendor[] = [
  { name: 'AAT TRADE' },
  { name: 'Auvix' },
  { name: 'DGIS' },
  { name: 'DARSILY' },
  { name: 'HD' },
  { name: 'iON' },
  { name: 'WS' },
  { name: 'iRidi' },
  { name: 'FOCUS' },
  { name: 'Studio Distribution' },
  { name: 'EN' },
  { name: 'JANUS' },
  { name: 'Company1' },
  { name: 'Company2' },
]
</script>

<template>
  <section
    id="vendors"
    class="bg-bg-main py-20 sm:py-24 lg:py-32"
  >
    <div class="mx-auto max-w-7xl px-5 sm:px-6">

      <!-- Header -->
      <div
        class="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end"
      >
        <div class="max-w-2xl">
          <p class="mb-5 text-xs font-medium tracking-[0.25em] text-accent">
            НАШИ ПАРТНЁРЫ
          </p>

          <h2
            class="text-3xl leading-tight font-medium tracking-tight text-text sm:text-4xl md:text-5xl"
          >
            Технологии от тех,<br />
            <span class="font-serif font-normal italic text-accent">
              кому доверяют.
            </span>
          </h2>
        </div>

        <p class="max-w-sm text-sm leading-relaxed text-text-muted">
          Мы работаем с проверенными производителями и поставщиками
          профессионального оборудования, выбирая решения под задачи каждого
          проекта.
        </p>
      </div>

      <!-- Vendors grid -->
      <div class="grid grid-cols-2 border-t border-l border-border sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        <div
          v-for="(vendor, index) in vendors"
          :key="vendor.name"
          class="group relative flex min-h-32 items-center justify-center overflow-hidden border-r border-b border-border px-4 py-8 transition-colors duration-500 hover:bg-bg-deep sm:min-h-36 sm:px-6"
        >

          <!-- Vendor name -->
          <span
            class="text-center text-xl font-semibold tracking-tight text-text-muted transition-all duration-500 group-hover:scale-105 group-hover:text-text sm:text-2xl"
            :class="{
              // 'text-lg sm:text-xl': vendor.name === 'Studio Distribution',
              'text-lg sm:text-xl': vendor.name.length > 8,
              'tracking-[0.12em]': ['AAT TRADE', 'DARSILY', 'FOCUS'].includes(vendor.name),
              'font-black': ['HD', 'WS', 'EN'].includes(vendor.name),
            }"
          >
            {{ vendor.name }}
          </span>

          <!-- Accent -->
          <span
            class="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
          />
        </div>
      </div>

      <!-- Bottom note -->
      <div
        class="mt-8 flex flex-col justify-between gap-3 border-t border-border pt-5 sm:flex-row sm:items-center"
      >
        <p class="text-xs tracking-wider text-text-muted">
          ПРОВЕРЕННЫЕ ТЕХНОЛОГИИ · ПРОФЕССИОНАЛЬНЫЕ РЕШЕНИЯ
        </p>

      </div>
    </div>
  </section>
</template>
