<template>
  <div class="sandbox">
    <div class="toolbar">
      <label class="picker">
        <span class="picker-label">Start from</span>
        <select :value="currentId" :disabled="switching" @change="onPick">
          <option v-for="example in sandboxExamples" :key="example.id" :value="example.id">
            {{ example.title }}{{ saved[example.id] ? ' (edited)' : '' }}
          </option>
        </select>
      </label>
      <button type="button" class="reset" :disabled="!saved[currentId] || switching" @click="reset">
        Reset
      </button>
      <span class="hint">Your code is saved in this browser</span>
    </div>

    <!-- The editor's dark colours come from a .dark parent -->
    <div class="editor dark">
      <Repl
        v-if="ready"
        :store="store"
        :editor="SandboxEditor"
        theme="dark"
        preview-theme
        :show-compile-output="false"
        :show-ts-config="false"
        :preview-options="previewOptions"
        :editor-options="{ autoSaveText: false }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
} from 'vue'
import * as vueCompiler from 'vue/compiler-sfc'
import { compileFile, Repl, useStore, type File } from '@vue/repl'
import CodeMirror from '@vue/repl/codemirror-editor'
import { sandboxExamples } from '@/data/sandboxExamples'

const STORAGE_KEY = 'codetoys:sandbox'
const IMPORT_MAP = 'import-map.json'

/** An example the visitor has edited. main is the file that runs, in case App.vue was renamed. */
interface SavedCode {
  files: Record<string, string>
  main: string
}

interface EditorProps {
  value: string
  filename: string
  readonly?: boolean
  mode?: 'js' | 'css' | 'ssr'
}

const headHTML = `<style>
    body { margin: 1rem; background: #07131c; color: #e4f1f7; font: 16px/1.5 system-ui, sans-serif; }
    :root { color-scheme: dark; }
    button, input { font: inherit; padding: 0.3rem 0.7rem; margin: 0.15rem; }
  </style>`

// Repl shows a script error's stack, which is all compiler internals. Show what's wrong instead.
const compiler: typeof vueCompiler = {
  ...vueCompiler,
  compileScript(...args) {
    try {
      return vueCompiler.compileScript(...args)
    } catch (error) {
      if (error instanceof Error) error.stack = error.message
      throw error
    }
  },
}

const store = useStore({ compiler: shallowRef(compiler) })

// Starting up puts the standard compiler back
const startStore = store.init
store.init = () => {
  startStore()
  store.compiler = compiler
}

const previewOptions = computed(() => ({
  headHTML,
  // There's no main.js here, so do its part for any code that uses Pinia
  customCode: store.files[IMPORT_MAP]?.code.includes('"pinia"')
    ? {
        importCode: "import { createPinia as _createPinia } from 'pinia'",
        useCode: 'app.use(_createPinia())',
      }
    : undefined,
}))

const saved = ref<Record<string, SavedCode>>({})
const currentId = ref('blank')
const ready = ref(false)
/** True while files are being swapped, so one example's code is never saved under another's name */
const switching = ref(false)

// Repl passes typing on after a pause, to whichever file is open by then. Switching quickly would
// put one file's code in another, so remember which file it belongs to and be ready to hurry it up.
let typed: { file: File; code: string } | undefined
let typedTimer: ReturnType<typeof setTimeout> | undefined

function applyTyped() {
  clearTimeout(typedTimer)
  if (!typed) return
  const { file, code } = typed
  typed = undefined
  file.code = code
  // The store only compiles the open file
  if (file !== store.activeFile) compileFile(store, file)
}

function onType(code: string) {
  if (typed?.file !== store.activeFile) applyTyped()
  typed = { file: store.activeFile, code }
  clearTimeout(typedTimer)
  typedTimer = setTimeout(applyTyped, 250)
}

const SandboxEditor = Object.assign(
  defineComponent(
    (props: EditorProps) => () =>
      h(CodeMirror, { ...props, onChange: onType, onFocusout: applyTyped }),
    { props: ['value', 'filename', 'readonly', 'mode'] },
  ),
  { editorType: 'codemirror' as const },
)

const findExample = (id: string) =>
  sandboxExamples.find((example) => example.id === id) ?? sandboxExamples[0]!

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    saved.value = data.saved ?? {}
    currentId.value = findExample(data.currentId).id
  } catch {
    // Unreadable or blocked storage: start afresh
  }
}

