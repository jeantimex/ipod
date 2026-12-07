// Live counterpart to the music project's mirrored spectrum: bass at the centre,
// logarithmic bands towards the edges and a short reflection below each bar.
export function bindSpectrum(canvas: HTMLCanvasElement, waveColor: (layer: number) => string) {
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
    // A short time constant smooths live preset changes on the playing track.
    filters.forEach((filter, i) => {
      if (eq[i] !== levels[i]) filter.gain.setTargetAtTime(eq[i], filter.context.currentTime, 0.012)
    })
    if (gain && db !== gainDb)
      gain.gain.setTargetAtTime(10 ** (db / 20), gain.context.currentTime, 0.012)
    levels = eq
    gainDb = db
  }
  const bins = new Uint8Array(1024)
  const heights = new Float32Array(bands)
  const dropMs = 320,
    fadeMs = 220
  let releaseStart: number | undefined
  let previousLeft = ''
  let previousRight = ''
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const playing = new Set<HTMLAudioElement>()
  let frame = 0
  let lastDraw = -Infinity

  function draw(now: number) {
    const elapsed = releaseStart === undefined ? 0 : Math.max(0, now - releaseStart)
    if (releaseStart !== undefined && elapsed >= dropMs + fadeMs) {
      canvas.hidden = true
      releaseStart = undefined
      return
    }
    frame = requestAnimationFrame(draw)
    if (!analyser || !ctx || now - lastDraw < (reducedMotion.matches ? 200 : 32)) return
    lastDraw = now
    if (releaseStart === undefined) analyser.getByteFrequencyData(bins)
    const lift = (1 - Math.min(1, elapsed / dropMs)) ** 2
    const alpha = 1 - Math.max(0, elapsed - dropMs) / fadeMs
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
      if (releaseStart === undefined) {
        let peak = 0
        for (let j = edges[i]; j < edges[i + 1]; j++) peak = Math.max(peak, bins[j])
        heights[i] = (peak / 255) ** 2 * (baseline - 3)
      }
      const height = 2 + heights[i] * lift
      const opacity = alpha * Math.min(1, (bands - i) / 6)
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
    if (
      !analyser ||
      document.hidden ||
      (!playing.size && (canvas.hidden || reducedMotion.matches))
    ) {
      releaseStart = undefined
      canvas.hidden = true
      return
    }
    if (playing.size) {
      releaseStart = undefined
      canvas.hidden = false
    } else {
      // Pause and ended can arrive together. Release once from the last audible frame.
      releaseStart ??= performance.now()
    }
    frame = requestAnimationFrame(draw)
  }
  document.addEventListener('visibilitychange', sync)

  // Start from the Play gesture. Attach the media element only after the context
  // runs, so browsers that block Web Audio can still use ordinary MP3 playback.
  function connect(audio: HTMLAudioElement, equalize = false) {
    let connected = false
    audio.addEventListener('playing', () => {
      playing.add(audio)
      sync()
    })
    for (const event of ['pause', 'waiting', 'ended', 'emptied', 'error']) {
      audio.addEventListener(event, () => {
        playing.delete(audio)
        sync()
      })
    }
    return async function enable() {
      if (!ctx || !window.AudioContext) return
      try {
        context ??= new AudioContext()
        if (context.state !== 'running') await context.resume()
        if (connected) return
        if (!analyser) {
          const node = context.createAnalyser()
          node.fftSize = bins.length * 2
          node.smoothingTimeConstant = 0.78
          for (let i = 0; i <= bands; i++) {
            const hz = 40 * (14000 / 40) ** (i / bands)
            edges[i] = Math.min(
              bins.length,
              Math.max(
                i ? edges[i - 1] + 1 : 1,
                Math.round((hz * node.fftSize) / context.sampleRate),
              ),
            )
          }
          node.connect(context.destination)
          analyser = node
        }
        let output: AudioNode = context.createMediaElementSource(audio)
        if (equalize) {
          filters = [160, 1100, 4500].map((frequency, i) => {
            const filter = context!.createBiquadFilter()
            filter.type = (['lowshelf', 'peaking', 'highshelf'] as const)[i]
            filter.frequency.value = frequency
            filter.gain.value = levels[i]
            output.connect(filter)
            output = filter
            return filter
          })
          gain = context.createGain()
          gain.gain.value = 10 ** (gainDb / 20)
          output.connect(gain)
          output = gain
        }
        output.connect(analyser)
        connected = true
        sync()
      } catch {
        sync()
      }
    }
  }
  return { connect, configure }
}

export type MusicSpectrum = ReturnType<typeof bindSpectrum>
