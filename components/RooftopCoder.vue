<template>
  <svg viewBox="0 0 100 104" shape-rendering="crispEdges" aria-hidden="true" :class="{ still: light }">
    <ellipse cx="55" cy="99" rx="43" ry="4" fill="#190f32" opacity=".78"/>
    <!-- Folded legs and trainers -->
    <path fill="#130e27" d="M22 95v-6h5v-6h-6v-7h-3V65h5v-3h12v4h8v4h19v10h25v14h-6v4H34v-3z"/>
    <path fill="#343052" d="M20 66h4v-2h10v4h7v5h14v11H39v-3h-7v-5H22zM33 88h13v4H33z"/>
    <path fill="#766188" d="M21 66h12v2H23v6h-2zm8 19h2v5h-2z"/>
    <path fill="#bc8664" d="M17 94h13v3h-5v2H12v-3h5z"/>
    <path fill="#191329" d="M17 92h5v-4h6v7H13v-1h4z"/>
    <!-- Laptop with lit screen -->
    <path fill="#0e0c22" d="M3 47h32v4h2v8h3v9h17v5H15v-3h-5v-7H8v-7H5v-6H3z"/>
    <path fill="#655387" d="M6 49h27v4h2v7h2v6H13v-6h-2v-6H8v-3H6z"/>
    <path fill="#252146" d="M9 51h23v3h2v7h2v4H14v-6h-2v-5H9z"/>
    <path fill="#96f4e7" d="M13 53h11v1H13zm4 4h8v1h-8zm2 4h13v1H19z"/>
    <path fill="#f49eca" d="M15 55h5v1h-5zm4 4h10v1H19z"/>
    <path fill="#8683b1" d="M14 68h35v2H14z"/>
    <!-- Neck and face in profile -->
    <path fill="#25132b" d="M44 12h30v23H61v8H47v-7h-5v-7h-3v-4h3v-9h2z"/>
    <path fill="#ffb56f" d="M43 17h10v5h-3v13h-6v-7h-3v-2h2z"/>
    <path fill="#ad5342" d="M48 25h6v5h9v8H49z"/>
    <!-- Hair -->
    <path fill="#151028" d="M38 19v-5h3v-4h6V6h7V3h-3V1h5v3h10V2h3v4h5v3h6v4h-3v4h4v7h-3v5h2v3h-6v3h-8v2h-9v-4h-3v-4h-4v-7h-3v-5h-4v3z"/>
    <path fill="#35264a" d="M43 12h6V8h12V6h5v3h7v3H59v2h-5v-3h-5v4h-6zm23 9h9v-5h2v8h-6v3h-6z"/>
    <path fill="#ff9861" d="M41 10h6V6h6v2h-4v4h-6v4h-2z"/>
    <!-- Jacket -->
    <path fill="#321630" d="M51 37h15v-4h12v3h6v6h4v9h3v16h2v18h-3v9h-6v4H49v-3h-5V79h-7v-7h3v-8h3V47h4v-7h4z"/>
    <path fill="#a43828" d="M49 43h32v5h5v7h3v19h2v8h-3v8h-6v4H50v-9h-4V63h-1V48h4z"/>
    <path fill="#dd5126" d="M49 45h12v8h13v4h7v11h-4v8h4v7H61v-4h-7v-9h-5z"/>
    <path fill="#782431" d="M61 68h4v7h5v4h-5v-2h-4zm-5 17h18v-2h9v3H72v2H56zm24-25h3v9h-3z"/>
    <path fill="#f88b3c" d="M46 42h8v-3h10v-3h13v2h5v5h-7v4h-8v4h-6v-3h-8v-3h-7z"/>
    <path fill="#832331" d="M51 42h11v-2h15v2h-8v3h-8v2h-4v-3h-6zm5 8h5v3h7v-3h7v-3h9v3h-7v3h-6v3H60v-2h-4z"/>
    <g v-if="drinking">
      <path fill="#532033" d="M46 50h9v14h-4v5H40v-3h-5V43h7v12h4z"/>
      <path fill="#f46c2a" d="M47 52h6v11h-5v3h-6v-3h-5V46h4v13h6z"/>
      <path fill="#ffb768" d="M35 40h7v6h-7z"/>
      <path fill="#3b2039" d="M30 31h13v11H32v-4h-3v-5h1z"/>
      <path fill="#f2d4b2" d="M32 32h10v8h-9zM29 34h2v3h-2z"/>
      <path fill="#af593d" d="M33 33h8v2h-8z"/>
    </g>
    <g v-else class="arm">
      <path fill="#42142a" d="M47 49h9v5h4v19h-4v5h-6v3H38v-4h-6V66h9v-9h3v-5h3z"/>
      <path fill="#ed6326" d="M46 52h8v5h2v13h-4v6H40v-3h-5v-5h9v-9h2z"/>
      <path fill="#ffb553" d="M46 51h4v3h-2v8h-2v8H36v-3h7v-9h3z"/>
      <path fill="#ac3523" d="M46 68h7v-3h2v6h-6v3h-6v-2h3z"/>
      <path fill="#ffb980" d="M28 65h8v5h-6v-2h-5v-2h3z"/>
    </g>
    <path fill="#ffe0a0" d="M76 62h2v2h-2zm-5 2h2v2h-2zm2 2h3v2h-3z"/>
  </svg>
</template>
<script setup>
const { light } = useVillage()
const drinking = ref(false)
let timer
function coffeeBreak() {
  drinking.value = !drinking.value && !light.value && !document.hidden
  timer = setTimeout(coffeeBreak, drinking.value ? 2400 : 60000 + Math.random()*55000)
}
onMounted(() => { timer = setTimeout(coffeeBreak, 22000 + Math.random()*20000) })
onBeforeUnmount(() => clearTimeout(timer))
</script>
<style scoped>
svg { position: absolute; width: 29%; bottom: 20.2%; left: 37%; filter: drop-shadow(2px 2px 1px #130d32aa); }
.arm { transform-origin: 50px 52px; animation: type 6.4s steps(2) infinite; }
.still .arm { animation: none; }
@keyframes type {
  4%,12%,20%,28%,50%,60% { transform: rotate(3deg); }
  0%,8%,16%,24%,32%,46%,55%,64%,100% { transform: rotate(0); }
}
</style>
