import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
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
function surround(profiles:Profile[],material:T.Material,cavity=false){
  const positions:number[]=[],indices:number[]=[]
  const uv:number[]=[]
  for(const [w,h,r,z] of profiles){
    const contour=outline(w,h,r)
    // Sample the straight walls as well as the corners for the tongue shadow.
    const loop=contour.flatMap((p,i)=>{
      const q=contour[(i+1)%contour.length]
      if(!cavity || Math.abs(q.x-p.x)<1)return [p]
      return Array.from({length:40},(_,j)=>p.clone().lerp(q,j/40))
    })
    const start=positions.length/3
    for(const p of loop){
      positions.push(p.x,p.y,z)
      if(cavity){
        const depth=Math.max(0,-z-.035)
        const underTongue=(1-T.MathUtils.smoothstep(Math.abs(p.x),.75,.94))
          *(1-T.MathUtils.smoothstep(p.y,-.13,-.06))*T.MathUtils.smoothstep(depth,.02,.14)
        const visibility=.09+.86*Math.exp(-7.8*depth)
        uv.push(visibility*(1-.66*underTongue),.5)
      }
    }
    if(start===0)continue
    for(let i=0;i<loop.length;i++){
      const a=start-loop.length+i,b=start-loop.length+(i+1)%loop.length
      indices.push(a,b,a+loop.length,b,b+loop.length,a+loop.length)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  if(cavity)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices);geo.computeVertexNormals()
  return new T.Mesh(geo,material)
}

export function makeDock(){
  const dock=new T.Group()
  const trim=new T.MeshStandardMaterial({color:0xe7e1d9,roughness:.36})
  dock.add(surround([
    [bezelWidth,bezelHeight,corner,-.016],[2.358,.483,.091,.001],
    [2.346,.471,.087,.007],[2.324,.449,.080,.009],
    [2.253,.378,.058,.009],[2.229,.354,.050,.006],[2.214,.339,.044,.001],
    [2.202,.327,.040,-.008],[2.196,.321,.038,-.040]
  ],trim))
  // An occlusion ramp attenuates indirect studio light inside the recess.
  const samples=new Uint8Array(256*4)
  for(let i=0;i<256;i++)samples.set([i,i,i,255],4*i)
  const occlusion=new T.DataTexture(samples,256,1)
  occlusion.magFilter=occlusion.minFilter=T.LinearFilter;occlusion.needsUpdate=true
  const shielding=new T.MeshStandardMaterial({color:0x53504e,metalness:.65,roughness:.36})
  const innerMetal=shielding.clone()
  innerMetal.aoMap=occlusion
  dock.add(surround([[2.196,.321,.038,-.039],[2.187,.311,.034,-.048],
    [2.175,.302,.032,-.067],[2.172,.30,.031,-.10],[2.17,.297,.030,-.15],
    [2.17,.297,.030,-.21],[2.17,.297,.030,-.28],[2.17,.297,.030,-.375]],innerMetal,true))
  const backing=new T.MeshStandardMaterial({color:0x161516,roughness:.78})
  const rear=new T.Mesh(new T.BoxGeometry(2.18,.305,.04),backing)
  rear.position.z=-.39;dock.add(rear)
  // The shallow comb sits toward the rear of the opening. The contact channels
  // end inside its nose so the pins only catch light when viewed into the slot.
  const count=30,pitch=.05
  const comb=new T.Shape()
  const halfWidth=.803, nose=-.181, slotBack=-.265, halfSlot=.0105
  comb.moveTo(-halfWidth,-.377);comb.lineTo(halfWidth,-.377)
  comb.lineTo(halfWidth,nose-.012);comb.quadraticCurveTo(halfWidth,nose,halfWidth-.012,nose)
  for(let i=count-1;i>=0;i--){
    const x=(i-(count-1)/2)*pitch
    comb.lineTo(x+halfSlot,nose);comb.lineTo(x+halfSlot,slotBack)
    comb.quadraticCurveTo(x,slotBack-.012,x-halfSlot,slotBack)
    comb.lineTo(x-halfSlot,nose)
  }
  comb.lineTo(-halfWidth+.012,nose);comb.quadraticCurveTo(-halfWidth,nose,-halfWidth,nose-.012)
  comb.closePath()
  const resin=new T.MeshStandardMaterial({color:0x565352,roughness:.66,envMapIntensity:.28})
  const tongue=new T.Mesh(new T.ExtrudeGeometry(comb,{depth:.018,bevelThickness:.002,bevelSize:.002,bevelSegments:3}),resin)
  tongue.rotation.x=Math.PI/2;tongue.position.y=-.053;dock.add(tongue)
  const base=new T.Mesh(new RoundedBoxGeometry(1.615,.039,.207,4,.013),resin)
  base.position.set(0,-.089,-.277);dock.add(base)
  const pins=new T.InstancedMesh(new RoundedBoxGeometry(.013,.007,.069,2,.0025),
    new T.MeshStandardMaterial({color:0x685f53,roughness:.48,metalness:.68,envMapIntensity:.38}),count)
  for(let i=0;i<count;i++){
    pins.setMatrixAt(i,new T.Matrix4().makeTranslation((i-(count-1)/2)*pitch,-.067,-.233))
  }
  dock.add(pins)
  // The small catches are stamped spring tabs, with a curled lead-in.
  const tab=new T.Shape()
  tab.moveTo(0,-.32);tab.lineTo(.015,-.32);tab.lineTo(.015,-.24)
  tab.quadraticCurveTo(.022,-.21,.046,-.18);tab.quadraticCurveTo(.064,-.153,.035,-.126)
  tab.lineTo(.014,-.117);tab.lineTo(.008,-.13);tab.quadraticCurveTo(.055,-.15,.034,-.18)
  tab.quadraticCurveTo(.006,-.213,0,-.24);tab.closePath()
  const catches=new T.ExtrudeGeometry(tab,{depth:.033,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:2})
  for(const side of [-1,1]){
    const guide=new T.Mesh(catches,shielding)
    guide.rotation.x=Math.PI/2;guide.scale.x=-side
    guide.position.set(side*1.077,.093,0);dock.add(guide)
  }
  dock.rotation.x=Math.PI/2
  return dock
}
