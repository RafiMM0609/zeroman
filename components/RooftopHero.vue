<template>
  <section class="rooftop" :class="weather">
    <div class="sky">
      <div class="scene">
        <img src="/images/rooftop.webp" width="1774" height="887" alt="" fetchpriority="high">
        <button class="cat" :aria-label="id ? 'Main dengan kucing' : 'Play with the cat'" @click="panel = 'game'">
          <span>♥</span>
        </button>
      </div>
      <div class="particles" aria-hidden="true">
        <i v-for="n in 64" :key="n" :style="{
          left: (n * 37 % 101) + '%',
          top: (n * 71 % 97) + '%',
          animationDelay: -(n % 13) * 0.47 + 's',
          '--speed': 0.7 + (n % 7) / 10
        }" />
      </div>
    </div>
    <div class="container intro">
      <NuxtLink v-if="profile.available" class="availability" to="/contact">
        <i />{{ id ? 'Terbuka untuk proyek baru' : 'Available for work' }}
      </NuxtLink>
      <h1>{{ id ? 'Halo, saya' : 'Hi, I’m' }} {{ profile.name }}<span>.</span></h1>
      <p class="role">Software Engineer <span>&amp;</span> AI Architect</p>
      <p class="pitch">{{ id
        ? 'Saya bikin aplikasi web dan asisten AI untuk membantu tim mengurus pekerjaan rutin, dari penggajian sampai menjawab pertanyaan pelanggan.'
        : 'I build web apps and AI assistants that take everyday tasks off your team’s plate, from running payroll to answering customer questions.' }}</p>
      <div class="actions">
        <a href="#projects">{{ id ? 'Lihat proyek' : 'View my work' }} <span>↓</span></a>
        <NuxtLink to="/contact">{{ id ? 'Hubungi saya' : 'Let’s talk' }} <span>↗</span></NuxtLink>
      </div>
    </div>
    <div class="container horizon">
      <a :href="profile.github" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7A11.6 11.6 0 0 0 8.3 23.3c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C17.4 4.9 18.4 5.2 18.4 5.2c.6 1.6.2 2.8.1 3.1.7.9 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.6 11.6 0 0 0 12 .7Z"/></svg>
        GitHub ↗
      </a>
      <div class="weather" role="group" :aria-label="id ? 'Cuaca' : 'Weather'">
        <button v-for="option in options" :key="option.key" :aria-pressed="weather === option.key"
          :title="id ? option.id : option.en" :aria-label="id ? option.id : option.en"
          @click="weather = option.key">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path :d="option.path" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from '~/public/data/portfolio.json'

