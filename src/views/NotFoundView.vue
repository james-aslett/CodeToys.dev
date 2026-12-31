<template>
  <FeaturePage :image="meConfused" alt="Not Found">
    <p class="text">Are you lost?</p>
    <p class="text">Page not found!</p>
  </FeaturePage>
</template>

<script setup lang="ts">
import FeaturePage from '@/components/FeaturePage.vue'
import meConfused from '@/assets/images/me-confused.webp'
</script>

<style scoped>
.text {
  font-size: clamp(2rem, 8vw, 5rem);
  line-height: 1.2;
  color: var(--color-text, #555);
  margin-bottom: clamp(0.75rem, 2vw, 2rem);
}
</style>
