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
  if (effect === 'Dissolve') {
    ctx.globalAlpha = t
    draw(to)
  } else if (effect === 'Page Flip') {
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
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  function stop() {
    if (!frame) return
    cancelAnimationFrame(frame)
    frame = 0
    present(null)
  }
  function play(
    effect: string,
    previous: HTMLImageElement,
    next: HTMLImageElement,
    reverse: boolean,
  ) {
    if (effect === 'Off' || reduced.matches || !previous?.naturalWidth || !next?.naturalWidth) {
      stop()
      return
    }
    let outgoing: ImageSource = previous
    if (frame) {
      // A second skip starts from the exact intermediate picture on the LCD.
      const copy = canvas.cloneNode() as HTMLCanvasElement
      copy.getContext('2d')!.drawImage(canvas, 0, 0)
      outgoing = copy
      cancelAnimationFrame(frame)
    }
    const start = performance.now()
    function animate(now: number) {
      const progress = Math.min(1, (now - start) / 550)
      if (progress >= 1 || reduced.matches) {
        stop()
        return
      }
      const t = progress * progress * (3 - 2 * progress)
      paint(ctx, effect, reverse ? next : outgoing, reverse ? outgoing : next, reverse ? 1 - t : t)
      texture.needsUpdate = true
      present(texture)
      frame = requestAnimationFrame(animate)
    }
    animate(start)
  }
  return { play, stop }
}
