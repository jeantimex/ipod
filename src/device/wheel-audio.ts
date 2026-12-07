import tickUrl from '../assets/click-wheel.wav'

let context: AudioContext | undefined
let output: GainNode | undefined
let sample: Promise<AudioBuffer> | undefined
let latestTick = 0

function loadSample(audio: AudioContext) {
  sample ??= fetch(tickUrl)
    .then((response) => {
      if (!response.ok) throw new Error(`Click-wheel sound returned HTTP ${response.status}`)
      return response.arrayBuffer()
    })
    .then((data) => audio.decodeAudioData(data))
    .catch((error) => {
      sample = undefined
      throw error
    })
  return sample
}

export async function preloadWheelTick() {
  if (!window.AudioContext) return
  context ??= new AudioContext({ latencyHint: 'interactive' })
  await loadSample(context)
}

export function playWheelTick() {
  const audio = context
  if (!audio) return
  const tick = ++latestTick
  const started = performance.now()
  // Mobile browsers can defer audio until a gesture ends. Drop stale ticks so
  // unlocking the speaker never replays a burst from an earlier wheel gesture.
  void Promise.all([loadSample(audio), audio.state === 'running' ? undefined : audio.resume()])
    .then(([buffer]) => {
      if (tick !== latestTick || performance.now() - started > 150) return
      if (!output) {
        output = audio.createGain()
        output.gain.value = 0.5
        output.connect(audio.destination)
      }
      const source = audio.createBufferSource()
      source.buffer = buffer
      source.connect(output)
      source.start()
    })
    .catch(() => {})
}

export function unlockAlarmAudio() {
  if (!window.AudioContext) return
  context ??= new AudioContext({ latencyHint: 'interactive' })
  if (context.state !== 'running') void context.resume().catch(() => {})
}

export function playAlarmBeep() {
  if (!context || context.state !== 'running') return
  const audio = context
  for (let i = 0; i < 6; i++) {
    const start = audio.currentTime + Math.floor(i / 2) * 0.85 + (i % 2) * 0.21
    const tone = audio.createOscillator()
    const gain = audio.createGain()
    tone.frequency.value = 880
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(0.12, start + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.15)
    tone.connect(gain).connect(audio.destination)
    tone.onended = () => {
      tone.disconnect()
      gain.disconnect()
    }
    tone.start(start)
    tone.stop(start + 0.16)
  }
}
