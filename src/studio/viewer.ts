import { classic, original } from '../model'
import { hasSavedIpodState, readPreference, savePreference } from '../preferences'
import { makeFloorReflection } from './floor-reflection'
import { makeWaves } from '../waves/waves'
import * as T from 'three'
import { bindClickWheel } from './click-wheel'
import { bindOrbit } from './orbit'
import { makeIpod } from '../device/ipod'
import { preloadWheelTick } from '../device/wheel-audio'

import { lightStudio } from './lighting'
import { addFloor } from './floor'
export function startViewer(
  stage: HTMLElement,
  canvas: HTMLCanvasElement,
  isDark: () => boolean,
  onReady: () => void,
) {
  // Library initialization can save preferences before the first frame is ready.
  const coldLaunch = !hasSavedIpodState()
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setClearColor(0, 0)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  // Keeps the white faceplate neutral where a filmic curve would grey it.
  renderer.toneMapping = T.NeutralToneMapping
  renderer.toneMappingExposure = 1
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.1, 180)
  lightStudio(renderer, scene)
  let audioSettled = false
  void preloadWheelTick()
    .catch((error) => console.warn('Click-wheel audio unavailable during startup', error))
    .finally(() => {
      audioSettled = true
      viewDirty = true
    })
  let viewDirty = true
  let displayReady = false
  let reflection: ReturnType<typeof makeFloorReflection>
  const device = makeIpod(
    () => {
      displayReady = true
      reflection?.invalidate()
      viewDirty = true
    },
    (layer) => waves.displayHue(layer),
    scene.environment,
  )
  scene.add(device.model)
  // Keep protected media in its native element. Project the same LCD plane into
  // CSS pixels, preserving perspective through the homogeneous w coordinate.
  const { screen, videoLayer } = device
  stage.append(videoLayer)
  const { width, height } = screen.geometry.parameters
  const pixelsToScreen = new T.Matrix4().makeScale(width / 640, -height / 480, 1)
  pixelsToScreen.setPosition(-width / 2, height / 2, 0)
  const viewport = new T.Matrix4()
  const projection = new T.Matrix4()
  const eye = new T.Vector3()
  function projectVideo() {
    if (!videoLayer.classList.contains('on-screen')) return
    const behind = screen.worldToLocal(eye.copy(camera.position)).z <= 0
    videoLayer.style.visibility = behind ? 'hidden' : 'visible'
    if (behind) return
    projection
      .copy(viewport)
      .multiply(camera.projectionMatrix)
      .multiply(camera.matrixWorldInverse)
      .multiply(screen.matrixWorld)
      .multiply(pixelsToScreen)
    videoLayer.style.transform = 'matrix3d(' + projection.elements.join(',') + ')'
  }
  device.model.traverse((part) => {
    if (
      part instanceof T.Mesh &&
      part.material instanceof T.MeshStandardMaterial &&
      !part.material.transparent
    ) {
      part.castShadow = true
      part.receiveShadow = true
    }
  })
  const floor = -5.58
  reflection = makeFloorReflection(device.model)
  reflection.mirror.position.y = floor
  scene.add(reflection.mirror)
  scene.traverse((part) => {
    if (part instanceof T.Light) part.layers.enable(1)
  })
  let revealed = false,
    atlasSettled = false,
    viewportReady = false
  const waves = makeWaves(() => {
    atlasSettled = true
    render()
  })
  scene.add(waves.group)
  const shadow = addFloor(scene, floor, waves.theme)
  camera.position.set(0, 0, 24)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const orbit = bindOrbit(
    canvas,
    camera,
    device.model,
    shadow,
    waves.rotation.value,
    motion,
    () => {
      renderer.shadowMap.needsUpdate = true
      reflection.invalidate()
      viewDirty = true
    },
  )
  // Wheel presses focus the canvas for arrow-key navigation. Track the initiating
  // input because mobile browsers can retain :focus-visible after a tap.
  canvas.addEventListener(
    'pointerdown',
    () => {
      canvas.dataset.pointerFocus = ''
    },
    true,
  )
  const clearPointerFocus = () => {
    delete canvas.dataset.pointerFocus
  }
  canvas.addEventListener('blur', clearPointerFocus)
  canvas.addEventListener('keydown', clearPointerFocus)
  bindClickWheel(canvas, camera, device, orbit.stop)
  const ray = new T.Raycaster(),
    press = new T.Vector2()
  let tap = false
  canvas.addEventListener('pointerdown', (e) => {
    tap = e.isPrimary && e.button === 0
    press.set(e.clientX, e.clientY)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (e.buttons && press.distanceToSquared({ x: e.clientX, y: e.clientY }) > 36) tap = false
  })
  canvas.addEventListener('pointercancel', () => {
    tap = false
  })
  canvas.addEventListener('click', (e) => {
    if (!tap || Math.hypot(e.clientX - press.x, e.clientY - press.y) > 6) return
    tap = false
    const rect = canvas.getBoundingClientRect()
    const point = new T.Vector2(
      (2 * (e.clientX - rect.left)) / rect.width - 1,
      1 - (2 * (e.clientY - rect.top)) / rect.height,
    )
    ray.setFromCamera(point, camera)
    const hit = ray.intersectObjects(
      device.model.children.filter((part) => part.visible),
      false,
    )[0]
    if (!hit) {
      waves.ripple(point.x, point.y, motion.matches)
      viewDirty = true
    }
    if (hit && device.holdParts.some((part) => part === hit.object)) {
      device.toggleHold()
    }
  })
  canvas.onkeydown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      device.step(e.key === 'ArrowDown' ? 1 : -1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      device.skip(e.key === 'ArrowLeft' ? -1 : 1)
    } else if (e.key === 'Escape' || e.key === 'Backspace') {
      e.preventDefault()
      device.back()
    }
  }
  function render() {
    if (document.hidden) return
    shadow.visible = camera.position.y > floor
    renderer.render(scene, camera)
    projectVideo()
    // An atlas callback can arrive before layout. Reveal only after a correctly sized frame.
    if (viewportReady && atlasSettled && displayReady && audioSettled && !revealed) {
      revealed = true
      if (coldLaunch) {
        device.showBootScreen()
        savePreference('launched', '1')
      }
      onReady()
    }
  }
  const finishKey = original ? 'original.finish' : classic ? 'classic.finish' : 'finish'
  const swatches = Array.from(document.querySelectorAll<HTMLButtonElement>('.swatch[data-finish]'))
  const finishValues: Record<string, number> = { white: 0, black: 1, u2: 2 }
  let finishBlend = finishValues[readPreference(finishKey) ?? 'white'] ?? 0,
    finishTarget = finishBlend
  device.setFinishBlend(finishBlend)
  const editionYear = document.getElementById('edition-year')
  if (editionYear)
    editionYear.textContent = original
      ? '2001'
      : classic
        ? '2007'
        : finishBlend === 2
          ? '2006'
          : '2005'
  for (const button of swatches) {
    button.setAttribute(
      'aria-pressed',
      String(finishValues[button.dataset.finish ?? 'white'] === finishBlend),
    )
    button.onclick = () => {
      finishTarget = finishValues[button.dataset.finish ?? 'white'] ?? 0
      savePreference(finishKey, button.dataset.finish ?? 'white')
      if (editionYear)
        editionYear.textContent = classic ? '2007' : finishTarget === 2 ? '2006' : '2005'
      for (const option of swatches) option.setAttribute('aria-pressed', String(option === button))
    }
  }
  const homeDistance = camera.position.z
  const homeBounds = new T.Box3().setFromObject(device.model)
  const bodySize = homeBounds.getSize(new T.Vector3())
  const observer = new ResizeObserver(() => {
    const w = stage.clientWidth,
      h = stage.clientHeight
    if (!w || !h) return
    viewport.makeScale(w / 2, -h / 2, 1).setPosition(w / 2, h / 2, 0)
    const aspect = w / h
    const margin = T.MathUtils.clamp(Math.min(w, h) * 0.045, 12, 40)
    const stageRect = stage.getBoundingClientRect()
    const footerTop = document.getElementById('reset-view')!.getBoundingClientRect().top
    // The canvas fills the viewport. Frame the device between the portrait overlays.
    const portrait = h >= w
    const topSpace = portrait
      ? document.querySelector<HTMLElement>('.caption')!.getBoundingClientRect().bottom -
        stageRect.top
      : 0
    const footerSpace = portrait ? stageRect.bottom - footerTop : 0
    const fittedScale = Math.min(
      Math.max(1, w - 2 * margin) / bodySize.x,
      Math.max(1, h - topSpace - footerSpace - 2 * margin) / bodySize.y,
    )
    const scale = fittedScale * 0.855
    const frontDistance = homeDistance - homeBounds.max.z
    waves.viewportHeight.value = h
    waves.aspect.value = aspect
    camera.aspect = aspect
    camera.fov = T.MathUtils.radToDeg(2 * Math.atan(h / (2 * scale * frontDistance)))
    camera.updateProjectionMatrix()
    const { gestureCamera } = orbit
    gestureCamera.aspect = aspect
    gestureCamera.fov = camera.fov
    gestureCamera.updateProjectionMatrix()
    // Supersample fine edges, limiting the extra work on large displays.
    const baseRatio = Math.min(devicePixelRatio, 2)
    const pixelRatio = Math.min(baseRatio * 1.25, Math.sqrt(3_000_000 / (w * h)))
    waves.pixelRatio.value = pixelRatio
    renderer.setDrawingBufferSize(w, h, pixelRatio)
    viewportReady = true
    render()
  })
  observer.observe(stage)
  const waveSpeed = 0.35
  // The slow ribbons need fewer frames than direct manipulation. Track their
  // deadline separately so a pointer move never waits for a background frame.
  const backgroundInterval = 1000 / 30
  let nextBackgroundFrame = 0
  let lastFrame = 0
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  function animate(now: number) {
    const elapsed = Math.min((now - lastFrame) / 1000, 0.05)
    lastFrame = now
    const buttonMoved = device.updateCenterPress(elapsed, motion.matches)
    const wheelMoved = device.updateWheelPress(elapsed, motion.matches)
    if (device.updateHold(elapsed, motion.matches) || buttonMoved || wheelMoved) {
      reflection.invalidate()
      renderer.shadowMap.needsUpdate = true
      viewDirty = true
    }
    if (finishBlend !== finishTarget) {
      const step = motion.matches ? 1 : elapsed / 0.55
      finishBlend += T.MathUtils.clamp(finishTarget - finishBlend, -step, step)
      device.setFinishBlend(finishBlend)
      reflection.invalidate()
      viewDirty = true
    }
    orbit.update(now, elapsed)
    const target = isDark() ? 1 : 0
    const fading = waves.theme.value !== target
    const interactive = viewDirty || fading || renderer.shadowMap.needsUpdate
    const backgroundDue = !motion.matches && now + 0.1 >= nextBackgroundFrame
    if (!motion.matches) {
      waves.time.value += elapsed * waveSpeed
      waves.advance(elapsed)
    }
    const step = motion.matches ? 1 : elapsed / 0.8
    waves.theme.value += T.MathUtils.clamp(target - waves.theme.value, -step, step)
    if (interactive || backgroundDue) render()
    if (backgroundDue) {
      nextBackgroundFrame += backgroundInterval
      if (nextBackgroundFrame <= now) nextBackgroundFrame = now + backgroundInterval
    }
    viewDirty = false
  }
  function syncVisibility() {
    lastFrame = performance.now()
    nextBackgroundFrame = lastFrame
    viewDirty = true
    renderer.setAnimationLoop(document.hidden ? null : animate)
  }
  document.addEventListener('visibilitychange', syncVisibility)
  syncVisibility()
}
