import * as T from 'three'

// Proportions traced from the supplied straight-on rear photograph.
export function finishRearShell(shell:T.Mesh,steel:T.MeshStandardMaterial){
  const canvas=document.createElement('canvas')
  canvas.width=1220;canvas.height=2080
  const c=canvas.getContext('2d')!
  c.scale(2,2)
  // G encodes roughness and B encodes metalness. Both finishes share the steel surface.
  c.fillStyle='rgb(0,12,255)';c.fillRect(0,0,610,1040)
  let seed=2005
  function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
  for(let i=0;i<280;i++){
    const x=random()*610,y=random()*1040,length=3+random()**3*90,angle=random()*Math.PI
    c.strokeStyle='rgb(0,38,253)';c.lineWidth=.14+random()*.3
    c.beginPath();c.moveTo(x,y);c.lineTo(x+length*Math.cos(angle),y+length*Math.sin(angle));c.stroke()
  }
  c.fillStyle=c.strokeStyle='rgb(0,174,98)'
  c.save();c.translate(253,358);c.scale(4.45,4.45)
  c.fill(new Path2D('M17.1 0.2C17.4 2.6 15.1 5.6 12.4 5.5C12.1 3.2 14.7 0.5 17.1 0.2Z M21.1 8.0C18.1 9.8 18.1 14.2 21.7 15.8C21.0 18.0 18.9 22.4 16.8 22.6C15.3 22.8 14.4 21.6 12.6 21.6C10.9 21.6 9.9 22.8 8.3 22.6C5.9 22.3 2.5 16.9 2.4 12.6C2.2 8.4 4.7 5.6 7.9 5.5C9.9 5.4 11.1 6.7 12.5 6.7C13.9 6.7 15.3 5.2 17.3 5.4C18.8 5.4 20.1 6.2 21.1 8Z'))
  c.restore()
  c.textAlign='center';c.font='500 79px Arial';c.fillText('iPod',305,599,153)
  c.lineWidth=3.2;c.beginPath();c.roundRect(251,809,108,49,7);c.stroke()
  c.font='bold 30px Arial';c.fillText('30GB',305,845)
  c.font='10px Arial'
  c.fillText('Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065',305,903,451)
  c.fillText('Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.',305,917,426)
  c.save();c.translate(190,930);c.lineWidth=4.5
  c.beginPath();c.moveTo(0,28);c.lineTo(0,1);c.lineTo(17,1);c.moveTo(0,12);c.lineTo(14,12);c.stroke()
  for(const radius of [14,8]){c.beginPath();c.arc(26,14,radius,.7,Math.PI*2-.7);c.stroke()}
  c.font='bold 36px Arial';c.fillText('CE',72,27)
  c.beginPath();c.roundRect(107,0,52,27,5);c.stroke();c.font='bold 16px Arial';c.fillText('VCCI',133,20)
  c.beginPath();c.arc(190,13,14,0,Math.PI*2);c.stroke()
  c.beginPath();c.moveTo(181,12);c.lineTo(189,20);c.lineTo(203,3);c.stroke();c.restore()
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.NoColorSpace;texture.anisotropy=8
  const positions=shell.geometry.getAttribute('position'),uv:number[]=[]
  for(let i=0;i<positions.count;i++)uv.push(.5-positions.getX(i)/6.1,.5+positions.getY(i)/10.4)
  shell.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  steel.roughness=1;steel.roughnessMap=texture;steel.metalnessMap=texture
}
