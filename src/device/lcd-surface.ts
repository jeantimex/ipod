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
  let pendingDirection: 'forward' | 'back' | 'flip' | 'unflip' | undefined
  let animation = 0
  let hasFrame = false
  let splitLayout = false,
    splitFrame = false
  function publish() {
    texture.needsUpdate = true
    onPaint()
  }
  function updated() {
    const direction = pendingDirection
    const slideList = splitFrame && splitLayout
    const changeLayout = splitFrame !== splitLayout
    splitFrame = splitLayout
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
    const header =
      changeLayout && (direction === 'forward' || direction === 'back')
        ? 0
        : root.querySelector('header')!.offsetHeight
    const rowsHeight = height - header
    if (direction === 'flip' || direction === 'unflip') {
      // Turn only the selected sleeve. Its reverse expands to the inset track list.
      const opening = direction === 'flip'
      const sleeve = opening ? outgoing : canvas
      const tracks = opening ? canvas : outgoing
      function flip(now: number) {
        const t = motion.matches ? 1 : Math.min(1, (now - start) / 320)
        const progress = opening ? t : 1 - t
        const scale = Math.cos(Math.PI * progress)
        if (t === 1) frameCtx.drawImage(opening ? tracks : sleeve, 0, 0)
        else {
          const w = Math.round((scale > 0 ? 256 : 512) * Math.abs(scale))
          frameCtx.drawImage(sleeve, 0, 0)
          frameCtx.fillStyle = '#f5f8fa'
          frameCtx.fillRect(192, 80, 256, 256)
          if (w && scale > 0)
            frameCtx.drawImage(sleeve, 192, 80, 256, 256, (width - w) / 2, 80, w, 256)
          if (w && scale < 0) {
            const h = Math.round(256 - 168 * scale)
            frameCtx.drawImage(
              tracks,
              64,
              56,
              512,
              424,
              (width - w) / 2,
              Math.round(80 + 24 * scale),
              w,
              h,
            )
          }
        }
        publish()
        animation = t < 1 ? requestAnimationFrame(flip) : 0
      }
      flip(start)
      return
    }
    const sign = direction === 'forward' ? 1 : -1
    // Split menus slide below the left title bar. The right pane stays anchored.
    const slideWidth = slideList ? width / 2 : width
    function slide(now: number) {
      const t = motion.matches ? 1 : Math.min(1, (now - start) / 180)
      const shift = sign * Math.round(slideWidth * t * (2 - t))
      if (slideList)
        frameCtx.drawImage(
          canvas,
          slideWidth,
          0,
          slideWidth,
          height,
          slideWidth,
          0,
          slideWidth,
          height,
        )
      if (header) frameCtx.drawImage(canvas, 0, 0, slideWidth, header, 0, 0, slideWidth, header)
      frameCtx.save()
      frameCtx.beginPath()
      frameCtx.rect(0, header, slideWidth, rowsHeight)
      frameCtx.clip()
      frameCtx.drawImage(
        outgoing,
        0,
        header,
        slideWidth,
        rowsHeight,
        -shift,
        header,
        slideWidth,
        rowsHeight,
      )
      frameCtx.drawImage(
        canvas,
        0,
        header,
        slideWidth,
        rowsHeight,
        sign * slideWidth - shift,
        header,
        slideWidth,
        rowsHeight,
      )
      frameCtx.restore()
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
  let custom: ((ctx: CanvasRenderingContext2D) => void) | undefined
  function requestPaint(direction?: typeof pendingDirection) {
    if (direction) pendingDirection = direction
    revision++
    if (custom) {
      directRevision = revision
      paintedHeader = ''
      ctx.save()
      ctx.scale(2, 2)
      custom(ctx)
      ctx.restore()
      updated()
      return
    }
    if (native) canvas.requestPaint!()
    else void fallback()
  }
  if (native) {
    let painted = -1
    canvas.append(root)
    canvas.addEventListener('paint', () => {
      if (!native || custom || painted === revision) return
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
    setRenderer(render?: typeof custom, layout: 'full' | 'split' = 'full') {
      splitLayout = layout === 'split'
      custom = render
    },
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
