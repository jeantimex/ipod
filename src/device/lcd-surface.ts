import * as T from 'three'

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
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 8
  function updated() {
    texture.needsUpdate = true
    onPaint()
  }
  let native = Boolean(ctx.drawElementImage && canvas.requestPaint)
  let revision = 0,
    painting = false
  async function fallback() {
    if (painting) return
    painting = true
    try {
      const { default: snapshot } = await import('html2canvas')
      let painted: number
      do {
        painted = revision
        const image = await snapshot(root, {
          scale: 1,
          width: 640,
          height: 480,
          logging: false,
          ignoreElements: (el) =>
            el.tagName === 'CANVAS' || el.tagName === 'MAIN' || el.id === 'startup',
        })
        if (painted === revision) {
          ctx.drawImage(image, 0, 0)
          updated()
        }
      } while (painted !== revision)
    } finally {
      painting = false
    }
  }
  function requestPaint() {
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
  return { texture, requestPaint }
}
