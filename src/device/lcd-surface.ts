import * as T from 'three'
import { paintList } from './lcd-list-paint'

type DrawableCanvas = HTMLCanvasElement & { requestPaint?: () => void }
type DrawableContext = CanvasRenderingContext2D & {
  drawElementImage?: (
    element: HTMLElement,
    x: number,
    y: number,
    width: number,
    height: number,
  ) => void
}

// Keep one texture for the lifetime of the LCD. Both renderers consume the same HTML.
export function makeLcdSurface(root: HTMLElement, onPaint: () => void) {
  const canvas: DrawableCanvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 480
  canvas.setAttribute('layoutsubtree', '')
  canvas.setAttribute('content', 'drawable')
  root.setAttribute('drawable', '')
  const host = document.createElement('div')
  host.className = 'lcd-source'
  host.setAttribute('aria-hidden', 'true')
  host.append(canvas)
  document.body.append(host)
  const ctx: DrawableContext = canvas.getContext('2d')!
  // Rasterize each HTML state once. Sliding the resulting bitmaps keeps the
  // fallback from having to snapshot the DOM on every frame of a transition.
  const frame = document.createElement('canvas')
  frame.width = canvas.width
  frame.height = canvas.height
  const frameCtx = frame.getContext('2d')!
  const outgoing = frame.cloneNode() as HTMLCanvasElement
  const outgoingCtx = outgoing.getContext('2d')!
  const texture = new T.CanvasTexture(frame)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 8
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let pendingDirection: 'forward' | 'back' | undefined
  let animation = 0
  let hasFrame = false
  function publish() {
    texture.needsUpdate = true
    onPaint()
  }
  function updated() {
    const direction = pendingDirection
    pendingDirection = undefined
    if (!direction && animation && !motion.matches) return // The next frame samples the updated list.
    cancelAnimationFrame(animation)
    animation = 0
    if (!direction || motion.matches || !hasFrame) {
      frameCtx.drawImage(canvas, 0, 0)
      hasFrame = true
      publish()
      return
    }
    // Snapshot what is actually visible so rapid Select/MENU presses can interrupt a slide.
    outgoingCtx.drawImage(frame, 0, 0)
    const start = performance.now()
    const { width, height } = frame
    const header = root.querySelector('header')!.offsetHeight
    const rowsHeight = height - header
    const sign = direction === 'forward' ? 1 : -1
    function slide(now: number) {
      const t = motion.matches ? 1 : Math.min(1, (now - start) / 180)
      const shift = sign * Math.round(width * t * (2 - t))
      frameCtx.drawImage(canvas, 0, 0, width, header, 0, 0, width, header)
      frameCtx.drawImage(outgoing, 0, header, width, rowsHeight, -shift, header, width, rowsHeight)
      frameCtx.drawImage(
        canvas,
        0,
        header,
        width,
        rowsHeight,
        sign * width - shift,
        header,
        width,
        rowsHeight,
      )
      publish()
      animation = t < 1 ? requestAnimationFrame(slide) : 0
    }
    slide(start)
  }
  let native = Boolean(ctx.drawElementImage && canvas.requestPaint)
  let revision = 0,
    painting = false
  const header = root.querySelector('header')!
  let paintedHeader = ''
  let directRevision = -1
  async function fallback() {
    if (painting) return
    painting = true
    try {
      const { default: snapshot } = await import('html2canvas')
      let painted: number
      do {
        painted = revision
        const image = await snapshot(root, {
          useCORS: true,
          scale: 1,
          width: 640,
          height: 480,
          logging: false,
          ignoreElements: (el) =>
            el.tagName === 'CANVAS' || el.tagName === 'MAIN' || el.id === 'startup',
        })
        if (painted === revision) {
          ctx.drawImage(image, 0, 0)
          paintedHeader = header.outerHTML
          updated()
        }
      } while (painted !== revision && directRevision !== revision)
    } finally {
      painting = false
    }
  }
  function requestPaint(direction?: 'forward' | 'back') {
    if (direction) pendingDirection = direction
    revision++
    if (native) canvas.requestPaint!()
    else void fallback()
  }
  if (native) {
    let painted = -1
    canvas.append(root)
    canvas.addEventListener('paint', () => {
      if (!native || painted === revision) return
      try {
        ctx.drawElementImage!(root, 0, 0, 640, 480)
        painted = revision
        updated()
      } catch {
        native = false
        host.append(root)
        requestPaint()
      }
    })
  } else host.append(root)
  return {
    texture,
    requestPaint,
    paintSelection(list: HTMLElement, track: HTMLElement) {
      if (native || !hasFrame || pendingDirection || paintedHeader !== header.outerHTML) {
        requestPaint()
        return
      }
      directRevision = ++revision
      paintList(ctx, list, track)
      updated()
    },
    get paintingSnapshot() {
      return painting
    },
  }
}
