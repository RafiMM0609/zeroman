<template>
  <canvas ref="canvas" width="480" height="480" aria-hidden="true" />
</template>
<script setup>
const canvas = ref()
const { time, phase, weather, light, memory } = useVillage()
let frame, observer, ctx, last = 0, clock = 0, visible = false
const visitor = useState('village-visitor', () => false)
let ufo = -30
let ratio = 1
let resize
let flight = -100, meteor = -100, nextFlight = 4, nextMeteor = 14
const points = Array.from({ length: 135 }, () => [Math.random(), Math.random(), Math.random()])
function block(x, y, w, h, color) {
  ctx.fillStyle = color
  ctx.fillRect(Math.floor(x), Math.floor(y), w, h)
}
function paint(t) {
  ctx.clearRect(0, 0, 480, 480)
  const night = phase.value === 'night'
  const sky = weather.value === 'clear'
  const snow = weather.value === 'snow'
  if (visitor.value && !light.value) {
    visitor.value = false
    ufo = t
  }
  if (t-ufo < 10 || visitor.value) {
    const x = light.value ? 260 : 465 - (t-ufo)*40
    const y = 109 + Math.sin(t*3)*9
    block(x-8,y-7,16,7,'#1a1939')
    block(x-6,y-6,11,4,'#85fbf8')
    block(x-15,y,30,4,'#171330')
    for (let i=0;i<4;i++) block(x-11+i*7,y+2,3,2,Math.floor(t*4)%2 ? '#ffa95b' : '#73ffff')
  }
  if (night && sky) {
    for (const [x,y,k] of points) {
      block(50+x*370, y*139, 1+k, 1+k, 'rgba(255,238,207,' + (.5+.4*Math.sin(t*k+20*x)) + ')')
    }
    if (t >= nextMeteor) {
      meteor = t
      nextMeteor = t + 75 + Math.random()*70
      memory.value.meteor = true
    }
    if (t-meteor < 1.2) {
      for (let i=0; i<23; i++) {
        const d = (t-meteor)*140-i
        block(382-d, 49+d*.45, 2, 1, 'rgba(255,230,191,'+(1-i/23)+')')
      }
    }
  }
  if (sky) {
    const progress = (night ? (time.value+5)%24/10 : (time.value-5)/14)
    const x = 148+progress*216
    const y = 151-52*Math.sin(progress*Math.PI)
    const halo = ctx.createRadialGradient(x,y,8,x,y,68)
    halo.addColorStop(0, night ? '#bbe5ff88' : '#ffdc87cf')
    halo.addColorStop(1, '#ff996600')
    block(x-68,y-68,136,136,halo)
    const r = night ? 14 : 20
    for (let i=-r;i<=r;i++) {
      const w = Math.round(Math.sqrt(r*r-i*i) * ratio)
      block(x-w,y+i,w*2,1,night ? '#eaf6ff' : '#ffefab')
    }
  }
  const wind = 1 + .35*Math.sin(t*.3)
  for (let i=0; i<7; i++) {
    const x = (points[i][0]*560+t*(1+i*.2))%560-85
    const y = 45+points[i][1]*98
    const color = sky ? '#ffe1e426' : '#25204850'
    block(x,y,65,3,color)
    block(x+15,y-3,29,3,color)
    block(x+27,y-5,12,2,color)
  }
  if (!night && sky) {
    if (t >= nextFlight) {
      flight = t
      nextFlight = t + 24 + Math.random()*35
    }
    if (t-flight < 13) for (let i=0;i<5;i++) {
      const x = 468-(t-flight)*40+i*12
      const y = 127+Math.sin(t*.7+i)*7+i*4
      const dy = Math.round(Math.sin(t*8+i)*2)
      block(x,y,3,1,'#281b3d')
      block(x-2,y+dy,2,1,'#281b3d')
      block(x+3,y+dy,2,1,'#281b3d')
    }
  }
  if (night || phase.value === 'sunset') {
    for (const [i,[x,y,k]] of points.entries()) {
      if (Math.sin(t*.2+i*13) > (night ? -.6 : .4)) block(60+x*362, 261+y*44, 1+k, 1, '#ffd87c')
      if (sky && i<18) block(80+x*342+Math.sin(t*k)*8, 342-y*66+Math.cos(t*k)*12, 2, 2, 'rgba(255,214,115,'+(.5+.45*Math.sin(t+x*40))+')')
    }
  }
  // A scooter crosses the lane in short bursts, its light reflecting after rain.
  const lane = (t+12)%39
  if (lane < 9) {
    const x = 78+lane*35
    block(x,303,3,3,'#19132d')
    block(x+7,303,3,3,'#19132d')
    block(x,301,10,2,'#ff7643')
    block(x+3,297,3,5,'#161633')
    block(x+4,295,3,2,'#eaa34a')
    block(x+9,301,3,2,'#fff3ad')
    if (weather.value === 'rain') block(x+9,305,2,4,'#ffefa880')
  }
  for (let n=0;n<3;n++) {
    const drift = (t+points[n][1]*32)%32
    if (drift > 8) continue
    const x = 16+drift*32+Math.sin(t*2+n)*14*wind
    const y = 175+drift*27
    block(x,y,5,2,'#c39343')
    block(x+2,y-1,3,1,'#f0be61')
  }
  if (snow || weather.value === 'rain') {
    for (const [x,y,k] of points) {
      const py = (y*480+t*(snow ? 25 : 280)*(k+.8))%480
      const px = (x*480+480-py*.07+(snow ? Math.sin(x*20+t)*wind*9 : 0))%480
      block(px,py,snow ? 2 : 1,snow ? 2 : 5+Math.floor(k*7),snow ? '#fff9' : '#d3edff77')
      if (!snow && py>367 && py<389) block(px,376,4,1,'#ffd7ae99')
    }
  }
}
function animate(now) {
  if (now-last >= 50) {
    clock += Math.min((now-last)/1000,.12)
    last = now
    paint(clock)
  }
  frame = requestAnimationFrame(animate)
}
function refresh() {
  cancelAnimationFrame(frame)
  if (!visible || document.hidden || !ctx) return
  paint(clock)
  last = performance.now()
  if (!light.value) frame = requestAnimationFrame(animate)
}
watch([weather,time,light,visitor], refresh)
onMounted(() => {
  ctx = canvas.value.getContext('2d')
  resize = new ResizeObserver(([{ contentRect }]) => {
    ratio = contentRect.height / (contentRect.width || 1)
    refresh()
  })
  resize.observe(canvas.value)
  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  })
  observer.observe(canvas.value)
  document.addEventListener('visibilitychange', refresh)
})
onBeforeUnmount(() => {
  resize?.disconnect()
  observer?.disconnect()
  cancelAnimationFrame(frame)
  document.removeEventListener('visibilitychange', refresh)
})
</script>
<style scoped>
canvas { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; pointer-events: none; }
</style>
