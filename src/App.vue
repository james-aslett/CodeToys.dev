<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import HomeHeader from '@/components/HomeHeader.vue'
import HomeFooter from '@/components/HomeFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { computed } from 'vue';

const route = useRoute()

const isHome = computed(() => route.name === 'home')

</script>

<template>
  <HomeHeader v-if="isHome" />
  <SiteHeader v-else></SiteHeader>
  <main class="page-content">
    <RouterView />
  </main>
  <HomeFooter v-if="isHome" />
</template>

<style scoped>
/* .page-content {
  padding-top: 64px;
} */
</style>
