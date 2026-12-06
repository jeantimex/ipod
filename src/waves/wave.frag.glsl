varying float energy,seed,note,tilt;
#ifdef NOTE_QUAD
  varying vec2 noteUv;
  varying float entryFade;
  uniform sampler2D noteAtlas;
#endif
uniform float theme;
uniform vec3 lightHue,darkHue;
void main(){
  #ifdef NOTE_QUAD
    float index=floor(note+.5)-1.;
    vec2 cell=vec2(mod(index,10.),floor(index/10.));
    float ink=texture2D(noteAtlas,(cell+noteUv)/vec2(10.,8.)).r;
    vec3 hue=mix(lightHue,darkHue,theme);
    gl_FragColor=vec4(hue,ink*.83*entryFade);
  #else
  float r=length(gl_PointCoord*2.-1.);
  if(r>=1.)discard;
  vec3 hue=mix(lightHue,darkHue,theme);
  float halo=exp(-4.*r*r)*(1.-smoothstep(.72,1.,r));
  float core=1.-smoothstep(.05,.38,r);
  float bright=smoothstep(.89,1.,seed);
  vec3 color=mix(hue,vec3(.97,1.,1.),core*(.18+.82*bright));
  gl_FragColor=vec4(color,(halo*.55+core*.43)*energy);
  #endif
}
