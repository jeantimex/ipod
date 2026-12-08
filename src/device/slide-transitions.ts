import * as T from 'three'

export const photoEffects = [
  'Off',
  'Push Across',
  'Push Down',
  'Wipe Across',
  'Wipe Down',
  'Wipe From Center',
  'Cube Across',
  'Cube Down',
  'Dissolve',
  'Page Flip',
  'Radial',
  'Swirl',
]

const w = 320,
  h = 240
type ImageSource = HTMLCanvasElement | HTMLImageElement

// Blend light intensities so bright details survive the midpoint of a dissolve.
// The tables keep color-space conversions out of the per-frame pixel loop.
const linear = Uint16Array.from({ length: 256 }, (_, i) => {
  const s = i / 255
  return Math.round(4095 * (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4))
})
const srgb = Uint8ClampedArray.from({ length: 4096 }, (_, i) => {
  const l = i / 4095
  return 255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055)
})

function prepareDissolve(from: ImageSource, to: ImageSource) {
  const scratch = document.createElement('canvas')
  scratch.width = w
  scratch.height = h
  const sample = scratch.getContext('2d', { willReadFrequently: true })!
  function pixels(image: ImageSource) {
    sample.drawImage(image, 0, 0, w, h)
    return sample.getImageData(0, 0, w, h).data
  }
  const a = pixels(from),
    b = pixels(to)
  const output = new ImageData(w, h)
  output.data.fill(255)
  return (ctx: CanvasRenderingContext2D, t: number) => {
    for (let i = 0; i < a.length; i += 4) {
      for (let channel = i; channel < i + 3; channel++) {
        const start = linear[a[channel]]
        output.data[channel] = srgb[Math.round(start + (linear[b[channel]] - start) * t)]
      }
    }
    ctx.putImageData(output, 0, 0)
  }
}

// Project each narrow strip of a photo onto a rotating cube face. Its width
// and height come from the same perspective divide, keeping the shared edge aligned.
function cubeFace(
  ctx: CanvasRenderingContext2D,
  image: ImageSource,
  angle: number,
  vertical: boolean,
) {
  const size = vertical ? h : w,
    cross = vertical ? w : h
  const sin = Math.sin(angle),
    cos = Math.cos(angle)
  if (cos < 0.0001) return
  const project = (u: number) => {
    const x = (u - 0.5) * size,
      radius = size / 2
    const depth = 1 / (1.6 - 0.6 * (cos - (x / radius) * sin))
    return { pos: size / 2 + (x * cos + radius * sin) * depth, extent: cross * depth }
  }
  let prev = project(0)
  const n = Math.ceil(size / 2)
  for (let i = 0; i < n; i++) {
    const next = project((i + 1) / n)
    const width = next.pos - prev.pos
    if (width > 0) {
      const top = (cross - prev.extent) / 2
      if (vertical)
        ctx.drawImage(
          image,
          0,
          (i * image.height) / n,
          image.width,
          image.height / n,
          top,
          prev.pos,
          prev.extent,
          width + 0.6,
        )
      else
        ctx.drawImage(
          image,
          (i * image.width) / n,
          0,
          image.width / n,
          image.height,
          prev.pos,
          top,
          width + 0.6,
          prev.extent,
        )
    }
    prev = next
  }
}

