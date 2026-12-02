
<script setup lang="ts">
const heroVideo = '/videos/hero.mp4'
const heroImage = '/images/hero-poster.jpeg'
</script>

<template>
  <section
    id="home"
    class="relative flex min-h-[100svh] items-center overflow-hidden bg-bg-main"
  >
    <!-- Background video -->
    <video
      class="absolute inset-0 h-full w-full object-cover"
      autoplay
      muted
      loop
      playsinline
      preload="metadata"
      :poster="heroImage"
      aria-hidden="true"
    >
      <source :src="heroVideo" type="video/mp4" />
    </video>

    <!-- Dark overlay -->
    <div
      class="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/40"
    />

    <!-- Additional bottom gradient -->
    <div
      class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/90"
    />

    <!-- Content -->
    <div
      class="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:px-10 lg:px-16"
    >
      <div class="max-w-4xl">

        <!-- Eyebrow -->
        <p
          class="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-accent md:text-sm md:tracking-[0.3em]"
        >
          Умный дом · Инфраструктура · Мультимедиа · Мониторинг
        </p>

        <!-- Heading -->
        <h1
          class="text-4xl font-medium leading-[1.1] tracking-tight text-text sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
        >
          <span class="font-light italic text-accent">
            Инженерная мысль
          </span>

          <br />

          как отдельный вид искусства.
        </h1>

        <!-- Description -->
        <p
          class="mt-8 max-w-xl text-base leading-relaxed text-text-muted md:text-lg"
        >
          Продуманная автоматизация и безопасность,
          созданные вокруг вашего ритма жизни.
        </p>

        <!-- CTA -->
        <a
          href="#contacts"
          $class="group mt-10 inline-flex items-center gap-8 bg-lime-300 px-7 py-4 text-sm font-semibold text-slate-950 transition-colors duration-300 hover:bg-lime-200"
          class="mt-10 inline-flex rounded-md bg-accent px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-[#c5aa7d]"
          >
          Обсудить проект
        </a>

      </div>
    </div>
  </section>
</template>
