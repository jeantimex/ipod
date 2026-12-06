import * as T from 'three'
export function surface(color: T.ColorRepresentation, metalness = 0, roughness = 0.35) {
  return new T.MeshStandardMaterial({ color, metalness, roughness })
}
export function artwork(w: number, h: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  paint(ctx)
  const texture = new T.CanvasTexture(c)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}
export type PlaceMesh = (mesh: T.Mesh, x: number, y: number, z: number) => T.Mesh
