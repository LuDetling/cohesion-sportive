<script setup>
import BannerHeader from '@/components/BannerHeader.vue';
import Accroche from '@/components/Accroche.vue';
import WhoIAm from '@/components/WhoIAm.vue';
import Services from '@/components/Services.vue';
import WhyMe from '@/components/WhyMe.vue';
import Faq from '@/components/Faq.vue';
import { defineAsyncComponent, hydrateOnVisible } from 'vue';

// Le formulaire (validation + EmailJS) est le code le plus lourd de la page :
// il est rendu dans le HTML pré-généré, mais son JavaScript n'est chargé
// que lorsque la section approche de l'écran.
const Contact = defineAsyncComponent({
  loader: () => import('@/components/Contact.vue'),
  hydrate: hydrateOnVisible({ rootMargin: '300px' }),
});


</script>

<template>
  <BannerHeader id="banner" />
  <Accroche id="description" />
  <WhoIAm id="who" />
  <WhyMe id="whyme" />
  <Services id="services" />
  <Faq id="faq" />
  <Contact id="contact" />
</template>
