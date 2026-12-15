<template>
  <svg viewBox="0 0 36 30" shape-rendering="crispEdges" aria-hidden="true"
    :class="[pose, { still: light }]">
    <ellipse cx="18" cy="28" rx="15" ry="1.6" fill="#100a29" opacity=".6"/>
    <g v-if="pose === 'sleep'">
      <path fill="#161229" d="M3 26v-5h2v-3h4v-2h14v2h5v3h2v6H6v-1z"/>
      <path fill="#f2b06b" d="M8 26h17v-2h3v-3h-2v2H8z"/>
      <path fill="#342947" d="M4 17h2v2h6v-2h2v8H4z"/>
      <path fill="#ffe9be" d="M5 22h3v1H5zm5 0h3v1h-3z"/>
    </g>
    <g v-else>
      <path class="tail" d="M20 26h7v-2h3v-5h-2v-4h2v-2h3v3h-2v3h2v6h-2v2h-3v1h-8z" fill="#19152e"/>
      <path v-if="walk" d="M7 24v-7h17v1h4v7h-4v-2H13v2z" fill="#221932"/>
      <path v-else d="M9 27v-7h2v-6h10v4h2v3h2v6z" fill="#221932"/>
      <path class="paws" fill="#fff0cd" d="M9 23h4v5H8v-2h1zm11 0h4v5h-5v-2h1z"/>
      <path fill="#ffe1b1" d="M11 17h7v4h-2v3h-3v-2h-2z"/>
      <path fill="#ff763d" d="M9 16h12v2H9z"/>
      <path fill="#ffdf65" d="M13 18h2v2h-2z"/>
      <g class="head" :transform="walk ? 'translate(-4 3)' : pose === 'groom' ? 'translate(1 4)' : ''">
        <path fill="#ffbf73" d="M6 14V3h2v2h2v2h8V5h2V3h2v11z"/>
        <path fill="#191329" d="M7 4h1v2h2v2h9V6h2V4h1v6h1v5h-2v2H8v-2H6v-5h1z"/>
        <path fill="#f89b54" d="M7 6h1v2h2v3H7zm4 2h3v2h-3z"/>
        <path fill="#ffedcf" d="M12 14h2v-2h1v2h3v3h-6z"/>
        <path fill="#ef8798" d="M14 14h2v1h-2z"/>
        <path v-if="pose === 'happy'" fill="#ffe896" d="M9 12v-2h3v2h-1v-1h-1v1zm8 0v-2h3v2h-1v-1h-1v1z"/>
        <path v-else fill="#c0fa9a" :d="blink ? 'M9 12h3v1H9zm8 0h3v1h-3z' : 'M9 11h2v2H9zm8 0h2v2h-2z'"/>
      </g>
      <path v-if="pose === 'groom'" fill="#ffe4c0" d="M9 17h3v7H9z"/>
    </g>
  </svg>
</template>
<script setup>
const props = defineProps({ pose: String, blink: Boolean })
const walk = computed(() => props.pose === 'walk')
const { light } = useVillage()
</script>
<style scoped>
svg { display: block; width: 100%; }
.tail { transform-origin: 22px 26px; animation: wave 3.8s steps(7) infinite; }
.walk .paws { animation: step .4s steps(2) infinite; }
.groom .head { animation: lick .75s steps(3) infinite; }
.still * { animation: none; }
@keyframes step { 50% { transform: translateX(3px); } }
@keyframes wave { 50% { transform: rotate(-24deg); } }
@keyframes lick { 50% { transform: translate(-2px, 2px); } }
</style>
