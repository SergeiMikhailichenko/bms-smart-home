
<script setup lang="ts">
const heroVideo = '/videos/hero-forest-fixed.mp4'
const heroImage = '/images/hero-forest.jpg'
</script>

<template>
  <section
    id="home"
    class="relative flex min-h-[100svh] items-center overflow-hidden bg-bg-main"
  >
    <div class="hero-media"
      :style="{ backgroundImage: `url(${heroImage})` }"
    >
      <!-- Background video -->
      <video
        class="hero-video h-full w-full object-cover object-[74%_center]"
        autoplay
        muted
        loop
        playsinline
        preload="none"
        :poster="heroImage"
        aria-hidden="true"
      >
        <source :src="heroVideo" type="video/mp4" />
      </video>
    </div>

    <div class="hero-shade absolute inset-0" aria-hidden="true" />

    <!-- Content -->
    <div
      class="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:px-10 lg:px-16"
    >
      <div class="max-w-4xl">

        <!-- Eyebrow -->
        <p
          class="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-[#dfc18d] md:text-sm md:tracking-[0.3em]"
        >
          Умный дом · Инфраструктура · Мультимедиа · Мониторинг
        </p>

        <!-- Heading -->
        <h1
          class="text-4xl font-medium leading-[1.1] tracking-tight text-text sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
        >
          <span class="font-light italic text-[#dfc18d]">
            Инженерная мысль
          </span>

          <br />

          как отдельный вид искусства.
        </h1>

        <!-- Description -->
        <p
          class="mt-8 max-w-xl text-base leading-relaxed text-[#dedcd4] md:text-lg"
        >
          Продуманная автоматизация и безопасность,
          созданные вокруг вашего ритма жизни.
        </p>

        <!-- CTA -->
        <a
          href="#contacts"
          class="mt-10 inline-flex rounded-md bg-accent px-6 py-3 text-sm font-semibold text-bg-deep transition-colors hover:bg-[#c5aa7d]"
          >
          Обсудить проект
        </a>

      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-media {
  position: absolute;
  inset: 0;
  background: 74% center / cover no-repeat;
}

.hero-shade {
  background:
    linear-gradient(to bottom, rgb(0 0 0 / 65%), transparent 32% 65%, rgb(0 0 0 / 55%)),
    linear-gradient(to right, rgb(0 0 0 / 77%), rgb(0 0 0 / 68%));
}

@media (min-aspect-ratio: 4/3) and (min-width: 1024px) {
  .hero-shade {
    background:
      linear-gradient(to bottom, rgb(0 0 0 / 70%), transparent 33% 68%, rgb(0 0 0 / 52%)),
      linear-gradient(to right, rgb(0 0 0 / 76%), rgb(0 0 0 / 66%) 63%, rgb(0 0 0 / 12%) 84%);
  }
}
</style>