function persist() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ currentId: currentId.value, saved: saved.value }),
    )
  } catch {
    // Storage is full or blocked: the sandbox still works, it just won't remember
  }
}

/** The visitor's files, without the settings the editor adds for itself */
function currentFiles() {
  const files = store.getFiles()
  delete files['tsconfig.json']

  // Keep only imports the visitor added. Vue's own link must follow the site's version of Vue.
  try {
    const builtIn = store.builtinImportMap.imports ?? {}
    const imports = Object.entries(JSON.parse(files[IMPORT_MAP] ?? '{}').imports ?? {})
    const added = imports.filter(([name, url]) => builtIn[name] !== url)
    if (added.length) {
      files[IMPORT_MAP] = JSON.stringify({ imports: Object.fromEntries(added) }, null, 2)
    } else {
      delete files[IMPORT_MAP]
    }
  } catch {
    // Halfway through being typed: save it as it is
  }
  return files
}

const sameFiles = (a: Record<string, string>, b: Record<string, string>) => {
  const names = Object.keys(a)
  return names.length === Object.keys(b).length && names.every((name) => a[name] === b[name])
}

function save() {
  clearTimeout(saveTimer)
  if (!ready.value || switching.value) return
  applyTyped()
  const files = currentFiles()
  if (sameFiles(files, findExample(currentId.value).files)) {
    delete saved.value[currentId.value]
  } else {
    saved.value[currentId.value] = { files, main: store.mainFile }
  }
  persist()
}

async function open(id: string) {
  switching.value = true
  const example = findExample(id)
  const code = saved.value[example.id]
  try {
    // Without an import map of some kind, an error about it flashes up
    const files = { [IMPORT_MAP]: '{}', ...(code?.files ?? example.files) }
    await store.setFiles(files, code?.main ?? 'App.vue')
    currentId.value = example.id
  } finally {
    switching.value = false
  }
  persist()
}

function onPick(event: Event) {
  save()
  open((event.target as HTMLSelectElement).value)
}

function reset() {
  if (!confirm(`Undo all your changes to "${findExample(currentId.value).title}"?`)) return
  delete saved.value[currentId.value]
  open(currentId.value)
}

// Save shortly after the typing stops
let saveTimer: ReturnType<typeof setTimeout> | undefined
watch(
  () => [store.getFiles(), store.mainFile],
  () => {
    clearTimeout(saveTimer)
    saveTimer = setTimeout(save, 400)
  },
)

onMounted(async () => {
  load()
  await open(currentId.value)
  ready.value = true
  window.addEventListener('pagehide', save)
})

onBeforeUnmount(() => {
  save()
  window.removeEventListener('pagehide', save)
})
</script>

<style scoped>
.sandbox {
  display: flex;
  flex-direction: column;
  height: calc(100vh - var(--header-offset)); /* fallback */
  height: calc(100dvh - var(--header-offset));
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 1rem;
  font-family: 'Fredoka', sans-serif;
  color: #cfdde6;
}

.picker {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-width: 0;
}

.picker-label {
  white-space: nowrap;
}

.picker select,
.reset {
  min-width: 0;
  padding: 0.4rem 0.8rem;
  border: 2px solid #1f3a4b;
  border-radius: 10px;
  background: #0f2230;
  color: #fff;
  font: inherit;
  cursor: pointer;
}

.picker select:hover,
.reset:hover:not(:disabled) {
  border-color: #42d392;
}

.picker select:focus-visible,
.reset:focus-visible {
  outline: 2px solid #42d392;
  outline-offset: 2px;
}

.reset:disabled {
  opacity: 0.45;
  cursor: default;
}

.hint {
  margin-left: auto;
  font-size: 0.9rem;
  color: #8fa9b8;
}

.editor {
  flex: 1;
  min-height: 0;
}

/* Match the editor to the site's colours */
.editor :deep(.vue-repl) {
  --bg: #0b1a25;
  --bg-soft: #07131c;
  --border: #1f3a4b;
}

.editor :deep(.import-map-wrapper) {
  background: var(--bg);
}

@media (max-width: 720px) {
  .picker-label,
  .hint {
    display: none;
  }

  .picker {
    flex: 1;
  }

  .picker select {
    width: 100%;
  }
}
</style>
