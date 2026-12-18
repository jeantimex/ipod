import { classic } from '../model'
import * as T from 'three'
import { surface, artwork, type PlaceMesh } from './materials'
import { body, jackRadius, jackX, holdDimensions, holdX, topCenterZ, slab } from './case-geometry'
export function addTopControls(place: PlaceMesh) {
  // Trace the fitted collar down into the bore. The mouth is scaled from the
  // installed jack in iFixit guide 604; concealed dimensions are approximate.
  const collarSection = [
    [jackRadius, -0.012],
    [jackRadius, -0.003],
    [0.235, 0.001],
    [0.227, 0.003],
    [0.195, 0.003],
    [0.185, 0.001],
    [0.178, -0.007],
    [0.175, -0.019],
    [0.175, -0.061],
  ]
  const collar = new T.LatheGeometry(
    collarSection.map(([r, y]) => new T.Vector2(r, y)),
    128,
  )
  place(new T.Mesh(collar, surface(0xd8dade, 1, 0.13)), jackX, body.height / 2, topCenterZ)

  // Vertex tint approximates the light loss inside the narrow socket under IBL.
  const boreSection = [
    [0.175, -0.061, 0x938b7e],
    [0.175, -0.115, 0x625b52],
    [0.176, -0.24, 0x3a3530],
    [0.176, -0.48, 0x201e1c],
    [0.176, -1.16, 0x121211],
    [0.001, -1.17, 0x0c0c0b],
  ]
  const bore = new T.LatheGeometry(
    boreSection.map(([r, y]) => new T.Vector2(r, y)),
    128,
  )
  const colors: number[] = []
  for (let i = 0; i < bore.getAttribute('position').count; i++) {
    const color = new T.Color(boreSection[i % boreSection.length][2])
    colors.push(color.r, color.g, color.b)
  }
  bore.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  place(
    new T.Mesh(
      bore,
      new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.12, roughness: 0.64 }),
    ),
    jackX,
    body.height / 2,
    topCenterZ,
  )

  // A narrow spring tongue hugs the wall, with only its bowed tip in the bore.
  const tonguePath = new T.CatmullRomCurve3([
    new T.Vector3(0.181, -0.57, 0),
    new T.Vector3(0.174, -0.49, 0),
    new T.Vector3(0.154, -0.4, 0),
    new T.Vector3(0.161, -0.36, 0),
    new T.Vector3(0.178, -0.34, 0),
  ])
  const tongueVertices: number[] = [],
    tongueIndices: number[] = []
  tonguePath.getPoints(20).forEach((p, i) => {
    tongueVertices.push(p.x, p.y, -0.017, p.x, p.y, 0.017)
    if (i > 0) {
      const k = 2 * i
      tongueIndices.push(k - 2, k - 1, k, k, k - 1, k + 1)
    }
  })
  const tongue = new T.BufferGeometry()
  tongue.setAttribute('position', new T.Float32BufferAttribute(tongueVertices, 3))
  tongue.setIndex(tongueIndices)
  tongue.computeVertexNormals()
  const contactMaterial = surface(0xc2a062, 0.94, 0.28)
  contactMaterial.side = T.DoubleSide
  place(new T.Mesh(tongue, contactMaterial), jackX, body.height / 2, topCenterZ)
  function topMark(
    x: number,
    width: number,
    height: number,
    paint: (ctx: CanvasRenderingContext2D) => void,
  ) {
    const texture = artwork(512, 256, paint)
    const ink = new T.MeshStandardMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      roughness: 0.58,
      metalness: 0.38,
    })
    const mesh = new T.Mesh(new T.PlaneGeometry(width, height), ink)
    mesh.rotation.x = -Math.PI / 2
    place(mesh, x, body.height / 2 + 0.001, topCenterZ)
  }
  topMark(-0.75, 0.49, 0.245, (c) => {
    c.fillStyle = '#8a8984'
    c.textAlign = 'center'
    c.font = '500 163px Arial'
    const bounds = c.measureText('HOLD')
    c.fillText(
      'HOLD',
      256,
      128 + (bounds.actualBoundingBoxAscent - bounds.actualBoundingBoxDescent) / 2,
    )
  })
  topMark(1.81, 0.25, 0.25, (c) => {
    // Upright version of the stamped glyph: a round band, short vertical
    // returns and two upright earpieces. Its ink bounds are centred on the jack.
    c.scale(2, 1)
    c.strokeStyle = c.fillStyle = '#81817c'
    c.lineWidth = 13
    c.lineCap = 'round'
    c.beginPath()
    c.moveTo(37, 154)
    c.lineTo(37, 140)
    c.bezierCurveTo(37, 86, 77, 47, 128, 47)
    c.bezierCurveTo(179, 47, 219, 86, 219, 140)
    c.lineTo(219, 154)
    c.stroke()
    for (const x of [56, 176]) {
      c.beginPath()
      c.roundRect(x, 132, 24, 83, 6)
      c.fill()
    }
  })
  function holdPart(
    length: number,
    width: number,
    thickness: number,
    edge: number,
    mat: T.Material,
    x: number,
    top: number,
  ) {
    const part = slab(
      length / 10,
      width / 10,
      width / 20 - edge - 0.0001,
      thickness / 10,
      edge,
      mat,
    )
    part.rotation.x = -Math.PI / 2
    return place(part, x, top - thickness / 10 - edge, topCenterZ)
  }
  const pocketFloor = holdPart(
    12.75,
    3.25,
    0.2,
    0.004,
    surface(0x464440, 0, 0.54),
    holdX,
    body.height / 2 - 0.051,
  )
  const standardCapColor = new T.Color(0xc8cacd)
  const u2CapColor = new T.Color(0x36393f)
  const capMaterial = surface(standardCapColor, 0.96, 0.34)
  const throwDistance = holdDimensions.travel / 10
  const cap = holdPart(
    holdDimensions.capLength,
    holdDimensions.capWidth,
    0.23,
    0.022,
    capMaterial,
    holdX - throwDistance / 2,
    body.height / 2 + 0.025,
  )
  // Match the exposed crescent in iFixit guides 603 (Video) and 561 (Classic).
  const orangeFlag = new T.Color(classic ? 0xf6401c : 0xff7626)
  const redFlag = new T.Color(0xc8102e)
  const flagMaterial = surface(orangeFlag, 0, 0.61)
  const flag = holdPart(
    5.6,
    3.12,
    0.04,
    0.001,
    flagMaterial,
    holdX - 0.354,
    body.height / 2 - 0.046,
  )
  flag.visible = false
  let locked = false
  let travel = 0
  function toggleHold() {
    locked = !locked
  }
  function updateHold(seconds: number, reducedMotion: boolean) {
    const target = locked ? 1 : 0
    if (travel === target) return false
    const step = reducedMotion ? 1 : seconds / 0.16
    travel += T.MathUtils.clamp(target - travel, -step, step)
    cap.position.x = holdX + (T.MathUtils.smoothstep(travel, 0, 1) - 0.5) * throwDistance
    // The orange insert stays in the pocket as the cap slides across it.
    flag.visible = travel > 0
    return true
  }
  function setU2Blend(blend: number) {
    const amount = T.MathUtils.smootherstep(T.MathUtils.clamp(blend - 1, 0, 1), 0, 1)
    flagMaterial.color.lerpColors(orangeFlag, redFlag, amount)
    capMaterial.color.lerpColors(standardCapColor, u2CapColor, amount)
  }
  return {
    holdParts: [cap, pocketFloor, flag],
    toggleHold,
    updateHold,
    isLocked: () => locked,
    setU2Blend,
  }
}
