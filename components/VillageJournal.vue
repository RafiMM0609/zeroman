<template>
  <div class="journal">
    <div class="friend">
      <div class="avatar"><KopiSprite :pose="pose" /></div>
      <div>
        <b>Kopi · ♥ {{ memory.trust }}/10</b>
        <div aria-live="polite">{{ line || greeting }}</div>
      </div>
    </div>
    <div class="buttons">
      <button @click="pat">{{ id ? 'Elus' : 'Pet' }}</button>
      <button @click="feed">{{ id ? 'Beri ikan' : 'Feed fish' }}</button>
      <button @click="panel = 'game'">{{ id ? 'Main kartu' : 'Play cards' }} ↗</button>
    </div>
    <h3>{{ id ? 'Peta kampung' : 'Village map' }} · {{ memory.visits.length }}/{{ places.length }}</h3>
    <div class="buttons">
      <NuxtLink v-for="[slug, en, local] in places" :key="slug" :to="slug === 'home' ? '/' : '/' + slug" @click="$emit('leave')">
        {{ memory.visits.includes(slug) ? '✓ ' : '' }}{{ id ? local : en }}
      </NuxtLink>
    </div>
    <h3>{{ id ? 'Lencana' : 'Badges' }}</h3>
    <div class="badges">
      <span v-for="[earned, en, local] in badges" :key="en" :class="{ earned }">
        {{ earned ? '★' : '☆' }} {{ id ? local : en }}
      </span>
    </div>
    <h3>{{ id ? 'Suasana' : 'Atmosphere' }}</h3>
    <div class="buttons">
      <button v-for="[h, en, local] in times" :key="h" :aria-pressed="preview === h" @click="preview = h">{{ id ? local : en }}</button>
    </div>
    <div class="buttons">
      <button :aria-pressed="sound" @click="$emit('sound')">{{ id ? 'Suara' : 'Sound' }} {{ sound ? 'ON' : 'OFF' }}</button>
      <button :aria-pressed="light" @click="light = !light">{{ id ? 'Gerak terbatas' : 'Less motion' }}</button>
      <button :disabled="loading" @click="localWeather">{{ loading ? '…' : id ? 'Cek cuaca lokal' : 'Check local weather' }}</button>
    </div>
    <small>{{ id ? 'Cek cuaca mengirim koordinat yang dibulatkan ke 0,1° ke' : 'Weather check sends coordinates rounded to 0.1° to' }} <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>.</small>
    <div role="status">{{ status }}</div>
  </div>
</template>
<script setup>
import { places } from '~/composables/useVillage'
defineEmits(['leave', 'sound'])
const { memory, panel, pet, weather, sound, light, preview, place } = useVillage()
const { lang } = useLanguage()
const id = computed(() => lang.value === 'id')
const line = ref('')
const pose = ref('sit')
const loading = ref(false)
const status = ref('')
const times = [[-1,'Local time','Jam lokal'],[6,'Dawn','Pagi'],[12,'Day','Siang'],[17,'Dusk','Senja'],[22,'Night','Malam']]
const badges = computed(() => [
  [memory.value.trust >= 5, 'Kopi’s friend', 'Teman Kopi'],
  [memory.value.won, 'Card ace', 'Jago kartu'],
  [memory.value.visits.length >= places.length, 'Explorer', 'Penjelajah'],
  [memory.value.days > 1, 'Regular', 'Langganan'],
  [memory.value.meteor, 'Stargazer', 'Pemburu bintang']
])
const greeting = computed(() => {
  if (memory.value.meteor) return id.value ? 'Coba ketik ufo di terminal…' : 'Try typing ufo in the terminal…'
  if (memory.value.days > 1) return id.value ? 'Balik lagi! Aku ingat kamu.' : 'You’re back! I remember you.'
  if (place.value === 'blog') return id.value ? 'Ssst… aku lagi baca.' : 'Shhh… I’m reading.'
  return id.value ? 'Meong! Mau keliling bareng?' : 'Meow! Let’s explore together.'
})
function pat() {
  pet()
  pose.value = 'happy'
  line.value = memory.value.trust >= 5 ? (id.value ? 'Kamu temanku sekarang ♥' : 'You’re my friend now ♥') : 'Purrr…'
}
function feed() {
  if (Date.now() - memory.value.fed < 60000) {
    line.value = id.value ? 'Masih kenyang. Nanti lagi ya!' : 'Still full. Try again later!'
    return
  }
  memory.value.fed = Date.now()
  pet()
  pose.value = 'groom'
  line.value = id.value ? 'Nyam! Makasih ikannya.' : 'Yum! Thanks for the fish.'
}
let active = true
let controller
onBeforeUnmount(() => { active = false; controller?.abort() })
const weatherLabels = {
  clear: ['Clear', 'Cerah'],
  cloud: ['Cloudy', 'Berawan'],
  rain: ['Rain', 'Hujan'],
  snow: ['Snow', 'Salju']
}
async function localWeather() {
  if (!navigator.geolocation) {
    status.value = id.value ? 'Geolokasi tidak didukung browser ini. Pilih manual di atap.' : 'Geolocation is not supported here. Choose manually on the rooftop.'
    return
  }
  loading.value = true
  controller?.abort()
  controller = new AbortController()
  try {
    const { coords } = await new Promise((resolve, reject) =>
      navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 8000 }))
    if (!active) return
    const params = new URLSearchParams({ latitude: coords.latitude.toFixed(1), longitude: coords.longitude.toFixed(1), current: 'weather_code' })
    const response = await fetch('https://api.open-meteo.com/v1/forecast?' + params, { signal: controller.signal })
    const code = (await response.json()).current?.weather_code
    if (!response.ok || !Number.isFinite(code)) throw new Error()
    const detected = [71,73,75,77,85,86].includes(code) ? 'snow' : code >= 51 ? 'rain' : code >= 2 ? 'cloud' : 'clear'
    weather.value = detected
    const label = weatherLabels[detected][id.value ? 1 : 0]
    status.value = id.value ? `Cuaca diterapkan di atap rumah: ${label}.` : `Weather applied to the rooftop: ${label}.`
  } catch {
    if (!active) return
    status.value = id.value ? 'Cuaca tidak tersedia. Pilih manual di atap.' : 'Weather unavailable. Choose manually on the rooftop.'
  } finally { loading.value = false }
}
</script>
<style scoped>
.journal { padding: 20px; color: #d9d9ed; font-size: 13px; }
.friend,.buttons,.badges { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.friend { flex-wrap: nowrap; gap: 16px; }
.avatar { width: 80px; flex-shrink: 0; border-radius: 14px; background: linear-gradient(#ad86d6,#ffb178); }
.buttons { margin: 12px 0; }
.buttons > * { border: 1px solid #43445e; border-radius: 8px; padding: 7px 10px; cursor: pointer; text-decoration: none; color: white; background: #171831; font: inherit; }
.buttons > :is(:hover,[aria-pressed=true],.router-link-exact-active) { background: #ffa263; color: #090b21; }
h3 { font: 600 18px var(--font-sans); margin: 20px 0 10px; }
.earned,b,a { color: #ffb177; }
small { color: #b9b9d2; }
</style>
