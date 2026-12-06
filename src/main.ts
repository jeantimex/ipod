import {makeFloorReflection} from './floor-reflection'
import {makeWaves} from './waves'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { makeIpod } from './ipod'

const stage=document.getElementById('stage')!
const canvas=document.getElementById('scene') as HTMLCanvasElement
const startup=document.getElementById('startup')!
function revealViewer(){
  if(startup.classList.contains('ready'))return
  document.querySelector('main')!.inert=false
  startup.classList.add('ready')
  startup.addEventListener('animationend',event=>{
    if(event.target===startup)startup.remove()
  })
}
const themeSwitch=document.getElementById('theme-switch') as HTMLButtonElement
let darkTheme=false
themeSwitch.onclick=()=>{
  darkTheme=!darkTheme
  document.documentElement.dataset.theme=darkTheme?'dark':'light'
  themeSwitch.setAttribute('aria-checked',String(darkTheme))
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',darkTheme?'#172744':'#e3e9ef')
}
function init(){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0,0)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,180)
  const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
  // A black flag and a strip softbox give polished steel a legible reflection.
  const flag=new T.Mesh(new T.PlaneGeometry(9,13),new T.MeshBasicMaterial({color:0x222629}))
  flag.position.set(.8,-.9,-7);flag.rotation.z=-.17;room.add(flag)
  const strip=new T.Mesh(new T.PlaneGeometry(.8,13),new T.MeshBasicMaterial({color:new T.Color(3.4,3.4,3.4)}))
  strip.position.set(-4.15,0,-6.7);strip.rotation.z=-.17;room.add(strip)
  const rimLight=new T.Mesh(new T.PlaneGeometry(3.5,16),strip.material)
  rimLight.position.set(5.8,1,-2.4);rimLight.lookAt(0,0,0);room.add(rimLight)
  scene.environment=pmrem.fromScene(room,.01).texture;room.dispose();pmrem.dispose();scene.environmentIntensity=.84
  scene.add(new T.HemisphereLight(0xffffff,0xb2c0cf,1.25))
  const key=new T.DirectionalLight(0xfffcf6,2.1);key.position.set(-7,12,8);scene.add(key)
  key.castShadow=true
  key.shadow.mapSize.set(2048,2048)
  Object.assign(key.shadow.camera,{left:-6,right:6,top:6.5,bottom:-6.5,near:7,far:24})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias=-.000045
  key.shadow.normalBias=.001
  key.shadow.intensity=.48
  const device=makeIpod();scene.add(device.model)
  device.model.traverse(part=>{
    if(part instanceof T.Mesh && part.material instanceof T.MeshStandardMaterial && !part.material.transparent){
      part.castShadow=true
      part.receiveShadow=true
    }
  })
  const floor=-5.58
  const reflection=makeFloorReflection(device.model)
  reflection.mirror.position.y=floor
  scene.add(reflection.mirror)
  scene.traverse(part=>{if(part instanceof T.Light)part.layers.enable(1)})
  let atlasSettled=false, viewportReady=false
  const waves=makeWaves(renderer.getPixelRatio(),()=>{
    atlasSettled=true
    render()
  });scene.add(waves.group)
  const grid=new T.Mesh(new T.PlaneGeometry(120,120),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{theme:waves.theme},
    vertexShader:`
      varying vec2 ground;
      varying float depth;
      void main(){
        ground=position.xy;
        vec4 viewPosition=modelViewMatrix*vec4(position,1.);
        depth=-viewPosition.z;
        gl_Position=projectionMatrix*viewPosition;
      }`,
    fragmentShader:`
      uniform float theme;
      varying vec2 ground;
      varying float depth;
      void main(){
        vec2 cell=ground/1.2;
        vec2 footprint=max(fwidth(cell),vec2(.0001));
        vec2 distanceToLine=abs(fract(cell+.5)-.5)/footprint;
        vec2 lines=(1.-smoothstep(vec2(0.),vec2(1.),distanceToLine))
          *(1.-smoothstep(vec2(.22),vec2(.85),footprint));
        float fog=exp(-.0011*depth*depth)*(1.-smoothstep(35.,58.,length(ground)));
        vec3 color=mix(vec3(.36,.47,.57),vec3(.51,.65,.82),theme);
        gl_FragColor=vec4(color,max(lines.x,lines.y)*fog*.18);
      }`
  }))
  grid.rotation.x=-Math.PI/2;grid.position.y=floor;grid.renderOrder=-1
  scene.add(grid)
  const shade=document.createElement('canvas');shade.width=shade.height=256
  const ctx=shade.getContext('2d')!,gradient=ctx.createRadialGradient(128,128,0,128,128,128)
  gradient.addColorStop(0,'rgba(45,55,66,.51)');gradient.addColorStop(.4,'rgba(57,68,77,.29)');gradient.addColorStop(1,'rgba(65,75,88,0)')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256)
  const shadow=new T.Mesh(new T.PlaneGeometry(10,4.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false,toneMapped:false}))
  shadow.rotation.x=-Math.PI/2;shadow.position.set(.35,floor+.01,0);scene.add(shadow)
  camera.position.set(0,0,24)
  // Use OrbitControls for gesture input; the studio camera never orbits the floor.
  const gestureCamera=camera.clone()
  const controls=new OrbitControls(gestureCamera,canvas);controls.enableDamping=true;controls.minDistance=8;controls.maxDistance=40;controls.update()
  const lastTarget=new T.Vector3(),panDelta=new T.Vector3()
  const footprint=new T.Matrix4()
  let viewDirty=true
  controls.addEventListener('change',()=>{
    device.model.quaternion.copy(gestureCamera.quaternion).invert()
    panDelta.subVectors(controls.target,lastTarget).applyQuaternion(device.model.quaternion)
    lastTarget.copy(controls.target)
    camera.position.x+=panDelta.x;camera.position.y+=panDelta.y
    camera.position.z=controls.getDistance()
    // Project the casing's three dimensions onto the two ground axes.
    const m=footprint.makeRotationFromQuaternion(device.model.quaternion).elements
    shadow.scale.set(Math.hypot(6.1*m[0],10.4*m[4],1.1*m[8])/6.1,
      Math.hypot(3*m[2],5*m[6],1.7*m[10])/1.7,1)
    device.model.updateMatrixWorld(true)
    camera.updateMatrixWorld()
    renderer.shadowMap.needsUpdate=true
    reflection.invalidate()
    viewDirty=true
  })
  const ray=new T.Raycaster(), press=new T.Vector2()
  let tap=false
  canvas.addEventListener('pointerdown',e=>{
    tap=e.isPrimary && e.button===0
    press.set(e.clientX,e.clientY)
  })
  canvas.addEventListener('pointermove',e=>{
    if(e.buttons && press.distanceToSquared({x:e.clientX,y:e.clientY})>36)tap=false
  })
  canvas.addEventListener('pointercancel',()=>{tap=false})
  canvas.addEventListener('click',e=>{
    if(!tap || Math.hypot(e.clientX-press.x,e.clientY-press.y)>6)return
    tap=false
    const rect=canvas.getBoundingClientRect()
    const point=new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height)
    ray.setFromCamera(point,camera)
    const hit=ray.intersectObjects(device.model.children.filter(part=>part.visible),false)[0]
    if(!hit){
      waves.ripple(point.x,point.y,motion.matches)
      viewDirty=true
    }
    if(hit && device.holdParts.some(part=>part===hit.object)){device.toggleHold();reflection.invalidate();renderer.shadowMap.needsUpdate=true;render()}
  })
  canvas.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();device.step(e.key==='ArrowDown'?1:-1);reflection.invalidate();render()}}
  function render(){
    shadow.visible=camera.position.y>floor
    renderer.render(scene,camera)
    if(viewportReady && atlasSettled && startup.isConnected)revealViewer()
  }
  const swatches=Array.from(document.querySelectorAll<HTMLButtonElement>('.swatch[data-finish]'))
  let finishBlend=0, finishTarget=0
  for(const button of swatches){
    button.onclick=()=>{
      finishTarget=button.dataset.finish==='black'?1:0
      for(const option of swatches)option.setAttribute('aria-pressed',String(option===button))
    }
  }
  const homeDistance=camera.position.z
  const homeBounds=new T.Box3().setFromObject(device.model)
  const bodySize=homeBounds.getSize(new T.Vector3())
  const observer=new ResizeObserver(()=>{
    const w=stage.clientWidth,h=stage.clientHeight
    if(!w || !h)return
    const aspect=w/h
    const margin=T.MathUtils.clamp(Math.min(w,h)*.045,12,40)
    const stageRect=stage.getBoundingClientRect()
    const footerTop=document.getElementById('reset-view')!.getBoundingClientRect().top
    const footerSpace=matchMedia('(max-aspect-ratio: 1/1)').matches?stageRect.bottom-footerTop:0
    const scale=Math.min(Math.max(1,w-2*margin)/bodySize.x,Math.max(1,h-footerSpace-2*margin)/bodySize.y)
    const frontDistance=homeDistance-homeBounds.max.z
    waves.viewportHeight.value=h;waves.aspect.value=aspect;camera.aspect=aspect
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(h/(2*scale*frontDistance)))
    camera.setViewOffset(w,h,0,footerSpace/2,w,h)
    gestureCamera.aspect=aspect;gestureCamera.fov=camera.fov;gestureCamera.updateProjectionMatrix()
    renderer.setSize(w,h,false);viewportReady=true;render()})
  observer.observe(stage)
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const waveSpeed=.35
  const orbit=new T.Euler(0,0,0,'YXZ')
  const followAngles=new T.Euler(0,0,0,'YXZ')
  const targetRotation=new T.Quaternion(), waveRotation=new T.Quaternion()
  let lastYaw=0, continuousYaw=0
  const resetOffset=new T.Spherical()
  let resetView:((now:number)=>void)|undefined
  document.getElementById('reset-view')!.onclick=()=>{
    if(resetView)return
    const start=performance.now(), distance=controls.getDistance()
    const yaw=controls.getAzimuthalAngle(), polar=controls.getPolarAngle()
    const target=controls.target.clone(), framing=camera.position.clone()
    const waveYaw=continuousYaw
    controls.enabled=false
    // Flush pending gesture inertia before driving the controls along the return path.
    controls.enableDamping=false;controls.update()
    resetView=now=>{
      const t=motion.matches?1:T.MathUtils.clamp((now-start)/750,0,1)
      const remaining=1-T.MathUtils.smootherstep(t,0,1)
      controls.target.copy(target).multiplyScalar(remaining)
      resetOffset.set(T.MathUtils.lerp(homeDistance,distance,remaining),
        T.MathUtils.lerp(Math.PI/2,polar,remaining),yaw*remaining)
      gestureCamera.position.setFromSpherical(resetOffset).add(controls.target)
      controls.update()
      camera.position.set(framing.x*remaining,framing.y*remaining,resetOffset.radius)
      lastTarget.copy(controls.target)
      continuousYaw=waveYaw*remaining;lastYaw=controls.getAzimuthalAngle()
      viewDirty=true
      if(t===1){
        controls.enableDamping=true;controls.enabled=true;resetView=undefined
      }
    }
    resetView(start)
  }
  let lastFrame=0
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.needsUpdate=true
  renderer.setAnimationLoop((now:number)=>{
    const elapsed=Math.min((now-lastFrame)/1000,.05)
    lastFrame=now
    if(finishBlend!==finishTarget){
      const step=motion.matches?1:elapsed/.55
      finishBlend+=T.MathUtils.clamp(finishTarget-finishBlend,-step,step)
      device.setFinishBlend(finishBlend)
      reflection.invalidate()
      viewDirty=true
    }
    if(resetView)resetView(now)
    else controls.update()
    orbit.setFromQuaternion(gestureCamera.quaternion,'YXZ')
    // Unwrap the azimuth so a drag across the rear view never flips the wave.
    const delta=orbit.y-lastYaw
    continuousYaw+=Math.atan2(Math.sin(delta),Math.cos(delta))
    lastYaw=orbit.y
    followAngles.set(orbit.x*.32,.60*Math.tanh(continuousYaw*.55),orbit.z*.32,'YXZ')
    targetRotation.setFromEuler(followAngles).invert()
    waveRotation.slerp(targetRotation,motion.matches?1:1-Math.exp(-elapsed/.44))
    waves.rotation.value.makeRotationFromQuaternion(waveRotation)
    if(!motion.matches){
      waves.time.value+=elapsed*waveSpeed
      waves.advance(elapsed)
    }
    const target=darkTheme?1:0
    const fading=waves.theme.value!==target
    const step=motion.matches?1:elapsed/.8
    waves.theme.value+=T.MathUtils.clamp(target-waves.theme.value,-step,step)
    if(viewDirty || fading || !motion.matches || renderer.shadowMap.needsUpdate)render()
    viewDirty=false
  })
}
requestAnimationFrame(()=>requestAnimationFrame(()=>{
  try{init()}catch(error){
    stage.textContent='3D display unavailable · WebGL 2 required'
    revealViewer()
    console.error(error)
  }
}))


