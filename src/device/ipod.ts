import * as T from 'three'
import { slab, topCenterZ } from './case-geometry'
import { surface, artwork } from './materials'
import { makeDock } from './dock'
import { finishRearShell } from './rear-shell'
import { addDisplay } from './display'
import { addTopControls } from './top-controls'
const finishes = {
  white: {
    face: 0xf4f3ef,
    wheel: 0xbfc1bd,
    center: 0xf7f6f1,
    wheelEdge: 0xa8acab,
    centerEdge: 0xb9bbb7,
  },
  black: {
    face: 0x090909,
    wheel: 0x242423,
    center: 0x131313,
    wheelEdge: 0x171717,
    centerEdge: 0x222221,
  },
}
export type Finish = keyof typeof finishes
export function makeIpod(onDisplayPaint: () => void, waveColor: (layer: number) => string) {
  const initial = finishes.white
  const model = new T.Group()
  function place(mesh: T.Mesh, x: number, y: number, z: number) {
    mesh.position.set(x, y, z)
    model.add(mesh)
    return mesh
  }
  const steel = surface(0xd1d7dc, 1, 0.115)
  const shell = slab(6.1, 10.4, 0.32, 0.695, 0.225, steel, true, 0.275, 0.009)
  finishRearShell(shell, steel)
  place(shell, 0, 0, -0.32)
  place(slab(6.09, 10.39, 0.531, 0.008, 0.009, surface(0x787c7d, 0.7, 0.28)), 0, 0, 0.39)
  const plastic = new T.MeshPhysicalMaterial({
    color: initial.center,
    roughness: 0.24,
    clearcoat: 1,
    clearcoatRoughness: 0.17,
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
  place(new T.Mesh(new T.ShapeGeometry(outline, 16), surface(0x303538, 0.14, 0.26)), 0, sy, faceZ)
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
    place(new T.Mesh(geometry, shade), 0, y, z)
  }
  const wy = -2.12
  contactEdge(2.09, 0.045, wy, 0.599)
  const wheelEdge = surface(initial.wheelEdge, 0.14),
    wheel = surface(initial.wheel, 0, 0.56)
  disc(2.1, wy, 0.596, wheelEdge)
  disc(2.074, wy, 0.607, wheel)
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
  place(new T.Mesh(new T.PlaneGeometry(4.12, 4.12), whiteInk), 0, wy, 0.618)
  contactEdge(0.757, 0.038, wy, 0.615)
  const centerEdge = surface(initial.centerEdge)
  disc(0.763, wy, 0.623, centerEdge)
  disc(0.737, wy, 0.635, plastic)
  const finishMaterials = { face: faceplateMaterial, wheel, wheelEdge, center: plastic, centerEdge }
  const finishColors = (Object.keys(finishMaterials) as (keyof typeof initial)[]).map((key) => ({
    color: finishMaterials[key].color,
    white: new T.Color(finishes.white[key]),
    black: new T.Color(finishes.black[key]),
  }))
  function setFinishBlend(blend: number) {
    const eased = T.MathUtils.smootherstep(blend, 0, 1)
    for (const { color, white, black } of finishColors) color.lerpColors(white, black, eased)
  }
  const { holdParts, toggleHold, updateHold, isLocked } = addTopControls(place)
  const dock = makeDock()
  dock.position.set(0, -5.2, topCenterZ)
  model.add(dock)
  return {
    model,
    setFinishBlend,
    holdParts,
    toggleHold,
    updateHold,
    wheel: { y: wy, z: 0.614, radius: 2.1, centerRadius: 0.763 },
    centerHoldAction() {
      const action = !isLocked() && menu.centerHoldAction()
      if (action)
        return () => {
          if (!isLocked()) action()
        }
    },
    select() {
      if (!isLocked()) menu.select()
    },
    togglePlayback() {
      if (!isLocked()) menu.togglePlayback()
    },
    skip(delta: number) {
      if (!isLocked()) menu.skip(delta)
    },
    back() {
      if (!isLocked()) menu.back()
    },
    step(direction: number) {
      if (!isLocked()) menu.step(direction)
    },
    turnGameWheel(radians: number, crossedDetent: boolean) {
      return !isLocked() && menu.turnGameWheel(radians, crossedDetent)
    },
  }
}
