import { readonly, ref, watch } from 'vue'

const STORAGE_KEY = 'codetoys:high-scores'

/**
 * Best score per game, keyed by the game's path (e.g. 'baguettris').
 * Games with modes also have one per mode (e.g. 'vueting-range:boss').
 */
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
  function saveIfBest(key: string, score: number, previousBest = 0): boolean {
    if (score <= Math.max(bests.value[key] ?? 0, previousBest)) return false
    bests.value[key] = score
    return true
  }

  /**
   * Saves the score if it beats the game's best. Returns true for a new best.
   * For a game with modes, that means the best for the mode played. previousBest
   * is the game's own record for the mode, which may be older than the site's.
   */
  function recordScore(
    gamePath: string,
    score: number,
    mode?: string,
    previousBest?: number,
  ): boolean {
    const isGameBest = saveIfBest(gamePath, score)
    return mode ? saveIfBest(`${gamePath}:${mode}`, score, previousBest) : isGameBest
  }

  /** Takes in scores from elsewhere, such as another device, keeping the higher of each */
  function mergeScores(scores: HighScores) {
    for (const [key, score] of Object.entries(scores)) saveIfBest(key, score)
  }

  // readonly stops components changing scores directly; they must use the functions.
  return { bests: readonly(bests), recordScore, mergeScores }
}
