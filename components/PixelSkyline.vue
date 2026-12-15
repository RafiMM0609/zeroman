<template>
  <div class="skyline" aria-hidden="true" :class="section">
    <svg viewBox="0 0 320 140" preserveAspectRatio="xMaxYMid slice" shape-rendering="crispEdges">
      <defs>
        <pattern id="windows" width="9" height="12" patternUnits="userSpaceOnUse">
          <rect width="9" height="12" fill="#151333"/>
          <path fill="#ffad76" d="M1 1h2v1H1zM5 6h2v1H5zM1 8h2v1H1z"/>
          <path fill="#705384" d="M5 1h2v2H5zM1 4h2v2H1zM5 10h2v1H5z"/>
        </pattern>
      </defs>
      <path v-for="i in 62" :key="i" :transform="'translate(' + (i*73%319) + ' ' + (i*i*17%85) + ')'"
        fill="#fff1c5" :d="i%11 ? 'M0 0h.6v.6H0z' : 'M0 -2h1v4H0zM-1 0h3v1h-3z'"/>
      <path fill="#ffedba" d="M218 33h14v2h4v3h3v4h2v14h-2v4h-3v3h-4v2h-14v-2h-4v-3h-3v-4h-2V42h2v-4h3v-3h4z"/>
      <path fill="#ffaaa2" opacity=".7" d="M146 50h18v-3h9v-2h11v3h6v2h17v2h-61zM235 30h25v-2h9v-3h14v2h6v2h21v2h-75zM198 58h37v1h-37z"/>
      <path fill="#4b336b" d="M0 100V76h161l22-14 9 4 21 11 25-7 33-19 19 12 30-7v48z"/>
      <path fill="#2d2256" d="M0 107V84h153l52-12 26 10 37-15 52 9v31z"/>
      <g v-for="n in 35" :key="'b'+n" :transform="'translate(' + (n*9) + ' ' + (72+n*n*11%24) + ')'">
        <path fill="#151333" d="M1 0v-3h3v-5h1v5h3v3z"/>
        <rect width="8" height="59" fill="url(#windows)"/>
      </g>
      <path fill="#090a22" d="M0 140v-32h153v-8h18v7h27V97h12v6h24v-9h11v-5h4v-8h1v8h9v5h20V79h22v11h19v50z"/>
      <path fill="none" stroke="#090a22" stroke-width="1" d="M200 26Q261 63 295 26L320 37M158 0Q252 78 295 33l25 11"/>
      <path fill="#090a22" d="M293 19h3v75h-3zM283 24h24v2h-24zM286 31h17v2h-17zM288 21h2v4h-2zM301 21h2v4h-2z"/>
    </svg>
  </div>
</template>

<script setup>
const route = useRoute()
const section = computed(() => route.path.split('/')[1])
</script>

<style scoped>
.skyline {
  position: absolute; inset: 0 0 auto auto; width: min(100%, 1040px); height: 420px;
  pointer-events: none; overflow: hidden;
  background: linear-gradient(#171649,#694398 33%,#ff8667 52%,#141434 75%);
  mask-image: linear-gradient(to right,transparent 2%,#0002 32%,#000 80%),
              linear-gradient(black 40%, transparent 88%);
  mask-composite: intersect;
}
svg { width: 100%; height: 100%; }
.blog { filter: hue-rotate(-46deg) brightness(.67); }
.services { filter: hue-rotate(25deg); }
.about { filter: hue-rotate(-18deg) brightness(.84); }
.contact, .geo { filter: hue-rotate(-65deg) brightness(.6); }
@media(max-width: 1100px) { .skyline { opacity: .48; height: 340px; } }
@media(max-width: 700px) { .skyline { height: 225px; opacity: .32; } }
</style>