const { lang } = useLanguage()
const id = computed(() => lang.value === 'id')
const panel = useState('rooftop-panel', () => null)
const weather = ref('clear')
const options = [
  { key: 'clear', en: 'Clear', id: 'Cerah', path: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5' },
  { key: 'rain', en: 'Rain', id: 'Hujan', path: 'M5 15a5 5 0 0 1 1-9 6 6 0 0 1 11 2 4 4 0 0 1 2 7M9 14l-2 5m7-5-3 8m7-5-1 3' },
  { key: 'snow', en: 'Snow', id: 'Salju', path: 'M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3 7l18 10M3 11l4-2-1-4m15 8-4 2 1 4M3 17 21 7M6 19l1-4-4-2m15-8-1 4 4 2' }
]
</script>

<style scoped>
.rooftop {
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: center;
  min-height: clamp(590px, 49vw, 860px);
  padding: 75px 0 110px;
  background: #03041b;
}
.sky, .particles, .sky::after { position: absolute; inset: 0; overflow: hidden; }
.sky { container-type: size; --anchor: 73%; }
.scene { position: absolute; width: max(100%, 200cqh); aspect-ratio: 2; top: 50%; left: var(--anchor); transform: translate(calc(-1 * var(--anchor)), -50%); }
.sky::after,.particles,.intro { pointer-events: none; }
.intro a { pointer-events: auto; }
button.cat { position: absolute; left: 88.2%; top: 72%; transform: translate(-50%,-50%); width: 6%; min-width: 44px; height: 17%; border-radius: 12px; background: transparent; }
.cat span { position: absolute; bottom: 100%; color: #ff849f; font: bold 18px monospace; text-shadow: 0 2px 4px #130d32; animation: float-heart 2s ease-in-out infinite; }
.cat:is(:hover,:focus-visible) span { color: white; font-size: 24px; }
@keyframes float-heart { 50% { transform: translateY(-5px); } }
.sky img { width: 100%; height: 100%; object-fit: cover; object-position: 73% center; transition: filter .8s; }
.sky::after {
  content: '';
  background: linear-gradient(90deg,#06071b 0%,#06071bea 26%,transparent 60%),
              linear-gradient(transparent 78%,#06071b);
}
.rain img { filter: hue-rotate(-40deg) saturate(.62) brightness(.73); }
.snow img { filter: hue-rotate(-95deg) saturate(.58); }
.particles i { position: absolute; width: 3px; height: 3px; background: white; }
.clear i { background: #ffd59c; animation: flicker calc(4s * var(--speed)) infinite; }
.rain i { height: 25px; opacity: .45; width: 1px; animation: fall calc(.85s * var(--speed)) linear infinite; }
.snow i { animation: fall calc(8s * var(--speed)) linear infinite; }
@keyframes flicker { 0%,100% { opacity: 0; } 50% { opacity: .85; transform: translateY(-18px); } }
@keyframes fall { from { transform: translate(8vw,-100vh); } to { transform: translate(-8vw,100vh); } }
.container { width: 100%; }
a { display: inline-flex; align-items: center; gap: 12px; color: inherit; text-decoration: none; }
.availability { font: 500 13px var(--font-mono); color: #dfdfea; }
.availability i { width: 8px; height: 8px; border-radius: 50%; background: #65e6ae; box-shadow: 0 0 0 5px #65e6ae14,0 0 15px #65e6ae72; }
h1 { margin: 22px 0 12px; font: 700 clamp(60px,6vw,92px)/1.08 var(--font-sans); letter-spacing: -.058em; }
h1 span,.role span,.horizon a:hover { color: var(--accent-primary); }
.role { font-size: clamp(22px,2vw,32px); font-weight: 500; letter-spacing: -.025em; }
.pitch { margin: 18px 0 30px; font-size: 18px; line-height: 1.6; color: #c1c1d4; max-width: min(445px,39vw); }
.actions { display: flex; gap: 14px; }
.actions a { border-radius: 10px; padding: 13px 23px; font-weight: 600; border: 1px solid #ffffff45; background: #10112890; transition: transform .2s; }
.actions a:first-child { background: var(--accent-primary); border-color: transparent; color: #140e1b; }
.actions span { font: 21px Arial,sans-serif; }
.actions a:hover { transform: translateY(-3px); }
.horizon { position: absolute; bottom: 28px; inset-inline: 0; display: flex; justify-content: space-between; align-items: center; }
.horizon a { font-size: 15px; color: #d2d2e4; }
svg { width: 21px; height: 21px; }
.weather { display: flex; padding: 4px; border-radius: 30px; border: 1px solid #ffffff38; background: #08091cdb; }
button { display: grid; place-items: center; border: 0; width: 42px; height: 40px; border-radius: 24px; cursor: pointer; background: transparent; color: #eee; }
button:hover { background: #ffffff20; }
button[aria-pressed=true] { color: #181020; background: var(--accent-primary); }
@media (min-width: 761px) and (max-width: 1120px) {
  .sky::after {
    background: linear-gradient(90deg,#06071b 0%,#06071bd9 36%,transparent 68%),
                linear-gradient(transparent 78%,#06071b);
  }
  h1 { font-size: 5.8vw; }
  .pitch { max-width: 43vw; font-size: 17px; }
}
@media (min-width: 1756px) {
  .sky { max-width: 1756px; margin: auto; mask-image: linear-gradient(90deg,black 90%,transparent); }
}
@media (max-width: 760px) {
  .rooftop { padding: 42px 0 min(83vw,435px); }
  .container { padding-inline: 6vw; }
  .sky { top: auto; height: min(101vw,530px); }
  .sky { --anchor: 96%; }
  .sky::after { background: linear-gradient(#06071b,transparent 32%,transparent 74%,#06071b); }
  h1 { font-size: clamp(36px,10.5vw,68px); margin: 17px 0 6px; }
  .role { font-size: clamp(17px,5vw,25px); }
  .pitch { max-width: 480px; font-size: 16px; margin: 12px 0 22px; }
  .actions a { font-size: 14px; padding: 10px 14px; gap: 7px; }
  .actions { gap: 8px; }
  .horizon { bottom: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .cat span, .particles i { animation: none; }
  .sky img, .actions a { transition: none; }
}
</style>
