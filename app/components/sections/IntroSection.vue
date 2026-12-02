
<template>
  <section class="bg-bg-deep text-text">
    <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:py-28">

      <!-- Text content -->
      <div>
        <p class="mb-6 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          ТЕХНОЛОГИИ ДЛЯ ЖИЗНИ
        </p>

        <h2 class="mb-6 text-4xl leading-tight font-medium tracking-tight md:text-5xl lg:text-6xl">
          Комфорт начинается
          <br />
          с <em class="font-serif font-normal text-accent">простых вещей.</em>
        </h2>

        <p class="mb-8 max-w-lg text-base leading-relaxed text-text-muted md:text-lg">
          Объединяем свет, климат, мультимедиа и безопасность
          в одну интуитивную систему. Управляйте домом так,
          как удобно именно вам.
        </p>

        <a
          href="#solutions"
          class="rounded-md border border-border px-6 py-3 text-sm font-medium text-text transition-colors hover:bg-card"
          >
          Открыть наши решения
        </a>

        <!-- Statistics -->
        <div class="mt-14 grid grid-cols-3 gap-4 border-t text-text border-border pt-8 md:mt-20">
          <div>
            <p class="text-3xl font-semibold tracking-tight md:text-4xl">
              850<span class="text-accent">+</span>
            </p>
            <p class="mt-2 text-xs leading-relaxed text-text-muted md:text-sm">
              реализованных проектов
            </p>
          </div>

          <div>
            <p class="text-3xl font-semibold tracking-tight md:text-4xl">
              14<span class="text-accent"> лет</span>
            </p>
            <p class="mt-2 text-xs leading-relaxed text-text-muted md:text-sm">
              опыта и экспертизы
            </p>
          </div>

          <div>
            <p class="text-3xl font-semibold tracking-tight md:text-4xl">
              24<span class="text-accent">/7</span>
            </p>
            <p class="mt-2 text-xs leading-relaxed text-text-muted md:text-sm">
              на связи с вами
            </p>
          </div>
        </div>
      </div>

      <!-- Image -->
      <div class="relative">
        <div class="aspect-[4/5] overflow-hidden rounded-2xl bg-[#20211d]">
          <img
            :src="shUshakovoImage"
            alt="Управление умным домом со смартфона"
            class="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            loading="lazy"
          />
        </div>
        
        <div class="absolute bottom-5 left-5 rounded-lg border border-border bg-bg-main px-4 py-2 text-xs font-medium text-text shadow-lg backdrop-blur-md md:bottom-5 md:left-5">
          Весь дом — в одном касании
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const shUshakovoImage = '/images/hero-poster.jpeg'

</script>
