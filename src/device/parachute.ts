import { makeArcadeScreen } from './arcade-screen'

interface Flyer {
  x: number
  y: number
  vx: number
  dropX: number
  dropped: boolean
}
interface Particle {
  x: number
  y: number
  vx: number
  vy: number
}
interface Jumper {
  x: number
  y: number
  opening: number
  landed: boolean
}

export function makeParachute(onPaint: () => void, playback: () => boolean) {
  const { ctx, texture } = makeArcadeScreen()
  const sky = ctx.createLinearGradient(0, 20, 0, 240)
  sky.addColorStop(0, '#4082e7')
  sky.addColorStop(0.52, '#4082ee')
  sky.addColorStop(1, '#79a6ef')
  const chrome = ctx.createLinearGradient(0, 0, 0, 25)
  chrome.addColorStop(0, '#d6d6ef')
  chrome.addColorStop(1, '#a4acd4')
  const ground = 240,
    pivot = 224,
    barrelLength = 29
  let flyers: Flyer[] = [],
    jumpers: Jumper[] = [],
    shots: Particle[] = [],
    debris: Particle[] = []
  let phase: 'ready' | 'playing' | 'paused' | 'over' | 'closed' = 'closed'
  let angle = 0,
    score = 0,
    time = 0,
    spawnIn = 0,
    cooldown = 0,
    frame = 0,
    last = 0
  function line(x: number, y: number, toX: number, toY: number, color: string, width = 1) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(toX, toY)
    ctx.stroke()
  }
  function ellipse(x: number, y: number, rx: number, ry: number, color: string) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI)
    ctx.fill()
  }
  function sprite(path: Path2D, fill: string | CanvasGradient, stroke?: string) {
    ctx.fillStyle = fill
    ctx.fill(path)
    if (stroke) {
      ctx.lineWidth = 0.8
      ctx.strokeStyle = stroke
      ctx.stroke(path)
    }
  }
  function shaded(y: number, h: number, top: string, middle: string, bottom: string) {
    const g = ctx.createLinearGradient(0, y, 0, y + h)
    g.addColorStop(0, top)
    g.addColorStop(0.44, middle)
    g.addColorStop(1, bottom)
    return g
  }
  // Coordinates are local to each sprite. Cache the silhouettes once for every frame.
  const fuselage = new Path2D(
    'M-22 -6 L-19 -6 L-16 -1 L-7 -2 Q-4 -6 1 -5 Q7 -5 12 -1 Q15 1 10 3 Q5 5 -4 3 L-8 1 L-18 0 Z',
  )
  const cockpit = new Path2D('M5 -4 Q9 -3 12 0 L6 1 Z')
  const canopy = new Path2D('M-8 0 C-8 -9 7 -11 8 0 Q6 -2 4 0 Q1 -2 0 1 Q-2 -2 -4 0 Q-6 -2 -8 0 Z')
  const base = new Path2D('M-26 0 V-10 Q-26 -14 -21 -16 H21 Q26 -14 26 -10 V0 Z')
  const dome = new Path2D('M-13 0 V-15 C-13 -35 13 -35 13 -15 V0 Z')
  function draw() {
    ctx.fillStyle = sky
    ctx.fillRect(0, 25, 320, 215)
    ctx.fillStyle = chrome
    ctx.fillRect(0, 0, 320, 25)
    ctx.font = '600 15px "Source Sans 3", sans-serif'
    ctx.fillStyle = '#334857'
    ctx.textAlign = 'right'
    ctx.fillText(String(score), 282, 18)
    ctx.fillStyle = '#747e99'
    ctx.fillRect(288, 6, 22, 10)
    ctx.fillRect(310, 9, 2, 4)
    ctx.fillStyle = shaded(7, 8, '#8fbc6d', '#a6d765', '#73ab49')
    ctx.fillRect(290, 7, 13, 8)
    ctx.fillStyle = '#3995bb'
    if (playback()) {
      ctx.beginPath()
      ctx.moveTo(7, 5)
      ctx.lineTo(16, 10)
      ctx.lineTo(7, 15)
      ctx.fill()
    }
    for (const f of flyers) {
      ctx.save()
      ctx.translate(f.x, f.y)
      ctx.scale(Math.sign(f.vx), 1)
      ctx.scale(1.22, 1.15)
      line(-6, 6, 9, 6, '#38465c')
      line(-3, 3, -3, 6, '#344155')
      line(5, 3, 5, 6, '#344155')
      sprite(fuselage, shaded(-5, 10, '#5f5962', '#303141', '#202536'))
      sprite(cockpit, shaded(-4, 6, '#ab7c78', '#805857', '#493e4a'))
      line(0, -5, 0, -7, '#36394b', 2)
      const rotor = 16 + 2 * Math.cos(time * 26)
      line(-rotor, -7, rotor, -7, '#3d506c', 0.9)
      ctx.restore()
    }
    for (const j of jumpers) {
      if (!j.landed && j.y >= j.opening) {
        line(j.x - 7, j.y - 9, j.x - 1, j.y + 1, '#657597', 0.8)
        line(j.x + 7, j.y - 9, j.x + 1, j.y + 1, '#657597', 0.8)
        ctx.save()
        ctx.translate(j.x, j.y - 9)
        sprite(canopy, shaded(-7, 8, '#eee7f4', '#d7d4e4', '#9b9fb9'))
        ctx.restore()
      }
      ellipse(j.x, j.y, 2, 2, '#3a4946')
      line(j.x, j.y + 2, j.x, j.y + 6, '#4d5943', 3)
      line(j.x, j.y + 5, j.x - 2, j.y + 9, '#36443e')
      line(j.x, j.y + 5, j.x + 2, j.y + 9, '#36443e')
    }
    for (const s of shots) {
      ellipse(s.x, s.y, 3, 4, '#334567')
      ellipse(s.x - 0.6, s.y - 1.4, 1.4, 1.2, '#99a7c6')
    }
    for (const d of debris) {
      ctx.fillStyle = '#585643'
      ctx.fillRect(d.x - 1, d.y - 1, 3, 3)
    }
    ctx.save()
    ctx.translate(160, pivot)
    ctx.rotate(angle)
    ctx.fillStyle = '#5a6384'
    ctx.fillRect(-3.3, -barrelLength, 6.6, barrelLength)
    const metal = ctx.createLinearGradient(-2.5, 0, 2.5, 0)
    metal.addColorStop(0, '#858dab')
    metal.addColorStop(0.4, '#d7dbeb')
    metal.addColorStop(1, '#828cad')
    ctx.fillStyle = metal
    ctx.fillRect(-2.4, 1 - barrelLength, 4.8, barrelLength - 1)
    ctx.restore()
    ctx.save()
    ctx.translate(160, 240)
    sprite(base, shaded(-16, 16, '#aab1d0', '#949cbd', '#59617d'), '#66708e')
    sprite(dome, shaded(-30, 30, '#b6bfde', '#a5aece', '#68708f'), '#626e93')
    ctx.restore()
    if (phase !== 'playing') {
      ctx.fillStyle = 'rgba(244,249,250,.94)'
      ctx.fillRect(67, 94, 186, 46)
      ctx.textAlign = 'center'
      ctx.fillStyle = '#243744'
      ctx.font = '600 18px "Source Sans 3", sans-serif'
      ctx.fillText(
        phase === 'over' ? 'Game Over' : phase === 'paused' ? 'Paused' : 'Parachute',
        160,
        115,
      )
      ctx.font = '13px sans-serif'
      ctx.fillText(
        phase === 'paused' ? 'Press Center to resume' : 'Press Center to start',
        160,
        133,
      )
    }
    texture.needsUpdate = true
    onPaint()
  }
  function hit(p: Particle) {
    const flyer = flyers.find((f) => Math.abs(f.x - p.x) < 12 && Math.abs(f.y - p.y) < 6)
    if (flyer) {
      flyers.splice(flyers.indexOf(flyer), 1)
      score += 2
      for (let i = 0; i < 5; i++)
        debris.push({
          x: flyer.x,
          y: flyer.y,
          vx: flyer.vx * 0.5 + (Math.random() - 0.5) * 62,
          vy: -Math.random() * 35,
        })
      return true
    }
    const jumper = jumpers.find(
      (j) =>
        !j.landed &&
        Math.abs(j.x - p.x) < (j.y >= j.opening ? 8 : 3) &&
        p.y >= j.y - (j.y >= j.opening ? 17 : 2) &&
        p.y <= j.y + 9,
    )
    if (!jumper) return false
    jumpers.splice(jumpers.indexOf(jumper), 1)
    score += 2
    return true
  }
  function advance(dt: number) {
    time += dt
    spawnIn -= dt
    cooldown -= dt
    if (spawnIn <= 0) {
      const direction = Math.random() < 0.5 ? 1 : -1
      flyers.push({
        x: direction > 0 ? -22 : 342,
        y: 39 + Math.random() * 32,
        vx: direction * (48 + Math.min(35, time * 0.25)),
        dropX: 22 + Math.random() * 276,
        dropped: false,
      })
      spawnIn = Math.max(0.95, 2.4 - time * 0.008) + Math.random() * 0.65
    }
    for (const f of flyers) {
      f.x += f.vx * dt
      if (!f.dropped && (f.x - f.dropX) * Math.sign(f.vx) >= 0) {
        jumpers.push({ x: f.x, y: f.y + 6, opening: f.y + 25 + Math.random() * 30, landed: false })
        f.dropped = true
      }
    }
    flyers = flyers.filter((f) => f.x >= -25 && f.x <= 345)
    for (const j of jumpers) {
      if (j.landed) continue
      j.y += dt * (j.y < j.opening ? 64 : 22)
      const baseOffset = Math.abs(j.x - 160)
      if (
        (baseOffset < 13 && j.y + 9 >= ground - 29) ||
        (baseOffset < 26 && j.y + 9 >= ground - 15)
      ) {
        phase = 'over'
        return
      }
      if (j.y + 9 >= ground) {
        j.y = ground - 9
        j.landed = true
        if (jumpers.filter((p) => p.landed).length >= 5) {
          phase = 'over'
          return
        }
      }
    }
    shots = shots.filter((s) => {
      s.x += s.vx * dt
      s.y += s.vy * dt
      return s.y > 25 && s.x >= 0 && s.x <= 320 && !hit(s)
    })
    // New fragments join the next simulation step after their parent is hit.
    const falling = debris
    debris = []
    for (const d of falling) {
      d.x += d.vx * dt
      d.y += d.vy * dt
      d.vy += 90 * dt
      if (d.y < ground && !hit(d)) debris.push(d)
    }
  }
  function loop(now: number) {
    let dt = last ? Math.min(0.05, (now - last) / 1000) : 0
    last = now
    while (dt > 0 && phase === 'playing') {
      const step = Math.min(1 / 120, dt)
      advance(step)
      dt -= step
    }
    draw()
    if (phase === 'playing') frame = requestAnimationFrame(loop)
  }
  function start() {
    phase = 'playing'
    last = 0
    frame = requestAnimationFrame(loop)
  }
  function open() {
    cancelAnimationFrame(frame)
    phase = 'ready'
    flyers = []
    jumpers = []
    shots = []
    debris = []
    angle = score = time = spawnIn = cooldown = 0
    draw()
  }
  return {
    texture,
    open,
    close() {
      phase = 'closed'
      cancelAnimationFrame(frame)
    },
    move(delta: number) {
      if (phase === 'playing' || phase === 'ready') {
        angle = Math.max(-1.48, Math.min(1.48, angle + delta))
        if (phase === 'ready') draw()
      }
    },
    press() {
      if (phase === 'over') open()
      if (phase === 'paused' || phase === 'ready') {
        start()
        return
      }
      if (phase !== 'playing' || cooldown > 0) return
      cooldown = 0.12
      score = Math.max(0, score - 1)
      shots.push({
        x: 160 + Math.sin(angle) * barrelLength,
        y: pivot - Math.cos(angle) * barrelLength,
        vx: Math.sin(angle) * 225,
        vy: -Math.cos(angle) * 225,
      })
    },
    pause() {
      if (phase === 'paused') start()
      else if (phase === 'playing') {
        cancelAnimationFrame(frame)
        phase = 'paused'
        draw()
      }
    },
  }
}