function paint(
  ctx: CanvasRenderingContext2D,
  effect: string,
  from: ImageSource,
  to: ImageSource,
  t: number,
) {
  const draw = (img: ImageSource, x = 0, y = 0) => ctx.drawImage(img, x, y, w, h)
  if (effect.startsWith('Cube')) {
    ctx.fillStyle = '#08090a'
    ctx.fillRect(0, 0, w, h)
    const angle = (t * Math.PI) / 2,
      down = effect === 'Cube Down'
    const sign = down ? -1 : 1
    cubeFace(ctx, from, -angle * sign, down)
    cubeFace(ctx, to, (Math.PI / 2 - angle) * sign, down)
    return
  }
  if (effect.startsWith('Push')) {
    const x = effect === 'Push Across' ? w : 0,
      y = x ? 0 : -h
    draw(from, -x * t, -y * t)
    draw(to, x * (1 - t), y * (1 - t))
    return
  }
  draw(from)
  ctx.save()
  if (effect === 'Page Flip') {
    // The free edge bends back over the outgoing photo and exposes the next page.
    draw(to)
    const edge = w * (1 - t),
      curl = Math.sin(t * Math.PI) * 54
    if (edge > 0) ctx.drawImage(from, 0, 0, (from.width * edge) / w, from.height, 0, 0, edge, h)
    if (curl > 0.1) {
      ctx.beginPath()
      ctx.moveTo(edge, 0)
      ctx.quadraticCurveTo(edge - curl * 0.45, h * 0.5, edge - curl, h)
      ctx.quadraticCurveTo(edge + curl * 0.25, h * 0.58, edge, 0)
      ctx.clip()
      const paper = ctx.createLinearGradient(edge - curl, 0, edge + curl * 0.1, 0)
      paper.addColorStop(0, '#697480')
      paper.addColorStop(0.55, '#eff1f3')
      paper.addColorStop(1, '#a3abb3')
      ctx.fillStyle = paper
      ctx.fillRect(edge - curl, 0, curl * 1.2, h)
    }
  } else {
    ctx.beginPath()
    if (effect === 'Wipe Across') ctx.rect(0, 0, w * t, h)
    else if (effect === 'Wipe Down') ctx.rect(0, 0, w, h * t)
    else if (effect === 'Wipe From Center')
      ctx.rect((w * (1 - t)) / 2, (h * (1 - t)) / 2, w * t, h * t)
    else {
      const radius = Math.hypot(w, h) / 2 + 2,
        start = -Math.PI / 2,
        sweep = 2 * Math.PI * t
      // For Swirl both sides of the reveal twist progressively with radius.
      const twist = effect === 'Swirl' ? Math.PI * 1.5 : 0
      const steps = twist ? 64 : 1
      const point = (f: number, offset: number) =>
        ctx.lineTo(
          w / 2 + radius * f * Math.cos(start + twist * f + offset),
          h / 2 + radius * f * Math.sin(start + twist * f + offset),
        )
      ctx.moveTo(w / 2, h / 2)
      for (let i = 1; i <= steps; i++) point(i / steps, 0)
      ctx.arc(w / 2, h / 2, radius, start + twist, start + twist + sweep)
      for (let i = steps; i >= 0; i--) point(i / steps, sweep)
      ctx.closePath()
    }
    ctx.clip()
    draw(to)
  }
  ctx.restore()
}

export function makeSlideTransitions(present: (texture: T.Texture | null) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.generateMipmaps = false
  texture.minFilter = T.LinearFilter
  let revision = 0
  let frame = 0
  function stop() {
    revision++
    if (!frame) return
    cancelAnimationFrame(frame)
    frame = 0
    present(null)
  }
  async function play(
    effect: string,
    previous: HTMLImageElement,
    next: HTMLImageElement,
    reverse: boolean,
  ) {
    if (effect === 'Off') {
      stop()
      return
    }
    const request = ++revision
    try {
      await Promise.all([previous.decode(), next.decode()])
    } catch {
      if (request === revision) stop()
      return
    }
    if (request !== revision) return
    let outgoing: ImageSource = previous
    if (frame) {
      // A second skip starts from the exact intermediate picture on the LCD.
      const copy = canvas.cloneNode() as HTMLCanvasElement
      copy.getContext('2d')!.drawImage(canvas, 0, 0)
      outgoing = copy
      cancelAnimationFrame(frame)
    }
    const dissolve = effect === 'Dissolve' ? prepareDissolve(outgoing, next) : undefined
    const duration = dissolve ? 950 : 550
    let last = performance.now()
    let elapsed = 0
    function animate(now: number) {
      // A slow GPU frame should not jump straight from the first photo to the last.
      elapsed += Math.min(80, Math.max(0, now - last))
      last = now
      const progress = Math.min(1, elapsed / duration)
      if (progress >= 1) {
        // A later skip may already be waiting for its images to decode.
        frame = 0
        present(null)
        return
      }
      const t = progress * progress * (3 - 2 * progress)
      if (dissolve) dissolve(ctx, t)
      else
        paint(
          ctx,
          effect,
          reverse ? next : outgoing,
          reverse ? outgoing : next,
          reverse ? 1 - t : t,
        )
      texture.needsUpdate = true
      present(texture)
      frame = requestAnimationFrame(animate)
    }
    animate(last)
  }
  return { play, stop }
}
