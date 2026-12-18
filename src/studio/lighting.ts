import * as T from 'three'

// A product-photography set, drawn only into the reflection probe. Polished steel
// shows whatever surrounds it, so the set supplies bright cards and dark gaps.
function makeStudioSet() {
  const set = new T.Scene()
  // A light sweep underfoot rising into a dim ceiling.
  set.add(
    new T.Mesh(
      new T.SphereGeometry(60, 64, 32),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        vertexShader: `
        varying vec3 direction;
        void main(){
          direction=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
        fragmentShader: `
        #define HORIZON -.19
        varying vec3 direction;
        void main(){
          // A curved studio sweep keeps a soft horizon in the steel. Let the
          // window side of the room fall off gradually towards the right.
          vec3 ray=normalize(direction);
          float y=ray.y;
          float floorLight=mix(.36,.68,smoothstep(-.78,HORIZON,y));
          float wall=mix(.12,.74,smoothstep(HORIZON,.12,y));
          wall=mix(wall,.18,smoothstep(.18,.84,y));
          float bounce=mix(floorLight,wall,smoothstep(HORIZON-.075,HORIZON+.04,y));
          bounce*=1.-.24*ray.x;
          gl_FragColor=vec4(vec3(bounce),1.);
        }`,
      }),
    ),
  )
  // Each card faces the product. Feathered edges read as diffusion fabric.
  function card(
    width: number,
    height: number,
    radiance: number,
    feather: number,
    position: [number, number, number],
    roll = 0,
  ) {
    const mesh = new T.Mesh(
      new T.PlaneGeometry(width, height),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        uniforms: {
          radiance: { value: radiance },
          feather: { value: feather },
          size: { value: new T.Vector2(width, height) },
        },
        vertexShader: `
        varying vec2 point;
        void main(){
          point=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
        fragmentShader: `
        uniform float radiance,feather;
        uniform vec2 size;
        varying vec2 point;
        void main(){
          vec2 edge=min(point,1.-point)*size;
          gl_FragColor=vec4(vec3(radiance),smoothstep(0.,feather,edge.x)*smoothstep(0.,feather,edge.y));
        }`,
      }),
    )
    mesh.position.set(...position)
    mesh.lookAt(0, 0, 0)
    mesh.rotateZ(roll)
    set.add(mesh)
  }
  card(34, 29, 2.25, 8, [-4, 32, 4]) // overhead softbox
  card(19, 32, 2.85, 8, [-27, 6, 13]) // key softbox, camera left
  card(7, 30, 2.4, 3, [27, 2, 5]) // strip light, camera right
  card(4, 30, 2.1, 1.8, [-13, 0, -28]) // rim light behind the product
  // A broad off-axis fill leaves room to read the engraving head-on.
  card(5.5, 44, 1.65, 2.6, [-4.8, 1.5, 36], -0.42)
  // Black flags break up the bright walls.
  card(5, 30, 0.03, 1, [15, 0, -30])
  card(4, 30, 0.03, 1, [-30, 0, -10])
  return set
}

export function lightStudio(renderer: T.WebGLRenderer, scene: T.Scene) {
  const pmrem = new T.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(makeStudioSet(), 0, 0.1, 200, { size: 512 }).texture
  pmrem.dispose()
  scene.environmentIntensity = 1
  scene.add(new T.HemisphereLight(0xffffff, 0xc0c8d0, 1))
  const key = new T.DirectionalLight(0xfffdf8, 1.15)
  key.position.set(-7, 12, 8)
  scene.add(key)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6.5, bottom: -6.5, near: 7, far: 24 })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias = -0.000045
  key.shadow.normalBias = 0.001
  key.shadow.intensity = 0.48
}
