import * as T from 'three'
import { artwork, type PlaceMesh } from './materials'
export function addDisplay(
  place: PlaceMesh,
  sy: number,
  faceZ: number,
  faceplateMaterial: T.MeshPhysicalMaterial,
) {
  let selection = 0
  const items = ['Music', 'Photos', 'Videos', 'Extras', 'Settings', 'Shuffle Songs', 'Now Playing']
  function lcd() {
    return artwork(640, 480, (c) => {
      c.fillStyle = '#f5f7f8'
      c.fillRect(0, 0, 640, 480)
      const bar = c.createLinearGradient(0, 0, 0, 47)
      bar.addColorStop(0, '#fbfcfd')
      bar.addColorStop(1, '#b0bac7')
      c.fillStyle = bar
      c.fillRect(0, 0, 640, 47)
      c.fillStyle = '#48525b'
      c.fillRect(0, 46, 640, 2)
      c.textAlign = 'center'
      c.fillStyle = '#101820'
      c.font = 'bold 35px Arial'
      c.fillText('iPod', 320, 36)
      c.strokeStyle = '#52616a'
      c.lineWidth = 3
      c.strokeRect(564, 13, 49, 21)
      c.fillStyle = '#65717a'
      c.fillRect(614, 18, 5, 10)
      const bat = c.createLinearGradient(0, 16, 0, 31)
      bat.addColorStop(0, '#b8eb85')
      bat.addColorStop(1, '#55a541')
      c.fillStyle = bat
      c.fillRect(568, 17, 40, 13)
      c.textAlign = 'left'
      c.font = 'bold 34px Arial'
      items.forEach((label, i) => {
        const y = 49 + i * 55
        if (i === selection) {
          const g = c.createLinearGradient(0, y, 0, y + 55)
          g.addColorStop(0, '#6eb6f8')
          g.addColorStop(1, '#2371ce')
          c.fillStyle = g
          c.fillRect(0, y, 640, 55)
        }
        c.fillStyle = i === selection ? '#fff' : '#151d25'
        c.fillText(label, 14, y + 39)
        if (i < 5) {
          c.strokeStyle = c.fillStyle
          c.lineWidth = 4
          c.beginPath()
          c.moveTo(614, y + 17)
          c.lineTo(624, y + 27)
          c.lineTo(614, y + 37)
          c.stroke()
        }
      })
    })
  }
  // Sample the LCD directly; only the surface reflection responds to studio light.
  const display = new T.MeshPhysicalMaterial({
    color: 0x000000,
    emissive: 0xffffff,
    emissiveMap: lcd(),
    toneMapped: false,
    ior: faceplateMaterial.ior,
    roughness: faceplateMaterial.roughness,
  })
  place(new T.Mesh(new T.PlaneGeometry(5.04, 3.78), display), 0, sy, faceZ)
  return (direction: number) => {
    selection = (selection + direction + items.length) % items.length
    // Each menu update replaces a GPU texture. Release the previous one immediately.
    display.emissiveMap?.dispose()
    display.emissiveMap = lcd()
  }
}
