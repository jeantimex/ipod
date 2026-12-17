import * as T from 'three'
import { scrollRadius } from '../device/scroll-wheel'
import { WheelScroll } from './wheel-scroll'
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
  function locate(e: PointerEvent, rect: DOMRect) {
    ndc.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((e.clientY - rect.top) / rect.height) * 2,
    )
    raycaster.setFromCamera(ndc, camera)
    localRay.copy(raycaster.ray).applyMatrix4(inverse)
    if (localRay.direction.z >= 0 || !localRay.intersectPlane(plane, point)) return false
    point.y -= wheel.y
    return true
  }

  let owner: number | null = null,
    suppressClick = false,
    moved = false,
    lastAngle: number | null = null
  const scroll = new WheelScroll(device.rotateWheel ? 5 : 4)
  const start = new T.Vector2(),
    startLocal = new T.Vector2()
  let timer: number | undefined
  let wheelTimer: number | undefined
  let wheelPressed = false
  function pressQuadrant() {
    wheelPressed = true
    if (Math.abs(startLocal.x) >= Math.abs(startLocal.y))
      device.pressWheel(Math.sign(startLocal.x), 0)
    else device.pressWheel(0, Math.sign(startLocal.y))
  }
  function releaseQuadrant(cancel: boolean) {
    clearTimeout(wheelTimer)
    device.releaseWheel(cancel)
    wheelPressed = false
  }
  let held = false
  let playDown = false
  function armSleep() {
    if (device.asleep) return
    timer = window.setTimeout(() => {
      held = true
      device.sleep()
    }, 1500)
  }
  let enterDown = false
  let scanKey: string | undefined
  let endScan: (() => void) | undefined
  function armScan(direction: number) {
    timer = window.setTimeout(() => {
      endScan = device.startScan(direction)
      held = !!endScan
    }, 420)
  }
  function cancelHold() {
    clearTimeout(timer)
    endScan?.()
    endScan = undefined
    held = false
  }
  function beginHold() {
    cancelHold()
    device.setCenterPressed(true)
    const action = device.centerHoldAction()
    if (!action) return false
    timer = window.setTimeout(() => {
      held = true
      action()
    }, 650)
    return true
  }
  canvas.addEventListener('keydown', (e) => {
    if (e.key === ' ') {
      e.preventDefault()
      e.stopImmediatePropagation()
      if (e.repeat || playDown || enterDown || scanKey || owner !== null) return
      playDown = true
      device.pressWheel(0, -1)
      armSleep()
      return
    }
    if (playDown) {
      e.preventDefault()
      e.stopImmediatePropagation()
      return
    }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && (device.canScan || scanKey)) {
      e.preventDefault()
      e.stopImmediatePropagation()
      if (e.repeat || scanKey || enterDown || owner !== null) return
      scanKey = e.key
      const direction = e.key === 'ArrowRight' ? 1 : -1
      device.pressWheel(direction, 0)
      armScan(direction)
      return
    }
    if (e.key !== 'Enter' || scanKey) return
    e.preventDefault()
    if (e.repeat || enterDown || owner !== null) return
    if (beginHold()) enterDown = true
    else device.select()
  })
  canvas.addEventListener('keyup', (e) => {
    if (e.key === ' ' && playDown) {
      playDown = false
      const consumed = held
      cancelHold()
      releaseQuadrant(false)
      if (!consumed) device.togglePlayback()
      return
    }
    if (e.key === scanKey) {
      const consumed = held
      scanKey = undefined
      cancelHold()
      releaseQuadrant(false)
      if (!consumed) device.skip(e.key === 'ArrowRight' ? 1 : -1)
      return
    }
    if (e.key !== 'Enter' || owner !== null) return
    device.setCenterPressed(false)
    if (!enterDown) return
    enterDown = false
    if (!held) device.select()
    cancelHold()
  })
  function cancelPress() {
    scroll.reset()
    lastAngle = null
    releaseQuadrant(true)
    device.setCenterPressed(false)
    owner = null
    playDown = false
    scanKey = undefined
    enterDown = false
    cancelHold()
  }
  canvas.addEventListener('blur', cancelPress)
  window.addEventListener('blur', cancelPress)
  function startDrag() {
    moved = true
    device.setCenterPressed(false)
    releaseQuadrant(true)
    cancelHold()
  }
  function sampleWheel(e: PointerEvent) {
    const angle = Math.atan2(-point.y, point.x)
    const steps = scroll.sample(angle, e.timeStamp)
    const delta = lastAngle === null ? 0 : angle - lastAngle
    lastAngle = angle
    if (!moved && (steps || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4)) startDrag()
    if (!moved) return
    const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
    device.rotateWheel?.(turn)
    const handled = device.turnGameWheel(turn, steps !== 0)
    if (steps && !handled) device.step(Math.sign(steps), Math.abs(steps))
  }
  // Claim the initial press in capture phase, before OrbitControls sees it.
  // The model-space plane stays valid while the captured pointer moves outside the ring.
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (owner !== null || playDown || enterDown || scanKey) {
        e.stopImmediatePropagation()
        return
      }
      suppressClick = false
      if (!e.isPrimary) return
      inverse.copy(model.matrixWorld).invert()
      if (!locate(e, canvas.getBoundingClientRect()) || Math.hypot(point.x, point.y) > wheel.radius)
        return
      e.stopImmediatePropagation()
      if (e.button !== 0) return
      stopOrbit()
      canvas.focus({ preventScroll: true })
      owner = e.pointerId
      canvas.setPointerCapture(owner)
      suppressClick = true
      start.set(e.clientX, e.clientY)
      startLocal.set(point.x, point.y)
      moved = false
      lastAngle = null
      if (startLocal.length() < wheel.centerRadius) beginHold()
      // Give a wheel swipe a chance to cross the drag threshold before tilting.
      else {
        sampleWheel(e)
        if (moved) return
        if (device.rotateWheel && startLocal.length() < scrollRadius) return
        wheelTimer = window.setTimeout(pressQuadrant, 65)
        if (device.canScan && Math.abs(startLocal.x) > Math.abs(startLocal.y))
          armScan(Math.sign(startLocal.x))
        else if (startLocal.y < -Math.abs(startLocal.x)) armSleep()
      }
    },
    true,
  )
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerId !== owner) return
      e.stopImmediatePropagation()
      const samples = e.getCoalescedEvents?.()
      // All samples in this delivery share the same canvas layout and model transform.
      const rect = canvas.getBoundingClientRect()
      inverse.copy(model.matrixWorld).invert()
      for (const sample of samples?.length ? samples : [e]) {
        const radius = locate(sample, rect) ? Math.hypot(point.x, point.y) : Infinity
        if (radius >= wheel.centerRadius && radius <= wheel.radius) sampleWheel(sample)
        else {
          scroll.lift()
          lastAngle = null
          if (!moved && Math.hypot(sample.clientX - start.x, sample.clientY - start.y) > 4)
            startDrag()
        }
      }
    },
    true,
  )
  canvas.addEventListener(
    'pointerup',
    (e) => {
      if (e.pointerId !== owner) return
      e.stopImmediatePropagation()
      owner = null
      scroll.lift()
      device.setCenterPressed(false)
      const consumed = held
      cancelHold()
      if (consumed || moved || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4) {
        releaseQuadrant(true)
        return
      }
      if (
        device.rotateWheel &&
        startLocal.length() >= wheel.centerRadius &&
        startLocal.length() < scrollRadius
      )
        return
      if (startLocal.length() >= wheel.centerRadius && !wheelPressed) pressQuadrant()
      releaseQuadrant(false)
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
