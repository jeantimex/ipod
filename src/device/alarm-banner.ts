import * as T from 'three'
import { artwork, type PlaceMesh } from './materials'

// Games and videos replace the LCD texture. A separate, normally hidden plane
// keeps the alarm on the device even while one of those screens is running.
export function makeAlarmBanner(place: PlaceMesh, y: number, z: number, repaint: () => void) {
  const texture = artwork(640, 64, () => {})
  const ctx = (texture.image as HTMLCanvasElement).getContext('2d')!
  const material = new T.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  })
  const mesh = place(new T.Mesh(new T.PlaneGeometry(5.04, 0.504), material), 0, y - 1.48, z + 0.002)
  mesh.visible = false
  let timer: number
  function hide() {
    clearTimeout(timer)
    mesh.visible = false
    repaint()
  }
  return {
    hide,
    show(message: string) {
      ctx.clearRect(0, 0, 640, 64)
      ctx.font = '600 32px "Source Sans 3", sans-serif'
      const width = Math.min(630, Math.ceil(ctx.measureText(message).width) + 48)
      const gradient = ctx.createLinearGradient(0, 4, 0, 60)
      gradient.addColorStop(0, '#fff')
      gradient.addColorStop(1, '#d5dee7')
      ctx.fillStyle = gradient
      ctx.strokeStyle = '#788795'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.roundRect((640 - width) / 2, 4, width, 56, 8)
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = '#252b30'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(message, 320, 32)
      texture.needsUpdate = true
      mesh.visible = true
      repaint()
      clearTimeout(timer)
      timer = window.setTimeout(hide, 8000)
    },
  }
}
