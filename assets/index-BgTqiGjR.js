(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function th(){try{for(let i=0;i<localStorage.length;i++)if(localStorage.key(i)?.startsWith("ipod."))return!0}catch{}return!1}function on(i){try{return localStorage.getItem("ipod."+i)}catch{return null}}function Xt(i,e){try{localStorage.setItem("ipod."+i,e)}catch{}}const Va="182",Qi={ROTATE:0,DOLLY:1,PAN:2},$i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nh=0,pl=1,ih=2,Ds=1,sh=2,Es=3,ii=0,qt=1,yn=2,Gn=0,es=1,ml=2,gl=3,_l=4,rh=5,vi=100,oh=101,ah=102,lh=103,ch=104,uh=200,hh=201,dh=202,fh=203,Ho=204,Vo=205,ph=206,mh=207,gh=208,_h=209,vh=210,xh=211,Sh=212,Mh=213,yh=214,Go=0,Wo=1,Xo=2,ns=3,qo=4,Yo=5,Zo=6,jo=7,Ga=0,Ah=1,bh=2,Nn=0,Jc=1,$c=2,Qc=3,Wa=4,eu=5,tu=6,nu=7,iu=300,wi=301,is=302,Ko=303,Jo=304,Hr=306,$o=1e3,Vn=1001,Qo=1002,Ut=1003,wh=1004,Js=1005,It=1006,jr=1007,Mi=1008,rn=1009,su=1010,ru=1011,Os=1012,Xa=1013,In=1014,bn=1015,Un=1016,qa=1017,Ya=1018,ks=1020,ou=35902,au=35899,lu=1021,cu=1022,wn=1023,qn=1026,yi=1027,Za=1028,ja=1029,ss=1030,Ka=1031,Ja=1033,Er=33776,Cr=33777,Rr=33778,Pr=33779,ea=35840,ta=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37488,la=37489,ca=37490,ua=37491,ha=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,_a=37814,va=37815,xa=37816,Sa=37817,Ma=37818,ya=37819,Aa=37820,ba=37821,wa=36492,Ta=36494,Ea=36495,Ca=36283,Ra=36284,Pa=36285,La=36286,Th=3200,$a=0,Eh=1,Ln="",zt="srgb",Ti="srgb-linear",Ir="linear",ft="srgb",Ni=7680,vl=519,Ch=512,Rh=513,Ph=514,Qa=515,Lh=516,Dh=517,el=518,Nh=519,xl=35044,Sl="300 es",Dn=2e3,Ur=2001;function uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){const i=Bs("canvas");return i.style.display="block",i}const Ml={};function yl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ke(...i){const e="THREE."+i.shift();console.warn(e,...i)}function at(...i){const e="THREE."+i.shift();console.error(e,...i)}function zs(...i){const e=i.join(" ");e in Ml||(Ml[e]=!0,Ke(...i))}function Uh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Al=1234567;const Ns=Math.PI/180,Hs=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function tl(i,e){return(i%e+e)%e}function Fh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Oh(i,e,t){return i!==e?(t-i)/(e-i):0}function Is(i,e,t){return(1-t)*i+t*e}function kh(i,e,t,n){return Is(i,e,1-Math.exp(-t*n))}function Bh(i,e=1){return e-Math.abs(tl(i,e*2)-e)}function zh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gh(i,e){return i+Math.random()*(e-i)}function Wh(i){return i*(.5-Math.random())}function Xh(i){i!==void 0&&(Al=i);let e=Al+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qh(i){return i*Ns}function Yh(i){return i*Hs}function Zh(i){return(i&i-1)===0&&i!==0}function jh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jh(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _t={DEG2RAD:Ns,RAD2DEG:Hs,generateUUID:Ri,clamp:et,euclideanModulo:tl,mapLinear:Fh,inverseLerp:Oh,lerp:Is,damp:kh,pingpong:Bh,smoothstep:zh,smootherstep:Hh,randInt:Vh,randFloat:Gh,randFloatSpread:Wh,seededRandom:Xh,degToRad:qh,radToDeg:Yh,isPowerOfTwo:Zh,ceilPowerOfTwo:jh,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:Jh,normalize:Gt,denormalize:Ji};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let m=l*d+c*f+u*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){const S=Math.acos(m),x=Math.sin(S);p=Math.sin(p*S)/x,a=Math.sin(a*S)/x,l=l*p+d*a,c=c*p+f*a,u=u*p+g*a,h=h*p+_*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+g*a,h=h*p+_*a;const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kr.copy(this).projectOnVector(e),this.sub(Kr)}reflect(e){return this.sub(Kr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kr=new H,bl=new Yn;class tt{constructor(e,t,n,s,r,o,a,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],x=s[4],v=s[7],A=s[2],M=s[5],T=s[8];return r[0]=o*_+a*S+l*A,r[3]=o*m+a*x+l*M,r[6]=o*p+a*v+l*T,r[1]=c*_+u*S+h*A,r[4]=c*m+u*x+h*M,r[7]=c*p+u*v+h*T,r[2]=d*_+f*S+g*A,r[5]=d*m+f*x+g*M,r[8]=d*p+f*v+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jr.makeScale(e,t)),this}rotate(e){return this.premultiply(Jr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Jr=new tt,wl=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $h(){const i={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ti]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:wl,fromXYZ:Tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:wl,fromXYZ:Tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}const ct=$h();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class Qh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=Bs("canvas")),Ii.width=e.width,Ii.height=e.height;const s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ed=0;class nl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($r(s[o].image)):r.push($r(s[o]))}else r=$r(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function $r(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let td=0;const Qr=new H;class Ft extends Ci{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=Vn,s=Vn,r=It,o=Mi,a=wn,l=rn,c=Ft.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ri(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qr).x}get height(){return this.source.getSize(Qr).y}get depth(){return this.source.getSize(Qr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $o:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $o:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=iu;Ft.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(f+1)/2,A=(p+1)/2,M=(u+d)/4,T=(h+_)/4,E=(g+m)/4;return x>v&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=T/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nd extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Ft(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends nd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hu extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class id extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),Qs.subVectors(this.max,ds),Ui.subVectors(e.a,ds),Fi.subVectors(e.b,ds),Oi.subVectors(e.c,ds),jn.subVectors(Fi,Ui),Kn.subVectors(Oi,Fi),ui.subVectors(Ui,Oi);let t=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-ui.z,ui.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,ui.z,0,-ui.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-ui.y,ui.x,0];return!eo(t,Ui,Fi,Oi,Qs)||(t=[1,0,0,0,1,0,0,0,1],!eo(t,Ui,Fi,Oi,Qs))?!1:(er.crossVectors(jn,Kn),t=[er.x,er.y,er.z],eo(t,Ui,Fi,Oi,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new H,new H,new H,new H,new H,new H,new H,new H],_n=new H,$s=new ri,Ui=new H,Fi=new H,Oi=new H,jn=new H,Kn=new H,ui=new H,ds=new H,Qs=new H,er=new H,hi=new H;function eo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hi.fromArray(i,r);const a=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const sd=new ri,fs=new H,to=new H;class as{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(to)),this.expandByPoint(fs.copy(e.center).sub(to))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const kn=new H,no=new H,tr=new H,Jn=new H,io=new H,nr=new H,so=new H;class Ys{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){no.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(no);const r=e.distanceTo(t)*.5,o=-this.direction.dot(tr),a=Jn.dot(this.direction),l=-Jn.dot(tr),c=Jn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(no).addScaledVector(tr,d),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){io.subVectors(t,e),nr.subVectors(n,e),so.crossVectors(io,nr);let o=this.direction.dot(so),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);const l=a*this.direction.dot(nr.crossVectors(Jn,nr));if(l<0)return null;const c=a*this.direction.dot(io.cross(Jn));if(c<0||l+c>o)return null;const u=-a*Jn.dot(so);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,_,m){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),o=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rd,e,od)}lookAt(e,t,n){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),$n.crossVectors(n,nn),$n.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),$n.crossVectors(n,nn)),$n.normalize(),ir.crossVectors(nn,$n),s[0]=$n.x,s[4]=ir.x,s[8]=nn.x,s[1]=$n.y,s[5]=ir.y,s[9]=nn.y,s[2]=$n.z,s[6]=ir.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],x=n[7],v=n[11],A=n[15],M=s[0],T=s[4],E=s[8],b=s[12],y=s[1],R=s[5],I=s[9],U=s[13],D=s[2],N=s[6],F=s[10],V=s[14],q=s[3],Y=s[7],G=s[11],k=s[15];return r[0]=o*M+a*y+l*D+c*q,r[4]=o*T+a*R+l*N+c*Y,r[8]=o*E+a*I+l*F+c*G,r[12]=o*b+a*U+l*V+c*k,r[1]=u*M+h*y+d*D+f*q,r[5]=u*T+h*R+d*N+f*Y,r[9]=u*E+h*I+d*F+f*G,r[13]=u*b+h*U+d*V+f*k,r[2]=g*M+_*y+m*D+p*q,r[6]=g*T+_*R+m*N+p*Y,r[10]=g*E+_*I+m*F+p*G,r[14]=g*b+_*U+m*V+p*k,r[3]=S*M+x*y+v*D+A*q,r[7]=S*T+x*R+v*N+A*Y,r[11]=S*E+x*I+v*F+A*G,r[15]=S*b+x*U+v*V+A*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],S=l*f-c*d,x=a*f-c*h,v=a*d-l*h,A=o*f-c*u,M=o*d-l*u,T=o*h-a*u;return t*(_*S-m*x+p*v)-n*(g*S-m*A+p*M)+s*(g*x-_*A+p*T)-r*(g*v-_*M+m*T)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=h*m*c-_*d*c+_*l*f-a*m*f-h*l*p+a*d*p,x=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,v=u*_*c-g*h*c+g*a*f-o*_*f-u*a*p+o*h*p,A=g*h*l-u*_*l-g*a*d+o*_*d+u*a*m-o*h*m,M=t*S+n*x+s*v+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=S*T,e[1]=(_*d*r-h*m*r-_*s*f+n*m*f+h*s*p-n*d*p)*T,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*T,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*T,e[4]=x*T,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*T,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*T,e[8]=v*T,e[9]=(g*h*r-u*_*r-g*n*f+t*_*f+u*n*p-t*h*p)*T,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*T,e[12]=A*T,e[13]=(u*_*s-g*h*s+g*n*d-t*_*d-u*n*m+t*h*m)*T,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*T,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,S=l*c,x=l*u,v=l*h,A=n.x,M=n.y,T=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+v)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(d+p))*M,s[6]=(m+S)*M,s[7]=0,s[8]=(g+x)*T,s[9]=(m-S)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),a=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),vn.copy(this);const c=1/r,u=1/o,h=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=u,vn.elements[5]*=u,vn.elements[6]*=u,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,t.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Dn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Dn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ur)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Dn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Dn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ur)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ki=new H,vn=new st,rd=new H(0,0,0),od=new H(1,1,1),$n=new H,ir=new H,nn=new H,El=new st,Cl=new Yn;class an{constructor(e=0,t=0,n=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return El.makeRotationFromQuaternion(e),this.setFromRotationMatrix(El,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class il{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ad=0;const Rl=new H,Bi=new Yn,Bn=new st,sr=new H,ps=new H,ld=new H,cd=new Yn,Pl=new H(1,0,0),Ll=new H(0,1,0),Dl=new H(0,0,1),Nl={type:"added"},ud={type:"removed"},zi={type:"childadded",child:null},ro={type:"childremoved",child:null};class Pt extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new H,t=new an,n=new Yn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new tt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Pl,e)}rotateY(e){return this.rotateOnAxis(Ll,e)}rotateZ(e){return this.rotateOnAxis(Dl,e)}translateOnAxis(e,t){return Rl.copy(e).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pl,e)}translateY(e){return this.translateOnAxis(Ll,e)}translateZ(e){return this.translateOnAxis(Dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sr.copy(e):sr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(ps,sr,this.up):Bn.lookAt(sr,ps,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nl),zi.child=e,this.dispatchEvent(zi),zi.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ud),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nl),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Pt.DEFAULT_UP=new H(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new H,zn=new H,oo=new H,Hn=new H,Hi=new H,Vi=new H,Il=new H,ao=new H,lo=new H,co=new H,uo=new Mt,ho=new Mt,fo=new Mt;class An{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),zn.subVectors(n,t),oo.subVectors(e,t);const o=xn.dot(xn),a=xn.dot(zn),l=xn.dot(oo),c=zn.dot(zn),u=zn.dot(oo),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return uo.setScalar(0),ho.setScalar(0),fo.setScalar(0),uo.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,n),fo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uo,r.x),o.addScaledVector(ho,r.y),o.addScaledVector(fo,r.z),o}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),zn.subVectors(e,t),xn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),xn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return An.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return An.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return An.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return An.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return An.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Hi.subVectors(s,n),Vi.subVectors(r,n),ao.subVectors(e,n);const l=Hi.dot(ao),c=Vi.dot(ao);if(l<=0&&c<=0)return t.copy(n);lo.subVectors(e,s);const u=Hi.dot(lo),h=Vi.dot(lo);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Hi,o);co.subVectors(e,r);const f=Hi.dot(co),g=Vi.dot(co);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Vi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Il.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Il,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Hi,o).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=tl(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=po(o,r,e+1/3),this.g=po(o,r,e),this.b=po(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ct.workingToColorSpace(Bt.copy(this),e),Math.round(et(Bt.r*255,0,255))*65536+Math.round(et(Bt.g*255,0,255))*256+Math.round(et(Bt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=zt){ct.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,s=Bt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(rr);const n=Is(Qn.h,rr.h,t),s=Is(Qn.s,rr.s,t),r=Is(Qn.l,rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ze;Ze.NAMES=du;let hd=0;class Pi extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=es,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Vo,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class si extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new H,or=new he;let dd=0;class pn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}}class fu extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class pu extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let fd=0;const un=new st,mo=new Pt,Gi=new H,sn=new ri,ms=new ri,Nt=new H;class Ct extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uu(e)?pu:fu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(sn.min,ms.min),sn.expandByPoint(Nt),Nt.addVectors(sn.max,ms.max),sn.expandByPoint(Nt)):(sn.expandByPoint(ms.min),sn.expandByPoint(ms.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nt.fromBufferAttribute(a,c),l&&(Gi.fromBufferAttribute(e,c),Nt.add(Gi)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new H,l[E]=new H;const c=new H,u=new H,h=new H,d=new he,f=new he,g=new he,_=new H,m=new H;function p(E,b,y){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[E].add(_),a[b].add(_),a[y].add(_),l[E].add(m),l[b].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,b=S.length;E<b;++E){const y=S[E],R=y.start,I=y.count;for(let U=R,D=R+I;U<D;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new H,v=new H,A=new H,M=new H;function T(E){A.fromBufferAttribute(s,E),M.copy(A);const b=a[E];x.copy(b),x.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(M,b);const R=v.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,R)}for(let E=0,b=S.length;E<b;++E){const y=S[E],R=y.start,I=y.count;for(let U=R,D=R+I;U<D;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new pn(d,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ul=new st,di=new Ys,ar=new as,Fl=new H,lr=new H,cr=new H,ur=new H,go=new H,hr=new H,Ol=new H,dr=new H;class $e extends Pt{constructor(e=new Ct,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(go.fromBufferAttribute(h,e),o?hr.addScaledVector(go,u):hr.addScaledVector(go.sub(t),u))}t.add(hr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(ar.containsPoint(di.origin)===!1&&(di.intersectSphere(ar,Fl)===null||di.origin.distanceToSquared(Fl)>(e.far-e.near)**2))&&(Ul.copy(r).invert(),di.copy(e.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,A=x;v<A;v+=3){const M=a.getX(v),T=a.getX(v+1),E=a.getX(v+2);s=fr(this,p,e,n,c,u,h,M,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=fr(this,o,e,n,c,u,h,S,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,A=x;v<A;v+=3){const M=v,T=v+1,E=v+2;s=fr(this,p,e,n,c,u,h,M,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,x=m+1,v=m+2;s=fr(this,o,e,n,c,u,h,S,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function pd(i,e,t,n,s,r,o,a){let l;if(e.side===qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ii,a),l===null)return null;dr.copy(a),dr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(dr);return c<t.near||c>t.far?null:{distance:c,point:dr.clone(),object:i}}function fr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,ur);const u=pd(i,e,t,n,lr,cr,ur,Ol);if(u){const h=new H;An.getBarycoord(Ol,lr,cr,ur,h),s&&(u.uv=An.getInterpolatedAttribute(s,a,l,c,h,new he)),r&&(u.uv1=An.getInterpolatedAttribute(r,a,l,c,h,new he)),o&&(u.normal=An.getInterpolatedAttribute(o,a,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new H,materialIndex:0};An.getNormal(lr,cr,ur,d.normal),u.face=d,u.barycoord=h}return u}class oi extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function g(_,m,p,S,x,v,A,M,T,E,b){const y=v/T,R=A/E,I=v/2,U=A/2,D=M/2,N=T+1,F=E+1;let V=0,q=0;const Y=new H;for(let G=0;G<F;G++){const k=G*R-U;for(let B=0;B<N;B++){const W=B*y-I;Y[_]=W*S,Y[m]=k*x,Y[p]=D,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=M>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(B/T),h.push(1-G/E),V+=1}}for(let G=0;G<E;G++)for(let k=0;k<T;k++){const B=d+k+N*G,W=d+k+N*(G+1),oe=d+(k+1)+N*(G+1),ie=d+(k+1)+N*G;l.push(B,W,ie),l.push(W,oe,ie),q+=6}a.addGroup(f,q,b),f+=q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function rs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=rs(i[t]);for(const s in n)e[s]=n[s]}return e}function md(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const gu={clone:rs,merge:Wt};var gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yt extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new H,kl=new he,Bl=new he;class $t extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Bl),t.subVectors(Bl,kl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Xi=1;class vd extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $t(Wi,Xi,e,t);s.layers=this.layers,this.add(s);const r=new $t(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const o=new $t(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const a=new $t(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const l=new $t(Wi,Xi,e,t);l.layers=this.layers,this.add(l);const c=new $t(Wi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class vu extends Ft{constructor(e=[],t=wi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xu extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new oi(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Gn});r.uniforms.tEquirect.value=t;const o=new $e(s,r),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=It),new vd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class ti extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xd={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Su extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sl extends Ft{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ut,u=Ut,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zl extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qi=new st,Hl=new st,pr=[],Vl=new ri,Sd=new st,gs=new $e,_s=new as;class Mu extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Vl.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(Vl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),_s.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),e.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),Hl.multiplyMatrices(n,qi),gs.matrixWorld=Hl,gs.raycast(e,pr);for(let o=0,a=pr.length;o<a;o++){const l=pr[o];l.instanceId=r,l.object=this,t.push(l)}pr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sl(new Float32Array(s*this.count),s,this.count,Za,bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vo=new H,Md=new H,yd=new tt;class Rn{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=vo.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yd.getNormalMatrix(e),s=this.coplanarPoint(vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new as,Ad=new he(.5,.5),mr=new H;class rl{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],x=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,p-g,A-S).normalize(),s[1].setComponents(c+o,f+u,p+g,A+S).normalize(),s[2].setComponents(c+a,f+h,p+_,A+x).normalize(),s[3].setComponents(c-a,f-h,p-_,A-x).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,A-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-v).normalize(),t===Dn)s[5].setComponents(c+l,f+d,p+m,A+v).normalize();else if(t===Ur)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=Ad.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(mr.x=s.normal.x>0?e.max.x:e.min.x,mr.y=s.normal.y>0?e.max.y:e.min.y,mr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bd extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gl=new st,Da=new Ys,gr=new as,_r=new H;class wd extends Pt{constructor(e=new Ct,t=new bd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;Gl.copy(s).invert(),Da.copy(e.ray).applyMatrix4(Gl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);_r.fromBufferAttribute(h,m),Wl(_r,m,l,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)_r.fromBufferAttribute(h,g),Wl(_r,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wl(i,e,t,n,s,r,o){const a=Da.distanceSqToPoint(i);if(a<t){const l=new H;Da.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ls extends Ft{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vs extends Ft{constructor(e,t,n=In,s,r,o,a=Ut,l=Ut,c,u=qn,h=1){if(u!==qn&&u!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Td extends Vs{constructor(e,t=In,n=wi,s,r,o=Ut,a=Ut,l,c=qn){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class yu extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ol extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;S(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function S(){const v=new H,A=new H;let M=0;const T=(t-e)/n;for(let E=0;E<=r;E++){const b=[],y=E/r,R=y*(t-e)+e;for(let I=0;I<=s;I++){const U=I/s,D=U*l+a,N=Math.sin(D),F=Math.cos(D);A.x=R*N,A.y=-y*n+m,A.z=R*F,h.push(A.x,A.y,A.z),v.set(N,T,F).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-y),b.push(g++)}_.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){const y=_[b][E],R=_[b+1][E],I=_[b+1][E+1],U=_[b][E+1];(e>0||b!==0)&&(u.push(y,R,U),M+=3),(t>0||b!==r-1)&&(u.push(R,I,U),M+=3)}c.addGroup(p,M,0),p+=M}function x(v){const A=g,M=new he,T=new H;let E=0;const b=v===!0?e:t,y=v===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const R=g;for(let I=0;I<=s;I++){const D=I/s*l+a,N=Math.cos(D),F=Math.sin(D);T.x=b*F,T.y=m*y,T.z=b*N,h.push(T.x,T.y,T.z),d.push(0,y,0),M.x=N*.5+.5,M.y=F*.5*y+.5,f.push(M.x,M.y),g++}for(let I=0;I<s;I++){const U=A+I,D=R+I;v===!0?u.push(D,D+1,U):u.push(D+1,D,U),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,s=[],r=[],o=[],a=new H,l=new st;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class al extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ed extends al{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ll(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const vr=new H,xo=new ll,So=new ll,Mo=new ll;class Au extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(vr.subVectors(s[0],s[1]).add(s[0]),c=vr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),xo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),So.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),Mo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),So.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Mo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(xo.calc(l),So.calc(l),Mo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xl(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Cd(i,e){const t=1-i;return t*t*e}function Rd(i,e){return 2*(1-i)*i*e}function Pd(i,e){return i*i*e}function Us(i,e,t,n){return Cd(i,e)+Rd(i,t)+Pd(i,n)}function Ld(i,e){const t=1-i;return t*t*t*e}function Dd(i,e){const t=1-i;return 3*t*t*i*e}function Nd(i,e){return 3*(1-i)*i*i*e}function Id(i,e){return i*i*i*e}function Fs(i,e,t,n,s){return Ld(i,e)+Dd(i,t)+Nd(i,n)+Id(i,s)}class bu extends Fn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ud extends Fn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y),Fs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wu extends Fn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fd extends Fn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tu extends Fn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Od extends Fn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y),Us(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eu extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Xl(a,l.x,c.x,u.x,h.x),Xl(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:Au,CubicBezierCurve:bu,CubicBezierCurve3:Ud,EllipseCurve:al,LineCurve:wu,LineCurve3:Fd,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:Od,SplineCurve:Eu});class kd extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Na[s.type]().fromJSON(s))}return this}}class Ia extends kd{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new wu(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Tu(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new bu(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Eu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new al(e,t,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gs extends Ia{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ia().fromJSON(s))}return this}}function Bd(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Cu(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ws(r,o,t,a,l,c,0),o}function Cu(i,e,t,n,s){let r;if(s===tf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ql(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ql(o/n|0,i[o],i[o+1],r);return r&&os(r,r.next)&&(qs(r),r=r.next),r}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(os(t,t.next)||At(t.prev,t,t.next)===0)){if(qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ws(i,e,t,n,s,r,o){if(!i)return;!o&&r&&jd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Hd(i,n,s,r):zd(i)){e.push(l.i,i.i,c.i),qs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vd(Ei(i),e),Ws(i,e,t,n,s,r,2)):o===2&&Gd(i,e,t,n,s,r):Ws(Ei(i),e,t,n,s,r,1);break}}}function zd(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Cs(s,a,r,l,o,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hd(i,e,t,n){const s=i.prev,r=i,o=i.next;if(At(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(u,h,d),_=Math.max(a,l,c),m=Math.max(u,h,d),p=Ua(f,g,e,t,n),S=Ua(_,m,e,t,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Cs(a,u,l,h,c,d,x.x,x.y)&&At(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Cs(a,u,l,h,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Cs(a,u,l,h,c,d,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Cs(a,u,l,h,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Vd(i,e){let t=i;do{const n=t.prev,s=t.next.next;!os(n,s)&&Pu(n,t,t.next,s)&&Xs(n,s)&&Xs(s,n)&&(e.push(n.i,t.i,s.i),qs(t),qs(t.next),t=i=s),t=t.next}while(t!==i);return Ei(t)}function Gd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let l=Lu(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Ws(o,e,t,n,s,r,0),Ws(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wd(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Cu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jd(c))}s.sort(Xd);for(let r=0;r<s.length;r++)t=qd(s[r],t);return t}function Xd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qd(i,e){const t=Yd(i,e);if(!t)return e;const n=Lu(t,i);return Ei(n,n.next),Ei(t,t.next)}function Yd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(os(i,t))return t;do{if(os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ru(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Xs(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Zd(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Zd(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function jd(i,e,t,n){let s=i;do s.z===0&&(s.z=Ua(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kd(s)}function Kd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ua(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ru(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Cs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ru(i,e,t,n,s,r,o,a)}function $d(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qd(i,e)&&(Xs(i,e)&&Xs(e,i)&&ef(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||os(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function os(i,e){return i.x===e.x&&i.y===e.y}function Pu(i,e,t,n){const s=Sr(At(i,e,t)),r=Sr(At(i,e,n)),o=Sr(At(t,n,i)),a=Sr(At(t,n,e));return!!(s!==r&&o!==a||s===0&&xr(i,t,e)||r===0&&xr(i,n,e)||o===0&&xr(t,i,n)||a===0&&xr(t,e,n))}function xr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sr(i){return i>0?1:i<0?-1:0}function Qd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function ef(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lu(i,e){const t=Fa(i.i,i.x,i.y),n=Fa(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ql(i,e,t,n){const s=Fa(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fa(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class nf{static triangulate(e,t,n=2){return Bd(e,t,n)}}class fn{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return fn.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Yl(e),Zl(n,e);let o=e.length;t.forEach(Yl);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Zl(n,t[l]);const a=nf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Yl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Fr extends Ct{constructor(e=new Gs([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:sf;let x,v=!1,A,M,T,E;if(p){x=p.getSpacedPoints(u),v=!0,d=!1;const te=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(u,te),M=new H,T=new H,E=new H}d||(m=0,f=0,g=0,_=0);const b=a.extractPoints(c);let y=b.shape;const R=b.holes;if(!fn.isClockWise(y)){y=y.reverse();for(let te=0,le=R.length;te<le;te++){const j=R[te];fn.isClockWise(j)&&(R[te]=j.reverse())}}function U(te){const j=10000000000000001e-36;let pe=te[0];for(let L=1;L<=te.length;L++){const Ee=L%te.length,Me=te[Ee],Be=Me.x-pe.x,Se=Me.y-pe.y,P=Be*Be+Se*Se,w=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(pe.x),Math.abs(pe.y)),O=j*w*w;if(P<=O){te.splice(Ee,1),L--;continue}pe=Me}}U(y),R.forEach(U);const D=R.length,N=y;for(let te=0;te<D;te++){const le=R[te];y=y.concat(le)}function F(te,le,j){return le||at("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(le,j)}const V=y.length;function q(te,le,j){let pe,L,Ee;const Me=te.x-le.x,Be=te.y-le.y,Se=j.x-te.x,P=j.y-te.y,w=Me*Me+Be*Be,O=Me*P-Be*Se;if(Math.abs(O)>Number.EPSILON){const ne=Math.sqrt(w),de=Math.sqrt(Se*Se+P*P),se=le.x-Be/ne,Ue=le.y+Me/ne,ge=j.x-P/de,ue=j.y+Se/de,Ge=((ge-se)*P-(ue-Ue)*Se)/(Me*P-Be*Se);pe=se+Me*Ge-te.x,L=Ue+Be*Ge-te.y;const _e=pe*pe+L*L;if(_e<=2)return new he(pe,L);Ee=Math.sqrt(_e/2)}else{let ne=!1;Me>Number.EPSILON?Se>Number.EPSILON&&(ne=!0):Me<-Number.EPSILON?Se<-Number.EPSILON&&(ne=!0):Math.sign(Be)===Math.sign(P)&&(ne=!0),ne?(pe=-Be,L=Me,Ee=Math.sqrt(w)):(pe=Me,L=Be,Ee=Math.sqrt(w/2))}return new he(pe/Ee,L/Ee)}const Y=[];for(let te=0,le=N.length,j=le-1,pe=te+1;te<le;te++,j++,pe++)j===le&&(j=0),pe===le&&(pe=0),Y[te]=q(N[te],N[j],N[pe]);const G=[];let k,B=Y.concat();for(let te=0,le=D;te<le;te++){const j=R[te];k=[];for(let pe=0,L=j.length,Ee=L-1,Me=pe+1;pe<L;pe++,Ee++,Me++)Ee===L&&(Ee=0),Me===L&&(Me=0),k[pe]=q(j[pe],j[Ee],j[Me]);G.push(k),B=B.concat(k)}let W;if(m===0)W=fn.triangulateShape(N,R);else{const te=[],le=[];for(let j=0;j<m;j++){const pe=j/m,L=f*Math.cos(pe*Math.PI/2),Ee=g*Math.sin(pe*Math.PI/2)+_;for(let Me=0,Be=N.length;Me<Be;Me++){const Se=F(N[Me],Y[Me],Ee);ae(Se.x,Se.y,-L),pe===0&&te.push(Se)}for(let Me=0,Be=D;Me<Be;Me++){const Se=R[Me];k=G[Me];const P=[];for(let w=0,O=Se.length;w<O;w++){const ne=F(Se[w],k[w],Ee);ae(ne.x,ne.y,-L),pe===0&&P.push(ne)}pe===0&&le.push(P)}}W=fn.triangulateShape(te,le)}const oe=W.length,ie=g+_;for(let te=0;te<V;te++){const le=d?F(y[te],B[te],ie):y[te];v?(T.copy(A.normals[0]).multiplyScalar(le.x),M.copy(A.binormals[0]).multiplyScalar(le.y),E.copy(x[0]).add(T).add(M),ae(E.x,E.y,E.z)):ae(le.x,le.y,0)}for(let te=1;te<=u;te++)for(let le=0;le<V;le++){const j=d?F(y[le],B[le],ie):y[le];v?(T.copy(A.normals[te]).multiplyScalar(j.x),M.copy(A.binormals[te]).multiplyScalar(j.y),E.copy(x[te]).add(T).add(M),ae(E.x,E.y,E.z)):ae(j.x,j.y,h/u*te)}for(let te=m-1;te>=0;te--){const le=te/m,j=f*Math.cos(le*Math.PI/2),pe=g*Math.sin(le*Math.PI/2)+_;for(let L=0,Ee=N.length;L<Ee;L++){const Me=F(N[L],Y[L],pe);ae(Me.x,Me.y,h+j)}for(let L=0,Ee=R.length;L<Ee;L++){const Me=R[L];k=G[L];for(let Be=0,Se=Me.length;Be<Se;Be++){const P=F(Me[Be],k[Be],pe);v?ae(P.x,P.y+x[u-1].y,x[u-1].x+j):ae(P.x,P.y,h+j)}}}z(),K();function z(){const te=s.length/3;if(d){let le=0,j=V*le;for(let pe=0;pe<oe;pe++){const L=W[pe];re(L[2]+j,L[1]+j,L[0]+j)}le=u+m*2,j=V*le;for(let pe=0;pe<oe;pe++){const L=W[pe];re(L[0]+j,L[1]+j,L[2]+j)}}else{for(let le=0;le<oe;le++){const j=W[le];re(j[2],j[1],j[0])}for(let le=0;le<oe;le++){const j=W[le];re(j[0]+V*u,j[1]+V*u,j[2]+V*u)}}n.addGroup(te,s.length/3-te,0)}function K(){const te=s.length/3;let le=0;ce(N,le),le+=N.length;for(let j=0,pe=R.length;j<pe;j++){const L=R[j];ce(L,le),le+=L.length}n.addGroup(te,s.length/3-te,1)}function ce(te,le){let j=te.length;for(;--j>=0;){const pe=j;let L=j-1;L<0&&(L=te.length-1);for(let Ee=0,Me=u+m*2;Ee<Me;Ee++){const Be=V*Ee,Se=V*(Ee+1),P=le+pe+Be,w=le+L+Be,O=le+L+Se,ne=le+pe+Se;Te(P,w,O,ne)}}}function ae(te,le,j){l.push(te),l.push(le),l.push(j)}function re(te,le,j){We(te),We(le),We(j);const pe=s.length/3,L=S.generateTopUV(n,s,pe-3,pe-2,pe-1);Ve(L[0]),Ve(L[1]),Ve(L[2])}function Te(te,le,j,pe){We(te),We(le),We(pe),We(le),We(j),We(pe);const L=s.length/3,Ee=S.generateSideWallUV(n,s,L-6,L-3,L-2,L-1);Ve(Ee[0]),Ve(Ee[1]),Ve(Ee[3]),Ve(Ee[1]),Ve(Ee[2]),Ve(Ee[3])}function We(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function Ve(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Na[s.type]().fromJSON(s)),new Fr(n,e.options)}}const sf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-h),new he(d,1-g),new he(_,1-p)]:[new he(a,1-l),new he(u,1-h),new he(f,1-g),new he(m,1-p)]}};function rf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Or extends Ct{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new H,d=new he,f=new H,g=new H,_=new H;let m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let S=0;S<=t;S++){const x=n+S*u*s,v=Math.sin(x),A=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*v,h.y=e[M].y,h.z=e[M].x*A,o.push(h.x,h.y,h.z),d.x=S/t,d.y=M/(e.length-1),a.push(d.x,d.y);const T=l[3*M+0]*v,E=l[3*M+1],b=l[3*M+0]*A;c.push(T,E,b)}}for(let S=0;S<t;S++)for(let x=0;x<e.length-1;x++){const v=x+S*e.length,A=v,M=v+e.length,T=v+e.length+1,E=v+1;r.push(A,M,E),r.push(T,E,M)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.points,e.segments,e.phiStart,e.phiLength)}}class Zt extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const S=p*d-o;for(let x=0;x<c;x++){const v=x*h-r;g.push(v,-S,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const x=S+c*p,v=S+c*(p+1),A=S+1+c*(p+1),M=S+1+c*p;f.push(x,v,M),f.push(v,A,M)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class cl extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,f=new H,g=new he;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const S=p+m,x=S,v=S+n+1,A=S+n+2,M=S+1;a.push(x,v,M),a.push(v,A,M)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ul extends Ct{constructor(e=new Gs([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function c(u){const h=s.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;fn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const S=g[m];fn.isClockWise(S)===!0&&(g[m]=S.reverse())}const _=fn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){const S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=_.length;m<p;m++){const S=_[m],x=S[0]+h,v=S[1]+h,A=S[2]+h;n.push(x,v,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return of(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new ul(n,e.curveSegments)}}function of(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class af extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dn extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oa extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class lf extends Pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cf extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uf extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class hf{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const df=new hf;class hl{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}hl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yi=new WeakMap;class ff extends hl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=yo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Yi.get(o);h===void 0&&(h=[],Yi.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=Bs("img");function l(){u(),t&&t(this);const h=Yi.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Yi.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),yo.remove(`image:${e}`);const d=Yi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}Yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class pf extends hl{constructor(e){super(e)}load(e,t,n,s){const r=new Ft,o=new ff(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Vr extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mf extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ao=new st,jl=new H,Kl=new H;class Du{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(jl),Kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kl),t.updateMatrixWorld(),Ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class gf extends Du{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}}class _f extends Vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class dl extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vf extends Du{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xf extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new vf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Sf extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Jl=new st;class Nu{constructor(e,t,n=0,s=1/0){this.ray=new Ys(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(e,t=!0,n=[]){return ka(e,this,n,t),n.sort($l),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ka(e[s],this,n,t);return n.sort($l),n}}function $l(i,e){return i.distance-e.distance}function ka(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ka(r[o],e,t,!0)}}class kr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Mf extends Ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ke("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ql(i,e,t,n){const s=yf(n);switch(t){case lu:return i*e;case Za:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case Ka:return i*e*2/s.components*s.byteLength;case cu:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case Er:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:case ia:return Math.max(i,16)*Math.max(e,8)/4;case ea:case na:return Math.max(i,8)*Math.max(e,8)/2;case sa:case ra:case aa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case ca:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wa:case Ta:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pa:case La:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yf(i){switch(i){case rn:case su:return{byteLength:1,components:1};case Os:case ru:case Un:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case In:case Xa:case bn:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);function Iu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Af(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Of=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,kf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ap=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Np=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,t0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:bf,alphahash_pars_fragment:wf,alphamap_fragment:Tf,alphamap_pars_fragment:Ef,alphatest_fragment:Cf,alphatest_pars_fragment:Rf,aomap_fragment:Pf,aomap_pars_fragment:Lf,batching_pars_vertex:Df,batching_vertex:Nf,begin_vertex:If,beginnormal_vertex:Uf,bsdfs:Ff,iridescence_fragment:Of,bumpmap_pars_fragment:kf,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Gf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:qf,common:Yf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:Jf,emissivemap_fragment:$f,emissivemap_pars_fragment:Qf,colorspace_fragment:ep,colorspace_pars_fragment:tp,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:op,fog_vertex:ap,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:up,gradientmap_pars_fragment:hp,lightmap_pars_fragment:dp,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:_p,lights_toon_pars_fragment:vp,lights_phong_fragment:xp,lights_phong_pars_fragment:Sp,lights_physical_fragment:Mp,lights_physical_pars_fragment:yp,lights_fragment_begin:Ap,lights_fragment_maps:bp,lights_fragment_end:wp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Rp,map_fragment:Pp,map_pars_fragment:Lp,map_particle_fragment:Dp,map_particle_pars_fragment:Np,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Up,morphinstance_vertex:Fp,morphcolor_vertex:Op,morphnormal_vertex:kp,morphtarget_pars_vertex:Bp,morphtarget_vertex:zp,normal_fragment_begin:Hp,normal_fragment_maps:Vp,normal_pars_fragment:Gp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Kp,opaque_fragment:Jp,packing:$p,premultiplied_alpha_fragment:Qp,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:um,skinning_vertex:hm,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:_m,transmission_pars_fragment:vm,uv_pars_fragment:xm,uv_pars_vertex:Sm,uv_vertex:Mm,worldpos_vertex:ym,background_vert:Am,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Em,cube_frag:Cm,depth_vert:Rm,depth_frag:Pm,distance_vert:Lm,distance_frag:Dm,equirect_vert:Nm,equirect_frag:Im,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:Om,meshbasic_frag:km,meshlambert_vert:Bm,meshlambert_frag:zm,meshmatcap_vert:Hm,meshmatcap_frag:Vm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:jm,meshtoon_frag:Km,points_vert:Jm,points_frag:$m,shadow_vert:Qm,shadow_frag:e0,sprite_vert:t0,sprite_frag:n0},Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Pn={basic:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Wt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Wt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Wt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Wt([Le.points,Le.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Wt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Wt([Le.common,Le.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Wt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Wt([Le.sprite,Le.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Wt([Le.common,Le.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Wt([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Pn.physical={uniforms:Wt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Mr={r:0,b:0,g:0},pi=new an,i0=new st;function s0(i,e,t,n,s,r,o){const a=new Ze(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const A=g(x);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Hr)?(u===void 0&&(u=new $e(new oi(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:rs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),pi.copy(v.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(pi)),u.material.toneMapped=ct.getTransfer(A.colorSpace)!==ft,(h!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new $e(new Zt(2,2),new Yt({name:"BackgroundMaterial",uniforms:rs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ct.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Mr,mu(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,v,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:S}}function r0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,R,I,U,D){let N=!1;const F=h(U,I,R);r!==F&&(r=F,c(r.object)),N=f(y,U,I,D),N&&g(y,U,I,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(y,R,I,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,R,I){const U=I.wireframe===!0;let D=n[y.id];D===void 0&&(D={},n[y.id]=D);let N=D[R.id];N===void 0&&(N={},D[R.id]=N);let F=N[U];return F===void 0&&(F=d(l()),N[U]=F),F}function d(y){const R=[],I=[],U=[];for(let D=0;D<t;D++)R[D]=0,I[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,R,I,U){const D=r.attributes,N=R.attributes;let F=0;const V=I.getAttributes();for(const q in V)if(V[q].location>=0){const G=D[q];let k=N[q];if(k===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),G===void 0||G.attribute!==k||k&&G.data!==k.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function g(y,R,I,U){const D={},N=R.attributes;let F=0;const V=I.getAttributes();for(const q in V)if(V[q].location>=0){let G=N[q];G===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(G=y.instanceColor));const k={};k.attribute=G,G&&G.data&&(k.data=G.data),D[q]=k,F++}r.attributes=D,r.attributesNum=F,r.index=U}function _(){const y=r.newAttributes;for(let R=0,I=y.length;R<I;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const I=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;I[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),D[y]!==R&&(i.vertexAttribDivisor(y,R),D[y]=R)}function S(){const y=r.newAttributes,R=r.enabledAttributes;for(let I=0,U=R.length;I<U;I++)R[I]!==y[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function x(y,R,I,U,D,N,F){F===!0?i.vertexAttribIPointer(y,R,I,D,N):i.vertexAttribPointer(y,R,I,U,D,N)}function v(y,R,I,U){_();const D=U.attributes,N=I.getAttributes(),F=R.defaultAttributeValues;for(const V in N){const q=N[V];if(q.location>=0){let Y=D[V];if(Y===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){const G=Y.normalized,k=Y.itemSize,B=e.get(Y);if(B===void 0)continue;const W=B.buffer,oe=B.type,ie=B.bytesPerElement,z=oe===i.INT||oe===i.UNSIGNED_INT||Y.gpuType===Xa;if(Y.isInterleavedBufferAttribute){const K=Y.data,ce=K.stride,ae=Y.offset;if(K.isInstancedInterleavedBuffer){for(let re=0;re<q.locationSize;re++)p(q.location+re,K.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let re=0;re<q.locationSize;re++)m(q.location+re);i.bindBuffer(i.ARRAY_BUFFER,W);for(let re=0;re<q.locationSize;re++)x(q.location+re,k/q.locationSize,oe,G,ce*ie,(ae+k/q.locationSize*re)*ie,z)}else{if(Y.isInstancedBufferAttribute){for(let K=0;K<q.locationSize;K++)p(q.location+K,Y.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let K=0;K<q.locationSize;K++)m(q.location+K);i.bindBuffer(i.ARRAY_BUFFER,W);for(let K=0;K<q.locationSize;K++)x(q.location+K,k/q.locationSize,oe,G,k*ie,k/q.locationSize*K*ie,z)}}else if(F!==void 0){const G=F[V];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(q.location,G);break;case 3:i.vertexAttrib3fv(q.location,G);break;case 4:i.vertexAttrib4fv(q.location,G);break;default:i.vertexAttrib1fv(q.location,G)}}}}S()}function A(){E();for(const y in n){const R=n[y];for(const I in R){const U=R[I];for(const D in U)u(U[D].object),delete U[D];delete R[I]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const I in R){const U=R[I];for(const D in U)u(U[D].object),delete U[D];delete R[I]}delete n[y.id]}function T(y){for(const R in n){const I=n[R];if(I[y.id]===void 0)continue;const U=I[y.id];for(const D in U)u(U[D].object),delete U[D];delete I[y.id]}}function E(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function o0(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function a0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==rn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==bn&&!E)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,maxSamples:A,samples:M}}function l0(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Rn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const S=r?0:n,x=S*4;let v=p.clippingState||null;l.value=v,v=u(g,d,x,f);for(let A=0;A!==x;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(h[x]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function c0(i){let e=new WeakMap;function t(o,a){return a===Ko?o.mapping=wi:a===Jo&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ko||a===Jo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new xu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ni=4,ec=[.125,.215,.35,.446,.526,.582],xi=20,u0=256,vs=new dl,tc=new Ze;let bo=null,wo=0,To=0,Eo=!1;const h0=new H;class Ba{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=h0}=r;bo=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bo,wo,To),this._renderer.xr.enabled=Eo,e.scissorTest=!1,Zi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wi||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bo=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:Un,format:wn,colorSpace:Ti,depthBuffer:!1},s=nc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=d0(r)),this._blurMaterial=p0(r,e,t),this._ggxMaterial=f0(r,e,t)}return s}_compileMaterial(e){const t=new $e(new Ct,e);this._renderer.compile(t,vs)}_sceneToCubeUV(e,t,n,s,r){const l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(tc),h.toneMapping=Nn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new oi,new si({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,p=!0):(m.color.copy(tc),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));const A=this._cubeSize;Zi(s,v*A,x>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(_,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===wi||e.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ic());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Zi(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const l=o.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=0+c*1.25,f=h*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-ni?n-g+ni:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Zi(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,vs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Zi(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(a,vs)}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&at("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=c;const d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):xi;m>xi&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const p=[];let S=0;for(let T=0;T<xi;++T){const E=T/_,b=Math.exp(-E*E/2);p.push(b),T===0?S+=b:T<m&&(S+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[s],A=3*v*(s>x-ni?s-x+ni:0),M=4*(this._cubeSize-v);Zi(t,A,M,3*v,2*v),l.setRenderTarget(t),l.render(h,vs)}}function d0(i){const e=[],t=[],n=[];let s=i;const r=i-ni+1+ec.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ni?l=ec[o-i+ni-1]:o===0&&(l=0),t.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let M=0;M<f;M++){const T=M%3*2/3-1,E=M>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];S.set(b,_*g*M),x.set(d,m*g*M);const y=[M,M,M,M,M,M];v.set(y,p*g*M)}const A=new Ct;A.setAttribute("position",new pn(S,_)),A.setAttribute("uv",new pn(x,m)),A.setAttribute("faceIndex",new pn(v,p)),n.push(new $e(A,null)),s>ni&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function nc(i,e,t){const n=new Tn(i,e,t);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zi(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function f0(i,e,t){return new Yt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:u0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function p0(i,e,t){const n=new Float32Array(xi),s=new H(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function ic(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function sc(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Gr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function m0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ko||l===Jo,u=l===wi||l===is;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ba(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Ba(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function g0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&zs("WebGLRenderer: "+n+" extension not supported."),s}}}function _0(i,e,t,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let x=0,v=S.length;x<v;x+=3){const A=S[x+0],M=S[x+1],T=S[x+2];d.push(A,M,M,T,T,A)}}else if(g!==void 0){const S=g.array;_=g.version;for(let x=0,v=S.length/3-1;x<v;x+=3){const A=x+0,M=x+1,T=x+2;d.push(A,M,M,T,T,A)}}else return;const m=new(uu(d)?pu:fu)(d,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function v0(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function x0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function S0(i,e,t){const n=new WeakMap,s=new Mt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const M=new Float32Array(v*A*4*h),T=new hu(M,v,A,h);T.type=bn,T.needsUpdate=!0;const E=x*4;for(let y=0;y<h;y++){const R=m[y],I=p[y],U=S[y],D=v*A*4*y;for(let N=0;N<R.count;N++){const F=N*E;f===!0&&(s.fromBufferAttribute(R,N),M[D+F+0]=s.x,M[D+F+1]=s.y,M[D+F+2]=s.z,M[D+F+3]=0),g===!0&&(s.fromBufferAttribute(I,N),M[D+F+4]=s.x,M[D+F+5]=s.y,M[D+F+6]=s.z,M[D+F+7]=0),_===!0&&(s.fromBufferAttribute(U,N),M[D+F+8]=s.x,M[D+F+9]=s.y,M[D+F+10]=s.z,M[D+F+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new he(v,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function M0(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const y0={[Jc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[tu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function A0(i,e,t,n,s){const r=new Tn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new Tn(e,t,{type:Un,depthBuffer:!1,stencilBuffer:!1}),a=new Ct;a.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new rt([0,2,0,0,2,0],2));const l=new af({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new $e(a,l),u=new dl(-1,1,1,-1,0,1);let h=null,d=null,f=!1,g,_=null,m=[],p=!1;this.setSize=function(S,x){r.setSize(S,x),o.setSize(S,x);for(let v=0;v<m.length;v++){const A=m[v];A.setSize&&A.setSize(S,x)}},this.setEffects=function(S){m=S,p=m.length>0&&m[0].isRenderPass===!0;const x=r.width,v=r.height;for(let A=0;A<m.length;A++){const M=m[A];M.setSize&&M.setSize(x,v)}},this.begin=function(S,x){if(f||S.toneMapping===Nn&&m.length===0)return!1;if(_=x,x!==null){const v=x.width,A=x.height;(r.width!==v||r.height!==A)&&this.setSize(v,A)}return p===!1&&S.setRenderTarget(r),g=S.toneMapping,S.toneMapping=Nn,!0},this.hasRenderPass=function(){return p},this.end=function(S,x){S.toneMapping=g,f=!0;let v=r,A=o;for(let M=0;M<m.length;M++){const T=m[M];if(T.enabled!==!1&&(T.render(S,A,v,x),T.needsSwap!==!1)){const E=v;v=A,A=E}}if(h!==S.outputColorSpace||d!==S.toneMapping){h=S.outputColorSpace,d=S.toneMapping,l.defines={},ct.getTransfer(h)===ft&&(l.defines.SRGB_TRANSFER="");const M=y0[d];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(_),S.render(c,u),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}const Uu=new Ft,za=new Vs(1,1),Fu=new hu,Ou=new id,ku=new vu,rc=[],oc=[],ac=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function cs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=rc[s];if(r===void 0&&(r=new Float32Array(s),rc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wr(i,e){let t=oc[e];t===void 0&&(t=new Int32Array(e),oc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function b0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function T0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function E0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function C0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;cc.set(n),i.uniformMatrix2fv(this.addr,!1,cc),Dt(t,n)}}function R0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;lc.set(n),i.uniformMatrix3fv(this.addr,!1,lc),Dt(t,n)}}function P0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;ac.set(n),i.uniformMatrix4fv(this.addr,!1,ac),Dt(t,n)}}function L0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function N0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function U0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function F0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function O0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function k0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function B0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(za.compareFunction=t.isReversedDepthBuffer()?el:Qa,r=za):r=Uu,t.setTexture2D(e||r,s)}function z0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ou,s)}function H0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ku,s)}function V0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fu,s)}function G0(i){switch(i){case 5126:return b0;case 35664:return w0;case 35665:return T0;case 35666:return E0;case 35674:return C0;case 35675:return R0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return N0;case 35669:case 35673:return I0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}function W0(i,e){i.uniform1fv(this.addr,e)}function X0(i,e){const t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function q0(i,e){const t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function Y0(i,e){const t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function Z0(i,e){const t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function j0(i,e){const t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K0(i,e){const t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J0(i,e){i.uniform1iv(this.addr,e)}function $0(i,e){i.uniform2iv(this.addr,e)}function Q0(i,e){i.uniform3iv(this.addr,e)}function eg(i,e){i.uniform4iv(this.addr,e)}function tg(i,e){i.uniform1uiv(this.addr,e)}function ng(i,e){i.uniform2uiv(this.addr,e)}function ig(i,e){i.uniform3uiv(this.addr,e)}function sg(i,e){i.uniform4uiv(this.addr,e)}function rg(i,e,t){const n=this.cache,s=e.length,r=Wr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=za:o=Uu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function og(i,e,t){const n=this.cache,s=e.length,r=Wr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ou,r[o])}function ag(i,e,t){const n=this.cache,s=e.length,r=Wr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ku,r[o])}function lg(i,e,t){const n=this.cache,s=e.length,r=Wr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fu,r[o])}function cg(i){switch(i){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return Z0;case 35675:return j0;case 35676:return K0;case 5124:case 35670:return J0;case 35667:case 35671:return $0;case 35668:case 35672:return Q0;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return lg}}class ug{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=G0(t.type)}}class hg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}}class dg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function uc(i,e){i.seq.push(e),i.map[e.id]=e}function fg(i,e,t){const n=i.name,s=n.length;for(Co.lastIndex=0;;){const r=Co.exec(n),o=Co.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uc(t,c===void 0?new ug(a,i,e):new hg(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new dg(a),uc(t,h)),t=h}}}class Lr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);fg(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function hc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const pg=37297;let mg=0;function gg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const dc=new tt;function _g(i){ct._getMatrix(dc,ct.workingColorSpace,i);const e=`mat3( ${dc.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+gg(i.getShaderSource(e),a)}else return r}function vg(i,e){const t=_g(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const xg={[Jc]:"Linear",[$c]:"Reinhard",[Qc]:"Cineon",[Wa]:"ACESFilmic",[tu]:"AgX",[nu]:"Neutral",[eu]:"Custom"};function Sg(i,e){const t=xg[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yr=new H;function Mg(){ct.getLuminanceCoefficients(yr);const i=yr.x.toFixed(4),e=yr.y.toFixed(4),t=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Ag(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Rs(i){return i!==""}function pc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(i){return i.replace(wg,Eg)}const Tg=new Map;function Eg(i,e){let t=nt[e];if(t===void 0){const n=Tg.get(e);if(n!==void 0)t=nt[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ha(t)}const Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(i){return i.replace(Cg,Rg)}function Rg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _c(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Pg={[Ds]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function Lg(i){return Pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dg={[wi]:"ENVMAP_TYPE_CUBE",[is]:"ENVMAP_TYPE_CUBE",[Hr]:"ENVMAP_TYPE_CUBE_UV"};function Ng(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Dg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Ig={[is]:"ENVMAP_MODE_REFRACTION"};function Ug(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ig[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fg={[Ga]:"ENVMAP_BLENDING_MULTIPLY",[Ah]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function Og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fg[i.combine]||"ENVMAP_BLENDING_NONE"}function kg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Lg(t),c=Ng(t),u=Ug(t),h=Og(t),d=kg(t),f=yg(t),g=Ag(r),_=s.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(m=[_c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[_c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,vg("linearToOutputTexel",t.outputColorSpace),Mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),o=Ha(o),o=pc(o,t),o=mc(o,t),a=Ha(a),a=pc(a,t),a=mc(a,t),o=gc(o),a=gc(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+m+o,v=S+p+a,A=hc(s,s.VERTEX_SHADER,x),M=hc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(M)||"",N=I.trim(),F=U.trim(),V=D.trim();let q=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,M);else{const G=fc(s,A,"vertex"),k=fc(s,M,"fragment");at("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+G+`
`+k)}else N!==""?Ke("WebGLProgram: Program Info Log:",N):(F===""||V==="")&&(Y=!1);Y&&(R.diagnostics={runnable:q,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(A),s.deleteShader(M),E=new Lr(s,_),b=bg(s,_)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,pg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=M,this}let zg=0;class Hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vg(e),t.set(e,n)),n}}class Vg{constructor(e){this.id=zg++,this.code=e,this.usedTimes=0}}function Gg(i,e,t,n,s,r,o){const a=new il,l=new Hg,c=new Set,u=[],h=new Map,d=s.logarithmicDepthBuffer;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,I,U){const D=I.fog,N=U.geometry,F=b.isMeshStandardMaterial?I.environment:null,V=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),q=V&&V.mapping===Hr?V.image.height:null,Y=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&Ke("WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const G=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,k=G!==void 0?G.length:0;let B=0;N.morphAttributes.position!==void 0&&(B=1),N.morphAttributes.normal!==void 0&&(B=2),N.morphAttributes.color!==void 0&&(B=3);let W,oe,ie,z;if(Y){const lt=Pn[Y];W=lt.vertexShader,oe=lt.fragmentShader}else W=b.vertexShader,oe=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),z=l.getFragmentShaderID(b);const K=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),ae=U.isInstancedMesh===!0,re=U.isBatchedMesh===!0,Te=!!b.map,We=!!b.matcap,Ve=!!V,te=!!b.aoMap,le=!!b.lightMap,j=!!b.bumpMap,pe=!!b.normalMap,L=!!b.displacementMap,Ee=!!b.emissiveMap,Me=!!b.metalnessMap,Be=!!b.roughnessMap,Se=b.anisotropy>0,P=b.clearcoat>0,w=b.dispersion>0,O=b.iridescence>0,ne=b.sheen>0,de=b.transmission>0,se=Se&&!!b.anisotropyMap,Ue=P&&!!b.clearcoatMap,ge=P&&!!b.clearcoatNormalMap,ue=P&&!!b.clearcoatRoughnessMap,Ge=O&&!!b.iridescenceMap,_e=O&&!!b.iridescenceThicknessMap,Ce=ne&&!!b.sheenColorMap,Ie=ne&&!!b.sheenRoughnessMap,ve=!!b.specularMap,be=!!b.specularColorMap,Qe=!!b.specularIntensityMap,X=de&&!!b.transmissionMap,Pe=de&&!!b.thicknessMap,xe=!!b.gradientMap,Ae=!!b.alphaMap,me=b.alphaTest>0,fe=!!b.alphaHash,we=!!b.extensions;let Ye=Nn;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ye=i.toneMapping);const pt={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:oe,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:re,batchingColor:re&&U._colorsTexture!==null,instancing:ae,instancingColor:ae&&U.instanceColor!==null,instancingMorph:ae&&U.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ti,alphaToCoverage:!!b.alphaToCoverage,map:Te,matcap:We,envMap:Ve,envMapMode:Ve&&V.mapping,envMapCubeUVHeight:q,aoMap:te,lightMap:le,bumpMap:j,normalMap:pe,displacementMap:L,emissiveMap:Ee,normalMapObjectSpace:pe&&b.normalMapType===Eh,normalMapTangentSpace:pe&&b.normalMapType===$a,metalnessMap:Me,roughnessMap:Be,anisotropy:Se,anisotropyMap:se,clearcoat:P,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:ue,dispersion:w,iridescence:O,iridescenceMap:Ge,iridescenceThicknessMap:_e,sheen:ne,sheenColorMap:Ce,sheenRoughnessMap:Ie,specularMap:ve,specularColorMap:be,specularIntensityMap:Qe,transmission:de,transmissionMap:X,thicknessMap:Pe,gradientMap:xe,opaque:b.transparent===!1&&b.blending===es&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:me,alphaHash:fe,combine:b.combine,mapUv:Te&&_(b.map.channel),aoMapUv:te&&_(b.aoMap.channel),lightMapUv:le&&_(b.lightMap.channel),bumpMapUv:j&&_(b.bumpMap.channel),normalMapUv:pe&&_(b.normalMap.channel),displacementMapUv:L&&_(b.displacementMap.channel),emissiveMapUv:Ee&&_(b.emissiveMap.channel),metalnessMapUv:Me&&_(b.metalnessMap.channel),roughnessMapUv:Be&&_(b.roughnessMap.channel),anisotropyMapUv:se&&_(b.anisotropyMap.channel),clearcoatMapUv:Ue&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(b.sheenRoughnessMap.channel),specularMapUv:ve&&_(b.specularMap.channel),specularColorMapUv:be&&_(b.specularColorMap.channel),specularIntensityMapUv:Qe&&_(b.specularIntensityMap.channel),transmissionMapUv:X&&_(b.transmissionMap.channel),thicknessMapUv:Pe&&_(b.thicknessMap.channel),alphaMapUv:Ae&&_(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pe||Se),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Te||Ae),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:B,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Te&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:Ee&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yn,flipSided:b.side===qt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:we&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&b.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(S(y,b),x(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function S(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function x(b,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const y=g[b.type];let R;if(y){const I=Pn[y];R=gu.clone(I.uniforms)}else R=b.uniforms;return R}function A(b,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new Bg(i,y,b,r),u.push(R),h.set(y,R)),R}function M(b){if(--b.usedTimes===0){const y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),h.delete(b.cacheKey),b.destroy()}}function T(b){l.remove(b)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:E}}function Wg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Xg),n.length>1&&n.sort(d||vc),s.length>1&&s.sort(d||vc)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function qg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new xc,i.set(n,[o])):s>=r.length?(o=new xc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ze};break;case"SpotLight":t={position:new H,direction:new H,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Zg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let jg=0;function Kg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jg(i){const e=new Yg,t=Zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new st,o=new st;function a(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,x=0,v=0,A=0,M=0,T=0;c.sort(Kg);for(let b=0,y=c.length;b<y;b++){const R=c[b],I=R.color,U=R.intensity,D=R.distance;let N=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ss?N=R.shadow.map.texture:N=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=I.r*U,h+=I.g*U,d+=I.b*U;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],U);T++}else if(R.isDirectionalLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,q=t.get(R);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=R.shadow.matrix,S++}n.directional[f]=F,f++}else if(R.isSpotLight){const F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(I).multiplyScalar(U),F.distance=D,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;const V=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,V.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[_]=V.matrix,R.castShadow){const q=t.get(R);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=N,v++}_++}else if(R.isRectAreaLight){const F=e.get(R);F.color.copy(I).multiplyScalar(U),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){const V=R.shadow,q=t.get(R);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=F,g++}else if(R.isHemisphereLight){const F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(U),F.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==x||E.numSpotShadows!==v||E.numSpotMaps!==A||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,E.directionalLength=f,E.pointLength=g,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=x,E.numSpotShadows=v,E.numSpotMaps=A,E.numLightProbes=T,n.version=jg++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Sc(i){const e=new Jg(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $g(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Sc(i),e.set(s,[a])):r>=o.length?(a=new Sc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],n_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Mc=new st,xs=new H,Ro=new H;function i_(i,e,t){let n=new rl;const s=new he,r=new he,o=new Mt,a=new cf,l=new uf,c={},u=t.maxTextureSize,h={[ii]:qt,[qt]:ii,[yn]:yn},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Qg,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(M,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;M.type===sh&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),M.type=Ds);const b=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Gn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==this.type;U&&T.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=M.length;D<N;D++){const F=M[D],V=F.shadow;if(V===void 0){Ke("WebGLShadowMap:",F,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const q=V.getFrameExtents();if(s.multiply(q),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,V.mapSize.y=r.y)),V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Es){if(F.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Tn(s.x,s.y,{format:ss,type:Un,minFilter:It,magFilter:It,generateMipmaps:!1}),V.map.texture.name=F.name+".shadowMap",V.map.depthTexture=new Vs(s.x,s.y,bn),V.map.depthTexture.name=F.name+".shadowMapDepth",V.map.depthTexture.format=qn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut}else{F.isPointLight?(V.map=new xu(s.x),V.map.depthTexture=new Td(s.x,In)):(V.map=new Tn(s.x,s.y),V.map.depthTexture=new Vs(s.x,s.y,In)),V.map.depthTexture.name=F.name+".shadowMap",V.map.depthTexture.format=qn;const G=i.state.buffers.depth.getReversed();this.type===Ds?(V.map.depthTexture.compareFunction=G?el:Qa,V.map.depthTexture.minFilter=It,V.map.depthTexture.magFilter=It):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut)}V.camera.updateProjectionMatrix()}const Y=V.map.isWebGLCubeRenderTarget?6:1;for(let G=0;G<Y;G++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,G),i.clear();else{G===0&&(i.setRenderTarget(V.map),i.clear());const k=V.getViewport(G);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),I.viewport(o)}if(F.isPointLight){const k=V.camera,B=V.matrix,W=F.distance||k.far;W!==k.far&&(k.far=W,k.updateProjectionMatrix()),xs.setFromMatrixPosition(F.matrixWorld),k.position.copy(xs),Ro.copy(k.position),Ro.add(t_[G]),k.up.copy(n_[G]),k.lookAt(Ro),k.updateMatrixWorld(),B.makeTranslation(-xs.x,-xs.y,-xs.z),Mc.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Mc,k.coordinateSystem,k.reversedDepth)}else V.updateMatrices(F);n=V.getFrustum(),v(T,E,V.camera,F,this.type)}V.isPointLightShadow!==!0&&this.type===Es&&S(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,R)};function S(M,T){const E=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Tn(s.x,s.y,{format:ss,type:Un})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,E,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,E,f,_,null)}function x(M,T,E,b){let y=null;const R=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)y=R;else if(y=E.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const I=y.uuid,U=T.uuid;let D=c[I];D===void 0&&(D={},c[I]=D);let N=D[U];N===void 0&&(N=y.clone(),D[U]=N,T.addEventListener("dispose",A)),y=N}if(y.visible=T.visible,y.wireframe=T.wireframe,b===Es?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=E}return y}function v(M,T,E,b,y){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===Es)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);const U=e.update(M),D=M.material;if(Array.isArray(D)){const N=U.groups;for(let F=0,V=N.length;F<V;F++){const q=N[F],Y=D[q.materialIndex];if(Y&&Y.visible){const G=x(M,Y,b,y);M.onBeforeShadow(i,M,T,E,U,G,q),i.renderBufferDirect(E,null,U,G,M,q),M.onAfterShadow(i,M,T,E,U,G,q)}}}else if(D.visible){const N=x(M,D,b,y);M.onBeforeShadow(i,M,T,E,U,N,null),i.renderBufferDirect(E,null,U,N,M,null),M.onAfterShadow(i,M,T,E,U,N,null)}}const I=M.children;for(let U=0,D=I.length;U<D;U++)v(I[U],T,E,b,y)}function A(M){M.target.removeEventListener("dispose",A);for(const E in c){const b=c[E],y=M.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const s_={[Go]:Wo,[Xo]:Zo,[qo]:jo,[ns]:Yo,[Wo]:Go,[Zo]:Xo,[jo]:qo,[Yo]:ns};function r_(i,e){function t(){let X=!1;const Pe=new Mt;let xe=null;const Ae=new Mt(0,0,0,0);return{setMask:function(me){xe!==me&&!X&&(i.colorMask(me,me,me,me),xe=me)},setLocked:function(me){X=me},setClear:function(me,fe,we,Ye,pt){pt===!0&&(me*=Ye,fe*=Ye,we*=Ye),Pe.set(me,fe,we,Ye),Ae.equals(Pe)===!1&&(i.clearColor(me,fe,we,Ye),Ae.copy(Pe))},reset:function(){X=!1,xe=null,Ae.set(-1,0,0,0)}}}function n(){let X=!1,Pe=!1,xe=null,Ae=null,me=null;return{setReversed:function(fe){if(Pe!==fe){const we=e.get("EXT_clip_control");fe?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),Pe=fe;const Ye=me;me=null,this.setClear(Ye)}},getReversed:function(){return Pe},setTest:function(fe){fe?K(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(fe){xe!==fe&&!X&&(i.depthMask(fe),xe=fe)},setFunc:function(fe){if(Pe&&(fe=s_[fe]),Ae!==fe){switch(fe){case Go:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=fe}},setLocked:function(fe){X=fe},setClear:function(fe){me!==fe&&(Pe&&(fe=1-fe),i.clearDepth(fe),me=fe)},reset:function(){X=!1,xe=null,Ae=null,me=null,Pe=!1}}}function s(){let X=!1,Pe=null,xe=null,Ae=null,me=null,fe=null,we=null,Ye=null,pt=null;return{setTest:function(lt){X||(lt?K(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(lt){Pe!==lt&&!X&&(i.stencilMask(lt),Pe=lt)},setFunc:function(lt,Ht,ze){(xe!==lt||Ae!==Ht||me!==ze)&&(i.stencilFunc(lt,Ht,ze),xe=lt,Ae=Ht,me=ze)},setOp:function(lt,Ht,ze){(fe!==lt||we!==Ht||Ye!==ze)&&(i.stencilOp(lt,Ht,ze),fe=lt,we=Ht,Ye=ze)},setLocked:function(lt){X=lt},setClear:function(lt){pt!==lt&&(i.clearStencil(lt),pt=lt)},reset:function(){X=!1,Pe=null,xe=null,Ae=null,me=null,fe=null,we=null,Ye=null,pt=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,x=null,v=null,A=null,M=null,T=new Ze(0,0,0),E=0,b=!1,y=null,R=null,I=null,U=null,D=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,V=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=V>=1):q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=V>=2);let Y=null,G={};const k=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),W=new Mt().fromArray(k),oe=new Mt().fromArray(B);function ie(X,Pe,xe,Ae){const me=new Uint8Array(4),fe=i.createTexture();i.bindTexture(X,fe),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<xe;we++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Pe+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return fe}const z={};z[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(ns),j(!1),pe(pl),K(i.CULL_FACE),te(Gn);function K(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function ce(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function ae(X,Pe){return h[X]!==Pe?(i.bindFramebuffer(X,Pe),h[X]=Pe,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Pe),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function re(X,Pe){let xe=f,Ae=!1;if(X){xe=d.get(Pe),xe===void 0&&(xe=[],d.set(Pe,xe));const me=X.textures;if(xe.length!==me.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,we=me.length;fe<we;fe++)xe[fe]=i.COLOR_ATTACHMENT0+fe;xe.length=me.length,Ae=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(xe)}function Te(X){return g!==X?(i.useProgram(X),g=X,!0):!1}const We={[vi]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[ah]:i.FUNC_REVERSE_SUBTRACT};We[lh]=i.MIN,We[ch]=i.MAX;const Ve={[uh]:i.ZERO,[hh]:i.ONE,[dh]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[vh]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[ph]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[mh]:i.ONE_MINUS_DST_ALPHA,[xh]:i.CONSTANT_COLOR,[Sh]:i.ONE_MINUS_CONSTANT_COLOR,[Mh]:i.CONSTANT_ALPHA,[yh]:i.ONE_MINUS_CONSTANT_ALPHA};function te(X,Pe,xe,Ae,me,fe,we,Ye,pt,lt){if(X===Gn){_===!0&&(ce(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),X!==rh){if(X!==m||lt!==b){if((p!==vi||v!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,v=vi),lt)switch(X){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFunc(i.ONE,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",X);break}else switch(X){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gl:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",X);break}S=null,x=null,A=null,M=null,T.set(0,0,0),E=0,m=X,b=lt}return}me=me||Pe,fe=fe||xe,we=we||Ae,(Pe!==p||me!==v)&&(i.blendEquationSeparate(We[Pe],We[me]),p=Pe,v=me),(xe!==S||Ae!==x||fe!==A||we!==M)&&(i.blendFuncSeparate(Ve[xe],Ve[Ae],Ve[fe],Ve[we]),S=xe,x=Ae,A=fe,M=we),(Ye.equals(T)===!1||pt!==E)&&(i.blendColor(Ye.r,Ye.g,Ye.b,pt),T.copy(Ye),E=pt),m=X,b=!1}function le(X,Pe){X.side===yn?ce(i.CULL_FACE):K(i.CULL_FACE);let xe=X.side===qt;Pe&&(xe=!xe),j(xe),X.blending===es&&X.transparent===!1?te(Gn):te(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const Ae=X.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ee(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(X){y!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),y=X)}function pe(X){X!==nh?(K(i.CULL_FACE),X!==R&&(X===pl?i.cullFace(i.BACK):X===ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),R=X}function L(X){X!==I&&(F&&i.lineWidth(X),I=X)}function Ee(X,Pe,xe){X?(K(i.POLYGON_OFFSET_FILL),(U!==Pe||D!==xe)&&(i.polygonOffset(Pe,xe),U=Pe,D=xe)):ce(i.POLYGON_OFFSET_FILL)}function Me(X){X?K(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Be(X){X===void 0&&(X=i.TEXTURE0+N-1),Y!==X&&(i.activeTexture(X),Y=X)}function Se(X,Pe,xe){xe===void 0&&(Y===null?xe=i.TEXTURE0+N-1:xe=Y);let Ae=G[xe];Ae===void 0&&(Ae={type:void 0,texture:void 0},G[xe]=Ae),(Ae.type!==X||Ae.texture!==Pe)&&(Y!==xe&&(i.activeTexture(xe),Y=xe),i.bindTexture(X,Pe||z[X]),Ae.type=X,Ae.texture=Pe)}function P(){const X=G[Y];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function ne(){try{i.texSubImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function de(){try{i.texSubImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function ge(){try{i.texStorage2D(...arguments)}catch(X){at("WebGLState:",X)}}function ue(){try{i.texStorage3D(...arguments)}catch(X){at("WebGLState:",X)}}function Ge(){try{i.texImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function _e(){try{i.texImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function Ce(X){W.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),W.copy(X))}function Ie(X){oe.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),oe.copy(X))}function ve(X,Pe){let xe=c.get(Pe);xe===void 0&&(xe=new WeakMap,c.set(Pe,xe));let Ae=xe.get(X);Ae===void 0&&(Ae=i.getUniformBlockIndex(Pe,X.name),xe.set(X,Ae))}function be(X,Pe){const Ae=c.get(Pe).get(X);l.get(Pe)!==Ae&&(i.uniformBlockBinding(Pe,Ae,X.__bindingPointIndex),l.set(Pe,Ae))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,G={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,x=null,v=null,A=null,M=null,T=new Ze(0,0,0),E=0,b=!1,y=null,R=null,I=null,U=null,D=null,W.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ce,bindFramebuffer:ae,drawBuffers:re,useProgram:Te,setBlending:te,setMaterial:le,setFlipSided:j,setCullFace:pe,setLineWidth:L,setPolygonOffset:Ee,setScissorTest:Me,activeTexture:Be,bindTexture:Se,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:O,texImage2D:Ge,texImage3D:_e,updateUBOMapping:ve,uniformBlockBinding:be,texStorage2D:ge,texStorage3D:ue,texSubImage2D:ne,texSubImage3D:de,compressedTexSubImage2D:se,compressedTexSubImage3D:Ue,scissor:Ce,viewport:Ie,reset:Qe}}function o_(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):Bs("canvas")}function _(P,w,O){let ne=1;const de=Se(P);if((de.width>O||de.height>O)&&(ne=O/Math.max(de.width,de.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const se=Math.floor(ne*de.width),Ue=Math.floor(ne*de.height);h===void 0&&(h=g(se,Ue));const ge=w?g(se,Ue):h;return ge.width=se,ge.height=Ue,ge.getContext("2d").drawImage(P,0,0,se,Ue),Ke("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+se+"x"+Ue+")."),ge}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,w,O,ne,de=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let se=w;if(w===i.RED&&(O===i.FLOAT&&(se=i.R32F),O===i.HALF_FLOAT&&(se=i.R16F),O===i.UNSIGNED_BYTE&&(se=i.R8)),w===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.R8UI),O===i.UNSIGNED_SHORT&&(se=i.R16UI),O===i.UNSIGNED_INT&&(se=i.R32UI),O===i.BYTE&&(se=i.R8I),O===i.SHORT&&(se=i.R16I),O===i.INT&&(se=i.R32I)),w===i.RG&&(O===i.FLOAT&&(se=i.RG32F),O===i.HALF_FLOAT&&(se=i.RG16F),O===i.UNSIGNED_BYTE&&(se=i.RG8)),w===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.RG8UI),O===i.UNSIGNED_SHORT&&(se=i.RG16UI),O===i.UNSIGNED_INT&&(se=i.RG32UI),O===i.BYTE&&(se=i.RG8I),O===i.SHORT&&(se=i.RG16I),O===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.RGB8UI),O===i.UNSIGNED_SHORT&&(se=i.RGB16UI),O===i.UNSIGNED_INT&&(se=i.RGB32UI),O===i.BYTE&&(se=i.RGB8I),O===i.SHORT&&(se=i.RGB16I),O===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),O===i.UNSIGNED_INT&&(se=i.RGBA32UI),O===i.BYTE&&(se=i.RGBA8I),O===i.SHORT&&(se=i.RGBA16I),O===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){const Ue=de?Ir:ct.getTransfer(ne);O===i.FLOAT&&(se=i.RGBA32F),O===i.HALF_FLOAT&&(se=i.RGBA16F),O===i.UNSIGNED_BYTE&&(se=Ue===ft?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(P,w){let O;return P?w===null||w===In||w===ks?O=i.DEPTH24_STENCIL8:w===bn?O=i.DEPTH32F_STENCIL8:w===Os&&(O=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===In||w===ks?O=i.DEPTH_COMPONENT24:w===bn?O=i.DEPTH_COMPONENT32F:w===Os&&(O=i.DEPTH_COMPONENT16),O}function A(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ut&&P.minFilter!==It?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function M(P){const w=P.target;w.removeEventListener("dispose",M),E(w),w.isVideoTexture&&u.delete(w)}function T(P){const w=P.target;w.removeEventListener("dispose",T),y(w)}function E(P){const w=n.get(P);if(w.__webglInit===void 0)return;const O=P.source,ne=d.get(O);if(ne){const de=ne[w.__cacheKey];de.usedTimes--,de.usedTimes===0&&b(P),Object.keys(ne).length===0&&d.delete(O)}n.remove(P)}function b(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const O=P.source,ne=d.get(O);delete ne[w.__cacheKey],o.memory.textures--}function y(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let de=0;de<w.__webglFramebuffer[ne].length;de++)i.deleteFramebuffer(w.__webglFramebuffer[ne][de]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const O=P.textures;for(let ne=0,de=O.length;ne<de;ne++){const se=n.get(O[ne]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(O[ne])}n.remove(P)}let R=0;function I(){R=0}function U(){const P=R;return P>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function D(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function N(P,w){const O=n.get(P);if(P.isVideoTexture&&Me(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){const ne=P.image;if(ne===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{z(O,P,w);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+w)}function F(P,w){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){z(O,P,w);return}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+w)}function V(P,w){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){z(O,P,w);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+w)}function q(P,w){const O=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&O.__version!==P.version){K(O,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+w)}const Y={[$o]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},G={[Ut]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},k={[Ch]:i.NEVER,[Nh]:i.ALWAYS,[Rh]:i.LESS,[Qa]:i.LEQUAL,[Ph]:i.EQUAL,[el]:i.GEQUAL,[Lh]:i.GREATER,[Dh]:i.NOTEQUAL};function B(P,w){if(w.type===bn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===It||w.magFilter===jr||w.magFilter===Js||w.magFilter===Mi||w.minFilter===It||w.minFilter===jr||w.minFilter===Js||w.minFilter===Mi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Y[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Y[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Y[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,G[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,G[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,k[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ut||w.minFilter!==Js&&w.minFilter!==Mi||w.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function W(P,w){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",M));const ne=w.source;let de=d.get(ne);de===void 0&&(de={},d.set(ne,de));const se=D(w);if(se!==P.__cacheKey){de[se]===void 0&&(de[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),de[se].usedTimes++;const Ue=de[P.__cacheKey];Ue!==void 0&&(de[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(w)),P.__cacheKey=se,P.__webglTexture=de[se].texture}return O}function oe(P,w,O){return Math.floor(Math.floor(P/O)/w)}function ie(P,w,O,ne){const se=P.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,O,ne,w.data);else{se.sort((_e,Ce)=>_e.start-Ce.start);let Ue=0;for(let _e=1;_e<se.length;_e++){const Ce=se[Ue],Ie=se[_e],ve=Ce.start+Ce.count,be=oe(Ie.start,w.width,4),Qe=oe(Ce.start,w.width,4);Ie.start<=ve+1&&be===Qe&&oe(Ie.start+Ie.count-1,w.width,4)===be?Ce.count=Math.max(Ce.count,Ie.start+Ie.count-Ce.start):(++Ue,se[Ue]=Ie)}se.length=Ue+1;const ge=i.getParameter(i.UNPACK_ROW_LENGTH),ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let _e=0,Ce=se.length;_e<Ce;_e++){const Ie=se[_e],ve=Math.floor(Ie.start/4),be=Math.ceil(Ie.count/4),Qe=ve%w.width,X=Math.floor(ve/w.width),Pe=be,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,Qe,X,Pe,xe,O,ne,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ge)}}function z(P,w,O){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);const de=W(P,w),se=w.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+O);const Ue=n.get(se);if(se.version!==Ue.__version||de===!0){t.activeTexture(i.TEXTURE0+O);const ge=ct.getPrimaries(ct.workingColorSpace),ue=w.colorSpace===Ln?null:ct.getPrimaries(w.colorSpace),Ge=w.colorSpace===Ln||ge===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let _e=_(w.image,!1,s.maxTextureSize);_e=Be(w,_e);const Ce=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type);let ve=x(w.internalFormat,Ce,Ie,w.colorSpace,w.isVideoTexture);B(ne,w);let be;const Qe=w.mipmaps,X=w.isVideoTexture!==!0,Pe=Ue.__version===void 0||de===!0,xe=se.dataReady,Ae=A(w,_e);if(w.isDepthTexture)ve=v(w.format===yi,w.type),Pe&&(X?t.texStorage2D(i.TEXTURE_2D,1,ve,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ve,_e.width,_e.height,0,Ce,Ie,null));else if(w.isDataTexture)if(Qe.length>0){X&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ae,ve,Qe[0].width,Qe[0].height);for(let me=0,fe=Qe.length;me<fe;me++)be=Qe[me],X?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,Ce,Ie,be.data):t.texImage2D(i.TEXTURE_2D,me,ve,be.width,be.height,0,Ce,Ie,be.data);w.generateMipmaps=!1}else X?(Pe&&t.texStorage2D(i.TEXTURE_2D,Ae,ve,_e.width,_e.height),xe&&ie(w,_e,Ce,Ie)):t.texImage2D(i.TEXTURE_2D,0,ve,_e.width,_e.height,0,Ce,Ie,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){X&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,ve,Qe[0].width,Qe[0].height,_e.depth);for(let me=0,fe=Qe.length;me<fe;me++)if(be=Qe[me],w.format!==wn)if(Ce!==null)if(X){if(xe)if(w.layerUpdates.size>0){const we=Ql(be.width,be.height,w.format,w.type);for(const Ye of w.layerUpdates){const pt=be.data.subarray(Ye*we/be.data.BYTES_PER_ELEMENT,(Ye+1)*we/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ye,be.width,be.height,1,Ce,pt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,_e.depth,Ce,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ve,be.width,be.height,_e.depth,0,be.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,_e.depth,Ce,Ie,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ve,be.width,be.height,_e.depth,0,Ce,Ie,be.data)}else{X&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ae,ve,Qe[0].width,Qe[0].height);for(let me=0,fe=Qe.length;me<fe;me++)be=Qe[me],w.format!==wn?Ce!==null?X?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,Ce,be.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ve,be.width,be.height,0,be.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,Ce,Ie,be.data):t.texImage2D(i.TEXTURE_2D,me,ve,be.width,be.height,0,Ce,Ie,be.data)}else if(w.isDataArrayTexture)if(X){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,ve,_e.width,_e.height,_e.depth),xe)if(w.layerUpdates.size>0){const me=Ql(_e.width,_e.height,w.format,w.type);for(const fe of w.layerUpdates){const we=_e.data.subarray(fe*me/_e.data.BYTES_PER_ELEMENT,(fe+1)*me/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,_e.width,_e.height,1,Ce,Ie,we)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ce,Ie,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,_e.width,_e.height,_e.depth,0,Ce,Ie,_e.data);else if(w.isData3DTexture)X?(Pe&&t.texStorage3D(i.TEXTURE_3D,Ae,ve,_e.width,_e.height,_e.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ce,Ie,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ve,_e.width,_e.height,_e.depth,0,Ce,Ie,_e.data);else if(w.isFramebufferTexture){if(Pe)if(X)t.texStorage2D(i.TEXTURE_2D,Ae,ve,_e.width,_e.height);else{let me=_e.width,fe=_e.height;for(let we=0;we<Ae;we++)t.texImage2D(i.TEXTURE_2D,we,ve,me,fe,0,Ce,Ie,null),me>>=1,fe>>=1}}else if(Qe.length>0){if(X&&Pe){const me=Se(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ae,ve,me.width,me.height)}for(let me=0,fe=Qe.length;me<fe;me++)be=Qe[me],X?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ce,Ie,be):t.texImage2D(i.TEXTURE_2D,me,ve,Ce,Ie,be);w.generateMipmaps=!1}else if(X){if(Pe){const me=Se(_e);t.texStorage2D(i.TEXTURE_2D,Ae,ve,me.width,me.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ie,_e)}else t.texImage2D(i.TEXTURE_2D,0,ve,Ce,Ie,_e);m(w)&&p(ne),Ue.__version=se.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function K(P,w,O){if(w.image.length!==6)return;const ne=W(P,w),de=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+O);const se=n.get(de);if(de.version!==se.__version||ne===!0){t.activeTexture(i.TEXTURE0+O);const Ue=ct.getPrimaries(ct.workingColorSpace),ge=w.colorSpace===Ln?null:ct.getPrimaries(w.colorSpace),ue=w.colorSpace===Ln||Ue===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Ge=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let fe=0;fe<6;fe++)!Ge&&!_e?Ce[fe]=_(w.image[fe],!0,s.maxCubemapSize):Ce[fe]=_e?w.image[fe].image:w.image[fe],Ce[fe]=Be(w,Ce[fe]);const Ie=Ce[0],ve=r.convert(w.format,w.colorSpace),be=r.convert(w.type),Qe=x(w.internalFormat,ve,be,w.colorSpace),X=w.isVideoTexture!==!0,Pe=se.__version===void 0||ne===!0,xe=de.dataReady;let Ae=A(w,Ie);B(i.TEXTURE_CUBE_MAP,w);let me;if(Ge){X&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Qe,Ie.width,Ie.height);for(let fe=0;fe<6;fe++){me=Ce[fe].mipmaps;for(let we=0;we<me.length;we++){const Ye=me[we];w.format!==wn?ve!==null?X?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,0,0,Ye.width,Ye.height,ve,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,Qe,Ye.width,Ye.height,0,Ye.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,0,0,Ye.width,Ye.height,ve,be,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,Qe,Ye.width,Ye.height,0,ve,be,Ye.data)}}}else{if(me=w.mipmaps,X&&Pe){me.length>0&&Ae++;const fe=Se(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Qe,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(_e){X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ce[fe].width,Ce[fe].height,ve,be,Ce[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Qe,Ce[fe].width,Ce[fe].height,0,ve,be,Ce[fe].data);for(let we=0;we<me.length;we++){const pt=me[we].image[fe].image;X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,0,0,pt.width,pt.height,ve,be,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,Qe,pt.width,pt.height,0,ve,be,pt.data)}}else{X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ve,be,Ce[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Qe,ve,be,Ce[fe]);for(let we=0;we<me.length;we++){const Ye=me[we];X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,0,0,ve,be,Ye.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,Qe,ve,be,Ye.image[fe])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),se.__version=de.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ce(P,w,O,ne,de,se){const Ue=r.convert(O.format,O.colorSpace),ge=r.convert(O.type),ue=x(O.internalFormat,Ue,ge,O.colorSpace),Ge=n.get(w),_e=n.get(O);if(_e.__renderTarget=w,!Ge.__hasExternalTextures){const Ce=Math.max(1,w.width>>se),Ie=Math.max(1,w.height>>se);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,se,ue,Ce,Ie,w.depth,0,Ue,ge,null):t.texImage2D(de,se,ue,Ce,Ie,0,Ue,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,de,_e.__webglTexture,0,L(w)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,de,_e.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(P,w,O){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const ne=w.depthTexture,de=ne&&ne.isDepthTexture?ne.type:null,se=v(w.stencilBuffer,de),Ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L(w),se,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,L(w),se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,P)}else{const ne=w.textures;for(let de=0;de<ne.length;de++){const se=ne[de],Ue=r.convert(se.format,se.colorSpace),ge=r.convert(se.type),ue=x(se.internalFormat,Ue,ge,se.colorSpace);Ee(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L(w),ue,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,L(w),ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(P,w,O){const ne=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=n.get(w.depthTexture);if(de.__renderTarget=w,(!de.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ne){if(de.__webglInit===void 0&&(de.__webglInit=!0,w.depthTexture.addEventListener("dispose",M)),de.__webglTexture===void 0){de.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),B(i.TEXTURE_CUBE_MAP,w.depthTexture);const Ge=r.convert(w.depthTexture.format),_e=r.convert(w.depthTexture.type);let Ce;w.depthTexture.format===qn?Ce=i.DEPTH_COMPONENT24:w.depthTexture.format===yi&&(Ce=i.DEPTH24_STENCIL8);for(let Ie=0;Ie<6;Ie++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ce,w.width,w.height,0,Ge,_e,null)}}else N(w.depthTexture,0);const se=de.__webglTexture,Ue=L(w),ge=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ue=w.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===qn)Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ge,se,0,Ue):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ge,se,0);else if(w.depthTexture.format===yi)Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ge,se,0,Ue):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ge,se,0);else throw new Error("Unknown depthTexture format")}function Te(P){const w=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const ne=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){const de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",de)};ne.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=ne}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(O)for(let ne=0;ne<6;ne++)re(w.__webglFramebuffer[ne],P,ne);else{const ne=P.texture.mipmaps;ne&&ne.length>0?re(w.__webglFramebuffer[0],P,0):re(w.__webglFramebuffer,P,0)}else if(O){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=i.createRenderbuffer(),ae(w.__webglDepthbuffer[ne],P,!1);else{const de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,se)}}else{const ne=P.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ae(w.__webglDepthbuffer,P,!1);else{const de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(P,w,O){const ne=n.get(P);w!==void 0&&ce(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Te(P)}function Ve(P){const w=P.texture,O=n.get(P),ne=n.get(w);P.addEventListener("dispose",T);const de=P.textures,se=P.isWebGLCubeRenderTarget===!0,Ue=de.length>1;if(Ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,o.memory.textures++),se){O.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[ge]=[];for(let ue=0;ue<w.mipmaps.length;ue++)O.__webglFramebuffer[ge][ue]=i.createFramebuffer()}else O.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)O.__webglFramebuffer[ge]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let ge=0,ue=de.length;ge<ue;ge++){const Ge=n.get(de[ge]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Ee(P)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ge=0;ge<de.length;ge++){const ue=de[ge];O.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ge]);const Ge=r.convert(ue.format,ue.colorSpace),_e=r.convert(ue.type),Ce=x(ue.internalFormat,Ge,_e,ue.colorSpace,P.isXRRenderTarget===!0),Ie=L(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Ce,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,O.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),B(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)ce(O.__webglFramebuffer[ge][ue],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ue);else ce(O.__webglFramebuffer[ge],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,ue=de.length;ge<ue;ge++){const Ge=de[ge],_e=n.get(Ge);let Ce=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ce=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,_e.__webglTexture),B(Ce,Ge),ce(O.__webglFramebuffer,P,Ge,i.COLOR_ATTACHMENT0+ge,Ce,0),m(Ge)&&p(Ce)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ne.__webglTexture),B(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)ce(O.__webglFramebuffer[ue],P,w,i.COLOR_ATTACHMENT0,ge,ue);else ce(O.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ge,0);m(w)&&p(ge),t.unbindTexture()}P.depthBuffer&&Te(P)}function te(P){const w=P.textures;for(let O=0,ne=w.length;O<ne;O++){const de=w[O];if(m(de)){const se=S(P),Ue=n.get(de).__webglTexture;t.bindTexture(se,Ue),p(se),t.unbindTexture()}}}const le=[],j=[];function pe(P){if(P.samples>0){if(Ee(P)===!1){const w=P.textures,O=P.width,ne=P.height;let de=i.COLOR_BUFFER_BIT;const se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(P),ge=w.length>1;if(ge)for(let Ge=0;Ge<w.length;Ge++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const ue=P.texture.mipmaps;ue&&ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ge=0;Ge<w.length;Ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ge]);const _e=n.get(w[Ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,O,ne,0,0,O,ne,de,i.NEAREST),l===!0&&(le.length=0,j.length=0,le.push(i.COLOR_ATTACHMENT0+Ge),P.depthBuffer&&P.resolveDepthBuffer===!1&&(le.push(se),j.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ge=0;Ge<w.length;Ge++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ge]);const _e=n.get(w[Ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function L(P){return Math.min(s.maxSamples,P.samples)}function Ee(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Me(P){const w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Be(P,w){const O=P.colorSpace,ne=P.format,de=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==Ti&&O!==Ln&&(ct.getTransfer(O)===ft?(ne!==wn||de!==rn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",O)),w}function Se(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=q,this.rebindTextures=We,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function a_(i,e){function t(n,s=Ln){let r;const o=ct.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===wn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===Er||n===Cr||n===Rr||n===Pr)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===aa)return r.COMPRESSED_R11_EAC;if(n===la)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ha||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===Sa||n===Ma||n===ya||n===Aa||n===ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Ta||n===Ea)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ca||n===Ra||n===Pa||n===La)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class u_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new yu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yt({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h_ extends Ci{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new u_,p={},S=t.getContextAttributes();let x=null,v=null;const A=[],M=[],T=new he;let E=null;const b=new $t;b.viewport=new Mt;const y=new $t;y.viewport=new Mt;const R=[b,y],I=new Sf;let U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=A[z];return K===void 0&&(K=new _o,A[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=A[z];return K===void 0&&(K=new _o,A[z]=K),K.getGripSpace()},this.getHand=function(z){let K=A[z];return K===void 0&&(K=new _o,A[z]=K),K.getHandSpace()};function N(z){const K=M.indexOf(z.inputSource);if(K===-1)return;const ce=A[K];ce!==void 0&&(ce.update(z.inputSource,z.frame,c||o),ce.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let z=0;z<A.length;z++){const K=M[z];K!==null&&(M[z]=null,A[z].disconnect(K))}U=null,D=null,m.reset();for(const z in p)delete p[z];e.setRenderTarget(x),f=null,d=null,h=null,s=null,v=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ae=null,re=null;S.depth&&(re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=S.stencil?yi:qn,ae=S.stencil?ks:In);const Te={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Tn(d.textureWidth,d.textureHeight,{format:wn,type:rn,depthTexture:new Vs(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Tn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(z){for(let K=0;K<z.removed.length;K++){const ce=z.removed[K],ae=M.indexOf(ce);ae>=0&&(M[ae]=null,A[ae].disconnect(ce))}for(let K=0;K<z.added.length;K++){const ce=z.added[K];let ae=M.indexOf(ce);if(ae===-1){for(let Te=0;Te<A.length;Te++)if(Te>=M.length){M.push(ce),ae=Te;break}else if(M[Te]===null){M[Te]=ce,ae=Te;break}if(ae===-1)break}const re=A[ae];re&&re.connect(ce)}}const q=new H,Y=new H;function G(z,K,ce){q.setFromMatrixPosition(K.matrixWorld),Y.setFromMatrixPosition(ce.matrixWorld);const ae=q.distanceTo(Y),re=K.projectionMatrix.elements,Te=ce.projectionMatrix.elements,We=re[14]/(re[10]-1),Ve=re[14]/(re[10]+1),te=(re[9]+1)/re[5],le=(re[9]-1)/re[5],j=(re[8]-1)/re[0],pe=(Te[8]+1)/Te[0],L=We*j,Ee=We*pe,Me=ae/(-j+pe),Be=Me*-j;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Be),z.translateZ(Me),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),re[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Se=We+Me,P=Ve+Me,w=L-Be,O=Ee+(ae-Be),ne=te*Ve/P*Se,de=le*Ve/P*Se;z.projectionMatrix.makePerspective(w,O,ne,de,Se,P),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function k(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,ce=z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),I.near=y.near=b.near=K,I.far=y.far=b.far=ce,(U!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,D=I.far),I.layers.mask=z.layers.mask|6,b.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const ae=z.parent,re=I.cameras;k(I,ae);for(let Te=0;Te<re.length;Te++)k(re[Te],ae);re.length===2?G(I,b,y):I.projectionMatrix.copy(b.projectionMatrix),B(z,I,ae)};function B(z,K,ce){ce===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(ce.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Hs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(z){return p[z]};let W=null;function oe(z,K){if(u=K.getViewerPose(c||o),g=K,u!==null){const ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ae=!1;ce.length!==I.cameras.length&&(I.cameras.length=0,ae=!0);for(let Ve=0;Ve<ce.length;Ve++){const te=ce[Ve];let le=null;if(f!==null)le=f.getViewport(te);else{const pe=h.getViewSubImage(d,te);le=pe.viewport,Ve===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let j=R[Ve];j===void 0&&(j=new $t,j.layers.enable(Ve),j.viewport=new Mt,R[Ve]=j),j.matrix.fromArray(te.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(te.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(le.x,le.y,le.width,le.height),Ve===0&&(I.matrix.copy(j.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ae===!0&&I.cameras.push(j)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Ve=h.getDepthInformation(ce[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(re&&re.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ve=0;Ve<ce.length;Ve++){const te=ce[Ve].camera;if(te){let le=p[te];le||(le=new yu,p[te]=le);const j=h.getCameraImage(te);le.sourceTexture=j}}}}for(let ce=0;ce<A.length;ce++){const ae=M[ce],re=A[ce];ae!==null&&re!==void 0&&re.update(ae,K,c||o)}W&&W(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const ie=new Iu;ie.setAnimationLoop(oe),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}}const mi=new an,d_=new st;function f_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),x=S.envMap,v=S.envMapRotation;x&&(m.envMap.value=x,mi.copy(v),mi.x*=-1,mi.y*=-1,mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(mi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const v=x.program;n.uniformBlockBinding(S,v)}function c(S,x){let v=s[S.id];v===void 0&&(g(S),v=u(S),s[S.id]=v,S.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(S,A);const M=e.render.frame;r[S.id]!==M&&(d(S),r[S.id]=M)}function u(S){const x=h();S.__bindingPointIndex=x;const v=i.createBuffer(),A=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=s[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,T=v.length;M<T;M++){const E=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,y=E.length;b<y;b++){const R=E[b];if(f(R,M,b,A)===!0){const I=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let D=0;for(let N=0;N<U.length;N++){const F=U[N],V=_(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,I+D,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,x,v,A){const M=S.value,T=x+"_"+v;if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:A[T]=M.clone(),!0;{const E=A[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(S){const x=S.uniforms;let v=0;const A=16;for(let T=0,E=x.length;T<E;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,R=b.length;y<R;y++){const I=b[y],U=Array.isArray(I.value)?I.value:[I.value];for(let D=0,N=U.length;D<N;D++){const F=U[D],V=_(F),q=v%A,Y=q%V.boundary,G=q+Y;v+=Y,G!==0&&A-G<V.storage&&(v+=A-G),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=V.storage}}}const M=v%A;return M>0&&(v+=A-M),S.__size=v,S.__cache={},this}function _(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){const x=S.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}const m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function g_(){return En===null&&(En=new sl(m_,16,16,ss,Un),En.name="DFG_LUT",En.minFilter=It,En.magFilter=It,En.wrapS=Vn,En.wrapT=Vn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class __{constructor(e={}){const{canvas:t=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const _=f,m=new Set([Ja,Ka,ja]),p=new Set([rn,In,Os,ks,qa,Ya]),S=new Uint32Array(4),x=new Int32Array(4);let v=null,A=null;const M=[],T=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let y=!1;this._outputColorSpace=zt;let R=0,I=0,U=null,D=-1,N=null;const F=new Mt,V=new Mt;let q=null;const Y=new Ze(0);let G=0,k=t.width,B=t.height,W=1,oe=null,ie=null;const z=new Mt(0,0,k,B),K=new Mt(0,0,k,B);let ce=!1;const ae=new rl;let re=!1,Te=!1;const We=new st,Ve=new H,te=new Mt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function pe(){return U===null?W:1}let L=n;function Ee(C,Z){return t.getContext(C,Z)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Va}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",lt,!1),L===null){const Z="webgl2";if(L=Ee(Z,C),L===null)throw Ee(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw at("WebGLRenderer: "+C.message),C}let Me,Be,Se,P,w,O,ne,de,se,Ue,ge,ue,Ge,_e,Ce,Ie,ve,be,Qe,X,Pe,xe,Ae,me;function fe(){Me=new g0(L),Me.init(),xe=new a_(L,Me),Be=new a0(L,Me,e,xe),Se=new r_(L,Me),Be.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),P=new x0(L),w=new Wg,O=new o_(L,Me,Se,w,Be,xe,P),ne=new c0(b),de=new m0(b),se=new Af(L),Ae=new r0(L,se),Ue=new _0(L,se,P,Ae),ge=new M0(L,Ue,se,P),Qe=new S0(L,Be,O),Ie=new l0(w),ue=new Gg(b,ne,de,Me,Be,Ae,Ie),Ge=new f_(b,w),_e=new qg,Ce=new $g(Me),be=new s0(b,ne,de,Se,ge,g,l),ve=new i_(b,ge,Be),me=new p_(L,P,Be,Se),X=new o0(L,Me,P),Pe=new v0(L,Me,P),P.programs=ue.programs,b.capabilities=Be,b.extensions=Me,b.properties=w,b.renderLists=_e,b.shadowMap=ve,b.state=Se,b.info=P}fe(),_!==rn&&(E=new A0(_,t.width,t.height,s,r));const we=new h_(b,L);this.xr=we,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const C=Me.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Me.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(k,B,!1))},this.getSize=function(C){return C.set(k,B)},this.setSize=function(C,Z,Q=!0){if(we.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,B=Z,t.width=Math.floor(C*W),t.height=Math.floor(Z*W),Q===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(k*W,B*W).floor()},this.setDrawingBufferSize=function(C,Z,Q){k=C,B=Z,W=Q,t.width=Math.floor(C*Q),t.height=Math.floor(Z*Q),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(_===rn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(z)},this.setViewport=function(C,Z,Q,ee){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,Z,Q,ee),Se.viewport(F.copy(z).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(K)},this.setScissor=function(C,Z,Q,ee){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,Z,Q,ee),Se.scissor(V.copy(K).multiplyScalar(W).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){Se.setScissorTest(ce=C)},this.setOpaqueSort=function(C){oe=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,Q=!0){let ee=0;if(C){let J=!1;if(U!==null){const Re=U.texture.format;J=m.has(Re)}if(J){const Re=U.texture.type,Fe=p.has(Re),Ne=be.getClearColor(),ke=be.getClearAlpha(),He=Ne.r,je=Ne.g,Xe=Ne.b;Fe?(S[0]=He,S[1]=je,S[2]=Xe,S[3]=ke,L.clearBufferuiv(L.COLOR,0,S)):(x[0]=He,x[1]=je,x[2]=Xe,x[3]=ke,L.clearBufferiv(L.COLOR,0,x))}else ee|=L.COLOR_BUFFER_BIT}Z&&(ee|=L.DEPTH_BUFFER_BIT),Q&&(ee|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),be.dispose(),_e.dispose(),Ce.dispose(),w.dispose(),ne.dispose(),de.dispose(),ge.dispose(),Ae.dispose(),me.dispose(),ue.dispose(),we.dispose(),we.removeEventListener("sessionstart",ai),we.removeEventListener("sessionend",li),$.stop()};function Ye(C){C.preventDefault(),yl("WebGLRenderer: Context Lost."),y=!0}function pt(){yl("WebGLRenderer: Context Restored."),y=!1;const C=P.autoReset,Z=ve.enabled,Q=ve.autoUpdate,ee=ve.needsUpdate,J=ve.type;fe(),P.autoReset=C,ve.enabled=Z,ve.autoUpdate=Q,ve.needsUpdate=ee,ve.type=J}function lt(C){at("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ht(C){const Z=C.target;Z.removeEventListener("dispose",Ht),ze(Z)}function ze(C){js(C),w.remove(C)}function js(C){const Z=w.get(C).programs;Z!==void 0&&(Z.forEach(function(Q){ue.releaseProgram(Q)}),C.isShaderMaterial&&ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,Q,ee,J,Re){Z===null&&(Z=le);const Fe=J.isMesh&&J.matrixWorld.determinant()<0,Ne=ln(C,Z,Q,ee,J);Se.setMaterial(ee,Fe);let ke=Q.index,He=1;if(ee.wireframe===!0){if(ke=Ue.getWireframeAttribute(Q),ke===void 0)return;He=2}const je=Q.drawRange,Xe=Q.attributes.position;let it=je.start*He,mt=(je.start+je.count)*He;Re!==null&&(it=Math.max(it,Re.start*He),mt=Math.min(mt,(Re.start+Re.count)*He)),ke!==null?(it=Math.max(it,0),mt=Math.min(mt,ke.count)):Xe!=null&&(it=Math.max(it,0),mt=Math.min(mt,Xe.count));const bt=mt-it;if(bt<0||bt===1/0)return;Ae.setup(J,ee,Ne,Q,ke);let wt,xt=X;if(ke!==null&&(wt=se.get(ke),xt=Pe,xt.setIndex(wt)),J.isMesh)ee.wireframe===!0?(Se.setLineWidth(ee.wireframeLinewidth*pe()),xt.setMode(L.LINES)):xt.setMode(L.TRIANGLES);else if(J.isLine){let qe=ee.linewidth;qe===void 0&&(qe=1),Se.setLineWidth(qe*pe()),J.isLineSegments?xt.setMode(L.LINES):J.isLineLoop?xt.setMode(L.LINE_LOOP):xt.setMode(L.LINE_STRIP)}else J.isPoints?xt.setMode(L.POINTS):J.isSprite&&xt.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)zs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const qe=J._multiDrawStarts,dt=J._multiDrawCounts,ut=J._multiDrawCount,en=ke?se.get(ke).bytesPerElement:1,Di=w.get(ee).currentProgram.getUniforms();for(let tn=0;tn<ut;tn++)Di.setValue(L,"_gl_DrawID",tn),xt.render(qe[tn]/en,dt[tn])}else if(J.isInstancedMesh)xt.renderInstances(it,bt,J.count);else if(Q.isInstancedBufferGeometry){const qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,dt=Math.min(Q.instanceCount,qe);xt.renderInstances(it,bt,dt)}else xt.render(it,bt)};function us(C,Z,Q){C.transparent===!0&&C.side===yn&&C.forceSinglePass===!1?(C.side=qt,C.needsUpdate=!0,Ot(C,Z,Q),C.side=ii,C.needsUpdate=!0,Ot(C,Z,Q),C.side=yn):Ot(C,Z,Q)}this.compile=function(C,Z,Q=null){Q===null&&(Q=C),A=Ce.get(Q),A.init(Z),T.push(A),Q.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),C!==Q&&C.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),A.setupLights();const ee=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Re=J.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){const Ne=Re[Fe];us(Ne,Q,J),ee.add(Ne)}else us(Re,Q,J),ee.add(Re)}),A=T.pop(),ee},this.compileAsync=function(C,Z,Q=null){const ee=this.compile(C,Z,Q);return new Promise(J=>{function Re(){if(ee.forEach(function(Fe){w.get(Fe).currentProgram.isReady()&&ee.delete(Fe)}),ee.size===0){J(C);return}setTimeout(Re,10)}Me.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Li=null;function Yr(C){Li&&Li(C)}function ai(){$.stop()}function li(){$.start()}const $=new Iu;$.setAnimationLoop(Yr),typeof self<"u"&&$.setContext(self),this.setAnimationLoop=function(C){Li=C,we.setAnimationLoop(C),C===null?$.stop():$.start()},we.addEventListener("sessionstart",ai),we.addEventListener("sessionend",li),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;const Q=we.enabled===!0&&we.isPresenting===!0,ee=E!==null&&(U===null||Q)&&E.begin(b,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(Z),Z=we.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Z,U),A=Ce.get(C,T.length),A.init(Z),T.push(A),We.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ae.setFromProjectionMatrix(We,Dn,Z.reversedDepth),Te=this.localClippingEnabled,re=Ie.init(this.clippingPlanes,Te),v=_e.get(C,M.length),v.init(),M.push(v),we.enabled===!0&&we.isPresenting===!0){const Fe=b.xr.getDepthSensingMesh();Fe!==null&&ye(Fe,Z,-1/0,b.sortObjects)}ye(C,Z,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(oe,ie),j=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,j&&be.addToRenderList(v,C),this.info.render.frame++,re===!0&&Ie.beginShadows();const J=A.state.shadowsArray;if(ve.render(J,C,Z),re===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ee&&E.hasRenderPass())===!1){const Fe=v.opaque,Ne=v.transmissive;if(A.setupLights(),Z.isArrayCamera){const ke=Z.cameras;if(Ne.length>0)for(let He=0,je=ke.length;He<je;He++){const Xe=ke[He];De(Fe,Ne,C,Xe)}j&&be.render(C);for(let He=0,je=ke.length;He<je;He++){const Xe=ke[He];Oe(v,C,Xe,Xe.viewport)}}else Ne.length>0&&De(Fe,Ne,C,Z),j&&be.render(C),Oe(v,C,Z)}U!==null&&I===0&&(O.updateMultisampleRenderTarget(U),O.updateRenderTargetMipmap(U)),ee&&E.end(b),C.isScene===!0&&C.onAfterRender(b,C,Z),Ae.resetDefaultState(),D=-1,N=null,T.pop(),T.length>0?(A=T[T.length-1],re===!0&&Ie.setGlobalState(b.clippingPlanes,A.state.camera)):A=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function ye(C,Z,Q,ee){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)A.pushLight(C),C.castShadow&&A.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ae.intersectsSprite(C)){ee&&te.setFromMatrixPosition(C.matrixWorld).applyMatrix4(We);const Fe=ge.update(C),Ne=C.material;Ne.visible&&v.push(C,Fe,Ne,Q,te.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ae.intersectsObject(C))){const Fe=ge.update(C),Ne=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),te.copy(C.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),te.copy(Fe.boundingSphere.center)),te.applyMatrix4(C.matrixWorld).applyMatrix4(We)),Array.isArray(Ne)){const ke=Fe.groups;for(let He=0,je=ke.length;He<je;He++){const Xe=ke[He],it=Ne[Xe.materialIndex];it&&it.visible&&v.push(C,Fe,it,Q,te.z,Xe)}}else Ne.visible&&v.push(C,Fe,Ne,Q,te.z,null)}}const Re=C.children;for(let Fe=0,Ne=Re.length;Fe<Ne;Fe++)ye(Re[Fe],Z,Q,ee)}function Oe(C,Z,Q,ee){const{opaque:J,transmissive:Re,transparent:Fe}=C;A.setupLightsView(Q),re===!0&&Ie.setGlobalState(b.clippingPlanes,Q),ee&&Se.viewport(F.copy(ee)),J.length>0&&ot(J,Z,Q),Re.length>0&&ot(Re,Z,Q),Fe.length>0&&ot(Fe,Z,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function De(C,Z,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ee.id]===void 0){const it=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ee.id]=new Tn(1,1,{generateMipmaps:!0,type:it?Un:rn,minFilter:Mi,samples:Be.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Re=A.state.transmissionRenderTarget[ee.id],Fe=ee.viewport||F;Re.setSize(Fe.z*b.transmissionResolutionScale,Fe.w*b.transmissionResolutionScale);const Ne=b.getRenderTarget(),ke=b.getActiveCubeFace(),He=b.getActiveMipmapLevel();b.setRenderTarget(Re),b.getClearColor(Y),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),j&&be.render(Q);const je=b.toneMapping;b.toneMapping=Nn;const Xe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),A.setupLightsView(ee),re===!0&&Ie.setGlobalState(b.clippingPlanes,ee),ot(C,Q,ee),O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re),Me.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,bt=Z.length;mt<bt;mt++){const wt=Z[mt],{object:xt,geometry:qe,material:dt,group:ut}=wt;if(dt.side===yn&&xt.layers.test(ee.layers)){const en=dt.side;dt.side=qt,dt.needsUpdate=!0,ht(xt,Q,ee,qe,dt,ut),dt.side=en,dt.needsUpdate=!0,it=!0}}it===!0&&(O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re))}b.setRenderTarget(Ne,ke,He),b.setClearColor(Y,G),Xe!==void 0&&(ee.viewport=Xe),b.toneMapping=je}function ot(C,Z,Q){const ee=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Re=C.length;J<Re;J++){const Fe=C[J],{object:Ne,geometry:ke,group:He}=Fe;let je=Fe.material;je.allowOverride===!0&&ee!==null&&(je=ee),Ne.layers.test(Q.layers)&&ht(Ne,Z,Q,ke,je,He)}}function ht(C,Z,Q,ee,J,Re){C.onBeforeRender(b,Z,Q,ee,J,Re),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(b,Z,Q,ee,C,Re),J.transparent===!0&&J.side===yn&&J.forceSinglePass===!1?(J.side=qt,J.needsUpdate=!0,b.renderBufferDirect(Q,Z,ee,J,C,Re),J.side=ii,J.needsUpdate=!0,b.renderBufferDirect(Q,Z,ee,J,C,Re),J.side=yn):b.renderBufferDirect(Q,Z,ee,J,C,Re),C.onAfterRender(b,Z,Q,ee,J,Re)}function Ot(C,Z,Q){Z.isScene!==!0&&(Z=le);const ee=w.get(C),J=A.state.lights,Re=A.state.shadowsArray,Fe=J.state.version,Ne=ue.getParameters(C,J.state,Re,Z,Q),ke=ue.getProgramCacheKey(Ne);let He=ee.programs;ee.environment=C.isMeshStandardMaterial?Z.environment:null,ee.fog=Z.fog,ee.envMap=(C.isMeshStandardMaterial?de:ne).get(C.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",Ht),He=new Map,ee.programs=He);let je=He.get(ke);if(je!==void 0){if(ee.currentProgram===je&&ee.lightsStateVersion===Fe)return vt(C,Ne),je}else Ne.uniforms=ue.getUniforms(C),C.onBeforeCompile(Ne,b),je=ue.acquireProgram(Ne,ke),He.set(ke,je),ee.uniforms=Ne.uniforms;const Xe=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=Ie.uniform),vt(C,Ne),ee.needsLights=Ks(C),ee.lightsStateVersion=Fe,ee.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.lightProbe.value=J.state.probe,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.directionalShadowMap.value=J.state.directionalShadowMap,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotShadowMap.value=J.state.spotShadowMap,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMap.value=J.state.pointShadowMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.currentProgram=je,ee.uniformsList=null,je}function Qt(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Lr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function vt(C,Z){const Q=w.get(C);Q.outputColorSpace=Z.outputColorSpace,Q.batching=Z.batching,Q.batchingColor=Z.batchingColor,Q.instancing=Z.instancing,Q.instancingColor=Z.instancingColor,Q.instancingMorph=Z.instancingMorph,Q.skinning=Z.skinning,Q.morphTargets=Z.morphTargets,Q.morphNormals=Z.morphNormals,Q.morphColors=Z.morphColors,Q.morphTargetsCount=Z.morphTargetsCount,Q.numClippingPlanes=Z.numClippingPlanes,Q.numIntersection=Z.numClipIntersection,Q.vertexAlphas=Z.vertexAlphas,Q.vertexTangents=Z.vertexTangents,Q.toneMapping=Z.toneMapping}function ln(C,Z,Q,ee,J){Z.isScene!==!0&&(Z=le),O.resetTextureUnits();const Re=Z.fog,Fe=ee.isMeshStandardMaterial?Z.environment:null,Ne=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ti,ke=(ee.isMeshStandardMaterial?de:ne).get(ee.envMap||Fe),He=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Xe=!!Q.morphAttributes.position,it=!!Q.morphAttributes.normal,mt=!!Q.morphAttributes.color;let bt=Nn;ee.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=b.toneMapping);const wt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xt=wt!==void 0?wt.length:0,qe=w.get(ee),dt=A.state.lights;if(re===!0&&(Te===!0||C!==N)){const Vt=C===N&&ee.id===D;Ie.setState(ee,C,Vt)}let ut=!1;ee.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==dt.state.version||qe.outputColorSpace!==Ne||J.isBatchedMesh&&qe.batching===!1||!J.isBatchedMesh&&qe.batching===!0||J.isBatchedMesh&&qe.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&qe.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&qe.instancing===!1||!J.isInstancedMesh&&qe.instancing===!0||J.isSkinnedMesh&&qe.skinning===!1||!J.isSkinnedMesh&&qe.skinning===!0||J.isInstancedMesh&&qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qe.instancingMorph===!1&&J.morphTexture!==null||qe.envMap!==ke||ee.fog===!0&&qe.fog!==Re||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ie.numPlanes||qe.numIntersection!==Ie.numIntersection)||qe.vertexAlphas!==He||qe.vertexTangents!==je||qe.morphTargets!==Xe||qe.morphNormals!==it||qe.morphColors!==mt||qe.toneMapping!==bt||qe.morphTargetsCount!==xt)&&(ut=!0):(ut=!0,qe.__version=ee.version);let en=qe.currentProgram;ut===!0&&(en=Ot(ee,Z,J));let Di=!1,tn=!1,hs=!1;const St=en.getUniforms(),jt=qe.uniforms;if(Se.useProgram(en.program)&&(Di=!0,tn=!0,hs=!0),ee.id!==D&&(D=ee.id,tn=!0),Di||N!==C){Se.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(L,"projectionMatrix",C.projectionMatrix),St.setValue(L,"viewMatrix",C.matrixWorldInverse);const Kt=St.map.cameraPosition;Kt!==void 0&&Kt.setValue(L,Ve.setFromMatrixPosition(C.matrixWorld)),Be.logarithmicDepthBuffer&&St.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&St.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,tn=!0,hs=!0)}if(qe.needsLights&&(dt.state.directionalShadowMap.length>0&&St.setValue(L,"directionalShadowMap",dt.state.directionalShadowMap,O),dt.state.spotShadowMap.length>0&&St.setValue(L,"spotShadowMap",dt.state.spotShadowMap,O),dt.state.pointShadowMap.length>0&&St.setValue(L,"pointShadowMap",dt.state.pointShadowMap,O)),J.isSkinnedMesh){St.setOptional(L,J,"bindMatrix"),St.setOptional(L,J,"bindMatrixInverse");const Vt=J.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),St.setValue(L,"boneTexture",Vt.boneTexture,O))}J.isBatchedMesh&&(St.setOptional(L,J,"batchingTexture"),St.setValue(L,"batchingTexture",J._matricesTexture,O),St.setOptional(L,J,"batchingIdTexture"),St.setValue(L,"batchingIdTexture",J._indirectTexture,O),St.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&St.setValue(L,"batchingColorTexture",J._colorsTexture,O));const cn=Q.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Qe.update(J,Q,en),(tn||qe.receiveShadow!==J.receiveShadow)&&(qe.receiveShadow=J.receiveShadow,St.setValue(L,"receiveShadow",J.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(jt.envMap.value=ke,jt.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&Z.environment!==null&&(jt.envMapIntensity.value=Z.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=g_()),tn&&(St.setValue(L,"toneMappingExposure",b.toneMappingExposure),qe.needsLights&&Zn(jt,hs),Re&&ee.fog===!0&&Ge.refreshFogUniforms(jt,Re),Ge.refreshMaterialUniforms(jt,ee,W,B,A.state.transmissionRenderTarget[C.id]),Lr.upload(L,Qt(qe),jt,O)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Lr.upload(L,Qt(qe),jt,O),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&St.setValue(L,"center",J.center),St.setValue(L,"modelViewMatrix",J.modelViewMatrix),St.setValue(L,"normalMatrix",J.normalMatrix),St.setValue(L,"modelMatrix",J.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Vt=ee.uniformsGroups;for(let Kt=0,Zr=Vt.length;Kt<Zr;Kt++){const ci=Vt[Kt];me.update(ci,en),me.bind(ci,en)}}return en}function Zn(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Ks(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,Z,Q){const ee=w.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),w.get(C.texture).__webglTexture=Z,w.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){const Q=w.get(C);Q.__webglFramebuffer=Z,Q.__useDefaultFramebuffer=Z===void 0};const mn=L.createFramebuffer();this.setRenderTarget=function(C,Z=0,Q=0){U=C,R=Z,I=Q;let ee=null,J=!1,Re=!1;if(C){const Ne=w.get(C);if(Ne.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(L.FRAMEBUFFER,Ne.__webglFramebuffer),F.copy(C.viewport),V.copy(C.scissor),q=C.scissorTest,Se.viewport(F),Se.scissor(V),Se.setScissorTest(q),D=-1;return}else if(Ne.__webglFramebuffer===void 0)O.setupRenderTarget(C);else if(Ne.__hasExternalTextures)O.rebindTextures(C,w.get(C.texture).__webglTexture,w.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const je=C.depthTexture;if(Ne.__boundDepthTexture!==je){if(je!==null&&w.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(C)}}const ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Re=!0);const He=w.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[Z])?ee=He[Z][Q]:ee=He[Z],J=!0):C.samples>0&&O.useMultisampledRTT(C)===!1?ee=w.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?ee=He[Q]:ee=He,F.copy(C.viewport),V.copy(C.scissor),q=C.scissorTest}else F.copy(z).multiplyScalar(W).floor(),V.copy(K).multiplyScalar(W).floor(),q=ce;if(Q!==0&&(ee=mn),Se.bindFramebuffer(L.FRAMEBUFFER,ee)&&Se.drawBuffers(C,ee),Se.viewport(F),Se.scissor(V),Se.setScissorTest(q),J){const Ne=w.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ne.__webglTexture,Q)}else if(Re){const Ne=Z;for(let ke=0;ke<C.textures.length;ke++){const He=w.get(C.textures[ke]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ke,He.__webglTexture,Q,Ne)}}else if(C!==null&&Q!==0){const Ne=w.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,Q)}D=-1},this.readRenderTargetPixels=function(C,Z,Q,ee,J,Re,Fe,Ne=0){if(!(C&&C.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=w.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(ke=ke[Fe]),ke){Se.bindFramebuffer(L.FRAMEBUFFER,ke);try{const He=C.textures[Ne],je=He.format,Xe=He.type;if(!Be.textureFormatReadable(je)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Xe)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ee&&Q>=0&&Q<=C.height-J&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ne),L.readPixels(Z,Q,ee,J,xe.convert(je),xe.convert(Xe),Re))}finally{const He=U!==null?w.get(U).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,Z,Q,ee,J,Re,Fe,Ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=w.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(ke=ke[Fe]),ke)if(Z>=0&&Z<=C.width-ee&&Q>=0&&Q<=C.height-J){Se.bindFramebuffer(L.FRAMEBUFFER,ke);const He=C.textures[Ne],je=He.format,Xe=He.type;if(!Be.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,Re.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ne),L.readPixels(Z,Q,ee,J,xe.convert(je),xe.convert(Xe),0);const mt=U!==null?w.get(U).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,mt);const bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Uh(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Re),L.deleteBuffer(it),L.deleteSync(bt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,Q=0){const ee=Math.pow(2,-Q),J=Math.floor(C.image.width*ee),Re=Math.floor(C.image.height*ee),Fe=Z!==null?Z.x:0,Ne=Z!==null?Z.y:0;O.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Fe,Ne,J,Re),Se.unbindTexture()};const Je=L.createFramebuffer(),gn=L.createFramebuffer();this.copyTextureToTexture=function(C,Z,Q=null,ee=null,J=0,Re=null){Re===null&&(J!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=J,J=0):Re=0);let Fe,Ne,ke,He,je,Xe,it,mt,bt;const wt=C.isCompressedTexture?C.mipmaps[Re]:C.image;if(Q!==null)Fe=Q.max.x-Q.min.x,Ne=Q.max.y-Q.min.y,ke=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,je=Q.min.y,Xe=Q.isBox3?Q.min.z:0;else{const cn=Math.pow(2,-J);Fe=Math.floor(wt.width*cn),Ne=Math.floor(wt.height*cn),C.isDataArrayTexture?ke=wt.depth:C.isData3DTexture?ke=Math.floor(wt.depth*cn):ke=1,He=0,je=0,Xe=0}ee!==null?(it=ee.x,mt=ee.y,bt=ee.z):(it=0,mt=0,bt=0);const xt=xe.convert(Z.format),qe=xe.convert(Z.type);let dt;Z.isData3DTexture?(O.setTexture3D(Z,0),dt=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(O.setTexture2DArray(Z,0),dt=L.TEXTURE_2D_ARRAY):(O.setTexture2D(Z,0),dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);const ut=L.getParameter(L.UNPACK_ROW_LENGTH),en=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Di=L.getParameter(L.UNPACK_SKIP_PIXELS),tn=L.getParameter(L.UNPACK_SKIP_ROWS),hs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,wt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,He),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);const St=C.isDataArrayTexture||C.isData3DTexture,jt=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const cn=w.get(C),Vt=w.get(Z),Kt=w.get(cn.__renderTarget),Zr=w.get(Vt.__renderTarget);Se.bindFramebuffer(L.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer);for(let ci=0;ci<ke;ci++)St&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,w.get(C).__webglTexture,J,Xe+ci),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,w.get(Z).__webglTexture,Re,bt+ci)),L.blitFramebuffer(He,je,Fe,Ne,it,mt,Fe,Ne,L.DEPTH_BUFFER_BIT,L.NEAREST);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||w.has(C)){const cn=w.get(C),Vt=w.get(Z);Se.bindFramebuffer(L.READ_FRAMEBUFFER,Je),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,gn);for(let Kt=0;Kt<ke;Kt++)St?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,cn.__webglTexture,J,Xe+Kt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,cn.__webglTexture,J),jt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.__webglTexture,Re,bt+Kt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vt.__webglTexture,Re),J!==0?L.blitFramebuffer(He,je,Fe,Ne,it,mt,Fe,Ne,L.COLOR_BUFFER_BIT,L.NEAREST):jt?L.copyTexSubImage3D(dt,Re,it,mt,bt+Kt,He,je,Fe,Ne):L.copyTexSubImage2D(dt,Re,it,mt,He,je,Fe,Ne);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else jt?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(dt,Re,it,mt,bt,Fe,Ne,ke,xt,qe,wt.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(dt,Re,it,mt,bt,Fe,Ne,ke,xt,wt.data):L.texSubImage3D(dt,Re,it,mt,bt,Fe,Ne,ke,xt,qe,wt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Re,it,mt,Fe,Ne,xt,qe,wt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Re,it,mt,wt.width,wt.height,xt,wt.data):L.texSubImage2D(L.TEXTURE_2D,Re,it,mt,Fe,Ne,xt,qe,wt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,en),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Di),L.pixelStorei(L.UNPACK_SKIP_ROWS,tn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,hs),Re===0&&Z.generateMipmaps&&L.generateMipmap(dt),Se.unbindTexture()},this.initRenderTarget=function(C){w.get(C).__webglFramebuffer===void 0&&O.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?O.setTextureCube(C,0):C.isData3DTexture?O.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?O.setTexture2DArray(C,0):O.setTexture2D(C,0),Se.unbindTexture()},this.resetState=function(){R=0,I=0,U=null,Se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}class Xr extends $e{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new $t;const n=this,s=t.color!==void 0?new Ze(t.color):new Ze(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||Xr.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Rn,h=new H,d=new H,f=new H,g=new st,_=new H(0,0,-1),m=new Mt,p=new H,S=new H,x=new Mt,v=new st,A=this.camera,M=new Tn(r,o,{samples:c,type:Un}),T=new Yt({name:l.name!==void 0?l.name:"unspecified",uniforms:gu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=v,this.material=T,this.onBeforeRender=function(E,b,y){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(y.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),S.subVectors(d,_),S.reflect(h).negate(),S.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(h),A.lookAt(S),A.far=y.far,A.updateMatrixWorld(),A.projectionMatrix.copy(y.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const I=A.projectionMatrix;x.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],x.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],x.z=-1,x.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(x)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,n.visible=!1;const U=E.getRenderTarget(),D=E.xr.enabled,N=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(M),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(b,A),E.xr.enabled=D,E.shadowMap.autoUpdate=N,E.setRenderTarget(U);const F=y.viewport;F!==void 0&&E.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}}Xr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function v_(i){i.traverse(a=>a.layers.enable(1));const e=new Xr(new Zt(120,120),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.001,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:new st},color:{value:new Ze}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec2 ground;
        void main(){
          ground=position.xy;
          projected=textureMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec4 projected;
        varying vec2 ground;
        void main(){
          vec2 uv=projected.xy/projected.w;
          float distanceFromBase=length(ground*vec2(.75,1.));
          float fade=exp(-.12*distanceFromBase);
          vec2 stepUV=vec2(.0015+.003*(1.-fade));
          vec4 sampleColor=vec4(0.);
          for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
            float weight=float((2-abs(x))*(2-abs(y)))/16.;
            sampleColor+=texture2D(tDiffuse,uv+vec2(float(x),float(y))*stepUV)*weight;
          }
          gl_FragColor=vec4(sampleColor.rgb/max(.001,sampleColor.a),sampleColor.a*.35*fade);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}});e.camera.layers.set(1);const t=e.material;t.transparent=!0,t.depthWrite=!1,e.rotation.x=-Math.PI/2,e.renderOrder=-2;const n=e.onBeforeRender.bind(e),s=new st,r=new st;let o=!0;return e.onBeforeRender=(...a)=>{const l=a[2];!o&&s.equals(l.matrixWorld)&&r.equals(l.projectionMatrix)||(n(...a),s.copy(l.matrixWorld),r.copy(l.projectionMatrix),o=!1)},{mirror:e,invalidate(){o=!0}}}const yc=`varying float energy,seed,note,tilt;\r
varying float glint;\r
#ifdef WATER_SURFACE\r
  varying vec2 surfaceCoord;\r
#endif\r
#ifdef NOTE_QUAD\r
  varying vec2 noteUv;\r
  varying float entryFade;\r
  uniform sampler2D noteAtlas;\r
#endif\r
uniform float theme;\r
uniform vec3 lightHue,darkHue;\r
void main(){\r
  #ifdef NOTE_QUAD\r
    float index=floor(note+.5)-1.;\r
    vec2 cell=vec2(mod(index,10.),floor(index/10.));\r
    float ink=texture2D(noteAtlas,(cell+noteUv)/vec2(10.,8.)).r;\r
    vec3 hue=mix(lightHue,darkHue,theme);\r
    gl_FragColor=vec4(hue,ink*.83*entryFade);\r
  #elif defined(WATER_SURFACE)\r
    vec2 edge=min(surfaceCoord,1.-surfaceCoord);\r
    float fade=smoothstep(0.,.14,edge.y)*smoothstep(0.,.04,edge.x);\r
    vec3 hue=mix(lightHue,darkHue,theme);\r
    vec3 reflected=mix(hue*.74,vec3(.92,.98,1.),glint*.78);\r
    gl_FragColor=vec4(reflected,fade*(.11+.30*glint));\r
  #else\r
  float r=length(gl_PointCoord*2.-1.);\r
  if(r>=1.)discard;\r
  vec3 hue=mix(lightHue,darkHue,theme);\r
  float halo=exp(-4.*r*r)*(1.-smoothstep(.72,1.,r));\r
  float core=1.-smoothstep(.05,.38,r);\r
  float bright=smoothstep(.89,1.,seed);\r
  vec3 color=mix(hue,vec3(.97,1.,1.),core*(.15+.53*bright+.32*glint));\r
  gl_FragColor=vec4(color,(halo*.55+core*.43)*energy);\r
  #endif\r
}\r
`,Ac=`uniform float time,aspect,pixelRatio,layer,variants;\r
uniform vec4 bend;\r
uniform float clock;\r
uniform vec3 impacts[4];\r
uniform mat4 rotation;\r
#ifdef NOTE_QUAD\r
  attribute float glyph;\r
  attribute vec2 corner;\r
  uniform float viewportHeight;\r
  varying vec2 noteUv;\r
  varying float entryFade;\r
#endif\r
varying float energy,seed,note,tilt;\r
varying float glint;\r
#ifdef WATER_SURFACE\r
  varying vec2 surfaceCoord;\r
#endif\r
// Sum directional swells and their height gradients for coherent lighting.\r
void swell(vec2 p, vec2 direction, float frequency, float amplitude, float offset,\r
           inout vec3 displacement, inout vec2 slope) {\r
  float angle=dot(p,direction)*frequency-time*sqrt(1.8*frequency)+offset;\r
  displacement.xz+=direction*(.55*amplitude*cos(angle));\r
  displacement.y+=amplitude*sin(angle);\r
  slope+=direction*(amplitude*frequency*cos(angle));\r
}\r
void main(){\r
  seed=position.z;\r
  note=0.;\r
  // Travel along the strand independently of its slow shape changes.\r
  float t=.65*sin(time*.13);\r
  float flowRate=mix(.062,.047,layer);\r
  float travel=time*flowRate;\r
  float progress=position.x+travel*(.92+.16*seed);\r
  #ifdef NOTE_QUAD\r
    note=1.+mod(glyph-1.+floor(progress),variants);\r
    entryFade=smoothstep(0.,.045,min(fract(progress),1.-fract(progress)));\r
  #endif\r
  float x=(fract(progress)-.5)*2.8;\r
  #ifdef WATER_SURFACE\r
    // The continuous mesh stays in place while the particles drift over it.\r
    x=(position.x-.5)*2.8;\r
    surfaceCoord=position.xy;\r
  #endif\r
  float u=x*clamp(aspect,.8,2.2);\r
  float v=position.y*2.-1.;\r
  float phase=u*bend.z+t+bend.x+.32*sin(u*.79+time*.087+bend.y);\r
  vec2 patchCoord=vec2(x*aspect,v*.55);\r
  vec3 displacement=vec3(0.);\r
  vec2 slope=vec2(0.);\r
  swell(patchCoord,vec2(.94,.342),3.3,.082,bend.x,displacement,slope);\r
  swell(patchCoord,vec2(-.6,.8),6.4,.044,bend.y,displacement,slope);\r
  swell(patchCoord,vec2(.42,-.908),14.,.015,bend.x+bend.y,displacement,slope);\r
  swell(patchCoord,vec2(.8,.6),28.,.005,bend.y,displacement,slope);\r
  x+=displacement.x/aspect;\r
  float y=.14*sin(phase)+.06*sin(bend.w*u-.6*t+bend.y)-.12+layer*.09\r
    -patchCoord.y*.23+displacement.y;\r
  float z=patchCoord.y+displacement.z+layer*.12;\r
  vec3 normal=normalize(mat3(rotation)*vec3(-slope.x,1.,.23-slope.y));\r
  glint=pow(max(dot(normal,normalize(vec3(-.24,.88,.41))),0.),24.);\r
  tilt=.35*atan(slope.x);\r
  if(note>.5){\r
    float bob=time*mix(1.55,2.35,seed)+6.283*position.x;\r
    float sway=time*mix(.85,1.4,seed)+6.283*seed;\r
    y+=(.025+.014*seed)*sin(bob);\r
    x+=.014*sin(sway)/max(aspect,.6);\r
    tilt+=.16*cos(bob)+.07*sin(sway);\r
  }\r
  vec3 rotated=mat3(rotation)*vec3(x*aspect,y,z);\r
  float w=1.-.18*tanh(rotated.z);\r
  gl_Position=vec4(rotated.x/aspect,rotated.y,w*.99999,w);\r
  vec2 screenCenter=gl_Position.xy/w;\r
  float response=0.;\r
  for(int i=0;i<4;i++){\r
    float age=(clock-impacts[i].z)*.5;\r
    if(age>=0. && age<1.8){\r
      vec2 delta=(screenCenter-impacts[i].xy)*vec2(aspect,1.);\r
      float radius=length(delta);\r
      float front=(radius-age*.43)/.09;\r
      float envelope=exp(-front*front)*smoothstep(0.,.07,age)*(1.-smoothstep(.15,1.8,age));\r
      float crest=envelope*cos(front*2.4);\r
      gl_Position.xy+=w*.058*crest*delta/(.025+radius)/vec2(aspect,1.);\r
      response+=envelope;\r
    }\r
  }\r
  float pulse=pow(.5+.5*cos((x-2.8*travel)*4.5+v*.8),7.);\r
  energy=.26+.32*seed+.42*pulse+.35*min(response,1.);\r
  float beacon=smoothstep(.974,1.,seed);\r
  gl_PointSize=pixelRatio*(2.8+seed*2.8+beacon*(6.+5.*pulse))/w;\r
  #ifdef NOTE_QUAD\r
    vec2 offset=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*corner;\r
    gl_Position.xy+=offset*(32.+6.*seed)*w/viewportHeight/vec2(aspect,1.);\r
    noteUv=vec2(corner.x,-corner.y)*.5+.5;\r
  #endif\r
\r
}\r
`,Ss=[[1668818,6600182],[166097,5227511],[38823,5099745],[31083,5093036],[3706428,8505220],[6856504,11457921],[11514923,14477173],[16498733,16773494],[16752640,16766287],[16088064,16758605],[15092249,16747109],[13840175,15037299],[12720219,15753874],[8069026,12216520],[5320104,9795021],[3162015,7964363]].map(i=>i.map(e=>new Ze(e)));function x_(i){const e={value:1},t={value:0},n={value:1},s={value:1},r={value:new st},o={value:0},a={value:0},l={value:Array.from({length:4},()=>new H(0,0,-10))};let c=0,u=0,h=1;function d(M,T,E){for(const b of f)b.fromLight.copy(b.lightHue.value),b.fromDark.copy(b.darkHue.value);if(u=(u+5)%Ss.length,h=E?1:0,E){g(0);return}l.value[c].set(M,T,a.value),c=(c+1)%l.value.length}const f=[0,12].map(M=>({offset:M,lightHue:{value:new Ze},darkHue:{value:new Ze},fromLight:new Ze,fromDark:new Ze}));function g(M){a.value+=M;const T=a.value/24+u;h=Math.min(1,h+M/1.6);const E=1-_t.smoothstep(h,0,1),b=_t.smoothstep(T%1,0,1);for(const{offset:y,lightHue:R,darkHue:I,fromLight:U,fromDark:D}of f){const N=(Math.floor(T)+y)%Ss.length,F=Ss[N],V=Ss[(N+1)%Ss.length];R.value.lerpColors(F[0],V[0],b).convertLinearToSRGB().lerp(U,E),I.value.lerpColors(F[1],V[1],b).convertLinearToSRGB().lerp(D,E)}}g(0);const _=new ti,m=Math.random,p=74,S=new pf().load(new URL("/ipod/assets/music-notes-B852g1zj.png",import.meta.url).href,i,void 0,i);S.flipY=!1;const x=Math.floor(m()*p);for(let M=0;M<2;M++){const T=M===0?4800:3200,E=M===0?8:6,b=new Float32Array((T+E)*3),y=new Float32Array(T+E);for(let ie=0;ie<T+E;ie++){b[ie*3]=ie<T?m():(ie-T+.35*M)/E;const z=Math.floor(m()*18);b[ie*3+1]=(z+.5+(m()-.5)*.65)/18,b[ie*3+2]=m(),ie>=T&&(y[ie]=1+(x+(ie-T)*17+M*9)%p)}const R=new Ct;R.setAttribute("position",new pn(b.subarray(0,T*3),3));const I=new Yt({transparent:!0,depthWrite:!1,uniforms:{time:t,aspect:n,viewportHeight:s,rotation:r,theme:o,noteAtlas:{value:S},variants:{value:p},pixelRatio:e,layer:{value:M},clock:a,impacts:l,lightHue:f[M].lightHue,darkHue:f[M].darkHue,bend:{value:new Mt(m()*6.28,m()*6.28,1.1+m()*.8,1.9+m()*.9)}},vertexShader:Ac,fragmentShader:yc}),U=new wd(R,I);U.frustumCulled=!1,U.renderOrder=-100+M,_.add(U);const D=new Zt(1,1,128,16).translate(.5,.5,0),N=new Yt({uniforms:I.uniforms,defines:{WATER_SURFACE:1},vertexShader:Ac,fragmentShader:yc,side:yn,forceSinglePass:!0,transparent:!0,depthWrite:!1}),F=new $e(D,N);F.frustumCulled=!1,F.renderOrder=-102+M,_.add(F);const V=[],q=[],Y=[],G=[];for(let ie=0;ie<E;ie++){const z=T+ie;for(const[ce,ae]of[[-1,-1],[1,-1],[1,1],[-1,1]])V.push(b[z*3],b[z*3+1],b[z*3+2]),q.push(ce,ae),Y.push(y[z]);const K=ie*4;G.push(K,K+1,K+2,K,K+2,K+3)}const k=new Ct;k.setAttribute("position",new rt(V,3)),k.setAttribute("corner",new rt(q,2)),k.setAttribute("glyph",new rt(Y,1)),k.setIndex(G);const B=f[1-M],W=new Yt({uniforms:{...I.uniforms,lightHue:B.lightHue,darkHue:B.darkHue},defines:{NOTE_QUAD:1},vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,transparent:!0,depthWrite:!1}),oe=new $e(k,W);oe.frustumCulled=!1,oe.renderOrder=-90+M,_.add(oe)}const v=new Ze;function A(M){const{lightHue:T,darkHue:E}=f[M];return"#"+v.lerpColors(T.value,E.value,o.value).getHexString(Ti)}return{group:_,time:t,aspect:n,viewportHeight:s,pixelRatio:e,theme:o,rotation:r,advance:g,ripple:d,displayHue:A}}class S_{position;touched=!1;lastScroll=0;direction=0;velocity=0;lift(){this.touched=!1}reset(){this.position=void 0,this.direction=this.velocity=0,this.lift()}sample(e,t){const n=(Math.round(e*48/Math.PI)+120)%96,s=Math.round(t*1e3),r=s-this.lastScroll;if(!this.touched&&r>15e4&&this.reset(),this.touched=!0,this.position===void 0)return this.position=n,0;let o=n-this.position;if(o>48&&(o-=96),o<-48&&(o+=96),Math.abs(o)<4)return 0;const a=Math.sign(o),l=r>0?Math.floor(1e6*Math.abs(o)/r):0,c=Math.floor(l*360/96);this.velocity=Math.min(16777215,Math.floor((15*this.velocity+c)/16)),(a!==this.direction||r>25e4)&&(this.velocity=0),this.direction=a,this.position=n,this.lastScroll=s;const u=Math.floor(65536/270)*this.velocity>>>12,h=Math.imul(u,u),d=Math.imul(h,h)+32768>>>16;return a*Math.max(1,d)}}function M_(i,e,t,n){const{wheel:s,model:r}=t,o=new Nu,a=new st,l=new Ys,c=new he,u=new H,h=new Rn(new H(0,0,1),-s.z);function d(B,W){return c.set((B.clientX-W.left)/W.width*2-1,1-(B.clientY-W.top)/W.height*2),o.setFromCamera(c,e),l.copy(o.ray).applyMatrix4(a),l.direction.z>=0||!l.intersectPlane(h,u)?!1:(u.y-=s.y,!0)}let f=null,g=!1,_=!1,m=null;const p=new S_,S=new he,x=new he;let v,A,M=!1;function T(){M=!0,Math.abs(x.x)>=Math.abs(x.y)?t.pressWheel(Math.sign(x.x),0):t.pressWheel(0,Math.sign(x.y))}function E(B){clearTimeout(A),t.releaseWheel(B),M=!1}let b=!1,y=!1;function R(){t.asleep||(v=window.setTimeout(()=>{b=!0,t.sleep()},1500))}let I=!1,U,D;function N(B){v=window.setTimeout(()=>{D=t.startScan(B),b=!!D},420)}function F(){clearTimeout(v),D?.(),D=void 0,b=!1}function V(){F(),t.setCenterPressed(!0);const B=t.centerHoldAction();return B?(v=window.setTimeout(()=>{b=!0,B()},650),!0):!1}i.addEventListener("keydown",B=>{if(B.key===" "){if(B.preventDefault(),B.stopImmediatePropagation(),B.repeat||y||I||U||f!==null)return;y=!0,t.pressWheel(0,-1),R();return}if(y){B.preventDefault(),B.stopImmediatePropagation();return}if((B.key==="ArrowLeft"||B.key==="ArrowRight")&&(t.canScan||U)){if(B.preventDefault(),B.stopImmediatePropagation(),B.repeat||U||I||f!==null)return;U=B.key;const W=B.key==="ArrowRight"?1:-1;t.pressWheel(W,0),N(W);return}B.key!=="Enter"||U||(B.preventDefault(),!(B.repeat||I||f!==null)&&(V()?I=!0:t.select()))}),i.addEventListener("keyup",B=>{if(B.key===" "&&y){y=!1;const W=b;F(),E(!1),W||t.togglePlayback();return}if(B.key===U){const W=b;U=void 0,F(),E(!1),W||t.skip(B.key==="ArrowRight"?1:-1);return}B.key!=="Enter"||f!==null||(t.setCenterPressed(!1),I&&(I=!1,b||t.select(),F()))});function q(){p.reset(),m=null,E(!0),t.setCenterPressed(!1),f=null,y=!1,U=void 0,I=!1,F()}i.addEventListener("blur",q),window.addEventListener("blur",q);function Y(){_=!0,t.setCenterPressed(!1),E(!0),F()}function G(B){const W=Math.atan2(-u.y,u.x),oe=p.sample(W,B.timeStamp),ie=m===null?0:W-m;if(m=W,!_&&(oe||Math.hypot(B.clientX-S.x,B.clientY-S.y)>4)&&Y(),!_)return;const z=Math.atan2(Math.sin(ie),Math.cos(ie)),K=t.turnGameWheel(z,oe!==0);oe&&!K&&t.step(Math.sign(oe),Math.abs(oe))}i.addEventListener("pointerdown",B=>{if(f!==null||y||I||U){B.stopImmediatePropagation();return}if(g=!1,!!B.isPrimary&&(a.copy(r.matrixWorld).invert(),!(!d(B,i.getBoundingClientRect())||Math.hypot(u.x,u.y)>s.radius)&&(B.stopImmediatePropagation(),B.button===0)))if(n(),i.focus({preventScroll:!0}),f=B.pointerId,i.setPointerCapture(f),g=!0,S.set(B.clientX,B.clientY),x.set(u.x,u.y),_=!1,m=null,x.length()<s.centerRadius)V();else{if(G(B),_)return;A=window.setTimeout(T,65),t.canScan&&Math.abs(x.x)>Math.abs(x.y)?N(Math.sign(x.x)):x.y<-Math.abs(x.x)&&R()}},!0),i.addEventListener("pointermove",B=>{if(B.pointerId!==f)return;B.stopImmediatePropagation();const W=B.getCoalescedEvents?.(),oe=i.getBoundingClientRect();a.copy(r.matrixWorld).invert();for(const ie of W?.length?W:[B]){const z=d(ie,oe)?Math.hypot(u.x,u.y):1/0;z>=s.centerRadius&&z<=s.radius?G(ie):(p.lift(),m=null,!_&&Math.hypot(ie.clientX-S.x,ie.clientY-S.y)>4&&Y())}},!0),i.addEventListener("pointerup",B=>{if(B.pointerId!==f)return;B.stopImmediatePropagation(),f=null,p.lift(),t.setCenterPressed(!1);const W=b;if(F(),W||_||Math.hypot(B.clientX-S.x,B.clientY-S.y)>4){E(!0);return}x.length()>=s.centerRadius&&!M&&T(),E(!1),x.length()<s.centerRadius?t.select():x.y>Math.abs(x.x)?t.back():x.x<-Math.abs(x.y)?t.skip(-1):x.x>=Math.abs(x.y)?t.skip(1):t.togglePlayback()},!0);function k(B){B.pointerId===f&&q()}i.addEventListener("lostpointercapture",k),i.addEventListener("pointercancel",k,!0),i.addEventListener("click",B=>{g&&(B.stopImmediatePropagation(),g=!1)},!0)}const bc={type:"change"},fl={type:"start"},Bu={type:"end"},Ar=new Ys,wc=new Rn,y_=Math.cos(70*_t.DEG2RAD),Rt=new H,Jt=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Po=1e-6;class A_ extends Mf{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:$i.ROTATE,TWO:$i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Yn,this._lastTargetPosition=new H,this._quat=new Yn().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kr,this._sphericalDelta=new kr,this._scale=1,this._panOffset=new H,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new H,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=w_.bind(this),this._onPointerDown=b_.bind(this),this._onPointerUp=T_.bind(this),this._onContextMenu=N_.bind(this),this._onMouseWheel=R_.bind(this),this._onKeyDown=P_.bind(this),this._onTouchStart=L_.bind(this),this._onTouchMove=D_.bind(this),this._onMouseDown=E_.bind(this),this._onMouseMove=C_.bind(this),this._interceptControlDown=I_.bind(this),this._interceptControlUp=U_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bc),this.update(),this.state=gt.NONE}update(e=null){const t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Jt:n>Math.PI&&(n-=Jt),s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Rt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ar.origin.copy(this.object.position),Ar.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ar.direction))<y_?this.object.lookAt(this.target):(wc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ar.intersectPlane(wc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Po||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Po||this._lastTargetPosition.distanceToSquared(this.target)>Po?(this.dispatchEvent(bc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function b_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function w_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function T_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bu),this.state=gt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function E_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case Qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case Qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(fl)}function C_(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function R_(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(fl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bu))}function P_(i){this.enabled!==!1&&this._handleKeyDown(i)}function L_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $i.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case $i.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case $i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case $i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(fl)}function D_(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function N_(i){this.enabled!==!1&&i.preventDefault()}function I_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function F_(i,e,t,n){const s=new he,r=new he,o=new kr;let a=!1,l=0;function c(){a=!1,s.set(0,0)}i.addEventListener("start",()=>{c(),a=!0,r.set(i.getAzimuthalAngle(),i.getPolarAngle()),l=performance.now()}),i.addEventListener("change",()=>{if(!a)return;const h=i.getAzimuthalAngle(),d=i.getPolarAngle(),f=performance.now(),g=Math.max((f-l)/1e3,.004),_=-Math.expm1(-g/.035),m=h-r.x;s.x=_t.lerp(s.x,Math.atan2(Math.sin(m),Math.cos(m))/g,_),s.y=_t.lerp(s.y,(d-r.y)/g,_),r.set(h,d),l=f}),i.addEventListener("end",()=>{a=!1;const h=(performance.now()-l)/1e3;if(n.matches||h>=.12)return c();s.multiplyScalar(Math.exp(-h/.055)).clampLength(0,5)}),t.addEventListener("pointercancel",c,!0),window.addEventListener("blur",c);function u(h){if(a||s.lengthSq()===0)return;if(n.matches||s.length()<.08)return c();const d=.16,f=Math.exp(-h/d),g=d*(1-f);o.set(i.getDistance(),i.getPolarAngle()+s.y*g,i.getAzimuthalAngle()+s.x*g),o.phi=_t.clamp(o.phi,i.minPolarAngle,i.maxPolarAngle),o.makeSafe(),e.position.setFromSpherical(o).add(i.target),s.multiplyScalar(f),i.update()}return{stop:c,update:u}}function O_(i,e,t,n,s,r,o){const a=e.position.z,l=e.clone(),c=new A_(l,i);c.enableDamping=!1,c.minDistance=8,c.maxDistance=40,c.update();const u=F_(c,l,i,r),h=new H,d=new H,f=new st;c.addEventListener("change",()=>{t.quaternion.copy(l.quaternion).invert(),d.subVectors(c.target,h).applyQuaternion(t.quaternion),h.copy(c.target),e.position.x+=d.x,e.position.y+=d.y,e.position.z=c.getDistance();const T=f.makeRotationFromQuaternion(t.quaternion).elements;n.scale.set(Math.hypot(6.1*T[0],10.4*T[4],1.1*T[8])/6.1,Math.hypot(3*T[2],5*T[6],1.7*T[10])/1.7,1),t.updateMatrixWorld(!0),e.updateMatrixWorld(),o()});const g=new an(0,0,0,"YXZ"),_=new an(0,0,0,"YXZ"),m=new Yn,p=new Yn;let S=0,x=0;const v=new kr;let A;document.getElementById("reset-view").onclick=()=>{if(A)return;u.stop();const T=performance.now(),E=c.getDistance(),b=c.getAzimuthalAngle(),y=c.getPolarAngle(),R=c.target.clone(),I=e.position.clone(),U=x;c.enabled=!1,A=D=>{const N=r.matches?1:_t.clamp((D-T)/750,0,1),F=1-_t.smootherstep(N,0,1);c.target.copy(R).multiplyScalar(F),v.set(_t.lerp(a,E,F),_t.lerp(Math.PI/2,y,F),b*F),l.position.setFromSpherical(v).add(c.target),c.update(),e.position.set(I.x*F,I.y*F,v.radius),h.copy(c.target),x=U*F,S=c.getAzimuthalAngle(),o(),N===1&&(c.enabled=!0,A=void 0)},A(T)};function M(T,E){A?A(T):u.update(E),g.setFromQuaternion(l.quaternion,"YXZ");const b=g.y-S;x+=Math.atan2(Math.sin(b),Math.cos(b)),S=g.y,_.set(g.x*.32,.6*Math.tanh(x*.55),g.z*.32,"YXZ"),m.setFromEuler(_).invert(),p.slerp(m,r.matches?1:1-Math.exp(-E/.44)),s.makeRotationFromQuaternion(p)}return{gestureCamera:l,update:M,stop:()=>{u.stop(),A=void 0,c.enabled=!0}}}const Ms=new H;function hn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ms.copy(e),Ms[n]=0,Ms.normalize();const c=.5*o/(o+a),u=1-Ms.angleTo(i)/l;return Math.sign(Ms[t])===1?u*c:a/(o+a)+c+c*(1-u)}class Br extends oi{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new H,m=.5/o;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[S+0]=hn(_,c,"z","y",r,n),f[S+1]=1-hn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[S+0]=1-hn(_,c,"z","y",r,n),f[S+1]=1-hn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[S+0]=1-hn(_,c,"x","z",r,e),f[S+1]=hn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[S+0]=1-hn(_,c,"x","z",r,e),f[S+1]=1-hn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[S+0]=1-hn(_,c,"x","y",r,e),f[S+1]=1-hn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[S+0]=hn(_,c,"x","y",r,e),f[S+1]=1-hn(_,c,"y","x",r,t);break}}static fromJSON(e){return new Br(e.width,e.height,e.depth,e.segments,e.radius)}}const zu=2.36,Hu=.485,Vu=.092;function Gu(i,e,t){const n=[];for(let s=0;s<4;s++){const r=(s===0||s===3?1:-1)*(i/2-t),o=(s<2?1:-1)*(e/2-t);for(let a=0;a<=12;a++){const l=(s+a/12)*Math.PI/2;n.push(new he(r+t*Math.cos(l),o+t*Math.sin(l)))}}return n}function k_(i,e,t,n){const s=n.map(l=>new he(i[3*l],i[3*l+2])),r=(s[0].y+s[2].y)/2,o=Gu(zu,Hu,Vu),a=[...n];for(const l of o)l.y+=r,a.push(i.length/3),i.push(l.x,i[3*n[0]+1],l.y),e.push(0,-1,0);for(const l of fn.triangulateShape(s,[o]))t.push(...l.map(c=>a[c]))}function Tc(i,e,t=!1){const n=[],s=[],r=[];for(const[a,l,c,u]of i){const h=Gu(a,l,c),d=h.flatMap((g,_)=>{const m=h[(_+1)%h.length];return!t||Math.abs(m.x-g.x)<1?[g]:Array.from({length:40},(p,S)=>g.clone().lerp(m,S/40))}),f=n.length/3;for(const g of d)if(n.push(g.x,g.y,u),t){const _=Math.max(0,-u-.035),m=(1-_t.smoothstep(Math.abs(g.x),.75,.94))*(1-_t.smoothstep(g.y,-.13,-.06))*_t.smoothstep(_,.02,.14),p=.09+.86*Math.exp(-7.8*_);r.push(p*(1-.66*m),.5)}if(f!==0)for(let g=0;g<d.length;g++){const _=f-d.length+g,m=f-d.length+(g+1)%d.length;s.push(_,m,_+d.length,m,m+d.length,_+d.length)}}const o=new Ct;return o.setAttribute("position",new rt(n,3)),t&&o.setAttribute("uv",new rt(r,2)),o.setIndex(s),o.computeVertexNormals(),new $e(o,e)}function B_(){const i=new ti,e=new dn({color:15196633,roughness:.36});i.add(Tc([[zu,Hu,Vu,-.016],[2.358,.483,.091,.001],[2.346,.471,.087,.007],[2.324,.449,.08,.009],[2.253,.378,.058,.009],[2.229,.354,.05,.006],[2.214,.339,.044,.001],[2.202,.327,.04,-.008],[2.196,.321,.038,-.04]],e));const t=new Uint8Array(256*4);for(let A=0;A<256;A++)t.set([A,A,A,255],4*A);const n=new sl(t,256,1);n.magFilter=n.minFilter=It,n.needsUpdate=!0;const s=new dn({color:5460046,metalness:.65,roughness:.36}),r=s.clone();r.aoMap=n,i.add(Tc([[2.196,.321,.038,-.039],[2.187,.311,.034,-.048],[2.175,.302,.032,-.067],[2.172,.3,.031,-.1],[2.17,.297,.03,-.15],[2.17,.297,.03,-.21],[2.17,.297,.03,-.28],[2.17,.297,.03,-.375]],r,!0));const o=new dn({color:1447190,roughness:.78}),a=new $e(new oi(2.18,.305,.04),o);a.position.z=-.39,i.add(a);const l=30,c=.05,u=new Gs,h=.803,d=-.181,f=-.265,g=.0105;u.moveTo(-h,-.377),u.lineTo(h,-.377),u.lineTo(h,d-.012),u.quadraticCurveTo(h,d,h-.012,d);for(let A=l-1;A>=0;A--){const M=(A-(l-1)/2)*c;u.lineTo(M+g,d),u.lineTo(M+g,f),u.quadraticCurveTo(M,f-.012,M-g,f),u.lineTo(M-g,d)}u.lineTo(-h+.012,d),u.quadraticCurveTo(-h,d,-h,d-.012),u.closePath();const _=new dn({color:5657426,roughness:.66,envMapIntensity:.28}),m=new $e(new Fr(u,{curveSegments:4,depth:.018,bevelThickness:.002,bevelSize:.002,bevelSegments:3}),_);m.rotation.x=Math.PI/2,m.position.y=-.053,i.add(m);const p=new $e(new Br(1.615,.039,.207,4,.013),_);p.position.set(0,-.089,-.277),i.add(p);const S=new Mu(new Br(.013,.007,.069,1,.0025),new dn({color:6840147,roughness:.48,metalness:.68,envMapIntensity:.38}),l);for(let A=0;A<l;A++)S.setMatrixAt(A,new st().makeTranslation((A-(l-1)/2)*c,-.067,-.233));i.add(S);const x=new Gs;x.moveTo(0,-.32),x.lineTo(.015,-.32),x.lineTo(.015,-.24),x.quadraticCurveTo(.022,-.21,.046,-.18),x.quadraticCurveTo(.064,-.153,.035,-.126),x.lineTo(.014,-.117),x.lineTo(.008,-.13),x.quadraticCurveTo(.055,-.15,.034,-.18),x.quadraticCurveTo(.006,-.213,0,-.24),x.closePath();const v=new Fr(x,{depth:.033,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2});for(const A of[-1,1]){const M=new $e(v,s);M.rotation.x=Math.PI/2,M.scale.x=-A,M.position.set(A*1.077,.093,0),i.add(M)}return i.rotation.x=Math.PI/2,i}const Ai={slotLength:13,slotWidth:3.5,capLength:10.8,capWidth:3.2,travel:2,depth:.55},Si=(-.32+.375)/2,Ps=-1.7,Dr=2.26,zr=.24;function z_(i,e){const t=i.getAttribute("position"),n=Array.from(t.array),s=Array.from(i.getAttribute("normal").array),r=Array.from(i.index.array),[o,a,,,l,c]=r.splice(e,6),u=t.getY(o),h=[o,a,l,c].map(S=>new he(t.getX(S),-t.getZ(S))),d=[],f=[],g=[{inset:0,drop:0,slope:0},{inset:.065,drop:.02,slope:.5},{inset:.13,drop:.08,slope:1},{inset:.16,drop:.16,slope:Math.PI/2},{inset:.16,drop:Ai.depth,slope:Math.PI/2}];for(const{inset:S,drop:x,slope:v}of g){const A=[],M=[],T=(Ai.slotWidth/2-S)/10,E=(Ai.slotLength-Ai.slotWidth)/20;for(let b=0;b<2;b++)for(let y=0;y<=40;y++){const R=(b-.5+y/40)*Math.PI,I=Math.cos(R),U=Math.sin(R),D=Ps+(b===0?E:-E)+T*I,N=-.34750000000000003+T*U;A.push(n.length/3),n.push(D,u-x/10,-N),M.push(new he(D,N)),s.push(-I*Math.sin(v),Math.cos(v),U*Math.sin(v))}d.push(A),f.push(M)}const _=[],m=[];for(let S=0;S<96;S++){const x=2*Math.PI*S/96,v=Dr+zr*Math.cos(x),A=Si+.32+zr*Math.sin(x);_.push(new he(v,-A)),m.push(n.length/3),n.push(v,u,A),s.push(0,1,0)}const p=[o,a,l,c,...d[0],...m];for(const S of fn.triangulateShape(h,[f[0],_]))r.push(...S.map(x=>p[x]));for(let S=1;S<d.length;S++){const x=d[S-1],v=d[S];for(let A=0;A<x.length;A++){const M=(A+1)%x.length;r.push(x[A],x[M],v[A],x[M],v[M],v[A])}}i.setIndex(r),i.setAttribute("position",new rt(n,3)),i.setAttribute("normal",new rt(s,3))}function Lo(i){return Math.max(3,Math.ceil(Math.PI/(4*Math.acos(1-Math.min(1,2e-4/i)))))}function Nr(i,e,t,n,s,r,o=!1,a=s,l=s,c){const u=[],h=[],d=[],f=o?56:Lo(t+s),g=o?32:Lo(a),_=Lo(l),m=4*(f+1),p=i/2-s-t,S=e/2-s-t;function x(M,T,E){const b=Math.cos(M),y=Math.sin(M),R=o&&M<0?2/2.45:1,I=t+s-E*(1-b**R),U=T+E*Math.sign(y)*Math.abs(y)**R,D=b**(2-R),N=Math.sign(y)*Math.abs(y)**(2-R),F=Math.hypot(D,N);for(let V=0;V<4;V++){const q=V===0||V===3?p:-p,Y=V<2?S:-S;for(let G=0;G<=f;G++){const k=(V+G/f)*Math.PI/2,B=Math.cos(k),W=Math.sin(k);u.push(q+I*B,Y+I*W,U),h.push(D*B/F,D*W/F,N/F)}}}for(let M=0;M<=g;M++)x((M/g-1)*Math.PI/2,0,a);for(let M=0;M<=_;M++)x(M/_*Math.PI/2,n,l);const v=u.length/3-m;for(let M=0;M<v;M+=m)for(let T=0;T<m;T++){const E=M+T,b=M+(T+1)%m;o&&M===g*m&&T===3*(f+1)-1?k_(u,h,d,[E,b,b+m,E+m]):d.push(E,b,E+m,b,b+m,E+m)}for(const[M,T,E]of[[0,-a,-1],[v,n+l,1]]){if(E>0&&c){const y=Array.from({length:m},(I,U)=>new he(u[3*(M+U)],u[3*(M+U)+1])),R=y.map((I,U)=>M+U);for(const I of c)R.push(u.length/3),u.push(I.x,I.y,T),h.push(0,0,1);for(const I of fn.triangulateShape(y,[c]))d.push(...I.map(U=>R[U]));continue}const b=u.length/3;u.push(0,0,T),h.push(0,0,E);for(let y=0;y<m;y++){const R=M+y,I=M+(y+1)%m;E>0?d.push(b,R,I):d.push(b,I,R)}}const A=new Ct;return A.setAttribute("position",new rt(u,3)),A.setAttribute("normal",new rt(h,3)),A.setIndex(d),o&&z_(A,6*(g*m+f)),new $e(A,r)}function Mn(i,e=0,t=.35){return new dn({color:i,metalness:e,roughness:t})}function qr(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");t(s);const r=new ls(n);return r.colorSpace=zt,r.anisotropy=8,r}const Wu=new Path2D("M17.1 0.2C17.4 2.6 15.1 5.6 12.4 5.5C12.1 3.2 14.7 0.5 17.1 0.2Z M21.1 8.0C18.1 9.8 18.1 14.2 21.7 15.8C21.0 18.0 18.9 22.4 16.8 22.6C15.3 22.8 14.4 21.6 12.6 21.6C10.9 21.6 9.9 22.8 8.3 22.6C5.9 22.3 2.5 16.9 2.4 12.6C2.2 8.4 4.7 5.6 7.9 5.5C9.9 5.4 11.1 6.7 12.5 6.7C13.9 6.7 15.3 5.2 17.3 5.4C18.8 5.4 20.1 6.2 21.1 8Z"),H_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 221 38" fill-rule="evenodd">
  <!-- Outlines traced from ITE EMC & Safety Marks, page 3, Monrad Monsen (2009).
       https://ewh.ieee.org/r5/denver/rockymountainemc/archive/2009/Dec_2009/RMCEMC_Standards_20091215.pdf -->
  <path id="fcc" d="M4.49 1.59C3.87 1.85 2.84 2.71 2.21 3.52 1.08 4.95 1.06 5.31 1.2 20.82L1.34 36.66 4.42 36.82 7.49 36.98 7.49 29.45 7.49 21.91 13.41 22.06 19.32 22.21 20.61 25.37C25.72 37.95 43.42 40.9 52.42 30.68 55.19 27.54 55.15 27.3 51.92 27.3 49.72 27.3 48.84 27.61 46.92 29.08 35.65 37.68 19.74 26.19 25.95 13.93 29.73 6.47 40.25 4.62 47.2 10.19 48.81 11.48 49.69 11.77 51.88 11.77 55.24 11.77 55.25 11.45 51.93 8.04 47.84 3.84 44.28 2.41 37.95 2.41 33.12 2.41 32.58 2.52 29.16 4.28 24.82 6.52 21.67 9.98 20.3 14.04L19.34 16.86 13.4 17.01 7.45 17.16 7.61 12.46 7.76 7.76 14.18 7.49 20.61 7.23 20.77 4.15 20.93 1.07 13.27 1.1C9.06 1.12 5.11 1.34 4.49 1.59M34.66 9.32C25.62 12.55 23.88 22.73 31.47 28.06 35.45 30.86 42.18 30.56 45.78 27.44 47.02 26.36 48.7 24.05 48.7 23.43 48.7 22.56 43.78 23.02 42.36 24.02 38.98 26.41 34.71 25.69 32.63 22.38 29.07 16.68 36.59 11.03 42.36 15.06 43.89 16.13 48.7 16.47 48.7 15.51 48.7 15.21 47.71 13.88 46.5 12.57 43.26 9.05 38.82 7.84 34.66 9.32"/>
  <path id="ce" d="M76.01 1.87C64.6 5.81 60.52 20.52 68.16 30.18 71.09 33.88 75.8 36.44 80.89 37.09L84.27 37.52 84.27 34.62 84.27 31.72 81.07 31.42C66.29 29.99 65.98 7.8 80.72 6.58L84.27 6.28 84.27 3.46 84.27 0.64 81.86 0.67C80.53 0.68 77.9 1.22 76.01 1.87M108.57 1.35C104.88 2.21 102.83 3.47 99.88 6.67 96.19 10.68 95.04 13.59 95.01 19 94.97 28.57 101.71 36.01 111.48 37.17L114.54 37.54 114.54 34.55 114.54 31.56 112.23 31.56C107.86 31.56 102.26 27.51 101.31 23.67L100.88 21.9 106.1 21.9 111.32 21.9 111.32 19 111.32 16.1 106.17 16.1C100.47 16.1 100.3 15.94 102.34 12.32 104.09 9.21 107.7 6.93 111.48 6.57L114.54 6.28 114.54 3.46C114.54 0.32 113.9 0.09 108.57 1.35"/>
  <path id="vcci" d="M131.84 2.5C128.39 2.88 127.65 3.12 127.21 3.97 125.74 6.79 125.9 32.55 127.39 34.19 129.53 36.56 168.3 36.82 170.74 34.49 171.79 33.49 172.37 25.91 172.2 15.18 172.01 2.44 172.45 3.22 164.92 2.44 158.77 1.8 137.73 1.84 131.84 2.5M136.48 3.82C131.39 4.06 129.31 4.34 129.03 4.8 127.82 6.75 127.37 30.05 128.51 32.16 129.39 33.8 131.34 33.96 150.54 33.96 167.05 33.95 168.53 33.88 169.3 33.11 170.06 32.35 170.16 30.93 170.3 18.78 170.45 5.44 170.44 5.29 169.44 4.75 167.35 3.63 150.25 3.15 136.48 3.82M139.6 7.15C131.34 7.56 131.5 7.44 131.36 13.54 131.13 23.65 131.47 28.68 132.44 29.69 133.8 31.09 164.45 31.17 165.85 29.78 167.5 28.13 167.89 11.13 166.33 8.72 165.75 7.82 165.08 7.66 160.78 7.39 152.24 6.87 146.58 6.81 139.6 7.15M135.62 8.87L133.4 9.07 133.09 12.02C132.71 15.56 132.96 27.82 133.42 28.27 134.87 29.72 163.31 29.58 164.77 28.12 165.22 27.68 165.44 25.09 165.56 18.79L165.73 10.06 164.61 9.45C163.5 8.83 140.95 8.38 135.62 8.87M149.87 12.74C146.92 14.52 145.8 19.11 147.51 22.33 149.07 25.26 153.61 27 156.15 25.64 157.86 24.72 156.74 23.78 154.27 24.07 147.9 24.83 146.02 15.48 152.23 13.91 153.3 13.64 154.51 13.62 155.17 13.86 156.39 14.32 157.18 13.64 156.75 12.51 156.4 11.59 151.49 11.75 149.87 12.74M137.61 18.76L137.61 24.22 138.98 24.22C140.22 24.22 140.64 23.74 143.26 19.32 146.1 14.52 146.6 13.3 145.72 13.3 144.95 13.3 143.78 13.87 143.78 14.24 143.78 14.92 139.86 21.38 139.45 21.38 139.22 21.38 139.03 19.56 139.03 17.34 139.03 14.07 138.9 13.3 138.32 13.3 137.73 13.3 137.61 14.22 137.61 18.76M159.58 13.64C159.15 13.79 158.98 15.32 158.98 19.04 158.98 23.91 159.04 24.22 159.93 24.22 160.82 24.22 160.88 23.91 160.88 19.03 160.88 13.88 160.72 13.23 159.58 13.64M150.94 16.93C149.71 18.5 149.71 19.21 150.94 20.95 151.7 22.02 152.29 22.32 153.59 22.32 155.65 22.32 155.54 21.43 153.37 20.46 151.15 19.46 151.49 17.49 153.95 17.03 155.65 16.72 155.38 15.67 153.59 15.67 152.36 15.67 151.67 16 150.94 16.93"/>
  <path id="ctick" d="M196.43 1.15C187.3 3.35 182.18 10.05 182.18 19.8 182.18 25.72 183.53 29.21 187.25 32.93 190.98 36.66 194.46 38 200.44 38 208.6 38 213.24 35.37 217.19 28.52 219.33 24.8 220.23 16.87 218.77 14.51 218.6 14.24 215.39 17.09 211.64 20.84 202.56 29.93 201.19 30.96 199.43 30.04 196.39 28.46 195.74 27.31 195.08 22.24 194.12 14.91 195.51 11.74 199.69 11.74L201.61 11.74 202 15.33C202.59 20.93 203.13 20.95 208.77 15.55 214.71 9.86 215.71 8.82 215.71 8.39 215.71 8.21 214.64 7.04 213.34 5.79 209.11 1.76 201.99-0.2 196.43 1.15"/>
</svg>
`,V_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 115.405 32.127">\r
  <!-- Steve Jobs, via https://commons.wikimedia.org/wiki/File:Steve_Jobs_signature.svg -->\r
  <path d="M1.083,21.714c3.581-2.6,7.1-5.293,10.52-8.1c1.794-1.473,3.783-2.999,5.189-4.868c2.44-3.243,1.304,1.738,0.855,3.121 c-0.392,1.207-0.931,2.358-1.563,3.457c-1.505,2.619-3.861,0.331-5.184-1.121c-0.653-0.717-1.71,0.348-1.061,1.061 c3.236,3.553,6.17,3.802,8.373-0.771c0.411-0.853,3.811-9.377,0.066-8.854c-1.528,0.214-2.325,1.848-3.267,2.883 c-1.52,1.671-3.338,3.101-5.079,4.529c-3.118,2.56-6.345,4.997-9.609,7.367C-0.448,20.981,0.299,22.283,1.083,21.714 L1.083,21.714z"/>\r
  <path d="M34.325,0.086c-3.309,1.644-6.099,4.23-8.26,7.193c-1.268,1.736-4.383,7.741-1.497,9.432 c3.147,1.844,13.155-6.106,11.57-9.438c-1.793-3.77-9.793,6.985-8.197,10.557c3.325,7.448,11.625-7.326,12.744-9.718 c0.405-0.867-0.772-1.587-1.295-0.758c-0.875,1.388-5.464,8.436-2.558,9.796c3.772,1.766,6.271-4.255,7.262-6.885 c0.304-0.808-0.965-1.308-1.371-0.578c-2.206,3.96,2.027,6.27,5.157,3.536c1.328-1.16,3.15-2.747,2.881-4.689 c-0.153-1.101-1.688-0.436-2.137-0.084c-0.991,0.776-7.61,7.429-4.212,8.534c3.96,1.288,8.636-5.643,10.605-8.206 c-0.432-0.253-0.863-0.505-1.295-0.758c-0.787,1.513-3.6,5.72-2.333,7.425c0.219,0.294,0.481,0.409,0.847,0.345 c1.644-0.294,2.851-2.355,3.911-3.477c1.404-1.484,2.392,0.462,3.896,1.148c4.396,2.006,7.931-4.104,9.641-7.017 c0.491-0.836-0.806-1.591-1.295-0.758c-1.625,2.769-4.58,8.313-8.505,6.003c-0.721-0.424-1.581-1.707-2.515-1.707 c-1.57,0-2.747,1.747-3.667,2.773c-2.387,2.666,0.693-2.785,1.314-3.979c0.459-0.883-0.72-1.506-1.295-0.758 c-0.854,1.111-1.775,2.167-2.71,3.21c-0.707,0.79-1.466,1.525-2.234,2.254c-0.257,0.243-3.767,2.461-3.641,1.776 c0.335-1.828,2.31-3.655,3.544-4.898c1.835-1.849-1.862,1.956-1.05,1.091c-0.508,0.395-1.015,0.788-1.522,1.183 c-2.008-0.513-2.705-1.243-2.092-2.19c-0.457-0.193-0.914-0.386-1.371-0.578c-0.328,0.871-0.728,1.7-1.145,2.531 c-0.62,1.238-4.406,3.866-3.55,1.079c0.577-1.88,1.687-3.707,2.732-5.365c-0.432-0.253-0.863-0.505-1.295-0.758 c-1.522,3.253-3.382,6.456-5.82,9.104c-0.553,0.6-4.986,4.088-4.255-0.784c0.201-1.337,0.949-2.581,1.619-3.729 c0.551-0.944,1.25-1.791,1.974-2.605c0.394-0.441,2.243-1.944,1.386-0.436c-1.058,1.863-3.002,3.444-4.676,4.723 c-2.249,1.716-5.183,3.079-4.252-1.311c1.006-4.749,5.503-8.842,9.717-10.936C35.949,0.95,35.188-0.343,34.325,0.086 L34.325,0.086z"/>\r
  <path d="M17.705,6.149c4.844,0.46,10.066,0.952,14.866-0.026c0.947-0.193,0.546-1.64-0.398-1.447 c-4.648,0.948-9.775,0.42-14.467-0.026C16.742,4.558,16.75,6.059,17.705,6.149L17.705,6.149z"/>\r
  <path d="M73.839,13.123c5.137,1.601,13.068-5.896,16.396-8.526c-0.393-0.303-0.785-0.605-1.178-0.909 c-2.965,4.024-5.973,8.018-9.006,11.989c-3.881,5.08-7.712,10.938-12.543,15.192c-0.728,0.641,0.338,1.697,1.061,1.061 c4.677-4.119,8.344-9.727,12.122-14.641c3.265-4.246,6.484-8.531,9.661-12.844C90.9,3.7,89.782,3.055,89.174,3.536 c-2.719,2.149-10.637,9.48-14.937,8.14C73.312,11.388,72.918,12.836,73.839,13.123L73.839,13.123z"/>\r
  <path d="M79.083,16.047c4.24-2.226,13.07-2.992,15.363-8.048c0.33-0.728-0.362-1.596-1.166-1.355 c-2.436,0.728-4.558,3.172-6.148,5.013c-2.701,3.128-1.733,7.558,2.788,4.679c2.242-1.428,3.884-4.233,5.197-6.472 c0.425-0.724-1.527-0.022-0.053,0.088c1.218,0.092,2.351-0.367,3.467-0.802c0.314-0.122,13.683-7.056,8.152-8.577 c-3.808-1.047-9.869,9.673-11.22,12.178c-1.656,3.071-1.266,7.479,2.846,4.199c0.989-0.79,9.202-9.808,4.883-10.704 c-0.347-0.071-0.651,0.048-0.847,0.345c-1.67,2.526-0.65,7.192,2.947,5.808c1.353-0.521,2.586-1.479,3.79-2.267 c1.241-0.813,5.406-3.459,3.909,0.065c-0.331,0.781-2.038,4.104-3.025,3.564c1.749,0.955,3.194,0.727,4.937,0.029 c0.887-0.355,0.5-1.807-0.398-1.447c-2.567,1.028-7.533-3.086-8.486,1.265c-0.478,2.181,2.471,2.936,3.933,2.329 c2.214-0.919,7.898-10.394,2.911-9.309c-1.693,0.368-3.09,1.28-4.537,2.207c-1.684,1.079-5.193,4.226-5.07,0.085 c0.105-3.545-1.487,1.916-2.311,3.142c-0.53,0.791-5.583,6.092-5.047,3.56c0.938-4.423,5.199-8.873,8.293-11.934 c0.264-0.261,2.646-1.719,1.65-0.61c-0.926,1.031-2.516,1.788-3.69,2.49c-1.163,0.695-5.667,3.901-7.067,2.852 c-0.322-0.241-0.846-0.06-1.026,0.269c-1.177,2.144-2.592,4.147-4.327,5.873c-2.763,1.215-3.564,1.003-2.408-0.636 c0.531-0.961,1.367-1.791,2.114-2.585c1.074-1.14,2.308-2.167,3.633-2.998c-0.211-0.655-0.499-0.646-0.865,0.026 c-0.697,0.575-1.428,1.104-2.191,1.587c-1.56,1.04-3.199,1.896-5.074,2.12c-2.245,0.268-4.637,1.64-6.612,2.677 C77.469,15.201,78.228,16.496,79.083,16.047L79.083,16.047z"/>\r
</svg>\r
`;function G_(i,e){const t=document.createElement("canvas");t.width=1220,t.height=2080;const n=t.getContext("2d",{willReadFrequently:!0});n.scale(2,2),n.fillStyle=n.strokeStyle="#fff",n.save(),n.translate(253,358),n.scale(4.45,4.45),n.fill(Wu),n.restore(),n.textAlign="center",n.font="500 79px Arial",n.fillText("iPod",305,599,153),n.save(),n.translate(305,704),n.scale(1.65,1.65),n.translate(-115.405/2,-32.127/2),new DOMParser().parseFromString(V_,"image/svg+xml").querySelectorAll("path").forEach(d=>n.fill(new Path2D(d.getAttribute("d")))),n.restore(),n.lineWidth=3.2,n.beginPath(),n.roundRect(251,809,108,49,7),n.stroke(),n.font="bold 30px Arial",n.fillText("30GB",305,845),n.font="10px Arial",n.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451),n.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426);const r=new DOMParser().parseFromString(H_,"image/svg+xml");n.save(),n.translate(305-221/2,930),r.querySelectorAll("path").forEach(d=>{n.fill(new Path2D(d.getAttribute("d")),"evenodd")}),n.restore();const o=n.getImageData(0,0,t.width,t.height),a=o.data,l=t.width*4;for(let d=0;d<a.length;d+=4){const f=d+3,g=a[f]/255;let _=0;if(g>0){const m=Math.min(a[f-8],a[f+8],a[f-2*l],a[f+2*l],a[f-l-4],a[f-l+4],a[f+l-4],a[f+l+4])/255;_=g*.4+m*.6}a[d]=255*(1-_),a[d+1]=12+43*g,a[d+2]=255-27*g}for(let d=3;d<a.length;d+=4)a[d]=255;n.putImageData(o,0,0);const c=new ls(t);c.colorSpace=Ln,c.anisotropy=8;const u=i.geometry.getAttribute("position"),h=[];for(let d=0;d<u.count;d++)h.push(.5-u.getX(d)/6.1,.5+u.getY(d)/10.4);i.geometry.setAttribute("uv",new rt(h,2)),e.roughness=1,e.roughnessMap=c,e.metalnessMap=c,e.bumpMap=c,e.bumpScale=.006}function Zs(){const i=document.createElement("canvas");i.width=640,i.height=480;const e=i.getContext("2d");e.scale(2,2);const t=new ls(i);return t.colorSpace=zt,t.anisotropy=8,{ctx:e,texture:t}}const Do=[..."0123456789"],No=5;function W_(i){const{ctx:e,texture:t}=Zs(),n=[];let s="",r="0",o=!1,a=0,l=0;function c(){const p=Do.slice();for(s="";s.length<4;)s+=p.splice(Math.floor(Math.random()*p.length),1)[0];n.length=0,r="0",o=!1,a=l=0}function u(){return n.at(-1)?.score==="4A0B"}function h(p,S,x,v,A,M=!1){e.font=(M?"600 ":"")+v+'px "Source Sans 3", sans-serif',e.fillStyle=A,e.fillText(p,S,x)}function d(){const p="#273846",S="#566a7a";e.fillStyle="#f5f7f9",e.fillRect(0,0,320,240);const x=e.createLinearGradient(0,0,0,22);x.addColorStop(0,"#fbfdff"),x.addColorStop(1,"#adbcc9"),e.fillStyle=x,e.fillRect(0,0,320,22),e.textAlign="center",h(o?"Guess History":"1A2B",160,17,17,p,!0),e.textAlign="left",h("Guess",12,42,14,S,!0),e.textAlign="right",h("Result",306,42,14,S,!0);const v=n.slice(a,a+No);if(v.length||(e.textAlign="center",h("Guess four different digits.",160,97,17,p),h("A: right position   B: other position",160,120,15,S)),v.forEach((A,M)=>{const T=47+M*23;e.fillStyle=M%2?"#f4f6f9":"#e5ecf2",e.fillRect(0,T,320,23),e.textAlign="left",h(String(a+M+1),12,T+17,14,S),h(A.code.split("").join("  "),51,T+18,18,p,!0),e.textAlign="right",h(A.score,306,T+18,18,p,!0)}),e.textAlign="center",o)h(v.length?a+1+"–"+(a+v.length)+" of "+n.length:"No guesses yet",160,191,16,p),h("Turn to scroll · Center to return",160,222,15,S);else if(u())h("Code cracked in "+n.length+"!",160,191,20,p,!0),h("Center: new game · Play: history",160,222,15,S);else{for(let A=0;A<4;A++){const M=84+A*39,T=A===r.length-1;e.fillStyle=T?"#337ccc":"#e0e7ee",e.fillRect(M,168,35,36),h(r[A]??"–",M+17.5,194,23,T?"#fff":p,!0)}h((r.length===4?"Center: submit":"Center: next digit")+" · Play: history",160,228,15,S)}t.needsUpdate=!0,i()}function f(){a=Math.max(0,n.length-No)}function g(){o=!o,l=0,f(),d()}function _(p){l+=p;const S=Math.trunc(l/.2);if(S){if(l-=S*.2,o)a=Math.max(0,Math.min(Math.max(0,n.length-No),a+S));else if(!u()){const x=r.slice(0,-1),v=Do.filter(M=>!x.includes(M)),A=v.indexOf(r.slice(-1));r=x+v[((A+S)%v.length+v.length)%v.length]}d()}}function m(){if(o)return g();if(u())c();else if(r.length<4)r+=Do.find(p=>!r.includes(p));else{const p=[...r].filter((x,v)=>s[v]===x).length,S=[...r].filter(x=>s.includes(x)).length;n.push({code:r,score:p+"A"+(S-p)+"B"}),r="0",f()}d()}return c(),{texture:t,hint:"Turn to change a digit. Center confirms. Play/Pause opens guess history.",open(){l=0,d()},close(){o=!1,f()},move:_,press:m,pause:g,back(){if(o)g();else if(!u()&&r.length>1)r=r.slice(0,-1),d();else return!1;return!0}}}const X_=[0,15,30,60,90,120],Io=6e4;function q_(i,e,t=n=>n){const n=Number(on("sleepDeadline"));let s=Number.isFinite(n)&&n>0?n:0,r;function o(){clearTimeout(r),s&&(s=0,Xt("sleepDeadline","0"))}function a(){return Math.max(0,Math.ceil((s-Date.now())/Io))}function l(){if(clearTimeout(r),!s)return;const u=a();u?r=window.setTimeout(l,s-Date.now()-(u-1)*Io):(o(),i()),e()}const c={name:"Sleep Timer",value:()=>a()?a()+" "+t("Minutes"):t("Off"),children:X_.map(u=>({name:u?u+" Minutes":"Off",action(){return s=u?Date.now()+u*Io:0,Xt("sleepDeadline",String(s)),l(),"back"}}))};return document.addEventListener("visibilitychange",l),window.addEventListener("pageshow",l),{menu:c,remaining:a,update:l,cancel:o}}function Y_(i,e,t,n){const s=qr(640,64,()=>{}),r=s.image.getContext("2d"),o=new si({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),a=i(new $e(new Zt(5.04,.504),o),0,e-1.48,t+.002);a.visible=!1;let l;function c(){clearTimeout(l),a.visible=!1,n()}return{hide:c,show(u){r.clearRect(0,0,640,64),r.font='600 32px "Source Sans 3", sans-serif';const h=Math.min(630,Math.ceil(r.measureText(u).width)+48),d=r.createLinearGradient(0,4,0,60);d.addColorStop(0,"#fff"),d.addColorStop(1,"#d5dee7"),r.fillStyle=d,r.strokeStyle="#788795",r.lineWidth=2,r.beginPath(),r.roundRect((640-h)/2,4,h,56,8),r.fill(),r.stroke(),r.fillStyle="#252b30",r.textAlign="center",r.textBaseline="middle",r.fillText(u,320,32),s.needsUpdate=!0,a.visible=!0,n(),clearTimeout(l),l=window.setTimeout(c,8e3)}}}async function br(i,e){const t=await new Promise((n,s)=>{const r=indexedDB.open("ipod.voiceMemos",1);r.onupgradeneeded=()=>r.result.createObjectStore("recordings"),r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)});try{return await new Promise((n,s)=>{const r=t.transaction("recordings",i),o=e(r.objectStore("recordings"));r.oncomplete=()=>n(o.result),r.onabort=()=>s(r.error)})}finally{t.close()}}function Z_(i,e,t){const n={name:"Voice Memos",children:[],prepare:T},s=new Audio;let r=[],o,a,l=!1,c=!1,u=!1,h=0,d=0,f=0,g,_=on("memoQuality")==="Stereo"?"Stereo":"Mono",m="";const p=new Intl.DateTimeFormat("en-US",{month:"numeric",day:"numeric"}),S=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),x=new Map;function v(N){const F=x.get(N);if(F)return F;const V=p.format(N)+" "+S.format(N),q={name:V},Y={initialIndex:()=>0,name:"Delete",heading:"Delete "+V+"?"};let G=!1;async function k(){if(!G){G=!0;try{await br("readwrite",B=>B.delete(N))}catch{G=!1,Y.heading="Could not delete. Retry?",M();return}g===N&&E(),r=r.filter(B=>B!==N),x.delete(N),M(),t(q,Y)}}return Y.children=[{name:"Cancel",action:()=>"back"},A("Delete",()=>{k()})],q.children=[A("Play",()=>{b(N)}),Y],x.set(N,q),q}function A(N,F,V){return{name:N,value:()=>V??"",action(){return F(),"stay"}}}function M(){if(l||c)n.children=[{name:l?"Waiting for microphone…":"Saving…"}];else if(a)n.children=[A("Retry Save",()=>{R()}),{name:m}];else if(o){const N=o.state==="paused";n.children=[A(N?"Resume":"Pause",y),A("Stop and Save",I)]}else n.children=[A("Record Now",()=>{U()}),A("Quality",()=>{_=_==="Mono"?"Stereo":"Mono",Xt("memoQuality",_),M()},_==="Stereo"?"High":"Low"),...r.map(v)],m&&n.children.splice(1,0,{name:m});u&&i()}async function T(){u=!0,M();try{r=(await br("readonly",N=>N.getAllKeys())).map(Number).reverse()}catch{m="Local storage unavailable"}M()}function E(){d++,g=void 0,s.pause();const N=s.getAttribute("src");N&&(s.removeAttribute("src"),s.load(),URL.revokeObjectURL(N))}async function b(N){if(g===N&&!s.paused){s.pause(),M();return}g!==N&&E();const F=++d;try{if(g!==N){const V=await br("readonly",q=>q.get(N));if(!u||F!==d)return;s.src=URL.createObjectURL(V),g=N}e(),await s.play()}catch{F===d&&(E(),m="Unable to play memo")}M()}s.onended=()=>{E(),M()};function y(N=n){if(N!==n){for(const[F,V]of x)V===N&&b(F);return}if(o?.state==="recording")o.pause();else if(o?.state==="paused")o.resume();else if(g!==void 0){b(g);return}M()}async function R(){if(!(!a||c)){c=!0,M();try{await br("readwrite",N=>N.add(a,f)),r=[f,...r],a=void 0,m=""}catch{m="Could not save locally"}finally{c=!1,M()}}}function I(){o&&o.state!=="inactive"&&o.stop()}async function U(){if(l||o||c||a)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){m="Microphone unavailable",M();return}E(),l=!0;const N=++h;M();let F;try{const V=_==="Stereo";if(F=await navigator.mediaDevices.getUserMedia({audio:{channelCount:{ideal:V?2:1},sampleRate:{ideal:V?44100:22050}}}),N!==h){F.getTracks().forEach(k=>k.stop());return}const q=F,Y=new MediaRecorder(q),G=[];Y.ondataavailable=k=>{k.data.size&&G.push(k.data)},Y.onstop=()=>{q.getTracks().forEach(k=>k.stop()),o=void 0,G.length?(a=new Blob(G,{type:Y.mimeType||G[0].type}),R()):(m="No audio recorded",M())},e(),Y.start(),o=Y,f=Date.now(),m=""}catch(V){F?.getTracks().forEach(q=>q.stop()),N===h&&(m=V instanceof DOMException&&V.name==="NotAllowedError"?"Microphone access denied":"Microphone unavailable")}finally{N===h&&(l=!1,M())}}function D(){u=!1,h++,l=!1,I(),E()}return window.addEventListener("pagehide",D),{menu:n,toggle:y,close:D}}const j_=[`Dear Steve,

On a train today you might see someone talking to a phone in one language and a stranger hearing them in another. Things like that are becoming ordinary. I wish you were here to see it.`,"I asked an AI to help me build your iPod again. It wrote code in seconds. I spent much longer turning the little iPod over, trying to get the light on its steel back just right. I thought you’d understand.",`Thank you for making the iPod, Steve. You gave us the simple pleasure of picking a song, slipping it into a pocket, and watching the world go by. I wanted to give a little of that back to you.

Su`];function K_(i,e){const t=i.getContext("2d"),n=48,s=new Uint16Array(n+1);let r,o,a=[],l,c=[0,0,0],u=0;function h(y,R){a.forEach((I,U)=>{y[U]!==c[U]&&I.gain.setTargetAtTime(y[U],I.context.currentTime,.012)}),l&&R!==u&&l.gain.setTargetAtTime(10**(R/20),l.context.currentTime,.012),c=y,u=R}const d=new Uint8Array(1024),f=new Float32Array(n),g=320,_=220;let m,p="",S="";const x=matchMedia("(prefers-reduced-motion: reduce)"),v=new Set;let A=0,M=-1/0;function T(y){const R=m===void 0?0:Math.max(0,y-m);if(m!==void 0&&R>=g+_){i.hidden=!0,m=void 0;return}if(A=requestAnimationFrame(T),!o||!t||y-M<(x.matches?200:32))return;M=y,m===void 0&&o.getByteFrequencyData(d);const I=(1-Math.min(1,R/g))**2,U=1-Math.max(0,R-g)/_,D=i.width/2,N=D/n,F=i.height*.8;t.clearRect(0,0,i.width,i.height);const V=e(0),q=e(1);if(V!==p||q!==S){const Y=t.createLinearGradient(0,0,i.width,0);Y.addColorStop(0,V),Y.addColorStop(1,q),t.fillStyle=Y,p=V,S=q}for(let Y=0;Y<n;Y++){if(m===void 0){let B=0;for(let W=s[Y];W<s[Y+1];W++)B=Math.max(B,d[W]);f[Y]=(B/255)**2*(F-3)}const G=2+f[Y]*I,k=U*Math.min(1,(n-Y)/6);for(const B of[D+Y*N,D-(Y+1)*N])t.globalAlpha=k,t.fillRect(B+1,F-G,N-2,G),t.globalAlpha=k*.2,t.fillRect(B+1,F+2,N-2,G*.19)}}function E(){if(cancelAnimationFrame(A),!o||document.hidden||!v.size&&(i.hidden||x.matches)){m=void 0,i.hidden=!0;return}v.size?(m=void 0,i.hidden=!1):m??=performance.now(),A=requestAnimationFrame(T)}document.addEventListener("visibilitychange",E);function b(y,R=!1){let I=!1;y.addEventListener("playing",()=>{v.add(y),E()});for(const U of["pause","waiting","ended","emptied","error"])y.addEventListener(U,()=>{v.delete(y),E()});return async function(){if(!(!t||!window.AudioContext))try{if(r??=new AudioContext,r.state!=="running"&&await r.resume(),I)return;if(!o){const N=r.createAnalyser();N.fftSize=d.length*2,N.smoothingTimeConstant=.78;for(let F=0;F<=n;F++){const V=40*350**(F/n);s[F]=Math.min(d.length,Math.max(F?s[F-1]+1:1,Math.round(V*N.fftSize/r.sampleRate)))}N.connect(r.destination),o=N}let D=r.createMediaElementSource(y);R&&(a=[160,1100,4500].map((N,F)=>{const V=r.createBiquadFilter();return V.type=["lowshelf","peaking","highshelf"][F],V.frequency.value=N,V.gain.value=c[F],D.connect(V),D=V,V}),l=r.createGain(),l.gain.value=10**(u/20),D.connect(l),D=l),D.connect(o),I=!0,E()}catch{E()}}}return{connect:b,configure:h}}const J_="modulepreload",$_=function(i){return"/ipod/"+i},Ec={},Xu=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let l=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=o?.nonce||o?.getAttribute("nonce");s=l(t.map(c=>{if(c=$_(c),c in Ec)return;Ec[c]=!0;const u=c.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":J_,u||(d.as="script"),d.crossOrigin="",d.href=c,a&&d.setAttribute("nonce",a),document.head.appendChild(d),u)return new Promise((f,g)=>{d.addEventListener("load",f),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};function Q_(i,e,t){const n=getComputedStyle(e),s=e.offsetTop,r=e.offsetWidth,o=e.firstElementChild.clientHeight;i.save(),i.fillStyle=getComputedStyle(e.closest(".ipod-lcd")).backgroundColor,i.fillRect(0,s,i.canvas.width,i.canvas.height-s),i.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,i.textBaseline="middle";for(const a of Array.from(e.children)){const l=a,c=l.offsetTop,u=l.classList.contains("selected");if(u){const _=i.createLinearGradient(0,c,0,c+o);_.addColorStop(0,"#6eb6f8"),_.addColorStop(1,"#2371ce"),i.fillStyle=_,i.fillRect(0,c,r,o)}i.fillStyle=u?"white":n.color;const h=c+o/2,d=l.querySelector(".lcd-setting-value"),f=l.querySelector(".lcd-menu-arrow"),g=d?d.offsetLeft:r-(f?38:14);i.save(),i.beginPath(),i.rect(14,c,Math.max(0,g-14),o),i.clip(),i.fillText(l.firstChild?.textContent??"",14,h),i.restore(),d&&i.fillText(d.textContent??"",d.offsetLeft,h),f&&(i.beginPath(),i.moveTo(r-28,h-8),i.lineTo(r-20,h),i.lineTo(r-28,h+8),i.lineWidth=4,i.strokeStyle=i.fillStyle,i.stroke())}if(!t.hidden){const a=i.canvas.width,l=i.createLinearGradient(r,0,a,0);l.addColorStop(0,"#b8c1ca"),l.addColorStop(.17,"#dbe2e8"),l.addColorStop(1,"#eaf0f4"),i.fillStyle=l,i.fillRect(r,s,a-r,t.offsetHeight);const c=t.firstElementChild,u=i.createLinearGradient(r,0,a,0);u.addColorStop(0,"#6388ae"),u.addColorStop(.09,"#77a3cf"),u.addColorStop(.24,"#b9d8ef"),u.addColorStop(.36,"#89b5df"),u.addColorStop(.6,"#7caddd"),u.addColorStop(1,"#94bfe9"),i.fillStyle=u,i.fillRect(r,s+c.offsetTop,a-r,c.offsetHeight)}i.restore()}function ev(i,e){const t=document.createElement("canvas");t.width=640,t.height=480,t.setAttribute("layoutsubtree",""),t.setAttribute("content","drawable"),i.setAttribute("drawable","");const n=document.createElement("div");n.className="lcd-source",n.setAttribute("aria-hidden","true"),n.append(t),document.body.append(n);const s=t.getContext("2d"),r=document.createElement("canvas");r.width=t.width,r.height=t.height;const o=r.getContext("2d"),a=r.cloneNode(),l=a.getContext("2d"),c=new ls(r);c.colorSpace=zt,c.anisotropy=8;const u=matchMedia("(prefers-reduced-motion: reduce)");let h,d=0,f=!1;function g(){c.needsUpdate=!0,e()}function _(){const E=h;if(h=void 0,!E&&d&&!u.matches)return;if(cancelAnimationFrame(d),d=0,!E||u.matches||!f){o.drawImage(t,0,0),f=!0,g();return}l.drawImage(r,0,0);const b=performance.now(),{width:y,height:R}=r,I=i.querySelector("header").offsetHeight,U=R-I,D=E==="forward"?1:-1;function N(F){const V=u.matches?1:Math.min(1,(F-b)/180),q=D*Math.round(y*V*(2-V));o.drawImage(t,0,0,y,I,0,0,y,I),o.drawImage(a,0,I,y,U,-q,I,y,U),o.drawImage(t,0,I,y,U,D*y-q,I,y,U),g(),d=V<1?requestAnimationFrame(N):0}N(b)}let m=!!(s.drawElementImage&&t.requestPaint),p=0,S=!1;const x=i.querySelector("header");let v="",A=-1;async function M(){if(!S){S=!0;try{const{default:E}=await Xu(async()=>{const{default:y}=await import("./html2canvas.esm-DXEQVQnt.js");return{default:y}},[]);let b;do{b=p;const y=await E(i,{scale:1,width:640,height:480,logging:!1,ignoreElements:R=>R.tagName==="CANVAS"||R.tagName==="MAIN"||R.id==="startup"});b===p&&(s.drawImage(y,0,0),v=x.outerHTML,_())}while(b!==p&&A!==p)}finally{S=!1}}}function T(E){E&&(h=E),p++,m?t.requestPaint():M()}if(m){let E=-1;t.append(i),t.addEventListener("paint",()=>{if(!(!m||E===p))try{s.drawElementImage(i,0,0,640,480),E=p,_()}catch{m=!1,n.append(i),T()}})}else n.append(i);return{texture:c,requestPaint:T,paintSelection(E,b){if(m||!f||h||v!==x.outerHTML){T();return}A=++p,Q_(s,E,b),_()},get paintingSnapshot(){return S}}}const tv="data:audio/wav;base64,UklGRqQKAABXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YYAKAAAAAAAAAAAsACwAhgBZAAAAAABZAFkAAACn/wAAhgBZAPT+9P5ZAFkAp/9N/9T/hgCzACwAWQCzAIYAswDfAIYALAB6//T+Tf8AAAAA3wCSAQAA1P+GALMAZgFmAVkAev8sAN8ALAAsAIYAhgCGAAAAp/9ZAIYATf8h/wAATf96/1kATf+a/kH+uv3b/IH8mv6GACwAAACn/9T/swA5Ad8ALAAsAIH87vrU/3r/uv3U/ywAIf8U/qf/3wAAAN8AOQGGAHr/B/3B+hv7NP3H/pr++/t0+/T+swBmAewBOQHfADkBZgGzAL8B7AGzAJ8C+QLsAZIBZgEMAYYAvwGzAOwBjASSAdT/LADfAAwB3wAsAK78x/4MAfv7gfzH/kH+bv70/nr/jv30/gwBjv0U/tT/bv4U/hT+Qf6a/lkAZgGzAAwBkgFmAQAAbv5B/iH/WQAsADkBvwEh//T+swDfACwAIf/H/nr/DAHfAN8ARgJZAPT+OQFyAjkB5/37+2H9If/sAQUE3wCO/Xr/7AEMAW7+uv05AWYBWQDMAvkCOQH0/jT9FP4MAXICOQFyApIBbv5ZAFkAIf8AANT/mv4H/dT/AABN//kCswAU/m7+5/3n/fT+kgH0/gf9swBB/tv8AACGAHr/Qf4U/pr+bv7n/UH+If9u/sf+9P4U/uf99P6zAHr/x/4sAAAAswDfAE3/mv4h/9T/p//U/wwBJQMFBJIB1P/U/9T/1P/U/7MAhgAsALMAkgFGAhkCvwFGAp8CkgHn/dv8hgCSAZIB5QRsBVID7AFmAZIBev8AAOUEMgTfAAwBDAEMAQwBWQCn/6f/hgCGABT+lPrh+Qf9p/96/7r9bv4sAE3/x/6n/wAAAAC1+RDskeFK5mH9KBzZMX8xVRyO/evh2dXY3ALy2AqCHHsfXRJGAqL0tutD8Cf8ZQjXEaMUKg5h/YPuV+c36IL1bAXKEN0VUBHFBY/2nPA19jT9pQa9DyoOXwSU+uLy4vJU/DcPwCi6KyUKGOJuyWjFE9eP9u8aZTbkOfsip//Y4yzZ8t6j7dT/PRMuIPUe0Q0V9zfo/uYC8uwBJBFcGd0V3gfI91zyHPTo9k3/MgRmAQAALABmAYYALABfBPkC9P5mAX8DUgPZA1IDOQH0/o79Qf4sAJr+gfz0/nICEgXFBdkDAAAb+074m/cB+RT+fwOlBtIGfwOa/kj7+/s0/SH/nwLMAmYBWQDn/Sf8zvu6/fT+If/sAawDUgNGAiH/J/zO+xT+WQCSAX8D7AHfAFIDZgEU/o79x/5N/7r9bv7fAL8BcgLfAOf9NP1u/qf/1P8h/+f9jv2O/dv8jv2a/m7+Tf85AcwCOQFh/TT95/0H/W7+p/96/yH/FP66/a789P4ZAm7+uv1GAgwBmv70/mYBcgJB/if8FP66/dv8Qf70/tT/3wCGAE3/5/2a/kH+FP4ZAn8DDAHU/wAAswBN/0H+WQBN/479FP4h/xkCjAQlA9T/ev8ZAsf+NP2GAEH+Tf+sAyUDWQCa/tT/If8h/wwBmv6zAOUEzAKn/0H+p/8sACH/9P4sAOwBDAFN//T+If/U/ywA7AFSAwAAFP45AZIBLAAh/7r9bv4AAAwBev8U/t8ADAFN//T+If9mAZ8CkgFB/hT+hgAH/Sf8If8AACwAp/+n/6f/9P7b/Af91P+zADkB9P50+/v7mv4sAEH+p/8lAywATf8AAAAAswAsAE3/ev9yAlkAQf7sAQAATf8lA38DZgF6/wAA1P8AAIYAx/4MAX8DGQKGAAAAWQDU/9T/swBZACwALADU/3r/p/9N//T+x/4h/4YAAABN/wAAp/9N/3r/p/9N/03/Tf/H/oYA3wB6/98ARgI5AXr/If/fAOwBLAAh/1kAWQDU/1kAhgAsAHr/1P8MAd8A3wAsAKf/swAMAaf/mv56/7MALAAAALMAGQIlA+wBLABZADkB3wDU/7MAOQGzADkBLABN/98AvwEMAU3/If+zAFkA1P8AAG7+Yf30/jkBGQJZAPT+1P8sAKf/LAAAAKf/AADU/3r/1P8MAXICDAF6/wAAWQAsAFkAWQAsAAAAswCGACwA3wCGAIYADAGzACwALADfAKf/ev85Acf+uv0AAHr/x/5N/wAAev9B/nr/AAB6/4YAWQAAAIYAhgDU/3r/p/8sAIYAp/8AAHICJQO/AQAAp/9ZAHr/ev+zAFkALACGACwA1P/U/9T/Tf/U/4YAp//U/7MAhgCGAHr/5/3b/GH9Tf96/ywAkgE5AbMAhgBZAFkAWQCGAIYAswCGAAAALAAsACwAhgCGAIYA3wDMAjIEnwLfANT/If8h/03/1P8sAKf/p/9mASwAbv70/sf+mv7U/2YBzALsAdT/Tf96/5r+Qf7U/1kALABN/yH/3wAsAE3/DAGGAJr+9P4AAKf/x/66/SH/cgJmAaf/DAFmAYYAhgBZAIYALAB6/0H+x/6zAFkAIf+a/sf+p/8AACwALADH/iH/DAEsAE3/p/9N/8f+mv4h/5r+bv5N/8f+9P4h/0H+9P4sADkBev/0/jkBev9B/iwAp/8h/03/ev9N/3r/WQCn/03/1P9N/3r/p/+n/3r/p//U/3r/p/96/03/hgA5AQwBWQDU/3r/If9ZAGYBWQDU/wAA1P/U/9T/p/8AAIYAZgFGAmYB1P+zABkCOQEAAKf/ZgG/AfT+9P4sAPT+Tf/U//T+If8AAN8AOQEAAE3/ZgFmAXr/LACzAAAA9P56/zkB1P96/wAA9P7U/4YAp/8h/6f/hgDU/1kADAEsAN8AkgGzACwAWQCGAIYAhgBZAFkAswAAACH/p/+zADkBDAGGADkBDAGGADkBswDU/9T/1P+n/wAAWQCn/9T/LAD0/nr/WQBN/8f+Tf8sALMAAADH/nr/DAEAAHr/WQCzALMALAAMATkBAABZAAAAIf8AALMAswBZAFkAhgCGALMAWQB6/yH/p/8sAIYALADU/6f/p/9ZAKf/x/4AAIYALADU/9T/AAAAACwAp/96/wAAp//U/ywAAAB6/yH/1P8sANT/AAAsAFkAp/9N/yH/ev+n/8f+p/85AdT/ev8sACwALAAsACwAWQCGACwAAADU//T+x/5N/03/ev8AAIYAAAAh/3r/9P70/qf/p/+n/6f/LACGAAAAhgBZAE3/ev/U/6f/1P8sALMAWQAsAFkAAACn/9T/1P96/6f/AACGAIYAWQCzAIYALABZAFkAAACn/9T/WQCzAFkAAACn/3r/p/+n/6f/p//U/ywALAAsAFkA1P9N/6f/AADU/6f/p/8AAFkAAACn/9T/p/8AAFkAAACn/9T/LADU/wAAhgAAAKf/AADU/9T/AADU/6f/AAAAAKf/LAAsANT/AAAsACwAAAAsACwA1P/U/9T/1P/U/wAAAAAAAAAAAAAAANT/1P8sAAAA1P8sACwALAAAANT/AAAAAAAAAAAAAAAAAAAAANT/AAAsACwAAAAAAAAA1P8AAAAAAAAAAAAALAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";let Xn,ys,Uo,Cc=0;function qu(i){return Uo??=fetch(tv).then(e=>{if(!e.ok)throw new Error(`Click-wheel sound returned HTTP ${e.status}`);return e.arrayBuffer()}).then(e=>i.decodeAudioData(e)).catch(e=>{throw Uo=void 0,e}),Uo}async function nv(){window.AudioContext&&(Xn??=new AudioContext({latencyHint:"interactive"}),await qu(Xn))}function iv(){const i=Xn;if(!i)return;const e=++Cc,t=performance.now();Promise.all([qu(i),i.state==="running"?void 0:i.resume()]).then(([n])=>{if(e!==Cc||performance.now()-t>150)return;ys||(ys=i.createGain(),ys.gain.value=.5,ys.connect(i.destination));const s=i.createBufferSource();s.buffer=n,s.connect(ys),s.start()}).catch(()=>{})}function Rc(){window.AudioContext&&(Xn??=new AudioContext({latencyHint:"interactive"}),Xn.state!=="running"&&Xn.resume().catch(()=>{}))}function sv(){if(!Xn||Xn.state!=="running")return;const i=Xn;for(let e=0;e<6;e++){const t=i.currentTime+Math.floor(e/2)*.85+e%2*.21,n=i.createOscillator(),s=i.createGain();n.frequency.value=880,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.12,t+.01),s.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(s).connect(i.destination),n.onended=()=>{n.disconnect(),s.disconnect()},n.start(t),n.stop(t+.16)}}function Pc(i){const[e,t,n]=i.replace(",",".").split(":").map(Number);return e*3600+t*60+n}function rv(i){const e=[];for(const t of i.trim().replace(/\r/g,"").split(/\n[ \t]*\n/)){const n=t.match(/^(?:\d+\n)?(\d+:\d{2}:\d{2}[,.]\d{3}) --> (\d+:\d{2}:\d{2}[,.]\d{3})[^\n]*\n([\s\S]+)/);if(!n)continue;const s=Pc(n[1]),r=Pc(n[2]);r>s&&e.push({start:s,end:r,text:n[3].trim()})}return e.sort((t,n)=>t.start-n.start)}function ov(i,e){const t=document.createElement("section");t.className="lcd-lyrics";let n=[],s="",r,o,a=-1,l=0,c,u;function h(){clearTimeout(u),c=void 0}function d(){const f=i(),g=n.findIndex(p=>p.end>f),_=g>=0&&n[g].start<=f?g:-1,m=g<0?Math.max(0,n.length-1):g;return a===_&&l===m?!1:(a=_,l=m,!0)}return{panel:t,follow:h,sync:d,async open(f){if(h(),o===f&&n.length)return;r?.abort();const g=r=new AbortController;o=f,n=[],s="Loading lyrics…";try{const _=await fetch("/ipod/"+f,{signal:g.signal});if(!_.ok)throw new Error("Unavailable subtitles");const m=rv(await _.text());if(g.signal.aborted)return;n=m}catch{if(g.signal.aborted)return}s="Lyrics unavailable",d(),e()},turn(f){n.length&&(c=Math.max(0,Math.min(n.length-1,(c??l)+f)),clearTimeout(u),u=window.setTimeout(()=>{h(),e()},3e3),e())},render(){if(d(),t.replaceChildren(),!n.length){t.textContent=s;return}const f=Math.max(0,Math.min((c??l)-1,n.length-3));for(let g=f;g<Math.min(f+3,n.length);g++){const _=document.createElement("p");_.textContent=n[g].text,_.classList.toggle("current",g===a),t.append(_)}}}}const av="/ipod/assets/shuffle-1766485-CcEcisVS.png",lv="/ipod/assets/repeat-8462984-Dvc8Fgxi.png";function Yu(i){const e=Number(on("rating."+i.file));return Number.isInteger(e)&&e>=0&&e<=5?e:0}function Lc(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function cv(i,e,t,n,s){const r=new Audio,o=e.connect(r,!0);r.preload="none",r.volume=t.playbackVolume;let a=[],l=[],c=t.shuffle;function u(z){if(z==="Songs")return Lc(l);if(z!=="Albums")return l.slice();const K=new Map;for(const ce of l){const ae=JSON.stringify([ce.artist,ce.album]);K.has(ae)||K.set(ae,[]),K.get(ae).push(ce)}return Lc([...K.values()]).flatMap(ce=>ce.sort((ae,re)=>ae.track-re.track))}function h(){const z=a[d];z&&t.shuffle!==c&&(a=u(t.shuffle),d=a.indexOf(z)),c=t.shuffle,r.volume=t.playbackVolume,r.playbackRate=z?.kind==="audiobook"?t.audiobookRate:1;const K=z?.gainDb;e.configure(t.eq,t.soundCheck&&typeof K=="number"&&Number.isFinite(K)?Math.max(-24,Math.min(12,K)):0)}let d=-1,f="",g=0,_="progress",m,p=-1;const S=document.createElement("section");S.className="lcd-playing",S.innerHTML=`<div class="lcd-counter"><span class="lcd-track-count"></span><span class="lcd-play-modes"><i class="lcd-repeat-mode" aria-label="Repeat"></i><i class="lcd-shuffle-mode" aria-label="Shuffle"></i></span></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-rating" role="img"></div>
    <div class="lcd-times"><span></span><span></span></div>`;const x=S.querySelector(".lcd-rating");for(let z=0;z<5;z++)x.append(document.createElement("span"));const v=ov(()=>r.currentTime,()=>{_==="lyrics"&&!S.hidden&&i()});S.append(v.panel);const A=S.querySelector("img");A.onload=i,A.onerror=()=>{_==="artwork"&&(_="rating"),i()};const M=S.querySelector(".lcd-track-count"),T=S.querySelector(".lcd-repeat-mode"),E=S.querySelector(".lcd-shuffle-mode");T.style.setProperty("--play-mode-icon",`url("${lv}")`),E.style.setProperty("--play-mode-icon",`url("${av}")`);const[b,y,R]=Array.from(S.querySelectorAll(".lcd-credits > *")),I=S.querySelector(".lcd-level > div"),[U,D]=Array.from(S.querySelectorAll(".lcd-times span"));function N(z){return`${Math.floor(z/60)}:${String(z%60).padStart(2,"0")}`}function F(){clearTimeout(m),v.follow(),_="progress"}function V(z){_="volume",r.volume=t.adjustPlaybackVolume(z),clearTimeout(m),m=window.setTimeout(()=>{F(),S.hidden||i()},2e3),i()}function q(){f="",o(),r.play().catch(z=>{z.name!=="AbortError"&&(f="Unable to play",i())})}let Y,G;function k(){if(G?.kind==="audiobook"){const z=r.ended?0:Y??r.currentTime;Xt("book."+G.file,String(z))}}function B(z){const K=z.chapters;if(!K?.length)return-1;const ce=K.findIndex(ae=>ae.start>(Y??r.currentTime));return ce<0?K.length-1:ce-1}let W=0;function oe(){a[d]&&(k(),Xt("playback",JSON.stringify({file:a[d].file,seconds:r.ended&&G?.kind==="audiobook"?0:Y??r.currentTime,queue:a.map(z=>z.file),original:l.map(z=>z.file)})),W=performance.now())}r.onloadedmetadata=()=>{Y!==void 0&&Number.isFinite(r.duration)&&(r.currentTime=Math.min(Y,r.duration),Y=void 0)},r.addEventListener("seeked",oe),window.addEventListener("pagehide",oe),document.addEventListener("visibilitychange",()=>{document.hidden&&oe()});function ie(z,K,ce){const ae=_==="lyrics";k(),F(),d=z;const re=a[z];G=re;const Te=re.kind==="audiobook"?Number(on("book."+re.file)):0;Y=ce??K??(Number.isFinite(Te)&&Te>0?Te:void 0),g=Yu(re);const We="/ipod/";r.src=We+re.file,ae&&re.lyrics&&(_="lyrics",v.open(re.lyrics)),h(),A.getAttribute("src")!==We+re.cover&&(A.src=We+re.cover),y.textContent=re.artist,R.textContent=re.album,K===void 0?(q(),oe()):(r.preload="metadata",r.load()),i()}return r.onplay=i,r.onpause=()=>{oe(),i()},r.ondurationchange=r.ontimeupdate=()=>{if(!r.paused&&performance.now()-W>=5e3&&oe(),_==="lyrics"){!S.hidden&&v.sync()&&i();return}!S.hidden&&_!=="volume"&&(p!==Math.floor(r.currentTime)||S.dataset.duration!==String(r.duration))&&i()},r.onerror=()=>{f="Unable to play",i()},r.onended=()=>{!r.ended||!a[d]||(G?.kind==="audiobook"?oe():s(a[d]),t.repeat==="One"?ie(d):d+1<a.length?ie(d+1):t.repeat==="All"&&a.length?ie(0):i())},{applySettings:h,restore(z){const K=on("playback");if(!(!K||d>=0))try{const ce=JSON.parse(K);if(!ce||!Number.isFinite(ce.seconds)||ce.seconds<0)return;const ae=new Map(z.map(We=>[We.file,We])),re=ae.get(ce.file);if(!re)return;const Te=We=>Array.isArray(We)?We.flatMap(Ve=>ae.get(Ve)??[]):[];a=Te(ce.queue),a.includes(re)||(a=[re]),l=Te(ce.original),l.includes(re)||(l=a.slice()),ie(a.indexOf(re),ce.seconds)}catch{}},panel:S,get volume(){return Math.min(r.volume,t.volumeLimit)},get active(){return d>=0},get paused(){return r.paused},render(){const z=a[d],K=B(z);b.textContent=z.chapters?.[K]?.title??z.title,y.textContent=K>=0?z.title:z.artist,M.textContent=f||(K>=0?`Chapter ${K+1} of ${z.chapters.length}`:`${d+1} of ${a.length}`),T.hidden=t.repeat==="Off",T.dataset.mode=t.repeat==="One"?"one":"all",T.setAttribute("aria-label",t.repeat==="One"?"Repeat one":"Repeat all"),E.hidden=t.shuffle==="Off",E.dataset.mode=t.shuffle==="Albums"?"albums":"songs",E.setAttribute("aria-label",t.shuffle==="Albums"?"Shuffle albums":"Shuffle songs");const ce=Number.isFinite(r.duration)?r.duration:0;p=Math.floor(r.currentTime),S.dataset.duration=String(r.duration),S.dataset.mode=_,_==="lyrics"&&v.render(),_==="rating"&&(Array.from(x.children).forEach((re,Te)=>{re.textContent=Te<g?"★":"·"}),x.setAttribute("aria-label",g+" of 5 stars")),U.textContent=N(p),D.textContent=ce?"−"+N(Math.ceil(Math.max(0,ce-r.currentTime))):"−–:––";const ae=_==="volume"?r.volume:ce?r.currentTime/ce:0;I.style.width=`${100*Math.min(1,ae)}%`},start(z,K,ce,ae){l=z.slice(),c=t.shuffle,a=u(ce?"Songs":c);const re=ce?0:a.indexOf(z[K]);!ce&&c!=="Off"&&(a=[...a.slice(re),...a.slice(0,re)]);const Te=l;return ie(ce||c!=="Off"?0:re,void 0,ae),We=>{l!==Te||r.ended||r.error||(We?r.pause():r.paused&&q())}},toggle(){d<0||(r.paused?q():r.pause())},skip(z){const K=G?.chapters;if(G&&K?.length){const ce=B(G),ae=z<0&&(Y??r.currentTime)-K[ce].start>3?ce:Math.max(0,ce+z);if(ae<K.length){r.readyState===0?Y=K[ae].start:(Y=void 0,r.currentTime=K[ae].start),oe(),i();return}}z<0&&(r.currentTime>3||d===0)?r.currentTime=0:d+z>=0&&d+z<a.length&&ie(d+z)},startScan(z){if(d<0||!Number.isFinite(r.duration))return;const K=r.src,ce=!r.paused,ae=performance.now();r.pause();function re(){if(r.src!==K)return;const We=performance.now()-ae>1800?3:1;r.currentTime=Math.max(0,Math.min(r.duration-.05,r.currentTime+We*z))}re();const Te=window.setInterval(re,150);return()=>{clearInterval(Te),ce&&r.src===K&&q()}},nextDisplayMode(){clearTimeout(m);const z=a[d].lyrics;_==="rating"&&z?(_="lyrics",v.open(z)):_==="lyrics"||_==="rating"?F():_==="seek"?_=A.naturalWidth?"artwork":"rating":_=_==="artwork"?"rating":"seek",i()},resetBar:F,turn(z){if(_==="lyrics")return v.turn(z);if(_==="rating"){const K=Math.max(0,Math.min(5,g+z));K!==g&&(g=K,Xt("rating."+a[d].file,String(g)),n(),i())}else _==="seek"?(Number.isFinite(r.duration)&&(r.currentTime=Math.min(r.duration,Math.max(0,r.currentTime+z*5))),i()):V(z)}}}function uv(){const i=new Map;function e(t){const n=i.get(t);if(n)return n;let s={count:0,lastPlayed:0};try{const r=JSON.parse(on("plays."+t)??"null");r&&Number.isSafeInteger(r.count)&&r.count>0&&Number.isFinite(r.lastPlayed)&&(s={count:r.count,lastPlayed:r.lastPlayed})}catch{}return i.set(t,s),s}return{finish(t){const n={count:e(t.file).count+1,lastPlayed:Date.now()};i.set(t.file,n),Xt("plays."+t.file,JSON.stringify(n))},playlists(t){const n=t.filter(r=>e(r.file).count>0).sort((r,o)=>e(o.file).lastPlayed-e(r.file).lastPlayed),s=n.slice().sort((r,o)=>e(o.file).count-e(r.file).count);return{recent:n,most:s.slice(0,25)}}}}function hv(i){const e={name:"On-The-Go",songs:[],children:[]},t=[];let n=[];const s=l=>Array.isArray(l)?l.filter(c=>typeof c=="string"):[];try{const l=JSON.parse(on("onTheGo")??"[]");if(n=s(Array.isArray(l)?l:l?.draft),Array.isArray(l?.saved))for(const c of l.saved)t.push({menu:{name:`New Playlist ${t.length+1}`,songs:[]},files:s(c)})}catch{}const r=["Save Playlist","Clear Playlist"].map(l=>({name:l,initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:l,action(){if(!e.songs.length)return"back";if(l==="Save Playlist"){const c=e.songs.slice(),u={name:`New Playlist ${t.length+1}`,songs:c};t.push({menu:u,files:c.map(h=>h.file)}),i(u)}return e.songs=[],a(),"back"}}]}));function o(){const l=e.songs;e.children=l.length?[...l.map(c=>({name:c.title})),...r]:[]}function a(){n=e.songs.map(l=>l.file),Xt("onTheGo",JSON.stringify({draft:n,saved:t.map(l=>l.files)})),o()}return{menu:e,savedMenus:t.map(l=>l.menu),persist:a,restore(l){const c=new Map(l.map(h=>[h.file,h])),u=h=>h.flatMap(d=>c.get(d)??[]);e.songs=u(n);for(const h of t)h.menu.songs=u(h.files);o()}}}function dv(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.firstName=="string"&&typeof e.lastName=="string"&&!!(e.firstName+e.lastName).trim()&&Array.isArray(e.fields)&&e.fields.every(t=>t&&typeof t.label=="string"&&typeof t.value=="string")}function Fo(i,e){return(e?[i.lastName,i.firstName]:[i.firstName,i.lastName]).filter(Boolean).join(e?", ":" ")}function fv(){const i={name:"Contacts",children:[]};let e=[];return{menu:i,async load(){const t=await fetch("/ipod/contacts/library.json");if(!t.ok||t.headers.get("content-type")?.includes("text/html"))return;const n=await t.json();if(!Array.isArray(n)||!n.every(dv))throw new Error("Invalid contacts catalog");e=n},update(t,n){i.children=e.slice().sort((s,r)=>Fo(s,t).localeCompare(Fo(r,t))).map(s=>({name:Fo(s,n),contact:s}))}}}const Ls=4;function pv(i,e,t){for(const n of e.fields.slice(t,t+Ls)){const s=document.createElement("li");s.className="lcd-contact-field";const r=document.createElement("small");r.textContent=n.label;const o=document.createElement("span");o.textContent=n.value,s.append(r,o),i.append(s)}}function mv(i,e=t=>t){const t=["Movies","Music Videos","TV Shows","Video Podcasts"].map(m=>({name:m,children:[]})),n={name:"Videos",children:[...t]};async function s(){const m=await fetch("/ipod/videos/library.json");if(!m.ok||m.headers.get("content-type")?.includes("text/html"))return;const p=await m.json();if(Array.isArray(p))for(const S of t)S.children=p.filter(x=>x&&typeof x.title=="string"&&typeof x.file=="string"&&Array.isArray(x.categories)&&x.categories.includes(S.name)).map(x=>({name:x.title,video:x.file}))}const{ctx:r,texture:o}=Zs(),a=document.createElement("video");a.playsInline=!0,a.preload="none";let l=!1,c=!0,u=!1,h,d="";function f(){if(!l)return;if(r.fillStyle="#000",r.fillRect(0,0,320,240),a.readyState>=2&&a.videoWidth){const p=240/a.videoHeight,S=c?Math.min(320/a.videoWidth,p):p,x=a.videoWidth*S,v=a.videoHeight*S;r.drawImage(a,(320-x)/2,(240-v)/2,x,v)}const m=d?e(d):a.ended?e("Replay"):a.paused&&a.readyState>=2?e("Paused"):"";if(u&&!d&&Number.isFinite(a.duration)&&a.duration>0){const p=Math.floor(a.currentTime),S=Math.ceil(Math.max(0,a.duration-a.currentTime)),x=E=>`${Math.floor(E/60)}:${String(E%60).padStart(2,"0")}`,v=22,A=194,M=276,T=9;r.save(),r.beginPath(),r.roundRect(v,A,M,T,3),r.strokeStyle="rgba(255,255,255,.8)",r.lineWidth=1,r.fillStyle="rgba(0,0,0,.55)",r.fill(),r.stroke(),r.clip(),r.fillStyle="#f6f6f6",r.fillRect(v,A,M*Math.min(1,a.currentTime/a.duration),T),r.restore(),r.font="bold 13px sans-serif",r.fillStyle="#fff",r.save(),r.shadowColor="#222",r.shadowBlur=2,r.textAlign="left",r.fillText(x(p),v,222),r.textAlign="right",r.fillText("−"+x(S),v+M,222),r.restore()}else m&&(r.fillStyle="rgba(0,0,0,.72)",r.fillRect(0,212,320,28),r.fillStyle="#fff",r.textAlign="center",r.font="600 13px sans-serif",r.fillText(m,160,231));o.needsUpdate=!0,i()}function g(){h=void 0,f(),l&&!a.paused&&!a.ended&&a.requestVideoFrameCallback&&(h=a.requestVideoFrameCallback(g))}function _(){d="",a.play().catch(m=>{!l||m.name==="AbortError"||(d="Unable to play video",f())})}return a.onplaying=()=>{d="",h===void 0&&g()},a.ontimeupdate=()=>{"requestVideoFrameCallback"in a||f()},a.onloadeddata=a.onseeked=a.onpause=a.onended=f,a.onerror=()=>{d="Unable to load video",f()},{menu:n,texture:o,loadLibrary:s,open(m,p,S){l=!0,c=S,u=!1,a.src="/ipod/"+m,a.volume=p,_(),f()},toggle(){a.paused?_():a.pause()},get scrubbing(){return u},toggleScrubber(){u=!u,f()},seek(m){Number.isFinite(a.duration)&&(a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+m)))},setVolume(m){a.volume=m},close(){l=!1,h!==void 0&&a.cancelVideoFrameCallback(h),h=void 0,a.pause(),a.removeAttribute("src"),a.load()}}}const gv="/ipod/assets/breakdance-blue-Bsmvjc_L.webp",_v="/ipod/assets/breakdance-handstand-CBN06EmE.webp",vv="/ipod/assets/breakdance-profile-C1p5wprQ.webp",xv="/ipod/assets/breakdance-trio-DpGTCjrR.webp",Sv="/ipod/assets/campaign-pink-CEKyC_HX.webp",Mv="/ipod/assets/campaign-purple-RODjmsAw.webp",yv="/ipod/assets/dance-blue-Ds4gfDfF.webp",Av="/ipod/assets/dance-lime-CzjdZ8HW.webp",bv="/ipod/assets/dance-magenta-DOeNnVAO.webp",wv="/ipod/assets/dance-yellow-RH4hwqbl.webp",Tv="/ipod/assets/hip-hop-duet-Cvn7QuLk.webp",Ev="/ipod/assets/hip-hop-green-7xmP9EXA.webp",Cv="/ipod/assets/hip-hop-pink-8VpYNYbf.webp",Rv="/ipod/assets/portrait-fuchsia-CX_LhqIr.webp",Pv="/ipod/assets/portrait-headband-C6kimeS9.webp",Lv="/ipod/assets/portrait-mint-CT_gx3Z5.webp",Dv="/ipod/assets/portrait-scarlet-DKK-wY88.webp",Nv="/ipod/assets/portrait-sky-BphYGuXU.webp",Iv="/ipod/assets/portrait-violet-zI_WgBBb.webp",Uv="/ipod/assets/rock-green-CDS9XUw7.webp",Fv="/ipod/assets/rock-purple-cCXTPUTY.webp",Ov="/ipod/assets/rock-yellow-3_dMfXfM.webp",kv="/ipod/assets/saturday-blue-BOMiconG.webp",Bv="/ipod/assets/saturday-green-DHlVxpOD.webp",zv="/ipod/assets/saturday-reach-beRkcB-g.webp",Hv="/ipod/assets/stereo-rock-duet-yw3cxo-B.webp",Vv="/ipod/assets/stereo-rock-gold-D57N45Eb.webp",Gv="/ipod/assets/stereo-rock-jump-DJZm0RKF.webp",Wv="/ipod/assets/wired-green-C2svlXSB.webp",Xv="/ipod/assets/wired-orange-gQE8JwF6.webp",qv=["Off","Push Across","Push Down","Wipe Across","Wipe Down","Wipe From Center","Cube Across","Cube Down","Dissolve","Page Flip","Radial","Swirl"],Et=320,yt=240,Dc=Uint16Array.from({length:256},(i,e)=>{const t=e/255;return Math.round(4095*(t<=.04045?t/12.92:((t+.055)/1.055)**2.4))}),Yv=Uint8ClampedArray.from({length:4096},(i,e)=>{const t=e/4095;return 255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055)});function Zv(i,e){const t=document.createElement("canvas");t.width=Et,t.height=yt;const n=t.getContext("2d",{willReadFrequently:!0});function s(l){return n.drawImage(l,0,0,Et,yt),n.getImageData(0,0,Et,yt).data}const r=s(i),o=s(e),a=new ImageData(Et,yt);return a.data.fill(255),(l,c)=>{for(let u=0;u<r.length;u+=4)for(let h=u;h<u+3;h++){const d=Dc[r[h]];a.data[h]=Yv[Math.round(d+(Dc[o[h]]-d)*c)]}l.putImageData(a,0,0)}}function Nc(i,e,t,n){const s=n?yt:Et,r=n?Et:yt,o=Math.sin(t),a=Math.cos(t);if(a<1e-4)return;const l=h=>{const d=(h-.5)*s,f=s/2,g=1/(1.6-.6*(a-d/f*o));return{pos:s/2+(d*a+f*o)*g,extent:r*g}};let c=l(0);const u=Math.ceil(s/2);for(let h=0;h<u;h++){const d=l((h+1)/u),f=d.pos-c.pos;if(f>0){const g=(r-c.extent)/2;n?i.drawImage(e,0,h*e.height/u,e.width,e.height/u,g,c.pos,c.extent,f+.6):i.drawImage(e,h*e.width/u,0,e.width/u,e.height,c.pos,g,f+.6,c.extent)}c=d}}function jv(i,e,t,n,s){const r=(o,a=0,l=0)=>i.drawImage(o,a,l,Et,yt);if(e.startsWith("Cube")){i.fillStyle="#08090a",i.fillRect(0,0,Et,yt);const o=s*Math.PI/2,a=e==="Cube Down",l=a?-1:1;Nc(i,t,-o*l,a),Nc(i,n,(Math.PI/2-o)*l,a);return}if(e.startsWith("Push")){const o=e==="Push Across"?Et:0,a=o?0:-yt;r(t,-o*s,-a*s),r(n,o*(1-s),a*(1-s));return}if(r(t),i.save(),e==="Page Flip"){r(n);const o=Et*(1-s),a=Math.sin(s*Math.PI)*54;if(o>0&&i.drawImage(t,0,0,t.width*o/Et,t.height,0,0,o,yt),a>.1){i.beginPath(),i.moveTo(o,0),i.quadraticCurveTo(o-a*.45,yt*.5,o-a,yt),i.quadraticCurveTo(o+a*.25,yt*.58,o,0),i.clip();const l=i.createLinearGradient(o-a,0,o+a*.1,0);l.addColorStop(0,"#697480"),l.addColorStop(.55,"#eff1f3"),l.addColorStop(1,"#a3abb3"),i.fillStyle=l,i.fillRect(o-a,0,a*1.2,yt)}}else{if(i.beginPath(),e==="Wipe Across")i.rect(0,0,Et*s,yt);else if(e==="Wipe Down")i.rect(0,0,Et,yt*s);else if(e==="Wipe From Center")i.rect(Et*(1-s)/2,yt*(1-s)/2,Et*s,yt*s);else{const o=Math.hypot(Et,yt)/2+2,a=-Math.PI/2,l=2*Math.PI*s,c=e==="Swirl"?Math.PI*1.5:0,u=c?64:1,h=(d,f)=>i.lineTo(Et/2+o*d*Math.cos(a+c*d+f),yt/2+o*d*Math.sin(a+c*d+f));i.moveTo(Et/2,yt/2);for(let d=1;d<=u;d++)h(d/u,0);i.arc(Et/2,yt/2,o,a+c,a+c+l);for(let d=u;d>=0;d--)h(d/u,l);i.closePath()}i.clip(),r(n)}i.restore()}function Kv(i){const e=document.createElement("canvas");e.width=Et,e.height=yt;const t=e.getContext("2d"),n=new ls(e);n.colorSpace=zt,n.generateMipmaps=!1,n.minFilter=It;let s=0,r=0;function o(){s++,r&&(cancelAnimationFrame(r),r=0,i(null))}async function a(l,c,u,h){if(l==="Off"){o();return}const d=++s;try{await Promise.all([c.decode(),u.decode()])}catch{d===s&&o();return}if(d!==s)return;let f=c;if(r){const x=e.cloneNode();x.getContext("2d").drawImage(e,0,0),f=x,cancelAnimationFrame(r)}const g=l==="Dissolve"?Zv(f,u):void 0,_=g?950:550;let m=performance.now(),p=0;function S(x){p+=Math.min(80,Math.max(0,x-m)),m=x;const v=Math.min(1,p/_);if(v>=1){r=0,i(null);return}const A=v*v*(3-2*v);g?g(t,A):jv(t,l,h?u:f,h?f:u,h?1-A:A),n.needsUpdate=!0,i(n),r=requestAnimationFrame(S)}S(m)}return{play:a,stop:o}}const Ic=[["saturday-blue","Saturday - Blue"],["breakdance-profile","Breakdance - Profile"],["portrait-scarlet","Portrait - Scarlet"],["dance-blue","Dance - Blue"],["breakdance-blue","Breakdance - Blue"],["stereo-rock-jump","Stereo Rock - Jump"],["breakdance-handstand","Breakdance - Handstand"],["dance-lime","Dance - Lime"],["portrait-violet","Portrait - Violet"],["campaign-purple","iPod Silhouettes · Purple"],["campaign-pink","iPod Silhouettes · Pink"],["wired-orange","iPod Silhouettes · Wired, October 2003"],["dance-yellow","Dance - Yellow"],["dance-magenta","Dance - Magenta"],["saturday-reach","Saturday - Reach"],["portrait-headband","Portrait - Headband"],["hip-hop-duet","Hip Hop - Duet"],["hip-hop-pink","Hip Hop - Pink"],["portrait-sky","Portrait - Sky"],["hip-hop-green","Hip Hop - Green"],["stereo-rock-duet","Stereo Rock - Duet"],["stereo-rock-gold","Stereo Rock - Gold"],["portrait-fuchsia","Portrait - Fuchsia"],["rock-yellow","Rock - Yellow"],["rock-purple","Rock - Purple"],["wired-green","iPod Silhouettes · Wired, November 2003"],["rock-green","Rock - Green"],["breakdance-trio","Breakdance - Trio"],["saturday-green","Saturday - Green"],["portrait-mint","Portrait - Mint"]];function Jv(i,e,t,n,s){const r=Ic.map(([,Y])=>({name:Y})),o={name:"Photo Library",children:r};function a(Y,G,k){const B="photos."+Y,W=on(B);let oe=W&&G.includes(W)?W:k;return{name:Y,value:()=>oe,initialIndex:()=>G.indexOf(oe),children:G.map(ie=>({name:ie,action(){return oe=ie,Xt(B,ie),"back"}}))}}const l=a("Time Per Slide",["Manual","2 Seconds","3 Seconds","5 Seconds","10 Seconds","20 Seconds"],"3 Seconds"),c=a("Repeat",["Off","On"],"Off"),u=a("Shuffle Photos",["Off","On"],"Off");on("photos.Transitions")==="Push"&&Xt("photos.Transitions","Push Across");const h=matchMedia("(prefers-reduced-motion: reduce)"),d=a("Transitions",qv,h.matches?"Off":"Dissolve"),f=Kv(t),g={name:"Slideshow Settings",children:[l,c,u,d]};let _,m;function p(Y){_=a("Music",["Off",...Y],"Off"),g.children=[l,_,c,u,d]}const S={name:"Photos",children:[o,g]},x={name:"Slideshow"};let v=[],A=0,M=!1,T;function E(){window.clearTimeout(T);const Y=parseInt(l.value());v.length&&!M&&Number.isFinite(Y)&&(T=window.setTimeout(()=>y(1),Y*1e3))}function b(Y){if(v=r.map((G,k)=>k),A=Y,u.value()==="On"){v.splice(Y,1);for(let G=v.length-1;G>0;G--){const k=Math.floor(Math.random()*(G+1));[v[G],v[k]]=[v[k],v[G]]}v.unshift(Y),A=0}M=!1,m=s(_.value()),E()}function y(Y){if(!v.length)return;const G=A+Y;if(G>=v.length&&c.value()!=="On"){I(),n();return}const k=v[A];A=c.value()==="On"?(G%v.length+v.length)%v.length:Math.max(0,G),e(),k!==v[A]&&V(k,v[A],Y<0),E()}function R(){M=!M,m?.(M),E()}function I(){f.stop(),window.clearTimeout(T),v=[],m?.(!0),m=void 0}const U=document.createElement("section");U.hidden=!0;const D=document.createElement("div");D.className="lcd-photo-grid";const N=document.createElement("div");N.className="lcd-photo-full",U.append(D,N);const F=[];function V(Y,G,k){const B=d.value(),W=on("photos.Transitions")===B;f.play(h.matches&&!W?"Off":B,F[Y],F[G],k)}function q(Y,G){const k=Y===x?v[A]??-1:r.indexOf(Y);if(U.hidden=Y!==o&&k<0,k<0&&f.stop(),U.hidden)return"";if(!F.length)for(const[W,oe]of Ic){const ie=document.createElement("div"),z=new Image;z.alt=oe,z.onload=()=>{U.hidden||i()},z.src=new URL(Object.assign({"../assets/photos/breakdance-blue.webp":gv,"../assets/photos/breakdance-handstand.webp":_v,"../assets/photos/breakdance-profile.webp":vv,"../assets/photos/breakdance-trio.webp":xv,"../assets/photos/campaign-pink.webp":Sv,"../assets/photos/campaign-purple.webp":Mv,"../assets/photos/dance-blue.webp":yv,"../assets/photos/dance-lime.webp":Av,"../assets/photos/dance-magenta.webp":bv,"../assets/photos/dance-yellow.webp":wv,"../assets/photos/hip-hop-duet.webp":Tv,"../assets/photos/hip-hop-green.webp":Ev,"../assets/photos/hip-hop-pink.webp":Cv,"../assets/photos/portrait-fuchsia.webp":Rv,"../assets/photos/portrait-headband.webp":Pv,"../assets/photos/portrait-mint.webp":Lv,"../assets/photos/portrait-scarlet.webp":Dv,"../assets/photos/portrait-sky.webp":Nv,"../assets/photos/portrait-violet.webp":Iv,"../assets/photos/rock-green.webp":Uv,"../assets/photos/rock-purple.webp":Fv,"../assets/photos/rock-yellow.webp":Ov,"../assets/photos/saturday-blue.webp":kv,"../assets/photos/saturday-green.webp":Bv,"../assets/photos/saturday-reach.webp":zv,"../assets/photos/stereo-rock-duet.webp":Hv,"../assets/photos/stereo-rock-gold.webp":Vv,"../assets/photos/stereo-rock-jump.webp":Gv,"../assets/photos/wired-green.webp":Wv,"../assets/photos/wired-orange.webp":Xv})[`../assets/photos/${W}.webp`],import.meta.url).href,F.push(z),ie.append(z),D.append(ie)}if(D.hidden=k>=0,N.hidden=k<0,k>=0){if(N.dataset.index!==String(k)){const W=F[k].cloneNode();W.onload=()=>{!U.hidden&&!N.hidden&&i()},N.replaceChildren(W),N.dataset.index=String(k)}}else{const oe=Math.floor(G/30)*30;F.forEach((ie,z)=>{const K=ie.parentElement;K.hidden=z<oe||z>=oe+30,K.classList.toggle("selected",z===G)})}const B=k>=0?k:G;return`${r[B].name}, ${B+1} of ${r.length}`}return{menu:S,library:o,entries:r,slideshow:x,setMusicChoices:p,transition:V,start:b,move:y,toggle:R,stop:I,panel:U,render:q}}function wr(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function $v(i,e){const t=document.createElement("section");t.className="lcd-quiz";const n=document.createElement("div"),s=document.createElement("ol"),r=document.createElement("footer");t.append(n,s,r);const o=new Audio,a=e.connect(o);let l=[],c=[],u=[],h,d="closed",f="",g=0,_=0,m=0,p=0,S=0,x=12,v=100,A=0,M,T=0;function E(){return n.textContent=f,s.replaceChildren(...u.map((D,N)=>{const F=document.createElement("li");return F.textContent=D.title,F.classList.toggle("selected",N===p),F})),r.textContent=`Score: ${g}     ${_}/${m}`,[f,u[p]?.title,r.textContent].filter(Boolean).join(", ")}function b(D){d==="playing"&&(d="feedback",o.pause(),m++,D&&(_++,g+=v),f=D?`Correct! +${v}`:`Answer: ${h.title}`,i(),M=window.setTimeout(I,1500))}function y(){d="error",o.pause(),u=[],f="Clip unavailable. Press Center to try again.",i()}function R(){a();const D=T;o.play().catch(N=>{D===T&&N.name!=="AbortError"&&y()})}function I(){if(T++,l.length<2){d="empty",u=[],f="Add at least two songs to play.",i();return}c.length||(c=wr(l)),h=c.pop(),u=wr([h,...wr(l.filter(D=>D!==h)).slice(0,4)]),p=A=S=0,v=100,d="loading",f="Loading clip…",o.src="/ipod/"+h.file,R(),i()}o.onloadedmetadata=()=>{if(d==="loading"){if(!Number.isFinite(o.duration)||o.duration<=0){y();return}x=Math.min(12,o.duration),S=Math.random()*Math.max(0,o.duration-x),o.currentTime=S}},o.onplaying=()=>{d==="loading"&&(d="playing",f="Name that tune",i())},o.ontimeupdate=()=>{if(d!=="playing")return;const D=Math.max(0,(o.currentTime-S)/x);if(D>=1){b(!1);return}if(v=Math.max(1,Math.ceil(100*(1-D))),Math.floor(D*5)>A&&u.length>1){A++;const N=u[p];u.splice(u.indexOf(wr(u.filter(F=>F!==h))[0]),1),p=u.includes(N)?u.indexOf(N):Math.min(p,u.length-1),i()}},o.onended=()=>b(!1),o.onerror=()=>{(d==="loading"||d==="playing"||d==="paused")&&y()};function U(){d==="playing"?(d="paused",o.pause(),f="Paused",i()):d==="paused"&&(d="loading",f="Resuming…",R(),i())}return{panel:t,render:E,toggle:U,open(D,N){l=[...new Map(D.filter(F=>F.kind!=="audiobook").map(F=>[F.title.trim().toLocaleLowerCase(),F])).values()],c=[],g=_=m=0,o.volume=N,I()},updateLibrary(D,N){d==="empty"&&this.open(D,N)},turn(D){d==="playing"&&(p=Math.min(u.length-1,Math.max(0,p+D)),i())},select(){d==="playing"?b(u[p]===h):d==="paused"?U():d==="error"&&I()},close(){T++,d="closed",clearTimeout(M),o.pause(),o.removeAttribute("src"),o.load()}}}const Uc=2,As=6,Fc=i=>i.suit>=2;function Oc(){const i=Array.from({length:13},()=>[]),e=i[0];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)e.push({rank:r,suit:s,up:!1});for(let s=e.length-1;s>0;s--){const r=Math.floor(Math.random()*(s+1));[e[s],e[r]]=[e[r],e[s]]}for(let s=0;s<7;s++)for(let r=s;r<7;r++){const o=e.pop();o.up=s===r,i[As+r].push(o)}function t(s,r){const o=i[s.pile],a=o[s.index],l=i[r].at(-1);return!a?.up||r<Uc||r===s.pile||s.pile<As&&s.index!==o.length-1?!1:r<As?s.index===o.length-1&&(l?l.suit===a.suit&&l.rank+1===a.rank:a.rank===1):l?Fc(l)!==Fc(a)&&l.rank===a.rank+1:a.rank===13}function n(s){return i.flatMap((r,o)=>t(s,o)?[o]:[])}return{piles:i,destinations:n,draw(){if(!e.length){for(;i[1].length;){const s=i[1].pop();s.up=!1,e.push(s)}return}for(let s=0;s<3&&e.length;s++){const r=e.pop();r.up=!0,i[1].push(r)}},move(s,r){if(!t(s,r))return!1;i[r].push(...i[s.pile].splice(s.index));const o=i[s.pile].at(-1);return o&&s.pile>=As&&(o.up=!0),!0},get won(){return i.slice(Uc,As).every(s=>s.length===13)}}}const Qv="/ipod/assets/solitaire-courts-DEMlu2Pa.png",kc=["♣","♠","♥","♦"],ex=["","A","2","3","4","5","6","7","8","9","10","J","Q","K"],Cn=40,Sn=61,Bc=[[],[[0,0]],[[0,-1],[0,1]],[[0,-1],[0,0],[0,1]],[[-1,-1],[1,-1],[-1,1],[1,1]]];function tx(i){if(i<=4)return Bc[i];if(i===5)return[...Bc[4],[0,0]];const e=[-1,1].flatMap(t=>(i>=9?[-1,-.34,.34,1]:[-1,0,1]).map(n=>[t,n]));return(i===7||i===8||i===10)&&e.push([0,-.55]),(i===8||i===10)&&e.push([0,.55]),i===9&&e.push([0,0]),e}function nx(i){const{ctx:e,texture:t}=Zs(),n=new Image;n.src=Qv;const s=e.createLinearGradient(0,24,320,240);s.addColorStop(0,"#56a149"),s.addColorStop(.55,"#398b41"),s.addColorStop(1,"#27773e");const r=e.createLinearGradient(0,0,0,24);r.addColorStop(0,"#f7f8fd"),r.addColorStop(1,"#b6c3da");const o=new Path2D("M9 23 Q8 20 6 17 L2 12 Q1 10 3 9 Q4 9 5 10 L9 14 L6 5 Q6 3 8 3 Q9 3 9.5 5 L12 11 L10.5 2.5 Q10.5 0.5 12 0.5 Q13.5 0.5 14 2.5 L15.5 10 L15.5 2 Q15.5 0 17 0 Q18.5 0 18.5 2 L18.5 11 L20 5 Q20.5 3.5 22 4 Q23 4.5 22.5 6.5 L21.5 15 Q21 19 18 23 Z");let a=Oc(),l=!1,c=!1,u=!1,h={pile:0,index:a.piles[0].length-1},d,f=0;function g(x,v,A){e.fillStyle="#294635",e.beginPath(),e.roundRect(v,A,Cn,Sn,3.5),e.fill();const M=e.createLinearGradient(v,A,v+Cn,A+Sn*.7);if(M.addColorStop(0,"#f5f7fc"),M.addColorStop(.42,"#f3f5fa"),M.addColorStop(.46,"#e6e9f0"),M.addColorStop(1,"#e2e5ec"),e.fillStyle=M,e.beginPath(),e.roundRect(v+.8,A+.4,Cn-1.6,Sn-1.6,2.8),e.fill(),!x.up){e.fillStyle="#3070c6",e.fillRect(v+4,A+3,Cn-8,Sn-7),e.save(),e.beginPath(),e.rect(v+4,A+3,Cn-8,Sn-7),e.clip(),e.strokeStyle="#92b5ec",e.lineWidth=.6;for(let T=0;T<Cn-8+Sn-7;T+=4)e.beginPath(),e.moveTo(v+4+Math.max(0,T-(Sn-7)),A+3+Math.min(T,Sn-7)),e.lineTo(v+4+Math.min(T,Cn-8),A+3+Math.max(0,T-(Cn-8))),e.stroke();e.restore(),e.fillStyle="#3977c6",e.fillRect(v+10,A+10,20,39),e.strokeStyle="#a0c1ed",e.strokeRect(v+9,A+9,22,41),e.fillStyle="#c5d9fb",e.beginPath(),e.moveTo(v+20,A+24),e.bezierCurveTo(v+8,A+18,v+12,A+39,v+19,A+38),e.bezierCurveTo(v+22,A+36,v+25,A+40,v+28,A+32),e.bezierCurveTo(v+24,A+31,v+24,A+27,v+28,A+25),e.quadraticCurveTo(v+25,A+20,v+20,A+24),e.fill(),e.beginPath(),e.ellipse(v+22,A+21,3,1.4,-.8,0,Math.PI*2),e.fill();return}if(e.fillStyle=x.suit>=2?"#be3634":"#192435",e.font="bold 11.5px Arial",e.textAlign="left",e.fillText(ex[x.rank]+kc[x.suit],v+2,A+11),e.textAlign="center",x.rank>10)n.naturalWidth&&(e.drawImage(n,(x.rank-11)*72,0,72,88,v+2,A+14,36,44),e.strokeStyle="#bcc3ce",e.lineWidth=.5,e.strokeRect(v+1.75,A+13.75,36.5,44.5));else{e.font=(x.rank===1?"31":x.rank>=9?"14":"15")+"px Georgia, serif";for(const[T,E]of tx(Math.min(x.rank,10)))e.fillText(kc[x.suit],v+20+T*10,A+40+E*17)}}const _=x=>x<2?4+x*46:x<6?4+(x+1)*45:4+(x-6)*45;function m(){return a.piles.flatMap((x,v)=>d||v<6||!x.length?[{pile:v,index:Math.max(0,x.length-1)}]:x.flatMap((A,M)=>A.up?[{pile:v,index:M}]:[]))}function p(){if(!l)return;e.fillStyle=s,e.fillRect(0,0,320,240),e.fillStyle=r,e.fillRect(0,0,320,24),e.fillStyle="#283549",e.font='600 17px "Source Sans 3", sans-serif',e.textAlign="center",e.fillText("Solitaire",160,18),e.fillStyle="#738193",e.fillRect(289,6,22,10),e.fillRect(311,9,2,4),e.fillStyle="#8ec461",e.fillRect(291,7,16,7);let x=_(h.pile)+10,v=40;a.piles.forEach((A,M)=>{const T=_(M),E=M<6?26:90,b=d?.pile===M?A.slice(0,d.index):A;if(!b.length){e.beginPath(),e.roundRect(T+.5,E+.5,Cn-1,Sn-1,2.5),e.fillStyle="rgba(14,65,33,.30)",e.fill();const N=e.createLinearGradient(T,E,T+Cn,E+Sn);N.addColorStop(0,"rgba(12,49,25,.55)"),N.addColorStop(.5,"rgba(33,90,46,.18)"),N.addColorStop(1,"rgba(176,223,153,.65)"),e.strokeStyle=N,e.lineWidth=1,e.stroke()}const y=M===1?Math.max(0,b.length-3):M<6?Math.max(0,b.length-1):0,R=b.map(N=>N.up?14:4),I=R.slice(0,-1).reduce((N,F)=>N+F,0),U=Math.min(1,(238-E-Sn)/Math.max(1,I));let D=E;for(let N=y;N<b.length;N++){const F=T+(M===1?(N-y)*19:0);g(b[N],F,D),h.pile===M&&(d||N===h.index)&&(x=F+8,v=D+(N===b.length-1?18:2)),M>=6&&(D+=R[N]*U)}h.pile===M&&!b.length&&(v=E+17)}),d&&g(a.piles[d.pile][d.index],140,178),e.save(),e.translate(x,v),e.fillStyle="#e7edfa",e.strokeStyle="#2d405b",e.lineWidth=.9,e.fill(o),e.stroke(o),e.restore(),(c||a.won)&&(e.fillStyle="#edf1f7",e.fillRect(90,90,140,64),e.textAlign="center",e.fillStyle="#233247",e.font="bold 14px Arial",e.fillText(a.won?"You won!":"Solitaire",160,109),e.font="13px Arial",e.fillText(a.won?"Center to deal again":u?"Resume  › New Deal":"› Resume    New Deal",160,136)),t.needsUpdate=!0,i()}n.onload=p;function S(){a=Oc(),h={pile:0,index:a.piles[0].length-1},d=void 0,c=u=!1,f=0}return{texture:t,hint:"Turn to select a card. Center picks up or places it. Play/Pause opens game options.",open(){l=!0,f=0,p()},close(){l=!1,c=!1},pause(){c=!c,u=!1,p()},move(x){f+=x;const v=Math.trunc(f/.2);if(!v)return;if(f-=v*.2,c){u=v>0,p();return}const A=m(),M=A.findIndex(T=>T.pile===h.pile&&(d||T.index===h.index));h=A[((Math.max(0,M)+v)%A.length+A.length)%A.length],p()},press(){if(a.won||c&&u){S(),p();return}if(c){c=!1,p();return}if(d){if(h.pile!==d.pile&&!a.move(d,h.pile))return;d=void 0,h.index=Math.max(0,a.piles[h.pile].length-1)}else if(h.pile===0)a.draw(),h.index=Math.max(0,a.piles[0].length-1);else{const x=a.destinations(h);if(!x.length)return;d={...h},h={pile:x[0],index:Math.max(0,a.piles[x[0]].length-1)}}p()}}}function ix(i,e){const{ctx:t,texture:n}=Zs(),s=t.createLinearGradient(0,20,0,240);s.addColorStop(0,"#4082e7"),s.addColorStop(.52,"#4082ee"),s.addColorStop(1,"#79a6ef");const r=t.createLinearGradient(0,0,0,25);r.addColorStop(0,"#d6d6ef"),r.addColorStop(1,"#a4acd4");const o=240,a=224,l=29;let c=[],u=[],h=[],d=[],f="closed",g=0,_=0,m=0,p=0,S=0,x=0,v=0;function A(G,k,B,W,oe,ie=1){t.strokeStyle=oe,t.lineWidth=ie,t.beginPath(),t.moveTo(G,k),t.lineTo(B,W),t.stroke()}function M(G,k,B,W,oe){t.fillStyle=oe,t.beginPath(),t.ellipse(G,k,B,W,0,0,2*Math.PI),t.fill()}function T(G,k,B){t.fillStyle=k,t.fill(G),B&&(t.lineWidth=.8,t.strokeStyle=B,t.stroke(G))}function E(G,k,B,W,oe){const ie=t.createLinearGradient(0,G,0,G+k);return ie.addColorStop(0,B),ie.addColorStop(.44,W),ie.addColorStop(1,oe),ie}const b=new Path2D("M-22 -6 L-19 -6 L-16 -1 L-7 -2 Q-4 -6 1 -5 Q7 -5 12 -1 Q15 1 10 3 Q5 5 -4 3 L-8 1 L-18 0 Z"),y=new Path2D("M5 -4 Q9 -3 12 0 L6 1 Z"),R=new Path2D("M-8 0 C-8 -9 7 -11 8 0 Q6 -2 4 0 Q1 -2 0 1 Q-2 -2 -4 0 Q-6 -2 -8 0 Z"),I=new Path2D("M-26 0 V-10 Q-26 -14 -21 -16 H21 Q26 -14 26 -10 V0 Z"),U=new Path2D("M-13 0 V-15 C-13 -35 13 -35 13 -15 V0 Z");function D(){t.fillStyle=s,t.fillRect(0,25,320,215),t.fillStyle=r,t.fillRect(0,0,320,25),t.font='600 15px "Source Sans 3", sans-serif',t.fillStyle="#334857",t.textAlign="right",t.fillText(String(_),282,18),t.fillStyle="#747e99",t.fillRect(288,6,22,10),t.fillRect(310,9,2,4),t.fillStyle=E(7,8,"#8fbc6d","#a6d765","#73ab49"),t.fillRect(290,7,13,8),t.fillStyle="#3995bb",e()&&(t.beginPath(),t.moveTo(7,5),t.lineTo(16,10),t.lineTo(7,15),t.fill());for(const k of c){t.save(),t.translate(k.x,k.y),t.scale(Math.sign(k.vx),1),t.scale(1.22,1.15),A(-6,6,9,6,"#38465c"),A(-3,3,-3,6,"#344155"),A(5,3,5,6,"#344155"),T(b,E(-5,10,"#5f5962","#303141","#202536")),T(y,E(-4,6,"#ab7c78","#805857","#493e4a")),A(0,-5,0,-7,"#36394b",2);const B=16+2*Math.cos(m*26);A(-B,-7,B,-7,"#3d506c",.9),t.restore()}for(const k of u)!k.landed&&k.y>=k.opening&&(A(k.x-7,k.y-9,k.x-1,k.y+1,"#657597",.8),A(k.x+7,k.y-9,k.x+1,k.y+1,"#657597",.8),t.save(),t.translate(k.x,k.y-9),T(R,E(-7,8,"#eee7f4","#d7d4e4","#9b9fb9")),t.restore()),M(k.x,k.y,2,2,"#3a4946"),A(k.x,k.y+2,k.x,k.y+6,"#4d5943",3),A(k.x,k.y+5,k.x-2,k.y+9,"#36443e"),A(k.x,k.y+5,k.x+2,k.y+9,"#36443e");for(const k of h)M(k.x,k.y,3,4,"#334567"),M(k.x-.6,k.y-1.4,1.4,1.2,"#99a7c6");for(const k of d)t.fillStyle="#585643",t.fillRect(k.x-1,k.y-1,3,3);t.save(),t.translate(160,a),t.rotate(g),t.fillStyle="#5a6384",t.fillRect(-3.3,-l,6.6,l);const G=t.createLinearGradient(-2.5,0,2.5,0);G.addColorStop(0,"#858dab"),G.addColorStop(.4,"#d7dbeb"),G.addColorStop(1,"#828cad"),t.fillStyle=G,t.fillRect(-2.4,1-l,4.8,l-1),t.restore(),t.save(),t.translate(160,240),T(I,E(-16,16,"#aab1d0","#949cbd","#59617d"),"#66708e"),T(U,E(-30,30,"#b6bfde","#a5aece","#68708f"),"#626e93"),t.restore(),f!=="playing"&&(t.fillStyle="rgba(244,249,250,.94)",t.fillRect(67,94,186,46),t.textAlign="center",t.fillStyle="#243744",t.font='600 18px "Source Sans 3", sans-serif',t.fillText(f==="over"?"Game Over":f==="paused"?"Paused":"Parachute",160,115),t.font="13px sans-serif",t.fillText(f==="paused"?"Press Center to resume":"Press Center to start",160,133)),n.needsUpdate=!0,i()}function N(G){const k=c.find(W=>Math.abs(W.x-G.x)<12&&Math.abs(W.y-G.y)<6);if(k){c.splice(c.indexOf(k),1),_+=2;for(let W=0;W<5;W++)d.push({x:k.x,y:k.y,vx:k.vx*.5+(Math.random()-.5)*62,vy:-Math.random()*35});return!0}const B=u.find(W=>!W.landed&&Math.abs(W.x-G.x)<(W.y>=W.opening?8:3)&&G.y>=W.y-(W.y>=W.opening?17:2)&&G.y<=W.y+9);return B?(u.splice(u.indexOf(B),1),_+=2,!0):!1}function F(G){if(m+=G,p-=G,S-=G,p<=0){const B=Math.random()<.5?1:-1;c.push({x:B>0?-22:342,y:39+Math.random()*32,vx:B*(48+Math.min(35,m*.25)),dropX:22+Math.random()*276,dropped:!1}),p=Math.max(.95,2.4-m*.008)+Math.random()*.65}for(const B of c)B.x+=B.vx*G,!B.dropped&&(B.x-B.dropX)*Math.sign(B.vx)>=0&&(u.push({x:B.x,y:B.y+6,opening:B.y+25+Math.random()*30,landed:!1}),B.dropped=!0);c=c.filter(B=>B.x>=-25&&B.x<=345);for(const B of u){if(B.landed)continue;B.y+=G*(B.y<B.opening?64:22);const W=Math.abs(B.x-160);if(W<13&&B.y+9>=o-29||W<26&&B.y+9>=o-15){f="over";return}if(B.y+9>=o&&(B.y=o-9,B.landed=!0,u.filter(oe=>oe.landed).length>=5)){f="over";return}}h=h.filter(B=>(B.x+=B.vx*G,B.y+=B.vy*G,B.y>25&&B.x>=0&&B.x<=320&&!N(B)));const k=d;d=[];for(const B of k)B.x+=B.vx*G,B.y+=B.vy*G,B.vy+=90*G,B.y<o&&!N(B)&&d.push(B)}function V(G){let k=v?Math.min(.05,(G-v)/1e3):0;for(v=G;k>0&&f==="playing";){const B=Math.min(.008333333333333333,k);F(B),k-=B}D(),f==="playing"&&(x=requestAnimationFrame(V))}function q(){f="playing",v=0,x=requestAnimationFrame(V)}function Y(){cancelAnimationFrame(x),f="ready",c=[],u=[],h=[],d=[],g=_=m=p=S=0,D()}return{texture:n,open:Y,close(){f="closed",cancelAnimationFrame(x)},move(G){(f==="playing"||f==="ready")&&(g=Math.max(-1.48,Math.min(1.48,g+G)),f==="ready"&&D())},press(){if(f==="over"&&Y(),f==="paused"||f==="ready"){q();return}f!=="playing"||S>0||(S=.12,_=Math.max(0,_-1),h.push({x:160+Math.sin(g)*l,y:a-Math.cos(g)*l,vx:Math.sin(g)*225,vy:-Math.cos(g)*225}))},pause(){f==="paused"?q():f==="playing"&&(cancelAnimationFrame(x),f="paused",D())}}}function sx(i,e){const{ctx:t,texture:n}=Zs(),s=4,r=27,o=230,a=9;let l=s,c=130,u=0,h=0,d=160,f=0,g=3,_=2,m=[],p=0,S=0,x=0,v=0,A="closed";const M=(q,Y,G)=>Math.max(Y,Math.min(G,q));function T(){m=Array(_*a).fill(!0),p=m.length}function E(){A="serve",S=1.05,l=s,c=130,d=160;const q=Math.min(215,110+f*.8);u=q*.82,h=q*.57}function b(q,Y,G){const k=t.createLinearGradient(0,q,0,q+Y);return G.forEach((B,W)=>k.addColorStop(W/(G.length-1),B)),k}function y(q,Y,G){const k=t.createRadialGradient(q-G*.35,Y-G*.45,0,q,Y,G);k.addColorStop(0,"#fff"),k.addColorStop(.3,"#c7d8e2"),k.addColorStop(.63,"#647987"),k.addColorStop(1,"#263744"),t.fillStyle=k,t.beginPath(),t.arc(q,Y,G,0,2*Math.PI),t.fill()}const R=[["#ffabac","#ed6b72","#ba404b"],["#ffbf87","#ed9960","#be693e"],["#fff4ac","#f1cd71","#b99743"],["#c6eeac","#8cc37d","#477b54"],["#94dbff","#469dde","#206aab"]];function I(){const q=t.createLinearGradient(0,160,320,40);q.addColorStop(0,"#76cde9"),q.addColorStop(.55,"#65b6e7"),q.addColorStop(1,"#659bd7"),t.fillStyle=q,t.fillRect(0,0,320,240),t.fillStyle=b(0,20,["#fbfdff","#dce7ef","#b9c9d7"]),t.fillRect(0,0,320,20),t.fillStyle="#3c9ec9",e()?(t.beginPath(),t.moveTo(8,5),t.lineTo(16,10),t.lineTo(8,15),t.fill()):(t.fillRect(8,5,3,10),t.fillRect(13,5,3,10));for(let Y=0;Y<g;Y++)y(48+12*Y,10,4.5);t.fillStyle="#344252",t.font='600 16px "Source Sans 3", sans-serif',t.textAlign="right",t.fillText(String(f),284,16),t.fillStyle="#778993",t.fillRect(290,5,22,10),t.fillRect(312,8,2,4),t.fillStyle=b(6,8,["#cfeb9a","#6ab04d","#548a3f"]),t.fillRect(292,6,18,8),m.forEach((Y,G)=>{if(!Y)return;const k=Math.floor(G/a),B=3+G%a*35,W=24+k*15,oe=R[k];t.fillStyle="#56829f",t.fillRect(B,W+1,32,10),t.fillStyle=b(W,9,oe),t.fillRect(B,W,32,9)}),y(l,c,s),t.fillStyle=b(o,7,["#87949e","#384958","#1e2b35","#4d5963"]),t.fillRect(d-r,o,r*2,7),(A==="paused"||A==="over")&&(t.fillStyle="rgba(245,250,255,.9)",t.fillRect(85,99,150,40),t.fillStyle="#263849",t.textAlign="center",t.font='600 16px "Source Sans 3", sans-serif',t.fillText(A==="paused"?"Paused":"Game Over",160,118),t.font="12px sans-serif",t.fillText(A==="paused"?"Press Center to resume":"Press Center to play again",160,133)),n.needsUpdate=!0,i()}function U(q){if(A==="serve"){S-=q,S<=0&&(A="moving");return}if(A!=="moving")return;const Y=l,G=c;if(l+=u*q,c+=h*q,(l<s||l>320-s)&&(l=M(l,s,320-s),u=-u),c<20+s&&(c=20+s,h=Math.abs(h)),h>0&&G+s<=o&&c+s>=o&&Math.abs(l-d)<=r+s){const k=M((l-d)/r,-1,1)*1.12,B=Math.hypot(u,h);u=B*Math.sin(k),h=-B*Math.cos(k),c=o-s}if(c-s>240){g>0?(g--,E()):A="over";return}for(let k=0;k<m.length;k++){if(!m[k])continue;const B=3+k%a*35,W=24+Math.floor(k/a)*15;if(l+s<=B||l-s>=B+32||c+s<=W||c-s>=W+9)continue;m[k]=!1,p--,f++,G+s<=W||G-s>=W+9?(h=-h,c=G):(u=-u,l=Y);const oe=Math.min(1.025,235/Math.hypot(u,h));u*=oe,h*=oe,p||(_=Math.min(R.length,_+1),T(),E());break}}function D(q){let Y=v?Math.min(.05,(q-v)/1e3):0;for(v=q;Y>0;){const G=Math.min(Y,.008333333333333333);U(G),Y-=G}I(),(A==="serve"||A==="moving")&&(x=requestAnimationFrame(D))}function N(){cancelAnimationFrame(x),v=0,I(),x=requestAnimationFrame(D)}function F(){f=0,g=3,_=2,T(),E(),N()}let V="moving";return{texture:n,open:F,move(q){(A==="serve"||A==="moving")&&(d=M(d+q,r,320-r))},press(){if(A==="over"){F();return}if(A==="paused"){A=V,N();return}(A==="serve"||A==="moving")&&(V=A,A="paused",cancelAnimationFrame(x),I())},close(){A="closed",cancelAnimationFrame(x)}}}const gi=[..."abcdefghijklmnopqrstuvwxyz0123456789","←","DONE"],zc=i=>i.normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase();function rx(i=e=>e){const e={name:"Search",children:[]},t={name:"Search",children:[],prepare(){n="",s=0,d()}};let n="",s=0,r=[];const o=new Map,a=document.createElement("section");a.className="lcd-search",a.innerHTML='<div class="search-preview"></div><div class="search-controls"><div class="search-field"><span></span><i></i></div><div class="search-keys"></div></div>';const l=a.querySelector(".search-preview"),c=a.querySelector(".search-field span"),u=a.querySelector(".search-keys"),h=gi.map(f=>{const g=document.createElement("span");return f==="←"?(g.className="search-backspace",g.setAttribute("aria-label",i("Backspace"))):g.textContent=f,u.append(g),g});function d(){const f=zc(n).trim();e.children=f?r.filter(g=>g.text.includes(f)).map(g=>g.item):[],l.replaceChildren();for(const g of e.children.slice(0,6)){const _=document.createElement("div");_.textContent=g.name,l.append(_)}f&&!e.children.length&&(l.textContent=i("No results")),c.textContent=n}return{menu:t,results:e,panel:a,setLibrary(f,g,_){o.clear(),r=[...f.map(p=>{const S={name:p.title};return o.set(S,p),S}),...g,..._].map(p=>({text:zc(p.name),item:p})),d()},song(f){return f&&o.get(f)},matchedSongs(){return e.children.flatMap(f=>o.get(f)??[])},turn(f){s=Math.max(0,Math.min(gi.length-1,s+f))},edit(f){n=f?n+" ":n.slice(0,-1),d()},press(){const f=gi[s];return f==="DONE"?!!e.children.length:(n=f==="←"?n.slice(0,-1):n+f,d(),!1)},render(){return h.forEach((f,g)=>{f.classList.toggle("active",g===s),gi[g]==="DONE"&&(f.textContent=i("Done")),gi[g]==="←"&&f.setAttribute("aria-label",i("Backspace"))}),[n,gi[s]==="←"?"Backspace":gi[s]].filter(Boolean).join(", ")}}}const Hc={Africa:["Africa/Cairo","Africa/Johannesburg"],Americas:["America/Chicago","America/New_York","America/Los_Angeles","America/Toronto"],Asia:["Asia/Hong_Kong","Asia/Kolkata","Asia/Shanghai","Asia/Tokyo"],Europe:["Europe/Berlin","Europe/London","Europe/Paris"],Pacific:["Pacific/Auckland","Australia/Sydney"]},Zu="America/Los_Angeles",bs=i=>i===Zu?"San Jose":i.split("/")[1].replaceAll("_"," "),Vc="ipod.worldClocks";function Oo(){return{enabled:!1,hour:7,minute:0,sound:"Beep",lastDay:""}}function ox(i,e,t,n){const s=new Set(Object.values(Hc).flat());let r=[Zu,"Australia/Sydney","Asia/Tokyo"].map(g=>({zone:g,alarm:Oo()}));try{const g=JSON.parse(localStorage.getItem(Vc)??"null");Array.isArray(g)&&(r=g.flatMap(_=>{const m=typeof _=="string"?_:_?.zone;if(!s.has(m))return[];const p=Oo(),S=_?.alarm;return S&&(p.enabled=S.enabled===!0,Number.isInteger(S.hour)&&S.hour>=0&&S.hour<24&&(p.hour=S.hour),Number.isInteger(S.minute)&&S.minute>=0&&S.minute<60&&(p.minute=S.minute),i.includes(S.sound)&&(p.sound=S.sound),typeof S.lastDay=="string"&&(p.lastDay=S.lastDay)),[{zone:m,alarm:p}]}))}catch{}const o={name:"Clock"};function a(){try{localStorage.setItem(Vc,JSON.stringify(r))}catch{}}function l(g){return a(),f(),g}function c(g){const _=x=>e()?String(x).padStart(2,"0"):String(x%12||12),m=x=>e()?"":x<12?" AM":" PM",p=x=>String(x).padStart(2,"0");function S(x,v,A,M){const T={name:x,value:()=>v()[A()],children:[],initialIndex:A,prepare(){T.children=v().map((E,b)=>({name:E,action(){const y=T.name!=="Sound"&&A()!==b;return M(b),y&&(g.lastDay=""),a(),y&&t(),"back"}}))}};return T}return{name:"Alarm Clock",children:[{name:"Alarm",value:()=>g.enabled?"On":"Off",action(){return g.enabled=!g.enabled,g.lastDay="",a(),t(),"stay"}},{name:"Time",value:()=>_(g.hour)+":"+p(g.minute)+m(g.hour),children:[S("Hour",()=>Array.from({length:24},(x,v)=>_(v)+m(v)),()=>g.hour,x=>g.hour=x),S("Minute",()=>Array.from({length:60},(x,v)=>p(v)),()=>g.minute,x=>g.minute=x)]},S("Sound",()=>i,()=>i.indexOf(g.sound),x=>g.sound=i[x])]}}const u=new Map;function h(g,_){for(const{zone:m,alarm:p}of r){if(!p.enabled)continue;let S=u.get(m);S||(S=new Intl.DateTimeFormat("en-US",{timeZone:m,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),u.set(m,S));const x=Object.fromEntries(S.formatToParts(g).map(A=>[A.type,A.value])),v=[x.year,x.month,x.day].join("-");Number(x.hour)!==p.hour||Number(x.minute)!==p.minute||p.lastDay===v||(p.lastDay=v,a(),_(bs(m),p.sound))}}function d(g,_){return{name:g,heading:"Region",children:Object.entries(Hc).map(([m,p])=>({name:m,heading:"City",children:[...p].sort((S,x)=>bs(S).localeCompare(bs(x))).map(S=>({name:bs(S),clockAction(){const x=_??r.length;_===void 0?r.push({zone:S,alarm:Oo()}):S!==r[x].zone&&(r[x].zone=S,r[x].alarm.lastDay="");const v=l(x);return t(),v}}))}))}}function f(){o.children=r.map(({zone:g,alarm:_},m)=>({name:bs(g),zone:g,alarmEnabled:()=>_.enabled,children:[c(_),n,d("Change City",m),{name:"Delete This Clock",clockAction(){return r.splice(m,1),l(Math.min(m,r.length))}}]})),o.children.push(d("New Clock"))}return f(),{clock:o,checkAlarms:h}}const Gc=new Map;function Wc(i,e,t,n=!1){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","lcd-clock-face"),s.setAttribute("viewBox","0 0 100 100"),s.setAttribute("width","88"),s.setAttribute("height","88"),s.setAttribute("aria-hidden","true");const r=n?"#adb1b5":t?"#f3f4f5":"#333638",o=n?'<path d="M45.3 3.25 A47 47 0 0 1 54.7 3.25" fill="none" stroke-width="5.5"/>':'<path d="M50 2.5v5.5" fill="none" stroke-width="2.4"/>',a=Array.from({length:12},(l,c)=>`<g transform="rotate(${c*30} 50 50)">${o}</g>`).join("");return s.innerHTML=`
    ${n?"":`<circle cx="50" cy="50" r="49" fill="${t?"#22272d":"#f5f5f1"}" stroke="#989fa5"/>`}
    <g stroke="${r}">${a}</g>
    <g fill="${r}">
      <rect transform="rotate(${i} 50 50)" x="46.6" y="22.7" width="6.8" height="27.3" rx="3.4"/>
      <rect transform="rotate(${e} 50 50)" x="47.7" y="11.4" width="4.6" height="38.6" rx="2.3"/>
    </g>`,s}function ax(i,e,t,n=!1,s=o=>o,r="en"){const o=e.zone;if(!o){i.replaceChildren(Wc(46,314,!1,!0),e.name);return}const a=r+":"+o;let l=Gc.get(a);l||(l=new Intl.DateTimeFormat(r,{timeZone:o,weekday:"long",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}),Gc.set(a,l));const c=Object.fromEntries(l.formatToParts(t).map(_=>[_.type,_.value])),u=Number(c.hour)%12+(c.dayPeriod==="PM"?12:0),h=Number(c.minute);i.replaceChildren(Wc(u*30+h/2,h*6,u<6||u>=18));const d=document.createElement("span"),f=n?`${String(u).padStart(2,"0")}:${c.minute}`:`${c.hour}:${c.minute} ${c.dayPeriod}`;d.textContent=`${f}
${s(e.name)}`;const g=document.createElement("span");if(g.className="lcd-clock-date",g.textContent=`${c.weekday}
${c.month} ${c.day} ${c.year}`,i.append(d),e.alarmEnabled?.()){const _=document.createElementNS("http://www.w3.org/2000/svg","svg");_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("width","24"),_.setAttribute("height","24"),_.setAttribute("aria-label","Alarm on"),_.innerHTML='<path fill="currentColor" d="M10 3a2 2 0 014 0c3 .9 5 3.5 5 7v4l2 3v1H3v-1l2-3v-4c0-3.5 2-6.1 5-7zm-1 17h6a3 3 0 01-6 0z"/>',i.append(_)}i.append(g)}function Xc(i){const e=[];let t="";for(const n of i)for(const s of n.match(/.{1,95}(?:\s|$)|.{1,95}/gu)??[])t.length+s.length>128&&(e.push(t),t=""),t+=(t?`
`:"")+s.trim();return t&&e.push(t),e}function lx(i=()=>"en",e=t=>t){const t={name:"All",children:[]},n={name:"To Do",children:[]},s={name:"Alarms"},r={name:"Calendar",heading:"Calendars",children:[t,n,s]};let o=new Date,a=[],l,c=0,u="";const h={name:"",children:[]},d=x=>[x.getFullYear(),String(x.getMonth()+1).padStart(2,"0"),String(x.getDate()).padStart(2,"0")].join("-");function f(x){const v=d(x);return a.filter(A=>A.first<=v&&A.last>=v)}function g(){const x=o.toLocaleDateString(i(),{weekday:"short",month:"short",day:"numeric"});return h.name=x,h.children=f(o).map(v=>{const A=v.first===v.last?new Intl.DateTimeFormat(i(),{dateStyle:"full"}).format(o):v.first+" – "+v.last,M=[v.title,A,v.time,v.location,v.notes].filter(Boolean);return{name:v.title,pages:Xc(M)}}),h.notice=h.children.length?void 0:u||"No events",h}async function _(x,v,A){const M=++c;u="Loading events…",l??=fetch("/ipod/calendars/library.ics").then(async T=>{if((T.status===404||T.headers.get("content-type")?.includes("text/html"))&&(T=await fetch("/ipod/calendars/us-holidays.ics")),!T.ok)throw new Error("Calendar unavailable");return T.text()});try{const[T,E]=await Promise.all([l,Xu(()=>import("./calendar-events-Dq232g5e.js"),[])]);if(M!==c)return;const b=E.readCalendar(T,x,v);a=b.events,n.children=b.tasks.map(y=>({name:y.title,value:()=>y.completed?"Done":"",pages:Xc([y.title,y.dueLabel?e("Due")+" "+y.dueLabel:e("No due date"),y.completed?e("Completed"):"",y.notes].filter(Boolean))})),n.notice=n.children.length?void 0:"No tasks",u=""}catch{if(M!==c)return;l=void 0,a=[],u="Calendar unavailable",n.children=[],n.notice=u}g(),A()}const m=document.createElement("section");m.className="lcd-calendar";const p=[];for(const x of["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]){const v=document.createElement("span");v.dataset.weekday=x,v.textContent=e(x),p.push(v),m.append(v)}const S=Array.from({length:42},()=>{const x=document.createElement("div");return m.append(x),x});return{menu:r,month:t,todo:n,alarms:s,panel:m,prepareAgenda:g,load:_,open(x=new Date,v){const A=Object.fromEntries(new Intl.DateTimeFormat(i(),{timeZone:v,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(x).map(M=>[M.type,Number(M.value)]));o=new Date(A.year,A.month-1,A.day,12)},step(x){o.setDate(o.getDate()+x)},get dateLabel(){return new Intl.DateTimeFormat(i(),{dateStyle:"full"}).format(o)},render(){p.forEach(T=>{T.textContent=e(T.dataset.weekday)});const x=o.getFullYear(),v=o.getMonth(),A=new Date(x,v,1,12),M=new Date(x,v,1-(A.getDay()||7),12);for(const T of S){const E=M.getMonth()===v;T.classList.toggle("outside",!E),T.classList.toggle("chosen",E&&M.getDate()===o.getDate()),T.classList.toggle("has-events",f(M).length>0),T.textContent=String(M.getDate()),M.setDate(M.getDate()+1)}return new Intl.DateTimeFormat(i(),{month:"short",year:"numeric"}).format(o)}}}const ju="ipod.stopwatch.sessions",Ku=i=>String(i).padStart(2,"0");function Ju(i){const e=Math.floor(i/1e3);return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(Ku).join(":")}function ji(i){return Ju(i)+"."+String(Math.floor(i)%1e3).padStart(3,"0")}function cx(){try{const i=JSON.parse(localStorage.getItem(ju)??"[]");if(Array.isArray(i))return i.filter(e=>e&&Number.isFinite(new Date(e.date).getTime())&&typeof e.date=="number"&&Array.isArray(e.laps)&&e.laps.length&&e.laps.every(t=>typeof t=="number"&&Number.isSafeInteger(t)&&t>=0))}catch{}return[]}function ux(i=t=>t,e=()=>"en"){const t={name:"Timer",heading:"Stopwatch",children:[]},n={name:"Stopwatch",children:[t]},s=cx(),r=new Map;function o(){r.clear(),n.children=[t,...s.map(M=>{const T=M.laps.reduce((b,y)=>b+y,0),E={name:"",children:[]};return E.prepare=()=>{const b={name:i("Delete Session")};r.set(b,M),E.name=new Date(M.date).toLocaleString(e(),{dateStyle:"short",timeStyle:"short"}),E.children=[{name:"Total",value:()=>ji(T)},{name:"Shortest",value:()=>ji(M.laps.reduce((y,R)=>Math.min(y,R)))},{name:"Longest",value:()=>ji(M.laps.reduce((y,R)=>Math.max(y,R)))},{name:"Average",value:()=>ji(T/M.laps.length)},...M.laps.map((y,R)=>({name:`${i("Lap")} ${R+1}`,value:()=>ji(y)})),b]},E.prepare(),E})]}function a(){o();try{localStorage.setItem(ju,JSON.stringify(s))}catch{}}o();const l=document.createElement("section");l.className="lcd-stopwatch",l.innerHTML='<div class="stopwatch-glass"><div class="stopwatch-total"><strong></strong><small></small></div><div class="stopwatch-laps"></div></div><div class="stopwatch-controls"><span></span><span></span></div>';const c=l.querySelector("strong"),u=l.querySelector("small"),h=l.querySelector(".stopwatch-laps"),d=Array.from(l.querySelectorAll(".stopwatch-controls span"));let f=0,g="ready",_=0,m=0,p=0,S=0,x=[];const v=()=>p+(g==="running"?Math.floor(performance.now()-m):0);function A(){p=S=f=0,x=[],g="ready"}return{menu:n,timer:t,panel:l,get running(){return g==="running"},step(M){const T=Math.max(0,Math.min(1,f+M));return T===f?!1:(f=T,!0)},remove(M){const T=r.get(M);return T?(s.splice(s.indexOf(T),1),a(),!0):!1},press(){const M=v();if(f===0)g==="running"?(p=M,g="paused"):(g==="ready"&&(_=Date.now()),m=performance.now(),g="running");else if(g==="running")x.push(M-S),S=M;else{if(g==="paused")return s.unshift({date:_,laps:[...x,M-S]}),a(),A(),!0;A()}return!1},render(){const M=v();c.textContent=Ju(M),u.textContent="."+Ku(Math.floor(M%1e3/10));const T=[...x.slice(-2),M-S].reverse();h.innerHTML=T.map((b,y)=>`<div><small>${i("Lap")} ${x.length+1-y}</small> ${ji(b)}</div>`).join("");const E=g==="running"?["Pause","Lap"]:g==="paused"?["Resume","Done"]:["Start","Clear"];return d.forEach((b,y)=>{b.textContent=i(E[y]),b.classList.toggle("active",y===f)}),i("Stopwatch")+", "+i(E[f])}}}const qc={closed:"",new:"Enter New Code",old:"Enter Old Code",confirm:"Screen Lock",unlock:"Enter Code"},Yc="ipod.screenLock";function hx(i,e=t=>t){let t="",n=!1;try{const v=JSON.parse(localStorage.getItem(Yc)??"null");typeof v?.code=="string"&&/^\d{4}$/.test(v.code)&&(t=v.code,n=v.locked===!0)}catch{}function s(){try{localStorage.setItem(Yc,JSON.stringify({code:t,locked:n}))}catch{}}const r={name:t?"Change Combination":"Set Combination",children:[]},o={name:"Turn Screen Lock On",children:[]},a={name:"Screen Lock",children:[r,o]};let l=n?"unlock":"closed",c,u=[0,0,0,0],h=0,d=!1,f;function g(v){window.clearTimeout(f),f=void 0,l=v,u=v==="confirm"?t.split("").map(Number):[0,0,0,0],h=0,d=!1}const _=document.createElement("section");_.className="lcd-lock";const m=Array.from({length:100},(v,A)=>`<path transform="rotate(${A*3.6} 100 100)" d="M100 23v${A%10===0?14:7}"/>`).join("");_.innerHTML=`
    <div class="lock-digits"><b></b><b></b><b></b><b></b></div>
    <svg class="lock-dial" viewBox="0 0 200 200" width="264" height="264" aria-hidden="true">
      <defs><linearGradient id="lock-steel" x2=".35" y2="1"><stop stop-color="#f1f2f1"/><stop offset=".48" stop-color="#bdbebf"/><stop offset="1" stop-color="#7e8082"/></linearGradient></defs>
      <circle cx="100" cy="101" r="98" fill="url(#lock-steel)" stroke="#707274" stroke-width="2"/>
      <circle cx="100" cy="100" r="78" fill="#222325" stroke="#777"/>
      <g class="lock-ticks" stroke="#e9e8e6" stroke-width="1.6">${m}</g>
      <circle cx="100" cy="100" r="41" fill="url(#lock-steel)" stroke="#555" stroke-width="2"/>
      <circle cx="100" cy="100" r="33" fill="url(#lock-steel)" stroke="#666" stroke-width="2"/>
    </svg>
    <div class="lock-options"><span></span><span></span></div>`;const p=Array.from(_.querySelectorAll("b")),S=_.querySelector(".lock-options");S.children[0].textContent=e("Lock"),S.children[1].textContent=e("Cancel");const x=_.querySelector(".lock-ticks");return{menu:a,panel:_,requestCode(v,A){c={expected:v,done:A},g(v?"old":"new")},get active(){return l!=="closed"},open(v){if(v===r)g(t?"old":"new");else if(v===o)g(t?"confirm":"new");else return!1;return!0},turn(v){f===void 0&&(l==="confirm"?d=v>0:u[h]=((u[h]+v)%10+10)%10)},move(v){f===void 0&&l!=="confirm"&&(h=Math.max(0,Math.min(3,h+v)))},back(){n||(c=void 0,g("closed"))},select(){if(f!==void 0)return;if(l==="confirm"){d||(n=!0,s()),g(n?"unlock":"closed");return}if(h<3){h++;return}const v=u.join("");if(c&&(!c.expected||c.expected===v)){const{done:A}=c;c=void 0,g("closed"),A(v)}else if(!c&&l==="new")t=v,r.name="Change Combination",s(),g("closed");else if(c||v!==t){const A=l;f=window.setTimeout(()=>{g(A),i()},550)}else l==="old"?g("new"):(n=!1,s(),g("closed"))},render(){return S.children[0].textContent=e("Lock"),S.children[1].textContent=e("Cancel"),p.forEach((v,A)=>{v.textContent=String(u[A]),v.classList.toggle("active",l!=="confirm"&&h===A)}),_.classList.toggle("incorrect",f!==void 0),S.hidden=l!=="confirm",S.children[0].classList.toggle("active",!d),S.children[1].classList.toggle("active",d),x.setAttribute("transform",`rotate(${u[h]*36} 100 100)`),e(qc[l])},get announcement(){return f!==void 0?e("Incorrect combination"):l==="confirm"?e(d?"Cancel":"Lock"):`${e(qc[l])}, ${e("Digit")} ${h+1} ${e("of 4")}, ${u[h]}`}}}function dx(i,e,t){const n=["Year","Month","Day","Hour","Minute"],s=()=>Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:e(),year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(i()).map(r=>[r.type,Number(r.value)]));return{name:"Set Date & Time",children:n.map((r,o)=>{const a={name:r,value:()=>String(s()[r.toLowerCase()]),children:[]};return a.prepare=()=>{const l=s(),c=[1970,1,1,0,0][o],u=[2099,12,new Date(l.year,l.month,0).getDate(),23,59][o];a.children=Array.from({length:u-c+1},(h,d)=>{const f=d+c;return{name:String(f),action(){const g=s(),_={...g,[r.toLowerCase()]:f};_.day=Math.min(_.day,new Date(_.year,_.month,0).getDate());const m=p=>Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute);return t(m(_)-m(g)),"back"}}}),a.initialIndex=()=>Math.min(u-c,Math.max(0,l[r.toLowerCase()]-c))},a})}}const _i={iPod:"iPod",Music:"Music",Photos:"Photos",Videos:"Videos",Extras:"Extras",Settings:"Settings","Shuffle Songs":"Shuffle Songs","Now Playing":"Now Playing",About:"About","Main Menu":"Main Menu",Shuffle:"Shuffle",Repeat:"Repeat","Volume Limit":"Volume Limit","Backlight Timer":"Backlight Timer",Brightness:"Brightness",Audiobooks:"Audiobooks",EQ:"EQ","Sound Check":"Sound Check",Clicker:"Clicker","Date & Time":"Date & Time",Contacts:"Contacts",Language:"Language",Legal:"Legal","Reset All Settings":"Reset All Settings",Off:"Off",On:"On",Songs:"Songs",Albums:"Albums",One:"One",All:"All","Always On":"Always On",Slower:"Slower",Normal:"Normal",Faster:"Faster",Cancel:"Cancel",Reset:"Reset","Reset Main Menu":"Reset Main Menu",Clock:"Clock",Games:"Games",Calendar:"Calendar",Calendars:"Calendars",Notes:"Notes",Stopwatch:"Stopwatch","Screen Lock":"Screen Lock",Artists:"Artists",Playlists:"Playlists",Genres:"Genres",Composers:"Composers",Sort:"Sort",Display:"Display",Time:"Time","Time in Title":"Time in Title","Set Time Zone":"Set Time Zone","Set Date & Time":"Set Date & Time",Year:"Year",Month:"Month",Day:"Day",Hour:"Hour",Minute:"Minute",Compilations:"Compilations","Photo Library":"Photo Library","Slideshow Settings":"Slideshow Settings","Time Per Slide":"Time Per Slide","Shuffle Photos":"Shuffle Photos",Transitions:"Transitions",Manual:"Manual","2 Seconds":"2 Seconds","3 Seconds":"3 Seconds","5 Seconds":"5 Seconds","10 Seconds":"10 Seconds","15 Seconds":"15 Seconds","20 Seconds":"20 Seconds","Push Across":"Push Across","Push Down":"Push Down",Dissolve:"Dissolve",Fade:"Fade",Wipe:"Wipe","Wipe Across":"Wipe Across","Wipe Down":"Wipe Down","Wipe From Center":"Wipe From Center","Cube Across":"Cube Across","Cube Down":"Cube Down","Page Flip":"Page Flip",Radial:"Radial",Swirl:"Swirl","To Do":"To Do",Alarms:"Alarms",Region:"Region",City:"City","Alarm Clock":"Alarm Clock",Alarm:"Alarm",Sound:"Sound","Change City":"Change City","Delete This Clock":"Delete This Clock","New Clock":"New Clock","Calendar unavailable":"Calendar unavailable","No events":"No events","No tasks":"No tasks","No due date":"No due date","Loading events…":"Loading events…",Done:"Done",Timer:"Timer",Start:"Start",Pause:"Pause",Resume:"Resume",Lap:"Lap",Clear:"Clear","Delete Session":"Delete Session",Total:"Total",Shortest:"Shortest",Longest:"Longest",Average:"Average","English Songs":"English Songs","Chinese Songs":"Chinese Songs","Top Rated":"Top Rated","Recently Played":"Recently Played","Top 25 Most Played":"Top 25 Most Played",Search:"Search","No results":"No results",Backspace:"Backspace","Video Settings":"Video Settings","Music Quiz":"Music Quiz",Solitaire:"Solitaire",Parachute:"Parachute",Brick:"Brick","1A2B":"1A2B",Slideshow:"Slideshow","Set Combination":"Set Combination","Remove Combination":"Remove Combination","Change Combination":"Change Combination","Turn Screen Lock On":"Turn Screen Lock On","Sleep Timer":"Sleep Timer",Minutes:"Minutes","Stop and Save":"Stop and Save","Retry Save":"Retry Save","Saving…":"Saving…","Waiting for microphone…":"Waiting for microphone…",Delete:"Delete","On-The-Go":"On-The-Go","Save Playlist":"Save Playlist","Clear Playlist":"Clear Playlist","First Last":"First Last","Last, First":"Last, First","12-hour":"12-hour","24-hour":"24-hour","San Jose":"San Jose",Sydney:"Sydney",Tokyo:"Tokyo","Alarm on":"Alarm on",Acoustic:"Acoustic","Bass Booster":"Bass Booster","Bass Reducer":"Bass Reducer",Classical:"Classical",Dance:"Dance",Deep:"Deep",Electronic:"Electronic",Flat:"Flat","Hip Hop":"Hip Hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Loudness",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Small Speakers","Spoken Word":"Spoken Word","Treble Booster":"Treble Booster","Treble Reducer":"Treble Reducer","Vocal Booster":"Vocal Booster",Widescreen:"Widescreen","Voice Memos":"Voice Memos","Delete?":"Delete?","New Playlist":"New Playlist",Africa:"Africa",Americas:"Americas",Asia:"Asia",Europe:"Europe",Pacific:"Pacific",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghai",Kolkata:"Kolkata",Berlin:"Berlin",London:"London",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 Minutes","5 Minutes":"5 Minutes","10 Minutes":"10 Minutes","15 Minutes":"15 Minutes","20 Minutes":"20 Minutes","30 Minutes":"30 Minutes","45 Minutes":"45 Minutes","60 Minutes":"60 Minutes","90 Minutes":"90 Minutes","120 Minutes":"120 Minutes",Lock:"Lock","Incorrect combination":"Incorrect combination",Digit:"digit","of 4":"of 4","Enter New Code":"Enter New Code","Enter Old Code":"Enter Old Code","Enter Code":"Enter Code",Due:"Due",Completed:"Completed",Sun:"Sun",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Movies:"Movies","Music Videos":"Music Videos","TV Shows":"TV Shows","Video Podcasts":"Video Podcasts","Record Now":"Record Now",Quality:"Quality",High:"High",Low:"Low",Mono:"Mono",Stereo:"Stereo",Play:"Play","Local storage unavailable":"Local storage unavailable","Could not delete. Retry?":"Could not delete. Retry?","Unable to play video":"Unable to play video","Unable to load video":"Unable to load video",Replay:"Replay",Paused:"Paused",English:"English",简体中文:"简体中文",Japanese:"Japanese",French:"French",German:"German",Spanish:"Spanish","Traditional Chinese":"Traditional Chinese",Korean:"Korean"},$u={iPod:"iPod",Music:"音乐",Photos:"照片",Videos:"视频",Extras:"附加功能",Settings:"设置","Shuffle Songs":"随机播放歌曲","Now Playing":"正在播放",About:"关于","Main Menu":"主菜单",Shuffle:"随机播放",Repeat:"重复播放","Volume Limit":"音量限制","Backlight Timer":"背光计时器",Brightness:"亮度",Audiobooks:"有声读物",EQ:"均衡器","Sound Check":"音量平衡",Clicker:"点按声","Date & Time":"日期与时间",Contacts:"通讯录",Language:"语言",Legal:"法律信息","Reset All Settings":"还原所有设置",Off:"关",On:"开",Songs:"歌曲",Albums:"专辑",One:"单曲",All:"全部","Always On":"始终开启",Slower:"较慢",Normal:"正常",Faster:"较快",Cancel:"取消",Reset:"还原","Reset Main Menu":"还原主菜单",Clock:"时钟",Games:"游戏",Calendar:"日历",Calendars:"日历",Notes:"备忘录",Stopwatch:"秒表","Screen Lock":"屏幕锁",Artists:"表演者",Playlists:"播放列表",Genres:"类型",Composers:"作曲者",Sort:"排序",Display:"显示",Time:"时间","Time in Title":"标题栏显示时间","Set Time Zone":"设置时区","Set Date & Time":"设置日期与时间",Year:"年",Month:"月",Day:"日",Hour:"小时",Minute:"分钟",Compilations:"合辑","Photo Library":"照片图库","Slideshow Settings":"幻灯片设置","Time Per Slide":"每张幻灯片时长","Shuffle Photos":"随机播放照片",Transitions:"转场效果",Manual:"手动","2 Seconds":"2 秒","3 Seconds":"3 秒","5 Seconds":"5 秒","10 Seconds":"10 秒","15 Seconds":"15 秒","20 Seconds":"20 秒","Push Across":"向左推入","Push Down":"向下推入",Dissolve:"溶解",Fade:"淡入淡出",Wipe:"擦除","Wipe Across":"横向擦除","Wipe Down":"纵向擦除","Wipe From Center":"中心向外擦除","Cube Across":"横向立方体","Cube Down":"纵向立方体","Page Flip":"翻页",Radial:"放射",Swirl:"旋转","To Do":"待办事项",Alarms:"闹钟",Region:"地区",City:"城市","Alarm Clock":"闹钟",Alarm:"闹钟",Sound:"声音","Change City":"更改城市","Delete This Clock":"删除此时钟","New Clock":"新建时钟","Calendar unavailable":"日历不可用","No events":"没有日程","No tasks":"没有待办事项","No due date":"无截止日期","Loading events…":"正在加载日程…",Done:"完成",Timer:"计时器",Start:"开始",Pause:"暂停",Resume:"继续",Lap:"计圈",Clear:"清除","Delete Session":"删除记录",Total:"总计",Shortest:"最短",Longest:"最长",Average:"平均","English Songs":"英文歌曲","Chinese Songs":"中文歌曲","Top Rated":"最高评分","Recently Played":"最近播放","Top 25 Most Played":"播放次数最多的 25 首",Search:"搜索","No results":"没有结果",Backspace:"删除","Video Settings":"视频设置","Music Quiz":"音乐问答",Solitaire:"纸牌",Parachute:"降落伞",Brick:"砖块","1A2B":"1A2B",Slideshow:"幻灯片","Set Combination":"设置密码","Remove Combination":"移除密码","Change Combination":"更改密码","Turn Screen Lock On":"开启屏幕锁","Sleep Timer":"睡眠定时器",Minutes:"分钟","Stop and Save":"停止并保存","Retry Save":"重试保存","Saving…":"正在保存…","Waiting for microphone…":"正在等待麦克风…",Delete:"删除","On-The-Go":"随选播放","Save Playlist":"保存播放列表","Clear Playlist":"清空播放列表","First Last":"名 姓","Last, First":"姓, 名","12-hour":"12 小时制","24-hour":"24 小时制","San Jose":"圣何塞",Sydney:"悉尼",Tokyo:"东京","Voice Memos":"语音备忘录","Delete?":"删除？","New Playlist":"新建播放列表",Africa:"非洲",Americas:"美洲",Asia:"亚洲",Europe:"欧洲",Pacific:"太平洋地区",Chicago:"芝加哥","New York":"纽约",Toronto:"多伦多","Hong Kong":"香港",Shanghai:"上海",Kolkata:"加尔各答",Berlin:"柏林",London:"伦敦",Paris:"巴黎",Auckland:"奥克兰","2 Minutes":"2 分钟","5 Minutes":"5 分钟","10 Minutes":"10 分钟","15 Minutes":"15 分钟","20 Minutes":"20 分钟","30 Minutes":"30 分钟","45 Minutes":"45 分钟","60 Minutes":"60 分钟","90 Minutes":"90 分钟","120 Minutes":"120 分钟",Lock:"锁定","Incorrect combination":"密码错误",Digit:"第","of 4":"位，共 4 位","Enter New Code":"输入新密码","Enter Old Code":"输入旧密码","Enter Code":"输入密码",Due:"截止",Completed:"已完成",Sun:"日",Mon:"一",Tue:"二",Wed:"三",Thu:"四",Fri:"五",Sat:"六",Movies:"电影","Music Videos":"音乐视频","TV Shows":"电视节目","Video Podcasts":"视频播客","Record Now":"开始录音",Quality:"音质",High:"高",Low:"低",Mono:"单声道",Stereo:"立体声",Play:"播放","Local storage unavailable":"本地存储不可用","Could not delete. Retry?":"无法删除。重试？","Unable to play video":"无法播放视频","Unable to load video":"无法加载视频",Replay:"重播",Paused:"已暂停","Alarm on":"闹钟已开启",English:"英语",简体中文:"简体中文",Japanese:"日语",French:"法语",German:"德语",Spanish:"西班牙语","Traditional Chinese":"繁体中文",Korean:"韩语",Acoustic:"原声","Bass Booster":"低音增强器","Bass Reducer":"低音减弱器",Classical:"古典",Dance:"舞曲",Deep:"深沉",Electronic:"电子",Flat:"平直","Hip Hop":"嘻哈",Jazz:"爵士",Latin:"拉丁",Loudness:"响度",Lounge:"休闲",Piano:"钢琴",Pop:"流行","R&B":"节奏布鲁斯",Rock:"摇滚","Small Speakers":"小型扬声器","Spoken Word":"语音","Treble Booster":"高音增强器","Treble Reducer":"高音减弱器","Vocal Booster":"人声增强器",Widescreen:"宽屏"},fx={iPod:"iPod","1A2B":"1A2B","San Jose":"サンノゼ",Sydney:"シドニー",Tokyo:"東京",Music:"ミュージック",Photos:"写真",Videos:"ビデオ",Extras:"エクストラ",Settings:"設定","Shuffle Songs":"曲をシャッフル","Now Playing":"再生中",About:"情報","Main Menu":"メインメニュー",Shuffle:"シャッフル",Repeat:"リピート","Volume Limit":"音量制限","Backlight Timer":"バックライトタイマー",Brightness:"明るさ",Audiobooks:"オーディオブック",EQ:"イコライザ","Sound Check":"音量を自動調整",Clicker:"クリック音","Date & Time":"日付と時刻",Contacts:"連絡先",Language:"言語",Legal:"法的情報","Reset All Settings":"すべての設定をリセット",Off:"オフ",On:"オン",Songs:"曲",Albums:"アルバム",One:"1 曲",All:"すべて","Always On":"常にオン",Slower:"遅く",Normal:"標準",Faster:"速く",Cancel:"キャンセル",Reset:"リセット","Reset Main Menu":"メインメニューをリセット",Clock:"時計",Games:"ゲーム",Calendar:"カレンダー",Calendars:"カレンダー",Notes:"メモ",Stopwatch:"ストップウォッチ","Screen Lock":"画面ロック",Artists:"アーティスト",Playlists:"プレイリスト",Genres:"ジャンル",Composers:"作曲者",Sort:"並べ替え",Display:"表示",Time:"時刻","Time in Title":"タイトルに時刻を表示","Set Time Zone":"タイムゾーンを設定","Set Date & Time":"日付と時刻を設定",Year:"年",Month:"月",Day:"日",Hour:"時",Minute:"分",Compilations:"コンピレーション","Photo Library":"フォトライブラリ","Slideshow Settings":"スライドショー設定","Time Per Slide":"スライド表示時間","Shuffle Photos":"写真をシャッフル",Transitions:"切り替え効果",Manual:"手動","2 Seconds":"2 秒","3 Seconds":"3 秒","5 Seconds":"5 秒","10 Seconds":"10 秒","15 Seconds":"15 秒","20 Seconds":"20 秒","Push Across":"左へスライド","Push Down":"下へスライド",Dissolve:"ディゾルブ",Fade:"フェード",Wipe:"ワイプ","Wipe Across":"横方向ワイプ","Wipe Down":"縦方向ワイプ","Wipe From Center":"中央からワイプ","Cube Across":"横方向キューブ","Cube Down":"縦方向キューブ","Page Flip":"ページめくり",Radial:"放射状",Swirl:"渦巻き","To Do":"To Do",Alarms:"アラーム",Region:"地域",City:"都市","Alarm Clock":"目覚まし",Alarm:"アラーム",Sound:"サウンド","Change City":"都市を変更","Delete This Clock":"この時計を削除","New Clock":"新しい時計","Calendar unavailable":"カレンダーを利用できません","No events":"予定はありません","No tasks":"タスクはありません","No due date":"期限なし","Loading events…":"予定を読み込み中…",Done:"完了",Timer:"タイマー",Start:"開始",Pause:"一時停止",Resume:"再開",Lap:"ラップ",Clear:"クリア","Delete Session":"記録を削除",Total:"合計",Shortest:"最短",Longest:"最長",Average:"平均","English Songs":"英語の曲","Chinese Songs":"中国語の曲","Top Rated":"高評価","Recently Played":"最近再生した曲","Top 25 Most Played":"再生回数トップ 25",Search:"検索","No results":"結果がありません",Backspace:"削除","Video Settings":"ビデオ設定","Music Quiz":"ミュージッククイズ",Solitaire:"ソリティア",Parachute:"パラシュート",Brick:"ブリック",Slideshow:"スライドショー","Set Combination":"パスコードを設定","Remove Combination":"パスコードを削除","Change Combination":"パスコードを変更","Turn Screen Lock On":"画面ロックをオン","Sleep Timer":"スリープタイマー",Minutes:"分","Stop and Save":"停止して保存","Retry Save":"保存を再試行","Saving…":"保存中…","Waiting for microphone…":"マイクを待機中…",Delete:"削除","On-The-Go":"On-The-Go","Save Playlist":"プレイリストを保存","Clear Playlist":"プレイリストを消去","First Last":"名 姓","Last, First":"姓, 名","12-hour":"12 時間表示","24-hour":"24 時間表示","Alarm on":"アラームオン",Acoustic:"アコースティック","Bass Booster":"低音ブースター","Bass Reducer":"低音を弱める",Classical:"クラシック",Dance:"ダンス",Deep:"ディープ",Electronic:"エレクトロニック",Flat:"フラット","Hip Hop":"ヒップホップ",Jazz:"ジャズ",Latin:"ラテン",Loudness:"ラウドネス",Lounge:"ラウンジ",Piano:"ピアノ",Pop:"ポップ","R&B":"R&B",Rock:"ロック","Small Speakers":"小型スピーカー","Spoken Word":"スポークンワード","Treble Booster":"高音ブースター","Treble Reducer":"高音を弱める","Vocal Booster":"ボーカルブースター",Widescreen:"ワイドスクリーン","Voice Memos":"ボイスメモ","Delete?":"削除しますか？","New Playlist":"新規プレイリスト",Africa:"アフリカ",Americas:"アメリカ",Asia:"アジア",Europe:"ヨーロッパ",Pacific:"太平洋",Chicago:"シカゴ","New York":"ニューヨーク",Toronto:"トロント","Hong Kong":"香港",Shanghai:"上海",Kolkata:"コルカタ",Berlin:"ベルリン",London:"ロンドン",Paris:"パリ",Auckland:"オークランド","2 Minutes":"2 分","5 Minutes":"5 分","10 Minutes":"10 分","15 Minutes":"15 分","20 Minutes":"20 分","30 Minutes":"30 分","45 Minutes":"45 分","60 Minutes":"60 分","90 Minutes":"90 分","120 Minutes":"120 分",Lock:"ロック","Incorrect combination":"パスコードが違います",Digit:"桁目","of 4":"/ 4","Enter New Code":"新しいパスコードを入力","Enter Old Code":"古いパスコードを入力","Enter Code":"パスコードを入力",Due:"期限",Completed:"完了",Sun:"日",Mon:"月",Tue:"火",Wed:"水",Thu:"木",Fri:"金",Sat:"土",Movies:"ムービー","Music Videos":"ミュージックビデオ","TV Shows":"テレビ番組","Video Podcasts":"ビデオポッドキャスト","Record Now":"録音を開始",Quality:"音質",High:"高音質",Low:"低音質",Mono:"モノラル",Stereo:"ステレオ",Play:"再生","Local storage unavailable":"ローカルストレージを利用できません","Could not delete. Retry?":"削除できませんでした。再試行しますか？","Unable to play video":"ビデオを再生できません","Unable to load video":"ビデオを読み込めません",Replay:"もう一度再生",Paused:"一時停止中",English:"英語",简体中文:"簡体字中国語",Japanese:"日本語",French:"フランス語",German:"ドイツ語",Spanish:"スペイン語","Traditional Chinese":"繁体字中国語",Korean:"韓国語"},px={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sydney",Tokyo:"Tokyo",Music:"Musique",Photos:"Photos",Videos:"Vidéos",Extras:"Extras",Settings:"Réglages","Shuffle Songs":"Morceaux aléatoires","Now Playing":"À l’écoute",About:"À propos","Main Menu":"Menu principal",Shuffle:"Aléatoire",Repeat:"Répéter","Volume Limit":"Limite du volume","Backlight Timer":"Rétroéclairage",Brightness:"Luminosité",Audiobooks:"Livres audio",EQ:"Égaliseur","Sound Check":"Vérification du son",Clicker:"Clic de la molette","Date & Time":"Date et heure",Contacts:"Contacts",Language:"Langue",Legal:"Mentions légales","Reset All Settings":"Réinitialiser les réglages",Off:"Désactivé",On:"Activé",Songs:"Morceaux",Albums:"Albums",One:"Un",All:"Tous","Always On":"Toujours activé",Slower:"Plus lent",Normal:"Normal",Faster:"Plus rapide",Cancel:"Annuler",Reset:"Réinitialiser","Reset Main Menu":"Réinitialiser le menu principal",Clock:"Horloge",Games:"Jeux",Calendar:"Calendrier",Calendars:"Calendriers",Notes:"Notes",Stopwatch:"Chronomètre","Screen Lock":"Verrouillage de l’écran",Artists:"Artistes",Playlists:"Listes de lecture",Genres:"Genres",Composers:"Compositeurs",Sort:"Trier",Display:"Affichage",Time:"Heure","Time in Title":"Heure dans le titre","Set Time Zone":"Fuseau horaire","Set Date & Time":"Régler la date et l’heure",Year:"Année",Month:"Mois",Day:"Jour",Hour:"Heure",Minute:"Minute",Compilations:"Compilations","Photo Library":"Photothèque","Slideshow Settings":"Réglages du diaporama","Time Per Slide":"Durée par diapositive","Shuffle Photos":"Photos aléatoires",Transitions:"Transitions",Manual:"Manuel","2 Seconds":"2 secondes","3 Seconds":"3 secondes","5 Seconds":"5 secondes","10 Seconds":"10 secondes","15 Seconds":"15 secondes","20 Seconds":"20 secondes","Push Across":"Glissement horizontal","Push Down":"Glissement vertical",Dissolve:"Fondu enchaîné",Fade:"Fondu",Wipe:"Balayage","Wipe Across":"Balayage horizontal","Wipe Down":"Balayage vertical","Wipe From Center":"Balayage depuis le centre","Cube Across":"Cube horizontal","Cube Down":"Cube vertical","Page Flip":"Page tournée",Radial:"Radial",Swirl:"Tourbillon","To Do":"À faire",Alarms:"Alarmes",Region:"Région",City:"Ville","Alarm Clock":"Réveil",Alarm:"Alarme",Sound:"Son","Change City":"Changer de ville","Delete This Clock":"Supprimer cette horloge","New Clock":"Nouvelle horloge","Calendar unavailable":"Calendrier indisponible","No events":"Aucun événement","No tasks":"Aucune tâche","No due date":"Aucune échéance","Loading events…":"Chargement des événements…",Done:"Terminé",Timer:"Minuteur",Start:"Démarrer",Pause:"Pause",Resume:"Reprendre",Lap:"Tour",Clear:"Effacer","Delete Session":"Supprimer la session",Total:"Total",Shortest:"Plus court",Longest:"Plus long",Average:"Moyenne","English Songs":"Morceaux anglais","Chinese Songs":"Morceaux chinois","Top Rated":"Mieux notés","Recently Played":"Récemment écoutés","Top 25 Most Played":"25 plus écoutés",Search:"Rechercher","No results":"Aucun résultat",Backspace:"Retour arrière","Video Settings":"Réglages vidéo","Music Quiz":"Quiz musical",Solitaire:"Solitaire",Parachute:"Parachute",Brick:"Briques",Slideshow:"Diaporama","Set Combination":"Définir le code","Remove Combination":"Supprimer le code","Change Combination":"Modifier le code","Turn Screen Lock On":"Activer le verrouillage","Sleep Timer":"Minuteur de veille",Minutes:"minutes","Stop and Save":"Arrêter et enregistrer","Retry Save":"Réessayer","Saving…":"Enregistrement…","Waiting for microphone…":"En attente du microphone…",Delete:"Supprimer","On-The-Go":"À la volée","Save Playlist":"Enregistrer la liste","Clear Playlist":"Effacer la liste","First Last":"Prénom Nom","Last, First":"Nom, Prénom","12-hour":"12 heures","24-hour":"24 heures","Alarm on":"Alarme activée",Acoustic:"Acoustique","Bass Booster":"Amplification des basses","Bass Reducer":"Réduction des basses",Classical:"Classique",Dance:"Dance",Deep:"Graves",Electronic:"Électronique",Flat:"Plat","Hip Hop":"Hip-hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Contour",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Petits haut-parleurs","Spoken Word":"Parole","Treble Booster":"Amplification des aigus","Treble Reducer":"Réduction des aigus","Vocal Booster":"Amplification des voix",Widescreen:"Écran large","Voice Memos":"Mémos vocaux","Delete?":"Supprimer ?","New Playlist":"Nouvelle liste",Africa:"Afrique",Americas:"Amériques",Asia:"Asie",Europe:"Europe",Pacific:"Pacifique",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghai",Kolkata:"Calcutta",Berlin:"Berlin",London:"Londres",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 minutes","5 Minutes":"5 minutes","10 Minutes":"10 minutes","15 Minutes":"15 minutes","20 Minutes":"20 minutes","30 Minutes":"30 minutes","45 Minutes":"45 minutes","60 Minutes":"60 minutes","90 Minutes":"90 minutes","120 Minutes":"120 minutes",Lock:"Verrouiller","Incorrect combination":"Code incorrect",Digit:"chiffre","of 4":"sur 4","Enter New Code":"Saisir le nouveau code","Enter Old Code":"Saisir l’ancien code","Enter Code":"Saisir le code",Due:"Échéance",Completed:"Terminé",Sun:"Dim",Mon:"Lun",Tue:"Mar",Wed:"Mer",Thu:"Jeu",Fri:"Ven",Sat:"Sam",Movies:"Films","Music Videos":"Clips musicaux","TV Shows":"Séries TV","Video Podcasts":"Podcasts vidéo","Record Now":"Enregistrer",Quality:"Qualité",High:"Haute",Low:"Basse",Mono:"Mono",Stereo:"Stéréo",Play:"Lire","Local storage unavailable":"Stockage local indisponible","Could not delete. Retry?":"Suppression impossible. Réessayer ?","Unable to play video":"Lecture vidéo impossible","Unable to load video":"Chargement vidéo impossible",Replay:"Relire",Paused:"En pause",English:"Anglais",简体中文:"Chinois simplifié",Japanese:"Japonais",French:"Français",German:"Allemand",Spanish:"Espagnol","Traditional Chinese":"Chinois traditionnel",Korean:"Coréen"},mx={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sydney",Tokyo:"Tokio",Music:"Musik",Photos:"Fotos",Videos:"Videos",Extras:"Extras",Settings:"Einstellungen","Shuffle Songs":"Zufällige Wiedergabe","Now Playing":"Aktueller Titel",About:"Info","Main Menu":"Hauptmenü",Shuffle:"Zufall",Repeat:"Wiederholen","Volume Limit":"Lautstärkebegrenzung","Backlight Timer":"Beleuchtung",Brightness:"Helligkeit",Audiobooks:"Hörbücher",EQ:"Equalizer","Sound Check":"Lautstärke anpassen",Clicker:"Klickton","Date & Time":"Datum & Uhrzeit",Contacts:"Kontakte",Language:"Sprache",Legal:"Rechtliches","Reset All Settings":"Alle Einstellungen zurücksetzen",Off:"Aus",On:"Ein",Songs:"Titel",Albums:"Alben",One:"Einzeln",All:"Alle","Always On":"Immer ein",Slower:"Langsamer",Normal:"Normal",Faster:"Schneller",Cancel:"Abbrechen",Reset:"Zurücksetzen","Reset Main Menu":"Hauptmenü zurücksetzen",Clock:"Uhr",Games:"Spiele",Calendar:"Kalender",Calendars:"Kalender",Notes:"Notizen",Stopwatch:"Stoppuhr","Screen Lock":"Bildschirmsperre",Artists:"Interpreten",Playlists:"Wiedergabelisten",Genres:"Genres",Composers:"Komponisten",Sort:"Sortieren",Display:"Anzeige",Time:"Uhrzeit","Time in Title":"Uhrzeit im Titel","Set Time Zone":"Zeitzone einstellen","Set Date & Time":"Datum & Uhrzeit einstellen",Year:"Jahr",Month:"Monat",Day:"Tag",Hour:"Stunde",Minute:"Minute",Compilations:"Zusammenstellungen","Photo Library":"Fotomediathek","Slideshow Settings":"Diaschau-Einstellungen","Time Per Slide":"Anzeigedauer","Shuffle Photos":"Fotos zufällig",Transitions:"Übergänge",Manual:"Manuell","2 Seconds":"2 Sekunden","3 Seconds":"3 Sekunden","5 Seconds":"5 Sekunden","10 Seconds":"10 Sekunden","15 Seconds":"15 Sekunden","20 Seconds":"20 Sekunden","Push Across":"Seitlich schieben","Push Down":"Nach unten schieben",Dissolve:"Überblenden",Fade:"Ausblenden",Wipe:"Wischen","Wipe Across":"Seitlich wischen","Wipe Down":"Nach unten wischen","Wipe From Center":"Von der Mitte wischen","Cube Across":"Würfel seitlich","Cube Down":"Würfel nach unten","Page Flip":"Seitenwechsel",Radial:"Radial",Swirl:"Wirbel","To Do":"Aufgaben",Alarms:"Wecker",Region:"Region",City:"Stadt","Alarm Clock":"Wecker",Alarm:"Alarm",Sound:"Ton","Change City":"Stadt ändern","Delete This Clock":"Diese Uhr löschen","New Clock":"Neue Uhr","Calendar unavailable":"Kalender nicht verfügbar","No events":"Keine Termine","No tasks":"Keine Aufgaben","No due date":"Kein Fälligkeitsdatum","Loading events…":"Termine werden geladen…",Done:"Fertig",Timer:"Timer",Start:"Start",Pause:"Pause",Resume:"Fortsetzen",Lap:"Runde",Clear:"Löschen","Delete Session":"Sitzung löschen",Total:"Gesamt",Shortest:"Kürzeste",Longest:"Längste",Average:"Durchschnitt","English Songs":"Englische Titel","Chinese Songs":"Chinesische Titel","Top Rated":"Bestbewertet","Recently Played":"Zuletzt gespielt","Top 25 Most Played":"25 meistgespielte Titel",Search:"Suchen","No results":"Keine Ergebnisse",Backspace:"Löschen","Video Settings":"Videoeinstellungen","Music Quiz":"Musikquiz",Solitaire:"Solitär",Parachute:"Fallschirm",Brick:"Steine",Slideshow:"Diaschau","Set Combination":"Code festlegen","Remove Combination":"Code entfernen","Change Combination":"Code ändern","Turn Screen Lock On":"Bildschirmsperre aktivieren","Sleep Timer":"Timer",Minutes:"Minuten","Stop and Save":"Stoppen und sichern","Retry Save":"Erneut speichern","Saving…":"Wird gespeichert…","Waiting for microphone…":"Warte auf Mikrofon…",Delete:"Löschen","On-The-Go":"On-The-Go","Save Playlist":"Wiedergabeliste sichern","Clear Playlist":"Wiedergabeliste leeren","First Last":"Vorname Nachname","Last, First":"Nachname, Vorname","12-hour":"12-Stunden-Format","24-hour":"24-Stunden-Format","Alarm on":"Alarm aktiv",Acoustic:"Akustik","Bass Booster":"Bassverstärkung","Bass Reducer":"Bassreduzierung",Classical:"Klassik",Dance:"Dance",Deep:"Tief",Electronic:"Elektronik",Flat:"Linear","Hip Hop":"Hip-Hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Loudness",Lounge:"Lounge",Piano:"Klavier",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Kleine Lautsprecher","Spoken Word":"Sprache","Treble Booster":"Höhenverstärkung","Treble Reducer":"Höhenreduzierung","Vocal Booster":"Stimmenverstärkung",Widescreen:"Breitbild","Voice Memos":"Sprachmemos","Delete?":"Löschen?","New Playlist":"Neue Wiedergabeliste",Africa:"Afrika",Americas:"Amerika",Asia:"Asien",Europe:"Europa",Pacific:"Pazifik",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hongkong",Shanghai:"Shanghai",Kolkata:"Kalkutta",Berlin:"Berlin",London:"London",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 Minuten","5 Minutes":"5 Minuten","10 Minutes":"10 Minuten","15 Minutes":"15 Minuten","20 Minutes":"20 Minuten","30 Minutes":"30 Minuten","45 Minutes":"45 Minuten","60 Minutes":"60 Minuten","90 Minutes":"90 Minuten","120 Minutes":"120 Minuten",Lock:"Sperren","Incorrect combination":"Falscher Code",Digit:"Ziffer","of 4":"von 4","Enter New Code":"Neuen Code eingeben","Enter Old Code":"Alten Code eingeben","Enter Code":"Code eingeben",Due:"Fällig",Completed:"Erledigt",Sun:"So",Mon:"Mo",Tue:"Di",Wed:"Mi",Thu:"Do",Fri:"Fr",Sat:"Sa",Movies:"Filme","Music Videos":"Musikvideos","TV Shows":"Fernsehsendungen","Video Podcasts":"Video-Podcasts","Record Now":"Jetzt aufnehmen",Quality:"Qualität",High:"Hoch",Low:"Niedrig",Mono:"Mono",Stereo:"Stereo",Play:"Wiedergabe","Local storage unavailable":"Lokaler Speicher nicht verfügbar","Could not delete. Retry?":"Löschen fehlgeschlagen. Erneut versuchen?","Unable to play video":"Video kann nicht wiedergegeben werden","Unable to load video":"Video kann nicht geladen werden",Replay:"Erneut abspielen",Paused:"Angehalten",English:"Englisch",简体中文:"Vereinfachtes Chinesisch",Japanese:"Japanisch",French:"Französisch",German:"Deutsch",Spanish:"Spanisch","Traditional Chinese":"Traditionelles Chinesisch",Korean:"Koreanisch"},gx={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sídney",Tokyo:"Tokio",Music:"Música",Photos:"Fotos",Videos:"Vídeos",Extras:"Extras",Settings:"Ajustes","Shuffle Songs":"Canciones aleatorias","Now Playing":"Reproduciendo",About:"Acerca de","Main Menu":"Menú principal",Shuffle:"Aleatorio",Repeat:"Repetir","Volume Limit":"Límite de volumen","Backlight Timer":"Temporizador de retroiluminación",Brightness:"Brillo",Audiobooks:"Audiolibros",EQ:"Ecualizador","Sound Check":"Ajuste de volumen",Clicker:"Clic de la rueda","Date & Time":"Fecha y hora",Contacts:"Contactos",Language:"Idioma",Legal:"Aviso legal","Reset All Settings":"Restablecer ajustes",Off:"Desactivado",On:"Activado",Songs:"Canciones",Albums:"Álbumes",One:"Una",All:"Todas","Always On":"Siempre activado",Slower:"Más lento",Normal:"Normal",Faster:"Más rápido",Cancel:"Cancelar",Reset:"Restablecer","Reset Main Menu":"Restablecer menú principal",Clock:"Reloj",Games:"Juegos",Calendar:"Calendario",Calendars:"Calendarios",Notes:"Notas",Stopwatch:"Cronómetro","Screen Lock":"Bloqueo de pantalla",Artists:"Artistas",Playlists:"Listas de reproducción",Genres:"Géneros",Composers:"Compositores",Sort:"Ordenar",Display:"Mostrar",Time:"Hora","Time in Title":"Hora en el título","Set Time Zone":"Zona horaria","Set Date & Time":"Ajustar fecha y hora",Year:"Año",Month:"Mes",Day:"Día",Hour:"Hora",Minute:"Minuto",Compilations:"Recopilaciones","Photo Library":"Fototeca","Slideshow Settings":"Ajustes de diapositivas","Time Per Slide":"Duración por diapositiva","Shuffle Photos":"Fotos aleatorias",Transitions:"Transiciones",Manual:"Manual","2 Seconds":"2 segundos","3 Seconds":"3 segundos","5 Seconds":"5 segundos","10 Seconds":"10 segundos","15 Seconds":"15 segundos","20 Seconds":"20 segundos","Push Across":"Desplazar lateralmente","Push Down":"Desplazar hacia abajo",Dissolve:"Disolver",Fade:"Fundido",Wipe:"Barrido","Wipe Across":"Barrido horizontal","Wipe Down":"Barrido vertical","Wipe From Center":"Barrido desde el centro","Cube Across":"Cubo horizontal","Cube Down":"Cubo vertical","Page Flip":"Pasar página",Radial:"Radial",Swirl:"Espiral","To Do":"Tareas",Alarms:"Alarmas",Region:"Región",City:"Ciudad","Alarm Clock":"Despertador",Alarm:"Alarma",Sound:"Sonido","Change City":"Cambiar ciudad","Delete This Clock":"Eliminar este reloj","New Clock":"Nuevo reloj","Calendar unavailable":"Calendario no disponible","No events":"No hay eventos","No tasks":"No hay tareas","No due date":"Sin fecha límite","Loading events…":"Cargando eventos…",Done:"Hecho",Timer:"Temporizador",Start:"Iniciar",Pause:"Pausa",Resume:"Reanudar",Lap:"Vuelta",Clear:"Borrar","Delete Session":"Eliminar sesión",Total:"Total",Shortest:"Más corto",Longest:"Más largo",Average:"Promedio","English Songs":"Canciones en inglés","Chinese Songs":"Canciones en chino","Top Rated":"Mejor valoradas","Recently Played":"Reproducidas recientemente","Top 25 Most Played":"25 más reproducidas",Search:"Buscar","No results":"Sin resultados",Backspace:"Borrar","Video Settings":"Ajustes de vídeo","Music Quiz":"Concurso musical",Solitaire:"Solitario",Parachute:"Paracaídas",Brick:"Ladrillos",Slideshow:"Diapositivas","Set Combination":"Definir código","Remove Combination":"Eliminar código","Change Combination":"Cambiar código","Turn Screen Lock On":"Activar bloqueo de pantalla","Sleep Timer":"Temporizador de reposo",Minutes:"minutos","Stop and Save":"Detener y guardar","Retry Save":"Reintentar guardado","Saving…":"Guardando…","Waiting for microphone…":"Esperando al micrófono…",Delete:"Eliminar","On-The-Go":"Sobre la marcha","Save Playlist":"Guardar lista","Clear Playlist":"Vaciar lista","First Last":"Nombre Apellido","Last, First":"Apellido, Nombre","12-hour":"12 horas","24-hour":"24 horas","Alarm on":"Alarma activada",Acoustic:"Acústica","Bass Booster":"Realce de graves","Bass Reducer":"Reducción de graves",Classical:"Clásica",Dance:"Dance",Deep:"Profundo",Electronic:"Electrónica",Flat:"Plano","Hip Hop":"Hip-hop",Jazz:"Jazz",Latin:"Latina",Loudness:"Sonoridad",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Altavoces pequeños","Spoken Word":"Voz hablada","Treble Booster":"Realce de agudos","Treble Reducer":"Reducción de agudos","Vocal Booster":"Realce vocal",Widescreen:"Pantalla panorámica","Voice Memos":"Notas de voz","Delete?":"¿Eliminar?","New Playlist":"Nueva lista",Africa:"África",Americas:"América",Asia:"Asia",Europe:"Europa",Pacific:"Pacífico",Chicago:"Chicago","New York":"Nueva York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghái",Kolkata:"Calcuta",Berlin:"Berlín",London:"Londres",Paris:"París",Auckland:"Auckland","2 Minutes":"2 minutos","5 Minutes":"5 minutos","10 Minutes":"10 minutos","15 Minutes":"15 minutos","20 Minutes":"20 minutos","30 Minutes":"30 minutos","45 Minutes":"45 minutos","60 Minutes":"60 minutos","90 Minutes":"90 minutos","120 Minutes":"120 minutos",Lock:"Bloquear","Incorrect combination":"Código incorrecto",Digit:"dígito","of 4":"de 4","Enter New Code":"Introduce el código nuevo","Enter Old Code":"Introduce el código anterior","Enter Code":"Introduce el código",Due:"Vence",Completed:"Completado",Sun:"Dom",Mon:"Lun",Tue:"Mar",Wed:"Mié",Thu:"Jue",Fri:"Vie",Sat:"Sáb",Movies:"Películas","Music Videos":"Vídeos musicales","TV Shows":"Programas de TV","Video Podcasts":"Videopodcasts","Record Now":"Grabar ahora",Quality:"Calidad",High:"Alta",Low:"Baja",Mono:"Mono",Stereo:"Estéreo",Play:"Reproducir","Local storage unavailable":"Almacenamiento local no disponible","Could not delete. Retry?":"No se pudo eliminar. ¿Reintentar?","Unable to play video":"No se puede reproducir el vídeo","Unable to load video":"No se puede cargar el vídeo",Replay:"Repetir",Paused:"En pausa",English:"Inglés",简体中文:"Chino simplificado",Japanese:"Japonés",French:"Francés",German:"Alemán",Spanish:"Español","Traditional Chinese":"Chino tradicional",Korean:"Coreano"},_x={简:"簡",体:"體",关:"關",设:"設",时:"時",间:"間",钟:"鐘",随:"隨",机:"機",声:"聲",点:"點",击:"擊",复:"複",选:"選",项:"項",单:"單",乐:"樂",艺:"藝",书:"書",页:"頁",转:"轉",换:"換",层:"層",动:"動",静:"靜",竖:"豎",场:"場",无:"無",为:"為",来:"來",连:"連",应:"應",后:"後",发:"發",录:"錄",线:"線",统:"統",组:"組",级:"級",头:"頭",条:"條",画:"畫",还:"還",原:"原",这:"這",个:"個",们:"們",里:"裡",与:"與",话:"話",语:"語",读:"讀",写:"寫",盘:"盤",视:"視",频:"頻",闭:"閉",开:"開",远:"遠",数:"數",据:"據",过:"過",滤:"濾",删:"刪",除:"除",确:"確",认:"認",误:"誤",终:"終",结:"結",续:"續",继:"繼",进:"進",习:"習",题:"題",现:"現",览:"覽",馆:"館",让:"讓",界:"界",变:"變",齐:"齊",国:"國",区:"區",东:"東",亚:"亞",洲:"洲",纽:"紐",约:"約",伦:"倫",敦:"敦",略:"略",化:"化",释:"釋",键:"鍵"},vx={Videos:"影片",Extras:"其他",Settings:"設定","Now Playing":"正在播放",About:"關於","Main Menu":"主選單",Shuffle:"隨機播放",Repeat:"重複播放","Volume Limit":"音量限制","Backlight Timer":"背光計時器",Audiobooks:"有聲書","Sound Check":"音量平衡",Clicker:"點按音","Date & Time":"日期與時間",Contacts:"通訊錄",Legal:"法律資訊","Reset All Settings":"重置所有設定",Off:"關",On:"開",One:"單曲","Always On":"永遠開啟",Slower:"較慢",Faster:"較快","Reset Main Menu":"重置主選單",Calendar:"行事曆",Calendars:"行事曆",Notes:"備忘錄",Stopwatch:"秒錶","Screen Lock":"螢幕鎖定",Artists:"演出者",Playlists:"播放清單",Genres:"類型",Composers:"作曲者","Time in Title":"標題顯示時間","Set Time Zone":"設定時區","Set Date & Time":"設定日期與時間",Compilations:"合輯","Photo Library":"照片資料庫","Slideshow Settings":"幻燈片設定","Time Per Slide":"每張幻燈片時間","Shuffle Photos":"隨機播放照片",Transitions:"轉場效果","Push Across":"向左推入","Push Down":"向下推入",Dissolve:"溶解",Fade:"淡化","Wipe Across":"橫向擦除","Wipe Down":"縱向擦除","Wipe From Center":"由中心擦除","Cube Across":"橫向立方體","Cube Down":"縱向立方體","Page Flip":"翻頁","To Do":"待辦事項",Alarms:"鬧鐘",Region:"區域",City:"城市","Alarm Clock":"鬧鐘",Alarm:"鬧鐘",Sound:"聲音","Change City":"更改城市","Delete This Clock":"刪除此時鐘","New Clock":"新增時鐘","Calendar unavailable":"無法使用行事曆","No events":"沒有行程","No tasks":"沒有待辦事項","No due date":"沒有截止日期","Loading events…":"正在載入行程…",Done:"完成",Timer:"計時器",Pause:"暫停",Resume:"繼續",Lap:"計圈",Clear:"清除","Delete Session":"刪除紀錄","English Songs":"英文歌曲","Chinese Songs":"中文歌曲","Top Rated":"最高評分","Recently Played":"最近播放",Search:"搜尋","No results":"沒有結果","Video Settings":"影片設定","Music Quiz":"音樂問答",Solitaire:"接龍",Parachute:"降落傘",Slideshow:"幻燈片","Set Combination":"設定密碼","Remove Combination":"移除密碼","Change Combination":"更改密碼","Turn Screen Lock On":"啟用螢幕鎖定","Sleep Timer":"睡眠計時器",Minutes:"分鐘","Stop and Save":"停止並儲存","Retry Save":"重試儲存","Saving…":"正在儲存…","Waiting for microphone…":"正在等待麥克風…",Delete:"刪除","Save Playlist":"儲存播放清單","Clear Playlist":"清除播放清單","Alarm on":"鬧鐘已開啟",Widescreen:"寬螢幕","Voice Memos":"語音備忘錄","New Playlist":"新增播放清單",Americas:"美洲",Asia:"亞洲",Europe:"歐洲",Pacific:"太平洋地區","New York":"紐約","Hong Kong":"香港",Shanghai:"上海",Kolkata:"加爾各答",London:"倫敦",Paris:"巴黎",Lock:"鎖定","Incorrect combination":"密碼錯誤","Enter New Code":"輸入新密碼","Enter Old Code":"輸入舊密碼","Enter Code":"輸入密碼",Due:"截止",Completed:"已完成",Movies:"電影","Music Videos":"音樂影片","TV Shows":"電視節目","Video Podcasts":"影片 Podcast","Record Now":"開始錄音",Quality:"音質","Local storage unavailable":"無法使用本機儲存空間","Could not delete. Retry?":"無法刪除。要重試嗎？","Unable to play video":"無法播放影片","Unable to load video":"無法載入影片",Replay:"重新播放",Paused:"已暫停",English:"英文",简体中文:"簡體中文",Japanese:"日文",French:"法文",German:"德文",Spanish:"西班牙文","Traditional Chinese":"繁體中文",Korean:"韓文"},xx=Object.fromEntries(Object.entries($u).map(([i,e])=>[i,vx[i]??[...e].map(t=>_x[t]??t).join("")])),Sx={iPod:"iPod","1A2B":"1A2B","San Jose":"산호세",Sydney:"시드니",Tokyo:"도쿄",Music:"음악",Photos:"사진",Videos:"비디오",Extras:"기타",Settings:"설정","Shuffle Songs":"곡 셔플","Now Playing":"재생 중",About:"정보","Main Menu":"메인 메뉴",Shuffle:"셔플",Repeat:"반복","Volume Limit":"음량 제한","Backlight Timer":"백라이트 타이머",Brightness:"밝기",Audiobooks:"오디오북",EQ:"이퀄라이저","Sound Check":"사운드 확인",Clicker:"클릭음","Date & Time":"날짜 및 시간",Contacts:"연락처",Language:"언어",Legal:"법률 정보","Reset All Settings":"모든 설정 재설정",Off:"끔",On:"켬",Songs:"곡",Albums:"앨범",One:"한 곡",All:"전체","Always On":"항상 켬",Slower:"느리게",Normal:"보통",Faster:"빠르게",Cancel:"취소",Reset:"재설정","Reset Main Menu":"메인 메뉴 재설정",Clock:"시계",Games:"게임",Calendar:"캘린더",Calendars:"캘린더",Notes:"메모",Stopwatch:"스톱워치","Screen Lock":"화면 잠금",Artists:"아티스트",Playlists:"플레이리스트",Genres:"장르",Composers:"작곡가",Sort:"정렬",Display:"표시",Time:"시간","Time in Title":"제목에 시간 표시","Set Time Zone":"시간대 설정","Set Date & Time":"날짜 및 시간 설정",Year:"년",Month:"월",Day:"일",Hour:"시",Minute:"분",Compilations:"컴필레이션","Photo Library":"사진 보관함","Slideshow Settings":"슬라이드쇼 설정","Time Per Slide":"슬라이드 시간","Shuffle Photos":"사진 셔플",Transitions:"전환 효과",Manual:"수동","2 Seconds":"2초","3 Seconds":"3초","5 Seconds":"5초","10 Seconds":"10초","15 Seconds":"15초","20 Seconds":"20초","Push Across":"가로 밀기","Push Down":"아래로 밀기",Dissolve:"디졸브",Fade:"페이드",Wipe:"와이프","Wipe Across":"가로 와이프","Wipe Down":"세로 와이프","Wipe From Center":"중앙에서 와이프","Cube Across":"가로 큐브","Cube Down":"세로 큐브","Page Flip":"페이지 넘기기",Radial:"방사형",Swirl:"소용돌이","To Do":"할 일",Alarms:"알람",Region:"지역",City:"도시","Alarm Clock":"알람 시계",Alarm:"알람",Sound:"소리","Change City":"도시 변경","Delete This Clock":"이 시계 삭제","New Clock":"새 시계","Calendar unavailable":"캘린더를 사용할 수 없음","No events":"일정 없음","No tasks":"할 일 없음","No due date":"기한 없음","Loading events…":"일정을 불러오는 중…",Done:"완료",Timer:"타이머",Start:"시작",Pause:"일시 정지",Resume:"계속",Lap:"랩",Clear:"지우기","Delete Session":"세션 삭제",Total:"합계",Shortest:"최단",Longest:"최장",Average:"평균","English Songs":"영어 노래","Chinese Songs":"중국어 노래","Top Rated":"최고 평점","Recently Played":"최근 재생","Top 25 Most Played":"많이 재생한 곡 25개",Search:"검색","No results":"결과 없음",Backspace:"지우기","Video Settings":"비디오 설정","Music Quiz":"뮤직 퀴즈",Solitaire:"솔리테어",Parachute:"낙하산",Brick:"벽돌깨기",Slideshow:"슬라이드쇼","Set Combination":"암호 설정","Remove Combination":"암호 제거","Change Combination":"암호 변경","Turn Screen Lock On":"화면 잠금 켜기","Sleep Timer":"취침 타이머",Minutes:"분","Stop and Save":"중지 및 저장","Retry Save":"저장 다시 시도","Saving…":"저장 중…","Waiting for microphone…":"마이크 대기 중…",Delete:"삭제","On-The-Go":"즉석 재생목록","Save Playlist":"플레이리스트 저장","Clear Playlist":"플레이리스트 비우기","First Last":"이름 성","Last, First":"성, 이름","12-hour":"12시간제","24-hour":"24시간제","Alarm on":"알람 켜짐",Acoustic:"어쿠스틱","Bass Booster":"저음 강화","Bass Reducer":"저음 감소",Classical:"클래식",Dance:"댄스",Deep:"딥",Electronic:"전자음악",Flat:"플랫","Hip Hop":"힙합",Jazz:"재즈",Latin:"라틴",Loudness:"라우드니스",Lounge:"라운지",Piano:"피아노",Pop:"팝","R&B":"R&B",Rock:"록","Small Speakers":"소형 스피커","Spoken Word":"음성","Treble Booster":"고음 강화","Treble Reducer":"고음 감소","Vocal Booster":"보컬 강화",Widescreen:"와이드스크린","Voice Memos":"음성 메모","Delete?":"삭제할까요?","New Playlist":"새 플레이리스트",Africa:"아프리카",Americas:"아메리카",Asia:"아시아",Europe:"유럽",Pacific:"태평양",Chicago:"시카고","New York":"뉴욕",Toronto:"토론토","Hong Kong":"홍콩",Shanghai:"상하이",Kolkata:"콜카타",Berlin:"베를린",London:"런던",Paris:"파리",Auckland:"오클랜드","2 Minutes":"2분","5 Minutes":"5분","10 Minutes":"10분","15 Minutes":"15분","20 Minutes":"20분","30 Minutes":"30분","45 Minutes":"45분","60 Minutes":"60분","90 Minutes":"90분","120 Minutes":"120분",Lock:"잠금","Incorrect combination":"암호가 올바르지 않음",Digit:"번째 숫자","of 4":"/ 4","Enter New Code":"새 암호 입력","Enter Old Code":"기존 암호 입력","Enter Code":"암호 입력",Due:"기한",Completed:"완료",Sun:"일",Mon:"월",Tue:"화",Wed:"수",Thu:"목",Fri:"금",Sat:"토",Movies:"영화","Music Videos":"뮤직 비디오","TV Shows":"TV 프로그램","Video Podcasts":"비디오 팟캐스트","Record Now":"지금 녹음",Quality:"품질",High:"높음",Low:"낮음",Mono:"모노",Stereo:"스테레오",Play:"재생","Local storage unavailable":"로컬 저장소를 사용할 수 없음","Could not delete. Retry?":"삭제할 수 없습니다. 다시 시도할까요?","Unable to play video":"비디오를 재생할 수 없음","Unable to load video":"비디오를 불러올 수 없음",Replay:"다시 재생",Paused:"일시 정지됨",English:"영어",简体中文:"중국어(간체)",Japanese:"일본어",French:"프랑스어",German:"독일어",Spanish:"스페인어","Traditional Chinese":"중국어(번체)",Korean:"한국어"},Zc={en:_i,"zh-CN":$u,ja:{..._i,...fx},fr:{..._i,...px},de:{..._i,...mx},es:{..._i,...gx},"zh-TW":{..._i,...xx},ko:{..._i,...Sx}};function Mx(i,e){const t=e.match(/^New Playlist (\d+)$/);return t?`${Zc[i]["New Playlist"]} ${t[1]}`:Zc[i][e]??e}const ko={English:"en",简体中文:"zh-CN",Japanese:"ja",French:"fr",German:"de",Spanish:"es","Traditional Chinese":"zh-TW",Korean:"ko"},Bo={Off:[0,0,0],Acoustic:[3,1,2],"Bass Booster":[5,0,0],"Bass Reducer":[-5,0,0],Classical:[2,-1,2],Dance:[4,1,3],Deep:[4,-1,-2],Electronic:[3,-2,3],Flat:[0,0,0],"Hip Hop":[4,0,1],Jazz:[2,1,2],Latin:[2,0,3],Loudness:[4,0,4],Lounge:[1,2,0],Piano:[0,2,2],Pop:[-1,3,1],"R&B":[3,2,0],Rock:[3,-1,3],"Small Speakers":[2,2,-1],"Spoken Word":[-3,4,-2],"Treble Booster":[0,0,5],"Treble Reducer":[0,0,-5],"Vocal Booster":[-1,4,1]};function yx(i,e,t){const n="settings.v1";let s={};try{const y=JSON.parse(on(n)??"{}");y&&typeof y=="object"&&!Array.isArray(y)&&(s=y)}catch{}function r(){Xt(n,JSON.stringify(s))}function o(y,R,I=R[0]){const U=()=>R.includes(s[y])?s[y]:I,D=N=>{s[y]=N,r()};return{get:U,set:D,cycle:()=>D(R[(R.indexOf(U())+1)%R.length])}}function a(y,R=["Off","On"],I=R[0],U=y){const D=o(U,R,I);return{name:y,value:D.get,action(){return D.cycle(),"stay"}}}function l(y,R,I=R[0],U="back"){const D=o(y,R,I);return{name:y,initialIndex:()=>R.indexOf(D.get()),children:R.map(N=>({name:N,value:()=>D.get()===N?"✓":"",action(){return D.set(N),U}}))}}const c=i.children.slice(),u=[...c,...c.filter(y=>["Music","Extras"].includes(y.name)).flatMap(y=>y.children??[])],h=u.filter(y=>y!==e).map(y=>a(y.name,["Off","On"],c.includes(y)?"On":"Off","menu."+y.name));function d(){i.children=u.filter(y=>y===e||(s["menu."+y.name]??(c.includes(y)?"On":"Off"))==="On")}for(const y of h){const R=y.action;y.action=()=>(R(),d(),"stay")}const f={name:"Main Menu",children:[...h,{name:"Reset Main Menu",action(){for(const y of Object.keys(s))y.startsWith("menu.")&&delete s[y];return d(),r(),"back"}}]};function g(y,R){return{name:y,children:[],level:()=>Math.max(0,Math.min(100,Number(s[y]??R)||0)),adjust(I){s[y]=String(Math.max(0,Math.min(100,this.level()+I*5))),r()}}}const _=g("Brightness",75),m=g("Volume Limit",100),p={name:"Set Combination",children:[]},S={name:"Volume Limit",children:[p,{name:"Done",action:()=>"back"}],prepare(){const y=[p];s.volumeCode&&y.push({name:"Remove Combination",action(){return delete s.volumeCode,r(),"back"}}),this.children=[...y,{name:"Done",action:()=>"back"}]}},x=Intl.DateTimeFormat().resolvedOptions().timeZone,v=[...new Set([x,"UTC","America/Los_Angeles","America/Chicago","America/New_York","Europe/London","Europe/Paris","Asia/Shanghai","Asia/Tokyo","Australia/Sydney"])],A=()=>v.includes(s["Set Time Zone"])?s["Set Time Zone"]:x,M=()=>Number(s.clockOffset)||0,T=()=>new Date(Date.now()+M()),E=dx(T,A,y=>{s.clockOffset=String(M()+y),r()}),b={name:"Reset All Settings",initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:"Reset",action(){return s=s.volumeCode?{volumeCode:s.volumeCode,"Volume Limit":String(m.level())}:{},d(),r(),"back"}}]};return e.children=[t,f,a("Shuffle",["Off","Songs","Albums"]),a("Repeat",["Off","One","All"]),m,l("Backlight Timer",["Off","2 Seconds","5 Seconds","10 Seconds","15 Seconds","20 Seconds","Always On"],"Always On"),_,l("Audiobooks",["Slower","Normal","Faster"],"Normal"),l("EQ",Object.keys(Bo),"Off","stay"),a("Compilations"),a("Sound Check"),a("Clicker",["Off","On"],"On"),{name:"Date & Time",children:[l("Set Time Zone",v,x),E,a("Time",["12-hour","24-hour"]),a("Time in Title")]},{name:"Contacts",children:[a("Sort",["First Last","Last, First"]),a("Display",["First Last","Last, First"])]},l("Language",Object.keys(ko)),{name:"Legal",notice:"iPod is a trademark of Apple Inc. This independent recreation is built with Three.js, licensed under the MIT License."},b],d(),{volume:m,calendarAlarm:a("Alarms",["Beep","Silent","Off"],"Beep","calendarAlarm"),widescreen:a("Widescreen",["Off","On"],"On"),get playbackVolume(){const y=Number(s.playbackVolume??.5);return Math.min(m.level()/100,Math.max(0,Number.isFinite(y)?y:.5))},adjustPlaybackVolume(y){const R=Math.max(0,Math.min(m.level()/100,this.playbackVolume+y/20));return s.playbackVolume=String(R),r(),R},volumeOptions:S,setVolumeCode:p,get volumeCode(){return s.volumeCode??""},saveVolumeCode(y){s.volumeCode=y,r()},get contactsSortLastFirst(){return s.Sort==="Last, First"},get contactsDisplayLastFirst(){return s.Display==="Last, First"},get compilations(){return s.Compilations==="On"},get shuffle(){return s.Shuffle??"Off"},get repeat(){return s.Repeat??"Off"},get volumeLimit(){return m.level()/100},get brightness(){return _.level()/100},get light(){return s["Backlight Timer"]??"Always On"},get clicker(){return s.Clicker!=="Off"},get eq(){return Bo[s.EQ]??Bo.Off},get soundCheck(){return s["Sound Check"]==="On"},get audiobookRate(){return s.Audiobooks==="Faster"?1.25:s.Audiobooks==="Slower"?.75:1},get titleClock(){return s["Time in Title"]==="On"},get hour24(){return s.Time==="24-hour"},get zone(){return A()},now:T,get locale(){return ko[s.Language]??"en"},label:y=>Mx(ko[s.Language]??"en",y)}}const Ax={title:"Alice's Adventures in Wonderland",artist:"Lewis Carroll",album:"Read by Kara Shallenberg",kind:"audiobook",track:1,file:"audiobooks/alice/alice.m4a",cover:"audiobooks/alice/cover.jpg",chapters:[{title:"Down the Rabbit-Hole",start:0},{title:"The Pool of Tears",start:796.009},{title:"A Caucus-Race and a Long Tale",start:1571.014},{title:"The Rabbit Sends in a Little Bill",start:2204.004},{title:"Advice from a Caterpillar",start:3140.01},{title:"Pig and Pepper",start:3971.018},{title:"A Mad Tea-Party",start:4958.021},{title:"The Queen's Croquet-Ground",start:5853.005},{title:"The Mock Turtle's Story",start:6770.009},{title:"The Lobster Quadrille",start:7681.005},{title:"Who Stole the Tarts?",start:8511.022},{title:"Alice's Evidence",start:9244.019}]};function bx(i){if(!i||typeof i!="object")return!1;const e=i;return["title","artist","album","file","cover"].every(t=>typeof e[t]=="string"&&e[t]!=="")&&typeof e.track=="number"&&Number.isInteger(e.track)&&e.track>0&&(e.chapters===void 0||Array.isArray(e.chapters)&&e.chapters.every((t,n,s)=>t&&typeof t.title=="string"&&Number.isFinite(t.start)&&(n===0?t.start===0:t.start>s[n-1].start)))}async function wx(){try{const i=await fetch("/ipod/music/library.json",{headers:{Accept:"application/json"}});if(i.status===404||i.headers.get("content-type")?.includes("text/html"))return[];if(!i.ok)throw new Error(`HTTP ${i.status}`);const e=await i.json();if(!Array.isArray(e)||!e.every(bx))throw new Error("Expected an array of song records");return e}catch(i){return console.warn("Unable to load music/library.json",i),[]}}const Tx="/ipod/assets/jeantimex-avatar-CbcZb2X2.png";function ws(i){return Array.from(new Set(i.map(e=>e.album)),e=>({name:e,songs:i.filter(t=>t.album===e).sort((t,n)=>t.track-n.track)}))}function Tr(i,e,t){const n=new Map;for(const s of i){const r=s[e],o=typeof r=="string"&&r.trim()||(e==="genre"?"Unknown Genre":e==="composer"?"Unknown Composer":"Unknown Artist");n.has(o)||n.set(o,[]),n.get(o).push(s)}return[...n].sort(([s],[r])=>s.localeCompare(r)).map(([s,r])=>({name:s,children:t(r)}))}function Ex(i,e,t,n,s,r,o,a){let l=ae=>ae,c=()=>"en";const u=fv(),h=rx(ae=>l(ae)),d={name:"Artists",children:[]},f={name:"Albums",children:[]},g={name:"Songs",songs:[]},_={name:"Genres",children:[]},m={name:"Composers",children:[]},p={name:"Top Rated",songs:[],prepare(){const ae=g.songs.map(re=>({song:re,rating:Yu(re)}));this.songs=ae.filter(({rating:re})=>re>=4).sort((re,Te)=>Te.rating-re.rating).map(({song:re})=>re)}},S=hv(ae=>{R.push(ae),Y.push(ae.name),a(R.map(re=>re.name))}),x=S.menu,v={name:"English Songs",songs:[]},A={name:"Audiobooks",children:[]},M={name:"Compilations",children:[]},T={name:"Chinese Songs",songs:[]},E=uv(),b={name:"Recently Played",songs:[]},y={name:"Top 25 Most Played",songs:[]},R=[v,T,x,p,b,y,...S.savedMenus];function I(){const{recent:ae,most:re}=E.playlists(g.songs);b.songs=ae,y.songs=re}const U={name:"Music",children:[{name:"Playlists",children:R},d,f,g,_,m,A,h.menu]};function D(ae,re){Xt(ae,JSON.stringify(re.songs.map(Te=>Te.file)))}function N(){p.prepare(),D("playlist.topRated",p)}const F={name:"Shuffle Songs"},V={name:"Now Playing"},q={name:"About"},Y=["Beep",...R.map(ae=>ae.name)],{clock:G,checkAlarms:k}=ox(Y,()=>z.hour24,o,r),B=lx(()=>c(),ae=>l(ae)),W=ux(ae=>l(ae),()=>c()),oe={name:"Settings"},ie={name:"iPod",children:[U,t,n,{name:"Extras",children:[G,{name:"Games",children:e},u.menu,B.menu,{name:"Notes",children:[{name:"A Letter to Steve",pages:j_}]},W.menu,i,s]},oe,F,V]},z=yx(ie,oe,q);l=z.label,c=()=>z.locale,n.children.push({name:"Video Settings",children:[z.widescreen]}),Object.assign(B.alarms,z.calendarAlarm);const K=U.children;function ce(){u.update(z.contactsSortLastFirst,z.contactsDisplayLastFirst),U.children=z.compilations?[...K,M]:K}return ce(),{search:h,settings:z,contacts:u,applyMenuSettings:ce,rootMenu:ie,nowPlaying:V,about:q,clock:G,checkAlarms:k,playlists:R,calendar:B,stopwatch:W,shuffleSongs:F,songMenu:g,onTheGo:x,persistOnTheGo:S.persist,topRated:p,updateTopRated:N,onSongFinished(ae){E.finish(ae),I()},setLibrary(ae){A.children=ae.filter(Te=>Te.kind==="audiobook").map(Te=>({name:Te.title,book:Te,children:Te.chapters?.length?[{name:"Resume",book:Te},...Te.chapters.map((We,Ve)=>({name:`${Ve+1}. ${We.title}`,book:Te,chapterStart:We.start}))]:void 0}));const re=ae.filter(Te=>Te.kind!=="audiobook");S.restore(ae),M.children=ws(re.filter(Te=>Te.compilation)),g.songs=re,I(),N(),v.songs=re.filter(Te=>Te.language==="en"),T.songs=re.filter(Te=>Te.language==="zh"),D("playlist.english",v),D("playlist.chinese",T),f.children=ws(re),d.children=Tr(re,"artist",ws),_.children=Tr(re,"genre",Te=>Tr(Te,"artist",ws)),m.children=Tr(re,"composer",ws),h.setLibrary(re,d.children,f.children)}}}function Cx(i,e,t,n,s,r){const o=document.createElement("div");o.className="ipod-lcd";const a=document.createElement("header"),l=document.createElement("span"),c=document.createElement("i"),u=document.createElement("span");u.className="lcd-play-state",u.setAttribute("aria-hidden","true");const h=document.createElement("span");h.className="lcd-sleep-indicator",a.append(u,h,l,c);const d=document.createElement("ul");d.className="lcd-menu-list";const f=document.createElement("div");f.className="lcd-menu-body";const g=document.createElement("div");g.className="lcd-scroll-track",g.setAttribute("aria-hidden","true");const _=document.createElement("div");g.append(_),f.append(d,g),o.append(a,f);const m=ev(o,s),p=new Oa({color:0,emissive:16777215,emissiveMap:m.texture,toneMapped:!1,ior:n.ior,roughness:n.roughness});i(new $e(new Zt(5.04,3.78),p),0,e,t);let S,x;function v(){S&&(clearTimeout(x),p.emissiveMap=m.texture,S.dispose(),S=void 0,ze(),s())}function A(){y||(S=qr(320,240,$=>{$.fillStyle="#050505",$.fillRect(0,0,320,240),$.translate(160-12*2.8,120-11.4*2.8),$.scale(2.8,2.8);const ye=$.createLinearGradient(0,0,0,23);ye.addColorStop(0,"#eee"),ye.addColorStop(1,"#aaa"),$.fillStyle=ye,$.fill(Wu)}),p.emissiveMap=S,ge.textContent="Starting iPod",s(),x=window.setTimeout(v,1200))}let M=$=>$;const T=mv(s,$=>M($)),E=Jv(()=>m.requestPaint(),()=>ze(),$=>{p.emissiveMap=$??m.texture,s()},()=>{O().menu===E.slideshow&&(w.pop(),ze("back"))},$=>{const ye=Ve.find(Oe=>Oe.name===$);if(ye?.prepare?.(),ye?.songs?.length)return ue.start(ye.songs,0,!1);ue.active&&!ue.paused&&ue.toggle()});function b($){E.start($),w.push({menu:E.slideshow,index:0,first:0}),ve(),ze("forward")}let y=!1,R=$=>$;const I=q_(X,()=>ze(),$=>R($));let U=$=>$;const D=hx(()=>ze(),$=>U($)),N={name:"Music Quiz",children:[]},F={name:"Solitaire",children:[]},V={name:"Parachute",children:[]},q={name:"1A2B",children:[]},Y={name:"Brick",children:[]},G=K_(document.querySelector("#music-spectrum"),r),k=$v(()=>ze(),G),B=Z_(()=>ze(),()=>{ue.active&&!ue.paused&&ue.toggle()},($,ye)=>{if(O().menu!==$&&O().menu!==ye)return;const Oe=w.findIndex(De=>De.menu===B.menu);Oe>=0&&w.splice(Oe+1),ze("back")});let W=!1;const{search:oe,settings:ie,contacts:z,applyMenuSettings:K,rootMenu:ce,nowPlaying:ae,about:re,clock:Te,checkAlarms:We,playlists:Ve,calendar:te,stopwatch:le,shuffleSongs:j,songMenu:pe,setLibrary:L,onSongFinished:Ee,updateTopRated:Me,onTheGo:Be,persistOnTheGo:Se,topRated:P}=Ex(D.menu,[Y,N,V,F,q],E.menu,T.menu,B.menu,I.menu,()=>ai(!0),E.setMusicChoices);U=ie.label,M=ie.label,R=ie.label,E.setMusicChoices(Ve.map($=>$.name));const w=[{menu:ce,index:0,first:0}],O=()=>w[w.length-1];function ne($){ve(),ue.start([$.book],0,!1,$.chapterStart),se(ae),ze("forward")}const de=new WeakMap;function se($){if(!$.initialIndex&&($.children||$.songs)){const Oe=de.get($);if(Oe){w.push(Oe);return}}const ye={menu:$,index:$.initialIndex?.()??0,first:0};!$.initialIndex&&($.children||$.songs)&&de.set($,ye),w.push(ye)}let Ue;const ge=document.createElement("span");ge.className="lcd-announcement",ge.setAttribute("role","status"),document.body.append(ge);const ue=cv(()=>ze(),G,ie,Me,Ee),Ge=new Map,_e=()=>ue.active&&!ue.paused,Ce=new Map([[q,()=>W_(s)],[F,()=>nx(s)],[Y,()=>{const $=sx(s,_e);return{...$,move:ye=>$.move(ye*74),pause:$.press,hint:"Turn the wheel to move the paddle."}}],[V,()=>({...ix(s,_e),hint:"Turn the wheel to aim. Press Center to start or fire."})]]),Ie=()=>D.active?void 0:Ge.get(O().menu),ve=()=>{ie.clicker&&iv()};let be;const Qe=Y_(i,e,t,s);function X(){y||(v(),y=!0,I.cancel(),clearTimeout(be),clearTimeout(Ht),clearTimeout(lt),clearInterval(Ye),Ye=void 0,ue.active&&!ue.paused&&ue.toggle(),O().menu.video&&T.close(),Ie()?.close(),O().menu===N&&k.close(),W=!1,w.some($=>$.menu===B.menu)&&B.close(),E.stop(),Qe.hide(),D.back(),w.splice(1),O().index=O().first=0,p.emissiveMap=m.texture,p.emissiveIntensity=0,ge.textContent="iPod asleep",s())}function Pe(){return y?(y=!1,Ae(),ze(),!0):!1}function xe($){p.emissiveIntensity=(.25+ie.brightness)*($?1:.35),js&&s()}function Ae(){v(),clearTimeout(be),xe(ie.light!=="Off");const $=parseInt(ie.light);Number.isFinite($)&&(be=window.setTimeout(()=>xe(!1),$*1e3))}const me=document.createElement("section");me.className="lcd-about",me.innerHTML=`
    <div class="lcd-about-author">
      <img alt="jeantimex’s GitHub avatar" width="104" height="104">
      <div><h2>iPod 3D</h2><p>By jeantimex</p></div>
    </div>
    <p>A tribute to the 2005 iPod, modeled in code with Three.js. Spin the click wheel to browse your music and play a song.</p>
    <p class="lcd-about-release">Released <time datetime="2026-12-06">December 6, 2026</time><br>
      Built <time datetime="2026-12-08T16:46:43.167Z"></time></p>
  `;const fe=me.querySelector(".lcd-about-release time:last-child");fe.textContent=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit",timeZoneName:"short"}).format(new Date(fe.dateTime));const we=me.querySelector("img");we.onload=()=>{O().menu===re&&m.requestPaint()},we.src=Tx,o.append(ue.panel,E.panel,me,te.panel,le.panel,D.panel,oe.panel,k.panel);let Ye;function pt(){document.hidden||m.paintingSnapshot||(le.render(),m.requestPaint())}let lt,Ht;function ze($,ye=!1){if(y||S)return;const Oe=O();Oe.menu===P&&($==="back"&&P.prepare(),Oe.index=Math.min(Oe.index,Math.max(0,P.songs.length-1))),Oe.menu.children&&(Oe.index=Math.min(Oe.index,Math.max(0,Oe.menu.children.length-1)));const{menu:De,index:ot}=Oe,{name:ht}=De,Ot=I.remaining();if(h.hidden=D.active||!Ot||De!==Te&&De!==ae,h.hidden||(h.textContent=String(Ot),h.setAttribute("aria-label","Sleep timer: "+Ot+" minutes remaining")),clearTimeout(Ht),De.video&&!D.active){ge.textContent=De.name;return}const Qt=Ie();if(Qt){ge.textContent=De.name+". "+Qt.hint;return}const vt=D.active?"":E.render(De,ot);if(D.active&&(E.panel.hidden=!0),D.panel.hidden=!D.active,k.panel.hidden=D.active||De!==N,oe.panel.hidden=D.active||De!==oe.menu,o.classList.toggle("lock-open",D.active),D.active){f.hidden=ue.panel.hidden=me.hidden=te.panel.hidden=le.panel.hidden=!0,l.textContent=D.render(),ge.textContent=D.announcement,m.requestPaint($);return}if(l.textContent=ie.label(De.heading??ht),ie.titleClock&&De.children?.length){let Je=function(){l.textContent=ie.now().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!ie.hour24,timeZone:ie.zone}),m.requestPaint(),Ht=window.setTimeout(Je,6e4-ie.now().getTime()%6e4)};Ht=window.setTimeout(Je,1800)}const ln=De===Te;d.classList.toggle("lcd-clocks",ln);const Zn=ln?4:9;window.clearTimeout(lt);const Ks=ie.now();if(ln&&(lt=window.setTimeout(ze,6e4-Ks.getTime()%6e4)),u.dataset.state=ue.active?ue.paused?"paused":"playing":"idle",ue.panel.hidden=!(De===ae&&ue.active),me.hidden=De!==re,te.panel.hidden=De!==te.month,le.panel.hidden=De!==le.timer,f.hidden=!E.panel.hidden||!me.hidden||!ue.panel.hidden||!te.panel.hidden||!le.panel.hidden||!oe.panel.hidden||!k.panel.hidden,(le.panel.hidden||!le.running)&&(window.clearInterval(Ye),Ye=void 0),!le.panel.hidden){ge.textContent=le.render(),le.running&&Ye===void 0&&(Ye=window.setInterval(pt,66)),m.requestPaint($);return}if(vt){ge.textContent=vt,m.requestPaint($);return}if(!k.panel.hidden){ge.textContent=k.render(),m.requestPaint($);return}if(!oe.panel.hidden){ge.textContent=oe.render(),m.requestPaint($);return}if(!te.panel.hidden){l.textContent=te.render(),ge.textContent=te.dateLabel,m.requestPaint($);return}if(f.hidden){ue.panel.hidden||ue.render(),ge.textContent=(me.hidden?ue.panel:me).textContent,m.requestPaint($);return}if(d.replaceChildren(),De.contact){const Je=De.contact.fields;g.hidden=Je.length<=Ls,g.hidden||(_.style.height=100*Ls/Je.length+"%",_.style.top=100*ot/Je.length+"%"),pv(d,De.contact,ot),ge.textContent=[De.name,...Je.slice(ot,ot+Ls).map(gn=>gn.label+" "+gn.value)].join(", "),m.requestPaint($);return}if(De.pages){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-letter",Je.textContent=De.pages[ot];const gn=document.createElement("li");gn.className="lcd-letter-page",gn.textContent=ot+1+" / "+De.pages.length,d.append(Je,gn),ge.textContent=Je.textContent+" "+gn.textContent,m.requestPaint($);return}if(De.notice){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-legal",Je.textContent=ie.label(De.notice),d.append(Je),ge.textContent=ie.label(De.notice),m.requestPaint($);return}if(De.level){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-setting-meter",Je.innerHTML='<div class="lcd-level"><div></div></div>',Je.querySelector(".lcd-level > div").style.width=De.level()+"%",d.append(Je),ge.textContent=De.name+" "+De.level()+"%",m.requestPaint($);return}const mn=De.children?.map(Je=>Je.name)??De.songs?.map(Je=>Je.title)??[];Oe.first=_t.clamp(Oe.first,Math.max(0,ot-Zn+1),ot),g.hidden=mn.length<=Zn,g.hidden||(_.style.height=`${Zn/mn.length*100}%`,_.style.top=`${Oe.first/mn.length*100}%`);for(let Je=Oe.first;Je<Math.min(mn.length,Oe.first+Zn);Je++){const gn=De.songs?mn[Je]:ie.label(mn[Je]),C=document.createElement("li");C.textContent=gn;const Z=De.children?.[Je]?.value?.();if(Z){const Q=document.createElement("span");Q.className="lcd-setting-value",Q.textContent=ie.label(Z),C.append(Q)}if(ln&&ax(C,De.children[Je],Ks,ie.hour24,ie.label,ie.locale),C.classList.toggle("selected",Je===ot&&!(Ue?.menu===De&&Ue.index===Je)),De.children?.[Je]===re||De.children?.[Je].notice||De.children?.[Je].pages||De.children?.[Je].contact||De.children?.[Je].children||De.children?.[Je].songs){const Q=document.createElement("span");Q.className="lcd-menu-arrow",Q.setAttribute("aria-hidden","true"),C.append(Q),Z&&C.classList.add("lcd-value-with-arrow")}d.append(C)}if(!mn.length){const Je=document.createElement("li");Je.textContent=De===P?"Rate songs 4 or 5 stars to add them.":ht==="Now Playing"||ht==="Shuffle Songs"?"No song selected":"No items",d.append(Je)}ge.textContent=[ht,mn[ot]].filter(Boolean).join(", "),ye&&!ln&&mn.length?m.paintSelection(d,g):m.requestPaint($)}let js=!1;Ae(),js=!0,I.update(),ze(),z.load().then(()=>{z.update(ie.contactsSortLastFirst,ie.contactsDisplayLastFirst),ze()}).catch($=>console.warn("Unable to load contacts",$)),T.loadLibrary().then(()=>ze()).catch($=>console.warn("Unable to load video library",$)),wx().then($=>{const ye=[...$,Ax];L(ye),ue.restore(ye),k.updateLibrary(pe.songs,ue.volume),ze()}),window.addEventListener("pointerup",Rc,{once:!0}),window.addEventListener("keydown",Rc,{once:!0});let us,Li=ie.now().getTime();function Yr($,ye){Pe()||Ae();const Oe=$+" · "+ie.label("Alarm");Qe.show(Oe),ge.textContent=Oe;const De=Ve.find(ot=>ot.name===ye);De?.prepare?.(),De?.songs?.length?ue.start(De.songs,0,!1):sv()}function ai($=!1){clearTimeout(us);const ye=ie.now(),Oe=Math.floor(ye.getTime()/6e4),De=Math.floor(Li/6e4),ot=!$&&Oe>=De&&Oe-De<=5?Math.min(De+1,Oe):Oe;Li=ye.getTime();for(let ht=ot;ht<=Oe;ht++)We(new Date(ht*6e4),Yr);us=window.setTimeout(ai,6e4-ye.getTime()%6e4)}ai(),document.addEventListener("visibilitychange",()=>ai()),document.fonts.load('600 34px "Source Sans 3"').then(()=>m.requestPaint(),()=>{});function li($,ye=1){Ae();const Oe=O().menu;if(Oe.contact&&!D.active){const vt=O(),ln=_t.clamp(vt.index+$,0,Math.max(0,Oe.contact.fields.length-Ls));ln!==vt.index&&(vt.index=ln,ve(),ze());return}if(Oe.video&&!D.active){if(ve(),T.scrubbing)return T.seek($*2);T.setVolume(ie.adjustPlaybackVolume($)),ue.applySettings();return}const De=Ie();if(De){De.move($*16/74),ve();return}if(Oe===E.slideshow&&!D.active)return ve(),E.move($);const ot=E.entries.indexOf(Oe);if(ot>=0&&!D.active){const vt=_t.clamp(ot+$,0,E.entries.length-1);vt!==ot&&(O().menu=E.entries[vt],w[w.length-2].index=vt,ve(),ze(),E.transition(ot,vt,$<0));return}if(Oe===N&&!D.active){k.turn($),ve();return}if(Oe===oe.menu&&!D.active){oe.turn($),ve(),ze();return}if(Oe.adjust){Oe.adjust($),ue.applySettings(),Ae(),ve(),ze();return}if(D.active){D.turn($),ve(),ze();return}if(O().menu===le.timer){le.step($)&&(ve(),ze());return}if(O().menu===te.month){te.step($),ve(),ze();return}if(O().menu===ae&&ue.active){ue.turn($),ve();return}const ht=O(),Ot=ht.menu.pages?.length??ht.menu.children?.length??ht.menu.songs?.length;if(!Ot)return;const Qt=_t.clamp(ht.index+$*ye,0,Ot-1);Qt!==ht.index&&(ht.index=Qt,ve(),ze(void 0,!0))}return{sleep:X,wakeFromSleep:Pe,showBootScreen:A,get asleep(){return y},step:li,centerHoldAction(){const $=O(),{menu:ye,index:Oe}=$,De=ye.songs?.[Oe]??oe.song(ye.children?.[Oe]);if(!(D.active||!De))return()=>{if(D.active||O()!==$||$.index!==Oe)return;const ot=Be.songs;if(ye===Be)ot.splice(Oe,1),$.index=Math.max(0,Math.min(Oe,ot.length-1));else{ot.push(De);const ht=Ue={menu:ye,index:Oe};window.setTimeout(()=>{Ue===ht&&(Ue=void 0,ze())},240)}Se(),Ae(),ve(),ze(),ge.textContent=De.title+(ye===Be?" removed from":" added to")+" On-The-Go"}},turnGameWheel($,ye){const Oe=Ie();return Oe?(Ae(),Oe.move($),ye&&ve(),!0):!1},get canScan(){return!D.active&&O().menu===ae&&ue.active},startScan($){if(this.canScan)return Ae(),ue.startScan($)},togglePlayback(){if(Ae(),w.some(Ot=>Ot.menu===B.menu)&&!D.active)return B.toggle(O().menu);if(O().menu.video&&!D.active)return T.toggle();const $=Ie();if($){$.pause();return}if(O().menu===N&&!D.active){k.toggle();return}if(D.active)return;const{menu:ye,index:Oe}=O(),De=ye.children?.[Oe];if(De?.book)return ne(De);if(ye===E.slideshow)return E.toggle();if(De===E.library)return b(0);if(ye===E.library)return b(Oe);const ot=E.entries.indexOf(ye);if(ot>=0)return b(ot);if(De?.songs&&De.prepare?.(),ye===Be&&!ye.songs?.[Oe])return;const ht=De?.songs??ye.songs;if(ht){ht.length&&(ve(),ue.start(ht,De?.songs?0:Oe,!1),w.push({menu:ae,index:0,first:0}),ze("forward"));return}ue.toggle()},skip($){if(!D.active&&O().menu===E.slideshow)return E.move($);if(O().menu.video&&!D.active)return Ae(),T.seek($*10);if(!D.active&&(O().menu===E.library||E.entries.includes(O().menu))){li($);return}Ae();const ye=Ie();if(ye){ye.move($*16/74);return}if(O().menu===N&&!D.active){k.turn($);return}if(O().menu===oe.menu&&!D.active){oe.edit($>0),ve(),ze();return}if(D.active){D.move($),ze();return}if(w.some(Oe=>Oe.menu===B.menu))return li($);ue.active?ue.skip($):li($)},select(){if(Ae(),D.active){ve(),D.select(),ze(D.active?void 0:"back");return}if(O().menu===le.timer){ve(),le.press()?(w.pop(),ze("back")):ze();return}if(O().menu===ae&&ue.active){ue.nextDisplayMode();return}const $=O(),ye=$.menu.children?.[$.index];if(ye?.book&&!ye.children)return ne(ye);if($.menu===te.month){w.push({menu:te.prepareAgenda(),index:0,first:0}),ve(),ze("forward");return}if($.menu===E.slideshow)return E.toggle();const Oe=E.entries.indexOf($.menu);if(Oe>=0)return b(Oe);if($.menu.video)return T.toggleScrubber();if(ye?.video){ve(),ue.active&&!ue.paused&&ue.toggle(),w.push({menu:ye,index:0,first:0}),p.emissiveMap=T.texture,T.open(ye.video,ue.volume,ie.widescreen.value()==="On"),ze();return}const De=Ie();if(De){De.press();return}const ot=ye&&Ce.get(ye),ht=ye&&(Ge.get(ye)??ot?.());if(ye&&ht){Ge.set(ye,ht),ve(),w.push({menu:ye,index:0,first:0}),p.emissiveMap=ht.texture,ht.open(),ze();return}if($.menu===N){k.select();return}if(ye===N){W=ue.active&&!ue.paused,W&&ue.toggle(),w.push({menu:N,index:0,first:0}),k.open(pe.songs??[],ue.volume),ve(),ze("forward");return}if($.menu===oe.menu){ve();const vt=oe.press();vt&&w.push({menu:oe.results,index:0,first:0}),ze(vt?"forward":void 0);return}const Ot=oe.song(ye);if(Ot){const vt=oe.matchedSongs();ve(),ue.start(vt,vt.indexOf(Ot),!1),w.push({menu:ae,index:0,first:0}),ze("forward");return}if(ye?.prepare?.(),ye===ie.volume&&ie.volumeCode){D.requestCode(ie.volumeCode,()=>{w.push({menu:ie.volume,index:0,first:0})}),ze("forward");return}if($.menu===ie.volume){ie.volumeOptions.prepare?.(),$.menu=ie.volumeOptions,$.index=$.first=0,ve(),ze("forward");return}if(ye===ie.setVolumeCode){D.requestCode("",vt=>{ie.saveVolumeCode(vt),w.pop()}),ze("forward");return}if($.menu.level||ye?.action){const vt=$.menu.level||ye?.action?.()==="back";vt&&w.pop(),ue.applySettings(),K(),Ae(),ve(),ze(vt?"back":void 0);return}if(D.open(ye)){ve(),ze("forward");return}if(ye&&le.remove(ye)){w.pop(),O().index=O().first=0,ve(),ze("back");return}if(w.at(-2)?.menu===le.menu&&$.menu!==le.timer)return;const Qt=ye===j?pe.songs:$.menu.songs?.[$.index]?$.menu.songs:void 0;if(!(!Qt?.length&&!ye)){if(ve(),ye===te.month&&te.open(ie.now(),ie.zone),(ye===te.month||ye===te.todo)&&te.load(ie.zone,ie.hour24,ze),ye?.clockAction){const vt=ye.clockAction(),ln=w.findIndex(Zn=>Zn.menu===Te);w.splice(ln+1),O().index=vt,ze("back");return}Qt?.length&&ue.start(Qt,ye===j?0:$.index,ye===j),se(Qt?.length?ae:ye),ze("forward")}},back(){if(Ae(),D.active){D.back(),ze(D.active?void 0:"back");return}if(Ie()?.back?.()){ve();return}if(w.length>1){O().menu===E.slideshow&&E.stop(),O().menu===B.menu&&B.close(),O().menu.video&&(T.close(),p.emissiveMap=m.texture);const $=Ie();$&&($.close(),p.emissiveMap=m.texture),O().menu===N&&(k.close(),W&&ue.toggle(),W=!1),O().menu===ae&&ue.resetBar(),ve(),w.pop(),ze("back")}}}}function Rx(i){const e=[[zr,-.012],[zr,-.003],[.235,.001],[.227,.003],[.195,.003],[.185,.001],[.178,-.007],[.175,-.019],[.175,-.061]],t=new Or(e.map(([M,T])=>new he(M,T)),128);i(new $e(t,Mn(14014426,1,.15)),Dr,5.2,Si);const n=[[.175,-.061,9669502],[.175,-.115,6445906],[.176,-.24,3814704],[.176,-.48,2104860],[.176,-1.16,1184273],[.001,-1.17,789515]],s=new Or(n.map(([M,T])=>new he(M,T)),128),r=[];for(let M=0;M<s.getAttribute("position").count;M++){const T=new Ze(n[M%n.length][2]);r.push(T.r,T.g,T.b)}s.setAttribute("color",new rt(r,3)),i(new $e(s,new dn({vertexColors:!0,metalness:.12,roughness:.64})),Dr,5.2,Si);const o=new Au([new H(.181,-.57,0),new H(.174,-.49,0),new H(.154,-.4,0),new H(.161,-.36,0),new H(.178,-.34,0)]),a=[],l=[];o.getPoints(20).forEach((M,T)=>{if(a.push(M.x,M.y,-.017,M.x,M.y,.017),T>0){const E=2*T;l.push(E-2,E-1,E,E,E-1,E+1)}});const c=new Ct;c.setAttribute("position",new rt(a,3)),c.setIndex(l),c.computeVertexNormals();const u=Mn(7955270,.62,.38);u.side=yn,i(new $e(c,u),Dr,5.2,Si);function h(M,T,E,b){const y=qr(512,256,b),R=new dn({map:y,transparent:!0,depthWrite:!1,roughness:.63,metalness:.18}),I=new $e(new Zt(T,E),R);I.rotation.x=-Math.PI/2,i(I,M,5.201,Si)}h(-.75,.49,.245,M=>{M.fillStyle="#8a8984",M.textAlign="center",M.font="500 163px Arial";const T=M.measureText("HOLD");M.fillText("HOLD",256,128+(T.actualBoundingBoxAscent-T.actualBoundingBoxDescent)/2)}),h(1.81,.25,.25,M=>{M.scale(2,1),M.strokeStyle=M.fillStyle="#81817c",M.lineWidth=13,M.lineCap="round",M.beginPath(),M.moveTo(37,154),M.lineTo(37,140),M.bezierCurveTo(37,86,77,47,128,47),M.bezierCurveTo(179,47,219,86,219,140),M.lineTo(219,154),M.stroke();for(const T of[56,176])M.beginPath(),M.roundRect(T,132,24,83,6),M.fill()});function d(M,T,E,b,y,R,I){const U=Nr(M/10,T/10,T/20-b-1e-4,E/10,b,y);return U.rotation.x=-Math.PI/2,i(U,R,I-E/10-b,Si)}const f=d(12.75,3.25,.2,.004,Mn(4604992,0,.54),Ps,5.149),g=Mn(12566979,1,.48),_=Ai.travel/10,m=d(Ai.capLength,Ai.capWidth,.33,.022,g,Ps-_/2,5.225),p=d(4.4,3.15,.15,.006,Mn(13582616,0,.4),Ps-.417,5.164);p.visible=!1;let S=!1,x=0;function v(){S=!S}function A(M,T){const E=S?1:0;if(x===E)return!1;const b=T?1:M/.16;return x+=_t.clamp(E-x,-b,b),m.position.x=Ps+(_t.smoothstep(x,0,1)-.5)*_,p.visible=x>0,!0}return{holdParts:[m,f,p],toggleHold:v,updateHold:A,isLocked:()=>S}}const zo={white:{face:16053231,wheel:12566973,center:16250609,wheelEdge:11054251,centerEdge:12172215},black:{face:592137,wheel:2368547,center:1250067,wheelEdge:1513239,centerEdge:2236961}};function Px(i,e){const t=zo.white,n=new ti;function s(j,pe,L,Ee){return j.position.set(pe,L,Ee),n.add(j),j}const r=Mn(13752284,1,.115),o=Nr(6.1,10.4,.32,.695,.225,r,!0,.275,.009);G_(o,r),s(o,0,0,-.32),s(Nr(6.09,10.39,.531,.008,.009,Mn(7896189,.7,.28)),0,0,.39);const a=new Oa({color:t.center,roughness:.24,clearcoat:1,clearcoatRoughness:.17}),l=new Oa({color:t.face,metalness:0,ior:1.585,roughness:.085}),c=2.56,u=.404+.12+.074,h=new Gs,d=2.62,f=2.01,g=.09;h.moveTo(-d+g,-f),h.lineTo(d-g,-f),h.quadraticCurveTo(d,-f,d,-f+g),h.lineTo(d,f-g),h.quadraticCurveTo(d,f,d-g,f),h.lineTo(-d+g,f),h.quadraticCurveTo(-d,f,-d,f-g),h.lineTo(-d,-f+g),h.quadraticCurveTo(-d,-f,-d+g,-f);const _=h.getPoints(16).slice(0,-1).map(j=>new he(j.x,j.y+c));s(Nr(6.09,10.39,.466,.12,.074,l,!1,.009,.074,_),0,0,.404);const m=new Ia;m.moveTo(-2.52,-1.89),m.lineTo(-2.52,1.89),m.lineTo(2.52,1.89),m.lineTo(2.52,-1.89),m.closePath(),h.holes.push(m),s(new $e(new ul(h,16),Mn(3159352,.14,.26)),0,c,u);const p=Cx(s,c,u,l,i,e);function S(j,pe,L,Ee){const Me=new $e(new ol(j,j,.014,128),Ee);return Me.rotation.x=Math.PI/2,s(Me,0,pe,L)}function x(j,pe,L,Ee){const Me=new cl(j,j+pe,192,4),Be=Me.getAttribute("position"),Se=[];for(let w=0;w<Be.count;w++){const O=Math.hypot(Be.getX(w),Be.getY(w))-j,ne=1-_t.clamp(O/pe,0,1);Se.push(.028,.032,.036,.12*ne*ne)}Me.setAttribute("color",new rt(Se,4));const P=new si({vertexColors:!0,transparent:!0,depthWrite:!1});return s(new $e(Me,P),0,L,Ee)}const v=-2.12,A=x(2.09,.045,v,.599),M=Mn(t.wheelEdge,.14),T=Mn(t.wheel,0,.56);S(2.1,v,.596,M);const E=S(2.074,v,.607,T),b=qr(768,768,j=>{j.fillStyle="#000",j.fillRect(0,0,768,768),j.fillStyle="#fff",j.textAlign="center",j.font="bold 46px Arial",j.fillText("MENU",384,97);function pe(Ee,Me,Be){j.beginPath(),j.moveTo(Ee,Me-14),j.lineTo(Ee+Be*20,Me),j.lineTo(Ee,Me+14),j.fill()}const L=1.12;for(const Ee of[-1,1])j.save(),j.translate(384+306*Ee,384),j.scale(Ee*L,L),pe(-18,0,1),pe(2,0,1),j.fillRect(21,-14,5,28),j.restore();j.translate(384,694),j.scale(L,L),pe(-28,0,1),j.fillRect(1,-14,7,28),j.fillRect(14,-14,7,28)});b.colorSpace=Ln;const y=new si({color:16777215,alphaMap:b,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),R=s(new $e(new Zt(4.12,4.12),y),0,v,.618),I=new ti;I.position.set(0,v,.607),n.add(I),I.attach(E),I.attach(R);const U=new he,D=new he,N=A.geometry.getAttribute("color"),F=A.geometry.getAttribute("position"),V=new Float32Array(N.array);let q=!1,Y=0;function G(j,pe){if(!q&&performance.now()>=Y&&D.set(0,0),U.equals(D))return!1;const L=pe?1:Math.min(1,j/(q?.04:.075));U.x+=_t.clamp(D.x-U.x,-L,L),U.y+=_t.clamp(D.y-U.y,-L,L),I.rotation.set(-U.y*.004,U.x*.004,0);for(let Ee=0;Ee<N.count;Ee++){const Me=(U.x*F.getX(Ee)+U.y*F.getY(Ee))/2.1;N.setW(Ee,V[4*Ee+3]*(1+2*Math.max(0,Me)))}return N.needsUpdate=!0,!0}x(.757,.038,v,.615);const k=Mn(t.centerEdge),B=S(.763,v,.623,k),W=S(.737,v,.635,a);let oe=!1,ie=0,z=0;function K(j,pe){const L=oe||performance.now()<z?1:0;if(L===ie)return!1;const Ee=pe?1:j/(L?.045:.085);return ie+=_t.clamp(L-ie,-Ee,Ee),W.position.z=.635-.019*ie,B.position.z=.623-.009*ie,!0}const ce={face:l,wheel:T,wheelEdge:M,center:a,centerEdge:k},ae=Object.keys(ce).map(j=>({color:ce[j].color,white:new Ze(zo.white[j]),black:new Ze(zo.black[j])}));function re(j){const pe=_t.smootherstep(j,0,1);for(const{color:L,white:Ee,black:Me}of ae)L.lerpColors(Ee,Me,pe)}const{holdParts:Te,toggleHold:We,updateHold:Ve,isLocked:te}=Rx(s),le=B_();return le.position.set(0,-5.2,Si),n.add(le),{model:n,setFinishBlend:re,showBootScreen:p.showBootScreen,holdParts:Te,toggleHold:We,updateHold:Ve,updateCenterPress:K,updateWheelPress:G,pressWheel(j,pe){D.set(j,pe).normalize(),q=!0,Y=performance.now()+65},releaseWheel(j=!1){q=!1,j&&(Y=0)},setCenterPressed(j){oe=j,j&&(z=performance.now()+65)},wheel:{y:v,z:.614,radius:2.1,centerRadius:.763},get asleep(){return p.asleep},sleep(){te()||p.sleep()},centerHoldAction(){const j=!te()&&!p.asleep&&p.centerHoldAction();if(j)return()=>{!te()&&!p.asleep&&j()}},select(){!te()&&!p.wakeFromSleep()&&p.select()},togglePlayback(){!te()&&!p.wakeFromSleep()&&p.togglePlayback()},get canScan(){return!te()&&!p.asleep&&p.canScan},startScan(j){if(!te()&&!p.asleep)return p.startScan(j)},skip(j){!te()&&!p.wakeFromSleep()&&p.skip(j)},back(){!te()&&!p.wakeFromSleep()&&p.back()},step(j,pe=1){!te()&&!p.asleep&&p.step(j,pe)},turnGameWheel(j,pe){return!te()&&!p.asleep&&p.turnGameWheel(j,pe)}}}class Lx extends Su{constructor(){super(),this.name="RoomEnvironment";const e=new oi;e.deleteAttribute("uv");const t=new dn({side:qt}),n=new dn,s=new _f(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Mu(e,n,6),a=new Pt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new $e(e,Ki(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new $e(e,Ki(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new $e(e,Ki(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new $e(e,Ki(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new $e(e,Ki(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new $e(e,Ki(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ki(i){return new lf({color:0,emissive:16777215,emissiveIntensity:i})}function Dx(i,e){const t=new Ba(i),n=new Lx,s=new $e(new Zt(9,13),new si({color:2237993}));s.position.set(.8,-.9,-7),s.rotation.z=-.17,n.add(s);const r=new $e(new Zt(.8,13),new si({color:new Ze(3.4,3.4,3.4)}));r.position.set(-4.15,0,-6.7),r.rotation.z=-.17,n.add(r);const o=new $e(new Zt(3.5,16),r.material);o.position.set(5.8,1,-2.4),o.lookAt(0,0,0),n.add(o),e.environment=t.fromScene(n,.01).texture,n.dispose(),t.dispose(),e.environmentIntensity=.84,e.add(new mf(16777215,11714767,1.25));const a=new xf(16776438,2.1);a.position.set(-7,12,8),e.add(a),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-6,right:6,top:6.5,bottom:-6.5,near:7,far:24}),a.shadow.camera.updateProjectionMatrix(),a.shadow.bias=-45e-6,a.shadow.normalBias=.001,a.shadow.intensity=.48}function Nx(i,e,t){const n=new $e(new Zt(120,120),new Yt({transparent:!0,depthWrite:!1,uniforms:{theme:t},vertexShader:`
      varying vec2 ground;
      varying float depth;
      void main(){
        ground=position.xy;
        vec4 viewPosition=modelViewMatrix*vec4(position,1.);
        depth=-viewPosition.z;
        gl_Position=projectionMatrix*viewPosition;
      }`,fragmentShader:`
      uniform float theme;
      varying vec2 ground;
      varying float depth;
      void main(){
        vec2 cell=ground/1.2;
        vec2 footprint=max(fwidth(cell),vec2(.0001));
        vec2 distanceToLine=abs(fract(cell+.5)-.5)/footprint;
        vec2 lines=(1.-smoothstep(vec2(0.),vec2(1.),distanceToLine))
          *(1.-smoothstep(vec2(.22),vec2(.85),footprint));
        float fog=exp(-.0011*depth*depth)*(1.-smoothstep(35.,58.,length(ground)));
        vec3 color=mix(vec3(.36,.47,.57),vec3(.51,.65,.82),theme);
        gl_FragColor=vec4(color,max(lines.x,lines.y)*fog*.18);
      }`}));n.rotation.x=-Math.PI/2,n.position.y=e,n.renderOrder=-1,i.add(n);const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d"),o=r.createRadialGradient(128,128,0,128,128,128);o.addColorStop(0,"rgba(45,55,66,.51)"),o.addColorStop(.4,"rgba(57,68,77,.29)"),o.addColorStop(1,"rgba(65,75,88,0)"),r.fillStyle=o,r.fillRect(0,0,256,256);const a=new $e(new Zt(10,4.3),new si({map:new ls(s),transparent:!0,depthWrite:!1,toneMapped:!1}));return a.rotation.x=-Math.PI/2,a.position.set(.35,e+.01,0),i.add(a),a}function Ix(i,e,t,n){const s=!th(),r=new __({canvas:e,alpha:!0,antialias:!0});r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=Ds,r.toneMapping=Wa,r.toneMappingExposure=1.05;const o=new Su,a=new $t(32,1,.1,180);Dx(r,o);let l=!1;nv().catch(W=>console.warn("Click-wheel audio unavailable during startup",W)).finally(()=>{l=!0,S=!0});let c=!1,u;const h=Px(()=>{c=!0,u?.invalidate(),S=!0},W=>m.displayHue(W));o.add(h.model),h.model.traverse(W=>{W instanceof $e&&W.material instanceof dn&&!W.material.transparent&&(W.castShadow=!0,W.receiveShadow=!0)});const d=-5.58;u=v_(h.model),u.mirror.position.y=d,o.add(u.mirror),o.traverse(W=>{W instanceof Vr&&W.layers.enable(1)});let f=!1,g=!1,_=!1;const m=x_(()=>{g=!0,b()});o.add(m.group);const p=Nx(o,d,m.theme);a.position.set(0,0,24);let S=!0;const x=matchMedia("(prefers-reduced-motion: reduce)"),v=O_(e,a,h.model,p,m.rotation.value,x,()=>{r.shadowMap.needsUpdate=!0,u.invalidate(),S=!0});e.addEventListener("pointerdown",()=>{e.dataset.pointerFocus=""},!0);const A=()=>{delete e.dataset.pointerFocus};e.addEventListener("blur",A),e.addEventListener("keydown",A),M_(e,a,h,v.stop);const M=new Nu,T=new he;let E=!1;e.addEventListener("pointerdown",W=>{E=W.isPrimary&&W.button===0,T.set(W.clientX,W.clientY)}),e.addEventListener("pointermove",W=>{W.buttons&&T.distanceToSquared({x:W.clientX,y:W.clientY})>36&&(E=!1)}),e.addEventListener("pointercancel",()=>{E=!1}),e.addEventListener("click",W=>{if(!E||Math.hypot(W.clientX-T.x,W.clientY-T.y)>6)return;E=!1;const oe=e.getBoundingClientRect(),ie=new he(2*(W.clientX-oe.left)/oe.width-1,1-2*(W.clientY-oe.top)/oe.height);M.setFromCamera(ie,a);const z=M.intersectObjects(h.model.children.filter(K=>K.visible),!1)[0];z||(m.ripple(ie.x,ie.y,x.matches),S=!0),z&&h.holdParts.some(K=>K===z.object)&&h.toggleHold()}),e.onkeydown=W=>{W.key==="ArrowDown"||W.key==="ArrowUp"?(W.preventDefault(),h.step(W.key==="ArrowDown"?1:-1)):W.key==="ArrowLeft"||W.key==="ArrowRight"?(W.preventDefault(),h.skip(W.key==="ArrowLeft"?-1:1)):(W.key==="Escape"||W.key==="Backspace")&&(W.preventDefault(),h.back())};function b(){document.hidden||(p.visible=a.position.y>d,r.render(o,a),_&&g&&c&&l&&!f&&(f=!0,s&&(h.showBootScreen(),Xt("launched","1")),n()))}const y=Array.from(document.querySelectorAll(".swatch[data-finish]"));let R=on("finish")==="black"?1:0,I=R;h.setFinishBlend(R);for(const W of y)W.setAttribute("aria-pressed",String(W.dataset.finish===(R?"black":"white"))),W.onclick=()=>{I=W.dataset.finish==="black"?1:0,Xt("finish",I?"black":"white");for(const oe of y)oe.setAttribute("aria-pressed",String(oe===W))};const U=a.position.z,D=new ri().setFromObject(h.model),N=D.getSize(new H);new ResizeObserver(()=>{const W=i.clientWidth,oe=i.clientHeight;if(!W||!oe)return;const ie=W/oe,z=_t.clamp(Math.min(W,oe)*.045,12,40),K=i.getBoundingClientRect(),ce=document.getElementById("reset-view").getBoundingClientRect().top,ae=oe>=W,re=ae?document.querySelector(".caption").getBoundingClientRect().bottom-K.top:0,Te=ae?K.bottom-ce:0,Ve=Math.min(Math.max(1,W-2*z)/N.x,Math.max(1,oe-re-Te-2*z)/N.y)*.855,te=U-D.max.z;m.viewportHeight.value=oe,m.aspect.value=ie,a.aspect=ie,a.fov=_t.radToDeg(2*Math.atan(oe/(2*Ve*te))),a.updateProjectionMatrix();const{gestureCamera:le}=v;le.aspect=ie,le.fov=a.fov,le.updateProjectionMatrix();const j=Math.min(devicePixelRatio,2),pe=Math.min(j*1.25,Math.sqrt(3e6/(W*oe)));m.pixelRatio.value=pe,r.setDrawingBufferSize(W,oe,pe),_=!0,b()}).observe(i);const V=.35,q=1e3/30;let Y=0,G=0;r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;function k(W){const oe=Math.min((W-G)/1e3,.05);G=W;const ie=h.updateCenterPress(oe,x.matches),z=h.updateWheelPress(oe,x.matches);if((h.updateHold(oe,x.matches)||ie||z)&&(u.invalidate(),r.shadowMap.needsUpdate=!0,S=!0),R!==I){const We=x.matches?1:oe/.55;R+=_t.clamp(I-R,-We,We),h.setFinishBlend(R),u.invalidate(),S=!0}v.update(W,oe);const K=t()?1:0,ce=m.theme.value!==K,ae=S||ce||r.shadowMap.needsUpdate,re=!x.matches&&W+.1>=Y;x.matches||(m.time.value+=oe*V,m.advance(oe));const Te=x.matches?1:oe/.8;m.theme.value+=_t.clamp(K-m.theme.value,-Te,Te),(ae||re)&&b(),re&&(Y+=q,Y<=W&&(Y=W+q)),S=!1}function B(){G=performance.now(),Y=G,S=!0,r.setAnimationLoop(document.hidden?null:k)}document.addEventListener("visibilitychange",B),B()}const jc=document.getElementById("stage"),Ux=document.getElementById("scene"),Ts=document.getElementById("startup");function Kc(){Ts.classList.contains("ready")||(document.querySelector("main").inert=!1,Ts.classList.add("ready"),Ts.addEventListener("animationend",i=>{i.target===Ts&&Ts.remove()}))}const Qu=document.getElementById("theme-switch");let bi=on("theme")==="dark";function eh(){document.documentElement.dataset.theme=bi?"dark":"light",Qu.setAttribute("aria-checked",String(bi)),document.querySelector('meta[name="theme-color"]')?.setAttribute("content",bi?"#172744":"#e3e9ef")}eh();Qu.onclick=()=>{bi=!bi,eh(),Xt("theme",bi?"dark":"light")};requestAnimationFrame(()=>requestAnimationFrame(()=>{try{Ix(jc,Ux,()=>bi,Kc)}catch(i){jc.textContent="3D display unavailable · WebGL 2 required",Kc(),console.error(i)}}));
