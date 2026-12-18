import { body } from './case-geometry'
import { classic, original } from '../model'
import { appleMark } from './apple-mark'
import * as T from 'three'
import rearMarks from '../assets/rear-marks.svg?raw'
import signature from '../assets/steve-jobs-signature.svg?raw'
import { drawU2Artwork } from './u2-engraving'

export const u2SteelColor = 0x42454a

// Proportions traced from the supplied straight-on rear photograph.
export function finishRearShell(shell: T.Mesh, steel: T.MeshStandardMaterial) {
  const positions = shell.geometry.getAttribute('position'),
    uv: number[] = []
  for (let i = 0; i < positions.count; i++)
    uv.push(0.5 - positions.getX(i) / body.width, 0.5 + positions.getY(i) / body.height)
  shell.geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  const standardTexture = makeRearTexture(false)
  const u2Texture = original || classic ? standardTexture : makeRearTexture(true)
  function applyTexture({ pbr, normal, tone }: ReturnType<typeof makeRearTexture>) {
    steel.roughnessMap = pbr
    steel.metalnessMap = pbr
    steel.normalMap = normal
    steel.normalScale.set(1, 1)
    steel.map = tone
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
  const width = 1220
  const height = 2080
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const c = canvas.getContext('2d', { willReadFrequently: true })!
  c.scale(2, 2)
  if (u2) {
    drawU2Artwork(c)
  } else {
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
    if (original) {
      c.font = '13px Arial'
      c.fillText('Designed by Apple in California   Model No. M8541', 305, 920)
      c.fillText('© 2001 Apple Computer, Inc.', 305, 940)
    } else {
      c.lineWidth = 3.2
      c.beginPath()
      c.roundRect(251, 809, 108, 49, 7)
      c.stroke()
      c.font = 'bold 30px Arial'
      c.fillText(classic ? '80GB' : '30GB', 305, 845)
      c.font = '10px Arial'
      c.fillText(
        classic
          ? 'Designed by Apple in California   Assembled in China   Model No.: A1238'
          : 'Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065',
        305,
        903,
        451,
      )
      c.fillText(
        classic
          ? 'TM and \u00a9 2007 Apple Inc. All rights reserved.'
          : 'Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.',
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
    }
  }

  // Keep the autograph between the U2 badge and the capacity mark on black chrome.
  c.save()
  c.fillStyle = '#fff'
  c.translate(305, u2 ? 761 : 704)
  c.scale(1.65, 1.65)
  c.translate(-115.405 / 2, -32.127 / 2)
  const autograph = new DOMParser().parseFromString(signature, 'image/svg+xml')
  autograph.querySelectorAll('path').forEach((path) => c.fill(new Path2D(path.getAttribute('d')!)))
  c.restore()

  const total = width * height
  const source = c.getImageData(0, 0, width, height).data
  const coverage = new Float32Array(total)
  for (let i = 0; i < total; i++) coverage[i] = source[i * 4 + 3] / 255

  // Smooth the coverage mask once to form a micro-bevel profile around each laser cut.
  const bevel = new Float32Array(total)
  for (let y = 1; y < height - 1; y++) {
    const row = y * width
    for (let x = 1; x < width - 1; x++) {
      const idx = row + x
      const center = coverage[idx]
      if (
        center === 0 &&
        coverage[idx - 1] === 0 &&
        coverage[idx + 1] === 0 &&
        coverage[idx - width] === 0 &&
        coverage[idx + width] === 0
      )
        continue
      bevel[idx] =
        (center * 4 +
          (coverage[idx - 1] + coverage[idx + 1] + coverage[idx - width] + coverage[idx + width]) *
            2 +
          coverage[idx - width - 1] +
          coverage[idx - width + 1] +
          coverage[idx + width - 1] +
          coverage[idx + width + 1]) /
        16
    }
  }

  // Pack albedo (tone), roughness+metalness (pbr), and tangent-space normals (normal).
  const toneData = new Uint8Array(total * 4)
  const pbrData = new Uint8Array(total * 4)
  const normalData = new Uint8Array(total * 4)

  // Standard: mirror stainless steel (tinted by steel.color) with bright satin-frosted laser etch
  // that flips naturally between light silver (against dark reflections) and pewter (against softboxes).
  // U2: black chrome with a brighter silver etch.
  const baseRgb: [number, number, number] = u2
    ? [u2SteelColor >> 16, (u2SteelColor >> 8) & 255, u2SteelColor & 255]
    : [255, 255, 255]
  const etchRgb: [number, number, number] = u2 ? [216, 220, 223] : [178, 181, 185]
  const mirrorRoughness = u2 ? 37 : 40
  const etchRoughness = u2 ? 112 : 122 // ~0.44 (U2) vs ~0.48 (standard) frosted laser sheen
  const etchMetalness = u2 ? 212 : 184 // ~0.83 exposed steel (U2) vs ~0.72 frosted steel (standard)
  const bevelStrength = u2 ? 0.25 : 0.14
  const grainNormalStrength = u2 ? 0.08 : 0.06

  for (let y = 0; y < height; y++) {
    const row = y * width
    const y0 = y > 0 ? y - 1 : 0
    const y1 = y < height - 1 ? y + 1 : height - 1
    for (let x = 0; x < width; x++) {
      const idx = row + x
      const p = idx * 4
      const cov = coverage[idx]

      // A repeatable fine polish breaks up the perfectly uniform reflection
      // without painting highlights into the colour map.
      let h = Math.imul(x ^ 0x9e3779b1, 0x85ebca6b) ^ Math.imul(y ^ 0xc2b2ae35, 0x27d4eb2d)
      h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d)
      const polish = mirrorRoughness + (h & 7) - 3
      if (cov === 0) {
        toneData[p] = baseRgb[0]
        toneData[p + 1] = baseRgb[1]
        toneData[p + 2] = baseRgb[2]
        toneData[p + 3] = 255
        pbrData[p] = 255
        pbrData[p + 1] = polish
        pbrData[p + 2] = 255
        pbrData[p + 3] = 255
        normalData[p] = 128
        normalData[p + 1] = 128
        normalData[p + 2] = 255
        normalData[p + 3] = 255
        continue
      }

      // Deterministic micro-crystalline laser-ablation grain inside etched regions.
      const g1 = ((h >>> 24) / 255 - 0.5) * 2
      const g2 = (((h >>> 16) & 0xff) / 255 - 0.5) * 2
      const g3 = (((h >>> 8) & 0xff) / 255 - 0.5) * 2

      const grainTone = g1 * 4 * cov

      toneData[p] = Math.max(
        0,
        Math.min(255, Math.round(baseRgb[0] + (etchRgb[0] - baseRgb[0]) * cov + grainTone)),
      )
      toneData[p + 1] = Math.max(
        0,
        Math.min(255, Math.round(baseRgb[1] + (etchRgb[1] - baseRgb[1]) * cov + grainTone)),
      )
      toneData[p + 2] = Math.max(
        0,
        Math.min(255, Math.round(baseRgb[2] + (etchRgb[2] - baseRgb[2]) * cov + grainTone)),
      )
      toneData[p + 3] = 255

      const rough = polish + (etchRoughness - polish) * cov + g2 * 9 * cov
      pbrData[p] = 255
      pbrData[p + 1] = Math.max(0, Math.min(255, Math.round(rough)))
      pbrData[p + 2] = Math.round(255 - (255 - etchMetalness) * cov)
      pbrData[p + 3] = 255

      // Sobel gradient of the recessed laser cut, masked strictly to the etched pixels
      // so the surrounding mirror steel stays optically flat with razor-sharp edges.
      const x0 = x > 0 ? x - 1 : 0
      const x1 = x < width - 1 ? x + 1 : width - 1
      const tl = bevel[y0 * width + x0]
      const tc = bevel[y0 * width + x]
      const tr = bevel[y0 * width + x1]
      const ml = bevel[row + x0]
      const mr = bevel[row + x1]
      const bl = bevel[y1 * width + x0]
      const bc = bevel[y1 * width + x]
      const br = bevel[y1 * width + x1]

      const dBevelDx = (tr + 2 * mr + br - (tl + 2 * ml + bl)) * 0.25
      const dBevelDy = (bl + 2 * bc + br - (tl + 2 * tc + tr)) * 0.25

      let nx = dBevelDx * bevelStrength * cov + g2 * grainNormalStrength * cov
      let ny = dBevelDy * bevelStrength * cov + g3 * grainNormalStrength * cov
      let nz = 1
      const invLen = 1 / Math.hypot(nx, ny, nz)
      nx *= invLen
      ny *= invLen
      nz *= invLen

      normalData[p] = Math.round((nx * 0.5 + 0.5) * 255)
      normalData[p + 1] = Math.round((ny * 0.5 + 0.5) * 255)
      normalData[p + 2] = Math.round((nz * 0.5 + 0.5) * 255)
      normalData[p + 3] = 255
    }
  }

  function makeMap(data: Uint8Array, colorSpace: T.ColorSpace) {
    const tex = new T.DataTexture(data, width, height)
    tex.flipY = true
    tex.colorSpace = colorSpace
    tex.generateMipmaps = true
    tex.minFilter = T.LinearMipmapLinearFilter
    tex.magFilter = T.LinearFilter
    tex.anisotropy = 8
    tex.needsUpdate = true
    return tex
  }

  return {
    pbr: makeMap(pbrData, T.NoColorSpace),
    normal: makeMap(normalData, T.NoColorSpace),
    tone: makeMap(toneData, T.SRGBColorSpace),
  }
}
