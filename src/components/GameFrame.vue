<template>
  <div class="game-wrapper">
    <iframe ref="frame" :src="src" :title="title" class="game-frame" @load="focusGame" />

    <Transition name="toast">
      <div v-if="newBest !== null" class="toast" role="status">
        🏆 New high score! {{ newBest.score.toLocaleString() }}
        <template v-if="newBest.modeName">({{ newBest.modeName }})</template>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import { useHighScores } from '@/composables/useHighScores'

const props = defineProps<{
  src: string
  title: string
  /** The game's path from games.ts, used to file its scores */
  path: string
}>()

const frame = useTemplateRef('frame')
const { recordScore } = useHighScores()

/** What to show in the banner, or null when it's hidden */
const newBest = ref<{ score: number; modeName?: string } | null>(null)
let hideTimer: ReturnType<typeof setTimeout> | undefined

// Games send { type: 'codetoys:score', score } when a game ends. Games with modes
// add { mode, modeName, previousBest } so each mode has its own high score.
function onMessage(event: MessageEvent) {
  // Only accept messages from this page's own game
  if (event.source !== frame.value?.contentWindow) return
  if (event.data?.type !== 'codetoys:score') return

  const score = Number(event.data.score)
  if (!Number.isFinite(score)) return

  const mode = event.data.mode ? String(event.data.mode) : undefined
  const modeName = mode && String(event.data.modeName ?? mode)
  const previousBest = Number(event.data.previousBest) || 0

  if (recordScore(props.path, score, mode, previousBest)) {
    newBest.value = { score, modeName }
    clearTimeout(hideTimer)
    hideTimer = setTimeout(() => (newBest.value = null), 4000)
  }
}

// Key presses only reach the game while its frame has focus
const focusGame = () => frame.value?.focus({ preventScroll: true })

// The frame doesn't get focus when some games are clicked, and loses it when the page around it
// is. If nothing else is using the keyboard, pass the key on and give the game focus.
function onKeydown(event: KeyboardEvent) {
  const game = frame.value?.contentWindow
  if (!game || document.activeElement !== document.body) return
  if (event.key === 'Tab' || event.ctrlKey || event.altKey || event.metaKey) return

  focusGame()
  const { key, code, shiftKey, repeat } = event
  const copy = new KeyboardEvent('keydown', { key, code, shiftKey, repeat, cancelable: true })
  if (!game.dispatchEvent(copy)) event.preventDefault()
}

// Listen while this component is on screen, and tidy up when it leaves,
// otherwise each visit to a game would add another listener.
onMounted(() => {
  window.addEventListener('message', onMessage)
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  window.removeEventListener('message', onMessage)
  window.removeEventListener('keydown', onKeydown)
  clearTimeout(hideTimer)
})
</script>

<style scoped>
.game-wrapper {
  position: relative;
}

.game-frame {
  display: block;
  width: 100%;
  height: calc(100vh - var(--header-offset)); /* fallback */
  height: calc(100dvh - var(--header-offset)); /* follows the browser toolbar */
  border: none;
}

@media (min-width: 1200px) {
  .game-frame {
    margin: 0 auto;
    transform-origin: top center;
  }
}

.toast {
  position: absolute;
  top: 1rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.6rem 1.2rem;
  width: max-content;
  max-width: calc(100% - 2rem);
  border-radius: 1.5rem;
  background: #ffd23f;
  color: #07131c;
  font-weight: 700;
  text-align: center;
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.4);
  pointer-events: none; /* never block clicks on the game */
}

/* <Transition name="toast"> adds these classes as the banner appears and disappears */
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -1rem);
}
</style>
