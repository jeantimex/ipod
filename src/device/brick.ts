import * as T from 'three'

// Game coordinates are the original 320 × 240 LCD pixels. Render at twice that
// resolution so the chrome edges stay clean when the device is zoomed in.
export function makeBrick(onPaint: () => void, playback: () => boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 480
  const ctx = canvas.getContext('2d')!
  ctx.scale(2, 2)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 8
  const radius = 4,
    paddleHalf = 27,
    paddleY = 230,
    columns = 9
  let x = radius,
    y = 130,
    vx = 0,
    vy = 0,
    paddle = 160,
    score = 0,
    spares = 3,
    rows = 2
  let bricks: boolean[] = [],
    remaining = 0,
    delay = 0,
    frame = 0,
    previous = 0
  let phase: 'closed' | 'serve' | 'moving' | 'paused' | 'over' = 'closed'
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))
  function wall() {
    bricks = Array(rows * columns).fill(true)
    remaining = bricks.length
  }
  function serve() {
    phase = 'serve'
    delay = 1.05
    x = radius
    y = 130
    paddle = 160
    const speed = Math.min(215, 110 + score * 0.8)
    vx = speed * 0.82
    vy = speed * 0.57
  }
  function gradient(y: number, h: number, colors: string[]) {
    const g = ctx.createLinearGradient(0, y, 0, y + h)
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
    return g
  }
  function sphere(cx: number, cy: number, r: number) {
    const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.45, 0, cx, cy, r)
    g.addColorStop(0, '#fff')
    g.addColorStop(0.3, '#c7d8e2')
    g.addColorStop(0.63, '#647987')
    g.addColorStop(1, '#263744')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, 2 * Math.PI)
    ctx.fill()
  }
  const colors = [
    ['#ffabac', '#ed6b72', '#ba404b'],
    ['#ffbf87', '#ed9960', '#be693e'],
    ['#fff4ac', '#f1cd71', '#b99743'],
    ['#c6eeac', '#8cc37d', '#477b54'],
    ['#94dbff', '#469dde', '#206aab'],
  ]
  function draw() {
    const water = ctx.createLinearGradient(0, 160, 320, 40)
    water.addColorStop(0, '#76cde9')
    water.addColorStop(0.55, '#65b6e7')
    water.addColorStop(1, '#659bd7')
    ctx.fillStyle = water
    ctx.fillRect(0, 0, 320, 240)
    ctx.fillStyle = gradient(0, 20, ['#fbfdff', '#dce7ef', '#b9c9d7'])
    ctx.fillRect(0, 0, 320, 20)
    ctx.fillStyle = '#3c9ec9'
    if (playback()) {
      ctx.beginPath()
      ctx.moveTo(8, 5)
      ctx.lineTo(16, 10)
      ctx.lineTo(8, 15)
      ctx.fill()
    } else {
      ctx.fillRect(8, 5, 3, 10)
      ctx.fillRect(13, 5, 3, 10)
    }
    for (let i = 0; i < spares; i++) sphere(48 + 12 * i, 10, 4.5)
    ctx.fillStyle = '#344252'
    ctx.font = '600 16px "Source Sans 3", sans-serif'
    ctx.textAlign = 'right'
    ctx.fillText(String(score), 284, 16)
    ctx.fillStyle = '#778993'
    ctx.fillRect(290, 5, 22, 10)
    ctx.fillRect(312, 8, 2, 4)
    ctx.fillStyle = gradient(6, 8, ['#cfeb9a', '#6ab04d', '#548a3f'])
    ctx.fillRect(292, 6, 18, 8)
    bricks.forEach((exists, i) => {
      if (!exists) return
      const row = Math.floor(i / columns),
        left = 3 + (i % columns) * 35,
        top = 24 + row * 15
      const shade = colors[row]
      ctx.fillStyle = '#56829f'
      ctx.fillRect(left, top + 1, 32, 10)
      ctx.fillStyle = gradient(top, 9, shade)
      ctx.fillRect(left, top, 32, 9)
    })
    sphere(x, y, radius)
    ctx.fillStyle = gradient(paddleY, 7, ['#87949e', '#384958', '#1e2b35', '#4d5963'])
    ctx.fillRect(paddle - paddleHalf, paddleY, paddleHalf * 2, 7)
    if (phase === 'paused' || phase === 'over') {
      ctx.fillStyle = 'rgba(245,250,255,.9)'
      ctx.fillRect(85, 99, 150, 40)
      ctx.fillStyle = '#263849'
      ctx.textAlign = 'center'
      ctx.font = '600 16px "Source Sans 3", sans-serif'
      ctx.fillText(phase === 'paused' ? 'Paused' : 'Game Over', 160, 118)
      ctx.font = '12px sans-serif'
      ctx.fillText(
        phase === 'paused' ? 'Press Center to resume' : 'Press Center to play again',
        160,
        133,
      )
    }
    texture.needsUpdate = true
    onPaint()
  }
  function advance(dt: number) {
    if (phase === 'serve') {
      delay -= dt
      if (delay <= 0) phase = 'moving'
      return
    }
    if (phase !== 'moving') return
    const oldX = x,
      oldY = y
    x += vx * dt
    y += vy * dt
    if (x < radius || x > 320 - radius) {
      x = clamp(x, radius, 320 - radius)
      vx = -vx
    }
    if (y < 20 + radius) {
      y = 20 + radius
      vy = Math.abs(vy)
    }
    if (
      vy > 0 &&
      oldY + radius <= paddleY &&
      y + radius >= paddleY &&
      Math.abs(x - paddle) <= paddleHalf + radius
    ) {
      const angle = clamp((x - paddle) / paddleHalf, -1, 1) * 1.12
      const speed = Math.hypot(vx, vy)
      vx = speed * Math.sin(angle)
      vy = -speed * Math.cos(angle)
      y = paddleY - radius
    }
    if (y - radius > 240) {
      if (spares > 0) {
        spares--
        serve()
      } else phase = 'over'
      return
    }
    for (let i = 0; i < bricks.length; i++) {
      if (!bricks[i]) continue
      const left = 3 + (i % columns) * 35,
        top = 24 + Math.floor(i / columns) * 15
      if (
        x + radius <= left ||
        x - radius >= left + 32 ||
        y + radius <= top ||
        y - radius >= top + 9
      )
        continue
      bricks[i] = false
      remaining--
      score++
      if (oldY + radius <= top || oldY - radius >= top + 9) {
        vy = -vy
        y = oldY
      } else {
        vx = -vx
        x = oldX
      }
      const acceleration = Math.min(1.025, 235 / Math.hypot(vx, vy))
      vx *= acceleration
      vy *= acceleration
      if (!remaining) {
        rows = Math.min(colors.length, rows + 1)
        wall()
        serve()
      }
      break
    }
  }
  function loop(now: number) {
    let dt = previous ? Math.min(0.05, (now - previous) / 1000) : 0
    previous = now
    // Small collision steps keep a fast ball from passing through a thin brick.
    while (dt > 0) {
      const step = Math.min(dt, 1 / 120)
      advance(step)
      dt -= step
    }
    draw()
    if (phase === 'serve' || phase === 'moving') frame = requestAnimationFrame(loop)
  }
  function start() {
    cancelAnimationFrame(frame)
    previous = 0
    draw()
    frame = requestAnimationFrame(loop)
  }
  function open() {
    score = 0
    spares = 3
    rows = 2
    wall()
    serve()
    start()
  }
  let resumePhase: 'serve' | 'moving' = 'moving'
  return {
    texture,
    open,
    move(amount: number) {
      if (phase === 'serve' || phase === 'moving')
        paddle = clamp(paddle + amount, paddleHalf, 320 - paddleHalf)
    },
    press() {
      if (phase === 'over') {
        open()
        return
      }
      if (phase === 'paused') {
        phase = resumePhase
        start()
        return
      }
      if (phase === 'serve' || phase === 'moving') {
        resumePhase = phase
        phase = 'paused'
        cancelAnimationFrame(frame)
        draw()
      }
    },
    close() {
      phase = 'closed'
      cancelAnimationFrame(frame)
    },
  }
}
