<template>
  <dialog ref="windowEl" aria-labelledby="window-title" @close="panel = null" @click.self="close">
    <div class="window-body">
      <header>
        <strong id="window-title">{{ panel === 'journal' ? (id ? 'Jurnal Kopi' : 'Kopi’s journal') : panel === 'game' ? '🐾  Rooftop Pairs' : '>_  zeroman@rooftop' }}</strong>
        <button :aria-label="id ? 'Tutup' : 'Close'" @click="close">×</button>
      </header>
      <CatPairs v-if="panel === 'game'" />
      <VillageJournal v-else-if="panel === 'journal'" @leave="close" @sound="toggleSound" />
      <div v-else class="terminal">
        <div ref="log" role="log" tabindex="0" class="output">
          <div>{{ id ? 'Ketik perintah atau pilih di bawah.' : 'Type a command or pick one below.' }}</div>
          <div v-for="(entry, i) in entries" :key="i">
            <b>~ $ {{ entry.command }}</b>
            <div>{{ entry.text }}</div>
            <NuxtLink v-for="link in entry.links" :key="link.to" :to="link.to" @click="close">{{ link.label }} ↗</NuxtLink>
          </div>
        </div>
        <form @submit.prevent="run(input)">
          <label for="command">~ $</label>
          <input id="command" ref="field" v-model="input" autofocus autocomplete="off" autocapitalize="off" spellcheck="false"
            maxlength="80" :aria-label="id ? 'Perintah' : 'Command'" placeholder="help"
            @keydown.up.prevent="recall(-1)" @keydown.down.prevent="recall(1)">
          <button :aria-label="id ? 'Jalankan' : 'Run'">↵</button>
        </form>
        <div class="commands">
          <button v-for="cmd in commands" :key="cmd" @click="run(cmd)">{{ cmd }}</button>
        </div>
      </div>
    </div>
  </dialog>
</template>

<script setup>
import portfolio from '~/public/data/portfolio.json'

const panel = useState('rooftop-panel', () => null)
const { lang, translate } = useLanguage()
const id = computed(() => lang.value === 'id')
const { toggleSound } = useVillageSound()
const windowEl = ref()
const field = ref()
const log = ref()
const input = ref('')
const entries = ref([])
const visitor = useState('village-visitor', () => false)
const commands = ['whoami', 'skills', 'projects', 'contact', 'cat', 'kopi', 'help', 'clear']
const history = []
let cursor = 0
const close = () => windowEl.value?.close()

watch(panel, async value => {
  if (!value) return
  await nextTick()
  if (!windowEl.value) return
  if (!windowEl.value.open) windowEl.value.showModal()
  if (value === 'terminal') field.value?.focus()
  else windowEl.value.querySelector('.deck button, .journal button')?.focus()
})
const route = useRoute()
watch(() => route.fullPath, close)

function recall(step) {
  cursor = Math.max(0, Math.min(history.length, cursor + step))
  input.value = history[cursor] || ''
}

async function run(raw) {
  const command = raw.trim().toLowerCase()
  if (!command) return
  input.value = ''
  history.push(command)
  if (history.length > 50) history.shift()
  cursor = history.length
  const entry = { command, text: '', links: [] }
  switch (command) {
    case 'whoami':
      entry.text = portfolio.profile.name + ' / zeroman — ' + translate(portfolio.profile, 'tagline')
      entry.links.push({ to: '/about', label: id.value ? 'Tentang saya' : 'About me' })
      break
    case 'skills':
      entry.text = portfolio.skills.map(skill => skill.name).join(' · ')
      break
    case 'projects':
      entry.links = portfolio.projects.map(project => ({ to: '/portfolio/' + project.id, label: translate(project, 'title') }))
      break
    case 'contact':
      entry.links.push({ to: '/contact', label: id.value ? 'Hubungi saya' : 'Get in touch' })
      break
    case 'ufo':
      visitor.value = !visitor.value
      close()
      await navigateTo('/')
      window.scrollTo(0, 0)
      return
    case 'kopi':
      panel.value = 'journal'
      return
    case 'cat':
      panel.value = 'game'
      return
    case 'clear':
      entries.value = []
      break
    case 'help':
      entry.text = commands.join(' / ') + (id.value ? ' — ↑ ↓ riwayat, Esc keluar' : ' — ↑ ↓ history, Esc to exit')
      break
    default:
      entry.text = id.value ? 'Perintah tidak dikenal. Coba help.' : 'Unknown command. Try help.'
  }
  if (command !== 'clear') entries.value = [...entries.value.slice(-29), entry]
  await nextTick()
  field.value?.focus()
  if (log.value?.lastElementChild) log.value.scrollTop = log.value.lastElementChild.offsetTop
}
</script>

<style scoped>
dialog {
  margin: auto; width: min(94vw, 580px); max-height: 90dvh;
  border: 1px solid #56567a; border-radius: 16px; background: #090b21;
  color: var(--text); font: 14px/1.6 var(--font-mono); box-shadow: 0 30px 90px #0009;
}
dialog::backdrop { background: #020315bc; backdrop-filter: blur(6px); }
header, form, .commands { display: flex; align-items: center; gap: 10px; }
header { background: #191b36; justify-content: space-between; padding: 6px 14px 6px 20px; }
button { cursor: pointer; color: inherit; background: transparent; border: 0; padding: 4px 10px; font: inherit; }
button:hover, a:hover { color: var(--accent-primary); }
header button, form button { font-size: 22px; }
.terminal { padding: 18px; }
.output { position: relative; height: min(270px,34dvh); overflow: auto; overflow-wrap: anywhere; color: #dbdcf5; }
.output > div { margin-bottom: 14px; }
b, label { color: #70efbe; }
a { display: block; color: #ffc599; padding-block: 3px; }
form { border-block: 1px solid #393951; margin-block: 10px 16px; }
input { flex: 1; width: 0; font: 16px var(--font-mono); color: white; background: transparent; border: none; outline: none; }
form:focus-within { border-bottom-color: #70efbe; }
.commands { flex-wrap: wrap; gap: 7px; }
.commands button { border: 1px solid #474760; border-radius: 6px; font-size: 13px; }
</style>
