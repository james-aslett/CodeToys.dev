import { readonly, ref, watch } from 'vue'

const STORAGE_KEY = 'codetoys:high-scores'

/** Best score per game, keyed by the game's path (e.g. 'baguettris'). */
type HighScores = Record<string, number>

function load(): HighScores {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return typeof saved === 'object' && saved !== null ? saved : {}
  } catch {
    return {}
  }
}

// Created once, outside the function, so every component that calls
// useHighScores() shares the same scores instead of getting its own copy.
const bests = ref<HighScores>(load())

// localStorage isn't reactive, so copy the scores into it whenever they change.
watch(bests, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), { deep: true })

export function useHighScores() {
  /** Saves the score if it beats the game's best. Returns true for a new best. */
  function recordScore(gamePath: string, score: number): boolean {
    if (score <= (bests.value[gamePath] ?? 0)) return false
    bests.value[gamePath] = score
    return true
  }

  // readonly stops components changing scores directly; they must use recordScore.
  return { bests: readonly(bests), recordScore }
}
