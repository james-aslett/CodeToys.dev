/**
 * Each game also keeps its own record, which it shows while you play. These are the localStorage
 * keys they use, so scores from another device can be shown inside the games too.
 */
const singleRecords: Record<string, string> = {
  baguettris: 'baguettris',
  'carrion-camping': 'cc_best',
  'sole-destroying': 'soleDestroyingBest',
  'yappy-nerd': 'yn_best',
  'vue-dive': 'vuedive2',
}

/** These hold a record per mode, as JSON such as { boss: 1200 } */
const modeRecords: Record<string, string> = {
  'vue-dive': 'vuedive_bests',
  'vueting-range': 'vuetingrange',
}

type Scores = Record<string, number>

function readModes(storageKey: string): Record<string, unknown> {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? '{}') ?? {}
  } catch {
    return {}
  }
}

/** The games' own records, keyed like the site's high scores */
export function readGameRecords(): Scores {
  const records: Scores = {}
  const add = (key: string, value: unknown) => {
    const score = Number(value)
    if (Number.isFinite(score) && score > (records[key] ?? 0)) records[key] = score
  }

  for (const [path, storageKey] of Object.entries(singleRecords)) {
    add(path, localStorage.getItem(storageKey))
  }
  for (const [path, storageKey] of Object.entries(modeRecords)) {
    for (const [mode, score] of Object.entries(readModes(storageKey))) {
      add(`${path}:${mode}`, score)
      add(path, score)
    }
  }
  return records
}

/** Raises the games' own records to match the site's high scores. Never lowers one. */
export function raiseGameRecords(bests: Readonly<Scores>) {
  const current = readGameRecords()

  for (const [path, storageKey] of Object.entries(singleRecords)) {
    const best = bests[path] ?? 0
    if (best > (current[path] ?? 0)) localStorage.setItem(storageKey, String(best))
  }
  for (const [path, storageKey] of Object.entries(modeRecords)) {
    const modes = readModes(storageKey)
    let changed = false
    for (const [key, best] of Object.entries(bests)) {
      if (!key.startsWith(`${path}:`) || best <= (current[key] ?? 0)) continue
      modes[key.slice(path.length + 1)] = best
      changed = true
    }
    if (changed) localStorage.setItem(storageKey, JSON.stringify(modes))
  }
}
