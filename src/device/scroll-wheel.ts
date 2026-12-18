import * as T from 'three'
import { artwork, surface, type PlaceMesh } from './materials'
import { body } from './case-geometry'

export const scrollRadius = 2
export function addScrollWheel(place: PlaceMesh, grain: T.Texture) {
  const y = -1.87
  const ivory = new T.MeshPhysicalMaterial({ color: 0xf9f8f6, roughness: 0.31, clearcoat: 0.28 })
  const spinning = ivory.clone()
  spinning.color.setHex(0xf2f1ef)
  spinning.bumpMap = grain
  spinning.bumpScale = 0.008
  spinning.roughness = 0.52
  const seam = surface(0x949290)
  // Contact shading around the raised wheel and the inside lip of each button.
  const shadow = artwork(512, 512, (c) => {
    const fade = c.createRadialGradient(256, 256, 218, 256, 256, 256)
    fade.addColorStop(0, 'rgba(35,31,30,.13)')
    fade.addColorStop(1, 'rgba(35,31,30,0)')
    c.fillStyle = fade
    c.fillRect(0, 0, 512, 512)
  })
  place(
    new T.Mesh(
      new T.PlaneGeometry(5.58, 5.58),
      new T.MeshBasicMaterial({ map: shadow, transparent: true, depthWrite: false }),
    ),
    0,
    y - 0.04,
    0.599,
  )
  // Profiles run from the outside edge towards the hub, in the plane of the face.
  function lathe(points: number[][], material: T.Material, quadrant?: number) {
    const start = quadrant === undefined ? 0 : (quadrant * Math.PI) / 2 - Math.PI / 4 + 0.005
    const length = quadrant === undefined ? Math.PI * 2 : Math.PI / 2 - 0.01
    const geometry = new T.LatheGeometry(
      points.map(([r, z]) => new T.Vector2(r, z)),
      quadrant === undefined ? 192 : 56,
      start,
      length,
    )
    if (quadrant !== undefined) {
      const colors = []
      for (let i = 0; i < geometry.attributes.position.count; i++) {
        const r = points[i % points.length][0]
        const shade = 1 - 0.38 * Math.max(0, (2.23 - r) / 0.21)
        colors.push(shade, shade, shade)
      }
      geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    }
    geometry.rotateX(Math.PI / 2)
    return place(new T.Mesh(geometry, material), 0, y, 0)
  }
  lathe(
    [
      [2.59, 0.6],
      [0, 0.6],
    ],
    seam,
  )
  const wheel = lathe(
    [
      [scrollRadius, 0.601],
      [1.997, 0.633],
      [1.98, 0.658],
      [1.94, 0.667],
      [0.75, 0.667],
      [0.727, 0.655],
      [0.726, 0.607],
    ],
    spinning,
  )
  const hub = lathe(
    [
      [0.704, 0.602],
      [0.704, 0.657],
      [0.69, 0.678],
      [0.65, 0.686],
      [0, 0.69],
    ],
    ivory,
  )
  const buttons = Array.from({ length: 4 }, (_, i) => {
    const plastic = ivory.clone()
    plastic.vertexColors = true
    const key = lathe(
      [
        [2.558, 0.602],
        [2.555, 0.628],
        [2.535, 0.664],
        [2.49, 0.687],
        [2.42, 0.703],
        [2.32, 0.709],
        [2.21, 0.693],
        [2.13, 0.662],
        [2.07, 0.624],
        [2.028, 0.602],
      ],
      plastic,
      i,
    )
    plastic.map = artwork(384, 128, (c) => {
      // White leaves the underlying ivory and contact shading unchanged.
      c.fillStyle = '#fff'
      c.fillRect(0, 0, 384, 128)
      c.translate(192, 64)
      c.fillStyle = '#999998'
      if (i === 2) {
        c.textAlign = 'center'
        c.font = 'bold 80px Arial'
        c.translate(0, 686)
        const letters = Array.from('menu')
        const widths = letters.map((ch) => c.measureText(ch).width + 5)
        let cursor = -widths.reduce((a, b) => a + b) / 2
        for (const [j, ch] of letters.entries()) {
          c.save()
          c.rotate((cursor + widths[j] / 2) / 686)
          cursor += widths[j]
          c.fillText(ch, 0, -686 + 24)
          c.restore()
        }
      } else {
        if (i === 3) c.scale(-1, 1)
        const triangle = new Path2D('M-47 -25 L-5 0 L-47 25Z')
        c.fill(triangle)
        if (i === 0) {
          c.fillRect(10, -25, 14, 50)
          c.fillRect(34, -25, 14, 50)
        } else {
          c.translate(43, 0)
          c.fill(triangle)
          c.fillRect(-5, -25, 14, 50)
        }
      }
    })
    // Project the print onto the curved key in face coordinates. Outside the
    // printed area the texture clamps to its white border.
    const { position, uv } = key.geometry.attributes
    const cx = [0, 2.29, 0, -2.29][i]
    const cy = [-2.29, 0, 2.29, 0][i]
    for (let j = 0; j < position.count; j++) {
      uv.setXY(j, 0.5 + (position.getX(j) - cx) / 1.25, 0.5 + (position.getY(j) - cy) / 0.417)
    }
    return key
  })
  let selected = -1,
    center = false,
    pressed = false,
    until = 0,
    centerUntil = 0,
    moved = false
  function press(button: T.Mesh, down: boolean, seconds: number, reduced: boolean) {
    const delta = (down ? -0.032 : 0) - button.position.z
    if (!delta) return false
    const step = reduced ? 1 : seconds * 0.64
    button.position.z += T.MathUtils.clamp(delta, -step, step)
    return true
  }
  return {
    wheel: { y, z: 0.67, radius: body.wheelRadius, centerRadius: 0.716 },
    setFinishBlend(_blend: number) {},
    rotateWheel(angle: number) {
      wheel.rotation.z -= angle
      moved = true
    },
    pressWheel(x: number, y: number) {
      selected = x > 0 ? 1 : x < 0 ? 3 : y > 0 ? 2 : 0
      pressed = true
      until = performance.now() + 65
    },
    releaseWheel(cancel = false) {
      pressed = false
      if (cancel) until = 0
    },
    setCenterPressed(down: boolean) {
      center = down
      if (down) centerUntil = performance.now() + 65
    },
    updateCenterPress(dt: number, reduced: boolean) {
      return press(hub, center || performance.now() < centerUntil, dt, reduced)
    },
    updateWheelPress(dt: number, reduced: boolean) {
      let changed = moved
      moved = false
      buttons.forEach((b, i) => {
        changed =
          press(b, selected === i && (pressed || performance.now() < until), dt, reduced) || changed
      })
      return changed
    },
  }
}
