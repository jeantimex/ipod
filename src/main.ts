import './style.css'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { makeIpod } from './ipod'

const icons:Record<string,string>={
  cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
  orbit:'<ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-32 12 12)"/><circle cx="12" cy="12" r="5.6"/>',
  hand:'<path d="M7 13V7a1.4 1.4 0 0 1 2.8 0v5-8a1.4 1.4 0 0 1 2.8 0v8-7a1.4 1.4 0 0 1 2.8 0v7-4a1.4 1.4 0 0 1 2.8 0v6c0 5-2 7-6 7-2 0-4-1-5-3l-4-6c-.5-1 .7-2.4 1.8-1.7z"/>',
  plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',
  reset:'<path d="M4 5v6h6M4 11a8 8 0 1 1 1.5 7"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  mouse:'<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4"/>'
}
document.querySelectorAll<HTMLElement>('[data-icon]').forEach(el=>{el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+icons[el.dataset.icon!]+'</svg>'})
const byId=(id:string)=>document.getElementById(id)!
const dialog=document.querySelector('dialog')!
byId('info').onclick=()=>dialog.showModal();byId('close').onclick=()=>dialog.close()
const stage=byId('stage')
byId('expand').onclick=()=>{if(document.fullscreenElement)void document.exitFullscreen();else void stage.requestFullscreen()}
const canvas=byId('scene') as HTMLCanvasElement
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
  const grid=new T.GridHelper(120,100,0x8195a7,0x8195a7);grid.position.y=floor
  grid.material.transparent=true;grid.material.opacity=.18
  scene.add(grid);scene.fog=new T.FogExp2(0xe0e7ee,.001)
  // Fade the distant grid into the transparent studio backdrop.
  grid.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>','#ifdef USE_FOG\n gl_FragColor.a *= exp(-0.0028 * vFogDepth * vFogDepth);\n#endif')}
  const shade=document.createElement('canvas');shade.width=shade.height=256
  const ctx=shade.getContext('2d')!,gradient=ctx.createRadialGradient(128,128,0,128,128,128)
  gradient.addColorStop(0,'rgba(45,55,66,.51)');gradient.addColorStop(.4,'rgba(57,68,77,.29)');gradient.addColorStop(1,'rgba(65,75,88,0)')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256)
  const shadow=new T.Mesh(new T.PlaneGeometry(10,4.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false,toneMapped:false}))
  shadow.rotation.x=-Math.PI/2;shadow.position.set(.35,floor+.01,0);scene.add(shadow)
  camera.position.set(0,0,24)
  const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.minDistance=8;controls.maxDistance=40;controls.maxPolarAngle=Math.PI*.86;controls.update();controls.saveState()
  function mode(pan:boolean){controls.mouseButtons.LEFT=pan?T.MOUSE.PAN:T.MOUSE.ROTATE;controls.touches.ONE=pan?T.TOUCH.PAN:T.TOUCH.ROTATE
    for(const [id,on] of [['pan',pan],['orbit',!pan]] as const){byId(id).classList.toggle('active',on);byId(id).setAttribute('aria-pressed',String(on))}
    document.querySelector('.hint')!.lastChild!.textContent=' Scroll to zoom'
    document.querySelector('.hint i')!.nextSibling!.textContent=pan?' Drag to pan ':' Drag to orbit '
  }
  mode(false);byId('orbit').onclick=()=>mode(false);byId('pan').onclick=()=>mode(true)
  function zoom(factor:number){const offset=camera.position.clone().sub(controls.target);offset.setLength(T.MathUtils.clamp(offset.length()/factor,controls.minDistance,controls.maxDistance));camera.position.copy(controls.target).add(offset);controls.update()}
  byId('plus').onclick=()=>zoom(1.15);byId('minus').onclick=()=>zoom(1/1.15)
  byId('reset').onclick=()=>{controls.reset();mode(false);render()}
  const ray=new T.Raycaster(), press=new T.Vector2()
  canvas.addEventListener('pointerdown',e=>press.set(e.clientX,e.clientY))
  canvas.addEventListener('click',e=>{
    if(Math.hypot(e.clientX-press.x,e.clientY-press.y)>4)return
    const rect=canvas.getBoundingClientRect()
    ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height),camera)
    const hit=ray.intersectObjects(device.model.children.filter(part=>part.visible),false)[0]
    if(hit && device.holdParts.some(part=>part===hit.object)){device.toggleHold();render()}
  })
  canvas.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();device.step(e.key==='ArrowDown'?1:-1);render()}}
  function render(){grid.visible=camera.position.y>floor;shadow.visible=grid.visible;renderer.render(scene,camera)}
  const observer=new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight,aspect=w/h,span=Math.max(14.3,9.2/aspect)
    camera.aspect=aspect;camera.fov=T.MathUtils.radToDeg(2*Math.atan(span/(2*24)));camera.updateProjectionMatrix();renderer.setSize(w,h,false);render()})
  observer.observe(stage)
  controls.addEventListener('change',render);renderer.setAnimationLoop(()=>controls.update())
}
try{init()}catch(error){document.querySelector('footer span')!.textContent='3D display unavailable · WebGL 2 required';console.error(error)}


