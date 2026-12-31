export interface SandboxExample {
  id: string
  title: string
  /** File name to code. App.vue is the one that runs. */
  files: Record<string, string>
}

/** The starting points offered in Vue Sandbox. Each keeps its own saved edits, filed by id. */
export const sandboxExamples: SandboxExample[] = [
  {
    id: 'blank',
    title: 'My own code',
    files: {
      'App.vue': `<script setup>
import { ref } from 'vue'

const message = ref('Hello from the sandbox!')
</script>

<template>
  <h1>{{ message }}</h1>
  <input v-model="message" />
</template>
`,
    },
  },
  {
    id: 'counter',
    title: 'ref and computed: counter',
    files: {
      'App.vue': `<script setup>
import { computed, ref } from 'vue'

const count = ref(0)

// Works itself out again whenever count changes
const double = computed(() => count.value * 2)
</script>

<template>
  <button @click="count++">Clicked {{ count }} times</button>
  <p>Double that is {{ double }}</p>
</template>
`,
    },
  },
  {
    id: 'form',
    title: 'v-model: form',
    files: {
      'App.vue': `<script setup>
import { ref } from 'vue'

const name = ref('')
const age = ref(30)
const subscribed = ref(false)
const toys = ref([])
</script>

<template>
  <!-- .trim removes spaces from the ends, .number gives a number instead of a string -->
  <p><input v-model.trim="name" placeholder="Your name" /></p>
  <p><input v-model.number="age" type="number" /></p>
  <p>
    <label><input v-model="subscribed" type="checkbox" /> Subscribe</label>
  </p>

  <!-- Checkboxes that share an array collect their values in it -->
  <p>
    <label v-for="toy in ['Robot', 'Bear', 'Duck']" :key="toy">
      <input v-model="toys" type="checkbox" :value="toy" /> {{ toy }}
    </label>
  </p>

  <pre>{{ { name, age, subscribed, toys } }}</pre>
</template>
`,
    },
  },
  {
    id: 'list',
    title: 'v-for: searchable list',
    files: {
      'App.vue': `<script setup>
import { computed, ref } from 'vue'

const search = ref('')
const newToy = ref('')
let nextId = 4

const toys = ref([
  { id: 1, name: 'Robot' },
  { id: 2, name: 'Bear' },
  { id: 3, name: 'Duck' },
])

const matches = computed(() =>
  toys.value.filter((toy) => toy.name.toLowerCase().includes(search.value.toLowerCase())),
)

function add() {
  if (!newToy.value) return
  toys.value.push({ id: nextId++, name: newToy.value })
  newToy.value = ''
}

function remove(id) {
  toys.value = toys.value.filter((toy) => toy.id !== id)
}
</script>

<template>
  <input v-model="search" placeholder="Search" />

  <ul v-if="matches.length">
    <li v-for="toy in matches" :key="toy.id">
      {{ toy.name }} <button @click="remove(toy.id)">Remove</button>
    </li>
  </ul>
  <p v-else>No toys found</p>

  <form @submit.prevent="add">
    <input v-model.trim="newToy" placeholder="New toy" />
    <button>Add</button>
  </form>
</template>
`,
    },
  },
  {
    id: 'watch',
    title: 'watch and watchEffect',
    files: {
      'App.vue': `<script setup>
import { ref, watch, watchEffect } from 'vue'

const count = ref(0)
const step = ref(1)
const log = ref([])

// Runs only when count changes, and gets the old value too
watch(count, (now, before) => {
  log.value.push(\`watch: count went from \${before} to \${now}\`)
})

// Runs straight away, then whenever anything it reads changes
watchEffect(() => {
  const line = \`watchEffect: count is \${count.value}, step is \${step.value}\`
  console.log(line)
})

// Two changes in a row: how many times does the watcher run?
function twice() {
  count.value += step.value
  count.value += step.value
}
</script>

<template>
  <button @click="count += step">Add {{ step }}</button>
  <button @click="twice">Add {{ step }} twice</button>
  <button @click="step++">Bigger step</button>

  <p>Count: {{ count }}</p>
  <ul>
    <li v-for="(line, index) in log" :key="index">{{ line }}</li>
  </ul>
  <p>The watchEffect output is in your browser's console.</p>
</template>
`,
    },
  },
  {
    id: 'props',
    title: 'Props, events and slots',
    files: {
      'App.vue': `<script setup>
import { ref } from 'vue'
import ToyCard from './ToyCard.vue'

const likes = ref({ Robot: 0, Bear: 0 })
</script>

<template>
  <ToyCard
    v-for="(count, name) in likes"
    :key="name"
    :name="name"
    :likes="count"
    @like="likes[name]++"
  >
    A very good {{ name.toLowerCase() }}.
  </ToyCard>
</template>
`,
      'ToyCard.vue': `<script setup>
// Data comes in through props, and goes back out through events
defineProps({
  name: { type: String, required: true },
  likes: { type: Number, default: 0 },
})

const emit = defineEmits(['like'])
</script>

<template>
  <section>
    <h2>{{ name }}</h2>
    <p><slot>Nothing to say about this one.</slot></p>
    <button @click="emit('like')">Like ({{ likes }})</button>
  </section>
</template>

<style scoped>
section {
  margin-bottom: 1rem;
  padding: 0 1rem 1rem;
  border: 2px solid #42b883;
  border-radius: 12px;
}
</style>
`,
    },
  },
  {
    id: 'composable',
    title: 'Composable: useCounter',
    files: {
      'App.vue': `<script setup>
import { useCounter } from './useCounter.js'

// Each call gets its own count. To share one, move the ref outside the function.
const { count, inc } = useCounter()
const { count: other, inc: incOther } = useCounter(10)
</script>

<template>
  <button @click="inc">First: {{ count }}</button>
  <button @click="incOther">Second: {{ other }}</button>
</template>
`,
      'useCounter.js': `import { ref } from 'vue'

export function useCounter(start = 0) {
  const count = ref(start)
  const inc = () => count.value++

  // Returning the refs in a plain object keeps them reactive when destructured
  return { count, inc }
}
`,
    },
  },
  {
    id: 'pinia',
    title: 'Pinia: shared store',
    files: {
      'App.vue': `<script setup>
import { storeToRefs } from 'pinia'
import { useToyStore } from './toyStore.js'
import ToyCount from './ToyCount.vue'

const store = useToyStore()

// State and getters need storeToRefs to stay reactive when destructured.
// Actions are plain functions, so take those straight from the store.
const { toys } = storeToRefs(store)
const { add } = store
</script>

<template>
  <ToyCount />
  <button v-for="name in ['Robot', 'Bear', 'Duck']" :key="name" @click="add(name)">
    Add {{ name }}
  </button>
  <ul>
    <li v-for="(toy, index) in toys" :key="index">{{ toy }}</li>
  </ul>
</template>
`,
      'ToyCount.vue': `<script setup>
import { useToyStore } from './toyStore.js'

// The same store as App.vue is using, with no props or events in between
const store = useToyStore()
</script>

<template>
  <h2>Toys in the box: {{ store.count }}</h2>
  <button @click="store.empty">Empty the box</button>
</template>
`,
      'toyStore.js': `import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

// A real project also needs app.use(createPinia()) in main.js. The sandbox does that for you.
export const useToyStore = defineStore('toys', () => {
  // ref is state, computed is a getter, and a function is an action
  const toys = ref(['Robot'])
  const count = computed(() => toys.value.length)

  function add(name) {
    toys.value.push(name)
  }

  function empty() {
    toys.value = []
  }

  return { toys, count, add, empty }
})
`,
      'import-map.json': JSON.stringify(
        {
          imports: {
            pinia: 'https://cdn.jsdelivr.net/npm/pinia@4.1.1/dist/pinia.esm-browser.prod.js',
          },
        },
        null,
        2,
      ),
    },
  },
]
