import * as T from 'three'

// Front outline scaled from the photographed bezel against the 61 mm case.
// All dimensions are in scene centimetres; hidden depths are visual estimates.
const bezelWidth=2.36, bezelHeight=.485, corner=.092
function outline(w:number,h:number,r:number){
  const points:T.Vector2[]=[]
  for(let side=0;side<4;side++){
    const x=(side===0||side===3?1:-1)*(w/2-r)
    const y=(side<2?1:-1)*(h/2-r)
    for(let i=0;i<=12;i++){
      const a=(side+i/12)*Math.PI/2
      points.push(new T.Vector2(x+r*Math.cos(a),y+r*Math.sin(a)))
    }
  }
  return points
}

export function cutDockFace(positions:number[],normals:number[],indices:number[],face:number[]){
  const quad=face.map(i=>new T.Vector2(positions[3*i],positions[3*i+2]))
  const centerZ=(quad[0].y+quad[2].y)/2
  const hole=outline(bezelWidth,bezelHeight,corner)
  const map=[...face]
  for(const p of hole){
    p.y+=centerZ;map.push(positions.length/3)
    positions.push(p.x,positions[3*face[0]+1],p.y);normals.push(0,-1,0)
  }
  for(const tri of T.ShapeUtils.triangulateShape(quad,[hole]))indices.push(...tri.map(i=>map[i]))
}

type Profile=[width:number,height:number,radius:number,depth:number]
function surround(profiles:Profile[],material:T.Material){
  const positions:number[]=[],indices:number[]=[]
  for(const [w,h,r,z] of profiles){
    const loop=outline(w,h,r)
    const start=positions.length/3
    for(const p of loop)positions.push(p.x,p.y,z)
    if(start===0)continue
    for(let i=0;i<loop.length;i++){
      const a=start-loop.length+i,b=start-loop.length+(i+1)%loop.length
      indices.push(a,b,a+loop.length,b,b+loop.length,a+loop.length)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  return new T.Mesh(geo,material)
}

export function makeDock(){
  const dock=new T.Group()
  const trim=new T.MeshStandardMaterial({color:0xe7e1d9,roughness:.36})
  dock.add(surround([
    [bezelWidth,bezelHeight,corner,-.016],[2.358,.483,.091,.001],
    [2.346,.471,.087,.007],[2.324,.449,.080,.009],
    [2.239,.364,.052,.009],[2.214,.339,.044,.004],
    [2.202,.327,.040,-.008],[2.196,.321,.038,-.040]
  ],trim))
  const shielding=new T.MeshStandardMaterial({color:0x53504e,metalness:.65,roughness:.36})
  dock.add(surround([[2.196,.321,.038,-.039],[2.175,.302,.032,-.067],
    [2.17,.297,.03,-.375]],shielding))
  const backing=new T.MeshStandardMaterial({color:0x221f20,roughness:.76})
  const rear=new T.Mesh(new T.BoxGeometry(2.18,.305,.04),backing)
  rear.position.z=-.39;dock.add(rear)
  const carrier=new T.Shape(outline(1.61,.076,.033))
  const tongue=new T.Mesh(new T.ExtrudeGeometry(carrier,{depth:.235,bevelThickness:.012,bevelSize:.01,bevelSegments:5}),
    new T.MeshStandardMaterial({color:0x726f69,roughness:.53}))
  tongue.position.set(0,-.069,-.373);dock.add(tongue)
  // Each contact lies along the upper surface and returns around the nose.
  const strip=new T.Shape()
  strip.moveTo(-.010,-.007);strip.lineTo(.010,-.007);strip.lineTo(.010,.007);strip.lineTo(-.010,.007);strip.closePath()
  const path=new T.CatmullRomCurve3([new T.Vector3(0,-.026,-.35),new T.Vector3(0,-.026,-.17),
    new T.Vector3(0,-.03,-.14),new T.Vector3(0,-.044,-.127),new T.Vector3(0,-.058,-.127)])
  const pins=new T.InstancedMesh(new T.ExtrudeGeometry(strip,{extrudePath:path,steps:16,bevelEnabled:false}),
    new T.MeshStandardMaterial({color:0x9c907b,roughness:.4,metalness:.76}),30)
  for(let i=0;i<30;i++)pins.setMatrixAt(i,new T.Matrix4().makeTranslation((i-14.5)*.05,0,0))
  dock.add(pins)
  for(const x of [-1,1]){
    const guide=new T.Mesh(new T.BoxGeometry(.095,.047,.22),shielding)
    guide.position.set(x*1.043,.083,-.22);dock.add(guide)
  }
  dock.rotation.x=Math.PI/2
  return dock
}
