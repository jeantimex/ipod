export function mediaTime(seconds: number) {
  const value = Math.max(0, Math.round(seconds))
  const hours = Math.floor(value / 3600)
  const minutes = Math.floor(value / 60) % 60
  return (
    (hours ? hours + ':' + String(minutes).padStart(2, '0') : minutes) +
    ':' +
    String(value % 60).padStart(2, '0')
  )
}
// Both video sources use the original 320 x 240 LCD coordinate system.
export function paintVideoTimeline(
  ctx: CanvasRenderingContext2D,
  currentTime: number,
  duration: number,
  classic?: { title: string; paused: boolean },
) {
  if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(currentTime)) return
  ctx.save()
  const seconds = Math.floor(currentTime)
  const remaining = Math.ceil(Math.max(0, duration - currentTime))
  if (classic) {
    ctx.fillStyle = '#030a14de'
    ctx.fillRect(0, 0, 320, 22)
    ctx.fillRect(0, 211, 320, 29)
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 13px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(classic.title, 160, 16, 204)
    ctx.fillRect(289, 6, 20, 10)
    ctx.fillRect(309, 9, 2, 4)
    if (classic.paused) {
      ctx.fillRect(271, 5, 4, 12)
      ctx.fillRect(278, 5, 4, 12)
    } else ctx.fill(new Path2D('M272 5 L283 11 L272 17Z'))
    ctx.fillText(mediaTime(seconds), 35, 230, 60)
    ctx.fillText('−' + mediaTime(remaining), 285, 230, 62)
    const fill = ctx.createLinearGradient(0, 218, 0, 232)
    fill.addColorStop(0, '#a6bed7')
    fill.addColorStop(0.55, '#fff')
    fill.addColorStop(1, '#c8dcee')
    ctx.fillStyle = fill
    ctx.fillRect(69, 218, 182, 14)
    const x = 76 + 168 * Math.max(0, Math.min(1, currentTime / duration))
    ctx.translate(x, 225)
    ctx.rotate(Math.PI / 4)
    ctx.fillStyle = '#5aafd9'
    ctx.fillRect(-5, -5, 10, 10)
    ctx.restore()
    return
  }
  const time = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  // The 2005 video overlay places both times beneath a single inset track.
  const left = 22,
    top = 194,
    width = 276,
    height = 9
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(left, top, width, height, 3)
  ctx.strokeStyle = 'rgba(255,255,255,.8)'
  ctx.lineWidth = 1
  ctx.fillStyle = 'rgba(0,0,0,.55)'
  ctx.fill()
  ctx.stroke()
  ctx.clip()
  ctx.fillStyle = '#f6f6f6'
  ctx.fillRect(left, top, width * Math.min(1, currentTime / duration), height)
  ctx.restore()
  ctx.font = 'bold 13px sans-serif'
  ctx.fillStyle = '#fff'
  ctx.shadowColor = '#222'
  ctx.shadowBlur = 2
  ctx.textAlign = 'left'
  ctx.fillText(time(seconds), left, 222)
  ctx.textAlign = 'right'
  ctx.fillText('−' + time(remaining), left + width, 222)
  ctx.restore()
}

export function paintBrightness(ctx: CanvasRenderingContext2D, brightness: number) {
  ctx.save()
  ctx.fillStyle = '#081123db'
  ctx.beginPath()
  ctx.roundRect(18, 184, 284, 38, 7)
  ctx.fill()
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.font = '16px Arial'
  ctx.fillText('☀', 39, 209)
  ctx.font = '26px Arial'
  ctx.fillText('☀', 279, 212)
  ctx.fillStyle = '#16253d'
  ctx.fillRect(60, 199, 198, 9)
  const fill = ctx.createLinearGradient(0, 200, 0, 207)
  fill.addColorStop(0, '#e4f4ff')
  fill.addColorStop(1, '#66baf4')
  ctx.fillStyle = fill
  ctx.fillRect(61, 200, 196 * brightness, 7)
  ctx.restore()
}
