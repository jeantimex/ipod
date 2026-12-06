import {finishRearShell} from './rear-shell'
import {cutDockFace,makeDock} from './dock'
import * as T from 'three'

function surface(color: T.ColorRepresentation, metalness=0, roughness=.35) {
  return new T.MeshStandardMaterial({color,metalness,roughness})
}
// Estimated from iFixit guide 604, step 1, scaled to the 61 mm case width.
// Dimensions below are millimetres. The scene uses centimetres.
export const holdDimensions = { slotLength:13, slotWidth:3.5, capLength:10.8, capWidth:3.2, travel:2, depth:.55 }
// Midline of the flat steel top, between its rear and front fillets.
const topCenterZ=(-.32+.375)/2
const holdX=-1.7
const jackX=2.26, jackRadius=.24
function cutTopOpenings(geometry:T.BufferGeometry, topFace:number){
  const position=geometry.getAttribute('position')
  const vertices=Array.from(position.array), normals=Array.from(geometry.getAttribute('normal').array)
  const indices=Array.from(geometry.index!.array)
  const [a,b,, ,c,d]=indices.splice(topFace,6)
  const top=position.getY(a)
  // Work in the top face's local plane, with positive depth going into the case.
  const vertices2D=[a,b,c,d].map(i=>new T.Vector2(position.getX(i),-position.getZ(i)))
  const loops:number[][]=[]
  const outlines:T.Vector2[][]=[]
  const profiles=[
    {inset:0,drop:0,slope:0},
    {inset:.065,drop:.02,slope:.5},
    {inset:.13,drop:.08,slope:1},
    {inset:.16,drop:.16,slope:Math.PI/2},
    {inset:.16,drop:holdDimensions.depth,slope:Math.PI/2}
  ]
  for(const {inset,drop,slope} of profiles){
    const loop:number[]=[], outline:T.Vector2[]=[]
    const radius=(holdDimensions.slotWidth/2-inset)/10
    const halfStraight=(holdDimensions.slotLength-holdDimensions.slotWidth)/20
    for(let side=0;side<2;side++){
      for(let i=0;i<=40;i++){
        const angle=(side-.5+i/40)*Math.PI, nx=Math.cos(angle),ny=Math.sin(angle)
        const x=holdX+(side===0?halfStraight:-halfStraight)+radius*nx
        const y=-(topCenterZ+.32)+radius*ny
        loop.push(vertices.length/3);vertices.push(x,top-drop/10,-y);outline.push(new T.Vector2(x,y))
        normals.push(-nx*Math.sin(slope),Math.cos(slope),ny*Math.sin(slope))
      }
    }
    loops.push(loop);outlines.push(outline)
  }
  const jackOutline:T.Vector2[]=[], jackIndices:number[]=[]
  for(let i=0;i<96;i++){
    const angle=2*Math.PI*i/96
    const x=jackX+jackRadius*Math.cos(angle), z=topCenterZ+.32+jackRadius*Math.sin(angle)
    jackOutline.push(new T.Vector2(x,-z))
    jackIndices.push(vertices.length/3)
    vertices.push(x,top,z); normals.push(0,1,0)
  }
  const rim=[a,b,c,d,...loops[0],...jackIndices]
  for(const triangle of T.ShapeUtils.triangulateShape(vertices2D,[outlines[0],jackOutline])){
    indices.push(...triangle.map(i=>rim[i]))
  }
  for(let j=1;j<loops.length;j++){
    const outer=loops[j-1],inner=loops[j]
    for(let i=0;i<outer.length;i++){
      const k=(i+1)%outer.length
      indices.push(outer[i],outer[k],inner[i],outer[k],inner[k],inner[i])
    }
  }
  geometry.setIndex(indices)
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
}
function slab(w:number,h:number,r:number,depth:number,bevel:number,material:T.Material,holdPocket=false, backBevel=bevel, frontBevel=bevel,frontOpening?:T.Vector2[]){
  const positions:number[]=[]
  const normals:number[]=[]
  const indices:number[]=[]
  const cornerSteps=holdPocket?56:32, bevelSteps=holdPocket?32:16
  const ringSize=4*(cornerSteps+1)
  const centerX=w/2-bevel-r, centerY=h/2-bevel-r

  // A shallow superellipse gives the polished rear shoulder zero curvature
  // where it meets either flat face, so reflected lines ease into the bend.
  function ring(angle:number, baseZ:number, fillet:number){
    const radial=Math.cos(angle), vertical=Math.sin(angle)
    const exponent=holdPocket && angle<0 ? 2/2.45 : 1
    const radius=r+bevel-fillet*(1-radial**exponent)
    const z=baseZ+fillet*Math.sign(vertical)*Math.abs(vertical)**exponent
    const nr=radial**(2-exponent), nz=Math.sign(vertical)*Math.abs(vertical)**(2-exponent)
    const length=Math.hypot(nr,nz)
    for(let corner=0;corner<4;corner++){
      const x=corner===0||corner===3?centerX:-centerX
      const y=corner<2?centerY:-centerY
      for(let step=0;step<=cornerSteps;step++){
        const a=(corner+step/cornerSteps)*Math.PI/2
        const nx=Math.cos(a), ny=Math.sin(a)
        positions.push(x+radius*nx,y+radius*ny,z)
        normals.push(nr*nx/length,nr*ny/length,nz/length)
      }
    }
  }
  for(let i=0;i<=bevelSteps;i++) ring((i/bevelSteps-1)*Math.PI/2,0,backBevel)
  for(let i=0;i<=bevelSteps;i++) ring(i/bevelSteps*Math.PI/2,depth,frontBevel)

  const lastRing=positions.length/3-ringSize
  for(let j=0;j<lastRing;j+=ringSize){
    for(let i=0;i<ringSize;i++){
      const a=j+i,b=j+(i+1)%ringSize
      // The straight bottom wall spans the last point of corner 2 and the first of corner 3.
      if(holdPocket && j===bevelSteps*ringSize && i===3*(cornerSteps+1)-1){
        cutDockFace(positions,normals,indices,[a,b,b+ringSize,a+ringSize])
      }else{
        indices.push(a,b,a+ringSize,b,b+ringSize,a+ringSize)
      }
    }
  }
  for(const [first,z,direction] of [[0,-backBevel,-1],[lastRing,depth+frontBevel,1]]){
    if(direction>0 && frontOpening){
      const contour=Array.from({length:ringSize},(_,i)=>new T.Vector2(positions[3*(first+i)],positions[3*(first+i)+1]))
      const ids=contour.map((_,i)=>first+i)
      for(const p of frontOpening){
        ids.push(positions.length/3)
        positions.push(p.x,p.y,z);normals.push(0,0,1)
      }
      for(const tri of T.ShapeUtils.triangulateShape(contour,[frontOpening])){
        indices.push(...tri.map(i=>ids[i]))
      }
      continue
    }
    const center=positions.length/3
    positions.push(0,0,z);normals.push(0,0,direction)
    for(let i=0;i<ringSize;i++){
      const a=first+i,b=first+(i+1)%ringSize
      if(direction>0) indices.push(center,a,b)
      else indices.push(center,b,a)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  geometry.setIndex(indices)
  if(holdPocket) cutTopOpenings(geometry,6*(bevelSteps*ringSize+cornerSteps))
  return new T.Mesh(geometry,material)
}
function artwork(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const ctx=c.getContext('2d')!
  paint(ctx)
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8
  return texture
}
const finishes={
  white:{face:0xf4f3ef,wheel:0xbfc1bd,center:0xf7f6f1,wheelEdge:0xa8acab,centerEdge:0xb9bbb7},
  black:{face:0x090909,wheel:0x242423,center:0x131313,wheelEdge:0x171717,centerEdge:0x222221}
}
export type Finish=keyof typeof finishes
export function makeIpod(){
  const initial=finishes.white
  const model=new T.Group()
  function place(mesh:T.Mesh,x:number,y:number,z:number){mesh.position.set(x,y,z);model.add(mesh);return mesh}
  const steel=surface(0xd1d7dc,1,.115)
  const shell=slab(6.1,10.4,.32,.695,.225,steel,true,.275,.009)
  finishRearShell(shell,steel)
  place(shell,0,0,-.32)
  place(slab(6.09,10.39,.531,.008,.009,surface(0x787c7d,.7,.28)),0,0,.39)
  const plastic=new T.MeshPhysicalMaterial({color:initial.center,roughness:.24,clearcoat:1,clearcoatRoughness:.17})
  // A polished dielectric surface over a diffuse white body.
  const faceplateMaterial=new T.MeshPhysicalMaterial({
    color:initial.face,
    metalness:0,
    ior:1.585,
    roughness:.085
  })
  const sy=2.56, faceZ=.404+.12+.074
  const outline=new T.Shape()
  const x=2.62,y=2.01,r=.09
  outline.moveTo(-x+r,-y);outline.lineTo(x-r,-y);outline.quadraticCurveTo(x,-y,x,-y+r)
  outline.lineTo(x,y-r);outline.quadraticCurveTo(x,y,x-r,y)
  outline.lineTo(-x+r,y);outline.quadraticCurveTo(-x,y,-x,y-r)
  outline.lineTo(-x,-y+r);outline.quadraticCurveTo(-x,-y,-x+r,-y)
  const aperture=outline.getPoints(16).slice(0,-1).map(p=>new T.Vector2(p.x,p.y+sy))
  place(slab(6.09,10.39,.466,.12,.074,faceplateMaterial,false,.009,.074,aperture),0,0,.404)
  const window=new T.Path()
  window.moveTo(-2.52,-1.89);window.lineTo(-2.52,1.89);window.lineTo(2.52,1.89);window.lineTo(2.52,-1.89);window.closePath()
  outline.holes.push(window)
  place(new T.Mesh(new T.ShapeGeometry(outline,16),surface(0x303538,.14,.26)),0,sy,faceZ)
  let selection=0
  const items=['Music','Photos','Videos','Extras','Settings','Shuffle Songs','Now Playing']
  function lcd(){
    return artwork(640,480,c=>{
      c.fillStyle='#f5f7f8';c.fillRect(0,0,640,480)
      const bar=c.createLinearGradient(0,0,0,47);bar.addColorStop(0,'#fbfcfd');bar.addColorStop(1,'#b0bac7')
      c.fillStyle=bar;c.fillRect(0,0,640,47);c.fillStyle='#48525b';c.fillRect(0,46,640,2)
      c.textAlign='center';c.fillStyle='#101820';c.font='bold 35px Arial';c.fillText('iPod',320,36)
      c.strokeStyle='#52616a';c.lineWidth=3;c.strokeRect(564,13,49,21);c.fillStyle='#65717a';c.fillRect(614,18,5,10)
      const bat=c.createLinearGradient(0,16,0,31);bat.addColorStop(0,'#b8eb85');bat.addColorStop(1,'#55a541');c.fillStyle=bat;c.fillRect(568,17,40,13)
      c.textAlign='left';c.font='bold 34px Arial'
      items.forEach((label,i)=>{const y=49+i*55
        if(i===selection){const g=c.createLinearGradient(0,y,0,y+55);g.addColorStop(0,'#6eb6f8');g.addColorStop(1,'#2371ce');c.fillStyle=g;c.fillRect(0,y,640,55)}
        c.fillStyle=i===selection?'#fff':'#151d25';c.fillText(label,14,y+39)
        if(i<5){c.strokeStyle=c.fillStyle;c.lineWidth=4;c.beginPath();c.moveTo(614,y+17);c.lineTo(624,y+27);c.lineTo(614,y+37);c.stroke()}
      })
    })
  }
  // Sample the LCD directly; only the surface reflection responds to studio light.
  const display=new T.MeshPhysicalMaterial({
    color:0x000000,emissive:0xffffff,emissiveMap:lcd(),toneMapped:false,
    ior:faceplateMaterial.ior,roughness:faceplateMaterial.roughness
  })
  place(new T.Mesh(new T.PlaneGeometry(5.04,3.78),display),0,sy,faceZ)
  function disc(r:number,y:number,z:number,mat:T.Material){
    const m=new T.Mesh(new T.CylinderGeometry(r,r,.014,128),mat);m.rotation.x=Math.PI/2;return place(m,0,y,z)
  }
  // Ambient occlusion at sub-millimetre gaps persists under diffuse studio light.
  function contactEdge(radius:number,falloff:number,y:number,z:number){
    const geometry=new T.RingGeometry(radius,radius+falloff,192,4)
    const positions=geometry.getAttribute('position')
    const rgba:number[]=[]
    for(let i=0;i<positions.count;i++){
      const distance=Math.hypot(positions.getX(i),positions.getY(i))-radius
      const weight=1-T.MathUtils.clamp(distance/falloff,0,1)
      rgba.push(.028,.032,.036,.12*weight*weight)
    }
    geometry.setAttribute('color',new T.Float32BufferAttribute(rgba,4))
    const shade=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false})
    place(new T.Mesh(geometry,shade),0,y,z)
  }
  const wy=-2.12
  contactEdge(2.09,.045,wy,.599)
  const wheelEdge=surface(initial.wheelEdge,.14), wheel=surface(initial.wheel,0,.56)
  disc(2.10,wy,.596,wheelEdge);disc(2.074,wy,.607,wheel)
  const printMask=artwork(768,768,c=>{
    c.fillStyle='#000';c.fillRect(0,0,768,768)
    c.fillStyle='#fff';c.textAlign='center';c.font='bold 46px Arial';c.fillText('MENU',384,97)
    function triangle(x:number,y:number,d:number){c.beginPath();c.moveTo(x,y-14);c.lineTo(x+d*20,y);c.lineTo(x,y+14);c.fill()}
    const iconScale=1.12
    for(const d of [-1,1]){
      c.save()
      c.translate(384+306*d,384)
      c.scale(d*iconScale,iconScale)
      triangle(-18,0,1);triangle(2,0,1);c.fillRect(21,-14,5,28)
      c.restore()
    }
    c.translate(384,694);c.scale(iconScale,iconScale)
    triangle(-28,0,1);c.fillRect(1,-14,7,28);c.fillRect(14,-14,7,28)
  })
  printMask.colorSpace=T.NoColorSpace
  const whiteInk=new T.MeshBasicMaterial({color:0xffffff,alphaMap:printMask,transparent:true,depthWrite:false,toneMapped:false,fog:false})
  place(new T.Mesh(new T.PlaneGeometry(4.12,4.12),whiteInk),0,wy,.618)
  contactEdge(.757,.038,wy,.615)
  const centerEdge=surface(initial.centerEdge)
  disc(.763,wy,.623,centerEdge);disc(.737,wy,.635,plastic)
  const finishMaterials={face:faceplateMaterial,wheel,wheelEdge,center:plastic,centerEdge}
  const finishColors=(Object.keys(finishMaterials) as (keyof typeof initial)[]).map(key=>({
    color:finishMaterials[key].color,
    white:new T.Color(finishes.white[key]),
    black:new T.Color(finishes.black[key])
  }))
  function setFinishBlend(blend:number){
    const eased=T.MathUtils.smootherstep(blend,0,1)
    for(const {color,white,black} of finishColors)color.lerpColors(white,black,eased)
  }
  const dark=surface(0x14171a,.25,.45)
  // Trace the fitted collar down into the bore. The mouth is scaled from the
  // installed jack in iFixit guide 604; concealed dimensions are approximate.
  const collarSection=[
    [jackRadius,-.012],[jackRadius,-.003],[.235,.001],[.227,.003],
    [.195,.003],[.185,.001],[.178,-.007],[.175,-.019],[.175,-.061]
  ]
  const collar=new T.LatheGeometry(collarSection.map(([r,y])=>new T.Vector2(r,y)),128)
  place(new T.Mesh(collar,surface(0xd5d7da,1,.15)),jackX,5.2,topCenterZ)

  // Vertex tint approximates the light loss inside the narrow socket under IBL.
  const boreSection=[
    [.175,-.061,0x938b7e],[.175,-.115,0x625b52],[.176,-.24,0x3a3530],
    [.176,-.48,0x201e1c],[.176,-1.16,0x121211],[.001,-1.17,0x0c0c0b]
  ]
  const bore=new T.LatheGeometry(boreSection.map(([r,y])=>new T.Vector2(r,y)),128)
  const colors:number[]=[]
  for(let i=0;i<bore.getAttribute('position').count;i++){
    const color=new T.Color(boreSection[i%boreSection.length][2])
    colors.push(color.r,color.g,color.b)
  }
  bore.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  place(new T.Mesh(bore,new T.MeshStandardMaterial({vertexColors:true,metalness:.12,roughness:.64})),jackX,5.2,topCenterZ)

  // A narrow spring tongue hugs the wall, with only its bowed tip in the bore.
  const tonguePath=new T.CatmullRomCurve3([
    new T.Vector3(.181,-.57,0),new T.Vector3(.174,-.49,0),
    new T.Vector3(.154,-.40,0),new T.Vector3(.161,-.36,0),new T.Vector3(.178,-.34,0)
  ])
  const tongueVertices:number[]=[], tongueIndices:number[]=[]
  tonguePath.getPoints(20).forEach((p,i)=>{
    tongueVertices.push(p.x,p.y,-.017,p.x,p.y,.017)
    if(i>0){const k=2*i;tongueIndices.push(k-2,k-1,k,k,k-1,k+1)}
  })
  const tongue=new T.BufferGeometry()
  tongue.setAttribute('position',new T.Float32BufferAttribute(tongueVertices,3))
  tongue.setIndex(tongueIndices);tongue.computeVertexNormals()
  const contactMaterial=surface(0x796346,.62,.38)
  contactMaterial.side=T.DoubleSide
  place(new T.Mesh(tongue,contactMaterial),jackX,5.2,topCenterZ)
  function topMark(x:number,width:number,height:number,paint:(ctx:CanvasRenderingContext2D)=>void){
    const texture=artwork(512,256,paint)
    const ink=new T.MeshStandardMaterial({map:texture,transparent:true,depthWrite:false,roughness:.63,metalness:.18})
    const mesh=new T.Mesh(new T.PlaneGeometry(width,height),ink)
    mesh.rotation.x=-Math.PI/2
    place(mesh,x,5.201,topCenterZ)
  }
  topMark(-.75,.49,.245,c=>{
    c.fillStyle='#8a8984';c.textAlign='center';c.font='500 163px Arial'
    const bounds=c.measureText('HOLD')
    c.fillText('HOLD',256,128+(bounds.actualBoundingBoxAscent-bounds.actualBoundingBoxDescent)/2)
  })
  topMark(1.81,.25,.25,c=>{
    // Upright version of the stamped glyph: a round band, short vertical
    // returns and two upright earpieces. Its ink bounds are centred on the jack.
    c.scale(2,1)
    c.strokeStyle=c.fillStyle='#81817c'
    c.lineWidth=13;c.lineCap='round'
    c.beginPath();c.moveTo(37,154);c.lineTo(37,140)
    c.bezierCurveTo(37,86,77,47,128,47)
    c.bezierCurveTo(179,47,219,86,219,140)
    c.lineTo(219,154);c.stroke()
    for(const x of [56,176]){
      c.beginPath();c.roundRect(x,132,24,83,6);c.fill()
    }
  })
  function holdPart(length:number,width:number,thickness:number,edge:number,mat:T.Material,x:number,top:number){
    const part=slab(length/10,width/10,width/20-edge-.0001,thickness/10,edge,mat)
    part.rotation.x=-Math.PI/2
    return place(part,x,top-thickness/10-edge,topCenterZ)
  }
  const pocketFloor=holdPart(12.75,3.25,.20,.004,surface(0x464440,0,.54),holdX,5.149)
  const capMaterial=surface(0xbfc1c3,1,.48)
  const throwDistance=holdDimensions.travel/10
  const cap=holdPart(holdDimensions.capLength,holdDimensions.capWidth,.33,.022,capMaterial,holdX-throwDistance/2,5.225)
  const flag=holdPart(4.4,3.15,.15,.006,surface(0xcf4118,0,.4),holdX-.417,5.164)
  flag.visible=false
  let locked=false
  function toggleHold(){
    locked=!locked
    cap.position.x=holdX+(locked ? .5 : -.5)*throwDistance
    flag.visible=locked
  }
  const dock=makeDock();dock.position.set(0,-5.2,topCenterZ);model.add(dock)
  return {model,setFinishBlend,holdParts:[cap,pocketFloor,flag],toggleHold,step(d:number){if(locked)return;selection=(selection+d+items.length)%items.length;display.emissiveMap?.dispose();display.emissiveMap=lcd()}}
}

