import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'

// Front outline scaled from the photographed bezel against the 61 mm case.
// All dimensions are in scene centimetres; hidden depths are visual estimates.
const bezelWidth = 2.36,
  bezelHeight = 0.485,
  corner = 0.092
function outline(w: number, h: number, r: number) {
  const points: T.Vector2[] = []
  for (let side = 0; side < 4; side++) {
    const x = (side === 0 || side === 3 ? 1 : -1) * (w / 2 - r)
    const y = (side < 2 ? 1 : -1) * (h / 2 - r)
    for (let i = 0; i <= 12; i++) {
      const a = ((side + i / 12) * Math.PI) / 2
      points.push(new T.Vector2(x + r * Math.cos(a), y + r * Math.sin(a)))
    }
  }
  return points
}

export function cutDockFace(
  positions: number[],
  normals: number[],
  indices: number[],
  face: number[],
) {
  const quad = face.map((i) => new T.Vector2(positions[3 * i], positions[3 * i + 2]))
  const centerZ = (quad[0].y + quad[2].y) / 2
  const hole = outline(bezelWidth, bezelHeight, corner)
  const map = [...face]
  for (const p of hole) {
    p.y += centerZ
    map.push(positions.length / 3)
    positions.push(p.x, positions[3 * face[0] + 1], p.y)
    normals.push(0, -1, 0)
  }
  for (const tri of T.ShapeUtils.triangulateShape(quad, [hole]))
    indices.push(...tri.map((i) => map[i]))
}

