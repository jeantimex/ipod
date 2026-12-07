// Live counterpart to the music project's mirrored spectrum: bass at the centre,
// logarithmic bands towards the edges and a short reflection below each bar.
export function bindSpectrum(
  audio: HTMLAudioElement,
  canvas: HTMLCanvasElement,
  waveColor: (layer: number) => string,
) {
  const ctx = canvas.getContext('2d')
  const bands = 48
  const edges = new Uint16Array(bands + 1)
  let context: AudioContext | undefined
  let analyser: AnalyserNode | undefined
  let filters: BiquadFilterNode[] = []
  let gain: GainNode | undefined
  let levels: readonly number[] = [0, 0, 0],
    gainDb = 0
  function configure(eq: readonly number[], db: number) {
    levels = eq
    gainDb = db
    filters.forEach((filter, i) => {
      filter.gain.value = eq[i]
    })
    if (gain) gain.gain.value = 10 ** (db / 20)
  }
  const bins = new Uint8Array(1024)
  let previousLeft = ''
  let previousRight = ''
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let playing = false
  let frame = 0
  let lastDraw = -Infinity

  function draw(now: number) {
    frame = requestAnimationFrame(draw)
    if (!analyser || !ctx || now - lastDraw < (reducedMotion.matches ? 200 : 32)) return
    lastDraw = now
    analyser.getByteFrequencyData(bins)
    const half = canvas.width / 2
    const slot = half / bands
    const baseline = canvas.height * 0.8
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const left = waveColor(0),
      right = waveColor(1)
    if (left !== previousLeft || right !== previousRight) {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0)
      gradient.addColorStop(0, left)
      gradient.addColorStop(1, right)
      ctx.fillStyle = gradient
      previousLeft = left
      previousRight = right
    }
    for (let i = 0; i < bands; i++) {
      let peak = 0
      for (let j = edges[i]; j < edges[i + 1]; j++) peak = Math.max(peak, bins[j])
      const height = 2 + (peak / 255) ** 2 * (baseline - 3)
      const opacity = Math.min(1, (bands - i) / 6)
      for (const x of [half + i * slot, half - (i + 1) * slot]) {
        ctx.globalAlpha = opacity
        ctx.fillRect(x + 1, baseline - height, slot - 2, height)
        ctx.globalAlpha = opacity * 0.2
        ctx.fillRect(x + 1, baseline + 2, slot - 2, height * 0.19)
      }
    }
  }
  function sync() {
    cancelAnimationFrame(frame)
    canvas.hidden = !playing || !analyser || document.hidden
    if (!canvas.hidden) frame = requestAnimationFrame(draw)
  }
  audio.addEventListener('playing', () => {
    playing = true
    sync()
  })
  for (const event of ['pause', 'waiting', 'ended', 'emptied', 'error']) {
    audio.addEventListener(event, () => {
      playing = false
      sync()
    })
  }
  document.addEventListener('visibilitychange', sync)

  // Start from the Play gesture. Attach the media element only after the context
  // runs, so browsers that block Web Audio can still use ordinary MP3 playback.
  async function enable() {
    if (!ctx || !window.AudioContext) return
    try {
      context ??= new AudioContext()
      if (context.state !== 'running') await context.resume()
      if (analyser) return
      const node = context.createAnalyser()
      node.fftSize = bins.length * 2
      node.smoothingTimeConstant = 0.78
      for (let i = 0; i <= bands; i++) {
        const hz = 40 * (14000 / 40) ** (i / bands)
        edges[i] = Math.min(
          bins.length,
          Math.max(i ? edges[i - 1] + 1 : 1, Math.round((hz * node.fftSize) / context.sampleRate)),
        )
      }
      node.connect(context.destination)
      let output: AudioNode = context.createMediaElementSource(audio)
      filters = [160, 1100, 4500].map((frequency, i) => {
        const filter = context!.createBiquadFilter()
        filter.type = (['lowshelf', 'peaking', 'highshelf'] as const)[i]
        filter.frequency.value = frequency
        output.connect(filter)
        output = filter
        return filter
      })
      gain = context.createGain()
      configure(levels, gainDb)
      output.connect(gain).connect(node)
      analyser = node
      sync()
    } catch {
      canvas.hidden = true
    }
  }
  return { enable, configure }
}
