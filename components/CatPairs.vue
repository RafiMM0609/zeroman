<template>
  <div class="pairs">
    <div class="score">
      <span>{{ id ? 'Pasang' : 'Pairs' }} {{ found.length }}/6</span>
      <span>{{ id ? 'Langkah' : 'Moves' }} {{ moves }}</span>
      <span>{{ id ? 'Rekor' : 'Best' }} {{ best || '—' }}</span>
    </div>
    <div class="deck">
      <button v-for="(symbol, index) in deck" :key="index"
        :class="{ flipped: visible(index), matched: found.includes(symbol) }"
        :aria-label="(index + 1) + ' ' + (visible(index) ? icons[symbol][id ? 1 : 0] : '?')"
        :aria-disabled="visible(index) || picks.length === 2" @click="flip(index)">
        <svg v-if="visible(index)" viewBox="0 0 16 16" aria-hidden="true">
          <path :fill="icons[symbol][2]" :d="icons[symbol][3]" fill-rule="evenodd" />
        </svg>
        <span v-else>?</span>
      </button>
    </div>
    <div class="message" aria-live="polite">
      {{ won ? (id ? 'Meong! Semua pasangan ketemu!' : 'Meow! You found every pair!')
        : (id ? 'Buka dua kartu dan cari gambar yang sama.' : 'Flip two cards to find a matching pair.') }}
    </div>
    <div class="controls">
      <button @click="panel = 'terminal'">&gt;_ Terminal</button>
      <button @click="reset">{{ won ? (id ? 'Main lagi' : 'Play again') : (id ? 'Acak ulang' : 'Shuffle') }} ↻</button>
    </div>
  </div>
</template>

<script setup>
const { lang } = useLanguage()
const id = computed(() => lang.value === 'id')
const panel = useState('rooftop-panel')
const icons = [
  ['Cat','Kucing','#ffad78','M2 2h2v2h2v1h4V4h2V2h2v11h-2v1H4v-1H2zM4 8v2h2V8zm6 0v2h2V8zM7 11v1h2v-1z'],
  ['Heart','Hati','#ff709c','M1 4h2V2h4v2h2V2h4v2h2v5h-2v2h-2v2H9v2H7v-2H5v-2H3V9H1z'],
  ['Fish','Ikan','#60ddfc','M1 6h2V4h7v2h2V5h2V4h1v8h-1v-1h-2v-1h-2v2H3v-2H1zM4 6v2h2V6z'],
  ['Moon','Bulan','#d6b0ff','M6 1h4v2H7v2H5v5h2v2h5v-2h2v3h-2v2H5v-2H3v-2H1V5h2V3h3z'],
  ['Star','Bintang','#ffdb63','M7 1h2v3h1v2h5v2h-2v2h-2v2h1v3h-2v-1H9v-1H7v1H6v1H4v-3h1v-2H3V8H1V6h5V4h1z'],
  ['Tree','Pohon','#72edb6','M7 1h2v2h2v2h2v2h-2v2h2v2h2v1H9v3H7v-3H1v-1h2V9h2V7H3V5h2V3h2z']
]
const deck = ref([])
const found = ref([])
const picks = ref([])
const moves = ref(0)
const { memory } = useVillage()
const best = ref(0)
const won = computed(() => found.value.length === icons.length)
const visible = i => picks.value.includes(i) || found.value.includes(deck.value[i])
const storageKey = 'zeroman-pairs-best'
let timer

function reset() {
  clearTimeout(timer)
  moves.value = 0
  found.value = []
  picks.value = []
  const cards = [...icons.keys(), ...icons.keys()]
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  deck.value = cards
}

function flip(i) {
  if (visible(i) || picks.value.length === 2) return
  picks.value.push(i)
  if (picks.value.length < 2) return
  moves.value++
  if (deck.value[picks.value[0]] !== deck.value[i]) {
    timer = setTimeout(() => { picks.value = [] }, 850)
    return
  }
  found.value.push(deck.value[i])
  picks.value = []
  if (won.value) memory.value.won = true
  if (won.value && (!best.value || moves.value < best.value)) {
    best.value = moves.value
    try { localStorage.setItem(storageKey, String(best.value)) } catch {}
  }
}

try { best.value = Number(localStorage.getItem(storageKey)) } catch {}
reset()
onBeforeUnmount(() => clearTimeout(timer))
</script>

<style scoped>
.pairs { padding: clamp(12px,4vw,24px); text-align: center; }
.score, .controls { display: flex; justify-content: space-between; gap: 6px; font-size: clamp(11px,3vw,14px); }
.score { color: #ffd7b6; }
.deck { display: grid; grid-template-columns: repeat(4,1fr); gap: 8px; max-width: min(420px,62dvh); margin: 16px auto; }
button { font: inherit; cursor: pointer; background: #242749; color: white; border: 1px solid #555983; border-radius: 9px; padding: 8px 12px; }
.deck button { aspect-ratio: 1; font-size: 24px; font-weight: bold; padding: 0; background: linear-gradient(140deg,#353366,#201c49); box-shadow: inset 0 -4px #0f1031; }
button:hover { border-color: #ffa263; }
.deck .flipped { background: #10122a; }
.deck .matched { border-color: #65e6ae; background: #143034; }
svg { width: 55%; vertical-align: middle; shape-rendering: crispEdges; }
.message { margin: 14px 0; color: #b2efd9; font-size: 13px; }
.controls button:last-child { background: #ffa263; color: #090b21; border: 0; }
</style>
