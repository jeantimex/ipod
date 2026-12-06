import * as T from 'three'

export function makeWaves(pixelRatio:number,onAtlasReady:()=>void){
  const time={value:0},aspect={value:1},viewportHeight={value:1}
  const rotation={value:new T.Matrix4()},theme={value:0}
  const group=new T.Group()
  const random=Math.random
  // The 10 × 8 atlas contains 74 silhouettes drawn from Bravura notation
  // glyphs and beamed groups. Padding keeps adjacent cells clear as notes tilt.
  const noteVariants=74
  const atlas=new T.TextureLoader().load(new URL('./assets/music-notes.png',import.meta.url).href,onAtlasReady)
  atlas.flipY=false
  const firstGlyph=Math.floor(random()*noteVariants)

  for(let layer=0;layer<2;layer++){
    const count=layer===0?4800:3200
    const noteCount=layer===0?8:6
    const positions=new Float32Array((count+noteCount)*3)
    const glyphs=new Float32Array(count+noteCount)
    for(let i=0;i<count+noteCount;i++){
      positions[i*3]=i<count?random():((i-count+.35*layer)/noteCount)
      const strand=Math.floor(random()*18)
      positions[i*3+1]=(strand+.5+(random()-.5)*.65)/18
      positions[i*3+2]=random()
      if(i>=count)glyphs[i]=1+(firstGlyph+(i-count)*17+layer*9)%noteVariants
    }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.BufferAttribute(positions.subarray(0,count*3),3))

    const material=new T.ShaderMaterial({
      transparent:true,depthWrite:false,
      uniforms:{time,aspect,viewportHeight,rotation,theme,noteAtlas:{value:atlas},variants:{value:noteVariants},pixelRatio:{value:pixelRatio},layer:{value:layer},
        bend:{value:new T.Vector4(random()*6.28,random()*6.28,1.1+random()*.8,1.9+random()*.9)}},
      vertexShader:`
        uniform float time,aspect,pixelRatio,layer,variants;
        uniform vec4 bend;
        uniform mat4 rotation;
        #ifdef NOTE_QUAD
          attribute float glyph;
          attribute vec2 corner;
          uniform float viewportHeight;
          varying vec2 noteUv;
          varying float entryFade;
        #endif
        varying float energy,seed,tint,note,tilt;
        void main(){
          seed=position.z;
          note=0.;
          // Travel along the strand independently of its slow shape changes.
          float t=.65*sin(time*.13);
          float flowRate=mix(.062,.047,layer);
          float travel=time*flowRate;
          float progress=position.x+travel*(.92+.16*seed);
          #ifdef NOTE_QUAD
            note=1.+mod(glyph-1.+floor(progress),variants);
            entryFade=smoothstep(0.,.045,min(fract(progress),1.-fract(progress)));
          #endif
          float x=(fract(progress)-.5)*2.8;
          float u=x*clamp(aspect,.8,2.2);
          float v=position.y*2.-1.;
          float phase=u*bend.z+t+bend.x+.32*sin(u*.79+time*.087+bend.y);
          float twist=phase+.64*sin(.9*u-.6*t)+v*.40;
          float width=1.2*(.19+.065*cos(u*1.25+t*.5));
          float y=1.2*(.18*sin(phase)+.09*sin(bend.w*u-.6*t+bend.y))-.12+layer*.09
            +v*width*cos(twist)+.047*v*v*sin(phase+.6);
          float z=v*width*sin(twist)+.12*cos(phase)+layer*.12;
          tilt=.20*sin(phase+v);
          if(note>.5){
            float bob=time*mix(1.55,2.35,seed)+6.283*position.x;
            float sway=time*mix(.85,1.4,seed)+6.283*seed;
            y+=(.025+.014*seed)*sin(bob);
            x+=.014*sin(sway)/max(aspect,.6);
            tilt+=.16*cos(bob)+.07*sin(sway);
          }
          vec3 rotated=mat3(rotation)*vec3(x*aspect,y,z);
          float w=1.-.18*tanh(rotated.z);
          gl_Position=vec4(rotated.x/aspect,rotated.y,w*.99999,w);
          float pulse=pow(.5+.5*cos((x-2.8*travel)*4.5+v*.8),7.);
          energy=.26+.32*seed+.42*pulse;
          float beacon=smoothstep(.974,1.,seed);
          gl_PointSize=pixelRatio*(2.8+seed*2.8+beacon*(6.+5.*pulse))/w;
          #ifdef NOTE_QUAD
            vec2 offset=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*corner;
            gl_Position.xy+=offset*(32.+6.*seed)*w/viewportHeight/vec2(aspect,1.);
            noteUv=vec2(corner.x,-corner.y)*.5+.5;
          #endif
          tint=clamp(layer*.72+.2*sin(phase)+v*.16,0.,1.);
        }`,
      fragmentShader:`
        varying float energy,seed,tint,note,tilt;
        #ifdef NOTE_QUAD
          varying vec2 noteUv;
          varying float entryFade;
          uniform sampler2D noteAtlas;
        #endif
        uniform float theme;
        void main(){
          #ifdef NOTE_QUAD
            float index=floor(note+.5)-1.;
            vec2 cell=vec2(mod(index,10.),floor(index/10.));
            float ink=texture2D(noteAtlas,(cell+noteUv)/vec2(10.,8.)).r;
            vec3 hue=mix(vec3(.14,.41,.64),vec3(.42,.33,.67),tint);
            hue=mix(hue,mix(vec3(.55,.83,1.),vec3(.85,.72,1.),tint),theme);
            gl_FragColor=vec4(hue,ink*.83*entryFade);
          #else
          float r=length(gl_PointCoord*2.-1.);
          if(r>=1.)discard;
          vec3 hue=mix(vec3(.11,.46,.73),vec3(.39,.27,.69),tint);
          hue=mix(hue,mix(vec3(.29,.68,1.),vec3(.68,.51,1.),tint),theme);
          float halo=exp(-4.*r*r)*(1.-smoothstep(.72,1.,r));
          float core=1.-smoothstep(.05,.38,r);
          float bright=smoothstep(.89,1.,seed);
          vec3 color=mix(hue,vec3(.97,1.,1.),core*(.18+.82*bright));
          gl_FragColor=vec4(color,(halo*.55+core*.43)*energy);
          #endif
        }`
    })
    const particles=new T.Points(geometry,material)
    particles.frustumCulled=false
    particles.renderOrder=-100+layer
    group.add(particles)
    // Screen-facing triangles retain subpixel positioning during drift and tilt.
    // Draw glyphs after both streams so bright particles cannot flash over them.
    const centers:number[]=[],corners:number[]=[],symbols:number[]=[],indices:number[]=[]
    for(let n=0;n<noteCount;n++){
      const i=count+n
      for(const [cx,cy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        centers.push(positions[i*3],positions[i*3+1],positions[i*3+2])
        corners.push(cx,cy);symbols.push(glyphs[i])
      }
      const j=n*4
      indices.push(j,j+1,j+2,j,j+2,j+3)
    }
    const quads=new T.BufferGeometry()
    quads.setAttribute('position',new T.Float32BufferAttribute(centers,3))
    quads.setAttribute('corner',new T.Float32BufferAttribute(corners,2))
    quads.setAttribute('glyph',new T.Float32BufferAttribute(symbols,1))
    quads.setIndex(indices)
    const noteMaterial=new T.ShaderMaterial({
      uniforms:material.uniforms,defines:{NOTE_QUAD:1},vertexShader:material.vertexShader,
      fragmentShader:material.fragmentShader,transparent:true,depthWrite:false
    })
    const notes=new T.Mesh(quads,noteMaterial)
    notes.frustumCulled=false;notes.renderOrder=-90+layer;group.add(notes)
  }
  return {group,time,aspect,viewportHeight,theme,rotation}
}
