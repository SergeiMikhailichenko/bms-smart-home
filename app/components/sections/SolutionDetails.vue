<script setup lang="ts">
defineProps<{
  item: { title: string; category: string; description: string; features: string[] }
}>()
</script>

<template>
  <div class="rounded-xl border border-border bg-card p-5 sm:p-7 lg:p-9">
    <p class="mb-2 text-xs tracking-widest text-accent uppercase">{{ item.category }}</p>
    <h3 class="mb-3 text-2xl font-medium">{{ item.title }}</h3>
    <p class="max-w-2xl text-base leading-relaxed text-text-muted">{{ item.description }}</p>
    <ul class="my-5 flex flex-wrap gap-3">
      <li v-for="feature in item.features" :key="feature" class="rounded-full border border-border px-4 py-2 text-sm">{{ feature }}</li>
    </ul>
    <a href="#contacts" class="inline-flex rounded-md bg-accent px-5 py-3 text-sm font-semibold text-bg-deep transition-colors hover:bg-[#c5aa7d]">Обсудить решение</a>
  </div>
</template>
