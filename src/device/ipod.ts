import * as T from 'three'
import { slab, topCenterZ } from './case-geometry'
import { surface, artwork } from './materials'
import { makeDock } from './dock'
import { finishRearShell } from './rear-shell'
import { addDisplay } from './display'
import { addTopControls } from './top-controls'
import { makeU2Engraving } from './u2-engraving'
const finishes = {
  white: {
    face: 0xf8f8f6,
    wheel: 0xbabbb9,
    center: 0xf8f8f6,
    wheelEdge: 0xa8acab,
    centerEdge: 0xb9bbb7,
  },
  black: {
    face: 0x090909,
    wheel: 0x333332,
    center: 0x0b0b0b,
    wheelEdge: 0x1c1c1c,
    centerEdge: 0x222221,
  },
  u2: {
    face: 0x09090a,
    wheel: 0xc8102e,
    center: 0x0b0b0c,
    wheelEdge: 0x75091b,
    centerEdge: 0x29292a,
  },
}
const steelColor = 0xd0d2d4
export type Finish = keyof typeof finishes
export function makeIpod(onDisplayPaint: () => void, waveColor: (layer: number) => string) {
  const initial = finishes.white
  const model = new T.Group()
  function place(mesh: T.Mesh, x: number, y: number, z: number) {
    mesh.position.set(x, y, z)
    model.add(mesh)
    return mesh
  }
  const steel = surface(steelColor, 1, 1)
  steel.bumpScale = 0.006
  const shell = slab(6.1, 10.4, 0.32, 0.695, 0.225, steel, true, 0.275, 0.009)
  const setRearEdition = finishRearShell(shell, steel)
  place(shell, 0, 0, -0.32)
  const u2Engraving = makeU2Engraving()
  u2Engraving.rotation.y = Math.PI
  u2Engraving.position.z = -0.67
  u2Engraving.visible = false
  model.add(u2Engraving)
  place(slab(6.09, 10.39, 0.531, 0.008, 0.009, surface(0x787c7d, 0.7, 0.28)), 0, 0, 0.39)
  const plastic = new T.MeshPhysicalMaterial({
    color: initial.center,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.07,
  })
  // A polished dielectric surface over a diffuse white body.
  const faceplateMaterial = new T.MeshPhysicalMaterial({
    color: initial.face,
    metalness: 0,
    ior: 1.585,
    roughness: 0.085,
  })
  const sy = 2.56,
    faceZ = 0.404 + 0.12 + 0.074
  const outline = new T.Shape()
  const x = 2.62,
    y = 2.01,
    r = 0.09
  outline.moveTo(-x + r, -y)
  outline.lineTo(x - r, -y)
  outline.quadraticCurveTo(x, -y, x, -y + r)
  outline.lineTo(x, y - r)
  outline.quadraticCurveTo(x, y, x - r, y)
  outline.lineTo(-x + r, y)
  outline.quadraticCurveTo(-x, y, -x, y - r)
  outline.lineTo(-x, -y + r)
  outline.quadraticCurveTo(-x, -y, -x + r, -y)
  const aperture = outline
    .getPoints(16)
    .slice(0, -1)
    .map((p) => new T.Vector2(p.x, p.y + sy))
  place(
    slab(6.09, 10.39, 0.466, 0.12, 0.074, faceplateMaterial, false, 0.009, 0.074, aperture),
    0,
    0,
    0.404,
  )
  const window = new T.Path()
  window.moveTo(-2.52, -1.89)
  window.lineTo(-2.52, 1.89)
  window.lineTo(2.52, 1.89)
  window.lineTo(2.52, -1.89)
  window.closePath()
  outline.holes.push(window)
  place(new T.Mesh(new T.ShapeGeometry(outline, 16), surface(0x0a0b0c, 0, 0.12)), 0, sy, faceZ)
  const menu = addDisplay(place, sy, faceZ, faceplateMaterial, onDisplayPaint, waveColor)
  function disc(r: number, y: number, z: number, mat: T.Material) {
    const m = new T.Mesh(new T.CylinderGeometry(r, r, 0.014, 128), mat)
    m.rotation.x = Math.PI / 2
    return place(m, 0, y, z)
  }
  // Ambient occlusion at sub-millimetre gaps persists under diffuse studio light.
  function contactEdge(radius: number, falloff: number, y: number, z: number) {
    const geometry = new T.RingGeometry(radius, radius + falloff, 192, 4)
    const positions = geometry.getAttribute('position')
    const rgba: number[] = []
    for (let i = 0; i < positions.count; i++) {
      const distance = Math.hypot(positions.getX(i), positions.getY(i)) - radius
      const weight = 1 - T.MathUtils.clamp(distance / falloff, 0, 1)
      rgba.push(0.028, 0.032, 0.036, 0.12 * weight * weight)
    }
    geometry.setAttribute('color', new T.Float32BufferAttribute(rgba, 4))
    const shade = new T.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
    })
    return place(new T.Mesh(geometry, shade), 0, y, z)
  }
  const wy = -2.12
  const outerShadow = contactEdge(2.09, 0.045, wy, 0.599)
  const wheelEdge = surface(initial.wheelEdge, 0.14),
    wheel = surface(initial.wheel, 0, 0.72)
  disc(2.1, wy, 0.596, wheelEdge)
  const wheelFace = disc(2.074, wy, 0.607, wheel)
  const printMask = artwork(768, 768, (c) => {
    c.fillStyle = '#000'
    c.fillRect(0, 0, 768, 768)
    c.fillStyle = '#fff'
    c.textAlign = 'center'
    c.font = 'bold 46px Arial'
    c.fillText('MENU', 384, 97)
    function triangle(x: number, y: number, d: number) {
      c.beginPath()
      c.moveTo(x, y - 14)
      c.lineTo(x + d * 20, y)
      c.lineTo(x, y + 14)
      c.fill()
    }
    const iconScale = 1.12
    for (const d of [-1, 1]) {
      c.save()
      c.translate(384 + 306 * d, 384)
      c.scale(d * iconScale, iconScale)
      triangle(-18, 0, 1)
      triangle(2, 0, 1)
      c.fillRect(21, -14, 5, 28)
      c.restore()
    }
    c.translate(384, 694)
    c.scale(iconScale, iconScale)
    triangle(-28, 0, 1)
    c.fillRect(1, -14, 7, 28)
    c.fillRect(14, -14, 7, 28)
  })
  printMask.colorSpace = T.NoColorSpace
  const whiteInk = new T.MeshBasicMaterial({
    color: 0xffffff,
    alphaMap: printMask,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  })
  const labels = place(new T.Mesh(new T.PlaneGeometry(4.12, 4.12), whiteInk), 0, wy, 0.618)
  const rocker = new T.Group()
  rocker.position.set(0, wy, 0.607)
  model.add(rocker)
  rocker.attach(wheelFace)
  rocker.attach(labels)
  const tilt = new T.Vector2(),
    tiltTarget = new T.Vector2()
  const shadeColors = outerShadow.geometry.getAttribute('color')
  const shadePositions = outerShadow.geometry.getAttribute('position')
  const restingShade = new Float32Array(shadeColors.array)
  let wheelDown = false,
    holdTiltUntil = 0
  function updateWheelPress(seconds: number, reducedMotion: boolean) {
    if (!wheelDown && performance.now() >= holdTiltUntil) tiltTarget.set(0, 0)
    if (tilt.equals(tiltTarget)) return false
    const step = reducedMotion ? 1 : Math.min(1, seconds / (wheelDown ? 0.04 : 0.075))
    tilt.x += T.MathUtils.clamp(tiltTarget.x - tilt.x, -step, step)
    tilt.y += T.MathUtils.clamp(tiltTarget.y - tilt.y, -step, step)
    rocker.rotation.set(-tilt.y * 0.004, tilt.x * 0.004, 0)
    // Deepen only the part of the existing seam under the pressed quadrant.
    for (let i = 0; i < shadeColors.count; i++) {
      const facing = (tilt.x * shadePositions.getX(i) + tilt.y * shadePositions.getY(i)) / 2.1
      shadeColors.setW(i, restingShade[4 * i + 3] * (1 + 2 * Math.max(0, facing)))
    }
    shadeColors.needsUpdate = true
    return true
  }
  contactEdge(0.757, 0.038, wy, 0.615)
  const centerEdge = surface(initial.centerEdge)
  const centerRim = disc(0.763, wy, 0.623, centerEdge)
  const centerCap = disc(0.737, wy, 0.635, plastic)
  let centerDown = false,
    pressDepth = 0,
    releaseAfter = 0
  function updateCenterPress(seconds: number, reducedMotion: boolean) {
    const target = centerDown || performance.now() < releaseAfter ? 1 : 0
    if (target === pressDepth) return false
    const step = reducedMotion ? 1 : seconds / (target ? 0.045 : 0.085)
    pressDepth += T.MathUtils.clamp(target - pressDepth, -step, step)
    centerCap.position.z = 0.635 - 0.019 * pressDepth
    centerRim.position.z = 0.623 - 0.009 * pressDepth
    return true
  }
  const finishMaterials = { face: faceplateMaterial, wheel, wheelEdge, center: plastic, centerEdge }
  const finishColors = (Object.keys(finishMaterials) as (keyof typeof initial)[]).map((key) => ({
    color: finishMaterials[key].color,
    white: new T.Color(finishes.white[key]),
    black: new T.Color(finishes.black[key]),
    u2: new T.Color(finishes.u2[key]),
  }))
  function setFinishBlend(blend: number) {
    const stage = Math.min(1, blend)
    const eased = T.MathUtils.smootherstep(stage, 0, 1)
    for (const { color, white, black, u2 } of finishColors) {
      if (blend <= 1) color.lerpColors(white, black, eased)
      else color.lerpColors(black, u2, T.MathUtils.smootherstep(blend - 1, 0, 1))
    }
    steel.color.lerpColors(
      new T.Color(steelColor),
      new T.Color(0x090a0c),
      blend <= 1 ? 0 : T.MathUtils.smootherstep(blend - 1, 0, 1),
    )
    steel.roughness = 1
    const isU2 = blend >= 1.5
    setU2Blend(blend)
    u2Engraving.visible = isU2
    setRearEdition(isU2)
  }
  const { holdParts, toggleHold, updateHold, isLocked, setU2Blend } = addTopControls(place)
  const dock = makeDock()
  dock.position.set(0, -5.2, topCenterZ)
  model.add(dock)
  return {
    model,
    setFinishBlend,
    showBootScreen: menu.showBootScreen,
    holdParts,
    toggleHold,
    updateHold,
    updateCenterPress,
    updateWheelPress,
    pressWheel(x: number, y: number) {
      tiltTarget.set(x, y).normalize()
      wheelDown = true
      holdTiltUntil = performance.now() + 65
    },
    releaseWheel(cancel = false) {
      wheelDown = false
      if (cancel) holdTiltUntil = 0
    },
    setCenterPressed(down: boolean) {
      centerDown = down
      // Even a tap completed between frames gets a visible downstroke.
      if (down) releaseAfter = performance.now() + 65
    },
    wheel: { y: wy, z: 0.614, radius: 2.1, centerRadius: 0.763 },
    get asleep() {
      return menu.asleep
    },
    sleep() {
      if (!isLocked()) menu.sleep()
    },
    centerHoldAction() {
      const action = !isLocked() && !menu.asleep && menu.centerHoldAction()
      if (action)
        return () => {
          if (!isLocked() && !menu.asleep) action()
        }
    },
    select() {
      if (!isLocked() && !menu.wakeFromSleep()) menu.select()
    },
    togglePlayback() {
      if (!isLocked() && !menu.wakeFromSleep()) menu.togglePlayback()
    },
    get canScan() {
      return !isLocked() && !menu.asleep && menu.canScan
    },
    startScan(direction: number) {
      if (!isLocked() && !menu.asleep) return menu.startScan(direction)
    },
    skip(delta: number) {
      if (!isLocked() && !menu.wakeFromSleep()) menu.skip(delta)
    },
    back() {
      if (!isLocked() && !menu.wakeFromSleep()) menu.back()
    },
    step(direction: number, listMultiplier = 1) {
      if (!isLocked() && !menu.asleep) menu.step(direction, listMultiplier)
    },
    turnGameWheel(radians: number, crossedDetent: boolean) {
      return !isLocked() && !menu.asleep && menu.turnGameWheel(radians, crossedDetent)
    },
  }
}
