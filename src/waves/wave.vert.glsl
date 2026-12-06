uniform float time,aspect,pixelRatio,layer,variants;
uniform vec4 bend;
uniform float clock;
uniform vec3 impacts[4];
uniform mat4 rotation;
#ifdef NOTE_QUAD
  attribute float glyph;
  attribute vec2 corner;
  uniform float viewportHeight;
  varying vec2 noteUv;
  varying float entryFade;
#endif
varying float energy,seed,note,tilt;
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
  vec2 screenCenter=gl_Position.xy/w;
  float response=0.;
  for(int i=0;i<4;i++){
    float age=(clock-impacts[i].z)*.5;
    if(age>=0. && age<1.8){
      vec2 delta=(screenCenter-impacts[i].xy)*vec2(aspect,1.);
      float radius=length(delta);
      float front=(radius-age*.43)/.09;
      float envelope=exp(-front*front)*smoothstep(0.,.07,age)*(1.-smoothstep(.15,1.8,age));
      float crest=envelope*cos(front*2.4);
      gl_Position.xy+=w*.058*crest*delta/(.025+radius)/vec2(aspect,1.);
      response+=envelope;
    }
  }
  float pulse=pow(.5+.5*cos((x-2.8*travel)*4.5+v*.8),7.);
  energy=.26+.32*seed+.42*pulse+.35*min(response,1.);
  float beacon=smoothstep(.974,1.,seed);
  gl_PointSize=pixelRatio*(2.8+seed*2.8+beacon*(6.+5.*pulse))/w;
  #ifdef NOTE_QUAD
    vec2 offset=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*corner;
    gl_Position.xy+=offset*(32.+6.*seed)*w/viewportHeight/vec2(aspect,1.);
    noteUv=vec2(corner.x,-corner.y)*.5+.5;
  #endif

}
