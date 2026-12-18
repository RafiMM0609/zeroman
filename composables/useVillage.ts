export const places = [
  ['home', 'Rooftop', 'Atap rumah'],
  ['about', 'Bedroom studio', 'Kamar kerja'],
  ['portfolio', 'Workshop', 'Bengkel'],
  ['services', 'Electronics lab', 'Lab elektronik'],
  ['blog', 'Library', 'Perpustakaan'],
  ['contact', 'Radio station', 'Studio radio'],
  ['geo', 'Night market', 'Gang warung']
]

export const useVillage = () => {
  const route = useRoute()
  const panel = useState<string | null>('rooftop-panel', () => null)
  const hour = useState('local-hour', () => 17)
  const preview = useState('preview-hour', () => -1)
  const time = computed(() => preview.value < 0 ? hour.value : preview.value)
  const phase = computed(() => {
    const h = time.value
    if (h < 5 || h >= 19) return 'night'
    if (h < 8) return 'dawn'
    if (h < 16) return 'day'
    return 'sunset'
  })
  const weather = useState('village-weather', () => 'clear')
  const sound = useState('village-audio', () => false)
  const light = useState('village-light', () => false)
  const ready = useState('village-ready', () => false)
  const memory = useState('kopi-memory', () => ({
    visits: [] as string[], trust: 0, fed: 0, won: false, lastDay: '', days: 0, meteor: false
  }))
  const place = computed(() => route.path.split('/')[1] || 'home')
  const action = useState('kopi-action', () => '')
  const pet = () => {
    memory.value.trust = Math.min(10, memory.value.trust + 1)
    action.value = 'happy'
  }
  return { panel, hour, time, preview, phase, weather, sound, light, ready, memory, place, action, pet }
}

// One clock and persistence watcher per active navigation bar.
export function useVillageClock() {
  const { hour, memory, place, light, ready } = useVillage()
  let timer: ReturnType<typeof setInterval>
  const key = 'zeroman-village-1'
  const tick = () => {
    const now = new Date()
    hour.value = now.getHours() + now.getMinutes() / 60
    const day = now.toDateString()
    if (memory.value.lastDay !== day) {
      memory.value.days++
      memory.value.lastDay = day
    }
  }
  const visit = () => {
    if (places.some(([slug]) => slug === place.value) && !memory.value.visits.includes(place.value)) {
      memory.value.visits.push(place.value)
    }
  }
  watch(place, visit)
  watch(memory, () => {
    try { localStorage.setItem(key, JSON.stringify(memory.value)) } catch {}
  }, { deep: true })
  onMounted(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || 'null')
      if (data && typeof data === 'object') {
        const validSlugs = new Set(places.map(([slug]) => slug))
        if (Array.isArray(data.visits)) {
          memory.value.visits = [...new Set(data.visits.filter((v: unknown): v is string => typeof v === 'string' && validSlugs.has(v)))]
        }
        if (typeof data.trust === 'number' && Number.isFinite(data.trust)) {
          memory.value.trust = Math.max(0, Math.min(10, Math.floor(data.trust)))
        }
        if (typeof data.fed === 'number' && Number.isFinite(data.fed) && data.fed >= 0) {
          memory.value.fed = data.fed
        }
        if (typeof data.won === 'boolean') memory.value.won = data.won
        if (typeof data.lastDay === 'string') memory.value.lastDay = data.lastDay
        if (typeof data.days === 'number' && Number.isFinite(data.days) && data.days >= 0) {
          memory.value.days = Math.floor(data.days)
        }
        if (typeof data.meteor === 'boolean') memory.value.meteor = data.meteor
      }
      if (localStorage.getItem('zeroman-pairs-best')) memory.value.won = true
    } catch {}
    light.value = matchMedia('(prefers-reduced-motion: reduce)').matches
    tick()
    visit()
    requestAnimationFrame(() => { ready.value = true })
    timer = setInterval(tick, 30000)
  })
  onUnmounted(() => clearInterval(timer))
}
