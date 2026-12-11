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
        #define HORIZON -.1
        varying vec3 direction;
        void main(){
          float y=normalize(direction).y;
          // Chrome reads as metal when it mirrors a hard horizon: a pale floor,
          // a dark seam where it meets the wall, then light climbing the wall.
          float floor=mix(.5,.78,smoothstep(-.6,HORIZON,y));
          float wall=mix(.13,.72,smoothstep(HORIZON,HORIZON+.17,y));
          wall=mix(wall,.16,smoothstep(.38,.8,y));
          gl_FragColor=vec4(vec3(mix(floor,wall,smoothstep(HORIZON-.006,HORIZON+.006,y))),1.);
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
  card(30, 26, 2.7, 6, [-4, 32, 4]) // overhead softbox
  card(14, 28, 4.2, 5, [-27, 6, 13]) // key softbox, camera left
  card(5, 30, 3.4, 1.5, [27, 2, 5]) // strip light, camera right
  card(3, 30, 2.8, 1, [-13, 0, -28]) // rim light behind the product
  // The camera looks straight into flat surfaces. A crisp slanted card behind it
  // crosses those mirrors as a hard-edged highlight.
  card(3.2, 44, 2.1, 0.9, [-4.6, 1.5, 36], -0.42)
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
