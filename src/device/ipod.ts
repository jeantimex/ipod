import { classic, original } from '../model'
import * as T from 'three'
import { addOriginalTop } from './original-top'
import { steelFront, slab, topCenterZ, body, rearJoint, frontZ } from './case-geometry'
import { surface, artwork } from './materials'
import { addScrollWheel } from './scroll-wheel'
import { makeDock } from './dock'
import { finishRearShell, u2SteelColor } from './rear-shell'
import { addOriginalDisplay } from './original-display'
import { addDisplay } from './display'
import { addTopControls } from './top-controls'
const finishes = {
  white: {
    face: 0xf1f3f4,
    wheel: 0xc2c3c1,
    center: 0xf6f6f4,
    wheelEdge: 0xa8acab,
    centerEdge: 0xb9bbb7,
  },
  black: {
    face: 0x090909,
    wheel: 0x2f2f2e,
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
// Neutral steel reflectance, converted from sRGB by Three.js.
const steelColor = 0xc6c9cc

function makeWheelGrain() {
  const size = 256
  const data = new Uint8Array(size * size * 4)
  let seed = 0x51a7c3
  for (let i = 0; i < size * size; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const n = (seed >>> 24) / 255
    const height = Math.round(118 + n * 20)
    // Green channel drives roughness (~0.45–0.51) for a fine bead-blasted satin finish.
    const rough = Math.round(115 + n * 15)
    const p = i * 4
    data[p] = height
    data[p + 1] = rough
    data[p + 2] = 0
    data[p + 3] = 255
  }
  const tex = new T.DataTexture(data, size, size)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.repeat.set(3, 3)
  tex.colorSpace = T.NoColorSpace
  tex.generateMipmaps = true
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}
// Fine, deterministic variation across the satin aluminium. The soft falloff
// represents the studio's overhead lighting. Specular highlights move with the case.
function satinFinish() {
  const w = 512,
    h = 864
  const texture = artwork(w, h, (c) => {
    const pixels = c.createImageData(w, h)
    let seed = 32771
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
        const grain = ((seed >>> 24) / 255 - 0.5) * 18
        const rim = Math.max(0, 1 - Math.min(x, y, w - 1 - x, h - 1 - y) / 26)
        const shade = 248 - (38 * y) / h - (6 * x) / w + grain - 60 * rim * rim
        const i = 4 * (y * w + x)
        pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = shade
        pixels.data[i + 3] = 255
      }
    }
    c.putImageData(pixels, 0, 0)
  })
  return texture
}
export type Finish = keyof typeof finishes
export function makeIpod(
  onDisplayPaint: () => void,
  waveColor: (layer: number) => string,
  environment: T.Texture | null,
) {
  const palette = classic
    ? {
        white: {
          face: 0xf1f2f4,
          wheel: 0xf9faf9,
          center: 0xf1f2f4,
          wheelEdge: 0xa1a3a4,
          centerEdge: 0x999b9e,
        },
        black: {
          face: 0x63646a,
          wheel: 0x29292b,
          center: 0x63646a,
          wheelEdge: 0x151516,
          centerEdge: 0x171718,
        },
      }
    : finishes
  const initial = palette.white
  const model = new T.Group()
  const { width, height, corner, wheelRadius, lcdWidth } = body
  function place(mesh: T.Mesh, x: number, y: number, z: number) {
    mesh.position.set(x, y, z)
    model.add(mesh)
    return mesh
  }
  const steel = surface(steelColor, 1, 1)
  // Tilt the reflected softboxes across the mirror back, keeping the LCD lighting fixed.
  steel.envMap = environment
  steel.envMapRotation.set(0.12, 0.035, -0.32)
  steel.envMapIntensity = 1
  const shell = slab(
    width,
    height,
    corner - 0.225,
    steelFront - rearJoint,
    0.225,
    steel,
    true,
    body.backFillet,
    0.009,
  )
  const setRearEdition = finishRearShell(shell, steel)
  place(shell, 0, 0, rearJoint)
  place(
    slab(
      width - 0.01,
      height - 0.01,
      corner - 0.014,
      0.008,
      0.009,
      original ? surface(0xc4c5c6, 0.15, 0.32) : surface(0x55585a, 0.7, 0.28),
    ),
    0,
    0,
    steelFront + 0.015,
  )
  // Classic uses the same satin finish on the center button as on the face.
  const centerMaterial = new T.MeshPhysicalMaterial({
    color: initial.center,
    metalness: 0,
    ior: 1.585,
    roughness: 0.28,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
  })
  // Dual-layer clear polycarbonate hardcoat over a pigmented white or black body.
  const faceplateMaterial = new T.MeshPhysicalMaterial({
    color: original ? 0xf9f8f6 : initial.face,
    metalness: 0,
    ior: 1.585,
    roughness: 0.14,
    vertexColors: true,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
  })
  const sy = original ? 2.88 : classic ? 2.72 : 2.56,
    faceZ = frontZ
  const outline = new T.Shape()
  const x = lcdWidth / 2 + 0.1,
    y = original ? 1.745 : 2.01,
    r = original ? 0.14 : classic ? 0.13 : 0.09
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
  const bevel = original ? 0.104 : classic ? 0.186 : 0.074
  const front = classic ? new T.MeshPhysicalMaterial({ color: initial.face }) : faceplateMaterial
  if (classic) {
    const grain = makeWheelGrain()
    front.map = satinFinish()
    centerMaterial.map = front.map.clone()
    centerMaterial.map.rotation = -Math.PI / 2
    centerMaterial.map.center.set(0.5, 0.5)
    centerMaterial.map.repeat.set(0.86, 0.86)
    for (const metal of [front, centerMaterial]) {
      metal.metalness = 0.68
      metal.envMap = environment
      metal.envMapIntensity = 1.16
      metal.roughness = 1
      metal.roughnessMap = grain
      metal.bumpMap = grain
      metal.bumpScale = 0.003
      metal.clearcoat = 0.06
      metal.clearcoatRoughness = 0.36
    }
  }
  const face = slab(
    width - (original ? 0.14 : 0.01),
    height - (original ? 0.14 : 0.01),
    corner - (original ? 0.07 : 0.005) - bevel,
    frontZ - (steelFront + 0.029) - bevel,
    bevel,
    front,
    false,
    0.009,
    bevel,
    aperture,
    classic ? 0.395 : bevel,
  )
  if (classic) {
    const pos = face.geometry.getAttribute('position')
    const uv = new T.BufferAttribute(new Float32Array(pos.count * 2), 2)
    for (let i = 0; i < pos.count; i++)
      uv.setXY(i, pos.getX(i) / width + 0.5, pos.getY(i) / height + 0.5)
    face.geometry.setAttribute('uv', uv)
  }
  if (!classic) {
    // The pigmented backing is less visible through the rounded clear edge.
    // Attenuate only the diffuse color so the hardcoat still catches a bright rim.
    const normals = face.geometry.getAttribute('normal')
    const tint = new Float32Array(normals.count * 3)
    for (let i = 0; i < normals.count; i++) {
      const edge = 1 - Math.max(0, normals.getZ(i))
      if (original) {
        const shade = 1 - 0.18 * edge - 0.32 * Math.sin(Math.PI * edge)
        tint.set([shade, shade, shade], i * 3)
        continue
      }
      tint.set([1 - 0.39 * edge, 1 - 0.35 * edge, 1 - 0.32 * edge], i * 3)
    }
    face.geometry.setAttribute('color', new T.BufferAttribute(tint, 3))
  }
  place(face, 0, 0, steelFront + 0.029)
  if (original) {
    // A clear lip wraps the white backing and catches the softboxes at grazing angles.
    const lip = new T.MeshPhysicalMaterial({
      color: 0xbcc0c1,
      ior: 1.585,
      roughness: 0.09,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      envMap: environment,
      envMapIntensity: 1.3,
    })
    const inset = 0.17
    const inner = new T.Shape()
    for (let i = 0; i < 4; i++) {
      const x = (width / 2 - corner) * (i === 0 || i === 3 ? 1 : -1)
      const y = (height / 2 - corner) * (i < 2 ? 1 : -1)
      inner.absarc(x, y, corner - inset, (i * Math.PI) / 2, ((i + 1) * Math.PI) / 2, false)
    }
    const rim = slab(
      width - 0.01,
      height - 0.01,
      corner - 0.064,
      frontZ - steelFront - 0.09,
      0.059,
      lip,
      false,
      0.009,
      0.059,
      inner.getPoints(20),
    )
    rim.renderOrder = 1
    place(rim, 0, 0, steelFront + 0.032)
  }
  const window = new T.Path()
  const half = lcdWidth / 2
  const aspect = original ? 0.81 : 0.75
  window.moveTo(-half, -half * aspect)
  window.lineTo(-half, half * aspect)
  window.lineTo(half, half * aspect)
  window.lineTo(half, -half * aspect)
  window.closePath()
  outline.holes.push(window)
  const bezelMaterial = new T.MeshPhysicalMaterial({
    color: original ? 0x54534f : 0x090a0c,
    metalness: 0,
    ior: faceplateMaterial.ior,
    roughness: 0.14,
    clearcoat: faceplateMaterial.clearcoat,
    clearcoatRoughness: faceplateMaterial.clearcoatRoughness,
  })
  place(new T.Mesh(new T.ShapeGeometry(outline, 16), bezelMaterial), 0, sy, faceZ)
  const menu = (original ? addOriginalDisplay : addDisplay)(
    place,
    sy,
    faceZ,
    faceplateMaterial,
    onDisplayPaint,
    waveColor,
  )
  const { holdParts, toggleHold, updateHold, isLocked, setU2Blend } = original
    ? addOriginalTop(place, steel)
    : addTopControls(place)
  function addClickWheel() {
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
    const wy = classic ? -2.13 : -2.12
    const ratio = wheelRadius / 2.1
    const outerShadow = contactEdge(wheelRadius - 0.01, 0.045, wy, 0.599)
    const wheelGrain = makeWheelGrain()
    const wheelEdge = surface(initial.wheelEdge, 0, 0.34),
      wheel = new T.MeshPhysicalMaterial({
        color: initial.wheel,
        metalness: 0,
        ior: 1.54,
        roughness: 1,
        roughnessMap: wheelGrain,
        bumpMap: wheelGrain,
        bumpScale: 0.0012,
      })
    disc(wheelRadius, wy, 0.596, wheelEdge)
    const wheelFace = disc(wheelRadius - (classic ? 0.012 : 0.026), wy, 0.607, wheel)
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
    const whiteInk = new T.MeshStandardMaterial({
      color: 0xf4f5f6,
      roughness: 0.52,
      metalness: 0,
      alphaMap: printMask,
      transparent: true,
      depthWrite: false,
      fog: false,
    })
    const labels = place(
      new T.Mesh(new T.PlaneGeometry(4.12 * ratio, 4.12 * ratio), whiteInk),
      0,
      wy,
      0.618,
    )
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
        const facing =
          (tilt.x * shadePositions.getX(i) + tilt.y * shadePositions.getY(i)) / wheelRadius
        shadeColors.setW(i, restingShade[4 * i + 3] * (1 + 2 * Math.max(0, facing)))
      }
      shadeColors.needsUpdate = true
      return true
    }
    contactEdge(0.757 * ratio, 0.038, wy, 0.615)
    const centerEdge = surface(initial.centerEdge)
    const centerRim = disc(0.763 * ratio, wy, 0.623, centerEdge)
    const centerCap = disc(0.737 * ratio, wy, 0.635, centerMaterial)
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
    const finishMaterials = { face: front, wheel, wheelEdge, center: centerMaterial, centerEdge }
    const finishColors = (Object.keys(finishMaterials) as (keyof typeof initial)[]).map((key) => ({
      color: finishMaterials[key].color,
      white: new T.Color(palette.white[key]),
      black: new T.Color(palette.black[key]),
      u2: new T.Color(finishes.u2[key]),
    }))
    const standardSteel = new T.Color(steelColor)
    const blackChromeSteel = new T.Color(u2SteelColor)
    const neutralTint = new T.Color(0xffffff)
    const silverInk = new T.Color(0x909eae)
    const lightInk = whiteInk.color.clone()
    function setFinishBlend(blend: number) {
      const stage = Math.min(1, blend)
      const eased = T.MathUtils.smootherstep(stage, 0, 1)
      if (classic) whiteInk.color.lerpColors(silverInk, lightInk, eased)
      for (const { color, white, black, u2 } of finishColors) {
        if (blend <= 1) color.lerpColors(white, black, eased)
        else color.lerpColors(black, u2, T.MathUtils.smootherstep(blend - 1, 0, 1))
      }
      const isU2 = blend >= 1.5
      if (isU2) {
        // U2 albedo map already encodes both black-chrome steel and laser-etched silver.
        steel.color.copy(neutralTint)
      } else {
        steel.color.lerpColors(
          standardSteel,
          blackChromeSteel,
          blend <= 1 ? 0 : T.MathUtils.smootherstep(blend, 1, 1.5),
        )
      }
      steel.roughness = 1
      setU2Blend(blend)
      setDockFinish(blend)
      setRearEdition(isU2)
    }
    const { group: dock, setFinishBlend: setDockFinish } = makeDock()
    dock.position.set(0, -height / 2, topCenterZ)
    model.add(dock)
    return {
      setFinishBlend,
      rotateWheel: undefined,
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
      wheel: { y: wy, z: 0.614, radius: wheelRadius, centerRadius: 0.763 * ratio },
    }
  }
  const controls = original ? addScrollWheel(place, makeWheelGrain()) : addClickWheel()
  return {
    model,
    screen: menu.screen,
    videoLayer: menu.videoLayer,
    ...controls,
    showBootScreen: menu.showBootScreen,
    holdParts,
    toggleHold() {
      toggleHold()
      menu.setHold(isLocked())
    },
    updateHold,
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
