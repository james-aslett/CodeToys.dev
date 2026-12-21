<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import HomeHeader from '@/components/HomeHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { footers } from '@/data/footers'
import { computed } from 'vue';

const route = useRoute()

const isHome = computed(() => route.name === 'home')

const footerCharacters = computed(() => footers[String(route.name)])

</script>

<template>
  <HomeHeader v-if="isHome" />
  <SiteHeader v-else></SiteHeader>
  <main class="page-content">
    <RouterView />
  </main>
  <SiteFooter v-if="footerCharacters" :characters="footerCharacters" />
</template>

<style scoped>
/* .page-content {
  padding-top: 64px;
} */
</style>
