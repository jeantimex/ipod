import tickUrl from '../assets/click-wheel.wav'

let context: AudioContext | undefined
let output: GainNode | undefined
let sample: Promise<AudioBuffer> | undefined
let latestTick = 0

export function playWheelTick() {
  if (!window.AudioContext) return
  const audio = (context ??= new AudioContext({ latencyHint: 'interactive' }))
  const tick = ++latestTick
  const started = performance.now()
  sample ??= fetch(tickUrl)
    .then((response) => response.arrayBuffer())
    .then((data) => audio.decodeAudioData(data))

  // Mobile browsers can defer audio until a gesture ends. Drop stale ticks so
  // unlocking the speaker never replays a burst from an earlier wheel gesture.
  void Promise.all([sample, audio.state === 'running' ? undefined : audio.resume()])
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
    .catch(() => {
      sample = undefined
    })
}
