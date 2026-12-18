<template>
  <section class="rooftop" :class="[weather, phase, { light, instant: !ready }]">
    <div class="sky">
      <div class="scene">
        <img class="town" src="/images/world/kampung.webp" width="1254" height="1254" alt="" fetchpriority="high">
        <VillageSky />
        <RooftopCoder />
        <RooftopCat />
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
      <a :href="profile.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7A11.6 11.6 0 0 0 8.3 23.3c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C17.4 4.9 18.4 5.2 18.4 5.2c.6 1.6.2 2.8.1 3.1.7.9 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.6 11.6 0 0 0 12 .7Z"/></svg>
        GitHub ↗
      </a>
      <div class="weather" role="group" :aria-label="id ? 'Cuaca' : 'Weather'">
        <button class="settings" :title="id ? 'Jurnal, waktu & suara' : 'Journal, time & sound'" :aria-label="id ? 'Jurnal, waktu & suara' : 'Journal, time & sound'" @click="panel = 'journal'">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>
        </button>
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
const { weather, phase, light, ready, panel } = useVillage()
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
.sky { position: absolute; inset: 0; overflow: hidden; container-type: size; }
.scene { position: absolute; width: max(64%,100cqh); height: 100%; right: 0; top: 0; }
.town { display: block; width: 100%; height: 100%; transition: filter 1.2s; }
.scene::before { content:''; position:absolute; inset:0; z-index:1; pointer-events:none; background:linear-gradient(180deg,#17143e60,transparent 35%); }
.night .town { filter: hue-rotate(-48deg) brightness(.55) saturate(.87); }
.night .scene::before { background: linear-gradient(#0b104b7a, #1729734a 53%,transparent 80%); }
.day .town { filter: brightness(1.13) saturate(.9); }
.day .scene::before { background: linear-gradient(#3289dcdd,#82daff70 36%,transparent 58%); }
.dawn .town { filter: hue-rotate(16deg) brightness(1.04); }
.rooftop:is(.cloud,.rain,.snow) .town { filter: hue-rotate(-40deg) saturate(.5) brightness(.76); }
.rooftop.night:is(.cloud,.rain,.snow) .town { filter: hue-rotate(-65deg) saturate(.65) brightness(.48); }
.sky::after { content: ''; position:absolute; inset:0; z-index: 2; pointer-events:none;
  background: linear-gradient(90deg,#06071b 0%,#06071b 36%,#06071bba 44%,transparent 65%),linear-gradient(transparent 79%,#06071b 100%);
}
.intro { pointer-events: none; }
.light .town, .instant .town { transition: none; }
.intro a { pointer-events: auto; }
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
.horizon svg { width: 21px; height: 21px; }
.weather { display: flex; padding: 4px; border-radius: 30px; border: 1px solid #ffffff38; background: #08091cdb; }
.weather button { display: grid; place-items: center; border: 0; width: 42px; height: 40px; border-radius: 24px; cursor: pointer; background: transparent; color: #eee; }
.weather button:hover { background: #ffffff20; }
.weather button[aria-pressed=true] { color: #181020; background: var(--accent-primary); }
@media (min-width: 761px) and (max-width: 1120px) {
  .sky::after { background: linear-gradient(90deg,#06071b 0%,#06071be8 34%,transparent 68%),linear-gradient(transparent 78%,#06071b); }
  .scene { right: -3%; }
  h1 { font-size: 5.8vw; }
  .pitch { max-width: 43vw; font-size: 17px; }
}
@media (min-width: 1756px) {
  .sky { max-width: 1756px; margin: auto; mask-image: linear-gradient(90deg,black 90%,transparent); }
}
@media (max-width: 760px) {
  .rooftop { padding: 42px 0 min(90vw,475px); }
  .container { padding-inline: 6vw; }
  .sky { top: auto; height: min(101vw,530px); }
  .scene { width: 100%; }
  .sky::after { background: linear-gradient(#06071b,transparent 25%,transparent 76%,#06071b); }
  h1 { font-size: clamp(36px,10.5vw,68px); margin: 17px 0 6px; }
  .role { font-size: clamp(17px,5vw,25px); }
  .pitch { max-width: 480px; font-size: 16px; margin: 12px 0 22px; }
  .actions a { font-size: 14px; padding: 10px 14px; gap: 7px; }
  .actions { gap: 8px; }
  .horizon { bottom: 6px; }
  .horizon a { gap: 6px; font-size: 14px; }
  .weather button { width: 36px; height: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .sky img, .actions a { transition: none; }
}
</style>
