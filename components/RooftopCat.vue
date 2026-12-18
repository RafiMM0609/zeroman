<template>
  <button ref="cat" class="cat" :style="{ left: x + '%', '--duration': duration + 's' }" :class="{ reverse: right }"
    :aria-label="id ? 'Main dengan Kopi' : 'Play with Kopi'" @click="play"
    @pointerenter="curious" @pointermove="stroke">
    <span>{{ mood === 'sleep' ? 'Zzz' : mood === 'happy' ? '♥ ♥' : mood === 'curious' ? '?' : '♥' }}</span>
    <KopiSprite :pose="mood" :blink="blink" />
  </button>
</template>
<script setup>
const { panel, weather, phase, light, memory, action, pet } = useVillage()
const wet = computed(() => ['rain', 'snow'].includes(weather.value))
const { lang } = useLanguage()
const id = computed(() => lang.value === 'id')
const x = ref(76)
const right = ref(false)
const duration = ref(0)
const mood = ref('sit')
const blink = ref(false)
let energy = 7
let lastStroke = 0
let timer, eyes, observer, offscreen = false
const cat = ref()

function rest(seconds) {
  clearTimeout(timer)
  timer = setTimeout(choose, seconds * 1000)
}
function move(target) {
  right.value = target > x.value
  duration.value = light.value ? 0 : Math.abs(target - x.value) / 7
  x.value = target
  mood.value = duration.value ? 'walk' : 'sit'
  energy--
  clearTimeout(timer)
  timer = setTimeout(() => {
    mood.value = !wet.value ? 'sit' : 'sleep'
    rest(4 + Math.random() * 6)
  }, duration.value * 1000)
}
function choose() {
  if (document.hidden || panel.value || light.value || offscreen) return rest(4)
  if (wet.value) {
    if (x.value !== 86) return move(86)
    mood.value = 'sleep'
  } else if (energy < 2 || Math.random() < .09) {
    mood.value = 'sleep'
    energy = 8
  } else if (Math.random() < (phase.value === 'night' ? .7 : .45)) {
    return move(x.value > 76 ? 68 + Math.random() * 4 : 80 + Math.random() * 5)
  } else {
    mood.value = Math.random() < .45 ? 'groom' : 'sit'
    energy--
  }
  rest(mood.value === 'sleep' ? 22 : 4 + Math.random() * 8)
}
function curious(e) {
  if (e.pointerType !== 'mouse' || mood.value === 'walk') return
  mood.value = memory.value.trust > 4 ? 'happy' : 'curious'
  rest(4)
}
function stroke(e) {
  if (e.pointerType !== 'mouse' || mood.value === 'walk' || Math.abs(e.movementX) < 1 || Date.now() - lastStroke < 2400) return
  lastStroke = Date.now()
  pet()
}
function play() {
  pet()
  panel.value = 'game'
}
watch(action, value => {
  if (!value || !import.meta.client) return
  energy = Math.min(10, energy + 2)
  action.value = ''
  if (mood.value === 'walk') return
  mood.value = value
  rest(4)
}, { immediate: true })
watch(wet, () => move(!wet.value ? 74 : 86))
function wink() {
  blink.value = !offscreen && !light.value && !blink.value
  eyes = setTimeout(wink, blink.value ? 150 : 3000 + Math.random() * 5500)
}
function follow(event) {
  if (light.value || offscreen || wet.value || memory.value.trust < 5 || mood.value === 'walk' || event.pointerType !== 'mouse') return
  const rect = cat.value?.parentElement?.getBoundingClientRect()
  if (!rect) return
  const target = (event.clientX - rect.x) * 100 / rect.width
  if (target < 67 || target > 86 || Math.abs(event.clientY - rect.y - rect.height*.73) > 65) return
  if (Math.abs(target-x.value) > 7) move(target)
}
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => { offscreen = !entry.isIntersecting })
  observer.observe(cat.value)
  window.addEventListener('pointermove', follow, { passive: true })
  if (wet.value) move(86)
  else rest(7)
  eyes = setTimeout(wink, 3500)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('pointermove', follow)
  clearTimeout(timer)
  clearTimeout(eyes)
})
</script>
<style scoped>
.cat {
  position: absolute; top: 78.7%; transform: translate(-50%,-94%); z-index: 3;
  transition: left var(--duration) linear; background: none; border: 0; padding: 0;
  width: 14%; min-width: 52px; cursor: pointer;
}
.reverse svg { transform: scaleX(-1); }
span { position: absolute; bottom: 92%; left: 50%; transform: translateX(-50%); color: #ff99ad; text-shadow: 0 2px 3px #211335, 0 0 4px #211335; font: bold 18px monospace; white-space: nowrap; }
.cat:hover span { color: white; }
</style>
