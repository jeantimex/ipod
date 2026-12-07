import * as T from 'three'
import type { makeIpod } from '../device/ipod'

export function bindClickWheel(
  canvas: HTMLCanvasElement,
  camera: T.Camera,
  device: ReturnType<typeof makeIpod>,
  stopOrbit: () => void,
) {
  const { wheel, model } = device
  const raycaster = new T.Raycaster(),
    inverse = new T.Matrix4(),
    localRay = new T.Ray()
  const ndc = new T.Vector2(),
    point = new T.Vector3()
  const plane = new T.Plane(new T.Vector3(0, 0, 1), -wheel.z)
  function locate(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect()
    ndc.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((e.clientY - rect.top) / rect.height) * 2,
    )
    raycaster.setFromCamera(ndc, camera)
    localRay.copy(raycaster.ray).applyMatrix4(inverse.copy(model.matrixWorld).invert())
    if (localRay.direction.z >= 0 || !localRay.intersectPlane(plane, point)) return false
    point.y -= wheel.y
    return true
  }

  let owner: number | null = null,
    suppressClick = false,
    moved = false,
    lastAngle: number | null = null,
    remainder = 0
  const start = new T.Vector2(),
    startLocal = new T.Vector2()
  let timer: number | undefined
  let held = false
  let enterDown = false
  function cancelHold() {
    clearTimeout(timer)
    held = false
  }
  function beginHold() {
    cancelHold()
    const action = device.centerHoldAction()
    if (!action) return false
    timer = window.setTimeout(() => {
      held = true
      action()
    }, 650)
    return true
  }
  canvas.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    if (e.repeat || enterDown || owner !== null) return
    if (beginHold()) enterDown = true
    else device.select()
  })
  canvas.addEventListener('keyup', (e) => {
    if (e.key !== 'Enter' || !enterDown) return
    enterDown = false
    if (!held) device.select()
    cancelHold()
  })
  function cancelPress() {
    owner = null
    enterDown = false
    cancelHold()
  }
  canvas.addEventListener('blur', cancelPress)
  window.addEventListener('blur', cancelPress)
  const anglePerItem = Math.PI / 6
  // Claim the initial press in capture phase, before OrbitControls sees it.
  // The model-space plane stays valid while the captured pointer moves outside the ring.
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (owner !== null || enterDown) {
        e.stopImmediatePropagation()
        return
      }
      suppressClick = false
      if (!e.isPrimary || !locate(e) || Math.hypot(point.x, point.y) > wheel.radius) return
      e.stopImmediatePropagation()
      if (e.button !== 0) return
      stopOrbit()
      canvas.focus({ preventScroll: true })
      owner = e.pointerId
      canvas.setPointerCapture(owner)
      suppressClick = true
      start.set(e.clientX, e.clientY)
      startLocal.set(point.x, point.y)
      lastAngle = startLocal.length() >= wheel.centerRadius ? Math.atan2(-point.y, point.x) : null
      if (startLocal.length() < wheel.centerRadius) beginHold()
      moved = false
      remainder = 0
    },
    true,
  )
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerId !== owner) return
      e.stopImmediatePropagation()
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4) {
        moved = true
        clearTimeout(timer)
      }
      if (!locate(e) || Math.hypot(point.x, point.y) < wheel.centerRadius) {
        lastAngle = null
        return
      }
      const angle = Math.atan2(-point.y, point.x)
      if (lastAngle !== null) {
        const delta = angle - lastAngle
        const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
        // A reversal starts a fresh detent, even after scrolling against a list boundary.
        if (remainder * turn < 0) remainder = 0
        remainder += turn
        const steps = Math.trunc(remainder / anglePerItem)
        if (moved) {
          // Arcade controls follow every movement; the sound follows the same detents as menus.
          const handled = device.turnGameWheel(turn, steps !== 0)
          if (steps) {
            if (!handled) device.step(steps)
            remainder -= steps * anglePerItem
          }
        }
      }
      lastAngle = angle
    },
    true,
  )
  canvas.addEventListener(
    'pointerup',
    (e) => {
      if (e.pointerId !== owner) return
      e.stopImmediatePropagation()
      owner = null
      const consumed = held
      cancelHold()
      if (consumed || moved || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4) return
      if (startLocal.length() < wheel.centerRadius) device.select()
      else if (startLocal.y > Math.abs(startLocal.x)) device.back()
      else if (startLocal.x < -Math.abs(startLocal.y)) device.skip(-1)
      else if (startLocal.x >= Math.abs(startLocal.y)) device.skip(1)
      else device.togglePlayback()
    },
    true,
  )
  function cancel(e: PointerEvent) {
    if (e.pointerId === owner) cancelPress()
  }
  canvas.addEventListener('lostpointercapture', cancel)
  canvas.addEventListener('pointercancel', cancel, true)
  canvas.addEventListener(
    'click',
    (e) => {
      if (suppressClick) {
        e.stopImmediatePropagation()
        suppressClick = false
      }
    },
    true,
  )
}
