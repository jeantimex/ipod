import { classic, original } from '../model'
import * as T from 'three'
import { cutDockFace } from './dock'
// Estimated from iFixit guide 604, step 1, scaled to the 61 mm case width.
// Dimensions below are millimetres. The scene uses centimetres.
export const holdDimensions = {
  slotLength: 13,
  slotWidth: 3.5,
  capLength: 10.8,
  capWidth: 3.2,
  travel: 2,
  depth: 0.55,
}
// Apple iPod classic (2007) 80 GB. Enclosure in cm, excluding the buttons.
// Corner and wheel radii estimated from Apple's 374 x 627 px front silhouette
// https://cdsassets.apple.com/live/7WUAS350/images/ipod/ipod-classic/ipod-6th-classic-gen.png
// 2001 scroll-wheel iPod in centimetres. The front details follow the supplied silhouette.
export const body = original
  ? {
      width: 6.18,
      height: 10.2,
      thickness: 1.99,
      corner: 0.59,
      backFillet: 0.34,
      wheelRadius: 2.57,
      lcdWidth: 3.96,
    }
  : classic
    ? {
        width: 6.18,
        height: 10.35,
        thickness: 1.05,
        corner: 0.61,
        backFillet: 0.208,
        wheelRadius: 1.91,
        lcdWidth: 5.08,
      }
    : {
        width: 6.1,
        height: 10.4,
        thickness: 1.193,
        corner: 0.545,
        backFillet: 0.275,
        wheelRadius: 2.1,
        lcdWidth: 5.04,
      }
export const frontZ = 0.598
export const rearJoint = frontZ - body.thickness + body.backFillet
// Midline of the flat steel top, between its rear and front fillets.
export const steelFront = original ? 0.15 : 0.375
export const topCenterZ = (rearJoint + steelFront) / 2
export const holdX = -1.7
export const jackX = 2.26,
  jackRadius = 0.24
function cutTopOpenings(geometry: T.BufferGeometry, topFace: number) {
  const position = geometry.getAttribute('position')
  const vertices = Array.from(position.array),
    normals = Array.from(geometry.getAttribute('normal').array)
  const indices = Array.from(geometry.index!.array)
  const [a, b, , , c, d] = indices.splice(topFace, 6)
  const top = position.getY(a)
  // Work in the top face's local plane, with positive depth going into the case.
  const vertices2D = [a, b, c, d].map((i) => new T.Vector2(position.getX(i), -position.getZ(i)))
  const loops: number[][] = []
  const outlines: T.Vector2[][] = []
  const profiles = [
    { inset: 0, drop: 0, slope: 0 },
    { inset: 0.065, drop: 0.02, slope: 0.5 },
    { inset: 0.13, drop: 0.08, slope: 1 },
    { inset: 0.16, drop: 0.16, slope: Math.PI / 2 },
    { inset: 0.16, drop: holdDimensions.depth, slope: Math.PI / 2 },
  ]
  for (const { inset, drop, slope } of profiles) {
    const loop: number[] = [],
      outline: T.Vector2[] = []
    const radius = (holdDimensions.slotWidth / 2 - inset) / 10
    const halfStraight = (holdDimensions.slotLength - holdDimensions.slotWidth) / 20
    for (let side = 0; side < 2; side++) {
      for (let i = 0; i <= 40; i++) {
        const angle = (side - 0.5 + i / 40) * Math.PI,
          nx = Math.cos(angle),
          ny = Math.sin(angle)
        const x = holdX + (side === 0 ? halfStraight : -halfStraight) + radius * nx
        const y = -(topCenterZ - rearJoint) + radius * ny
        loop.push(vertices.length / 3)
        vertices.push(x, top - drop / 10, -y)
        outline.push(new T.Vector2(x, y))
        normals.push(-nx * Math.sin(slope), Math.cos(slope), ny * Math.sin(slope))
      }
    }
    loops.push(loop)
    outlines.push(outline)
  }
  const jackOutline: T.Vector2[] = [],
    jackIndices: number[] = []
  for (let i = 0; i < 96; i++) {
    const angle = (2 * Math.PI * i) / 96
    const x = jackX + jackRadius * Math.cos(angle),
      z = topCenterZ - rearJoint + jackRadius * Math.sin(angle)
    jackOutline.push(new T.Vector2(x, -z))
    jackIndices.push(vertices.length / 3)
    vertices.push(x, top, z)
    normals.push(0, 1, 0)
  }
  const rim = [a, b, c, d, ...loops[0], ...jackIndices]
  for (const triangle of T.ShapeUtils.triangulateShape(vertices2D, [outlines[0], jackOutline])) {
    indices.push(...triangle.map((i) => rim[i]))
  }
  for (let j = 1; j < loops.length; j++) {
    const outer = loops[j - 1],
      inner = loops[j]
    for (let i = 0; i < outer.length; i++) {
      const k = (i + 1) % outer.length
      indices.push(outer[i], outer[k], inner[i], outer[k], inner[k], inner[i])
    }
  }
  geometry.setIndex(indices)
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
}
// Bound the gap between an arc and its polygonal outline to 0.002 mm.
// Analytic normals below keep the highlights continuous between samples.
function quarterArcSteps(radius: number) {
  const tolerance = 0.0002 // scene units are centimetres
  return Math.max(3, Math.ceil(Math.PI / (4 * Math.acos(1 - Math.min(1, tolerance / radius)))))
}

