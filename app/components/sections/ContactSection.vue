<template>
  <section
    id="contacts"
    class="relative overflow-hidden bg-bg-deep py-20 sm:py-24 lg:py-32"
  >
    <div
      class="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:gap-16"
    >
      <div>
        <p class="mb-6 text-xs font-medium tracking-[0.25em] text-accent">
          МЫ НА СВЯЗИ
        </p>

        <h2
          class="text-4xl leading-[1.08] font-medium tracking-tight text-text sm:text-5xl md:text-6xl lg:text-7xl"
        >
          ЕСТЬ ВОПРОСЫ?
          <br />
          <span class="font-serif font-normal italic text-accent">
            Давайте обсудим.
          </span>
        </h2>

        <p class="mt-7 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
          Расскажите о своей идее — мы поможем подобрать оптимальное
          инженерное решение для вашего пространства.
        </p>
      </div>

      <div>
        <a
          :href="contactPhoneHref"
          class="inline-flex min-h-11 items-center whitespace-nowrap text-[clamp(1.5rem,8vw,2.5rem)] font-medium tracking-tight text-text transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-offset-4"
        >
          {{ contactPhone }}
        </a>
        <address class="mt-2 text-base not-italic text-text">
          Москва, Красная площадь, д. 1
        </address>
        <p class="mt-2 text-base text-text-muted">
          Пн — Пт, 10:00 — 19:00
        </p>
      </div>
    </div>
  </section>
</template>
