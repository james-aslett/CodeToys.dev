<template>
  <div class="patterned-page sync-page">
    <h1 class="tagline">Take your <span class="crayon-yellow">high scores</span> with you</h1>

    <p v-if="codeDeleted" class="notice" role="status">
      The code this device was using has been deleted, so it has stopped syncing. Your scores are
      still here.
    </p>

    <section v-if="code && !linkedCode" class="card">
      <h2>This device is syncing</h2>
      <p>On your other device, scan this or go to {{ siteName }}/sync and type in the code.</p>

      <svg
        class="qr"
        :viewBox="`0 0 ${qr.size} ${qr.size}`"
        role="img"
        aria-label="QR code that opens this page with your sync code"
        shape-rendering="crispEdges"
      >
        <path :d="qr.path" />
      </svg>
      <p class="code">{{ prettyCode }}</p>

      <div class="buttons">
        <button type="button" class="main" @click="copy">
          {{ copied ? 'Copied!' : 'Copy code' }}
        </button>
        <button type="button" :disabled="status === 'syncing'" @click="sync">Sync now</button>
      </div>
      <p class="status" role="status">{{ statusText }}</p>

      <p class="small">
        Keep a note of the code, because it's the only way back to your saved scores. Anyone who has
        it can see and change them.
      </p>
      <div class="buttons">
        <button type="button" class="quiet" @click="leave">Stop syncing this device</button>
        <button type="button" class="quiet" :disabled="busy" @click="remove">
          Delete saved scores
        </button>
      </div>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
    </section>

    <section v-else class="card">
      <template v-if="!linkedCode">
        <h2>First device?</h2>
        <p>Get a code to use on your other devices. No email or password needed.</p>
        <button type="button" class="main" :disabled="busy" @click="run(createCode)">
          Get a sync code
        </button>
        <hr />
        <h2>Already have a code?</h2>
      </template>
      <template v-else>
        <h2>Sync this device?</h2>
        <p v-if="code">This will replace the code this device uses now, {{ prettyCode }}.</p>
      </template>

      <form @submit.prevent="join">
        <input
          v-model="typed"
          aria-label="Sync code"
          placeholder="XXXX-XXXX-XXXX"
          autocomplete="off"
          autocapitalize="characters"
          spellcheck="false"
          maxlength="20"
          required
        />
        <button type="submit" :class="{ main: linkedCode }" :disabled="busy">
          Sync this device
        </button>
      </form>
      <p class="small">Your best score for each game is kept, whichever device it came from.</p>
      <button v-if="linkedCode" type="button" class="quiet" @click="linkedCode = ''">Cancel</button>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { encode } from 'uqr'
import { SyncError, useScoreSync } from '@/composables/useScoreSync'

const { code, status, codeDeleted, sync, createCode, joinCode, deleteCode, leave } = useScoreSync()
const route = useRoute()
const router = useRouter()

const siteName = location.host
const typed = ref('')
/** The code from a scanned QR code, until it's used or cancelled */
const linkedCode = ref('')
const busy = ref(false)
const error = ref('')
const copied = ref(false)

const format = (value: string) => value.match(/.{1,4}/g)?.join('-') ?? ''
const prettyCode = computed(() => format(code.value ?? ''))

// The code goes after a #, as browsers don't send that part to the server. Take it out of the
// address bar, so it isn't left in the history or shared by accident.
watch(
  () => route.hash,
  (hash) => {
    const scanned = hash.slice(1).replace(/[^a-z0-9]/gi, '')
    if (!scanned) return
    if (scanned !== code.value) {
      linkedCode.value = scanned
      typed.value = format(scanned)
    }
    router.replace({ hash: '' })
  },
  { immediate: true },
)

const qr = computed(() => {
  const { data, size } = encode(`${location.origin}/sync#${code.value}`, { ecc: 'M', border: 3 })
  let path = ''
  data.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark) path += `M${x} ${y}h1v1h-1z`
    }),
  )
  return { path, size }
})

const statusText = computed(
  () =>
    ({
      idle: '',
      syncing: 'Syncing…',
      synced: 'Scores are up to date',
      failed: "Couldn't sync just now. It will try again by itself.",
    })[status.value],
)

/** Runs something that talks to the server, showing any problem. Returns true if it worked. */
async function run(action: () => Promise<void>) {
  busy.value = true
  error.value = ''
  try {
    await action()
    return true
  } catch (problem) {
    error.value =
      problem instanceof SyncError ? problem.message : 'Something went wrong. Please try again.'
    return false
  } finally {
    busy.value = false
  }
}

async function join() {
  if (await run(() => joinCode(typed.value))) {
    linkedCode.value = ''
    typed.value = ''
  }
}

function remove() {
  const question =
    'Delete the saved scores and this code? Your other devices will stop syncing, but every device keeps the scores it has.'
  if (confirm(question)) run(deleteCode)
}

async function copy() {
  try {
    await navigator.clipboard.writeText(prettyCode.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    error.value = "Couldn't copy it. You can select the code and copy it yourself."
  }
}
</script>

<style scoped>
.sync-page {
  padding: 2rem 1rem;
  font-family: 'Fredoka', sans-serif;
  font-size: 1.1rem;
  color: #cfdde6;
  text-align: center;
}

.card,
.notice {
  max-width: 30rem;
  margin: 1.5rem auto 0;
  padding: 1.5rem;
  border: 2px solid #1f3a4b;
  border-radius: 16px;
  background: #0b1a25;
}

.notice {
  border-color: #ff8a5c;
}

.card > * + * {
  margin-top: 1rem;
}

h2 {
  font-size: 1.35rem;
  font-weight: 600;
  color: #fff;
}

hr {
  border: 0;
  border-top: 2px solid #1f3a4b;
}

.qr {
  display: block;
  width: 190px;
  margin-inline: auto;
  border-radius: 12px;
  background: #fff;
}

.code {
  font-family: ui-monospace, Consolas, monospace;
  font-size: clamp(1.3rem, 6vw, 1.7rem);
  letter-spacing: 0.04em;
  color: #ffd23f;
  user-select: all;
}

.buttons,
form {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

button,
input {
  padding: 0.55rem 1.1rem;
  border: 2px solid #1f3a4b;
  border-radius: 10px;
  background: #0f2230;
  color: #fff;
  font: inherit;
}

button {
  cursor: pointer;
}

input {
  width: 13rem;
  text-align: center;
  text-transform: uppercase;
}

input::placeholder {
  color: #7d97a6;
}

button:hover:not(:disabled) {
  border-color: #ffd23f;
}

button:focus-visible,
input:focus-visible {
  outline: 2px solid #ffd23f;
  outline-offset: 2px;
}

button:disabled {
  opacity: 0.5;
  cursor: default;
}

.main {
  border-color: #ffd23f;
  background: #ffd23f;
  color: #07131c;
  font-weight: 600;
}

.main:hover:not(:disabled) {
  background: #ffe07a;
}

.quiet {
  padding: 0.3rem 0.5rem;
  border-color: transparent;
  background: none;
  color: #cfdde6;
  font-size: 0.95rem;
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}

.small,
.status {
  font-size: 0.95rem;
}

.status {
  min-height: 1.6em;
}

.error {
  color: #ff9d8a;
}
</style>
