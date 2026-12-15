<template>
  <div class="room" :class="[room, phase, { still: light }]" aria-hidden="true">
    <img :key="room" :src="'/images/world/' + room + '.webp'" width="623" height="414" alt="">
    <i v-for="n in 16" :key="n" :style="{ left: (n*17%99)+'%', top: (n*47%91)+'%', animationDelay: -n*1.7+'s' }" />
    <div class="glow" />
  </div>
</template>
<script setup>
const { phase, place, light } = useVillage()
const room = computed(() => ['about','portfolio','services','blog','contact'].includes(place.value) ? place.value : 'alley')
</script>
<style scoped>
.room {
  position: absolute; inset: 0 0 auto auto; width: min(54%, 830px); aspect-ratio: 1.5;
  overflow: hidden; pointer-events: none;
  mask-image: linear-gradient(to right,transparent 0%,#0003 24%,black 69%),
              linear-gradient(black 32%, transparent 98%);
  mask-composite: intersect;
}
img { display: block; width: 100%; height: 100%; }
.night img { filter: brightness(.8) hue-rotate(-12deg); }
.day img { filter: brightness(1.1); }
.contact { opacity: .65; }
.glow { position: absolute; inset: 0; background: radial-gradient(circle at var(--lamp, 65% 40%), #ffb35b55, transparent 23%); mix-blend-mode: screen; animation: glow 6s ease-in-out infinite; }
.about { --lamp: 67% 27%; }
.blog { --lamp: 65% 12%; }
.portfolio { --lamp: 39% 33%; }
.services { --lamp: 85% 55%; }
.alley { --lamp: 63% 16%; }
i { position: absolute; width: 3px; height: 3px; background: #fff1c2; animation: dust 12s linear infinite; }
.still :is(i,.glow) { animation: none; opacity: .25; }
@keyframes dust { 0%,100% { opacity: 0; } 45% { opacity: .65; } 100% { transform: translate(38px,-70px); } }
@keyframes glow { 50% { opacity: .35; } }
@media(max-width: 1100px) { .room { opacity: .55; } }
@media(max-width: 760px) {
  .room { width: 90%; max-height: 310px; opacity: .5; mask-image: linear-gradient(to right,transparent,#000 90%),linear-gradient(black 0%,transparent 90%); }
  img { object-fit: cover; }
}
</style>
