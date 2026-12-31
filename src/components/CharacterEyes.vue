<template>
  <!-- Drawn over the character's picture. Positions are in src/data/characterEyes.ts -->
  <svg
    v-if="active"
    ref="svg"
    class="eyes"
    :viewBox="`0 0 ${width} ${height}`"
    aria-hidden="true"
  >
    <g v-for="(eye, i) in eyes" :key="i">
      <path :d="eye.cover" :fill="eye.coverColor" />
      <g :transform="`translate(${eye.x} ${eye.y})`">
        <path
          class="pupil"
          :d="eye.pupil"
          :stroke-width="eye.thickness"
          :style="{ transform: `translate(${looks[i]?.x ?? 0}px, ${looks[i]?.y ?? 0}px)` }"
        />
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import type { CharacterEyes } from '@/data/characterEyes'

const props = defineProps<CharacterEyes>()

/** The pupils move less when the mouse is closer than this, in screen pixels */
const NEAR = 60

const svg = useTemplateRef('svg')
const active = ref(false)
const looks = ref<{ x: number; y: number }[]>([])

function follow(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !svg.value) return
  const box = svg.value.getBoundingClientRect()
  const scale = box.width / props.width
  looks.value = props.eyes.map((eye) => {
    const dx = event.clientX - (box.left + eye.x * scale)
    const dy = event.clientY - (box.top + eye.y * scale)
    const distance = Math.max(Math.hypot(dx, dy), NEAR)
    return { x: (dx / distance) * eye.reachX, y: (dy / distance) * eye.reachY }
  })
}

onMounted(() => {
  // Touch screens, and anyone who prefers less motion, keep the eyes as drawn
  active.value = matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  ).matches
  if (active.value) window.addEventListener('pointermove', follow, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('pointermove', follow))
</script>

<style scoped>
.eyes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.pupil {
  fill: #35312e;
  stroke: #35312e;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.08s ease-out;
}
</style>
