
<script setup lang="ts">
import { ref } from 'vue'

const form = ref({
  name: '',
  phone: '',
  email: '',
  message: '',
})

const isSubmitted = ref(false)

function submitForm() {
  // Здесь подключим отправку на backend или в Telegram
  console.log('Заявка:', form.value)
  isSubmitted.value = true
}
</script>

<template>
  <section
    id="contacts"
    class="relative overflow-hidden bg-bg-main py-20 sm:py-24 lg:py-32"
  >
    <div class="relative mx-auto max-w-7xl px-5 sm:px-6">

      <!-- Header -->
      <div class="mb-16 max-w-4xl lg:mb-24">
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

      <!-- Content -->
      <div class="grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

        <!-- Contacts -->
        <div class="flex flex-col justify-between">
          <div>
            <p class="mb-8 text-xs tracking-[0.2em] text-[#77786f]">
              КОНТАКТНАЯ ИНФОРМАЦИЯ
            </p>

            <div class="space-y-8">
              <div>
                <p class="mb-2 text-sm text-[#77786f]">
                  Телефон
                </p>
                <a
                  href="tel:+70000000000"
                  class="text-xl text-text transition hover:text-accent sm:text-2xl"
                >
                  +7 (000) 000-00-00
                </a>
              </div>

              <div>
                <p class="mb-2 text-sm text-[#77786f]">
                  Электронная почта
                </p>
                <a
                  href="mailto:info@example.com"
                  class="text-xl text-text transition hover:text-accent sm:text-2xl"
                >
                  info@example.com
                </a>
              </div>

              <div>
                <p class="mb-2 text-sm text-[#77786f]">
                  График работы
                </p>
                <p class="text-base text-text">
                  Пн — Пт, 10:00 — 19:00
                </p>
              </div>
            </div>
          </div>

          <!-- Social links -->
          <div class="mt-14">
            <p class="mb-5 text-xs tracking-[0.2em] text-[#77786f]">
              МЫ В СОЦСЕТЯХ
            </p>

            <div class="flex flex-wrap gap-3">
              <a
                href="#"
                class="rounded-full  border-[#30312c] px-5 py-3 text-sm text-text-muted transition hover:border-accent hover:text-accent"
              >
                Telegram
              </a>

              <a
                href="#"
                class="rounded-full  border-[#30312c] px-5 py-3 text-sm text-text-muted transition hover:border-accent hover:text-accent"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <!-- Form -->
        <div class="border-t border-[#30312c] pt-8 lg:border-t-0 lg:pt-0">
          <p class="mb-8 text-xs tracking-[0.2em] text-[#77786f]">
            РАССКАЖИТЕ О СВОЁМ ПРОЕКТЕ
          </p>

          <form
            v-if="!isSubmitted"
            class="space-y-7"
            @submit.prevent="submitForm"
          >
            <div class="grid grid-cols-1 gap-7 sm:grid-cols-2">
              <div>
                <label
                  for="contact-name"
                  class="mb-3 block text-sm text-text-muted"
                >
                  Ваше имя *
                </label>

                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Как к вам обращаться?"
                  class="w-full border-b border-border bg-transparent py-3 text-text outline-none transition placeholder:text-[#77786f] focus:border-accent"
                />
              </div>

              <div>
                <label
                  for="contact-phone"
                  class="mb-3 block text-sm text-text-muted"
                >
                  Телефон *
                </label>

                <input
                  id="contact-phone"
                  v-model="form.phone"
                  type="tel"
                  required
                  placeholder="+7 (___) ___-__-__"
                  class="w-full border-b border-border bg-transparent py-3 text-text outline-none transition placeholder:text-[#77786f] focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label
                for="contact-email"
                class="mb-3 block text-sm text-text-muted"
              >
                Электронная почта
              </label>

              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                placeholder="name@example.com"
                class="w-full border-b border-border bg-transparent py-3 text-text outline-none transition placeholder:text-[#77786f] focus:border-accent"
              />
            </div>

            <div>
              <label
                for="contact-message"
                class="mb-3 block text-sm text-text-muted"
              >
                Расскажите о проекте
              </label>

              <textarea
                id="contact-message"
                v-model="form.message"
                rows="3"
                placeholder="Что вы хотите автоматизировать?"
                class="w-full resize-none border-b border-border bg-transparent py-3 text-text outline-none transition placeholder:text-[#77786f] focus:border-accent"
              />
            </div>

            <div
              class="flex flex-col justify-between gap-6 pt-3 sm:flex-row sm:items-center"
            >
              <p class="max-w-xs text-xs leading-relaxed text-[#77786f]">
                Нажимая кнопку, вы соглашаетесь на обработку персональных
                данных.
              </p>

              <button
                type="submit"
                class="rounded-md bg-accent px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-[#c5aa7d] md:inline-flex"
              >
                Отправить заявку

              </button>
            </div>
          </form>

          <!-- Success state -->
          <div
            v-else
            class="flex min-h-[350px] flex-col items-start justify-center"
          >


            <h3 class="text-3xl font-medium text-text">
              Спасибо за обращение!
            </h3>

            <p class="mt-4 max-w-md text-sm leading-relaxed text-text-muted">
              Ваша заявка подготовлена. Скоро мы свяжемся с вами.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
