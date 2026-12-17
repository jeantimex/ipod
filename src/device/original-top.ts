import * as T from 'three'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { artwork, surface, type PlaceMesh } from './materials'
import { body, steelFront, rearJoint, topCenterZ } from './case-geometry'

// Dimensions of the inserts estimated from https://cdn.mgig.fr/2025/06/mg-57a501fe-w2560.jpg
// Work in the top plane: positive local Y points towards the back, Z out of the case.
export function addOriginalTop(place: PlaceMesh, steel: T.MeshStandardMaterial) {
  const top = body.height / 2
  const white = surface(0xf6f5ef, 0, 0.29),
    dark = surface(0x090909, 0, 0.9)
  // Use the casing's studio reflections so a highlight travels across each
  // rolled edge as the player turns. Recessed parts see less of the softboxes.
  function plated(color: number, roughness: number, exposure: number) {
    const finish = surface(color, 0.96, roughness)
    finish.envMap = steel.envMap
    finish.envMapRotation.copy(steel.envMapRotation)
    finish.envMapIntensity = exposure
    return finish
  }
  const metal = plated(0xe1dfda, 0.19, 0.85)

  // Smooth the bends of extruded strips across UV seams. The small edge
  // bevels keep the broad faces distinct from the narrow side walls.
  function polish(strip: T.BufferGeometry) {
    strip.deleteAttribute('uv')
    strip.deleteAttribute('normal')
    const geometry = mergeVertices(strip, 0.00001)
    geometry.computeVertexNormals()
    return geometry
  }
  // Attenuate indirect light inside the wells, independently of the moving
  // key-light shadows. Coordinates run from the buried end towards the lip.
  const occlusion = artwork(64, 128, (c) => {
    const ramp = c.createLinearGradient(0, 0, 0, 128)
    ramp.addColorStop(0, '#ffffff')
    ramp.addColorStop(0.22, '#bcbcbc')
    ramp.addColorStop(0.65, '#383838')
    ramp.addColorStop(1, '#101010')
    c.fillStyle = ramp
    c.fillRect(0, 0, 64, 128)
  })
  occlusion.colorSpace = T.NoColorSpace
  function recess(g: T.BufferGeometry, length: number) {
    const pos = g.getAttribute('position')
    const uv = new T.BufferAttribute(new Float32Array(pos.count * 2), 2)
    for (let i = 0; i < pos.count; i++) {
      const depth = pos.getZ(i)
      uv.setXY(i, 0.5, 1 + depth / length)
    }
    g.setAttribute('uv', uv)
  }
  metal.aoMap = occlusion
  function part(g: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0) {
    const mesh = place(new T.Mesh(g, m), x, top + z, topCenterZ - y)
    mesh.rotation.x = -Math.PI / 2
    return mesh
  }
  function rect(x: number, w: number, h: number, r: number) {
    const p = new T.Shape(),
      a = x - w / 2,
      b = x + w / 2,
      k = h / 2
    p.moveTo(a + r, -k)
    p.lineTo(b - r, -k)
    p.quadraticCurveTo(b, -k, b, -k + r)
    p.lineTo(b, k - r)
    p.quadraticCurveTo(b, k, b - r, k)
    p.lineTo(a + r, k)
    p.quadraticCurveTo(a, k, a, k - r)
    p.lineTo(a, -k + r)
    p.quadraticCurveTo(a, -k, a + r, -k)
    return p
  }
  function cut(shape: T.Shape, holes: T.Path[], material: T.Material, z: number, depth = 0) {
    shape.holes = holes
    return part(
      depth
        ? new T.ExtrudeGeometry(shape, { bevelEnabled: false, depth })
        : new T.ShapeGeometry(shape),
      material,
      0,
      0,
      z - depth,
    )
  }
  const h = steelFront - rearJoint
  const frame = steel.clone()
  frame.map = frame.normalMap = frame.roughnessMap = frame.metalnessMap = null
  frame.roughness = 0.09
  cut(rect(0, body.width - 2 * body.corner, h, 0), [rect(0, 4.94, h - 0.055, 0.14)], frame, 0)
  const fire = -1.71,
    hold = 1.68
  // Cross-sections follow the visible lip into each well. Preserve the same
  // point order at every depth so the bent metal catches a continuous highlight.
  function socket(d: number) {
    const a = fire - 0.595 - d,
      b = fire + 0.595 + d,
      k = 0.348 + d
    const bevel = 0.175 + d * (2 - Math.SQRT2)
    const corners = [
      [a, -k],
      [b - bevel, -k],
      [b, -k + bevel],
      [b, k - bevel],
      [b - bevel, k],
      [a, k],
    ].map(([x, y]) => new T.Vector2(x, y))
    const points: T.Vector2[] = []
    const r = 0.035 + d * 0.52
    corners.forEach((p, i) => {
      const prev = corners[(i + 5) % 6].clone().sub(p).normalize()
      const next = corners[(i + 1) % 6].clone().sub(p).normalize()
      const trim = r / Math.tan(prev.angleTo(next) / 2)
      const curve = new T.QuadraticBezierCurve(
        p.clone().addScaledVector(prev, trim),
        p,
        p.clone().addScaledVector(next, trim),
      )
      points.push(...curve.getPoints(6))
    })
    return points
  }
  function circle(r: number) {
    return Array.from({ length: 96 }, (_, i) =>
      new T.Vector2(r, 0).rotateAround(origin, (i * Math.PI) / 48),
    )
  }
  const origin = new T.Vector2()
  type Section = [size: number, z: number, color: number]
  function profile(
    contour: (size: number) => T.Vector2[],
    sections: Section[],
    material: T.MeshStandardMaterial,
  ) {
    const pos: number[] = [],
      colors: number[] = [],
      indices: number[] = []
    for (const [size, z, tint] of sections) {
      const color = new T.Color(tint)
      const start = pos.length / 3
      const points = contour(size)
      const n = points.length
      points.forEach(({ x, y }, i) => {
        pos.push(x, y, z)
        colors.push(color.r, color.g, color.b)
        if (!start) return
        const a = start + i,
          b = start + ((i + 1) % n)
        indices.push(a - n, b - n, a, b - n, b, a)
      })
    }
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    material.vertexColors = true
    part(geometry, material)
  }
  cut(
    rect(0, 4.95, h - 0.05, 0.14),
    [new T.Shape(socket(0.106)), new T.Shape(circle(0.451)), rect(hold, 1.42, 0.95, 0.145)],
    white,
    -0.008,
    0.092,
  )
  const resin = surface(0xffffff, 0, 0.4)
  const lining = surface(0xffffff, 0.12, 0.8)
  const nickel = plated(0xf4f3f0, 0.155, 1.04)
  // Raised moulded surround and a separate rolled six-pin FireWire shield.
  profile(
    socket,
    [
      [0.109, -0.009, 0xecebe6],
      [0.096, 0.001, 0xf9f8f5],
      [0.077, 0.004, 0xfffefa],
      [0.062, -0.001, 0xf0eee8],
      [0.052, -0.015, 0xd4d1c8],
      [0.049, -0.052, 0xb9b6ab],
      [0.048, -0.102, 0x716f69],
      [0.042, -0.123, 0x373532],
      [0.013, -0.13, 0x171719],
    ],
    resin,
  )
  profile(
    socket,
    [
      [0.033, -0.132, 0x373730],
      [0.032, -0.082, 0x959289],
      [0.031, -0.076, 0xb9b7b1],
      [0.028, -0.07, 0xecebe6],
      [0.023, -0.066, 0xf8f8f6],
      [0.017, -0.0645, 0xffffff],
      [0.011, -0.065, 0xf1f0eb],
      [0.006, -0.067, 0xe5e3dc],
      [0.002, -0.071, 0xbcbcb9],
      [0.001, -0.075, 0xaba99f],
      [0, -0.098, 0x76746e],
      [0, -0.145, 0x45433f],
    ],
    nickel,
  )
  profile(
    socket,
    [
      [0, -0.145, 0x45433f],
      [0, -0.24, 0x282726],
      [0, -0.38, 0x1b1918],
      [0, -0.78, 0x080807],
    ],
    lining,
  )
  cut(new T.Shape(socket(0)), [], dark, -0.78)
  // Contact carrier joins the back wall. The sprung strips wrap over its leading edge.
  const ivory = surface(0xc9c4b8, 0.03, 0.46)
  const carrier = new RoundedBoxGeometry(0.646, 0.137, 0.654, 4, 0.021)
  carrier.translate(0, 0, -0.327)
  const spacing = 0.093
  // Contact shadows under the six lips and along the seat of the insulator.
  const coords = carrier.getAttribute('position')
  const carrierUV = carrier.getAttribute('uv')
  for (let i = 0; i < coords.count; i++) {
    carrierUV.setXY(
      i,
      coords.getX(i) / 0.646 + 0.5,
      coords.getY(i) / 0.137 + 0.5 + coords.getZ(i) * 1.6,
    )
  }
  ivory.aoMap = artwork(512, 128, (c) => {
    const base = c.createLinearGradient(0, 0, 0, 128)
    base.addColorStop(0, '#dedede')
    base.addColorStop(0.6, '#f7f7f7')
    base.addColorStop(1, '#444')
    c.fillStyle = base
    c.fillRect(0, 0, 512, 128)
    c.filter = 'blur(6px)'
    c.fillStyle = '#444'
    for (let i = 0; i < 6; i++)
      c.fillRect(256 + ((i - 2.5) * spacing * 512) / 0.646 - 24, 0, 48, 78)
  })
  ivory.aoMap.colorSpace = T.NoColorSpace
  part(carrier, ivory, fire, -0.265, -0.128)
  const brass = plated(0xf4c478, 0.21, 1.05)
  brass.aoMap = occlusion
  const slot = surface(0x38332c, 0, 0.59)
  const groove = new RoundedBoxGeometry(0.066, 0.09, 0.024, 2, 0.006)
  const spring = new T.Shape()
  spring.moveTo(-0.006, -0.033)
  spring.lineTo(-0.006, 0.048)
  spring.quadraticCurveTo(-0.006, 0.071, 0.017, 0.071)
  spring.lineTo(0.342, 0.071)
  spring.lineTo(0.342, 0.058)
  spring.lineTo(0.019, 0.058)
  spring.quadraticCurveTo(0.006, 0.058, 0.006, 0.046)
  spring.lineTo(0.006, -0.033)
  spring.closePath()
  const pin = polish(
    new T.ExtrudeGeometry(spring, {
      depth: 0.037,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 4,
    }),
  )
  pin.rotateY(Math.PI / 2)
  recess(pin, 0.33)
  // Give the polished contact face a shallow crown across its width.
  const position = pin.getAttribute('position'),
    normal = pin.getAttribute('normal')
  for (let i = 0; i < position.count; i++) {
    if (position.getZ(i) < 0.00599 || position.getY(i) > 0.04801) continue
    const tilt = (position.getX(i) - 0.0185) * 5
    normal.setXYZ(i, Math.sin(tilt), 0, Math.cos(tilt))
  }
  for (let i = 0; i < 6; i++) {
    const x = fire + (i - 2.5) * spacing
    part(groove, slot, x, -0.226, -0.135)
    part(pin, brass, x - 0.02, -0.246, -0.127)
  }
  // A remote accessory fits around the ivory 3.5 mm barrel. The flared mouth,
  // annular recess and plug bore have distinct depths and finishes.
  profile(
    circle,
    [
      [0.454, -0.009, 0xe8e7e0],
      [0.442, 0.002, 0xfdfcf8],
      [0.425, 0.005, 0xffffff],
      [0.41, 0.001, 0xedece6],
      [0.4, -0.012, 0xd9d7ce],
      [0.395, -0.044, 0xb9b6aa],
      [0.393, -0.113, 0x918b7e],
      [0.39, -0.19, 0x615b50],
      [0.382, -0.239, 0x34312e],
      [0.37, -0.245, 0x181715],
      [0.279, -0.245, 0x151412],
      [0.275, -0.229, 0x49433c],
      [0.246, -0.228, 0x262320],
    ],
    resin,
  )
  profile(
    circle,
    [
      [0.26, -0.25, 0x36332e],
      [0.26, -0.159, 0x8d887e],
      [0.26, -0.092, 0xc4bdac],
      [0.257, -0.068, 0xede7d7],
      [0.246, -0.058, 0xfffbeb],
      [0.226, -0.055, 0xf6f1e3],
      [0.196, -0.055, 0xede8db],
      [0.183, -0.061, 0xdad4c6],
      [0.175, -0.076, 0xb8ad99],
      [0.175, -0.107, 0x8e836f],
    ],
    resin,
  )
  profile(
    circle,
    [
      [0.175, -0.107, 0x8e836f],
      [0.175, -0.162, 0x655a4c],
      [0.175, -0.28, 0x37312b],
      [0.175, -0.54, 0x191714],
      [0.175, -1.38, 0x090908],
    ],
    lining,
  )
  cut(new T.Shape(circle(0.176)), [], dark, -1.38)
  // Curved spring leaves, with a narrow glint at the bend.
  function leaf(x: number, z: number, bow: number, width: number, length: number) {
    const path = new T.Shape()
    path.moveTo(x, 0)
    path.quadraticCurveTo(x + bow * 2, length * 0.52, x, length)
    path.lineTo(x - 0.009, length)
    path.quadraticCurveTo(x + bow * 2 - 0.009, length * 0.52, x - 0.009, 0)
    path.closePath()
    const g = polish(
      new T.ExtrudeGeometry(path, {
        depth: width,
        bevelEnabled: true,
        bevelThickness: 0.002,
        bevelSize: 0.002,
        bevelSegments: 3,
      }),
    )
    g.rotateX(Math.PI / 2)
    g.translate(0, 0, -length)
    recess(g, length)
    return part(g, metal, 0, width / 2, z + length)
  }
  for (const sign of [-1, 1]) {
    part(new RoundedBoxGeometry(0.074, 0.122, 0.104, 3, 0.012), slot, 0.287 * sign, 0, -0.186)
    leaf(sign * 0.299, -0.218, sign * 0.051, 0.065, 0.135)
  }
  const tip = leaf(0.18, -0.41, -0.029, 0.053, 0.26)
  tip.rotateZ(1.12)
  // The red-orange witness is fixed under the cap, as seen in iFixit guide 364.
  // Use a rounded pocket, with a darker seam where the cap meets the frame.
  profile(
    (d) => rect(hold, 1.31 + 2 * d, 0.84 + 2 * d, 0.09 + d).getPoints(12),
    [
      [0.056, -0.008, 0xe3e2dd],
      [0.041, 0.002, 0xf4f4ef],
      [0.023, 0.003, 0xfffefa],
      [0.009, -0.002, 0xd2d0c8],
      [0, -0.014, 0x97948b],
      [-0.003, -0.052, 0x57524d],
      [-0.005, -0.11, 0x302c29],
    ],
    resin,
  )
  const floor = cut(rect(hold, 1.31, 0.84, 0.09), [], surface(0x8e8980, 0, 0.59), -0.108)
  const slide = 0.14
  const plastic = new T.MeshPhysicalMaterial({
    color: 0xf4f3ee,
    roughness: 0.34,
    clearcoat: 0.18,
    clearcoatRoughness: 0.27,
  })
  const cap = part(
    new RoundedBoxGeometry(1.14, 0.797, 0.078, 5, 0.034),
    plastic,
    hold + slide / 2,
    0,
    -0.046,
  )
  const grip = part(
    new RoundedBoxGeometry(0.085, 0.674, 0.061, 5, 0.028),
    plastic,
    hold + slide / 2 - 0.474,
    0,
    0.019,
  )
  const indicator = new T.MeshPhysicalMaterial({
    color: 0xe74621,
    roughness: 0.44,
    clearcoat: 0.12,
    clearcoatRoughness: 0.36,
  })
  const insert = new RoundedBoxGeometry(0.177, 0.694, 0.021, 4, 0.01)
  // Light falls off at the two ends of the insert and against the pocket wall.
  const vertices = insert.getAttribute('position')
  const insertUV = insert.getAttribute('uv')
  for (let i = 0; i < vertices.count; i++) {
    insertUV.setXY(i, 0.5 + vertices.getX(i) / 0.177, 0.5 + vertices.getY(i) / 0.694)
  }
  indicator.aoMap = artwork(64, 192, (c) => {
    const shade = c.createLinearGradient(0, 0, 64, 0)
    shade.addColorStop(0, '#252525')
    shade.addColorStop(0.36, '#888')
    shade.addColorStop(0.64, '#eee')
    shade.addColorStop(1, '#666')
    c.fillStyle = shade
    c.fillRect(0, 0, 64, 192)
    const ends = c.createLinearGradient(0, 0, 0, 192)
    ends.addColorStop(0, 'rgba(0,0,0,.64)')
    ends.addColorStop(0.15, 'rgba(0,0,0,0)')
    ends.addColorStop(0.85, 'rgba(0,0,0,0)')
    ends.addColorStop(1, 'rgba(0,0,0,.64)')
    c.fillStyle = ends
    c.fillRect(0, 0, 64, 192)
  })
  indicator.aoMap.colorSpace = T.NoColorSpace
  const flag = part(insert, indicator, hold + 0.542, 0, -0.097)
  const marks = artwork(1536, 96, (c) => {
    c.translate(768, 48)
    c.strokeStyle = c.fillStyle = '#62615f'
    c.lineWidth = 6
    c.stroke(new Path2D('M-35 6v-5a35 35 0 0 1 70 0v5'))
    for (const x of [-27, 15]) c.fillRect(x, -6, 12, 34)
    c.font = 'bold 49px Arial'
    c.fillText('HOLD', 455, 17)
    c.fillRect(438, -29, 7, 58)
    c.translate(fire * 320, 0)
    c.beginPath()
    c.arc(0, 0, 10, 0, Math.PI * 2)
    c.stroke()
    for (let i = 0; i < 3; i++) {
      c.fillRect(-8, -37, 16, i ? 6 : 17)
      if (i) c.fillRect(-8, -26, 16, 6)
      c.rotate((2 * Math.PI) / 3)
    }
  })
  part(
    new T.PlaneGeometry(4.8, 0.3),
    new T.MeshBasicMaterial({ map: marks, transparent: true, depthWrite: false }),
    0,
    topCenterZ - 0.334,
    -0.067,
  )
  let locked = false,
    travel = 0
  return {
    holdParts: [floor, cap, grip, flag],
    toggleHold() {
      locked = !locked
    },
    isLocked: () => locked,
    setU2Blend() {},
    updateHold(dt: number, reduced: boolean) {
      const target = Number(locked)
      if (target === travel) return false
      travel += T.MathUtils.clamp(target - travel, -dt * 7, dt * 7)
      if (reduced) travel = target
      cap.position.x = hold + (0.5 - travel) * slide
      grip.position.x = cap.position.x - 0.474
      return true
    },
  }
}