export function slab(
  w: number,
  h: number,
  r: number,
  depth: number,
  bevel: number,
  material: T.Material,
  holdPocket = false,
  backBevel = bevel,
  frontBevel = bevel,
  frontOpening?: T.Vector2[],
  shoulder = frontBevel,
) {
  const positions: number[] = []
  const normals: number[] = []
  const indices: number[] = []
  // The steel shell has a superelliptical shoulder and openings indexed into
  // its middle ring. Keep its reference profile and sample the circular parts by radius.
  const cornerSteps = holdPocket ? 56 : quarterArcSteps(r + bevel)
  // The narrow front lip needs far fewer rings than the polished rear shoulder.
  const backSteps = holdPocket ? 32 : quarterArcSteps(backBevel)
  const frontSteps = quarterArcSteps(frontBevel)
  const ringSize = 4 * (cornerSteps + 1)
  const centerX = w / 2 - bevel - r,
    centerY = h / 2 - bevel - r

  // A shallow superellipse gives the polished rear shoulder zero curvature
  // where it meets either flat face, so reflected lines ease into the bend.
  function ring(angle: number, baseZ: number, fillet: number) {
    const radial = Math.cos(angle),
      vertical = Math.sin(angle)
    const exponent = holdPocket && angle < 0 ? 2 / 2.45 : 1
    const horizontal = angle > 0 ? shoulder : fillet
    const radius = r + bevel - horizontal * (1 - radial ** exponent)
    const z = baseZ + fillet * Math.sign(vertical) * Math.abs(vertical) ** exponent
    const nr = radial ** (2 - exponent) * (fillet / horizontal),
      nz = Math.sign(vertical) * Math.abs(vertical) ** (2 - exponent)
    const length = Math.hypot(nr, nz)
    for (let corner = 0; corner < 4; corner++) {
      const x = corner === 0 || corner === 3 ? centerX : -centerX
      const y = corner < 2 ? centerY : -centerY
      for (let step = 0; step <= cornerSteps; step++) {
        const a = ((corner + step / cornerSteps) * Math.PI) / 2
        const nx = Math.cos(a),
          ny = Math.sin(a)
        positions.push(x + radius * nx, y + radius * ny, z)
        normals.push((nr * nx) / length, (nr * ny) / length, nz / length)
      }
    }
  }
  for (let i = 0; i <= backSteps; i++) ring(((i / backSteps - 1) * Math.PI) / 2, 0, backBevel)
  for (let i = 0; i <= frontSteps; i++) ring(((i / frontSteps) * Math.PI) / 2, depth, frontBevel)

  const lastRing = positions.length / 3 - ringSize
  for (let j = 0; j < lastRing; j += ringSize) {
    for (let i = 0; i < ringSize; i++) {
      const a = j + i,
        b = j + ((i + 1) % ringSize)
      // The original has a separate white panel across the flat part of the top.
      if (original && holdPocket && j === backSteps * ringSize && i === cornerSteps) continue
      // The straight bottom wall spans the last point of corner 2 and the first of corner 3.
      if (
        !original &&
        holdPocket &&
        j === backSteps * ringSize &&
        i === 3 * (cornerSteps + 1) - 1
      ) {
        cutDockFace(positions, normals, indices, [a, b, b + ringSize, a + ringSize])
      } else {
        indices.push(a, b, a + ringSize, b, b + ringSize, a + ringSize)
      }
    }
  }
  for (const [first, z, direction] of [
    [0, -backBevel, -1],
    [lastRing, depth + frontBevel, 1],
  ]) {
    if (direction > 0 && frontOpening) {
      const contour = Array.from(
        { length: ringSize },
        (_, i) => new T.Vector2(positions[3 * (first + i)], positions[3 * (first + i) + 1]),
      )
      const ids = contour.map((_, i) => first + i)
      for (const p of frontOpening) {
        ids.push(positions.length / 3)
        positions.push(p.x, p.y, z)
        normals.push(0, 0, 1)
      }
      for (const tri of T.ShapeUtils.triangulateShape(contour, [frontOpening])) {
        indices.push(...tri.map((i) => ids[i]))
      }
      continue
    }
    const center = positions.length / 3
    positions.push(0, 0, z)
    normals.push(0, 0, direction)
    for (let i = 0; i < ringSize; i++) {
      const a = first + i,
        b = first + ((i + 1) % ringSize)
      if (direction > 0) indices.push(center, a, b)
      else indices.push(center, b, a)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geometry.setIndex(indices)
  if (holdPocket && !original) cutTopOpenings(geometry, 6 * (backSteps * ringSize + cornerSteps))
  return new T.Mesh(geometry, material)
}
