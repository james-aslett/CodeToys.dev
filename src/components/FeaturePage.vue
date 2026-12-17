<template>
  <div class="feature-page">
    <header class="feature">
      <img :src="image" :alt="alt" class="feature-image" />
      <slot />
    </header>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  image: string
  alt: string
}>()
</script>

<style scoped>
.feature-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  text-align: center;
}

.feature {
  max-width: 800px;
}

.feature-image {
  width: 200px;
  height: auto;
  margin-bottom: 1.5rem;
}

.feature-image:hover {
  animation: subtle-shake 2s linear forwards;
}

@keyframes subtle-shake {
  0%,
  100% {
    transform: translateX(0);
  }

  10% {
    transform: translateX(-1px) rotate(-0.35deg);
  }

  20% {
    transform: translateX(1px) rotate(0.35deg);
  }

  30% {
    transform: translateX(-0.8px) rotate(-0.28deg);
  }

  40% {
    transform: translateX(0.8px) rotate(0.28deg);
  }

  50% {
    transform: translateX(-0.6px) rotate(-0.21deg);
  }

  60% {
    transform: translateX(0.6px) rotate(0.21deg);
  }

  70% {
    transform: translateX(-0.4px) rotate(-0.14deg);
  }

  80% {
    transform: translateX(0.4px) rotate(0.14deg);
  }

  90% {
    transform: translateX(-0.2px) rotate(-0.07deg);
  }
}

@media (min-width: 1200px) {
  .feature-image {
    width: 320px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .feature-image:hover {
    animation: none;
  }
}
</style>
