import { appleMark } from './apple-mark'
import * as T from 'three'
import rearMarks from '../assets/rear-marks.svg?raw'
import signature from '../assets/steve-jobs-signature.svg?raw'

// Proportions traced from the supplied straight-on rear photograph.
export function finishRearShell(shell: T.Mesh, steel: T.MeshStandardMaterial) {
  const canvas = document.createElement('canvas')
  canvas.width = 1220
  canvas.height = 2080
  const c = canvas.getContext('2d', { willReadFrequently: true })!
  c.scale(2, 2)
  // The alpha channel records coverage, including subpixel strokes in the fine print.
  c.fillStyle = c.strokeStyle = '#fff'
  c.save()
  c.translate(253, 358)
  c.scale(4.45, 4.45)
  c.fill(appleMark)
  c.restore()
  c.textAlign = 'center'
  c.font = '500 79px Arial'
  c.fillText('iPod', 305, 599, 153)
  // Center the custom engraving in the gap above the capacity badge.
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
    // Use coverage here so even the thinnest lettering scatters a little light.
    pixels[i + 1] = 12 + 43 * coverage
    pixels[i + 2] = 255 - 27 * coverage
  }
  for (let a = 3; a < pixels.length; a += 4) pixels[a] = 255
  c.putImageData(image, 0, 0)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.NoColorSpace
  texture.anisotropy = 8
  const positions = shell.geometry.getAttribute('position'),
    uv: number[] = []
  for (let i = 0; i < positions.count; i++)
    uv.push(0.5 - positions.getX(i) / 6.1, 0.5 + positions.getY(i) / 10.4)
  shell.geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  steel.roughness = 1
  steel.roughnessMap = texture
  steel.metalnessMap = texture
  steel.bumpMap = texture
  // Three.js scales the screen-space height gradient here. A fraction of a full
  // normal tilt lets the bevel reflect the studio strip while the flat steel stays smooth.
  steel.bumpScale = 0.006
}
