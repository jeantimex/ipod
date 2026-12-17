import type { MusicSpectrum } from './music-spectrum'
import { mediaUrl, type Song } from './library'

function mix<T>(items: T[]) {
  const copy = items.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function makeMusicQuiz(repaint: () => void, spectrum: MusicSpectrum) {
  const panel = document.createElement('section')
  panel.className = 'lcd-quiz'
  const prompt = document.createElement('div')
  const answers = document.createElement('ol')
  const footer = document.createElement('footer')
  panel.append(prompt, answers, footer)
  const audio = new Audio()
  audio.crossOrigin = 'anonymous'
  const enableSpectrum = spectrum.connect(audio)
  let library: Song[] = [],
    deck: Song[] = [],
    choices: Song[] = []
  let target: Song | undefined
  let phase: 'closed' | 'empty' | 'loading' | 'playing' | 'paused' | 'feedback' | 'error' = 'closed'
  let message = '',
    score = 0,
    correct = 0,
    rounds = 0,
    index = 0
  let offset = 0,
    duration = 12,
    available = 100,
    eliminated = 0
  let nextTimer: number | undefined
  let generation = 0
  function render() {
    prompt.textContent = message
    answers.replaceChildren(
      ...choices.map((song, i) => {
        const row = document.createElement('li')
        row.textContent = song.title
        row.classList.toggle('selected', i === index)
        return row
      }),
    )
    footer.textContent = `Score: ${score}     ${correct}/${rounds}`
    return [message, choices[index]?.title, footer.textContent].filter(Boolean).join(', ')
  }
  function finish(hit: boolean) {
    if (phase !== 'playing') return
    phase = 'feedback'
    audio.pause()
    rounds++
    if (hit) {
      correct++
      score += available
    }
    message = hit ? `Correct! +${available}` : `Answer: ${target!.title}`
    repaint()
    nextTimer = window.setTimeout(round, 1500)
  }
  function fail() {
    phase = 'error'
    audio.pause()
    choices = []
    message = 'Clip unavailable. Press Center to try again.'
    repaint()
  }
  function play() {
    void enableSpectrum()
    const token = generation
    void audio.play().catch((error: Error) => {
      if (token === generation && error.name !== 'AbortError') fail()
    })
  }
  function round() {
    generation++
    if (library.length < 2) {
      phase = 'empty'
      choices = []
      message = 'Add at least two songs to play.'
      repaint()
      return
    }
    if (!deck.length) deck = mix(library)
    target = deck.pop()!
    choices = mix([target, ...mix(library.filter((song) => song !== target)).slice(0, 4)])
    index = eliminated = offset = 0
    available = 100
    phase = 'loading'
    message = 'Loading clip…'
    audio.src = target.previewUrl ?? mediaUrl(target.file)
    play()
    repaint()
  }
  audio.onloadedmetadata = () => {
    if (phase !== 'loading') return
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
      fail()
      return
    }
    duration = Math.min(12, audio.duration)
    offset = Math.random() * Math.max(0, audio.duration - duration)
    audio.currentTime = offset
  }
  audio.onplaying = () => {
    if (phase !== 'loading') return
    phase = 'playing'
    message = 'Name that tune'
    repaint()
  }
  // Use media time so pauses and buffering never cost the player points.
  audio.ontimeupdate = () => {
    if (phase !== 'playing') return
    const fraction = Math.max(0, (audio.currentTime - offset) / duration)
    if (fraction >= 1) {
      finish(false)
      return
    }
    available = Math.max(1, Math.ceil(100 * (1 - fraction)))
    if (Math.floor(fraction * 5) > eliminated && choices.length > 1) {
      eliminated++
      const selected = choices[index]
      choices.splice(choices.indexOf(mix(choices.filter((song) => song !== target))[0]), 1)
      index = choices.includes(selected)
        ? choices.indexOf(selected)
        : Math.min(index, choices.length - 1)
      repaint()
    }
  }
  audio.onended = () => finish(false)
  audio.onerror = () => {
    if (phase === 'loading' || phase === 'playing' || phase === 'paused') fail()
  }
  function toggle() {
    if (phase === 'playing') {
      phase = 'paused'
      audio.pause()
      message = 'Paused'
      repaint()
    } else if (phase === 'paused') {
      phase = 'loading'
      message = 'Resuming…'
      play()
      repaint()
    }
  }
  return {
    panel,
    render,
    toggle,
    open(songs: Song[], volume: number) {
      library = [
        ...new Map(
          songs
            .filter((s) => s.kind !== 'audiobook')
            .map((s) => [s.title.trim().toLocaleLowerCase(), s]),
        ).values(),
      ]
      deck = []
      score = correct = rounds = 0
      audio.volume = volume
      round()
    },
    updateLibrary(songs: Song[], volume: number) {
      if (phase === 'empty') this.open(songs, volume)
    },
    turn(delta: number) {
      if (phase === 'playing') {
        index = Math.min(choices.length - 1, Math.max(0, index + delta))
        repaint()
      }
    },
    select() {
      if (phase === 'playing') finish(choices[index] === target)
      else if (phase === 'paused') toggle()
      else if (phase === 'error') round()
    },
    close() {
      generation++
      phase = 'closed'
      clearTimeout(nextTimer)
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    },
  }
}
