import * as T from 'three'

// Both arcade games draw in the fifth-generation LCD's logical pixel coordinates.
export function makeArcadeScreen() {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 480
  const ctx = canvas.getContext('2d')!
  ctx.scale(2, 2)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 8
  return { ctx, texture }
}