type Profile = [width: number, height: number, radius: number, depth: number]
function surround(profiles: Profile[], material: T.Material, cavity = false) {
  const positions: number[] = [],
    indices: number[] = []
  const uv: number[] = []
  for (const [w, h, r, z] of profiles) {
    const contour = outline(w, h, r)
    // Sample the straight walls as well as the corners for the tongue shadow.
    const loop = contour.flatMap((p, i) => {
      const q = contour[(i + 1) % contour.length]
      if (!cavity || Math.abs(q.x - p.x) < 1) return [p]
      return Array.from({ length: 40 }, (_, j) => p.clone().lerp(q, j / 40))
    })
    const start = positions.length / 3
    for (const p of loop) {
      positions.push(p.x, p.y, z)
      if (cavity) {
        const depth = Math.max(0, -z - 0.035)
        const underTongue =
          (1 - T.MathUtils.smoothstep(Math.abs(p.x), 0.75, 0.94)) *
          (1 - T.MathUtils.smoothstep(p.y, -0.13, -0.06)) *
          T.MathUtils.smoothstep(depth, 0.02, 0.14)
        const visibility = 0.09 + 0.86 * Math.exp(-7.8 * depth)
        uv.push(visibility * (1 - 0.66 * underTongue), 0.5)
      }
    }
    if (start === 0) continue
    for (let i = 0; i < loop.length; i++) {
      const a = start - loop.length + i,
        b = start - loop.length + ((i + 1) % loop.length)
      indices.push(a, b, a + loop.length, b, b + loop.length, a + loop.length)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  if (cavity) geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return new T.Mesh(geo, material)
}

export function makeDock() {
  const dock = new T.Group()
  const whiteTrim = new T.Color(0xe7e1d9)
  const blackTrim = new T.Color(0x141416)
  const trim = new T.MeshPhysicalMaterial({
    color: whiteTrim,
    metalness: 0,
    ior: 1.54,
    roughness: 0.32,
  })
  dock.add(
    surround(
      [
        [bezelWidth, bezelHeight, corner, -0.016],
        [2.358, 0.483, 0.091, 0.001],
        [2.346, 0.471, 0.087, 0.007],
        [2.324, 0.449, 0.08, 0.009],
        [2.253, 0.378, 0.058, 0.009],
        [2.229, 0.354, 0.05, 0.006],
        [2.214, 0.339, 0.044, 0.001],
        [2.202, 0.327, 0.04, -0.008],
        [2.196, 0.321, 0.038, -0.04],
      ],
      trim,
    ),
  )
  // An occlusion ramp attenuates indirect studio light inside the recess.
  const samples = new Uint8Array(256 * 4)
  for (let i = 0; i < 256; i++) samples.set([i, i, i, 255], 4 * i)
  const occlusion = new T.DataTexture(samples, 256, 1)
  occlusion.magFilter = occlusion.minFilter = T.LinearFilter
  occlusion.needsUpdate = true
  const shielding = new T.MeshStandardMaterial({
    color: 0x8a8c90,
    metalness: 0.94,
    roughness: 0.32,
  })
  const innerMetal = shielding.clone()
  innerMetal.aoMap = occlusion
  dock.add(
    surround(
      [
        [2.196, 0.321, 0.038, -0.039],
        [2.187, 0.311, 0.034, -0.048],
        [2.175, 0.302, 0.032, -0.067],
        [2.172, 0.3, 0.031, -0.1],
        [2.17, 0.297, 0.03, -0.15],
        [2.17, 0.297, 0.03, -0.21],
        [2.17, 0.297, 0.03, -0.28],
        [2.17, 0.297, 0.03, -0.375],
      ],
      innerMetal,
      true,
    ),
  )
  const backing = new T.MeshStandardMaterial({ color: 0x161516, roughness: 0.78 })
  const rear = new T.Mesh(new T.BoxGeometry(2.18, 0.305, 0.04), backing)
  rear.position.z = -0.39
  dock.add(rear)
  // The shallow comb sits toward the rear of the opening. The contact channels
  // end inside its nose so the pins only catch light when viewed into the slot.
  const count = 30,
    pitch = 0.05
  const comb = new T.Shape()
  const halfWidth = 0.803,
    nose = -0.181,
    slotBack = -0.265,
    halfSlot = 0.0105
  comb.moveTo(-halfWidth, -0.377)
  comb.lineTo(halfWidth, -0.377)
  comb.lineTo(halfWidth, nose - 0.012)
  comb.quadraticCurveTo(halfWidth, nose, halfWidth - 0.012, nose)
  for (let i = count - 1; i >= 0; i--) {
    const x = (i - (count - 1) / 2) * pitch
    comb.lineTo(x + halfSlot, nose)
    comb.lineTo(x + halfSlot, slotBack)
    comb.quadraticCurveTo(x, slotBack - 0.012, x - halfSlot, slotBack)
    comb.lineTo(x - halfSlot, nose)
  }
  comb.lineTo(-halfWidth + 0.012, nose)
  comb.quadraticCurveTo(-halfWidth, nose, -halfWidth, nose - 0.012)
  comb.closePath()
  const resin = new T.MeshStandardMaterial({
    color: 0x565352,
    roughness: 0.66,
    envMapIntensity: 0.28,
  })
  const tongue = new T.Mesh(
    new T.ExtrudeGeometry(comb, {
      // Each rounded contact channel is only 0.21 mm wide.
      curveSegments: 4,
      depth: 0.018,
      bevelThickness: 0.002,
      bevelSize: 0.002,
      bevelSegments: 3,
    }),
    resin,
  )
  tongue.rotation.x = Math.PI / 2
  tongue.position.y = -0.053
  dock.add(tongue)
  const base = new T.Mesh(new RoundedBoxGeometry(1.615, 0.039, 0.207, 4, 0.013), resin)
  base.position.set(0, -0.089, -0.277)
  dock.add(base)
  const pins = new T.InstancedMesh(
    new RoundedBoxGeometry(0.013, 0.007, 0.069, 1, 0.0025),
    new T.MeshStandardMaterial({
      color: 0xc2a66c,
      roughness: 0.26,
      metalness: 0.95,
      envMapIntensity: 0.55,
    }),
    count,
  )
  for (let i = 0; i < count; i++) {
    pins.setMatrixAt(
      i,
      new T.Matrix4().makeTranslation((i - (count - 1) / 2) * pitch, -0.067, -0.233),
    )
  }
  dock.add(pins)
  // The small catches are stamped spring tabs, with a curled lead-in.
  const tab = new T.Shape()
  tab.moveTo(0, -0.32)
  tab.lineTo(0.015, -0.32)
  tab.lineTo(0.015, -0.24)
  tab.quadraticCurveTo(0.022, -0.21, 0.046, -0.18)
  tab.quadraticCurveTo(0.064, -0.153, 0.035, -0.126)
  tab.lineTo(0.014, -0.117)
  tab.lineTo(0.008, -0.13)
  tab.quadraticCurveTo(0.055, -0.15, 0.034, -0.18)
  tab.quadraticCurveTo(0.006, -0.213, 0, -0.24)
  tab.closePath()
  const catches = new T.ExtrudeGeometry(tab, {
    depth: 0.033,
    bevelEnabled: true,
    bevelSize: 0.002,
    bevelThickness: 0.002,
    bevelSegments: 2,
  })
  for (const side of [-1, 1]) {
    const guide = new T.Mesh(catches, shielding)
    guide.rotation.x = Math.PI / 2
    guide.scale.x = -side
    guide.position.set(side * 1.077, 0.093, 0)
    dock.add(guide)
  }
  dock.rotation.x = Math.PI / 2
  function setFinishBlend(blend: number) {
    trim.color.lerpColors(whiteTrim, blackTrim, T.MathUtils.smootherstep(Math.min(1, blend), 0, 1))
  }
  return { group: dock, setFinishBlend }
}
