import * as T from 'three'
import signaturesSvg from '../assets/u2-signatures.svg?raw'
import rearMarks from '../assets/rear-marks.svg?raw'
import { appleMark } from './apple-mark'
import { artwork } from './materials'

/**
 * Build the U2 rear engraving with vector shapes and canvas text directly on the
 * shell surface, keeping the artwork sharp at every viewing distance.
 */
export function makeU2Engraving() {
  const signaturesDocument = new DOMParser().parseFromString(signaturesSvg, 'image/svg+xml')
  const signaturePaths = Array.from(
    signaturesDocument.querySelectorAll('path'),
    (path) => new Path2D(path.getAttribute('d')!),
  )
  const texture = artwork(1220, 2080, (ctx) => {
    ctx.scale(2, 2)

    function engraved(draw: () => void) {
      ctx.save()
      ctx.translate(0, 0.8)
      ctx.fillStyle = '#4e5357'
      ctx.strokeStyle = ctx.fillStyle
      draw()
      ctx.restore()
      ctx.save()
      ctx.translate(0, -0.2)
      ctx.fillStyle = '#d9dcdd'
      ctx.strokeStyle = ctx.fillStyle
      draw()
      ctx.restore()
    }

    // Keep the four autographs and captions together as one traced engraving.
    engraved(() => {
      ctx.save()
      ctx.translate(65, 38)
      ctx.scale(480 / 633, 304 / 402)
      for (const path of signaturePaths) ctx.fill(path)
      ctx.restore()
    })

    engraved(() => {
      ctx.save()
      ctx.translate(253, 358)
      ctx.scale(4.45, 4.45)
      ctx.fill(appleMark)
      ctx.restore()
    })

    ctx.textAlign = 'center'
    ctx.font = '500 79px Arial'
    engraved(() => ctx.fillText('iPod', 305, 599, 153))
    ctx.font = '500 27px Arial'
    engraved(() => ctx.fillText('Special Edition', 305, 645))

    // The pale U2 cartouche is part of the etched edition artwork.
    ctx.save()
    ctx.fillStyle = '#c9cccd'
    ctx.beginPath()
    ctx.roundRect(278, 672, 54, 42, 7)
    ctx.fill()
    ctx.fillStyle = '#202326'
    ctx.font = '300 31px "Helvetica Neue", Arial, sans-serif'
    ctx.fillText('U2', 305, 703)
    ctx.restore()

    ctx.lineWidth = 3.2
    ctx.beginPath()
    ctx.roundRect(251, 809, 108, 49, 7)
    engraved(() => ctx.stroke())
    ctx.font = 'bold 30px Arial'
    engraved(() => ctx.fillText('30GB', 305, 845))
    ctx.font = '10px Arial'
    engraved(() =>
      ctx.fillText(
        'Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065',
        305,
        903,
        451,
      ),
    )
    engraved(() =>
      ctx.fillText(
        'Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.',
        305,
        917,
        426,
      ),
    )

    const marks = new DOMParser().parseFromString(rearMarks, 'image/svg+xml')
    ctx.save()
    ctx.translate(305 - 221 / 2, 930)
    ctx.fillStyle = '#d9dcdd'
    for (const outline of Array.from(marks.querySelectorAll('path'))) {
      ctx.fill(new Path2D(outline.getAttribute('d')!), 'evenodd')
    }
    ctx.restore()
  })
  const material = new T.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    side: T.DoubleSide,
  })
  return new T.Mesh(new T.PlaneGeometry(6.1, 10.4), material)
}
