
<script setup lang="ts">
import AboutSection from '~/components/sections/AboutSection.vue';
import CertificatesSection from '~/components/sections/CertificatesSection.vue';
import ContactSection from '~/components/sections/ContactSection.vue';
import HeroSection from '~/components/sections/HeroSection.vue';
import IntroSection from '~/components/sections/IntroSection.vue';
import ProcessSection from '~/components/sections/ProcessSection.vue';
import ProjectsSection from '~/components/sections/ProjectsSection.vue';
import SolutionsSection from '~/components/sections/SolutionsSection.vue';
import VendorsSection from '~/components/sections/VendorsSection.vue';

useSeoMeta({
  title: 'BMS — Системы управления умным домом',
  description:
    'Проектирование и внедрение интеллектуальных систем управления зданиями и умными домами.',
  ogTitle: 'BMS — Умный дом',
  ogDescription:
    'Современные решения автоматизации зданий.',
})
</script>

<template>
  <div>
    <HeroSection />
    <IntroSection />
    <SolutionsSection />
    <AboutSection />
    <ProcessSection />
    <CertificatesSection />
    <VendorsSection />
    <!-- <ProjectsSection /> -->
    <ContactSection />
  </div>

</template>
