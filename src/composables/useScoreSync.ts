import { readonly, ref, watch } from 'vue'
import { useHighScores } from '@/composables/useHighScores'
import { raiseGameRecords, readGameRecords } from '@/data/gameRecords'

const STORAGE_KEY = 'codetoys:sync-code'

type Scores = Record<string, number>
export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'failed'

/** An error whose message is written for the visitor */
export class SyncError extends Error {}

function loadCode(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// Shared by every component, like the scores in useHighScores
const code = ref<string | null>(loadCode())
const status = ref<SyncStatus>('idle')
/** True when the code this device was using has been deleted from another one */
const codeDeleted = ref(false)

const { bests, mergeScores } = useHighScores()

/** The scores as of the last sync, to avoid sending them again when nothing has changed */
let lastSynced = ''

function setCode(value: string | null) {
  code.value = value
  lastSynced = ''
  status.value = 'idle'
  if (value) localStorage.setItem(STORAGE_KEY, value)
  else localStorage.removeItem(STORAGE_KEY)
}

async function request(method: 'POST' | 'PUT' | 'DELETE', withCode?: string) {
  let response: Response
  try {
    response = await fetch('/api/sync', {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(withCode && { Authorization: `Bearer ${withCode}` }),
      },
      body: method === 'DELETE' ? undefined : JSON.stringify({ scores: bests.value }),
      signal: AbortSignal.timeout(10_000),
    })
  } catch {
    throw new SyncError("Couldn't connect. Check your internet connection and try again.")
  }
  if (response.status === 429) throw new SyncError('Too many tries. Wait a minute and try again.')
  if (response.status === 404) return null
  if (!response.ok) throw new SyncError('Something went wrong. Please try again.')
  try {
    return (await response.json()) as { code: string; scores: Scores }
  } catch {
    throw new SyncError('Something went wrong. Please try again.')
  }
}

function receive(scores: Scores) {
  mergeScores(scores)
  raiseGameRecords(bests.value)
  status.value = 'synced'
  // A score set while waiting won't be in the reply, so it still needs sending
  const upToDate = Object.entries(bests.value).every(([key, best]) => best === scores[key])
  lastSynced = upToDate ? JSON.stringify(bests.value) : ''
  if (!upToDate) sync()
}

/** Combines this device's scores with the saved ones. Fails quietly, as it runs by itself. */
async function sync() {
  const using = code.value
  if (!using || status.value === 'syncing') return
  status.value = 'syncing'
  mergeScores(readGameRecords())
  try {
    const result = await request('PUT', using)
    if (code.value !== using) return // changed while waiting
    if (result) {
      receive(result.scores)
    } else {
      setCode(null)
      codeDeleted.value = true
    }
  } catch {
    if (code.value === using) status.value = 'failed'
  }
}

/** Starts a new code with this device's scores */
async function createCode() {
  mergeScores(readGameRecords())
  const result = await request('POST')
  if (!result) throw new SyncError('Something went wrong. Please try again.')
  codeDeleted.value = false
  setCode(result.code)
  receive(result.scores)
}

/** Links this device to a code from another one */
async function joinCode(typed: string) {
  mergeScores(readGameRecords())
  const result = await request('PUT', typed.replace(/[^a-z0-9]/gi, ''))
  if (!result) throw new SyncError("That code wasn't found. Check it and try again.")
  codeDeleted.value = false
  setCode(result.code)
  receive(result.scores)
}

/** Deletes the saved scores for every device. Each device keeps its own. */
async function deleteCode() {
  if (!code.value) return
  await request('DELETE', code.value)
  setCode(null)
}

export function useScoreSync() {
  return {
    code: readonly(code),
    status: readonly(status),
    codeDeleted: readonly(codeDeleted),
    sync,
    createCode,
    joinCode,
    deleteCode,
    /** Stops syncing this device, leaving the saved scores for the others */
    leave: () => setCode(null),
  }
}

/** Keeps scores in step while the site is open. Call once, when it starts. */
export function startScoreSync() {
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(
    bests,
    () => {
      if (!code.value || JSON.stringify(bests.value) === lastSynced) return
      clearTimeout(timer)
      timer = setTimeout(sync, 1000)
    },
    { deep: true },
  )

  // Coming back to the site is when another device may have set new scores
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') sync()
  })
  window.addEventListener('online', sync)
  sync()
}
