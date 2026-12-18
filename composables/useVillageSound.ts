// Synthesize a filtered noise bed and occasional two-note calls without downloading audio.
export function useVillageSound() {
  const { sound, weather, phase } = useVillage()
  let audio: AudioContext | undefined
  let timer: ReturnType<typeof setTimeout>
  let filter: BiquadFilterNode
  let volume: GainNode
  const tune = () => {
    if (!audio) return
    const wet = weather.value === 'rain'
    filter.frequency.setTargetAtTime(wet ? 2400 : 460, audio.currentTime, 0.3)
    volume.gain.setTargetAtTime(wet ? 0.09 : 0.045, audio.currentTime, 0.4)
  }
  const call = () => {
    if (!audio) return
    const night = phase.value === 'night'
    if (!document.hidden && weather.value === 'clear') {
      const pitch = (night ? 3400 : 1450) + Math.random() * 350
      for (const offset of [0, night ? 0.09 : 0.22]) {
        const start = audio.currentTime + offset
        const end = start + (night ? 0.06 : 0.17)
        const osc = audio.createOscillator()
        const gain = audio.createGain()
        osc.frequency.setValueAtTime(pitch, start)
        osc.frequency.exponentialRampToValueAtTime(pitch * (night ? 1.04 : 1.45), end)
        gain.gain.setValueAtTime(0, start)
        gain.gain.linearRampToValueAtTime(0.012, start + 0.025)
        gain.gain.linearRampToValueAtTime(0, end)
        osc.connect(gain).connect(audio.destination)
        osc.start(start)
        osc.stop(end)
      }
    }
    timer = setTimeout(call, 3500 + Math.random() * 8000)
  }
  const stop = () => {
    clearTimeout(timer)
    const ctx = audio
    const gain = volume
    audio = undefined
    sound.value = false
    if (!ctx) return
    try {
      gain?.gain.setTargetAtTime(0, ctx.currentTime, 0.025)
      setTimeout(() => { void ctx.close() }, 90)
    } catch {
      void ctx.close()
    }
  }
  function toggleSound() {
    if (audio) return stop()
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    try {
      const ctx = new AudioCtx()
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.loop = true
      filter = ctx.createBiquadFilter()
      volume = ctx.createGain()
      volume.gain.value = 0
      source.connect(filter).connect(volume).connect(ctx.destination)
      audio = ctx
      tune()
      source.start()
      void ctx.resume()
      sound.value = true
      call()
    } catch {
      stop()
    }
  }
  const visibility = () => document.hidden ? audio?.suspend() : audio?.resume()
  onMounted(() => document.addEventListener('visibilitychange', visibility))
  onUnmounted(() => {
    document.removeEventListener('visibilitychange', visibility)
    stop()
  })
  watch(weather, tune)
  return { toggleSound }
}
