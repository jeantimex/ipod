import { appleMark } from './apple-mark'
import * as T from 'three'
import rearMarks from '../assets/rear-marks.svg?raw'
import signature from '../assets/steve-jobs-signature.svg?raw'

// Proportions traced from the supplied straight-on rear photograph.
export function finishRearShell(shell: T.Mesh, steel: T.MeshStandardMaterial) {
  const positions = shell.geometry.getAttribute('position'),
    uv: number[] = []
  for (let i = 0; i < positions.count; i++)
    uv.push(0.5 - positions.getX(i) / 6.1, 0.5 + positions.getY(i) / 10.4)
  shell.geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  const standardTexture = makeRearTexture(false)
  const u2Texture = makeRearTexture(true)
  function applyTexture({ relief, tone }: ReturnType<typeof makeRearTexture>) {
    steel.roughnessMap = relief
    steel.metalnessMap = relief
    steel.bumpMap = relief
    steel.map = tone ?? null
    steel.needsUpdate = true
  }
  let isU2 = false
  applyTexture(standardTexture)
  return (editionU2: boolean) => {
    if (isU2 === editionU2) return
    isU2 = editionU2
    applyTexture(isU2 ? u2Texture : standardTexture)
  }
}

function makeRearTexture(u2: boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = 1220
  canvas.height = 2080
  const c = canvas.getContext('2d', { willReadFrequently: true })!
  c.scale(2, 2)
  if (u2) {
    // Keep the black edition glossy; its actual silver artwork is a separate decal.
    const image = c.createImageData(canvas.width, canvas.height)
    for (let i = 0; i < image.data.length; i += 4) {
      image.data[i] = 70
      image.data[i + 1] = 0
      image.data[i + 2] = 255
      image.data[i + 3] = 255
    }
    c.putImageData(image, 0, 0)
    const relief = new T.CanvasTexture(canvas)
    relief.colorSpace = T.NoColorSpace
    relief.anisotropy = 8
    return { relief, tone: undefined }
  }
  // The alpha channel records coverage, including subpixel strokes in the fine print.
  c.fillStyle = c.strokeStyle = '#fff'
  c.textAlign = 'center'
  c.save()
  c.translate(253, 358)
  c.scale(4.45, 4.45)
  c.fill(appleMark)
  c.restore()
  c.font = '500 79px Arial'
  c.fillText('iPod', 305, 599, 153)
  // The standard rear edition carries Steve Jobs's small signature above capacity.
  c.save()
  c.translate(305, 704)
  c.scale(1.65, 1.65)
  c.translate(-115.405 / 2, -32.127 / 2)
  const autograph = new DOMParser().parseFromString(signature, 'image/svg+xml')
  autograph.querySelectorAll('path').forEach((path) => c.fill(new Path2D(path.getAttribute('d')!)))
  c.restore()
  c.lineWidth = 3.2
  c.beginPath()
  c.roundRect(251, 809, 108, 49, 7)
  c.stroke()
  c.font = 'bold 30px Arial'
  c.fillText('30GB', 305, 845)
  c.font = '10px Arial'
  c.fillText(
    'Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065',
    305,
    903,
    451,
  )
  c.fillText(
    'Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.',
    305,
    917,
    426,
  )
  const marks = new DOMParser().parseFromString(rearMarks, 'image/svg+xml')
  c.save()
  c.translate(305 - 221 / 2, 930)
  marks.querySelectorAll('path').forEach((outline) => {
    c.fill(new Path2D(outline.getAttribute('d')!), 'evenodd')
  })
  c.restore()
  // A short, rounded shoulder joins the mirror finish to the satin floor of each cut.
  // Pack height, roughness and metalness into the same texture so the edges align.
  const image = c.getImageData(0, 0, canvas.width, canvas.height)
  const pixels = image.data
  const stride = canvas.width * 4
  // Laser etching leaves a frosted grey that scatters light instead of mirroring
  // the room, so the marks hold one tone while the reflections around them change.
  const etched = 0x96
  const toneCanvas = document.createElement('canvas')
  toneCanvas.width = canvas.width
  toneCanvas.height = canvas.height
  const toneCtx = toneCanvas.getContext('2d')!
  const toneImage = toneCtx.createImageData(canvas.width, canvas.height)
  for (let i = 0; i < pixels.length; i += 4) {
    const shade = 255 - (255 - etched) * (pixels[i + 3] / 255)
    toneImage.data[i] = toneImage.data[i + 1] = toneImage.data[i + 2] = shade
    toneImage.data[i + 3] = 255
  }
  toneCtx.putImageData(toneImage, 0, 0)
  const tone = new T.CanvasTexture(toneCanvas)
  tone.colorSpace = T.SRGBColorSpace
  tone.anisotropy = 8
  for (let i = 0; i < pixels.length; i += 4) {
    const a = i + 3
    const coverage = pixels[a] / 255
    let depth = 0
    if (coverage > 0) {
      // Artwork is inset from every canvas edge. The shoulder spans about 0.1 mm.
      const inner =
        Math.min(
          pixels[a - 8],
          pixels[a + 8],
          pixels[a - 2 * stride],
          pixels[a + 2 * stride],
          pixels[a - stride - 4],
          pixels[a - stride + 4],
          pixels[a + stride - 4],
          pixels[a + stride + 4],
        ) / 255
      depth = coverage * 0.4 + inner * 0.6
    }
    pixels[i] = 255 * (1 - depth)
    // Use coverage here so even the thinnest lettering turns matte and non-metallic.
    pixels[i + 1] = 225 * coverage
    pixels[i + 2] = 255 * (1 - coverage)
  }
  for (let a = 3; a < pixels.length; a += 4) pixels[a] = 255
  c.putImageData(image, 0, 0)
  const relief = new T.CanvasTexture(canvas)
  relief.colorSpace = T.NoColorSpace
  relief.anisotropy = 8
  return { relief, tone }
}
