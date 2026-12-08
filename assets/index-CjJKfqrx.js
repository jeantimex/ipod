(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function $u(){try{for(let i=0;i<localStorage.length;i++)if(localStorage.key(i)?.startsWith("ipod."))return!0}catch{}return!1}function on(i){try{return localStorage.getItem("ipod."+i)}catch{return null}}function Gt(i,e){try{localStorage.setItem("ipod."+i,e)}catch{}}const ka="182",$i={ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qu=0,hl=1,eh=2,Is=1,th=2,Cs=3,ri=0,Vt=1,An=2,qn=0,Qi=1,dl=2,fl=3,pl=4,nh=5,_i=100,ih=101,sh=102,rh=103,oh=104,ah=200,lh=201,ch=202,uh=203,Bo=204,ko=205,hh=206,dh=207,fh=208,ph=209,mh=210,gh=211,_h=212,vh=213,xh=214,zo=0,Ho=1,Go=2,ts=3,Vo=4,Wo=5,Xo=6,qo=7,za=0,Mh=1,yh=2,Un=0,Zc=1,jc=2,Kc=3,Ha=4,Jc=5,$c=6,Qc=7,eu=300,bi=301,ns=302,Yo=303,Zo=304,zr=306,jo=1e3,Xn=1001,Ko=1002,Ut=1003,Sh=1004,Ks=1005,It=1006,Yr=1007,Mi=1008,rn=1009,tu=1010,nu=1011,Bs=1012,Ga=1013,Nn=1014,wn=1015,Fn=1016,Va=1017,Wa=1018,ks=1020,iu=35902,su=35899,ru=1021,ou=1022,En=1023,jn=1026,yi=1027,Xa=1028,qa=1029,is=1030,Ya=1031,Za=1033,Er=33776,Tr=33777,Cr=33778,Rr=33779,Jo=35840,$o=35841,Qo=35842,ea=35843,ta=36196,na=37492,ia=37496,sa=37488,ra=37489,oa=37490,aa=37491,la=37808,ca=37809,ua=37810,ha=37811,da=37812,fa=37813,pa=37814,ma=37815,ga=37816,_a=37817,va=37818,xa=37819,Ma=37820,ya=37821,Sa=36492,Aa=36494,ba=36495,wa=36283,Ea=36284,Ta=36285,Ca=36286,Ah=3200,ja=0,bh=1,Dn="",Bt="srgb",wi="srgb-linear",Ir="linear",pt="srgb",Di=7680,ml=519,wh=512,Eh=513,Th=514,Ka=515,Ch=516,Rh=517,Ja=518,Ph=519,gl=35044,_l="300 es",In=2e3,Ur=2001;function au(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){const i=zs("canvas");return i.style.display="block",i}const vl={};function xl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ke(...i){const e="THREE."+i.shift();console.warn(e,...i)}function ot(...i){const e="THREE."+i.shift();console.error(e,...i)}function Hs(...i){const e=i.join(" ");e in vl||(vl[e]=!0,Ke(...i))}function Dh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ml=1234567;const Us=Math.PI/180,Gs=180/Math.PI;function Ci(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function $a(i,e){return(i%e+e)%e}function Ih(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Uh(i,e,t){return i!==e?(t-i)/(e-i):0}function Ns(i,e,t){return(1-t)*i+t*e}function Nh(i,e,t,n){return Ns(i,e,1-Math.exp(-t*n))}function Fh(i,e=1){return e-Math.abs($a(i,e*2)-e)}function Oh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zh(i,e){return i+Math.random()*(e-i)}function Hh(i){return i*(.5-Math.random())}function Gh(i){i!==void 0&&(Ml=i);let e=Ml+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vh(i){return i*Us}function Wh(i){return i*Gs}function Xh(i){return(i&i-1)===0&&i!==0}function qh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zh(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*h,l*u,a*c);break;case"YZY":i.set(l*u,a*d,l*h,a*c);break;case"ZXZ":i.set(l*h,l*u,a*d,a*c);break;case"XZX":i.set(a*d,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*d,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*d,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _t={DEG2RAD:Us,RAD2DEG:Gs,generateUUID:Ci,clamp:Qe,euclideanModulo:$a,mapLinear:Ih,inverseLerp:Uh,lerp:Ns,damp:Nh,pingpong:Fh,smoothstep:Oh,smootherstep:Bh,randInt:kh,randFloat:zh,randFloatSpread:Hh,seededRandom:Gh,degToRad:Vh,radToDeg:Wh,isPowerOfTwo:Xh,ceilPowerOfTwo:qh,floorPowerOfTwo:Yh,setQuaternionFromProperEuler:Zh,normalize:zt,denormalize:Ki};class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(a>=1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==u||c!==f||d!==g){let m=l*u+c*f+d*g+h*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){const M=Math.acos(m),x=Math.sin(M);p=Math.sin(p*M)/x,a=Math.sin(a*M)/x,l=l*p+u*a,c=c*p+f*a,d=d*p+g*a,h=h*p+_*a}else{l=l*p+u*a,c=c*p+f*a,d=d*p+g*a,h=h*p+_*a;const M=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=M,c*=M,d*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+d*h+l*f-c*u,e[t+1]=l*g+d*u+c*h-a*f,e[t+2]=c*g+d*f+a*u-l*h,e[t+3]=d*g-a*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),h=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=s+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zr.copy(this).projectOnVector(e),this.sub(Zr)}reflect(e){return this.sub(Zr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zr=new H,yl=new Kn;class et{constructor(e,t,n,s,r,o,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],x=s[4],v=s[7],y=s[2],S=s[5],E=s[8];return r[0]=o*_+a*M+l*y,r[3]=o*m+a*x+l*S,r[6]=o*p+a*v+l*E,r[1]=c*_+d*M+h*y,r[4]=c*m+d*x+h*S,r[7]=c*p+d*v+h*E,r[2]=u*_+f*M+g*y,r[5]=u*m+f*x+g*S,r[8]=u*p+f*v+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,u=a*l-d*r,f=c*r-o*l,g=t*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-d*n)*_,e[2]=(a*n-s*o)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jr.makeScale(e,t)),this}rotate(e){return this.premultiply(jr.makeRotation(-e)),this}translate(e,t){return this.premultiply(jr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jr=new et,Sl=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jh(){const i={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wi]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:Sl,fromXYZ:Al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Sl,fromXYZ:Al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}const at=jh();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class Kh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=zs("canvas")),Ii.width=e.width,Ii.height=e.height;const s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jh=0;class Qa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kr(s[o].image)):r.push(Kr(s[o]))}else r=Kr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let $h=0;const Jr=new H;class Nt extends Ti{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=Xn,s=Xn,r=It,o=Mi,a=En,l=rn,c=Nt.DEFAULT_ANISOTROPY,d=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ci(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jr).x}get height(){return this.source.getSize(Jr).y}get depth(){return this.source.getSize(Jr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=eu;Nt.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(f+1)/2,y=(p+1)/2,S=(d+u)/4,E=(h+_)/4,C=(g+m)/4;return x>v&&x>y?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=E/n):v>y?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=C/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=E/r,s=C/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-_)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qh extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Nt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends Qh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lu extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ed extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),$s.subVectors(this.max,ds),Ui.subVectors(e.a,ds),Ni.subVectors(e.b,ds),Fi.subVectors(e.c,ds),Jn.subVectors(Ni,Ui),$n.subVectors(Fi,Ni),hi.subVectors(Ui,Fi);let t=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-hi.z,hi.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,hi.z,0,-hi.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-hi.y,hi.x,0];return!$r(t,Ui,Ni,Fi,$s)||(t=[1,0,0,0,1,0,0,0,1],!$r(t,Ui,Ni,Fi,$s))?!1:(Qs.crossVectors(Jn,$n),t=[Qs.x,Qs.y,Qs.z],$r(t,Ui,Ni,Fi,$s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new H,new H,new H,new H,new H,new H,new H,new H],vn=new H,Js=new ai,Ui=new H,Ni=new H,Fi=new H,Jn=new H,$n=new H,hi=new H,ds=new H,$s=new H,Qs=new H,di=new H;function $r(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);const a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),d=n.dot(di);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const td=new ai,fs=new H,Qr=new H;class os{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Qr)),this.expandByPoint(fs.copy(e.center).sub(Qr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Hn=new H,eo=new H,er=new H,Qn=new H,to=new H,tr=new H,no=new H;class Zs{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eo.copy(e).add(t).multiplyScalar(.5),er.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(eo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(er),a=Qn.dot(this.direction),l=-Qn.dot(er),c=Qn.lengthSq(),d=Math.abs(1-o*o);let h,u,f,g;if(d>0)if(h=o*l-a,u=o*a-l,g=r*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,f=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(eo).addScaledVector(er,u),f}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){to.subVectors(t,e),tr.subVectors(n,e),no.crossVectors(to,tr);let o=this.direction.dot(no),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,e);const l=a*this.direction.dot(tr.crossVectors(Qn,tr));if(l<0)return null;const c=a*this.direction.dot(to.cross(Qn));if(c<0||l+c>o)return null;const d=-a*Qn.dot(no);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,n,s,r,o,a,l,c,d,h,u,f,g,_,m){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,h,u,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,d,h,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),o=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=o*d,f=o*h,g=a*d,_=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,g=c*d,_=c*h;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,g=c*d,_=c*h;t[0]=u-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*d,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,f=o*h,g=a*d,_=a*h;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*d,t[4]=_-u*h,t[8]=g*h+f,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*h+g,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+_,t[5]=o*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ei.crossVectors(n,nn),ei.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ei.crossVectors(n,nn)),ei.normalize(),nr.crossVectors(nn,ei),s[0]=ei.x,s[4]=nr.x,s[8]=nn.x,s[1]=ei.y,s[5]=nr.y,s[9]=nn.y,s[2]=ei.z,s[6]=nr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],x=n[7],v=n[11],y=n[15],S=s[0],E=s[4],C=s[8],b=s[12],A=s[1],T=s[5],D=s[9],N=s[13],B=s[2],I=s[6],F=s[10],z=s[14],q=s[3],Y=s[7],V=s[11],O=s[15];return r[0]=o*S+a*A+l*B+c*q,r[4]=o*E+a*T+l*I+c*Y,r[8]=o*C+a*D+l*F+c*V,r[12]=o*b+a*N+l*z+c*O,r[1]=d*S+h*A+u*B+f*q,r[5]=d*E+h*T+u*I+f*Y,r[9]=d*C+h*D+u*F+f*V,r[13]=d*b+h*N+u*z+f*O,r[2]=g*S+_*A+m*B+p*q,r[6]=g*E+_*T+m*I+p*Y,r[10]=g*C+_*D+m*F+p*V,r[14]=g*b+_*N+m*z+p*O,r[3]=M*S+x*A+v*B+y*q,r[7]=M*E+x*T+v*I+y*Y,r[11]=M*C+x*D+v*F+y*V,r[15]=M*b+x*N+v*z+y*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=l*f-c*u,x=a*f-c*h,v=a*u-l*h,y=o*f-c*d,S=o*u-l*d,E=o*h-a*d;return t*(_*M-m*x+p*v)-n*(g*M-m*y+p*S)+s*(g*x-_*y+p*E)-r*(g*v-_*S+m*E)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=h*m*c-_*u*c+_*l*f-a*m*f-h*l*p+a*u*p,x=g*u*c-d*m*c-g*l*f+o*m*f+d*l*p-o*u*p,v=d*_*c-g*h*c+g*a*f-o*_*f-d*a*p+o*h*p,y=g*h*l-d*_*l-g*a*u+o*_*u+d*a*m-o*h*m,S=t*M+n*x+s*v+r*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=M*E,e[1]=(_*u*r-h*m*r-_*s*f+n*m*f+h*s*p-n*u*p)*E,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*E,e[3]=(h*l*r-a*u*r-h*s*c+n*u*c+a*s*f-n*l*f)*E,e[4]=x*E,e[5]=(d*m*r-g*u*r+g*s*f-t*m*f-d*s*p+t*u*p)*E,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*E,e[7]=(o*u*r-d*l*r+d*s*c-t*u*c-o*s*f+t*l*f)*E,e[8]=v*E,e[9]=(g*h*r-d*_*r-g*n*f+t*_*f+d*n*p-t*h*p)*E,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*E,e[11]=(d*a*r-o*h*r-d*n*c+t*h*c+o*n*f-t*a*f)*E,e[12]=y*E,e[13]=(d*_*s-g*h*s+g*n*u-t*_*u-d*n*m+t*h*m)*E,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*E,e[15]=(o*h*s-d*a*s+d*n*l-t*h*l-o*n*u+t*a*u)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,u=r*c,f=r*d,g=r*h,_=o*d,m=o*h,p=a*h,M=l*c,x=l*d,v=l*h,y=n.x,S=n.y,E=n.z;return s[0]=(1-(_+p))*y,s[1]=(f+v)*y,s[2]=(g-x)*y,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(u+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-M)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let r=Oi.set(s[0],s[1],s[2]).length();const o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),xn.copy(this);const c=1/r,d=1/o,h=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=d,xn.elements[5]*=d,xn.elements[6]*=d,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=In,l=!1){const c=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===In)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ur)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In,l=!1){const c=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===In)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ur)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Oi=new H,xn=new st,nd=new H(0,0,0),id=new H(1,1,1),ei=new H,nr=new H,nn=new H,bl=new st,wl=new Kn;class an{constructor(e=0,t=0,n=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wl.setFromEuler(this),this.setFromQuaternion(wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sd=0;const El=new H,Bi=new Kn,Gn=new st,ir=new H,ps=new H,rd=new H,od=new Kn,Tl=new H(1,0,0),Cl=new H(0,1,0),Rl=new H(0,0,1),Pl={type:"added"},ad={type:"removed"},ki={type:"childadded",child:null},io={type:"childremoved",child:null};class Rt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new H,t=new an,n=new Kn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new et}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Tl,e)}rotateY(e){return this.rotateOnAxis(Cl,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return El.copy(e).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tl,e)}translateY(e){return this.translateOnAxis(Cl,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ir.copy(e):ir.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ps,ir,this.up):Gn.lookAt(ir,ps,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pl),ki.child=e,this.dispatchEvent(ki),ki.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ad),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pl),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new H(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new H,Vn=new H,so=new H,Wn=new H,zi=new H,Hi=new H,Ll=new H,ro=new H,oo=new H,ao=new H,lo=new Mt,co=new Mt,uo=new Mt;class bn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Vn.subVectors(n,t),so.subVectors(e,t);const o=Mn.dot(Mn),a=Mn.dot(Vn),l=Mn.dot(so),c=Vn.dot(Vn),d=Vn.dot(so),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,g=(o*d-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return lo.setScalar(0),co.setScalar(0),uo.setScalar(0),lo.fromBufferAttribute(e,t),co.fromBufferAttribute(e,n),uo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lo,r.x),o.addScaledVector(co,r.y),o.addScaledVector(uo,r.z),o}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Vn.subVectors(e,t),Mn.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Mn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;zi.subVectors(s,n),Hi.subVectors(r,n),ro.subVectors(e,n);const l=zi.dot(ro),c=Hi.dot(ro);if(l<=0&&c<=0)return t.copy(n);oo.subVectors(e,s);const d=zi.dot(oo),h=Hi.dot(oo);if(d>=0&&h<=d)return t.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(zi,o);ao.subVectors(e,r);const f=zi.dot(ao),g=Hi.dot(ao);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Hi,a);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Ll.subVectors(r,s),a=(h-d)/(h-d+(f-g)),t.copy(s).addScaledVector(Ll,a);const p=1/(m+_+u);return o=_*p,a=u*p,t.copy(n).addScaledVector(zi,o).addScaledVector(Hi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},sr={h:0,s:0,l:0};function ho(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=$a(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ho(o,r,e+1/3),this.g=ho(o,r,e),this.b=ho(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return at.workingToColorSpace(Ot.copy(this),e),Math.round(Qe(Ot.r*255,0,255))*65536+Math.round(Qe(Ot.g*255,0,255))*256+Math.round(Qe(Ot.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Ot.copy(this),t);const n=Ot.r,s=Ot.g,r=Ot.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Bt){at.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,s=Ot.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(sr);const n=Ns(ti.h,sr.h,t),s=Ns(ti.s,sr.s,t),r=Ns(ti.l,sr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Ze;Ze.NAMES=cu;let ld=0;class Ri extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Qi,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=ko,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==ko&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class oi extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new H,rr=new ue;let cd=0;class pn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gl,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gl&&(e.usage=this.usage),e}}class uu extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hu extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ud=0;const un=new st,fo=new Rt,Gi=new H,sn=new ai,ms=new ai,Dt=new H;class Tt extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(au(e)?hu:uu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(sn.min,ms.min),sn.expandByPoint(Dt),Dt.addVectors(sn.max,ms.max),sn.expandByPoint(Dt)):(sn.expandByPoint(ms.min),sn.expandByPoint(ms.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Dt.fromBufferAttribute(a,c),l&&(Gi.fromBufferAttribute(e,c),Dt.add(Gi)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new H,l[C]=new H;const c=new H,d=new H,h=new H,u=new ue,f=new ue,g=new ue,_=new H,m=new H;function p(C,b,A){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,b),h.fromBufferAttribute(n,A),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,A),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(T),a[C].add(_),a[b].add(_),a[A].add(_),l[C].add(m),l[b].add(m),l[A].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,b=M.length;C<b;++C){const A=M[C],T=A.start,D=A.count;for(let N=T,B=T+D;N<B;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new H,v=new H,y=new H,S=new H;function E(C){y.fromBufferAttribute(s,C),S.copy(y);const b=a[C];x.copy(b),x.sub(y.multiplyScalar(y.dot(b))).normalize(),v.crossVectors(S,b);const T=v.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,T)}for(let C=0,b=M.length;C<b;++C){const A=M[C],T=A.start,D=A.count;for(let N=T,B=T+D;N<B;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,d=new H,h=new H;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new pn(u,d,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dl=new st,fi=new Zs,or=new os,Il=new H,ar=new H,lr=new H,cr=new H,po=new H,ur=new H,Ul=new H,hr=new H;class $e extends Rt{constructor(e=new Tt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(po.fromBufferAttribute(h,e),o?ur.addScaledVector(po,d):ur.addScaledVector(po.sub(t),d))}t.add(ur)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(or.containsPoint(fi.origin)===!1&&(fi.intersectSphere(or,Il)===null||fi.origin.distanceToSquared(Il)>(e.far-e.near)**2))&&(Dl.copy(r).invert(),fi.copy(e.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,y=x;v<y;v+=3){const S=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);s=dr(this,p,e,n,c,d,h,S,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=dr(this,o,e,n,c,d,h,M,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,y=x;v<y;v+=3){const S=v,E=v+1,C=v+2;s=dr(this,p,e,n,c,d,h,S,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,x=m+1,v=m+2;s=dr(this,o,e,n,c,d,h,M,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function hd(i,e,t,n,s,r,o,a){let l;if(e.side===Vt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ri,a),l===null)return null;hr.copy(a),hr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(hr);return c<t.near||c>t.far?null:{distance:c,point:hr.clone(),object:i}}function dr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ar),i.getVertexPosition(l,lr),i.getVertexPosition(c,cr);const d=hd(i,e,t,n,ar,lr,cr,Ul);if(d){const h=new H;bn.getBarycoord(Ul,ar,lr,cr,h),s&&(d.uv=bn.getInterpolatedAttribute(s,a,l,c,h,new ue)),r&&(d.uv1=bn.getInterpolatedAttribute(r,a,l,c,h,new ue)),o&&(d.normal=bn.getInterpolatedAttribute(o,a,l,c,h,new H),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new H,materialIndex:0};bn.getNormal(ar,lr,cr,u.normal),d.face=u,d.barycoord=h}return d}class li extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(h,2));function g(_,m,p,M,x,v,y,S,E,C,b){const A=v/E,T=y/C,D=v/2,N=y/2,B=S/2,I=E+1,F=C+1;let z=0,q=0;const Y=new H;for(let V=0;V<F;V++){const O=V*T-N;for(let U=0;U<I;U++){const W=U*A-D;Y[_]=W*M,Y[m]=O*x,Y[p]=B,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=S>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(U/E),h.push(1-V/C),z+=1}}for(let V=0;V<C;V++)for(let O=0;O<E;O++){const U=u+O+I*V,W=u+O+I*(V+1),K=u+(O+1)+I*(V+1),te=u+(O+1)+I*V;l.push(U,W,te),l.push(W,K,te),q+=6}a.addGroup(f,q,b),f+=q,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=ss(i[t]);for(const s in n)e[s]=n[s]}return e}function dd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function du(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const fu={clone:ss,merge:Ht};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class pu extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new H,Nl=new ue,Fl=new ue;class Kt extends pu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Nl,Fl),t.subVectors(Fl,Nl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vi=-90,Wi=1;class md extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kt(Vi,Wi,e,t);s.layers=this.layers,this.add(s);const r=new Kt(Vi,Wi,e,t);r.layers=this.layers,this.add(r);const o=new Kt(Vi,Wi,e,t);o.layers=this.layers,this.add(o);const a=new Kt(Vi,Wi,e,t);a.layers=this.layers,this.add(a);const l=new Kt(Vi,Wi,e,t);l.layers=this.layers,this.add(l);const c=new Kt(Vi,Wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class mu extends Nt{constructor(e=[],t=bi,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gu extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:qn});r.uniforms.tEquirect.value=t;const o=new $e(s,r),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=It),new md(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class ii extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gd={type:"move"};class mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class _u extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class tl extends Nt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ut,d=Ut,h,u){super(null,o,a,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ol extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xi=new st,Bl=new st,fr=[],kl=new ai,_d=new st,gs=new $e,_s=new os;class vu extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_d)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),kl.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(kl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),_s.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),e.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),Bl.multiplyMatrices(n,Xi),gs.matrixWorld=Bl,gs.raycast(e,fr);for(let o=0,a=fr.length;o<a;o++){const l=fr[o];l.instanceId=r,l.object=this,t.push(l)}fr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tl(new Float32Array(s*this.count),s,this.count,Xa,wn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const go=new H,vd=new H,xd=new et;class Pn{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=go.subVectors(n,t).cross(vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(go),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xd.getNormalMatrix(e),s=this.coplanarPoint(go).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new os,Md=new ue(.5,.5),pr=new H;class nl{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],x=r[13],v=r[14],y=r[15];if(s[0].setComponents(c-o,f-d,p-g,y-M).normalize(),s[1].setComponents(c+o,f+d,p+g,y+M).normalize(),s[2].setComponents(c+a,f+h,p+_,y+x).normalize(),s[3].setComponents(c-a,f-h,p-_,y-x).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,f-u,p-m,y-v).normalize();else if(s[4].setComponents(c-l,f-u,p-m,y-v).normalize(),t===In)s[5].setComponents(c+l,f+u,p+m,y+v).normalize();else if(t===Ur)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);const t=Md.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(pr.x=s.normal.x>0?e.max.x:e.min.x,pr.y=s.normal.y>0?e.max.y:e.min.y,pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yd extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zl=new st,Ra=new Zs,mr=new os,gr=new H;class Sd extends Rt{constructor(e=new Tt,t=new yd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(s),mr.radius+=r,e.ray.intersectsSphere(mr)===!1)return;zl.copy(s).invert(),Ra.copy(e.ray).applyMatrix4(zl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);gr.fromBufferAttribute(h,m),Hl(gr,m,l,s,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,_=f;g<_;g++)gr.fromBufferAttribute(h,g),Hl(gr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Hl(i,e,t,n,s,r,o){const a=Ra.distanceSqToPoint(i);if(a<t){const l=new H;Ra.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class as extends Nt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vs extends Nt{constructor(e,t,n=Nn,s,r,o,a=Ut,l=Ut,c,d=jn,h=1){if(d!==jn&&d!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ad extends Vs{constructor(e,t=Nn,n=bi,s,r,o=Ut,a=Ut,l,c=jn){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xu extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class il extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2));function M(){const v=new H,y=new H;let S=0;const E=(t-e)/n;for(let C=0;C<=r;C++){const b=[],A=C/r,T=A*(t-e)+e;for(let D=0;D<=s;D++){const N=D/s,B=N*l+a,I=Math.sin(B),F=Math.cos(B);y.x=T*I,y.y=-A*n+m,y.z=T*F,h.push(y.x,y.y,y.z),v.set(I,E,F).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-A),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const A=_[b][C],T=_[b+1][C],D=_[b+1][C+1],N=_[b][C+1];(e>0||b!==0)&&(d.push(A,T,N),S+=3),(t>0||b!==r-1)&&(d.push(T,D,N),S+=3)}c.addGroup(p,S,0),p+=S}function x(v){const y=g,S=new ue,E=new H;let C=0;const b=v===!0?e:t,A=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),g++;const T=g;for(let D=0;D<=s;D++){const B=D/s*l+a,I=Math.cos(B),F=Math.sin(B);E.x=b*F,E.y=m*A,E.z=b*I,h.push(E.x,E.y,E.z),u.push(0,A,0),S.x=I*.5+.5,S.y=F*.5*A+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){const N=y+D,B=T+D;v===!0?d.push(B,B+1,N):d.push(B+1,B,N),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],u=n[s+1]-d,f=(o-d)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,s=[],r=[],o=[],a=new H,l=new st;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class sl extends On{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bd extends sl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function rl(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let u=(o-r)/c-(a-r)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+h)+(l-a)/h;u*=d,f*=d,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const _r=new H,_o=new rl,vo=new rl,xo=new rl;class Mu extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(_r.subVectors(s[0],s[1]).add(s[0]),c=_r);const h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(_r.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=_r),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),_o.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,_,m),vo.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,_,m),xo.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(_o.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),vo.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),xo.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(_o.calc(l),vo.calc(l),xo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gl(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function wd(i,e){const t=1-i;return t*t*e}function Ed(i,e){return 2*(1-i)*i*e}function Td(i,e){return i*i*e}function Fs(i,e,t,n){return wd(i,e)+Ed(i,t)+Td(i,n)}function Cd(i,e){const t=1-i;return t*t*t*e}function Rd(i,e){const t=1-i;return 3*t*t*i*e}function Pd(i,e){return 3*(1-i)*i*i*e}function Ld(i,e){return i*i*i*e}function Os(i,e,t,n,s){return Cd(i,e)+Rd(i,t)+Pd(i,n)+Ld(i,s)}class yu extends On{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,s.x,r.x,o.x,a.x),Os(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dd extends On{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,s.x,r.x,o.x,a.x),Os(e,s.y,r.y,o.y,a.y),Os(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Su extends On{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Id extends On{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Au extends On{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fs(e,s.x,r.x,o.x),Fs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ud extends On{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fs(e,s.x,r.x,o.x),Fs(e,s.y,r.y,o.y),Fs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bu extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Gl(a,l.x,c.x,d.x,h.x),Gl(a,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:bd,CatmullRomCurve3:Mu,CubicBezierCurve:yu,CubicBezierCurve3:Dd,EllipseCurve:sl,LineCurve:Su,LineCurve3:Id,QuadraticBezierCurve:Au,QuadraticBezierCurve3:Ud,SplineCurve:bu});class Nd extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Pa[s.type]().fromJSON(s))}return this}}class La extends Nd{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Su(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Au(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new yu(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new sl(e,t,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ws extends La{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new La().fromJSON(s))}return this}}function Fd(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=wu(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let d=a,h=l;for(let u=t;u<s;u+=t){const f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>d&&(d=f),g>h&&(h=g)}c=Math.max(d-a,h-l),c=c!==0?32767/c:0}return Xs(r,o,t,a,l,c,0),o}function wu(i,e,t,n,s){let r;if(s===$d(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vl(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vl(o/n|0,i[o],i[o+1],r);return r&&rs(r,r.next)&&(Ys(r),r=r.next),r}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rs(t,t.next)||St(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&qd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Bd(i,n,s,r):Od(i)){e.push(l.i,i.i,c.i),Ys(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=kd(Ei(i),e),Xs(i,e,t,n,s,r,2)):o===2&&zd(i,e,t,n,s,r):Xs(Ei(i),e,t,n,s,r,1);break}}}function Od(i){const e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(s,r,o),h=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c);let g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=f&&Rs(s,a,r,l,o,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bd(i,e,t,n){const s=i.prev,r=i,o=i.next;if(St(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,d=s.y,h=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(d,h,u),_=Math.max(a,l,c),m=Math.max(d,h,u),p=Da(f,g,e,t,n),M=Da(_,m,e,t,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Rs(a,d,l,h,c,u,x.x,x.y)&&St(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Rs(a,d,l,h,c,u,v.x,v.y)&&St(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Rs(a,d,l,h,c,u,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Rs(a,d,l,h,c,u,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function kd(i,e){let t=i;do{const n=t.prev,s=t.next.next;!rs(n,s)&&Tu(n,t,t.next,s)&&qs(n,s)&&qs(s,n)&&(e.push(n.i,t.i,s.i),Ys(t),Ys(t.next),t=i=s),t=t.next}while(t!==i);return Ei(t)}function zd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jd(o,a)){let l=Cu(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Xs(o,e,t,n,s,r,0),Xs(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hd(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=wu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zd(c))}s.sort(Gd);for(let r=0;r<s.length;r++)t=Vd(s[r],t);return t}function Gd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Vd(i,e){const t=Wd(i,e);if(!t)return e;const n=Cu(t,i);return Ei(n,n.next),Ei(t,t.next)}function Wd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(rs(i,t))return t;do{if(rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Eu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);qs(t,i)&&(h<d||h===d&&(t.x>o.x||t.x===o.x&&Xd(o,t)))&&(o=t,d=h)}t=t.next}while(t!==a);return o}function Xd(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function qd(i,e,t,n){let s=i;do s.z===0&&(s.z=Da(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Da(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Eu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Rs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Eu(i,e,t,n,s,r,o,a)}function jd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kd(i,e)&&(qs(i,e)&&qs(e,i)&&Jd(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||rs(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rs(i,e){return i.x===e.x&&i.y===e.y}function Tu(i,e,t,n){const s=xr(St(i,e,t)),r=xr(St(i,e,n)),o=xr(St(t,n,i)),a=xr(St(t,n,e));return!!(s!==r&&o!==a||s===0&&vr(i,t,e)||r===0&&vr(i,n,e)||o===0&&vr(t,i,n)||a===0&&vr(t,e,n))}function vr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xr(i){return i>0?1:i<0?-1:0}function Kd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qs(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Jd(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cu(i,e){const t=Ia(i.i,i.x,i.y),n=Ia(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vl(i,e,t,n){const s=Ia(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ia(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $d(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Qd{static triangulate(e,t,n=2){return Fd(e,t,n)}}class fn{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return fn.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Wl(e),Xl(n,e);let o=e.length;t.forEach(Wl);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Xl(n,t[l]);const a=Qd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Wl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Nr extends Tt{constructor(e=new Ws([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:ef;let x,v=!1,y,S,E,C;if(p){x=p.getSpacedPoints(d),v=!0,u=!1;const oe=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(d,oe),S=new H,E=new H,C=new H}u||(m=0,f=0,g=0,_=0);const b=a.extractPoints(c);let A=b.shape;const T=b.holes;if(!fn.isClockWise(A)){A=A.reverse();for(let oe=0,he=T.length;oe<he;oe++){const j=T[oe];fn.isClockWise(j)&&(T[oe]=j.reverse())}}function N(oe){const j=10000000000000001e-36;let de=oe[0];for(let L=1;L<=oe.length;L++){const ye=L%oe.length,ae=oe[ye],fe=ae.x-de.x,ve=ae.y-de.y,P=fe*fe+ve*ve,w=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(de.x),Math.abs(de.y)),X=j*w*w;if(P<=X){oe.splice(ye,1),L--;continue}de=ae}}N(A),T.forEach(N);const B=T.length,I=A;for(let oe=0;oe<B;oe++){const he=T[oe];A=A.concat(he)}function F(oe,he,j){return he||ot("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(he,j)}const z=A.length;function q(oe,he,j){let de,L,ye;const ae=oe.x-he.x,fe=oe.y-he.y,ve=j.x-oe.x,P=j.y-oe.y,w=ae*ae+fe*fe,X=ae*P-fe*ve;if(Math.abs(X)>Number.EPSILON){const Q=Math.sqrt(w),J=Math.sqrt(ve*ve+P*P),se=he.x-fe/Q,Oe=he.y+ae/Q,Se=j.x-P/J,Ue=j.y+ve/J,Ae=((Se-se)*P-(Ue-Oe)*ve)/(ae*P-fe*ve);de=se+ae*Ae-oe.x,L=Oe+fe*Ae-oe.y;const pe=de*de+L*L;if(pe<=2)return new ue(de,L);ye=Math.sqrt(pe/2)}else{let Q=!1;ae>Number.EPSILON?ve>Number.EPSILON&&(Q=!0):ae<-Number.EPSILON?ve<-Number.EPSILON&&(Q=!0):Math.sign(fe)===Math.sign(P)&&(Q=!0),Q?(de=-fe,L=ae,ye=Math.sqrt(w)):(de=ae,L=fe,ye=Math.sqrt(w/2))}return new ue(de/ye,L/ye)}const Y=[];for(let oe=0,he=I.length,j=he-1,de=oe+1;oe<he;oe++,j++,de++)j===he&&(j=0),de===he&&(de=0),Y[oe]=q(I[oe],I[j],I[de]);const V=[];let O,U=Y.concat();for(let oe=0,he=B;oe<he;oe++){const j=T[oe];O=[];for(let de=0,L=j.length,ye=L-1,ae=de+1;de<L;de++,ye++,ae++)ye===L&&(ye=0),ae===L&&(ae=0),O[de]=q(j[de],j[ye],j[ae]);V.push(O),U=U.concat(O)}let W;if(m===0)W=fn.triangulateShape(I,T);else{const oe=[],he=[];for(let j=0;j<m;j++){const de=j/m,L=f*Math.cos(de*Math.PI/2),ye=g*Math.sin(de*Math.PI/2)+_;for(let ae=0,fe=I.length;ae<fe;ae++){const ve=F(I[ae],Y[ae],ye);Ce(ve.x,ve.y,-L),de===0&&oe.push(ve)}for(let ae=0,fe=B;ae<fe;ae++){const ve=T[ae];O=V[ae];const P=[];for(let w=0,X=ve.length;w<X;w++){const Q=F(ve[w],O[w],ye);Ce(Q.x,Q.y,-L),de===0&&P.push(Q)}de===0&&he.push(P)}}W=fn.triangulateShape(oe,he)}const K=W.length,te=g+_;for(let oe=0;oe<z;oe++){const he=u?F(A[oe],U[oe],te):A[oe];v?(E.copy(y.normals[0]).multiplyScalar(he.x),S.copy(y.binormals[0]).multiplyScalar(he.y),C.copy(x[0]).add(E).add(S),Ce(C.x,C.y,C.z)):Ce(he.x,he.y,0)}for(let oe=1;oe<=d;oe++)for(let he=0;he<z;he++){const j=u?F(A[he],U[he],te):A[he];v?(E.copy(y.normals[oe]).multiplyScalar(j.x),S.copy(y.binormals[oe]).multiplyScalar(j.y),C.copy(x[oe]).add(E).add(S),Ce(C.x,C.y,C.z)):Ce(j.x,j.y,h/d*oe)}for(let oe=m-1;oe>=0;oe--){const he=oe/m,j=f*Math.cos(he*Math.PI/2),de=g*Math.sin(he*Math.PI/2)+_;for(let L=0,ye=I.length;L<ye;L++){const ae=F(I[L],Y[L],de);Ce(ae.x,ae.y,h+j)}for(let L=0,ye=T.length;L<ye;L++){const ae=T[L];O=V[L];for(let fe=0,ve=ae.length;fe<ve;fe++){const P=F(ae[fe],O[fe],de);v?Ce(P.x,P.y+x[d-1].y,x[d-1].x+j):Ce(P.x,P.y,h+j)}}}k(),ee();function k(){const oe=s.length/3;if(u){let he=0,j=z*he;for(let de=0;de<K;de++){const L=W[de];_e(L[2]+j,L[1]+j,L[0]+j)}he=d+m*2,j=z*he;for(let de=0;de<K;de++){const L=W[de];_e(L[0]+j,L[1]+j,L[2]+j)}}else{for(let he=0;he<K;he++){const j=W[he];_e(j[2],j[1],j[0])}for(let he=0;he<K;he++){const j=W[he];_e(j[0]+z*d,j[1]+z*d,j[2]+z*d)}}n.addGroup(oe,s.length/3-oe,0)}function ee(){const oe=s.length/3;let he=0;le(I,he),he+=I.length;for(let j=0,de=T.length;j<de;j++){const L=T[j];le(L,he),he+=L.length}n.addGroup(oe,s.length/3-oe,1)}function le(oe,he){let j=oe.length;for(;--j>=0;){const de=j;let L=j-1;L<0&&(L=oe.length-1);for(let ye=0,ae=d+m*2;ye<ae;ye++){const fe=z*ye,ve=z*(ye+1),P=he+de+fe,w=he+L+fe,X=he+L+ve,Q=he+de+ve;He(P,w,X,Q)}}}function Ce(oe,he,j){l.push(oe),l.push(he),l.push(j)}function _e(oe,he,j){We(oe),We(he),We(j);const de=s.length/3,L=M.generateTopUV(n,s,de-3,de-2,de-1);Ye(L[0]),Ye(L[1]),Ye(L[2])}function He(oe,he,j,de){We(oe),We(he),We(de),We(he),We(j),We(de);const L=s.length/3,ye=M.generateSideWallUV(n,s,L-6,L-3,L-2,L-1);Ye(ye[0]),Ye(ye[1]),Ye(ye[3]),Ye(ye[1]),Ye(ye[2]),Ye(ye[3])}function We(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function Ye(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pa[s.type]().fromJSON(s)),new Nr(n,e.options)}}const ef={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new ue(r,o),new ue(a,l),new ue(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-h),new ue(u,1-g),new ue(_,1-p)]:[new ue(a,1-l),new ue(d,1-h),new ue(f,1-g),new ue(m,1-p)]}};function tf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fr extends Tt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/t,h=new H,u=new ue,f=new H,g=new H,_=new H;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){const x=n+M*d*s,v=Math.sin(x),y=Math.cos(x);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*v,h.y=e[S].y,h.z=e[S].x*y,o.push(h.x,h.y,h.z),u.x=M/t,u.y=S/(e.length-1),a.push(u.x,u.y);const E=l[3*S+0]*v,C=l[3*S+1],b=l[3*S+0]*y;c.push(E,C,b)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){const v=x+M*e.length,y=v,S=v+e.length,E=v+e.length+1,C=v+1;r.push(y,S,C),r.push(E,C,S)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.points,e.segments,e.phiStart,e.phiLength)}}class Xt extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,h=e/a,u=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const M=p*u-o;for(let x=0;x<c;x++){const v=x*h-r;g.push(v,-M,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const x=M+c*p,v=M+c*(p+1),y=M+1+c*(p+1),S=M+1+c*p;f.push(x,v,S),f.push(v,y,S)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.width,e.height,e.widthSegments,e.heightSegments)}}class ol extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let h=e;const u=(t-e)/s,f=new H,g=new ue;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,x=M,v=M+n+1,y=M+n+2,S=M+1;a.push(x,v,S),a.push(v,y,S)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class al extends Tt{constructor(e=new Ws([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function c(d){const h=s.length/3,u=d.extractPoints(t);let f=u.shape;const g=u.holes;fn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];fn.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=fn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],x=M[0]+h,v=M[1]+h,y=M[2]+h;n.push(x,v,y),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return nf(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new al(n,e.curveSegments)}}function nf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class sf extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dn extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ua extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class rf extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class of extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class af extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Mo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class lf{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const cf=new lf;class ll{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ll.DEFAULT_MATERIAL_NAME="__DEFAULT";const qi=new WeakMap;class uf extends ll{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Mo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=qi.get(o);h===void 0&&(h=[],qi.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=zs("img");function l(){d(),t&&t(this);const h=qi.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}qi.delete(this),r.manager.itemEnd(e)}function c(h){d(),s&&s(h),Mo.remove(`image:${e}`);const u=qi.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(h)}qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class hf extends ll{constructor(e){super(e)}load(e,t,n,s){const r=new Nt,o=new uf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Hr extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class df extends Hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const yo=new st,ql=new H,Yl=new H;class Ru{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),Yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yl),t.updateMatrixWorld(),yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ff extends Ru{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}}class pf extends Hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ff}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class cl extends pu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mf extends Ru{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gf extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new mf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class _f extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Zl=new st;class Pu{constructor(e,t,n=0,s=1/0){this.ray=new Zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zl),this}intersectObject(e,t=!0,n=[]){return Na(e,this,n,t),n.sort(jl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Na(e[s],this,n,t);return n.sort(jl),n}}function jl(i,e){return i.distance-e.distance}function Na(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Na(r[o],e,t,!0)}}class Or{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class vf extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ke("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Kl(i,e,t,n){const s=xf(n);switch(t){case ru:return i*e;case Xa:return i*e/s.components*s.byteLength;case qa:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case Ya:return i*e*2/s.components*s.byteLength;case ou:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case Za:return i*e*4/s.components*s.byteLength;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:case ea:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case ta:case na:case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sa:case Aa:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wa:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xf(i){switch(i){case rn:case tu:return{byteLength:1,components:1};case Bs:case nu:case Fn:return{byteLength:2,components:1};case Va:case Wa:return{byteLength:2,components:4};case Nn:case Ga:case wn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ka}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ka);function Lu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,Xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,xp=`uniform sampler2D dfgLUT;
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
}`,Mp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Vm=`#define PHONG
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:yf,alphahash_pars_fragment:Sf,alphamap_fragment:Af,alphamap_pars_fragment:bf,alphatest_fragment:wf,alphatest_pars_fragment:Ef,aomap_fragment:Tf,aomap_pars_fragment:Cf,batching_pars_vertex:Rf,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:If,iridescence_fragment:Uf,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:kf,color_fragment:zf,color_pars_fragment:Hf,color_pars_vertex:Gf,color_vertex:Vf,common:Wf,cube_uv_reflection_fragment:Xf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Yf,displacementmap_vertex:Zf,emissivemap_fragment:jf,emissivemap_pars_fragment:Kf,colorspace_fragment:Jf,colorspace_pars_fragment:$f,envmap_fragment:Qf,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:up,lights_lambert_pars_fragment:hp,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:_p,lights_physical_fragment:vp,lights_physical_pars_fragment:xp,lights_fragment_begin:Mp,lights_fragment_maps:yp,lights_fragment_end:Sp,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ep,map_fragment:Tp,map_pars_fragment:Cp,map_particle_fragment:Rp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Ip,morphcolor_vertex:Up,morphnormal_vertex:Np,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:kp,normal_pars_fragment:zp,normal_pars_vertex:Hp,normal_vertex:Gp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:jp,premultiplied_alpha_fragment:Kp,project_vertex:Jp,dithering_fragment:$p,dithering_pars_fragment:Qp,roughnessmap_fragment:em,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:om,skinning_pars_vertex:am,skinning_vertex:lm,skinnormal_vertex:cm,specularmap_fragment:um,specularmap_pars_fragment:hm,tonemapping_fragment:dm,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:_m,uv_vertex:vm,worldpos_vertex:xm,background_vert:Mm,background_frag:ym,backgroundCube_vert:Sm,backgroundCube_frag:Am,cube_vert:bm,cube_frag:wm,depth_vert:Em,depth_frag:Tm,distance_vert:Cm,distance_frag:Rm,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Im,meshbasic_vert:Um,meshbasic_frag:Nm,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:km,meshnormal_vert:zm,meshnormal_frag:Hm,meshphong_vert:Gm,meshphong_frag:Vm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Zm,points_frag:jm,shadow_vert:Km,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Qm},Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ln={basic:{uniforms:Ht([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Ht([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Ht([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Ht([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Ht([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Ht([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Ht([Le.points,Le.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Ht([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Ht([Le.common,Le.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Ht([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Ht([Le.sprite,Le.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Ht([Le.common,Le.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Ht([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ln.physical={uniforms:Ht([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Mr={r:0,b:0,g:0},mi=new an,e0=new st;function t0(i,e,t,n,s,r,o){const a=new Ze(0);let l=r===!0?0:1,c,d,h=null,u=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const y=g(x);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const y=g(v);y&&(y.isCubeTexture||y.mapping===zr)?(d===void 0&&(d=new $e(new li(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:ss(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),mi.copy(v.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(e0.makeRotationFromEuler(mi)),d.material.toneMapped=at.getTransfer(y.colorSpace)!==pt,(h!==y||u!==y.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $e(new Xt(2,2),new Wt({name:"BackgroundMaterial",uniforms:ss(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=at.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Mr,du(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,v,o)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:M}}function n0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(A,T,D,N,B){let I=!1;const F=h(N,D,T);r!==F&&(r=F,c(r.object)),I=f(A,N,D,B),I&&g(A,N,D,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(A,T,D,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function d(A){return i.deleteVertexArray(A)}function h(A,T,D){const N=D.wireframe===!0;let B=n[A.id];B===void 0&&(B={},n[A.id]=B);let I=B[T.id];I===void 0&&(I={},B[T.id]=I);let F=I[N];return F===void 0&&(F=u(l()),I[N]=F),F}function u(A){const T=[],D=[],N=[];for(let B=0;B<t;B++)T[B]=0,D[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:N,object:A,attributes:{},index:null}}function f(A,T,D,N){const B=r.attributes,I=T.attributes;let F=0;const z=D.getAttributes();for(const q in z)if(z[q].location>=0){const V=B[q];let O=I[q];if(O===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),V===void 0||V.attribute!==O||O&&V.data!==O.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(A,T,D,N){const B={},I=T.attributes;let F=0;const z=D.getAttributes();for(const q in z)if(z[q].location>=0){let V=I[q];V===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(V=A.instanceColor));const O={};O.attribute=V,V&&V.data&&(O.data=V.data),B[q]=O,F++}r.attributes=B,r.attributesNum=F,r.index=N}function _(){const A=r.newAttributes;for(let T=0,D=A.length;T<D;T++)A[T]=0}function m(A){p(A,0)}function p(A,T){const D=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;D[A]=1,N[A]===0&&(i.enableVertexAttribArray(A),N[A]=1),B[A]!==T&&(i.vertexAttribDivisor(A,T),B[A]=T)}function M(){const A=r.newAttributes,T=r.enabledAttributes;for(let D=0,N=T.length;D<N;D++)T[D]!==A[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function x(A,T,D,N,B,I,F){F===!0?i.vertexAttribIPointer(A,T,D,B,I):i.vertexAttribPointer(A,T,D,N,B,I)}function v(A,T,D,N){_();const B=N.attributes,I=D.getAttributes(),F=T.defaultAttributeValues;for(const z in I){const q=I[z];if(q.location>=0){let Y=B[z];if(Y===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){const V=Y.normalized,O=Y.itemSize,U=e.get(Y);if(U===void 0)continue;const W=U.buffer,K=U.type,te=U.bytesPerElement,k=K===i.INT||K===i.UNSIGNED_INT||Y.gpuType===Ga;if(Y.isInterleavedBufferAttribute){const ee=Y.data,le=ee.stride,Ce=Y.offset;if(ee.isInstancedInterleavedBuffer){for(let _e=0;_e<q.locationSize;_e++)p(q.location+_e,ee.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<q.locationSize;_e++)m(q.location+_e);i.bindBuffer(i.ARRAY_BUFFER,W);for(let _e=0;_e<q.locationSize;_e++)x(q.location+_e,O/q.locationSize,K,V,le*te,(Ce+O/q.locationSize*_e)*te,k)}else{if(Y.isInstancedBufferAttribute){for(let ee=0;ee<q.locationSize;ee++)p(q.location+ee,Y.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ee=0;ee<q.locationSize;ee++)m(q.location+ee);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ee=0;ee<q.locationSize;ee++)x(q.location+ee,O/q.locationSize,K,V,O*te,O/q.locationSize*ee*te,k)}}else if(F!==void 0){const V=F[z];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(q.location,V);break;case 3:i.vertexAttrib3fv(q.location,V);break;case 4:i.vertexAttrib4fv(q.location,V);break;default:i.vertexAttrib1fv(q.location,V)}}}}M()}function y(){C();for(const A in n){const T=n[A];for(const D in T){const N=T[D];for(const B in N)d(N[B].object),delete N[B];delete T[D]}delete n[A]}}function S(A){if(n[A.id]===void 0)return;const T=n[A.id];for(const D in T){const N=T[D];for(const B in N)d(N[B].object),delete N[B];delete T[D]}delete n[A.id]}function E(A){for(const T in n){const D=n[T];if(D[A.id]===void 0)continue;const N=D[A.id];for(const B in N)d(N[B].object),delete N[B];delete D[A.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function i0(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*u[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function s0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==En&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==rn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==wn&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Ke("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,maxSamples:y,samples:S}}function r0(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Pn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{const M=r?0:n,x=M*4;let v=p.clippingState||null;l.value=v,v=d(g,u,x,f);for(let y=0;y!==x;++y)v[y]=t[y];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(h[x]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function o0(i){let e=new WeakMap;function t(o,a){return a===Yo?o.mapping=bi:a===Zo&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yo||a===Zo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new gu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const si=4,Jl=[.125,.215,.35,.446,.526,.582],vi=20,a0=256,vs=new cl,$l=new Ze;let So=null,Ao=0,bo=0,wo=!1;const l0=new H;class Fa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=l0}=r;So=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(So,Ao,bo),this._renderer.xr.enabled=wo,e.scissorTest=!1,Yi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bi||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),So=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:Fn,format:En,colorSpace:wi,depthBuffer:!1},s=Ql(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=c0(r)),this._blurMaterial=h0(r,e,t),this._ggxMaterial=u0(r,e,t)}return s}_compileMaterial(e){const t=new $e(new Tt,e);this._renderer.compile(t,vs)}_sceneToCubeUV(e,t,n,s,r){const l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($l),h.toneMapping=Un,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new li,new oi({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy($l),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[x]));const y=this._cubeSize;Yi(s,v*y,x>2?y:0,y,y),h.setRenderTarget(s),p&&h.render(_,l),h.render(e,l)}h.toneMapping=f,h.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===bi||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Yi(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const l=o.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=0+c*1.25,f=h*u,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-si?n-g+si:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Yi(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,vs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Yi(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(a,vs)}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ot("blur direction must be either latitudinal or longitudinal!");const d=3,h=this._lodMeshes[s];h.material=c;const u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):vi;m>vi&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let M=0;for(let E=0;E<vi;++E){const C=E/_,b=Math.exp(-C*C/2);p.push(b),E===0?M+=b:E<m&&(M+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const v=this._sizeLods[s],y=3*v*(s>x-si?s-x+si:0),S=4*(this._cubeSize-v);Yi(t,y,S,3*v,2*v),l.setRenderTarget(t),l.render(h,vs)}}function c0(i){const e=[],t=[],n=[];let s=i;const r=i-si+1+Jl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-si?l=Jl[o-i+si-1]:o===0&&(l=0),t.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let S=0;S<f;S++){const E=S%3*2/3-1,C=S>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];M.set(b,_*g*S),x.set(u,m*g*S);const A=[S,S,S,S,S,S];v.set(A,p*g*S)}const y=new Tt;y.setAttribute("position",new pn(M,_)),y.setAttribute("uv",new pn(x,m)),y.setAttribute("faceIndex",new pn(v,p)),n.push(new $e(y,null)),s>si&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Ql(i,e,t){const n=new Tn(i,e,t);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yi(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function u0(i,e,t){return new Wt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:a0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gr(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function h0(i,e,t){const n=new Float32Array(vi),s=new H(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gr(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ec(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gr(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function tc(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Gr(){return`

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
	`}function d0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yo||l===Zo,d=l===bi||l===ns;if(c||d){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Fa(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new Fa(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function f0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function p0(i,e,t,n){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const y=M[x+0],S=M[x+1],E=M[x+2];u.push(y,S,S,E,E,y)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const y=x+0,S=x+1,E=x+2;u.push(y,S,S,E,E,y)}}else return;const m=new(au(u)?hu:uu)(u,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function m0(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),t.update(f,n,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(u,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function g0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _0(i,e,t){const n=new WeakMap,s=new Mt;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const S=new Float32Array(v*y*4*h),E=new lu(S,v,y,h);E.type=wn,E.needsUpdate=!0;const C=x*4;for(let A=0;A<h;A++){const T=m[A],D=p[A],N=M[A],B=v*y*4*A;for(let I=0;I<T.count;I++){const F=I*C;f===!0&&(s.fromBufferAttribute(T,I),S[B+F+0]=s.x,S[B+F+1]=s.y,S[B+F+2]=s.z,S[B+F+3]=0),g===!0&&(s.fromBufferAttribute(D,I),S[B+F+4]=s.x,S[B+F+5]=s.y,S[B+F+6]=s.z,S[B+F+7]=0),_===!0&&(s.fromBufferAttribute(N,I),S[B+F+8]=s.x,S[B+F+9]=s.y,S[B+F+10]=s.z,S[B+F+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:E,size:new ue(v,y)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function v0(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const x0={[Zc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Ha]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function M0(i,e,t,n,s){const r=new Tn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new Tn(e,t,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),a=new Tt;a.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new rt([0,2,0,0,2,0],2));const l=new sf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new $e(a,l),d=new cl(-1,1,1,-1,0,1);let h=null,u=null,f=!1,g,_=null,m=[],p=!1;this.setSize=function(M,x){r.setSize(M,x),o.setSize(M,x);for(let v=0;v<m.length;v++){const y=m[v];y.setSize&&y.setSize(M,x)}},this.setEffects=function(M){m=M,p=m.length>0&&m[0].isRenderPass===!0;const x=r.width,v=r.height;for(let y=0;y<m.length;y++){const S=m[y];S.setSize&&S.setSize(x,v)}},this.begin=function(M,x){if(f||M.toneMapping===Un&&m.length===0)return!1;if(_=x,x!==null){const v=x.width,y=x.height;(r.width!==v||r.height!==y)&&this.setSize(v,y)}return p===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=Un,!0},this.hasRenderPass=function(){return p},this.end=function(M,x){M.toneMapping=g,f=!0;let v=r,y=o;for(let S=0;S<m.length;S++){const E=m[S];if(E.enabled!==!1&&(E.render(M,y,v,x),E.needsSwap!==!1)){const C=v;v=y,y=C}}if(h!==M.outputColorSpace||u!==M.toneMapping){h=M.outputColorSpace,u=M.toneMapping,l.defines={},at.getTransfer(h)===pt&&(l.defines.SRGB_TRANSFER="");const S=x0[u];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(_),M.render(c,d),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}const Du=new Nt,Oa=new Vs(1,1),Iu=new lu,Uu=new ed,Nu=new mu,nc=[],ic=[],sc=new Float32Array(16),rc=new Float32Array(9),oc=new Float32Array(4);function ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=nc[s];if(r===void 0&&(r=new Float32Array(s),nc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vr(i,e){let t=ic[e];t===void 0&&(t=new Int32Array(e),ic[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function S0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function A0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function b0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function w0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;oc.set(n),i.uniformMatrix2fv(this.addr,!1,oc),Lt(t,n)}}function E0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;rc.set(n),i.uniformMatrix3fv(this.addr,!1,rc),Lt(t,n)}}function T0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;sc.set(n),i.uniformMatrix4fv(this.addr,!1,sc),Lt(t,n)}}function C0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function R0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function P0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function L0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function D0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function N0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function F0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Oa.compareFunction=t.isReversedDepthBuffer()?Ja:Ka,r=Oa):r=Du,t.setTexture2D(e||r,s)}function O0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Uu,s)}function B0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nu,s)}function k0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Iu,s)}function z0(i){switch(i){case 5126:return y0;case 35664:return S0;case 35665:return A0;case 35666:return b0;case 35674:return w0;case 35675:return E0;case 35676:return T0;case 5124:case 35670:return C0;case 35667:case 35671:return R0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return I0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return k0}}function H0(i,e){i.uniform1fv(this.addr,e)}function G0(i,e){const t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function V0(i,e){const t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function W0(i,e){const t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function X0(i,e){const t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q0(i,e){const t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y0(i,e){const t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Z0(i,e){i.uniform1iv(this.addr,e)}function j0(i,e){i.uniform2iv(this.addr,e)}function K0(i,e){i.uniform3iv(this.addr,e)}function J0(i,e){i.uniform4iv(this.addr,e)}function $0(i,e){i.uniform1uiv(this.addr,e)}function Q0(i,e){i.uniform2uiv(this.addr,e)}function eg(i,e){i.uniform3uiv(this.addr,e)}function tg(i,e){i.uniform4uiv(this.addr,e)}function ng(i,e,t){const n=this.cache,s=e.length,r=Vr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oa:o=Du;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ig(i,e,t){const n=this.cache,s=e.length,r=Vr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Uu,r[o])}function sg(i,e,t){const n=this.cache,s=e.length,r=Vr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Nu,r[o])}function rg(i,e,t){const n=this.cache,s=e.length,r=Vr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Iu,r[o])}function og(i){switch(i){case 5126:return H0;case 35664:return G0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return j0;case 35668:case 35672:return K0;case 35669:case 35673:return J0;case 5125:return $0;case 36294:return Q0;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}class ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z0(t.type)}}class lg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=og(t.type)}}class cg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function ac(i,e){i.seq.push(e),i.map[e.id]=e}function ug(i,e,t){const n=i.name,s=n.length;for(Eo.lastIndex=0;;){const r=Eo.exec(n),o=Eo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ac(t,c===void 0?new ag(a,i,e):new lg(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new cg(a),ac(t,h)),t=h}}}class Pr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ug(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function lc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const hg=37297;let dg=0;function fg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const cc=new et;function pg(i){at._getMatrix(cc,at.workingColorSpace,i);const e=`mat3( ${cc.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fg(i.getShaderSource(e),a)}else return r}function mg(i,e){const t=pg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const gg={[Zc]:"Linear",[jc]:"Reinhard",[Kc]:"Cineon",[Ha]:"ACESFilmic",[$c]:"AgX",[Qc]:"Neutral",[Jc]:"Custom"};function _g(i,e){const t=gg[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yr=new H;function vg(){at.getLuminanceCoefficients(yr);const i=yr.x.toFixed(4),e=yr.y.toFixed(4),t=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function Mg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ps(i){return i!==""}function hc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(i){return i.replace(Sg,bg)}const Ag=new Map;function bg(i,e){let t=tt[e];if(t===void 0){const n=Ag.get(e);if(n!==void 0)t=tt[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ba(t)}const wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fc(i){return i.replace(wg,Eg)}function Eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Tg={[Is]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function Cg(i){return Tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Rg={[bi]:"ENVMAP_TYPE_CUBE",[ns]:"ENVMAP_TYPE_CUBE",[zr]:"ENVMAP_TYPE_CUBE_UV"};function Pg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Rg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Lg={[ns]:"ENVMAP_MODE_REFRACTION"};function Dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ig={[za]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function Ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[i.combine]||"ENVMAP_BLENDING_NONE"}function Ng(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Cg(t),c=Pg(t),d=Dg(t),h=Ug(t),u=Ng(t),f=xg(t),g=Mg(r),_=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(m=[pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?tt.tonemapping_pars_fragment:"",t.toneMapping!==Un?_g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,mg("linearToOutputTexel",t.outputColorSpace),vg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),o=Ba(o),o=hc(o,t),o=dc(o,t),a=Ba(a),a=hc(a,t),a=dc(a,t),o=fc(o),a=fc(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,v=M+p+a,y=lc(s,s.VERTEX_SHADER,x),S=lc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,y),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(T){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(S)||"",I=D.trim(),F=N.trim(),z=B.trim();let q=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,S);else{const V=uc(s,y,"vertex"),O=uc(s,S,"fragment");ot("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+V+`
`+O)}else I!==""?Ke("WebGLProgram: Program Info Log:",I):(F===""||z==="")&&(Y=!1);Y&&(T.diagnostics={runnable:q,programLog:I,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(y),s.deleteShader(S),C=new Pr(s,_),b=yg(s,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,hg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=S,this}let Og=0;class Bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kg(e),t.set(e,n)),n}}class kg{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}}function zg(i,e,t,n,s,r,o){const a=new el,l=new Bg,c=new Set,d=[],h=new Map,u=s.logarithmicDepthBuffer;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,A,T,D,N){const B=D.fog,I=N.geometry,F=b.isMeshStandardMaterial?D.environment:null,z=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),q=z&&z.mapping===zr?z.image.height:null,Y=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&Ke("WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,O=V!==void 0?V.length:0;let U=0;I.morphAttributes.position!==void 0&&(U=1),I.morphAttributes.normal!==void 0&&(U=2),I.morphAttributes.color!==void 0&&(U=3);let W,K,te,k;if(Y){const lt=Ln[Y];W=lt.vertexShader,K=lt.fragmentShader}else W=b.vertexShader,K=b.fragmentShader,l.update(b),te=l.getVertexShaderID(b),k=l.getFragmentShaderID(b);const ee=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,_e=N.isBatchedMesh===!0,He=!!b.map,We=!!b.matcap,Ye=!!z,oe=!!b.aoMap,he=!!b.lightMap,j=!!b.bumpMap,de=!!b.normalMap,L=!!b.displacementMap,ye=!!b.emissiveMap,ae=!!b.metalnessMap,fe=!!b.roughnessMap,ve=b.anisotropy>0,P=b.clearcoat>0,w=b.dispersion>0,X=b.iridescence>0,Q=b.sheen>0,J=b.transmission>0,se=ve&&!!b.anisotropyMap,Oe=P&&!!b.clearcoatMap,Se=P&&!!b.clearcoatNormalMap,Ue=P&&!!b.clearcoatRoughnessMap,Ae=X&&!!b.iridescenceMap,pe=X&&!!b.iridescenceThicknessMap,we=Q&&!!b.sheenColorMap,Fe=Q&&!!b.sheenRoughnessMap,ke=!!b.specularMap,be=!!b.specularColorMap,Ve=!!b.specularIntensityMap,G=J&&!!b.transmissionMap,Re=J&&!!b.thicknessMap,xe=!!b.gradientMap,Pe=!!b.alphaMap,me=b.alphaTest>0,ce=!!b.alphaHash,Me=!!b.extensions;let ge=Un;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ge=i.toneMapping);const ht={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:K,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:k,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:_e,batchingColor:_e&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:wi,alphaToCoverage:!!b.alphaToCoverage,map:He,matcap:We,envMap:Ye,envMapMode:Ye&&z.mapping,envMapCubeUVHeight:q,aoMap:oe,lightMap:he,bumpMap:j,normalMap:de,displacementMap:L,emissiveMap:ye,normalMapObjectSpace:de&&b.normalMapType===bh,normalMapTangentSpace:de&&b.normalMapType===ja,metalnessMap:ae,roughnessMap:fe,anisotropy:ve,anisotropyMap:se,clearcoat:P,clearcoatMap:Oe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ue,dispersion:w,iridescence:X,iridescenceMap:Ae,iridescenceThicknessMap:pe,sheen:Q,sheenColorMap:we,sheenRoughnessMap:Fe,specularMap:ke,specularColorMap:be,specularIntensityMap:Ve,transmission:J,transmissionMap:G,thicknessMap:Re,gradientMap:xe,opaque:b.transparent===!1&&b.blending===Qi&&b.alphaToCoverage===!1,alphaMap:Pe,alphaTest:me,alphaHash:ce,combine:b.combine,mapUv:He&&_(b.map.channel),aoMapUv:oe&&_(b.aoMap.channel),lightMapUv:he&&_(b.lightMap.channel),bumpMapUv:j&&_(b.bumpMap.channel),normalMapUv:de&&_(b.normalMap.channel),displacementMapUv:L&&_(b.displacementMap.channel),emissiveMapUv:ye&&_(b.emissiveMap.channel),metalnessMapUv:ae&&_(b.metalnessMap.channel),roughnessMapUv:fe&&_(b.roughnessMap.channel),anisotropyMapUv:se&&_(b.anisotropyMap.channel),clearcoatMapUv:Oe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(b.sheenRoughnessMap.channel),specularMapUv:ke&&_(b.specularMap.channel),specularColorMapUv:be&&_(b.specularColorMap.channel),specularIntensityMapUv:Ve&&_(b.specularIntensityMap.channel),transmissionMapUv:G&&_(b.transmissionMap.channel),thicknessMapUv:Re&&_(b.thicknessMap.channel),alphaMapUv:Pe&&_(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(de||ve),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(He||Pe),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:N.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:U,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:He&&b.map.isVideoTexture===!0&&at.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&at.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===Vt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Me&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&b.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const T in b.defines)A.push(T),A.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(M(A,b),x(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function M(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function x(b,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const A=g[b.type];let T;if(A){const D=Ln[A];T=fu.clone(D.uniforms)}else T=b.uniforms;return T}function y(b,A){let T=h.get(A);return T!==void 0?++T.usedTimes:(T=new Fg(i,A,b,r),d.push(T),h.set(A,T)),T}function S(b){if(--b.usedTimes===0){const A=d.indexOf(b);d[A]=d[d.length-1],d.pop(),h.delete(b.cacheKey),b.destroy()}}function E(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:d,dispose:C}}function Hg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,u,f,g,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,u,f,g,_,m){const p=o(h,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,u,f,g,_,m){const p=o(h,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||Gg),n.length>1&&n.sort(u||mc),s.length>1&&s.sort(u||mc)}function d(){for(let h=e,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function Vg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new gc,i.set(n,[o])):s>=r.length?(o=new gc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ze};break;case"SpotLight":t={position:new H,direction:new H,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Xg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zg(i){const e=new Wg,t=Xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new st,o=new st;function a(c){let d=0,h=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,x=0,v=0,y=0,S=0,E=0;c.sort(Yg);for(let b=0,A=c.length;b<A;b++){const T=c[b],D=T.color,N=T.intensity,B=T.distance;let I=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===is?I=T.shadow.map.texture:I=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)d+=D.r*N,h+=D.g*N,u+=D.b*N;else if(T.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(T.sh.coefficients[F],N);E++}else if(T.isDirectionalLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const z=T.shadow,q=t.get(T);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=I,n.directionalShadowMatrix[f]=T.shadow.matrix,M++}n.directional[f]=F,f++}else if(T.isSpotLight){const F=e.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(D).multiplyScalar(N),F.distance=B,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,n.spot[_]=F;const z=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,z.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[_]=z.matrix,T.castShadow){const q=t.get(T);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=I,v++}_++}else if(T.isRectAreaLight){const F=e.get(T);F.color.copy(D).multiplyScalar(N),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=F,m++}else if(T.isPointLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const z=T.shadow,q=t.get(T);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=T.shadow.matrix,x++}n.point[g]=F,g++}else if(T.isHemisphereLight){const F=e.get(T);F.skyColor.copy(T.color).multiplyScalar(N),F.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==y||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=y,C.numLightProbes=E,n.version=qg++)}function l(c,d){let h=0,u=0,f=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function _c(i){const e=new Zg(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jg(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new _c(i),e.set(s,[a])):r>=o.length?(a=new _c(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`,$g=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Qg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],vc=new st,xs=new H,To=new H;function e_(i,e,t){let n=new nl;const s=new ue,r=new ue,o=new Mt,a=new of,l=new af,c={},d=t.maxTextureSize,h={[ri]:Vt,[Vt]:ri,[An]:An},u=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Kg,fragmentShader:Jg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Tt;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $e(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let p=this.type;this.render=function(S,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;S.type===th&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),S.type=Is);const b=i.getRenderTarget(),A=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(qn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=p!==this.type;N&&E.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(I=>I.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,I=S.length;B<I;B++){const F=S[B],z=F.shadow;if(z===void 0){Ke("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const q=z.getFrameExtents();if(s.multiply(q),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/q.y),s.y=r.y*q.y,z.mapSize.y=r.y)),z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Cs){if(F.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Tn(s.x,s.y,{format:is,type:Fn,minFilter:It,magFilter:It,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new Vs(s.x,s.y,wn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=jn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut}else{F.isPointLight?(z.map=new gu(s.x),z.map.depthTexture=new Ad(s.x,Nn)):(z.map=new Tn(s.x,s.y),z.map.depthTexture=new Vs(s.x,s.y,Nn)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=jn;const V=i.state.buffers.depth.getReversed();this.type===Is?(z.map.depthTexture.compareFunction=V?Ja:Ka,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut)}z.camera.updateProjectionMatrix()}const Y=z.map.isWebGLCubeRenderTarget?6:1;for(let V=0;V<Y;V++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,V),i.clear();else{V===0&&(i.setRenderTarget(z.map),i.clear());const O=z.getViewport(V);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),D.viewport(o)}if(F.isPointLight){const O=z.camera,U=z.matrix,W=F.distance||O.far;W!==O.far&&(O.far=W,O.updateProjectionMatrix()),xs.setFromMatrixPosition(F.matrixWorld),O.position.copy(xs),To.copy(O.position),To.add($g[V]),O.up.copy(Qg[V]),O.lookAt(To),O.updateMatrixWorld(),U.makeTranslation(-xs.x,-xs.y,-xs.z),vc.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),z._frustum.setFromProjectionMatrix(vc,O.coordinateSystem,O.reversedDepth)}else z.updateMatrices(F);n=z.getFrustum(),v(E,C,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===Cs&&M(z,C),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,A,T)};function M(S,E){const C=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Tn(s.x,s.y,{format:is,type:Fn})),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,C,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,C,f,_,null)}function x(S,E,C,b){let A=null;const T=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)A=T;else if(A=C.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const D=A.uuid,N=E.uuid;let B=c[D];B===void 0&&(B={},c[D]=B);let I=B[N];I===void 0&&(I=A.clone(),B[N]=I,E.addEventListener("dispose",y)),A=I}if(A.visible=E.visible,A.wireframe=E.wireframe,b===Cs?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:h[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,C.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=i.properties.get(A);D.light=C}return A}function v(S,E,C,b,A){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Cs)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const N=e.update(S),B=S.material;if(Array.isArray(B)){const I=N.groups;for(let F=0,z=I.length;F<z;F++){const q=I[F],Y=B[q.materialIndex];if(Y&&Y.visible){const V=x(S,Y,b,A);S.onBeforeShadow(i,S,E,C,N,V,q),i.renderBufferDirect(C,null,N,V,S,q),S.onAfterShadow(i,S,E,C,N,V,q)}}}else if(B.visible){const I=x(S,B,b,A);S.onBeforeShadow(i,S,E,C,N,I,null),i.renderBufferDirect(C,null,N,I,S,null),S.onAfterShadow(i,S,E,C,N,I,null)}}const D=S.children;for(let N=0,B=D.length;N<B;N++)v(D[N],E,C,b,A)}function y(S){S.target.removeEventListener("dispose",y);for(const C in c){const b=c[C],A=S.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}const t_={[zo]:Ho,[Go]:Xo,[Vo]:qo,[ts]:Wo,[Ho]:zo,[Xo]:Go,[qo]:Vo,[Wo]:ts};function n_(i,e){function t(){let G=!1;const Re=new Mt;let xe=null;const Pe=new Mt(0,0,0,0);return{setMask:function(me){xe!==me&&!G&&(i.colorMask(me,me,me,me),xe=me)},setLocked:function(me){G=me},setClear:function(me,ce,Me,ge,ht){ht===!0&&(me*=ge,ce*=ge,Me*=ge),Re.set(me,ce,Me,ge),Pe.equals(Re)===!1&&(i.clearColor(me,ce,Me,ge),Pe.copy(Re))},reset:function(){G=!1,xe=null,Pe.set(-1,0,0,0)}}}function n(){let G=!1,Re=!1,xe=null,Pe=null,me=null;return{setReversed:function(ce){if(Re!==ce){const Me=e.get("EXT_clip_control");ce?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),Re=ce;const ge=me;me=null,this.setClear(ge)}},getReversed:function(){return Re},setTest:function(ce){ce?ee(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(ce){xe!==ce&&!G&&(i.depthMask(ce),xe=ce)},setFunc:function(ce){if(Re&&(ce=t_[ce]),Pe!==ce){switch(ce){case zo:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ce}},setLocked:function(ce){G=ce},setClear:function(ce){me!==ce&&(Re&&(ce=1-ce),i.clearDepth(ce),me=ce)},reset:function(){G=!1,xe=null,Pe=null,me=null,Re=!1}}}function s(){let G=!1,Re=null,xe=null,Pe=null,me=null,ce=null,Me=null,ge=null,ht=null;return{setTest:function(lt){G||(lt?ee(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(lt){Re!==lt&&!G&&(i.stencilMask(lt),Re=lt)},setFunc:function(lt,Jt,mn){(xe!==lt||Pe!==Jt||me!==mn)&&(i.stencilFunc(lt,Jt,mn),xe=lt,Pe=Jt,me=mn)},setOp:function(lt,Jt,mn){(ce!==lt||Me!==Jt||ge!==mn)&&(i.stencilOp(lt,Jt,mn),ce=lt,Me=Jt,ge=mn)},setLocked:function(lt){G=lt},setClear:function(lt){ht!==lt&&(i.clearStencil(lt),ht=lt)},reset:function(){G=!1,Re=null,xe=null,Pe=null,me=null,ce=null,Me=null,ge=null,ht=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,y=null,S=null,E=new Ze(0,0,0),C=0,b=!1,A=null,T=null,D=null,N=null,B=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=z>=1):q.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=z>=2);let Y=null,V={};const O=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),W=new Mt().fromArray(O),K=new Mt().fromArray(U);function te(G,Re,xe,Pe){const me=new Uint8Array(4),ce=i.createTexture();i.bindTexture(G,ce),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<xe;Me++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Re+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ce}const k={};k[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(ts),j(!1),de(hl),ee(i.CULL_FACE),oe(qn);function ee(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function le(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function Ce(G,Re){return h[G]!==Re?(i.bindFramebuffer(G,Re),h[G]=Re,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Re),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function _e(G,Re){let xe=f,Pe=!1;if(G){xe=u.get(Re),xe===void 0&&(xe=[],u.set(Re,xe));const me=G.textures;if(xe.length!==me.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Me=me.length;ce<Me;ce++)xe[ce]=i.COLOR_ATTACHMENT0+ce;xe.length=me.length,Pe=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(xe)}function He(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const We={[_i]:i.FUNC_ADD,[ih]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};We[rh]=i.MIN,We[oh]=i.MAX;const Ye={[ah]:i.ZERO,[lh]:i.ONE,[ch]:i.SRC_COLOR,[Bo]:i.SRC_ALPHA,[mh]:i.SRC_ALPHA_SATURATE,[fh]:i.DST_COLOR,[hh]:i.DST_ALPHA,[uh]:i.ONE_MINUS_SRC_COLOR,[ko]:i.ONE_MINUS_SRC_ALPHA,[ph]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[gh]:i.CONSTANT_COLOR,[_h]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[xh]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(G,Re,xe,Pe,me,ce,Me,ge,ht,lt){if(G===qn){_===!0&&(le(i.BLEND),_=!1);return}if(_===!1&&(ee(i.BLEND),_=!0),G!==nh){if(G!==m||lt!==b){if((p!==_i||v!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,v=_i),lt)switch(G){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",G);break}else switch(G){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",G);break}M=null,x=null,y=null,S=null,E.set(0,0,0),C=0,m=G,b=lt}return}me=me||Re,ce=ce||xe,Me=Me||Pe,(Re!==p||me!==v)&&(i.blendEquationSeparate(We[Re],We[me]),p=Re,v=me),(xe!==M||Pe!==x||ce!==y||Me!==S)&&(i.blendFuncSeparate(Ye[xe],Ye[Pe],Ye[ce],Ye[Me]),M=xe,x=Pe,y=ce,S=Me),(ge.equals(E)===!1||ht!==C)&&(i.blendColor(ge.r,ge.g,ge.b,ht),E.copy(ge),C=ht),m=G,b=!1}function he(G,Re){G.side===An?le(i.CULL_FACE):ee(i.CULL_FACE);let xe=G.side===Vt;Re&&(xe=!xe),j(xe),G.blending===Qi&&G.transparent===!1?oe(qn):oe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const Pe=G.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ye(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function de(G){G!==Qu?(ee(i.CULL_FACE),G!==T&&(G===hl?i.cullFace(i.BACK):G===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),T=G}function L(G){G!==D&&(F&&i.lineWidth(G),D=G)}function ye(G,Re,xe){G?(ee(i.POLYGON_OFFSET_FILL),(N!==Re||B!==xe)&&(i.polygonOffset(Re,xe),N=Re,B=xe)):le(i.POLYGON_OFFSET_FILL)}function ae(G){G?ee(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function fe(G){G===void 0&&(G=i.TEXTURE0+I-1),Y!==G&&(i.activeTexture(G),Y=G)}function ve(G,Re,xe){xe===void 0&&(Y===null?xe=i.TEXTURE0+I-1:xe=Y);let Pe=V[xe];Pe===void 0&&(Pe={type:void 0,texture:void 0},V[xe]=Pe),(Pe.type!==G||Pe.texture!==Re)&&(Y!==xe&&(i.activeTexture(xe),Y=xe),i.bindTexture(G,Re||k[G]),Pe.type=G,Pe.texture=Re)}function P(){const G=V[Y];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function Q(){try{i.texSubImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function J(){try{i.texSubImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function Se(){try{i.texStorage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function Ue(){try{i.texStorage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function Ae(){try{i.texImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function pe(){try{i.texImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function we(G){W.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function Fe(G){K.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function ke(G,Re){let xe=c.get(Re);xe===void 0&&(xe=new WeakMap,c.set(Re,xe));let Pe=xe.get(G);Pe===void 0&&(Pe=i.getUniformBlockIndex(Re,G.name),xe.set(G,Pe))}function be(G,Re){const Pe=c.get(Re).get(G);l.get(Re)!==Pe&&(i.uniformBlockBinding(Re,Pe,G.__bindingPointIndex),l.set(Re,Pe))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Y=null,V={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,y=null,S=null,E=new Ze(0,0,0),C=0,b=!1,A=null,T=null,D=null,N=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:le,bindFramebuffer:Ce,drawBuffers:_e,useProgram:He,setBlending:oe,setMaterial:he,setFlipSided:j,setCullFace:de,setLineWidth:L,setPolygonOffset:ye,setScissorTest:ae,activeTexture:fe,bindTexture:ve,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Ae,texImage3D:pe,updateUBOMapping:ke,uniformBlockBinding:be,texStorage2D:Se,texStorage3D:Ue,texSubImage2D:Q,texSubImage3D:J,compressedTexSubImage2D:se,compressedTexSubImage3D:Oe,scissor:we,viewport:Fe,reset:Ve}}function i_(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):zs("canvas")}function _(P,w,X){let Q=1;const J=ve(P);if((J.width>X||J.height>X)&&(Q=X/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const se=Math.floor(Q*J.width),Oe=Math.floor(Q*J.height);h===void 0&&(h=g(se,Oe));const Se=w?g(se,Oe):h;return Se.width=se,Se.height=Oe,Se.getContext("2d").drawImage(P,0,0,se,Oe),Ke("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+se+"x"+Oe+")."),Se}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,w,X,Q,J=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let se=w;if(w===i.RED&&(X===i.FLOAT&&(se=i.R32F),X===i.HALF_FLOAT&&(se=i.R16F),X===i.UNSIGNED_BYTE&&(se=i.R8)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.R8UI),X===i.UNSIGNED_SHORT&&(se=i.R16UI),X===i.UNSIGNED_INT&&(se=i.R32UI),X===i.BYTE&&(se=i.R8I),X===i.SHORT&&(se=i.R16I),X===i.INT&&(se=i.R32I)),w===i.RG&&(X===i.FLOAT&&(se=i.RG32F),X===i.HALF_FLOAT&&(se=i.RG16F),X===i.UNSIGNED_BYTE&&(se=i.RG8)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RG8UI),X===i.UNSIGNED_SHORT&&(se=i.RG16UI),X===i.UNSIGNED_INT&&(se=i.RG32UI),X===i.BYTE&&(se=i.RG8I),X===i.SHORT&&(se=i.RG16I),X===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RGB8UI),X===i.UNSIGNED_SHORT&&(se=i.RGB16UI),X===i.UNSIGNED_INT&&(se=i.RGB32UI),X===i.BYTE&&(se=i.RGB8I),X===i.SHORT&&(se=i.RGB16I),X===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),X===i.UNSIGNED_INT&&(se=i.RGBA32UI),X===i.BYTE&&(se=i.RGBA8I),X===i.SHORT&&(se=i.RGBA16I),X===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){const Oe=J?Ir:at.getTransfer(Q);X===i.FLOAT&&(se=i.RGBA32F),X===i.HALF_FLOAT&&(se=i.RGBA16F),X===i.UNSIGNED_BYTE&&(se=Oe===pt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(P,w){let X;return P?w===null||w===Nn||w===ks?X=i.DEPTH24_STENCIL8:w===wn?X=i.DEPTH32F_STENCIL8:w===Bs&&(X=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Nn||w===ks?X=i.DEPTH_COMPONENT24:w===wn?X=i.DEPTH_COMPONENT32F:w===Bs&&(X=i.DEPTH_COMPONENT16),X}function y(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ut&&P.minFilter!==It?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){const w=P.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&d.delete(w)}function E(P){const w=P.target;w.removeEventListener("dispose",E),A(w)}function C(P){const w=n.get(P);if(w.__webglInit===void 0)return;const X=P.source,Q=u.get(X);if(Q){const J=Q[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(P),Object.keys(Q).length===0&&u.delete(X)}n.remove(P)}function b(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const X=P.source,Q=u.get(X);delete Q[w.__cacheKey],o.memory.textures--}function A(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let J=0;J<w.__webglFramebuffer[Q].length;J++)i.deleteFramebuffer(w.__webglFramebuffer[Q][J]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=P.textures;for(let Q=0,J=X.length;Q<J;Q++){const se=n.get(X[Q]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(P)}let T=0;function D(){T=0}function N(){const P=T;return P>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function B(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function I(P,w){const X=n.get(P);if(P.isVideoTexture&&ae(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){const Q=P.image;if(Q===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{k(X,P,w);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function F(P,w){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){k(X,P,w);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function z(P,w){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){k(X,P,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function q(P,w){const X=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&X.__version!==P.version){ee(X,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}const Y={[jo]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},V={[Ut]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},O={[wh]:i.NEVER,[Ph]:i.ALWAYS,[Eh]:i.LESS,[Ka]:i.LEQUAL,[Th]:i.EQUAL,[Ja]:i.GEQUAL,[Ch]:i.GREATER,[Rh]:i.NOTEQUAL};function U(P,w){if(w.type===wn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===It||w.magFilter===Yr||w.magFilter===Ks||w.magFilter===Mi||w.minFilter===It||w.minFilter===Yr||w.minFilter===Ks||w.minFilter===Mi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Y[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Y[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Y[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,V[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,O[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ut||w.minFilter!==Ks&&w.minFilter!==Mi||w.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function W(P,w){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S));const Q=w.source;let J=u.get(Q);J===void 0&&(J={},u.set(Q,J));const se=B(w);if(se!==P.__cacheKey){J[se]===void 0&&(J[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),J[se].usedTimes++;const Oe=J[P.__cacheKey];Oe!==void 0&&(J[P.__cacheKey].usedTimes--,Oe.usedTimes===0&&b(w)),P.__cacheKey=se,P.__webglTexture=J[se].texture}return X}function K(P,w,X){return Math.floor(Math.floor(P/X)/w)}function te(P,w,X,Q){const se=P.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,Q,w.data);else{se.sort((pe,we)=>pe.start-we.start);let Oe=0;for(let pe=1;pe<se.length;pe++){const we=se[Oe],Fe=se[pe],ke=we.start+we.count,be=K(Fe.start,w.width,4),Ve=K(we.start,w.width,4);Fe.start<=ke+1&&be===Ve&&K(Fe.start+Fe.count-1,w.width,4)===be?we.count=Math.max(we.count,Fe.start+Fe.count-we.start):(++Oe,se[Oe]=Fe)}se.length=Oe+1;const Se=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let pe=0,we=se.length;pe<we;pe++){const Fe=se[pe],ke=Math.floor(Fe.start/4),be=Math.ceil(Fe.count/4),Ve=ke%w.width,G=Math.floor(ke/w.width),Re=be,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Ve,G,Re,xe,X,Q,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function k(P,w,X){let Q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=i.TEXTURE_3D);const J=W(P,w),se=w.source;t.bindTexture(Q,P.__webglTexture,i.TEXTURE0+X);const Oe=n.get(se);if(se.version!==Oe.__version||J===!0){t.activeTexture(i.TEXTURE0+X);const Se=at.getPrimaries(at.workingColorSpace),Ue=w.colorSpace===Dn?null:at.getPrimaries(w.colorSpace),Ae=w.colorSpace===Dn||Se===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let pe=_(w.image,!1,s.maxTextureSize);pe=fe(w,pe);const we=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type);let ke=x(w.internalFormat,we,Fe,w.colorSpace,w.isVideoTexture);U(Q,w);let be;const Ve=w.mipmaps,G=w.isVideoTexture!==!0,Re=Oe.__version===void 0||J===!0,xe=se.dataReady,Pe=y(w,pe);if(w.isDepthTexture)ke=v(w.format===yi,w.type),Re&&(G?t.texStorage2D(i.TEXTURE_2D,1,ke,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ke,pe.width,pe.height,0,we,Fe,null));else if(w.isDataTexture)if(Ve.length>0){G&&Re&&t.texStorage2D(i.TEXTURE_2D,Pe,ke,Ve[0].width,Ve[0].height);for(let me=0,ce=Ve.length;me<ce;me++)be=Ve[me],G?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,we,Fe,be.data):t.texImage2D(i.TEXTURE_2D,me,ke,be.width,be.height,0,we,Fe,be.data);w.generateMipmaps=!1}else G?(Re&&t.texStorage2D(i.TEXTURE_2D,Pe,ke,pe.width,pe.height),xe&&te(w,pe,we,Fe)):t.texImage2D(i.TEXTURE_2D,0,ke,pe.width,pe.height,0,we,Fe,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){G&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ke,Ve[0].width,Ve[0].height,pe.depth);for(let me=0,ce=Ve.length;me<ce;me++)if(be=Ve[me],w.format!==En)if(we!==null)if(G){if(xe)if(w.layerUpdates.size>0){const Me=Kl(be.width,be.height,w.format,w.type);for(const ge of w.layerUpdates){const ht=be.data.subarray(ge*Me/be.data.BYTES_PER_ELEMENT,(ge+1)*Me/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,ge,be.width,be.height,1,we,ht)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,pe.depth,we,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ke,be.width,be.height,pe.depth,0,be.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,pe.depth,we,Fe,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ke,be.width,be.height,pe.depth,0,we,Fe,be.data)}else{G&&Re&&t.texStorage2D(i.TEXTURE_2D,Pe,ke,Ve[0].width,Ve[0].height);for(let me=0,ce=Ve.length;me<ce;me++)be=Ve[me],w.format!==En?we!==null?G?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,we,be.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ke,be.width,be.height,0,be.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,we,Fe,be.data):t.texImage2D(i.TEXTURE_2D,me,ke,be.width,be.height,0,we,Fe,be.data)}else if(w.isDataArrayTexture)if(G){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ke,pe.width,pe.height,pe.depth),xe)if(w.layerUpdates.size>0){const me=Kl(pe.width,pe.height,w.format,w.type);for(const ce of w.layerUpdates){const Me=pe.data.subarray(ce*me/pe.data.BYTES_PER_ELEMENT,(ce+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,pe.width,pe.height,1,we,Fe,Me)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,we,Fe,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,pe.width,pe.height,pe.depth,0,we,Fe,pe.data);else if(w.isData3DTexture)G?(Re&&t.texStorage3D(i.TEXTURE_3D,Pe,ke,pe.width,pe.height,pe.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,we,Fe,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ke,pe.width,pe.height,pe.depth,0,we,Fe,pe.data);else if(w.isFramebufferTexture){if(Re)if(G)t.texStorage2D(i.TEXTURE_2D,Pe,ke,pe.width,pe.height);else{let me=pe.width,ce=pe.height;for(let Me=0;Me<Pe;Me++)t.texImage2D(i.TEXTURE_2D,Me,ke,me,ce,0,we,Fe,null),me>>=1,ce>>=1}}else if(Ve.length>0){if(G&&Re){const me=ve(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Pe,ke,me.width,me.height)}for(let me=0,ce=Ve.length;me<ce;me++)be=Ve[me],G?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,we,Fe,be):t.texImage2D(i.TEXTURE_2D,me,ke,we,Fe,be);w.generateMipmaps=!1}else if(G){if(Re){const me=ve(pe);t.texStorage2D(i.TEXTURE_2D,Pe,ke,me.width,me.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Fe,pe)}else t.texImage2D(i.TEXTURE_2D,0,ke,we,Fe,pe);m(w)&&p(Q),Oe.__version=se.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ee(P,w,X){if(w.image.length!==6)return;const Q=W(P,w),J=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const se=n.get(J);if(J.version!==se.__version||Q===!0){t.activeTexture(i.TEXTURE0+X);const Oe=at.getPrimaries(at.workingColorSpace),Se=w.colorSpace===Dn?null:at.getPrimaries(w.colorSpace),Ue=w.colorSpace===Dn||Oe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ae=w.isCompressedTexture||w.image[0].isCompressedTexture,pe=w.image[0]&&w.image[0].isDataTexture,we=[];for(let ce=0;ce<6;ce++)!Ae&&!pe?we[ce]=_(w.image[ce],!0,s.maxCubemapSize):we[ce]=pe?w.image[ce].image:w.image[ce],we[ce]=fe(w,we[ce]);const Fe=we[0],ke=r.convert(w.format,w.colorSpace),be=r.convert(w.type),Ve=x(w.internalFormat,ke,be,w.colorSpace),G=w.isVideoTexture!==!0,Re=se.__version===void 0||Q===!0,xe=J.dataReady;let Pe=y(w,Fe);U(i.TEXTURE_CUBE_MAP,w);let me;if(Ae){G&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ve,Fe.width,Fe.height);for(let ce=0;ce<6;ce++){me=we[ce].mipmaps;for(let Me=0;Me<me.length;Me++){const ge=me[Me];w.format!==En?ke!==null?G?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,Ve,ge.width,ge.height,0,ge.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,ge.width,ge.height,ke,be,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,Ve,ge.width,ge.height,0,ke,be,ge.data)}}}else{if(me=w.mipmaps,G&&Re){me.length>0&&Pe++;const ce=ve(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ve,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(pe){G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,we[ce].width,we[ce].height,ke,be,we[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ve,we[ce].width,we[ce].height,0,ke,be,we[ce].data);for(let Me=0;Me<me.length;Me++){const ht=me[Me].image[ce].image;G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,ht.width,ht.height,ke,be,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,Ve,ht.width,ht.height,0,ke,be,ht.data)}}else{G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ke,be,we[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ve,ke,be,we[ce]);for(let Me=0;Me<me.length;Me++){const ge=me[Me];G?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,ke,be,ge.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,Ve,ke,be,ge.image[ce])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),se.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function le(P,w,X,Q,J,se){const Oe=r.convert(X.format,X.colorSpace),Se=r.convert(X.type),Ue=x(X.internalFormat,Oe,Se,X.colorSpace),Ae=n.get(w),pe=n.get(X);if(pe.__renderTarget=w,!Ae.__hasExternalTextures){const we=Math.max(1,w.width>>se),Fe=Math.max(1,w.height>>se);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,se,Ue,we,Fe,w.depth,0,Oe,Se,null):t.texImage2D(J,se,Ue,we,Fe,0,Oe,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,J,pe.__webglTexture,0,L(w)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,J,pe.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(P,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const Q=w.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,se=v(w.stencilBuffer,J),Oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L(w),se,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,L(w),se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,P)}else{const Q=w.textures;for(let J=0;J<Q.length;J++){const se=Q[J],Oe=r.convert(se.format,se.colorSpace),Se=r.convert(se.type),Ue=x(se.internalFormat,Oe,Se,se.colorSpace);ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L(w),Ue,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,L(w),Ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(P,w,X){const Q=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);if(J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Q){if(J.__webglInit===void 0&&(J.__webglInit=!0,w.depthTexture.addEventListener("dispose",S)),J.__webglTexture===void 0){J.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),U(i.TEXTURE_CUBE_MAP,w.depthTexture);const Ae=r.convert(w.depthTexture.format),pe=r.convert(w.depthTexture.type);let we;w.depthTexture.format===jn?we=i.DEPTH_COMPONENT24:w.depthTexture.format===yi&&(we=i.DEPTH24_STENCIL8);for(let Fe=0;Fe<6;Fe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,we,w.width,w.height,0,Ae,pe,null)}}else I(w.depthTexture,0);const se=J.__webglTexture,Oe=L(w),Se=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Ue=w.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===jn)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,Se,se,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,Se,se,0);else if(w.depthTexture.format===yi)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,Se,se,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,Se,se,0);else throw new Error("Unknown depthTexture format")}function He(P){const w=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=Q}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let Q=0;Q<6;Q++)_e(w.__webglFramebuffer[Q],P,Q);else{const Q=P.texture.mipmaps;Q&&Q.length>0?_e(w.__webglFramebuffer[0],P,0):_e(w.__webglFramebuffer,P,0)}else if(X){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=i.createRenderbuffer(),Ce(w.__webglDepthbuffer[Q],P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,se)}}else{const Q=P.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ce(w.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(P,w,X){const Q=n.get(P);w!==void 0&&le(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&He(P)}function Ye(P){const w=P.texture,X=n.get(P),Q=n.get(w);P.addEventListener("dispose",E);const J=P.textures,se=P.isWebGLCubeRenderTarget===!0,Oe=J.length>1;if(Oe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=w.version,o.memory.textures++),se){X.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[Se]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)X.__webglFramebuffer[Se][Ue]=i.createFramebuffer()}else X.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)X.__webglFramebuffer[Se]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Se=0,Ue=J.length;Se<Ue;Se++){const Ae=n.get(J[Se]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Se=0;Se<J.length;Se++){const Ue=J[Se];X.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Se]);const Ae=r.convert(Ue.format,Ue.colorSpace),pe=r.convert(Ue.type),we=x(Ue.internalFormat,Ae,pe,Ue.colorSpace,P.isXRRenderTarget===!0),Fe=L(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,we,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,X.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),U(i.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)le(X.__webglFramebuffer[Se][Ue],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue);else le(X.__webglFramebuffer[Se],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Se=0,Ue=J.length;Se<Ue;Se++){const Ae=J[Se],pe=n.get(Ae);let we=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,pe.__webglTexture),U(we,Ae),le(X.__webglFramebuffer,P,Ae,i.COLOR_ATTACHMENT0+Se,we,0),m(Ae)&&p(we)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,Q.__webglTexture),U(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)le(X.__webglFramebuffer[Ue],P,w,i.COLOR_ATTACHMENT0,Se,Ue);else le(X.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Se,0);m(w)&&p(Se),t.unbindTexture()}P.depthBuffer&&He(P)}function oe(P){const w=P.textures;for(let X=0,Q=w.length;X<Q;X++){const J=w[X];if(m(J)){const se=M(P),Oe=n.get(J).__webglTexture;t.bindTexture(se,Oe),p(se),t.unbindTexture()}}}const he=[],j=[];function de(P){if(P.samples>0){if(ye(P)===!1){const w=P.textures,X=P.width,Q=P.height;let J=i.COLOR_BUFFER_BIT;const se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(P),Se=w.length>1;if(Se)for(let Ae=0;Ae<w.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ue=P.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ae=0;Ae<w.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ae]);const pe=n.get(w[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,X,Q,0,0,X,Q,J,i.NEAREST),l===!0&&(he.length=0,j.length=0,he.push(i.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(he.push(se),j.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ae=0;Ae<w.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ae]);const pe=n.get(w[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function L(P){return Math.min(s.maxSamples,P.samples)}function ye(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ae(P){const w=o.render.frame;d.get(P)!==w&&(d.set(P,w),P.update())}function fe(P,w){const X=P.colorSpace,Q=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==wi&&X!==Dn&&(at.getTransfer(X)===pt?(Q!==En||J!==rn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",X)),w}function ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=I,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=q,this.rebindTextures=We,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ye,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function s_(i,e){function t(n,s=Dn){let r;const o=at.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===nu)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===En)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Xa)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===Er||n===Tr||n===Cr||n===Rr)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===$o||n===Qo||n===ea)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ta||n===na)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sa)return r.COMPRESSED_R11_EAC;if(n===ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===aa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===la||n===ca||n===ua||n===ha||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===Ma||n===ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===la)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===Aa||n===ba)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wa||n===Ea||n===Ta||n===Ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`;class a_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new xu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wt({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class l_ extends Ti{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new a_,p={},M=t.getContextAttributes();let x=null,v=null;const y=[],S=[],E=new ue;let C=null;const b=new Kt;b.viewport=new Mt;const A=new Kt;A.viewport=new Mt;const T=[b,A],D=new _f;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ee=y[k];return ee===void 0&&(ee=new mo,y[k]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(k){let ee=y[k];return ee===void 0&&(ee=new mo,y[k]=ee),ee.getGripSpace()},this.getHand=function(k){let ee=y[k];return ee===void 0&&(ee=new mo,y[k]=ee),ee.getHandSpace()};function I(k){const ee=S.indexOf(k.inputSource);if(ee===-1)return;const le=y[ee];le!==void 0&&(le.update(k.inputSource,k.frame,c||o),le.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let k=0;k<y.length;k++){const ee=S[k];ee!==null&&(S[k]=null,y[k].disconnect(ee))}N=null,B=null,m.reset();for(const k in p)delete p[k];e.setRenderTarget(x),f=null,u=null,h=null,s=null,v=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=M.stencil?yi:jn,Ce=M.stencil?ks:Nn);const He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(He),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Tn(u.textureWidth,u.textureHeight,{format:En,type:rn,depthTexture:new Vs(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const le={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Tn(f.framebufferWidth,f.framebufferHeight,{format:En,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(k){for(let ee=0;ee<k.removed.length;ee++){const le=k.removed[ee],Ce=S.indexOf(le);Ce>=0&&(S[Ce]=null,y[Ce].disconnect(le))}for(let ee=0;ee<k.added.length;ee++){const le=k.added[ee];let Ce=S.indexOf(le);if(Ce===-1){for(let He=0;He<y.length;He++)if(He>=S.length){S.push(le),Ce=He;break}else if(S[He]===null){S[He]=le,Ce=He;break}if(Ce===-1)break}const _e=y[Ce];_e&&_e.connect(le)}}const q=new H,Y=new H;function V(k,ee,le){q.setFromMatrixPosition(ee.matrixWorld),Y.setFromMatrixPosition(le.matrixWorld);const Ce=q.distanceTo(Y),_e=ee.projectionMatrix.elements,He=le.projectionMatrix.elements,We=_e[14]/(_e[10]-1),Ye=_e[14]/(_e[10]+1),oe=(_e[9]+1)/_e[5],he=(_e[9]-1)/_e[5],j=(_e[8]-1)/_e[0],de=(He[8]+1)/He[0],L=We*j,ye=We*de,ae=Ce/(-j+de),fe=ae*-j;if(ee.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(fe),k.translateZ(ae),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),_e[10]===-1)k.projectionMatrix.copy(ee.projectionMatrix),k.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const ve=We+ae,P=Ye+ae,w=L-fe,X=ye+(Ce-fe),Q=oe*Ye/P*ve,J=he*Ye/P*ve;k.projectionMatrix.makePerspective(w,X,Q,J,ve,P),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function O(k,ee){ee===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ee.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ee=k.near,le=k.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(le=m.depthFar)),D.near=A.near=b.near=ee,D.far=A.far=b.far=le,(N!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,B=D.far),D.layers.mask=k.layers.mask|6,b.layers.mask=D.layers.mask&3,A.layers.mask=D.layers.mask&5;const Ce=k.parent,_e=D.cameras;O(D,Ce);for(let He=0;He<_e.length;He++)O(_e[He],Ce);_e.length===2?V(D,b,A):D.projectionMatrix.copy(b.projectionMatrix),U(k,D,Ce)};function U(k,ee,le){le===null?k.matrix.copy(ee.matrixWorld):(k.matrix.copy(le.matrixWorld),k.matrix.invert(),k.matrix.multiply(ee.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ee.projectionMatrix),k.projectionMatrixInverse.copy(ee.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Gs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(k){return p[k]};let W=null;function K(k,ee){if(d=ee.getViewerPose(c||o),g=ee,d!==null){const le=d.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ce=!1;le.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let Ye=0;Ye<le.length;Ye++){const oe=le[Ye];let he=null;if(f!==null)he=f.getViewport(oe);else{const de=h.getViewSubImage(u,oe);he=de.viewport,Ye===0&&(e.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(v))}let j=T[Ye];j===void 0&&(j=new Kt,j.layers.enable(Ye),j.viewport=new Mt,T[Ye]=j),j.matrix.fromArray(oe.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(oe.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(he.x,he.y,he.width,he.height),Ye===0&&(D.matrix.copy(j.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(j)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Ye=h.getDepthInformation(le[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ye=0;Ye<le.length;Ye++){const oe=le[Ye].camera;if(oe){let he=p[oe];he||(he=new xu,p[oe]=he);const j=h.getCameraImage(oe);he.sourceTexture=j}}}}for(let le=0;le<y.length;le++){const Ce=S[le],_e=y[le];Ce!==null&&_e!==void 0&&_e.update(Ce,ee,c||o)}W&&W(k,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const te=new Lu;te.setAnimationLoop(K),this.setAnimationLoop=function(k){W=k},this.dispose=function(){}}}const gi=new an,c_=new st;function u_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,du(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(gi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function c(M,x){let v=s[M.id];v===void 0&&(g(M),v=d(M),s[M.id]=v,M.addEventListener("dispose",m));const y=x.program;n.updateUBOMapping(M,y);const S=e.render.frame;r[M.id]!==S&&(u(M),r[M.id]=S)}function d(M){const x=h();M.__bindingPointIndex=x;const v=i.createBuffer(),y=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=s[M.id],v=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,E=v.length;S<E;S++){const C=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,A=C.length;b<A;b++){const T=C[b];if(f(T,S,b,y)===!0){const D=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let B=0;for(let I=0;I<N.length;I++){const F=N[I],z=_(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+B,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,B),B+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,v,y){const S=M.value,E=x+"_"+v;if(y[E]===void 0)return typeof S=="number"||typeof S=="boolean"?y[E]=S:y[E]=S.clone(),!0;{const C=y[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return y[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(M){const x=M.uniforms;let v=0;const y=16;for(let E=0,C=x.length;E<C;E++){const b=Array.isArray(x[E])?x[E]:[x[E]];for(let A=0,T=b.length;A<T;A++){const D=b[A],N=Array.isArray(D.value)?D.value:[D.value];for(let B=0,I=N.length;B<I;B++){const F=N[B],z=_(F),q=v%y,Y=q%z.boundary,V=q+Y;v+=Y,V!==0&&y-V<z.storage&&(v+=y-V),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=z.storage}}}const S=v%y;return S>0&&(v+=y-S),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}const d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cn=null;function f_(){return Cn===null&&(Cn=new tl(d_,16,16,is,Fn),Cn.name="DFG_LUT",Cn.minFilter=It,Cn.magFilter=It,Cn.wrapS=Xn,Cn.wrapT=Xn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class p_{constructor(e={}){const{canvas:t=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const _=f,m=new Set([Za,Ya,qa]),p=new Set([rn,Nn,Bs,ks,Va,Wa]),M=new Uint32Array(4),x=new Int32Array(4);let v=null,y=null;const S=[],E=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let A=!1;this._outputColorSpace=Bt;let T=0,D=0,N=null,B=-1,I=null;const F=new Mt,z=new Mt;let q=null;const Y=new Ze(0);let V=0,O=t.width,U=t.height,W=1,K=null,te=null;const k=new Mt(0,0,O,U),ee=new Mt(0,0,O,U);let le=!1;const Ce=new nl;let _e=!1,He=!1;const We=new st,Ye=new H,oe=new Mt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function de(){return N===null?W:1}let L=n;function ye(R,Z){return t.getContext(R,Z)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ka}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",lt,!1),L===null){const Z="webgl2";if(L=ye(Z,R),L===null)throw ye(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw ot("WebGLRenderer: "+R.message),R}let ae,fe,ve,P,w,X,Q,J,se,Oe,Se,Ue,Ae,pe,we,Fe,ke,be,Ve,G,Re,xe,Pe,me;function ce(){ae=new f0(L),ae.init(),xe=new s_(L,ae),fe=new s0(L,ae,e,xe),ve=new n_(L,ae),fe.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),P=new g0(L),w=new Hg,X=new i_(L,ae,ve,w,fe,xe,P),Q=new o0(b),J=new d0(b),se=new Mf(L),Pe=new n0(L,se),Oe=new p0(L,se,P,Pe),Se=new v0(L,Oe,se,P),Ve=new _0(L,fe,X),Fe=new r0(w),Ue=new zg(b,Q,J,ae,fe,Pe,Fe),Ae=new u_(b,w),pe=new Vg,we=new jg(ae),be=new t0(b,Q,J,ve,Se,g,l),ke=new e_(b,Se,fe),me=new h_(L,P,fe,ve),G=new i0(L,ae,P),Re=new m0(L,ae,P),P.programs=Ue.programs,b.capabilities=fe,b.extensions=ae,b.properties=w,b.renderLists=pe,b.shadowMap=ke,b.state=ve,b.info=P}ce(),_!==rn&&(C=new M0(_,t.width,t.height,s,r));const Me=new l_(b,L);this.xr=Me,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(O,U,!1))},this.getSize=function(R){return R.set(O,U)},this.setSize=function(R,Z,ie=!0){if(Me.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,U=Z,t.width=Math.floor(R*W),t.height=Math.floor(Z*W),ie===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(O*W,U*W).floor()},this.setDrawingBufferSize=function(R,Z,ie){O=R,U=Z,W=ie,t.width=Math.floor(R*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,R,Z)},this.setEffects=function(R){if(_===rn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Z=0;Z<R.length;Z++)if(R[Z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(k)},this.setViewport=function(R,Z,ie,ne){R.isVector4?k.set(R.x,R.y,R.z,R.w):k.set(R,Z,ie,ne),ve.viewport(F.copy(k).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,Z,ie,ne){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,Z,ie,ne),ve.scissor(z.copy(ee).multiplyScalar(W).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){ve.setScissorTest(le=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,ie=!0){let ne=0;if(R){let $=!1;if(N!==null){const Te=N.texture.format;$=m.has(Te)}if($){const Te=N.texture.type,Ne=p.has(Te),Ie=be.getClearColor(),Be=be.getClearAlpha(),Ge=Ie.r,je=Ie.g,Xe=Ie.b;Ne?(M[0]=Ge,M[1]=je,M[2]=Xe,M[3]=Be,L.clearBufferuiv(L.COLOR,0,M)):(x[0]=Ge,x[1]=je,x[2]=Xe,x[3]=Be,L.clearBufferiv(L.COLOR,0,x))}else ne|=L.COLOR_BUFFER_BIT}Z&&(ne|=L.DEPTH_BUFFER_BIT),ie&&(ne|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),be.dispose(),pe.dispose(),we.dispose(),w.dispose(),Q.dispose(),J.dispose(),Se.dispose(),Pe.dispose(),me.dispose(),Ue.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",ze),Me.removeEventListener("sessionend",De),nt.stop()};function ge(R){R.preventDefault(),xl("WebGLRenderer: Context Lost."),A=!0}function ht(){xl("WebGLRenderer: Context Restored."),A=!1;const R=P.autoReset,Z=ke.enabled,ie=ke.autoUpdate,ne=ke.needsUpdate,$=ke.type;ce(),P.autoReset=R,ke.enabled=Z,ke.autoUpdate=ie,ke.needsUpdate=ne,ke.type=$}function lt(R){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Jt(R){const Z=R.target;Z.removeEventListener("dispose",Jt),mn(Z)}function mn(R){Pi(R),w.remove(R)}function Pi(R){const Z=w.get(R).programs;Z!==void 0&&(Z.forEach(function(ie){Ue.releaseProgram(ie)}),R.isShaderMaterial&&Ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ie,ne,$,Te){Z===null&&(Z=he);const Ne=$.isMesh&&$.matrixWorld.determinant()<0,Ie=Je(R,Z,ie,ne,$);ve.setMaterial(ne,Ne);let Be=ie.index,Ge=1;if(ne.wireframe===!0){if(Be=Oe.getWireframeAttribute(ie),Be===void 0)return;Ge=2}const je=ie.drawRange,Xe=ie.attributes.position;let it=je.start*Ge,mt=(je.start+je.count)*Ge;Te!==null&&(it=Math.max(it,Te.start*Ge),mt=Math.min(mt,(Te.start+Te.count)*Ge)),Be!==null?(it=Math.max(it,0),mt=Math.min(mt,Be.count)):Xe!=null&&(it=Math.max(it,0),mt=Math.min(mt,Xe.count));const At=mt-it;if(At<0||At===1/0)return;Pe.setup($,ne,Ie,ie,Be);let bt,vt=G;if(Be!==null&&(bt=se.get(Be),vt=Re,vt.setIndex(bt)),$.isMesh)ne.wireframe===!0?(ve.setLineWidth(ne.wireframeLinewidth*de()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if($.isLine){let qe=ne.linewidth;qe===void 0&&(qe=1),ve.setLineWidth(qe*de()),$.isLineSegments?vt.setMode(L.LINES):$.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else $.isPoints?vt.setMode(L.POINTS):$.isSprite&&vt.setMode(L.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Hs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))vt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const qe=$._multiDrawStarts,ft=$._multiDrawCounts,ut=$._multiDrawCount,en=Be?se.get(Be).bytesPerElement:1,Li=w.get(ne).currentProgram.getUniforms();for(let tn=0;tn<ut;tn++)Li.setValue(L,"_gl_DrawID",tn),vt.render(qe[tn]/en,ft[tn])}else if($.isInstancedMesh)vt.renderInstances(it,At,$.count);else if(ie.isInstancedBufferGeometry){const qe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ft=Math.min(ie.instanceCount,qe);vt.renderInstances(it,At,ft)}else vt.render(it,At)};function ci(R,Z,ie){R.transparent===!0&&R.side===An&&R.forceSinglePass===!1?(R.side=Vt,R.needsUpdate=!0,gn(R,Z,ie),R.side=ri,R.needsUpdate=!0,gn(R,Z,ie),R.side=An):gn(R,Z,ie)}this.compile=function(R,Z,ie=null){ie===null&&(ie=R),y=we.get(ie),y.init(Z),E.push(y),ie.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==ie&&R.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ne=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Te=$.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){const Ie=Te[Ne];ci(Ie,ie,$),ne.add(Ie)}else ci(Te,ie,$),ne.add(Te)}),y=E.pop(),ne},this.compileAsync=function(R,Z,ie=null){const ne=this.compile(R,Z,ie);return new Promise($=>{function Te(){if(ne.forEach(function(Ne){w.get(Ne).currentProgram.isReady()&&ne.delete(Ne)}),ne.size===0){$(R);return}setTimeout(Te,10)}ae.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let re=null;function Ee(R){re&&re(R)}function ze(){nt.stop()}function De(){nt.start()}const nt=new Lu;nt.setAnimationLoop(Ee),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(R){re=R,Me.setAnimationLoop(R),R===null?nt.stop():nt.start()},Me.addEventListener("sessionstart",ze),Me.addEventListener("sessionend",De),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;const ie=Me.enabled===!0&&Me.isPresenting===!0,ne=C!==null&&(N===null||ie)&&C.begin(b,N);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Z),Z=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,Z,N),y=we.get(R,E.length),y.init(Z),E.push(y),We.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ce.setFromProjectionMatrix(We,In,Z.reversedDepth),He=this.localClippingEnabled,_e=Fe.init(this.clippingPlanes,He),v=pe.get(R,S.length),v.init(),S.push(v),Me.enabled===!0&&Me.isPresenting===!0){const Ne=b.xr.getDepthSensingMesh();Ne!==null&&ct(Ne,Z,-1/0,b.sortObjects)}ct(R,Z,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(K,te),j=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,j&&be.addToRenderList(v,R),this.info.render.frame++,_e===!0&&Fe.beginShadows();const $=y.state.shadowsArray;if(ke.render($,R,Z),_e===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ne&&C.hasRenderPass())===!1){const Ne=v.opaque,Ie=v.transmissive;if(y.setupLights(),Z.isArrayCamera){const Be=Z.cameras;if(Ie.length>0)for(let Ge=0,je=Be.length;Ge<je;Ge++){const Xe=Be[Ge];$t(Ne,Ie,R,Xe)}j&&be.render(R);for(let Ge=0,je=Be.length;Ge<je;Ge++){const Xe=Be[Ge];qt(v,R,Xe,Xe.viewport)}}else Ie.length>0&&$t(Ne,Ie,R,Z),j&&be.render(R),qt(v,R,Z)}N!==null&&D===0&&(X.updateMultisampleRenderTarget(N),X.updateRenderTargetMipmap(N)),ne&&C.end(b),R.isScene===!0&&R.onAfterRender(b,R,Z),Pe.resetDefaultState(),B=-1,I=null,E.pop(),E.length>0?(y=E[E.length-1],_e===!0&&Fe.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function ct(R,Z,ie,ne){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ce.intersectsSprite(R)){ne&&oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(We);const Ne=Se.update(R),Ie=R.material;Ie.visible&&v.push(R,Ne,Ie,ie,oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ce.intersectsObject(R))){const Ne=Se.update(R),Ie=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),oe.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),oe.copy(Ne.boundingSphere.center)),oe.applyMatrix4(R.matrixWorld).applyMatrix4(We)),Array.isArray(Ie)){const Be=Ne.groups;for(let Ge=0,je=Be.length;Ge<je;Ge++){const Xe=Be[Ge],it=Ie[Xe.materialIndex];it&&it.visible&&v.push(R,Ne,it,ie,oe.z,Xe)}}else Ie.visible&&v.push(R,Ne,Ie,ie,oe.z,null)}}const Te=R.children;for(let Ne=0,Ie=Te.length;Ne<Ie;Ne++)ct(Te[Ne],Z,ie,ne)}function qt(R,Z,ie,ne){const{opaque:$,transmissive:Te,transparent:Ne}=R;y.setupLightsView(ie),_e===!0&&Fe.setGlobalState(b.clippingPlanes,ie),ne&&ve.viewport(F.copy(ne)),$.length>0&&dt($,Z,ie),Te.length>0&&dt(Te,Z,ie),Ne.length>0&&dt(Ne,Z,ie),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function $t(R,Z,ie,ne){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ne.id]===void 0){const it=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ne.id]=new Tn(1,1,{generateMipmaps:!0,type:it?Fn:rn,minFilter:Mi,samples:fe.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace})}const Te=y.state.transmissionRenderTarget[ne.id],Ne=ne.viewport||F;Te.setSize(Ne.z*b.transmissionResolutionScale,Ne.w*b.transmissionResolutionScale);const Ie=b.getRenderTarget(),Be=b.getActiveCubeFace(),Ge=b.getActiveMipmapLevel();b.setRenderTarget(Te),b.getClearColor(Y),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),j&&be.render(ie);const je=b.toneMapping;b.toneMapping=Un;const Xe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),y.setupLightsView(ne),_e===!0&&Fe.setGlobalState(b.clippingPlanes,ne),dt(R,ie,ne),X.updateMultisampleRenderTarget(Te),X.updateRenderTargetMipmap(Te),ae.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,At=Z.length;mt<At;mt++){const bt=Z[mt],{object:vt,geometry:qe,material:ft,group:ut}=bt;if(ft.side===An&&vt.layers.test(ne.layers)){const en=ft.side;ft.side=Vt,ft.needsUpdate=!0,Qt(vt,ie,ne,qe,ft,ut),ft.side=en,ft.needsUpdate=!0,it=!0}}it===!0&&(X.updateMultisampleRenderTarget(Te),X.updateRenderTargetMipmap(Te))}b.setRenderTarget(Ie,Be,Ge),b.setClearColor(Y,V),Xe!==void 0&&(ne.viewport=Xe),b.toneMapping=je}function dt(R,Z,ie){const ne=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,Te=R.length;$<Te;$++){const Ne=R[$],{object:Ie,geometry:Be,group:Ge}=Ne;let je=Ne.material;je.allowOverride===!0&&ne!==null&&(je=ne),Ie.layers.test(ie.layers)&&Qt(Ie,Z,ie,Be,je,Ge)}}function Qt(R,Z,ie,ne,$,Te){R.onBeforeRender(b,Z,ie,ne,$,Te),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(b,Z,ie,ne,R,Te),$.transparent===!0&&$.side===An&&$.forceSinglePass===!1?($.side=Vt,$.needsUpdate=!0,b.renderBufferDirect(ie,Z,ne,$,R,Te),$.side=ri,$.needsUpdate=!0,b.renderBufferDirect(ie,Z,ne,$,R,Te),$.side=An):b.renderBufferDirect(ie,Z,ne,$,R,Te),R.onAfterRender(b,Z,ie,ne,$,Te)}function gn(R,Z,ie){Z.isScene!==!0&&(Z=he);const ne=w.get(R),$=y.state.lights,Te=y.state.shadowsArray,Ne=$.state.version,Ie=Ue.getParameters(R,$.state,Te,Z,ie),Be=Ue.getProgramCacheKey(Ie);let Ge=ne.programs;ne.environment=R.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(R.isMeshStandardMaterial?J:Q).get(R.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Jt),Ge=new Map,ne.programs=Ge);let je=Ge.get(Be);if(je!==void 0){if(ne.currentProgram===je&&ne.lightsStateVersion===Ne)return ln(R,Ie),je}else Ie.uniforms=Ue.getUniforms(R),R.onBeforeCompile(Ie,b),je=Ue.acquireProgram(Ie,Be),Ge.set(Be,je),ne.uniforms=Ie.uniforms;const Xe=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=Fe.uniform),ln(R,Ie),ne.needsLights=Bn(R),ne.lightsStateVersion=Ne,ne.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.lightProbe.value=$.state.probe,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.directionalShadowMap.value=$.state.directionalShadowMap,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotShadowMap.value=$.state.spotShadowMap,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMap.value=$.state.pointShadowMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),ne.currentProgram=je,ne.uniformsList=null,je}function cs(R){if(R.uniformsList===null){const Z=R.currentProgram.getUniforms();R.uniformsList=Pr.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function ln(R,Z){const ie=w.get(R);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function Je(R,Z,ie,ne,$){Z.isScene!==!0&&(Z=he),X.resetTextureUnits();const Te=Z.fog,Ne=ne.isMeshStandardMaterial?Z.environment:null,Ie=N===null?b.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:wi,Be=(ne.isMeshStandardMaterial?J:Q).get(ne.envMap||Ne),Ge=ne.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,je=!!ie.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Xe=!!ie.morphAttributes.position,it=!!ie.morphAttributes.normal,mt=!!ie.morphAttributes.color;let At=Un;ne.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(At=b.toneMapping);const bt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,vt=bt!==void 0?bt.length:0,qe=w.get(ne),ft=y.state.lights;if(_e===!0&&(He===!0||R!==I)){const kt=R===I&&ne.id===B;Fe.setState(ne,R,kt)}let ut=!1;ne.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==ft.state.version||qe.outputColorSpace!==Ie||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isBatchedMesh&&qe.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&qe.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qe.instancingMorph===!1&&$.morphTexture!==null||qe.envMap!==Be||ne.fog===!0&&qe.fog!==Te||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Fe.numPlanes||qe.numIntersection!==Fe.numIntersection)||qe.vertexAlphas!==Ge||qe.vertexTangents!==je||qe.morphTargets!==Xe||qe.morphNormals!==it||qe.morphColors!==mt||qe.toneMapping!==At||qe.morphTargetsCount!==vt)&&(ut=!0):(ut=!0,qe.__version=ne.version);let en=qe.currentProgram;ut===!0&&(en=gn(ne,Z,$));let Li=!1,tn=!1,hs=!1;const xt=en.getUniforms(),Yt=qe.uniforms;if(ve.useProgram(en.program)&&(Li=!0,tn=!0,hs=!0),ne.id!==B&&(B=ne.id,tn=!0),Li||I!==R){ve.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(L,"projectionMatrix",R.projectionMatrix),xt.setValue(L,"viewMatrix",R.matrixWorldInverse);const Zt=xt.map.cameraPosition;Zt!==void 0&&Zt.setValue(L,Ye.setFromMatrixPosition(R.matrixWorld)),fe.logarithmicDepthBuffer&&xt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&xt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,tn=!0,hs=!0)}if(qe.needsLights&&(ft.state.directionalShadowMap.length>0&&xt.setValue(L,"directionalShadowMap",ft.state.directionalShadowMap,X),ft.state.spotShadowMap.length>0&&xt.setValue(L,"spotShadowMap",ft.state.spotShadowMap,X),ft.state.pointShadowMap.length>0&&xt.setValue(L,"pointShadowMap",ft.state.pointShadowMap,X)),$.isSkinnedMesh){xt.setOptional(L,$,"bindMatrix"),xt.setOptional(L,$,"bindMatrixInverse");const kt=$.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),xt.setValue(L,"boneTexture",kt.boneTexture,X))}$.isBatchedMesh&&(xt.setOptional(L,$,"batchingTexture"),xt.setValue(L,"batchingTexture",$._matricesTexture,X),xt.setOptional(L,$,"batchingIdTexture"),xt.setValue(L,"batchingIdTexture",$._indirectTexture,X),xt.setOptional(L,$,"batchingColorTexture"),$._colorsTexture!==null&&xt.setValue(L,"batchingColorTexture",$._colorsTexture,X));const cn=ie.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Ve.update($,ie,en),(tn||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,xt.setValue(L,"receiveShadow",$.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Yt.envMap.value=Be,Yt.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Z.environment!==null&&(Yt.envMapIntensity.value=Z.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=f_()),tn&&(xt.setValue(L,"toneMappingExposure",b.toneMappingExposure),qe.needsLights&&_n(Yt,hs),Te&&ne.fog===!0&&Ae.refreshFogUniforms(Yt,Te),Ae.refreshMaterialUniforms(Yt,ne,W,U,y.state.transmissionRenderTarget[R.id]),Pr.upload(L,cs(qe),Yt,X)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Pr.upload(L,cs(qe),Yt,X),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&xt.setValue(L,"center",$.center),xt.setValue(L,"modelViewMatrix",$.modelViewMatrix),xt.setValue(L,"normalMatrix",$.normalMatrix),xt.setValue(L,"modelMatrix",$.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const kt=ne.uniformsGroups;for(let Zt=0,qr=kt.length;Zt<qr;Zt++){const ui=kt[Zt];me.update(ui,en),me.bind(ui,en)}}return en}function _n(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Bn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(R,Z,ie){const ne=w.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),w.get(R.texture).__webglTexture=Z,w.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ie,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){const ie=w.get(R);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0};const us=L.createFramebuffer();this.setRenderTarget=function(R,Z=0,ie=0){N=R,T=Z,D=ie;let ne=null,$=!1,Te=!1;if(R){const Ie=w.get(R);if(Ie.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(L.FRAMEBUFFER,Ie.__webglFramebuffer),F.copy(R.viewport),z.copy(R.scissor),q=R.scissorTest,ve.viewport(F),ve.scissor(z),ve.setScissorTest(q),B=-1;return}else if(Ie.__webglFramebuffer===void 0)X.setupRenderTarget(R);else if(Ie.__hasExternalTextures)X.rebindTextures(R,w.get(R.texture).__webglTexture,w.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const je=R.depthTexture;if(Ie.__boundDepthTexture!==je){if(je!==null&&w.has(je)&&(R.width!==je.image.width||R.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Te=!0);const Ge=w.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[Z])?ne=Ge[Z][ie]:ne=Ge[Z],$=!0):R.samples>0&&X.useMultisampledRTT(R)===!1?ne=w.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?ne=Ge[ie]:ne=Ge,F.copy(R.viewport),z.copy(R.scissor),q=R.scissorTest}else F.copy(k).multiplyScalar(W).floor(),z.copy(ee).multiplyScalar(W).floor(),q=le;if(ie!==0&&(ne=us),ve.bindFramebuffer(L.FRAMEBUFFER,ne)&&ve.drawBuffers(R,ne),ve.viewport(F),ve.scissor(z),ve.setScissorTest(q),$){const Ie=w.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ie.__webglTexture,ie)}else if(Te){const Ie=Z;for(let Be=0;Be<R.textures.length;Be++){const Ge=w.get(R.textures[Be]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,ie,Ie)}}else if(R!==null&&ie!==0){const Ie=w.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ie.__webglTexture,ie)}B=-1},this.readRenderTargetPixels=function(R,Z,ie,ne,$,Te,Ne,Ie=0){if(!(R&&R.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=w.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be){ve.bindFramebuffer(L.FRAMEBUFFER,Be);try{const Ge=R.textures[Ie],je=Ge.format,Xe=Ge.type;if(!fe.textureFormatReadable(je)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Xe)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-ne&&ie>=0&&ie<=R.height-$&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ie),L.readPixels(Z,ie,ne,$,xe.convert(je),xe.convert(Xe),Te))}finally{const Ge=N!==null?w.get(N).__webglFramebuffer:null;ve.bindFramebuffer(L.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,Z,ie,ne,$,Te,Ne,Ie=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=w.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be)if(Z>=0&&Z<=R.width-ne&&ie>=0&&ie<=R.height-$){ve.bindFramebuffer(L.FRAMEBUFFER,Be);const Ge=R.textures[Ie],je=Ge.format,Xe=Ge.type;if(!fe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,Te.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ie),L.readPixels(Z,ie,ne,$,xe.convert(je),xe.convert(Xe),0);const mt=N!==null?w.get(N).__webglFramebuffer:null;ve.bindFramebuffer(L.FRAMEBUFFER,mt);const At=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Dh(L,At,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Te),L.deleteBuffer(it),L.deleteSync(At),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,ie=0){const ne=Math.pow(2,-ie),$=Math.floor(R.image.width*ne),Te=Math.floor(R.image.height*ne),Ne=Z!==null?Z.x:0,Ie=Z!==null?Z.y:0;X.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,ie,0,0,Ne,Ie,$,Te),ve.unbindTexture()};const kn=L.createFramebuffer(),Ju=L.createFramebuffer();this.copyTextureToTexture=function(R,Z,ie=null,ne=null,$=0,Te=null){Te===null&&($!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=$,$=0):Te=0);let Ne,Ie,Be,Ge,je,Xe,it,mt,At;const bt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(ie!==null)Ne=ie.max.x-ie.min.x,Ie=ie.max.y-ie.min.y,Be=ie.isBox3?ie.max.z-ie.min.z:1,Ge=ie.min.x,je=ie.min.y,Xe=ie.isBox3?ie.min.z:0;else{const cn=Math.pow(2,-$);Ne=Math.floor(bt.width*cn),Ie=Math.floor(bt.height*cn),R.isDataArrayTexture?Be=bt.depth:R.isData3DTexture?Be=Math.floor(bt.depth*cn):Be=1,Ge=0,je=0,Xe=0}ne!==null?(it=ne.x,mt=ne.y,At=ne.z):(it=0,mt=0,At=0);const vt=xe.convert(Z.format),qe=xe.convert(Z.type);let ft;Z.isData3DTexture?(X.setTexture3D(Z,0),ft=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(X.setTexture2DArray(Z,0),ft=L.TEXTURE_2D_ARRAY):(X.setTexture2D(Z,0),ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);const ut=L.getParameter(L.UNPACK_ROW_LENGTH),en=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Li=L.getParameter(L.UNPACK_SKIP_PIXELS),tn=L.getParameter(L.UNPACK_SKIP_ROWS),hs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ge),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);const xt=R.isDataArrayTexture||R.isData3DTexture,Yt=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){const cn=w.get(R),kt=w.get(Z),Zt=w.get(cn.__renderTarget),qr=w.get(kt.__renderTarget);ve.bindFramebuffer(L.READ_FRAMEBUFFER,Zt.__webglFramebuffer),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let ui=0;ui<Be;ui++)xt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,w.get(R).__webglTexture,$,Xe+ui),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,w.get(Z).__webglTexture,Te,At+ui)),L.blitFramebuffer(Ge,je,Ne,Ie,it,mt,Ne,Ie,L.DEPTH_BUFFER_BIT,L.NEAREST);ve.bindFramebuffer(L.READ_FRAMEBUFFER,null),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||w.has(R)){const cn=w.get(R),kt=w.get(Z);ve.bindFramebuffer(L.READ_FRAMEBUFFER,kn),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ju);for(let Zt=0;Zt<Be;Zt++)xt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,cn.__webglTexture,$,Xe+Zt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,cn.__webglTexture,$),Yt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.__webglTexture,Te,At+Zt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kt.__webglTexture,Te),$!==0?L.blitFramebuffer(Ge,je,Ne,Ie,it,mt,Ne,Ie,L.COLOR_BUFFER_BIT,L.NEAREST):Yt?L.copyTexSubImage3D(ft,Te,it,mt,At+Zt,Ge,je,Ne,Ie):L.copyTexSubImage2D(ft,Te,it,mt,Ge,je,Ne,Ie);ve.bindFramebuffer(L.READ_FRAMEBUFFER,null),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Yt?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(ft,Te,it,mt,At,Ne,Ie,Be,vt,qe,bt.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(ft,Te,it,mt,At,Ne,Ie,Be,vt,bt.data):L.texSubImage3D(ft,Te,it,mt,At,Ne,Ie,Be,vt,qe,bt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Te,it,mt,Ne,Ie,vt,qe,bt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Te,it,mt,bt.width,bt.height,vt,bt.data):L.texSubImage2D(L.TEXTURE_2D,Te,it,mt,Ne,Ie,vt,qe,bt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,en),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Li),L.pixelStorei(L.UNPACK_SKIP_ROWS,tn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,hs),Te===0&&Z.generateMipmaps&&L.generateMipmap(ft),ve.unbindTexture()},this.initRenderTarget=function(R){w.get(R).__webglFramebuffer===void 0&&X.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?X.setTextureCube(R,0):R.isData3DTexture?X.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?X.setTexture2DArray(R,0):X.setTexture2D(R,0),ve.unbindTexture()},this.resetState=function(){T=0,D=0,N=null,ve.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class Wr extends $e{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;const n=this,s=t.color!==void 0?new Ze(t.color):new Ze(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||Wr.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,d=new Pn,h=new H,u=new H,f=new H,g=new st,_=new H(0,0,-1),m=new Mt,p=new H,M=new H,x=new Mt,v=new st,y=this.camera,S=new Tn(r,o,{samples:c,type:Fn}),E=new Wt({name:l.name!==void 0?l.name:"unspecified",uniforms:fu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=S.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=v,this.material=E,this.onBeforeRender=function(C,b,A){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(A.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(u,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(u),g.extractRotation(A.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),M.subVectors(u,_),M.reflect(h).negate(),M.add(u),y.position.copy(p),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(h),y.lookAt(M),y.far=A.far,y.updateMatrixWorld(),y.projectionMatrix.copy(A.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(y.projectionMatrix),v.multiply(y.matrixWorldInverse),v.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(y.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const D=y.projectionMatrix;x.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],x.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],x.z=-1,x.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(x)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,n.visible=!1;const N=C.getRenderTarget(),B=C.xr.enabled,I=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(b,y),C.xr.enabled=B,C.shadowMap.autoUpdate=I,C.setRenderTarget(N);const F=A.viewport;F!==void 0&&C.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}}Wr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function m_(i){i.traverse(a=>a.layers.enable(1));const e=new Wr(new Xt(120,120),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.001,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:new st},color:{value:new Ze}},vertexShader:`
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
        }`}});e.camera.layers.set(1);const t=e.material;t.transparent=!0,t.depthWrite=!1,e.rotation.x=-Math.PI/2,e.renderOrder=-2;const n=e.onBeforeRender.bind(e),s=new st,r=new st;let o=!0;return e.onBeforeRender=(...a)=>{const l=a[2];!o&&s.equals(l.matrixWorld)&&r.equals(l.projectionMatrix)||(n(...a),s.copy(l.matrixWorld),r.copy(l.projectionMatrix),o=!1)},{mirror:e,invalidate(){o=!0}}}const xc=`varying float energy,seed,note,tilt;\r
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
`,Mc=`uniform float time,aspect,pixelRatio,layer,variants;\r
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
`,Ms=[[1668818,6600182],[166097,5227511],[38823,5099745],[31083,5093036],[3706428,8505220],[6856504,11457921],[11514923,14477173],[16498733,16773494],[16752640,16766287],[16088064,16758605],[15092249,16747109],[13840175,15037299],[12720219,15753874],[8069026,12216520],[5320104,9795021],[3162015,7964363]].map(i=>i.map(e=>new Ze(e)));function g_(i){const e={value:1},t={value:0},n={value:1},s={value:1},r={value:new st},o={value:0},a={value:0},l={value:Array.from({length:4},()=>new H(0,0,-10))};let c=0,d=0,h=1;function u(S,E,C){for(const b of f)b.fromLight.copy(b.lightHue.value),b.fromDark.copy(b.darkHue.value);if(d=(d+5)%Ms.length,h=C?1:0,C){g(0);return}l.value[c].set(S,E,a.value),c=(c+1)%l.value.length}const f=[0,12].map(S=>({offset:S,lightHue:{value:new Ze},darkHue:{value:new Ze},fromLight:new Ze,fromDark:new Ze}));function g(S){a.value+=S;const E=a.value/24+d;h=Math.min(1,h+S/1.6);const C=1-_t.smoothstep(h,0,1),b=_t.smoothstep(E%1,0,1);for(const{offset:A,lightHue:T,darkHue:D,fromLight:N,fromDark:B}of f){const I=(Math.floor(E)+A)%Ms.length,F=Ms[I],z=Ms[(I+1)%Ms.length];T.value.lerpColors(F[0],z[0],b).convertLinearToSRGB().lerp(N,C),D.value.lerpColors(F[1],z[1],b).convertLinearToSRGB().lerp(B,C)}}g(0);const _=new ii,m=Math.random,p=74,M=new hf().load(new URL("/ipod/assets/music-notes-B852g1zj.png",import.meta.url).href,i,void 0,i);M.flipY=!1;const x=Math.floor(m()*p);for(let S=0;S<2;S++){const E=S===0?4800:3200,C=S===0?8:6,b=new Float32Array((E+C)*3),A=new Float32Array(E+C);for(let te=0;te<E+C;te++){b[te*3]=te<E?m():(te-E+.35*S)/C;const k=Math.floor(m()*18);b[te*3+1]=(k+.5+(m()-.5)*.65)/18,b[te*3+2]=m(),te>=E&&(A[te]=1+(x+(te-E)*17+S*9)%p)}const T=new Tt;T.setAttribute("position",new pn(b.subarray(0,E*3),3));const D=new Wt({transparent:!0,depthWrite:!1,uniforms:{time:t,aspect:n,viewportHeight:s,rotation:r,theme:o,noteAtlas:{value:M},variants:{value:p},pixelRatio:e,layer:{value:S},clock:a,impacts:l,lightHue:f[S].lightHue,darkHue:f[S].darkHue,bend:{value:new Mt(m()*6.28,m()*6.28,1.1+m()*.8,1.9+m()*.9)}},vertexShader:Mc,fragmentShader:xc}),N=new Sd(T,D);N.frustumCulled=!1,N.renderOrder=-100+S,_.add(N);const B=new Xt(1,1,128,16).translate(.5,.5,0),I=new Wt({uniforms:D.uniforms,defines:{WATER_SURFACE:1},vertexShader:Mc,fragmentShader:xc,side:An,forceSinglePass:!0,transparent:!0,depthWrite:!1}),F=new $e(B,I);F.frustumCulled=!1,F.renderOrder=-102+S,_.add(F);const z=[],q=[],Y=[],V=[];for(let te=0;te<C;te++){const k=E+te;for(const[le,Ce]of[[-1,-1],[1,-1],[1,1],[-1,1]])z.push(b[k*3],b[k*3+1],b[k*3+2]),q.push(le,Ce),Y.push(A[k]);const ee=te*4;V.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}const O=new Tt;O.setAttribute("position",new rt(z,3)),O.setAttribute("corner",new rt(q,2)),O.setAttribute("glyph",new rt(Y,1)),O.setIndex(V);const U=f[1-S],W=new Wt({uniforms:{...D.uniforms,lightHue:U.lightHue,darkHue:U.darkHue},defines:{NOTE_QUAD:1},vertexShader:D.vertexShader,fragmentShader:D.fragmentShader,transparent:!0,depthWrite:!1}),K=new $e(O,W);K.frustumCulled=!1,K.renderOrder=-90+S,_.add(K)}const v=new Ze;function y(S){const{lightHue:E,darkHue:C}=f[S];return"#"+v.lerpColors(E.value,C.value,o.value).getHexString(wi)}return{group:_,time:t,aspect:n,viewportHeight:s,pixelRatio:e,theme:o,rotation:r,advance:g,ripple:u,displayHue:y}}class __{position;touched=!1;lastScroll=0;direction=0;velocity=0;lift(){this.touched=!1}reset(){this.position=void 0,this.direction=this.velocity=0,this.lift()}sample(e,t){const n=(Math.round(e*48/Math.PI)+120)%96,s=Math.round(t*1e3),r=s-this.lastScroll;if(!this.touched&&r>15e4&&this.reset(),this.touched=!0,this.position===void 0)return this.position=n,0;let o=n-this.position;if(o>48&&(o-=96),o<-48&&(o+=96),Math.abs(o)<4)return 0;const a=Math.sign(o),l=r>0?Math.floor(1e6*Math.abs(o)/r):0,c=Math.floor(l*360/96);this.velocity=Math.min(16777215,Math.floor((15*this.velocity+c)/16)),(a!==this.direction||r>25e4)&&(this.velocity=0),this.direction=a,this.position=n,this.lastScroll=s;const d=Math.floor(65536/270)*this.velocity>>>12,h=Math.imul(d,d),u=Math.imul(h,h)+32768>>>16;return a*Math.max(1,u)}}function v_(i,e,t,n){const{wheel:s,model:r}=t,o=new Pu,a=new st,l=new Zs,c=new ue,d=new H,h=new Pn(new H(0,0,1),-s.z);function u(U,W){return c.set((U.clientX-W.left)/W.width*2-1,1-(U.clientY-W.top)/W.height*2),o.setFromCamera(c,e),l.copy(o.ray).applyMatrix4(a),l.direction.z>=0||!l.intersectPlane(h,d)?!1:(d.y-=s.y,!0)}let f=null,g=!1,_=!1,m=null;const p=new __,M=new ue,x=new ue;let v,y,S=!1;function E(){S=!0,Math.abs(x.x)>=Math.abs(x.y)?t.pressWheel(Math.sign(x.x),0):t.pressWheel(0,Math.sign(x.y))}function C(U){clearTimeout(y),t.releaseWheel(U),S=!1}let b=!1,A=!1;function T(){t.asleep||(v=window.setTimeout(()=>{b=!0,t.sleep()},1500))}let D=!1,N,B;function I(U){v=window.setTimeout(()=>{B=t.startScan(U),b=!!B},420)}function F(){clearTimeout(v),B?.(),B=void 0,b=!1}function z(){F(),t.setCenterPressed(!0);const U=t.centerHoldAction();return U?(v=window.setTimeout(()=>{b=!0,U()},650),!0):!1}i.addEventListener("keydown",U=>{if(U.key===" "){if(U.preventDefault(),U.stopImmediatePropagation(),U.repeat||A||D||N||f!==null)return;A=!0,t.pressWheel(0,-1),T();return}if(A){U.preventDefault(),U.stopImmediatePropagation();return}if((U.key==="ArrowLeft"||U.key==="ArrowRight")&&(t.canScan||N)){if(U.preventDefault(),U.stopImmediatePropagation(),U.repeat||N||D||f!==null)return;N=U.key;const W=U.key==="ArrowRight"?1:-1;t.pressWheel(W,0),I(W);return}U.key!=="Enter"||N||(U.preventDefault(),!(U.repeat||D||f!==null)&&(z()?D=!0:t.select()))}),i.addEventListener("keyup",U=>{if(U.key===" "&&A){A=!1;const W=b;F(),C(!1),W||t.togglePlayback();return}if(U.key===N){const W=b;N=void 0,F(),C(!1),W||t.skip(U.key==="ArrowRight"?1:-1);return}U.key!=="Enter"||f!==null||(t.setCenterPressed(!1),D&&(D=!1,b||t.select(),F()))});function q(){p.reset(),m=null,C(!0),t.setCenterPressed(!1),f=null,A=!1,N=void 0,D=!1,F()}i.addEventListener("blur",q),window.addEventListener("blur",q);function Y(){_=!0,t.setCenterPressed(!1),C(!0),F()}function V(U){const W=Math.atan2(-d.y,d.x),K=p.sample(W,U.timeStamp),te=m===null?0:W-m;if(m=W,!_&&(K||Math.hypot(U.clientX-M.x,U.clientY-M.y)>4)&&Y(),!_)return;const k=Math.atan2(Math.sin(te),Math.cos(te)),ee=t.turnGameWheel(k,K!==0);K&&!ee&&t.step(Math.sign(K),Math.abs(K))}i.addEventListener("pointerdown",U=>{if(f!==null||A||D||N){U.stopImmediatePropagation();return}if(g=!1,!!U.isPrimary&&(a.copy(r.matrixWorld).invert(),!(!u(U,i.getBoundingClientRect())||Math.hypot(d.x,d.y)>s.radius)&&(U.stopImmediatePropagation(),U.button===0)))if(n(),i.focus({preventScroll:!0}),f=U.pointerId,i.setPointerCapture(f),g=!0,M.set(U.clientX,U.clientY),x.set(d.x,d.y),_=!1,m=null,x.length()<s.centerRadius)z();else{if(V(U),_)return;y=window.setTimeout(E,65),t.canScan&&Math.abs(x.x)>Math.abs(x.y)?I(Math.sign(x.x)):x.y<-Math.abs(x.x)&&T()}},!0),i.addEventListener("pointermove",U=>{if(U.pointerId!==f)return;U.stopImmediatePropagation();const W=U.getCoalescedEvents?.(),K=i.getBoundingClientRect();a.copy(r.matrixWorld).invert();for(const te of W?.length?W:[U]){const k=u(te,K)?Math.hypot(d.x,d.y):1/0;k>=s.centerRadius&&k<=s.radius?V(te):(p.lift(),m=null,!_&&Math.hypot(te.clientX-M.x,te.clientY-M.y)>4&&Y())}},!0),i.addEventListener("pointerup",U=>{if(U.pointerId!==f)return;U.stopImmediatePropagation(),f=null,p.lift(),t.setCenterPressed(!1);const W=b;if(F(),W||_||Math.hypot(U.clientX-M.x,U.clientY-M.y)>4){C(!0);return}x.length()>=s.centerRadius&&!S&&E(),C(!1),x.length()<s.centerRadius?t.select():x.y>Math.abs(x.x)?t.back():x.x<-Math.abs(x.y)?t.skip(-1):x.x>=Math.abs(x.y)?t.skip(1):t.togglePlayback()},!0);function O(U){U.pointerId===f&&q()}i.addEventListener("lostpointercapture",O),i.addEventListener("pointercancel",O,!0),i.addEventListener("click",U=>{g&&(U.stopImmediatePropagation(),g=!1)},!0)}const yc={type:"change"},ul={type:"start"},Fu={type:"end"},Sr=new Zs,Sc=new Pn,x_=Math.cos(70*_t.DEG2RAD),Ct=new H,jt=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Co=1e-6;class M_ extends vf{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Kn,this._lastTargetPosition=new H,this._quat=new Kn().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Or,this._sphericalDelta=new Or,this._scale=1,this._panOffset=new H,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new H,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=S_.bind(this),this._onPointerDown=y_.bind(this),this._onPointerUp=A_.bind(this),this._onContextMenu=P_.bind(this),this._onMouseWheel=E_.bind(this),this._onKeyDown=T_.bind(this),this._onTouchStart=C_.bind(this),this._onTouchMove=R_.bind(this),this._onMouseDown=b_.bind(this),this._onMouseMove=w_.bind(this),this._interceptControlDown=L_.bind(this),this._interceptControlUp=D_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yc),this.update(),this.state=gt.NONE}update(e=null){const t=this.object.position;Ct.copy(t).sub(this.target),Ct.applyQuaternion(this._quat),this._spherical.setFromVector3(Ct),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=jt:n>Math.PI&&(n-=jt),s<-Math.PI?s+=jt:s>Math.PI&&(s-=jt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ct.setFromSpherical(this._spherical),Ct.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ct),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ct.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ct.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Sr.origin.copy(this.object.position),Sr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sr.direction))<x_?this.object.lookAt(this.target):(Sc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sr.intersectPlane(Sc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Co||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Co||this._lastTargetPosition.distanceToSquared(this.target)>Co?(this.dispatchEvent(yc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jt/60*this.autoRotateSpeed*e:jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ct.setFromMatrixColumn(t,0),Ct.multiplyScalar(-e),this._panOffset.add(Ct)}_panUp(e,t){this.screenSpacePanning===!0?Ct.setFromMatrixColumn(t,1):(Ct.setFromMatrixColumn(t,0),Ct.crossVectors(this.object.up,Ct)),Ct.multiplyScalar(e),this._panOffset.add(Ct)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ct.copy(s).sub(this.target);let r=Ct.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function y_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function S_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function A_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fu),this.state=gt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function b_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case $i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case $i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(ul)}function w_(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function E_(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(ul),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fu))}function T_(i){this.enabled!==!1&&this._handleKeyDown(i)}function C_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(ul)}function R_(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function P_(i){this.enabled!==!1&&i.preventDefault()}function L_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function D_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function I_(i,e,t,n){const s=new ue,r=new ue,o=new Or;let a=!1,l=0;function c(){a=!1,s.set(0,0)}i.addEventListener("start",()=>{c(),a=!0,r.set(i.getAzimuthalAngle(),i.getPolarAngle()),l=performance.now()}),i.addEventListener("change",()=>{if(!a)return;const h=i.getAzimuthalAngle(),u=i.getPolarAngle(),f=performance.now(),g=Math.max((f-l)/1e3,.004),_=-Math.expm1(-g/.035),m=h-r.x;s.x=_t.lerp(s.x,Math.atan2(Math.sin(m),Math.cos(m))/g,_),s.y=_t.lerp(s.y,(u-r.y)/g,_),r.set(h,u),l=f}),i.addEventListener("end",()=>{a=!1;const h=(performance.now()-l)/1e3;if(n.matches||h>=.12)return c();s.multiplyScalar(Math.exp(-h/.055)).clampLength(0,5)}),t.addEventListener("pointercancel",c,!0),window.addEventListener("blur",c);function d(h){if(a||s.lengthSq()===0)return;if(n.matches||s.length()<.08)return c();const u=.16,f=Math.exp(-h/u),g=u*(1-f);o.set(i.getDistance(),i.getPolarAngle()+s.y*g,i.getAzimuthalAngle()+s.x*g),o.phi=_t.clamp(o.phi,i.minPolarAngle,i.maxPolarAngle),o.makeSafe(),e.position.setFromSpherical(o).add(i.target),s.multiplyScalar(f),i.update()}return{stop:c,update:d}}function U_(i,e,t,n,s,r,o){const a=e.position.z,l=e.clone(),c=new M_(l,i);c.enableDamping=!1,c.minDistance=8,c.maxDistance=40,c.update();const d=I_(c,l,i,r),h=new H,u=new H,f=new st;c.addEventListener("change",()=>{t.quaternion.copy(l.quaternion).invert(),u.subVectors(c.target,h).applyQuaternion(t.quaternion),h.copy(c.target),e.position.x+=u.x,e.position.y+=u.y,e.position.z=c.getDistance();const E=f.makeRotationFromQuaternion(t.quaternion).elements;n.scale.set(Math.hypot(6.1*E[0],10.4*E[4],1.1*E[8])/6.1,Math.hypot(3*E[2],5*E[6],1.7*E[10])/1.7,1),t.updateMatrixWorld(!0),e.updateMatrixWorld(),o()});const g=new an(0,0,0,"YXZ"),_=new an(0,0,0,"YXZ"),m=new Kn,p=new Kn;let M=0,x=0;const v=new Or;let y;document.getElementById("reset-view").onclick=()=>{if(y)return;d.stop();const E=performance.now(),C=c.getDistance(),b=c.getAzimuthalAngle(),A=c.getPolarAngle(),T=c.target.clone(),D=e.position.clone(),N=x;c.enabled=!1,y=B=>{const I=r.matches?1:_t.clamp((B-E)/750,0,1),F=1-_t.smootherstep(I,0,1);c.target.copy(T).multiplyScalar(F),v.set(_t.lerp(a,C,F),_t.lerp(Math.PI/2,A,F),b*F),l.position.setFromSpherical(v).add(c.target),c.update(),e.position.set(D.x*F,D.y*F,v.radius),h.copy(c.target),x=N*F,M=c.getAzimuthalAngle(),o(),I===1&&(c.enabled=!0,y=void 0)},y(E)};function S(E,C){y?y(E):d.update(C),g.setFromQuaternion(l.quaternion,"YXZ");const b=g.y-M;x+=Math.atan2(Math.sin(b),Math.cos(b)),M=g.y,_.set(g.x*.32,.6*Math.tanh(x*.55),g.z*.32,"YXZ"),m.setFromEuler(_).invert(),p.slerp(m,r.matches?1:1-Math.exp(-C/.44)),s.makeRotationFromQuaternion(p)}return{gestureCamera:l,update:S,stop:()=>{d.stop(),y=void 0,c.enabled=!0}}}const ys=new H;function hn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ys.copy(e),ys[n]=0,ys.normalize();const c=.5*o/(o+a),d=1-ys.angleTo(i)/l;return Math.sign(ys[t])===1?d*c:a/(o+a)+c+c*(1-d)}class Br extends li{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new H,c=new H,d=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new H,m=.5/o;for(let p=0,M=0;p<h.length;p+=3,M+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=d.x*Math.sign(l.x)+c.x*r,h[p+1]=d.y*Math.sign(l.y)+c.y*r,h[p+2]=d.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=hn(_,c,"z","y",r,n),f[M+1]=1-hn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-hn(_,c,"z","y",r,n),f[M+1]=1-hn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-hn(_,c,"x","z",r,e),f[M+1]=hn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-hn(_,c,"x","z",r,e),f[M+1]=1-hn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-hn(_,c,"x","y",r,e),f[M+1]=1-hn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=hn(_,c,"x","y",r,e),f[M+1]=1-hn(_,c,"y","x",r,t);break}}static fromJSON(e){return new Br(e.width,e.height,e.depth,e.segments,e.radius)}}const Ou=2.36,Bu=.485,ku=.092;function zu(i,e,t){const n=[];for(let s=0;s<4;s++){const r=(s===0||s===3?1:-1)*(i/2-t),o=(s<2?1:-1)*(e/2-t);for(let a=0;a<=12;a++){const l=(s+a/12)*Math.PI/2;n.push(new ue(r+t*Math.cos(l),o+t*Math.sin(l)))}}return n}function N_(i,e,t,n){const s=n.map(l=>new ue(i[3*l],i[3*l+2])),r=(s[0].y+s[2].y)/2,o=zu(Ou,Bu,ku),a=[...n];for(const l of o)l.y+=r,a.push(i.length/3),i.push(l.x,i[3*n[0]+1],l.y),e.push(0,-1,0);for(const l of fn.triangulateShape(s,[o]))t.push(...l.map(c=>a[c]))}function Ac(i,e,t=!1){const n=[],s=[],r=[];for(const[a,l,c,d]of i){const h=zu(a,l,c),u=h.flatMap((g,_)=>{const m=h[(_+1)%h.length];return!t||Math.abs(m.x-g.x)<1?[g]:Array.from({length:40},(p,M)=>g.clone().lerp(m,M/40))}),f=n.length/3;for(const g of u)if(n.push(g.x,g.y,d),t){const _=Math.max(0,-d-.035),m=(1-_t.smoothstep(Math.abs(g.x),.75,.94))*(1-_t.smoothstep(g.y,-.13,-.06))*_t.smoothstep(_,.02,.14),p=.09+.86*Math.exp(-7.8*_);r.push(p*(1-.66*m),.5)}if(f!==0)for(let g=0;g<u.length;g++){const _=f-u.length+g,m=f-u.length+(g+1)%u.length;s.push(_,m,_+u.length,m,m+u.length,_+u.length)}}const o=new Tt;return o.setAttribute("position",new rt(n,3)),t&&o.setAttribute("uv",new rt(r,2)),o.setIndex(s),o.computeVertexNormals(),new $e(o,e)}function F_(){const i=new ii,e=new dn({color:15196633,roughness:.36});i.add(Ac([[Ou,Bu,ku,-.016],[2.358,.483,.091,.001],[2.346,.471,.087,.007],[2.324,.449,.08,.009],[2.253,.378,.058,.009],[2.229,.354,.05,.006],[2.214,.339,.044,.001],[2.202,.327,.04,-.008],[2.196,.321,.038,-.04]],e));const t=new Uint8Array(256*4);for(let y=0;y<256;y++)t.set([y,y,y,255],4*y);const n=new tl(t,256,1);n.magFilter=n.minFilter=It,n.needsUpdate=!0;const s=new dn({color:5460046,metalness:.65,roughness:.36}),r=s.clone();r.aoMap=n,i.add(Ac([[2.196,.321,.038,-.039],[2.187,.311,.034,-.048],[2.175,.302,.032,-.067],[2.172,.3,.031,-.1],[2.17,.297,.03,-.15],[2.17,.297,.03,-.21],[2.17,.297,.03,-.28],[2.17,.297,.03,-.375]],r,!0));const o=new dn({color:1447190,roughness:.78}),a=new $e(new li(2.18,.305,.04),o);a.position.z=-.39,i.add(a);const l=30,c=.05,d=new Ws,h=.803,u=-.181,f=-.265,g=.0105;d.moveTo(-h,-.377),d.lineTo(h,-.377),d.lineTo(h,u-.012),d.quadraticCurveTo(h,u,h-.012,u);for(let y=l-1;y>=0;y--){const S=(y-(l-1)/2)*c;d.lineTo(S+g,u),d.lineTo(S+g,f),d.quadraticCurveTo(S,f-.012,S-g,f),d.lineTo(S-g,u)}d.lineTo(-h+.012,u),d.quadraticCurveTo(-h,u,-h,u-.012),d.closePath();const _=new dn({color:5657426,roughness:.66,envMapIntensity:.28}),m=new $e(new Nr(d,{curveSegments:4,depth:.018,bevelThickness:.002,bevelSize:.002,bevelSegments:3}),_);m.rotation.x=Math.PI/2,m.position.y=-.053,i.add(m);const p=new $e(new Br(1.615,.039,.207,4,.013),_);p.position.set(0,-.089,-.277),i.add(p);const M=new vu(new Br(.013,.007,.069,1,.0025),new dn({color:6840147,roughness:.48,metalness:.68,envMapIntensity:.38}),l);for(let y=0;y<l;y++)M.setMatrixAt(y,new st().makeTranslation((y-(l-1)/2)*c,-.067,-.233));i.add(M);const x=new Ws;x.moveTo(0,-.32),x.lineTo(.015,-.32),x.lineTo(.015,-.24),x.quadraticCurveTo(.022,-.21,.046,-.18),x.quadraticCurveTo(.064,-.153,.035,-.126),x.lineTo(.014,-.117),x.lineTo(.008,-.13),x.quadraticCurveTo(.055,-.15,.034,-.18),x.quadraticCurveTo(.006,-.213,0,-.24),x.closePath();const v=new Nr(x,{depth:.033,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2});for(const y of[-1,1]){const S=new $e(v,s);S.rotation.x=Math.PI/2,S.scale.x=-y,S.position.set(y*1.077,.093,0),i.add(S)}return i.rotation.x=Math.PI/2,i}const Si={slotLength:13,slotWidth:3.5,capLength:10.8,capWidth:3.2,travel:2,depth:.55},xi=(-.32+.375)/2,Ls=-1.7,Lr=2.26,kr=.24;function O_(i,e){const t=i.getAttribute("position"),n=Array.from(t.array),s=Array.from(i.getAttribute("normal").array),r=Array.from(i.index.array),[o,a,,,l,c]=r.splice(e,6),d=t.getY(o),h=[o,a,l,c].map(M=>new ue(t.getX(M),-t.getZ(M))),u=[],f=[],g=[{inset:0,drop:0,slope:0},{inset:.065,drop:.02,slope:.5},{inset:.13,drop:.08,slope:1},{inset:.16,drop:.16,slope:Math.PI/2},{inset:.16,drop:Si.depth,slope:Math.PI/2}];for(const{inset:M,drop:x,slope:v}of g){const y=[],S=[],E=(Si.slotWidth/2-M)/10,C=(Si.slotLength-Si.slotWidth)/20;for(let b=0;b<2;b++)for(let A=0;A<=40;A++){const T=(b-.5+A/40)*Math.PI,D=Math.cos(T),N=Math.sin(T),B=Ls+(b===0?C:-C)+E*D,I=-.34750000000000003+E*N;y.push(n.length/3),n.push(B,d-x/10,-I),S.push(new ue(B,I)),s.push(-D*Math.sin(v),Math.cos(v),N*Math.sin(v))}u.push(y),f.push(S)}const _=[],m=[];for(let M=0;M<96;M++){const x=2*Math.PI*M/96,v=Lr+kr*Math.cos(x),y=xi+.32+kr*Math.sin(x);_.push(new ue(v,-y)),m.push(n.length/3),n.push(v,d,y),s.push(0,1,0)}const p=[o,a,l,c,...u[0],...m];for(const M of fn.triangulateShape(h,[f[0],_]))r.push(...M.map(x=>p[x]));for(let M=1;M<u.length;M++){const x=u[M-1],v=u[M];for(let y=0;y<x.length;y++){const S=(y+1)%x.length;r.push(x[y],x[S],v[y],x[S],v[S],v[y])}}i.setIndex(r),i.setAttribute("position",new rt(n,3)),i.setAttribute("normal",new rt(s,3))}function Ro(i){return Math.max(3,Math.ceil(Math.PI/(4*Math.acos(1-Math.min(1,2e-4/i)))))}function Dr(i,e,t,n,s,r,o=!1,a=s,l=s,c){const d=[],h=[],u=[],f=o?56:Ro(t+s),g=o?32:Ro(a),_=Ro(l),m=4*(f+1),p=i/2-s-t,M=e/2-s-t;function x(S,E,C){const b=Math.cos(S),A=Math.sin(S),T=o&&S<0?2/2.45:1,D=t+s-C*(1-b**T),N=E+C*Math.sign(A)*Math.abs(A)**T,B=b**(2-T),I=Math.sign(A)*Math.abs(A)**(2-T),F=Math.hypot(B,I);for(let z=0;z<4;z++){const q=z===0||z===3?p:-p,Y=z<2?M:-M;for(let V=0;V<=f;V++){const O=(z+V/f)*Math.PI/2,U=Math.cos(O),W=Math.sin(O);d.push(q+D*U,Y+D*W,N),h.push(B*U/F,B*W/F,I/F)}}}for(let S=0;S<=g;S++)x((S/g-1)*Math.PI/2,0,a);for(let S=0;S<=_;S++)x(S/_*Math.PI/2,n,l);const v=d.length/3-m;for(let S=0;S<v;S+=m)for(let E=0;E<m;E++){const C=S+E,b=S+(E+1)%m;o&&S===g*m&&E===3*(f+1)-1?N_(d,h,u,[C,b,b+m,C+m]):u.push(C,b,C+m,b,b+m,C+m)}for(const[S,E,C]of[[0,-a,-1],[v,n+l,1]]){if(C>0&&c){const A=Array.from({length:m},(D,N)=>new ue(d[3*(S+N)],d[3*(S+N)+1])),T=A.map((D,N)=>S+N);for(const D of c)T.push(d.length/3),d.push(D.x,D.y,E),h.push(0,0,1);for(const D of fn.triangulateShape(A,[c]))u.push(...D.map(N=>T[N]));continue}const b=d.length/3;d.push(0,0,E),h.push(0,0,C);for(let A=0;A<m;A++){const T=S+A,D=S+(A+1)%m;C>0?u.push(b,T,D):u.push(b,D,T)}}const y=new Tt;return y.setAttribute("position",new rt(d,3)),y.setAttribute("normal",new rt(h,3)),y.setIndex(u),o&&O_(y,6*(g*m+f)),new $e(y,r)}function Sn(i,e=0,t=.35){return new dn({color:i,metalness:e,roughness:t})}function Xr(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");t(s);const r=new as(n);return r.colorSpace=Bt,r.anisotropy=8,r}const Hu=new Path2D("M17.1 0.2C17.4 2.6 15.1 5.6 12.4 5.5C12.1 3.2 14.7 0.5 17.1 0.2Z M21.1 8.0C18.1 9.8 18.1 14.2 21.7 15.8C21.0 18.0 18.9 22.4 16.8 22.6C15.3 22.8 14.4 21.6 12.6 21.6C10.9 21.6 9.9 22.8 8.3 22.6C5.9 22.3 2.5 16.9 2.4 12.6C2.2 8.4 4.7 5.6 7.9 5.5C9.9 5.4 11.1 6.7 12.5 6.7C13.9 6.7 15.3 5.2 17.3 5.4C18.8 5.4 20.1 6.2 21.1 8Z"),B_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 221 38" fill-rule="evenodd">
  <!-- Outlines traced from ITE EMC & Safety Marks, page 3, Monrad Monsen (2009).
       https://ewh.ieee.org/r5/denver/rockymountainemc/archive/2009/Dec_2009/RMCEMC_Standards_20091215.pdf -->
  <path id="fcc" d="M4.49 1.59C3.87 1.85 2.84 2.71 2.21 3.52 1.08 4.95 1.06 5.31 1.2 20.82L1.34 36.66 4.42 36.82 7.49 36.98 7.49 29.45 7.49 21.91 13.41 22.06 19.32 22.21 20.61 25.37C25.72 37.95 43.42 40.9 52.42 30.68 55.19 27.54 55.15 27.3 51.92 27.3 49.72 27.3 48.84 27.61 46.92 29.08 35.65 37.68 19.74 26.19 25.95 13.93 29.73 6.47 40.25 4.62 47.2 10.19 48.81 11.48 49.69 11.77 51.88 11.77 55.24 11.77 55.25 11.45 51.93 8.04 47.84 3.84 44.28 2.41 37.95 2.41 33.12 2.41 32.58 2.52 29.16 4.28 24.82 6.52 21.67 9.98 20.3 14.04L19.34 16.86 13.4 17.01 7.45 17.16 7.61 12.46 7.76 7.76 14.18 7.49 20.61 7.23 20.77 4.15 20.93 1.07 13.27 1.1C9.06 1.12 5.11 1.34 4.49 1.59M34.66 9.32C25.62 12.55 23.88 22.73 31.47 28.06 35.45 30.86 42.18 30.56 45.78 27.44 47.02 26.36 48.7 24.05 48.7 23.43 48.7 22.56 43.78 23.02 42.36 24.02 38.98 26.41 34.71 25.69 32.63 22.38 29.07 16.68 36.59 11.03 42.36 15.06 43.89 16.13 48.7 16.47 48.7 15.51 48.7 15.21 47.71 13.88 46.5 12.57 43.26 9.05 38.82 7.84 34.66 9.32"/>
  <path id="ce" d="M76.01 1.87C64.6 5.81 60.52 20.52 68.16 30.18 71.09 33.88 75.8 36.44 80.89 37.09L84.27 37.52 84.27 34.62 84.27 31.72 81.07 31.42C66.29 29.99 65.98 7.8 80.72 6.58L84.27 6.28 84.27 3.46 84.27 0.64 81.86 0.67C80.53 0.68 77.9 1.22 76.01 1.87M108.57 1.35C104.88 2.21 102.83 3.47 99.88 6.67 96.19 10.68 95.04 13.59 95.01 19 94.97 28.57 101.71 36.01 111.48 37.17L114.54 37.54 114.54 34.55 114.54 31.56 112.23 31.56C107.86 31.56 102.26 27.51 101.31 23.67L100.88 21.9 106.1 21.9 111.32 21.9 111.32 19 111.32 16.1 106.17 16.1C100.47 16.1 100.3 15.94 102.34 12.32 104.09 9.21 107.7 6.93 111.48 6.57L114.54 6.28 114.54 3.46C114.54 0.32 113.9 0.09 108.57 1.35"/>
  <path id="vcci" d="M131.84 2.5C128.39 2.88 127.65 3.12 127.21 3.97 125.74 6.79 125.9 32.55 127.39 34.19 129.53 36.56 168.3 36.82 170.74 34.49 171.79 33.49 172.37 25.91 172.2 15.18 172.01 2.44 172.45 3.22 164.92 2.44 158.77 1.8 137.73 1.84 131.84 2.5M136.48 3.82C131.39 4.06 129.31 4.34 129.03 4.8 127.82 6.75 127.37 30.05 128.51 32.16 129.39 33.8 131.34 33.96 150.54 33.96 167.05 33.95 168.53 33.88 169.3 33.11 170.06 32.35 170.16 30.93 170.3 18.78 170.45 5.44 170.44 5.29 169.44 4.75 167.35 3.63 150.25 3.15 136.48 3.82M139.6 7.15C131.34 7.56 131.5 7.44 131.36 13.54 131.13 23.65 131.47 28.68 132.44 29.69 133.8 31.09 164.45 31.17 165.85 29.78 167.5 28.13 167.89 11.13 166.33 8.72 165.75 7.82 165.08 7.66 160.78 7.39 152.24 6.87 146.58 6.81 139.6 7.15M135.62 8.87L133.4 9.07 133.09 12.02C132.71 15.56 132.96 27.82 133.42 28.27 134.87 29.72 163.31 29.58 164.77 28.12 165.22 27.68 165.44 25.09 165.56 18.79L165.73 10.06 164.61 9.45C163.5 8.83 140.95 8.38 135.62 8.87M149.87 12.74C146.92 14.52 145.8 19.11 147.51 22.33 149.07 25.26 153.61 27 156.15 25.64 157.86 24.72 156.74 23.78 154.27 24.07 147.9 24.83 146.02 15.48 152.23 13.91 153.3 13.64 154.51 13.62 155.17 13.86 156.39 14.32 157.18 13.64 156.75 12.51 156.4 11.59 151.49 11.75 149.87 12.74M137.61 18.76L137.61 24.22 138.98 24.22C140.22 24.22 140.64 23.74 143.26 19.32 146.1 14.52 146.6 13.3 145.72 13.3 144.95 13.3 143.78 13.87 143.78 14.24 143.78 14.92 139.86 21.38 139.45 21.38 139.22 21.38 139.03 19.56 139.03 17.34 139.03 14.07 138.9 13.3 138.32 13.3 137.73 13.3 137.61 14.22 137.61 18.76M159.58 13.64C159.15 13.79 158.98 15.32 158.98 19.04 158.98 23.91 159.04 24.22 159.93 24.22 160.82 24.22 160.88 23.91 160.88 19.03 160.88 13.88 160.72 13.23 159.58 13.64M150.94 16.93C149.71 18.5 149.71 19.21 150.94 20.95 151.7 22.02 152.29 22.32 153.59 22.32 155.65 22.32 155.54 21.43 153.37 20.46 151.15 19.46 151.49 17.49 153.95 17.03 155.65 16.72 155.38 15.67 153.59 15.67 152.36 15.67 151.67 16 150.94 16.93"/>
  <path id="ctick" d="M196.43 1.15C187.3 3.35 182.18 10.05 182.18 19.8 182.18 25.72 183.53 29.21 187.25 32.93 190.98 36.66 194.46 38 200.44 38 208.6 38 213.24 35.37 217.19 28.52 219.33 24.8 220.23 16.87 218.77 14.51 218.6 14.24 215.39 17.09 211.64 20.84 202.56 29.93 201.19 30.96 199.43 30.04 196.39 28.46 195.74 27.31 195.08 22.24 194.12 14.91 195.51 11.74 199.69 11.74L201.61 11.74 202 15.33C202.59 20.93 203.13 20.95 208.77 15.55 214.71 9.86 215.71 8.82 215.71 8.39 215.71 8.21 214.64 7.04 213.34 5.79 209.11 1.76 201.99-0.2 196.43 1.15"/>
</svg>
`,k_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 115.405 32.127">\r
  <!-- Steve Jobs, via https://commons.wikimedia.org/wiki/File:Steve_Jobs_signature.svg -->\r
  <path d="M1.083,21.714c3.581-2.6,7.1-5.293,10.52-8.1c1.794-1.473,3.783-2.999,5.189-4.868c2.44-3.243,1.304,1.738,0.855,3.121 c-0.392,1.207-0.931,2.358-1.563,3.457c-1.505,2.619-3.861,0.331-5.184-1.121c-0.653-0.717-1.71,0.348-1.061,1.061 c3.236,3.553,6.17,3.802,8.373-0.771c0.411-0.853,3.811-9.377,0.066-8.854c-1.528,0.214-2.325,1.848-3.267,2.883 c-1.52,1.671-3.338,3.101-5.079,4.529c-3.118,2.56-6.345,4.997-9.609,7.367C-0.448,20.981,0.299,22.283,1.083,21.714 L1.083,21.714z"/>\r
  <path d="M34.325,0.086c-3.309,1.644-6.099,4.23-8.26,7.193c-1.268,1.736-4.383,7.741-1.497,9.432 c3.147,1.844,13.155-6.106,11.57-9.438c-1.793-3.77-9.793,6.985-8.197,10.557c3.325,7.448,11.625-7.326,12.744-9.718 c0.405-0.867-0.772-1.587-1.295-0.758c-0.875,1.388-5.464,8.436-2.558,9.796c3.772,1.766,6.271-4.255,7.262-6.885 c0.304-0.808-0.965-1.308-1.371-0.578c-2.206,3.96,2.027,6.27,5.157,3.536c1.328-1.16,3.15-2.747,2.881-4.689 c-0.153-1.101-1.688-0.436-2.137-0.084c-0.991,0.776-7.61,7.429-4.212,8.534c3.96,1.288,8.636-5.643,10.605-8.206 c-0.432-0.253-0.863-0.505-1.295-0.758c-0.787,1.513-3.6,5.72-2.333,7.425c0.219,0.294,0.481,0.409,0.847,0.345 c1.644-0.294,2.851-2.355,3.911-3.477c1.404-1.484,2.392,0.462,3.896,1.148c4.396,2.006,7.931-4.104,9.641-7.017 c0.491-0.836-0.806-1.591-1.295-0.758c-1.625,2.769-4.58,8.313-8.505,6.003c-0.721-0.424-1.581-1.707-2.515-1.707 c-1.57,0-2.747,1.747-3.667,2.773c-2.387,2.666,0.693-2.785,1.314-3.979c0.459-0.883-0.72-1.506-1.295-0.758 c-0.854,1.111-1.775,2.167-2.71,3.21c-0.707,0.79-1.466,1.525-2.234,2.254c-0.257,0.243-3.767,2.461-3.641,1.776 c0.335-1.828,2.31-3.655,3.544-4.898c1.835-1.849-1.862,1.956-1.05,1.091c-0.508,0.395-1.015,0.788-1.522,1.183 c-2.008-0.513-2.705-1.243-2.092-2.19c-0.457-0.193-0.914-0.386-1.371-0.578c-0.328,0.871-0.728,1.7-1.145,2.531 c-0.62,1.238-4.406,3.866-3.55,1.079c0.577-1.88,1.687-3.707,2.732-5.365c-0.432-0.253-0.863-0.505-1.295-0.758 c-1.522,3.253-3.382,6.456-5.82,9.104c-0.553,0.6-4.986,4.088-4.255-0.784c0.201-1.337,0.949-2.581,1.619-3.729 c0.551-0.944,1.25-1.791,1.974-2.605c0.394-0.441,2.243-1.944,1.386-0.436c-1.058,1.863-3.002,3.444-4.676,4.723 c-2.249,1.716-5.183,3.079-4.252-1.311c1.006-4.749,5.503-8.842,9.717-10.936C35.949,0.95,35.188-0.343,34.325,0.086 L34.325,0.086z"/>\r
  <path d="M17.705,6.149c4.844,0.46,10.066,0.952,14.866-0.026c0.947-0.193,0.546-1.64-0.398-1.447 c-4.648,0.948-9.775,0.42-14.467-0.026C16.742,4.558,16.75,6.059,17.705,6.149L17.705,6.149z"/>\r
  <path d="M73.839,13.123c5.137,1.601,13.068-5.896,16.396-8.526c-0.393-0.303-0.785-0.605-1.178-0.909 c-2.965,4.024-5.973,8.018-9.006,11.989c-3.881,5.08-7.712,10.938-12.543,15.192c-0.728,0.641,0.338,1.697,1.061,1.061 c4.677-4.119,8.344-9.727,12.122-14.641c3.265-4.246,6.484-8.531,9.661-12.844C90.9,3.7,89.782,3.055,89.174,3.536 c-2.719,2.149-10.637,9.48-14.937,8.14C73.312,11.388,72.918,12.836,73.839,13.123L73.839,13.123z"/>\r
  <path d="M79.083,16.047c4.24-2.226,13.07-2.992,15.363-8.048c0.33-0.728-0.362-1.596-1.166-1.355 c-2.436,0.728-4.558,3.172-6.148,5.013c-2.701,3.128-1.733,7.558,2.788,4.679c2.242-1.428,3.884-4.233,5.197-6.472 c0.425-0.724-1.527-0.022-0.053,0.088c1.218,0.092,2.351-0.367,3.467-0.802c0.314-0.122,13.683-7.056,8.152-8.577 c-3.808-1.047-9.869,9.673-11.22,12.178c-1.656,3.071-1.266,7.479,2.846,4.199c0.989-0.79,9.202-9.808,4.883-10.704 c-0.347-0.071-0.651,0.048-0.847,0.345c-1.67,2.526-0.65,7.192,2.947,5.808c1.353-0.521,2.586-1.479,3.79-2.267 c1.241-0.813,5.406-3.459,3.909,0.065c-0.331,0.781-2.038,4.104-3.025,3.564c1.749,0.955,3.194,0.727,4.937,0.029 c0.887-0.355,0.5-1.807-0.398-1.447c-2.567,1.028-7.533-3.086-8.486,1.265c-0.478,2.181,2.471,2.936,3.933,2.329 c2.214-0.919,7.898-10.394,2.911-9.309c-1.693,0.368-3.09,1.28-4.537,2.207c-1.684,1.079-5.193,4.226-5.07,0.085 c0.105-3.545-1.487,1.916-2.311,3.142c-0.53,0.791-5.583,6.092-5.047,3.56c0.938-4.423,5.199-8.873,8.293-11.934 c0.264-0.261,2.646-1.719,1.65-0.61c-0.926,1.031-2.516,1.788-3.69,2.49c-1.163,0.695-5.667,3.901-7.067,2.852 c-0.322-0.241-0.846-0.06-1.026,0.269c-1.177,2.144-2.592,4.147-4.327,5.873c-2.763,1.215-3.564,1.003-2.408-0.636 c0.531-0.961,1.367-1.791,2.114-2.585c1.074-1.14,2.308-2.167,3.633-2.998c-0.211-0.655-0.499-0.646-0.865,0.026 c-0.697,0.575-1.428,1.104-2.191,1.587c-1.56,1.04-3.199,1.896-5.074,2.12c-2.245,0.268-4.637,1.64-6.612,2.677 C77.469,15.201,78.228,16.496,79.083,16.047L79.083,16.047z"/>\r
</svg>\r
`;function z_(i,e){const t=document.createElement("canvas");t.width=1220,t.height=2080;const n=t.getContext("2d",{willReadFrequently:!0});n.scale(2,2),n.fillStyle=n.strokeStyle="#fff",n.save(),n.translate(253,358),n.scale(4.45,4.45),n.fill(Hu),n.restore(),n.textAlign="center",n.font="500 79px Arial",n.fillText("iPod",305,599,153),n.save(),n.translate(305,704),n.scale(1.65,1.65),n.translate(-115.405/2,-32.127/2),new DOMParser().parseFromString(k_,"image/svg+xml").querySelectorAll("path").forEach(u=>n.fill(new Path2D(u.getAttribute("d")))),n.restore(),n.lineWidth=3.2,n.beginPath(),n.roundRect(251,809,108,49,7),n.stroke(),n.font="bold 30px Arial",n.fillText("30GB",305,845),n.font="10px Arial",n.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451),n.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426);const r=new DOMParser().parseFromString(B_,"image/svg+xml");n.save(),n.translate(305-221/2,930),r.querySelectorAll("path").forEach(u=>{n.fill(new Path2D(u.getAttribute("d")),"evenodd")}),n.restore();const o=n.getImageData(0,0,t.width,t.height),a=o.data,l=t.width*4;for(let u=0;u<a.length;u+=4){const f=u+3,g=a[f]/255;let _=0;if(g>0){const m=Math.min(a[f-8],a[f+8],a[f-2*l],a[f+2*l],a[f-l-4],a[f-l+4],a[f+l-4],a[f+l+4])/255;_=g*.4+m*.6}a[u]=255*(1-_),a[u+1]=12+43*g,a[u+2]=255-27*g}for(let u=3;u<a.length;u+=4)a[u]=255;n.putImageData(o,0,0);const c=new as(t);c.colorSpace=Dn,c.anisotropy=8;const d=i.geometry.getAttribute("position"),h=[];for(let u=0;u<d.count;u++)h.push(.5-d.getX(u)/6.1,.5+d.getY(u)/10.4);i.geometry.setAttribute("uv",new rt(h,2)),e.roughness=1,e.roughnessMap=c,e.metalnessMap=c,e.bumpMap=c,e.bumpScale=.006}function js(){const i=document.createElement("canvas");i.width=640,i.height=480;const e=i.getContext("2d");e.scale(2,2);const t=new as(i);return t.colorSpace=Bt,t.anisotropy=8,{ctx:e,texture:t}}const Po=[..."0123456789"],Lo=5;function H_(i){const{ctx:e,texture:t}=js(),n=[];let s="",r="0",o=!1,a=0,l=0;function c(){const p=Po.slice();for(s="";s.length<4;)s+=p.splice(Math.floor(Math.random()*p.length),1)[0];n.length=0,r="0",o=!1,a=l=0}function d(){return n.at(-1)?.score==="4A0B"}function h(p,M,x,v,y,S=!1){e.font=(S?"600 ":"")+v+'px "Source Sans 3", sans-serif',e.fillStyle=y,e.fillText(p,M,x)}function u(){const p="#273846",M="#566a7a";e.fillStyle="#f5f7f9",e.fillRect(0,0,320,240);const x=e.createLinearGradient(0,0,0,22);x.addColorStop(0,"#fbfdff"),x.addColorStop(1,"#adbcc9"),e.fillStyle=x,e.fillRect(0,0,320,22),e.textAlign="center",h(o?"Guess History":"1A2B",160,17,17,p,!0),e.textAlign="left",h("Guess",12,42,14,M,!0),e.textAlign="right",h("Result",306,42,14,M,!0);const v=n.slice(a,a+Lo);if(v.length||(e.textAlign="center",h("Guess four different digits.",160,97,17,p),h("A: right position   B: other position",160,120,15,M)),v.forEach((y,S)=>{const E=47+S*23;e.fillStyle=S%2?"#f4f6f9":"#e5ecf2",e.fillRect(0,E,320,23),e.textAlign="left",h(String(a+S+1),12,E+17,14,M),h(y.code.split("").join("  "),51,E+18,18,p,!0),e.textAlign="right",h(y.score,306,E+18,18,p,!0)}),e.textAlign="center",o)h(v.length?a+1+"–"+(a+v.length)+" of "+n.length:"No guesses yet",160,191,16,p),h("Turn to scroll · Center to return",160,222,15,M);else if(d())h("Code cracked in "+n.length+"!",160,191,20,p,!0),h("Center: new game · Play: history",160,222,15,M);else{for(let y=0;y<4;y++){const S=84+y*39,E=y===r.length-1;e.fillStyle=E?"#337ccc":"#e0e7ee",e.fillRect(S,168,35,36),h(r[y]??"–",S+17.5,194,23,E?"#fff":p,!0)}h((r.length===4?"Center: submit":"Center: next digit")+" · Play: history",160,228,15,M)}t.needsUpdate=!0,i()}function f(){a=Math.max(0,n.length-Lo)}function g(){o=!o,l=0,f(),u()}function _(p){l+=p;const M=Math.trunc(l/.2);if(M){if(l-=M*.2,o)a=Math.max(0,Math.min(Math.max(0,n.length-Lo),a+M));else if(!d()){const x=r.slice(0,-1),v=Po.filter(S=>!x.includes(S)),y=v.indexOf(r.slice(-1));r=x+v[((y+M)%v.length+v.length)%v.length]}u()}}function m(){if(o)return g();if(d())c();else if(r.length<4)r+=Po.find(p=>!r.includes(p));else{const p=[...r].filter((x,v)=>s[v]===x).length,M=[...r].filter(x=>s.includes(x)).length;n.push({code:r,score:p+"A"+(M-p)+"B"}),r="0",f()}u()}return c(),{texture:t,hint:"Turn to change a digit. Center confirms. Play/Pause opens guess history.",open(){l=0,u()},close(){o=!1,f()},move:_,press:m,pause:g,back(){if(o)g();else if(!d()&&r.length>1)r=r.slice(0,-1),u();else return!1;return!0}}}const G_=[0,15,30,60,90,120],Do=6e4;function V_(i,e){const t=Number(on("sleepDeadline"));let n=Number.isFinite(t)&&t>0?t:0,s;function r(){clearTimeout(s),n&&(n=0,Gt("sleepDeadline","0"))}function o(){return Math.max(0,Math.ceil((n-Date.now())/Do))}function a(){if(clearTimeout(s),!n)return;const c=o();c?s=window.setTimeout(a,n-Date.now()-(c-1)*Do):(r(),i()),e()}const l={name:"Sleep Timer",value:()=>o()?o()+" min":"Off",children:G_.map(c=>({name:c?c+" Minutes":"Off",action(){return n=c?Date.now()+c*Do:0,Gt("sleepDeadline",String(n)),a(),"back"}}))};return document.addEventListener("visibilitychange",a),window.addEventListener("pageshow",a),{menu:l,remaining:o,update:a,cancel:r}}function W_(i,e,t,n){const s=Xr(640,64,()=>{}),r=s.image.getContext("2d"),o=new oi({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),a=i(new $e(new Xt(5.04,.504),o),0,e-1.48,t+.002);a.visible=!1;let l;function c(){clearTimeout(l),a.visible=!1,n()}return{hide:c,show(d){r.clearRect(0,0,640,64),r.font='600 32px "Source Sans 3", sans-serif';const h=Math.min(630,Math.ceil(r.measureText(d).width)+48),u=r.createLinearGradient(0,4,0,60);u.addColorStop(0,"#fff"),u.addColorStop(1,"#d5dee7"),r.fillStyle=u,r.strokeStyle="#788795",r.lineWidth=2,r.beginPath(),r.roundRect((640-h)/2,4,h,56,8),r.fill(),r.stroke(),r.fillStyle="#252b30",r.textAlign="center",r.textBaseline="middle",r.fillText(d,320,32),s.needsUpdate=!0,a.visible=!0,n(),clearTimeout(l),l=window.setTimeout(c,8e3)}}}async function Ar(i,e){const t=await new Promise((n,s)=>{const r=indexedDB.open("ipod.voiceMemos",1);r.onupgradeneeded=()=>r.result.createObjectStore("recordings"),r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)});try{return await new Promise((n,s)=>{const r=t.transaction("recordings",i),o=e(r.objectStore("recordings"));r.oncomplete=()=>n(o.result),r.onabort=()=>s(r.error)})}finally{t.close()}}function X_(i,e,t){const n={name:"Voice Memos",children:[],prepare:E},s=new Audio;let r=[],o,a,l=!1,c=!1,d=!1,h=0,u=0,f=0,g,_=on("memoQuality")==="Stereo"?"Stereo":"Mono",m="";const p=new Intl.DateTimeFormat("en-US",{month:"numeric",day:"numeric"}),M=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),x=new Map;function v(I){const F=x.get(I);if(F)return F;const z=p.format(I)+" "+M.format(I),q={name:z},Y={initialIndex:()=>0,name:"Delete",heading:"Delete "+z+"?"};let V=!1;async function O(){if(!V){V=!0;try{await Ar("readwrite",U=>U.delete(I))}catch{V=!1,Y.heading="Could not delete. Retry?",S();return}g===I&&C(),r=r.filter(U=>U!==I),x.delete(I),S(),t(q,Y)}}return Y.children=[{name:"Cancel",action:()=>"back"},y("Delete",()=>{O()})],q.children=[y("Play",()=>{b(I)}),Y],x.set(I,q),q}function y(I,F,z){return{name:I,value:()=>z??"",action(){return F(),"stay"}}}function S(){if(l||c)n.children=[{name:l?"Waiting for microphone…":"Saving…"}];else if(a)n.children=[y("Retry Save",()=>{T()}),{name:m}];else if(o){const I=o.state==="paused";n.children=[y(I?"Resume":"Pause",A),y("Stop and Save",D)]}else n.children=[y("Record Now",()=>{N()}),y("Quality",()=>{_=_==="Mono"?"Stereo":"Mono",Gt("memoQuality",_),S()},_==="Stereo"?"High":"Low"),...r.map(v)],m&&n.children.splice(1,0,{name:m});d&&i()}async function E(){d=!0,S();try{r=(await Ar("readonly",I=>I.getAllKeys())).map(Number).reverse()}catch{m="Local storage unavailable"}S()}function C(){u++,g=void 0,s.pause();const I=s.getAttribute("src");I&&(s.removeAttribute("src"),s.load(),URL.revokeObjectURL(I))}async function b(I){if(g===I&&!s.paused){s.pause(),S();return}g!==I&&C();const F=++u;try{if(g!==I){const z=await Ar("readonly",q=>q.get(I));if(!d||F!==u)return;s.src=URL.createObjectURL(z),g=I}e(),await s.play()}catch{F===u&&(C(),m="Unable to play memo")}S()}s.onended=()=>{C(),S()};function A(I=n){if(I!==n){for(const[F,z]of x)z===I&&b(F);return}if(o?.state==="recording")o.pause();else if(o?.state==="paused")o.resume();else if(g!==void 0){b(g);return}S()}async function T(){if(!(!a||c)){c=!0,S();try{await Ar("readwrite",I=>I.add(a,f)),r=[f,...r],a=void 0,m=""}catch{m="Could not save locally"}finally{c=!1,S()}}}function D(){o&&o.state!=="inactive"&&o.stop()}async function N(){if(l||o||c||a)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){m="Microphone unavailable",S();return}C(),l=!0;const I=++h;S();let F;try{const z=_==="Stereo";if(F=await navigator.mediaDevices.getUserMedia({audio:{channelCount:{ideal:z?2:1},sampleRate:{ideal:z?44100:22050}}}),I!==h){F.getTracks().forEach(O=>O.stop());return}const q=F,Y=new MediaRecorder(q),V=[];Y.ondataavailable=O=>{O.data.size&&V.push(O.data)},Y.onstop=()=>{q.getTracks().forEach(O=>O.stop()),o=void 0,V.length?(a=new Blob(V,{type:Y.mimeType||V[0].type}),T()):(m="No audio recorded",S())},e(),Y.start(),o=Y,f=Date.now(),m=""}catch(z){F?.getTracks().forEach(q=>q.stop()),I===h&&(m=z instanceof DOMException&&z.name==="NotAllowedError"?"Microphone access denied":"Microphone unavailable")}finally{I===h&&(l=!1,S())}}function B(){d=!1,h++,l=!1,D(),C()}return window.addEventListener("pagehide",B),{menu:n,toggle:A,close:B}}const q_=[`Dear Steve,

On a train today you might see someone talking to a phone in one language and a stranger hearing them in another. Things like that are becoming ordinary. I wish you were here to see it.`,"I asked an AI to help me build your iPod again. It wrote code in seconds. I spent much longer turning the little iPod over, trying to get the light on its steel back just right. I thought you’d understand.",`Thank you for making the iPod, Steve. You gave us the simple pleasure of picking a song, slipping it into a pocket, and watching the world go by. I wanted to give a little of that back to you.

Su`];function Y_(i,e){const t=i.getContext("2d"),n=48,s=new Uint16Array(n+1);let r,o,a=[],l,c=[0,0,0],d=0;function h(A,T){a.forEach((D,N)=>{A[N]!==c[N]&&D.gain.setTargetAtTime(A[N],D.context.currentTime,.012)}),l&&T!==d&&l.gain.setTargetAtTime(10**(T/20),l.context.currentTime,.012),c=A,d=T}const u=new Uint8Array(1024),f=new Float32Array(n),g=320,_=220;let m,p="",M="";const x=matchMedia("(prefers-reduced-motion: reduce)"),v=new Set;let y=0,S=-1/0;function E(A){const T=m===void 0?0:Math.max(0,A-m);if(m!==void 0&&T>=g+_){i.hidden=!0,m=void 0;return}if(y=requestAnimationFrame(E),!o||!t||A-S<(x.matches?200:32))return;S=A,m===void 0&&o.getByteFrequencyData(u);const D=(1-Math.min(1,T/g))**2,N=1-Math.max(0,T-g)/_,B=i.width/2,I=B/n,F=i.height*.8;t.clearRect(0,0,i.width,i.height);const z=e(0),q=e(1);if(z!==p||q!==M){const Y=t.createLinearGradient(0,0,i.width,0);Y.addColorStop(0,z),Y.addColorStop(1,q),t.fillStyle=Y,p=z,M=q}for(let Y=0;Y<n;Y++){if(m===void 0){let U=0;for(let W=s[Y];W<s[Y+1];W++)U=Math.max(U,u[W]);f[Y]=(U/255)**2*(F-3)}const V=2+f[Y]*D,O=N*Math.min(1,(n-Y)/6);for(const U of[B+Y*I,B-(Y+1)*I])t.globalAlpha=O,t.fillRect(U+1,F-V,I-2,V),t.globalAlpha=O*.2,t.fillRect(U+1,F+2,I-2,V*.19)}}function C(){if(cancelAnimationFrame(y),!o||document.hidden||!v.size&&(i.hidden||x.matches)){m=void 0,i.hidden=!0;return}v.size?(m=void 0,i.hidden=!1):m??=performance.now(),y=requestAnimationFrame(E)}document.addEventListener("visibilitychange",C);function b(A,T=!1){let D=!1;A.addEventListener("playing",()=>{v.add(A),C()});for(const N of["pause","waiting","ended","emptied","error"])A.addEventListener(N,()=>{v.delete(A),C()});return async function(){if(!(!t||!window.AudioContext))try{if(r??=new AudioContext,r.state!=="running"&&await r.resume(),D)return;if(!o){const I=r.createAnalyser();I.fftSize=u.length*2,I.smoothingTimeConstant=.78;for(let F=0;F<=n;F++){const z=40*350**(F/n);s[F]=Math.min(u.length,Math.max(F?s[F-1]+1:1,Math.round(z*I.fftSize/r.sampleRate)))}I.connect(r.destination),o=I}let B=r.createMediaElementSource(A);T&&(a=[160,1100,4500].map((I,F)=>{const z=r.createBiquadFilter();return z.type=["lowshelf","peaking","highshelf"][F],z.frequency.value=I,z.gain.value=c[F],B.connect(z),B=z,z}),l=r.createGain(),l.gain.value=10**(d/20),B.connect(l),B=l),B.connect(o),D=!0,C()}catch{C()}}}return{connect:b,configure:h}}const Z_="modulepreload",j_=function(i){return"/ipod/"+i},bc={},Gu=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let l=function(c){return Promise.all(c.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=o?.nonce||o?.getAttribute("nonce");s=l(t.map(c=>{if(c=j_(c),c in bc)return;bc[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":Z_,d||(u.as="script"),u.crossOrigin="",u.href=c,a&&u.setAttribute("nonce",a),document.head.appendChild(u),d)return new Promise((f,g)=>{u.addEventListener("load",f),u.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};function K_(i,e,t){const n=getComputedStyle(e),s=e.offsetTop,r=e.offsetWidth,o=e.firstElementChild.clientHeight;i.save(),i.fillStyle=getComputedStyle(e.closest(".ipod-lcd")).backgroundColor,i.fillRect(0,s,i.canvas.width,i.canvas.height-s),i.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,i.textBaseline="middle";for(const a of Array.from(e.children)){const l=a,c=l.offsetTop,d=l.classList.contains("selected");if(d){const _=i.createLinearGradient(0,c,0,c+o);_.addColorStop(0,"#6eb6f8"),_.addColorStop(1,"#2371ce"),i.fillStyle=_,i.fillRect(0,c,r,o)}i.fillStyle=d?"white":n.color;const h=c+o/2,u=l.querySelector(".lcd-setting-value"),f=l.querySelector(".lcd-menu-arrow"),g=u?u.offsetLeft:r-(f?38:14);i.save(),i.beginPath(),i.rect(14,c,Math.max(0,g-14),o),i.clip(),i.fillText(l.firstChild?.textContent??"",14,h),i.restore(),u&&i.fillText(u.textContent??"",u.offsetLeft,h),f&&(i.beginPath(),i.moveTo(r-28,h-8),i.lineTo(r-20,h),i.lineTo(r-28,h+8),i.lineWidth=4,i.strokeStyle=i.fillStyle,i.stroke())}if(!t.hidden){const a=i.canvas.width,l=i.createLinearGradient(r,0,a,0);l.addColorStop(0,"#b8c1ca"),l.addColorStop(.17,"#dbe2e8"),l.addColorStop(1,"#eaf0f4"),i.fillStyle=l,i.fillRect(r,s,a-r,t.offsetHeight);const c=t.firstElementChild,d=i.createLinearGradient(r,0,a,0);d.addColorStop(0,"#6388ae"),d.addColorStop(.09,"#77a3cf"),d.addColorStop(.24,"#b9d8ef"),d.addColorStop(.36,"#89b5df"),d.addColorStop(.6,"#7caddd"),d.addColorStop(1,"#94bfe9"),i.fillStyle=d,i.fillRect(r,s+c.offsetTop,a-r,c.offsetHeight)}i.restore()}function J_(i,e){const t=document.createElement("canvas");t.width=640,t.height=480,t.setAttribute("layoutsubtree",""),t.setAttribute("content","drawable"),i.setAttribute("drawable","");const n=document.createElement("div");n.className="lcd-source",n.setAttribute("aria-hidden","true"),n.append(t),document.body.append(n);const s=t.getContext("2d"),r=document.createElement("canvas");r.width=t.width,r.height=t.height;const o=r.getContext("2d"),a=r.cloneNode(),l=a.getContext("2d"),c=new as(r);c.colorSpace=Bt,c.anisotropy=8;const d=matchMedia("(prefers-reduced-motion: reduce)");let h,u=0,f=!1;function g(){c.needsUpdate=!0,e()}function _(){const C=h;if(h=void 0,!C&&u&&!d.matches)return;if(cancelAnimationFrame(u),u=0,!C||d.matches||!f){o.drawImage(t,0,0),f=!0,g();return}l.drawImage(r,0,0);const b=performance.now(),{width:A,height:T}=r,D=i.querySelector("header").offsetHeight,N=T-D,B=C==="forward"?1:-1;function I(F){const z=d.matches?1:Math.min(1,(F-b)/180),q=B*Math.round(A*z*(2-z));o.drawImage(t,0,0,A,D,0,0,A,D),o.drawImage(a,0,D,A,N,-q,D,A,N),o.drawImage(t,0,D,A,N,B*A-q,D,A,N),g(),u=z<1?requestAnimationFrame(I):0}I(b)}let m=!!(s.drawElementImage&&t.requestPaint),p=0,M=!1;const x=i.querySelector("header");let v="",y=-1;async function S(){if(!M){M=!0;try{const{default:C}=await Gu(async()=>{const{default:A}=await import("./html2canvas.esm-DXEQVQnt.js");return{default:A}},[]);let b;do{b=p;const A=await C(i,{scale:1,width:640,height:480,logging:!1,ignoreElements:T=>T.tagName==="CANVAS"||T.tagName==="MAIN"||T.id==="startup"});b===p&&(s.drawImage(A,0,0),v=x.outerHTML,_())}while(b!==p&&y!==p)}finally{M=!1}}}function E(C){C&&(h=C),p++,m?t.requestPaint():S()}if(m){let C=-1;t.append(i),t.addEventListener("paint",()=>{if(!(!m||C===p))try{s.drawElementImage(i,0,0,640,480),C=p,_()}catch{m=!1,n.append(i),E()}})}else n.append(i);return{texture:c,requestPaint:E,paintSelection(C,b){if(m||!f||h||v!==x.outerHTML){E();return}y=++p,K_(s,C,b),_()},get paintingSnapshot(){return M}}}const $_="data:audio/wav;base64,UklGRqQKAABXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YYAKAAAAAAAAAAAsACwAhgBZAAAAAABZAFkAAACn/wAAhgBZAPT+9P5ZAFkAp/9N/9T/hgCzACwAWQCzAIYAswDfAIYALAB6//T+Tf8AAAAA3wCSAQAA1P+GALMAZgFmAVkAev8sAN8ALAAsAIYAhgCGAAAAp/9ZAIYATf8h/wAATf96/1kATf+a/kH+uv3b/IH8mv6GACwAAACn/9T/swA5Ad8ALAAsAIH87vrU/3r/uv3U/ywAIf8U/qf/3wAAAN8AOQGGAHr/B/3B+hv7NP3H/pr++/t0+/T+swBmAewBOQHfADkBZgGzAL8B7AGzAJ8C+QLsAZIBZgEMAYYAvwGzAOwBjASSAdT/LADfAAwB3wAsAK78x/4MAfv7gfzH/kH+bv70/nr/jv30/gwBjv0U/tT/bv4U/hT+Qf6a/lkAZgGzAAwBkgFmAQAAbv5B/iH/WQAsADkBvwEh//T+swDfACwAIf/H/nr/DAHfAN8ARgJZAPT+OQFyAjkB5/37+2H9If/sAQUE3wCO/Xr/7AEMAW7+uv05AWYBWQDMAvkCOQH0/jT9FP4MAXICOQFyApIBbv5ZAFkAIf8AANT/mv4H/dT/AABN//kCswAU/m7+5/3n/fT+kgH0/gf9swBB/tv8AACGAHr/Qf4U/pr+bv7n/UH+If9u/sf+9P4U/uf99P6zAHr/x/4sAAAAswDfAE3/mv4h/9T/p//U/wwBJQMFBJIB1P/U/9T/1P/U/7MAhgAsALMAkgFGAhkCvwFGAp8CkgHn/dv8hgCSAZIB5QRsBVID7AFmAZIBev8AAOUEMgTfAAwBDAEMAQwBWQCn/6f/hgCGABT+lPrh+Qf9p/96/7r9bv4sAE3/x/6n/wAAAAC1+RDskeFK5mH9KBzZMX8xVRyO/evh2dXY3ALy2AqCHHsfXRJGAqL0tutD8Cf8ZQjXEaMUKg5h/YPuV+c36IL1bAXKEN0VUBHFBY/2nPA19jT9pQa9DyoOXwSU+uLy4vJU/DcPwCi6KyUKGOJuyWjFE9eP9u8aZTbkOfsip//Y4yzZ8t6j7dT/PRMuIPUe0Q0V9zfo/uYC8uwBJBFcGd0V3gfI91zyHPTo9k3/MgRmAQAALABmAYYALABfBPkC9P5mAX8DUgPZA1IDOQH0/o79Qf4sAJr+gfz0/nICEgXFBdkDAAAb+074m/cB+RT+fwOlBtIGfwOa/kj7+/s0/SH/nwLMAmYBWQDn/Sf8zvu6/fT+If/sAawDUgNGAiH/J/zO+xT+WQCSAX8D7AHfAFIDZgEU/o79x/5N/7r9bv7fAL8BcgLfAOf9NP1u/qf/1P8h/+f9jv2O/dv8jv2a/m7+Tf85AcwCOQFh/TT95/0H/W7+p/96/yH/FP66/a789P4ZAm7+uv1GAgwBmv70/mYBcgJB/if8FP66/dv8Qf70/tT/3wCGAE3/5/2a/kH+FP4ZAn8DDAHU/wAAswBN/0H+WQBN/479FP4h/xkCjAQlA9T/ev8ZAsf+NP2GAEH+Tf+sAyUDWQCa/tT/If8h/wwBmv6zAOUEzAKn/0H+p/8sACH/9P4sAOwBDAFN//T+If/U/ywA7AFSAwAAFP45AZIBLAAh/7r9bv4AAAwBev8U/t8ADAFN//T+If9mAZ8CkgFB/hT+hgAH/Sf8If8AACwAp/+n/6f/9P7b/Af91P+zADkB9P50+/v7mv4sAEH+p/8lAywATf8AAAAAswAsAE3/ev9yAlkAQf7sAQAATf8lA38DZgF6/wAA1P8AAIYAx/4MAX8DGQKGAAAAWQDU/9T/swBZACwALADU/3r/p/9N//T+x/4h/4YAAABN/wAAp/9N/3r/p/9N/03/Tf/H/oYA3wB6/98ARgI5AXr/If/fAOwBLAAh/1kAWQDU/1kAhgAsAHr/1P8MAd8A3wAsAKf/swAMAaf/mv56/7MALAAAALMAGQIlA+wBLABZADkB3wDU/7MAOQGzADkBLABN/98AvwEMAU3/If+zAFkA1P8AAG7+Yf30/jkBGQJZAPT+1P8sAKf/LAAAAKf/AADU/3r/1P8MAXICDAF6/wAAWQAsAFkAWQAsAAAAswCGACwA3wCGAIYADAGzACwALADfAKf/ev85Acf+uv0AAHr/x/5N/wAAev9B/nr/AAB6/4YAWQAAAIYAhgDU/3r/p/8sAIYAp/8AAHICJQO/AQAAp/9ZAHr/ev+zAFkALACGACwA1P/U/9T/Tf/U/4YAp//U/7MAhgCGAHr/5/3b/GH9Tf96/ywAkgE5AbMAhgBZAFkAWQCGAIYAswCGAAAALAAsACwAhgCGAIYA3wDMAjIEnwLfANT/If8h/03/1P8sAKf/p/9mASwAbv70/sf+mv7U/2YBzALsAdT/Tf96/5r+Qf7U/1kALABN/yH/3wAsAE3/DAGGAJr+9P4AAKf/x/66/SH/cgJmAaf/DAFmAYYAhgBZAIYALAB6/0H+x/6zAFkAIf+a/sf+p/8AACwALADH/iH/DAEsAE3/p/9N/8f+mv4h/5r+bv5N/8f+9P4h/0H+9P4sADkBev/0/jkBev9B/iwAp/8h/03/ev9N/3r/WQCn/03/1P9N/3r/p/+n/3r/p//U/3r/p/96/03/hgA5AQwBWQDU/3r/If9ZAGYBWQDU/wAA1P/U/9T/p/8AAIYAZgFGAmYB1P+zABkCOQEAAKf/ZgG/AfT+9P4sAPT+Tf/U//T+If8AAN8AOQEAAE3/ZgFmAXr/LACzAAAA9P56/zkB1P96/wAA9P7U/4YAp/8h/6f/hgDU/1kADAEsAN8AkgGzACwAWQCGAIYAhgBZAFkAswAAACH/p/+zADkBDAGGADkBDAGGADkBswDU/9T/1P+n/wAAWQCn/9T/LAD0/nr/WQBN/8f+Tf8sALMAAADH/nr/DAEAAHr/WQCzALMALAAMATkBAABZAAAAIf8AALMAswBZAFkAhgCGALMAWQB6/yH/p/8sAIYALADU/6f/p/9ZAKf/x/4AAIYALADU/9T/AAAAACwAp/96/wAAp//U/ywAAAB6/yH/1P8sANT/AAAsAFkAp/9N/yH/ev+n/8f+p/85AdT/ev8sACwALAAsACwAWQCGACwAAADU//T+x/5N/03/ev8AAIYAAAAh/3r/9P70/qf/p/+n/6f/LACGAAAAhgBZAE3/ev/U/6f/1P8sALMAWQAsAFkAAACn/9T/1P96/6f/AACGAIYAWQCzAIYALABZAFkAAACn/9T/WQCzAFkAAACn/3r/p/+n/6f/p//U/ywALAAsAFkA1P9N/6f/AADU/6f/p/8AAFkAAACn/9T/p/8AAFkAAACn/9T/LADU/wAAhgAAAKf/AADU/9T/AADU/6f/AAAAAKf/LAAsANT/AAAsACwAAAAsACwA1P/U/9T/1P/U/wAAAAAAAAAAAAAAANT/1P8sAAAA1P8sACwALAAAANT/AAAAAAAAAAAAAAAAAAAAANT/AAAsACwAAAAAAAAA1P8AAAAAAAAAAAAALAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";let Zn,Ss,Io,wc=0;function Vu(i){return Io??=fetch($_).then(e=>{if(!e.ok)throw new Error(`Click-wheel sound returned HTTP ${e.status}`);return e.arrayBuffer()}).then(e=>i.decodeAudioData(e)).catch(e=>{throw Io=void 0,e}),Io}async function Q_(){window.AudioContext&&(Zn??=new AudioContext({latencyHint:"interactive"}),await Vu(Zn))}function ev(){const i=Zn;if(!i)return;const e=++wc,t=performance.now();Promise.all([Vu(i),i.state==="running"?void 0:i.resume()]).then(([n])=>{if(e!==wc||performance.now()-t>150)return;Ss||(Ss=i.createGain(),Ss.gain.value=.5,Ss.connect(i.destination));const s=i.createBufferSource();s.buffer=n,s.connect(Ss),s.start()}).catch(()=>{})}function Ec(){window.AudioContext&&(Zn??=new AudioContext({latencyHint:"interactive"}),Zn.state!=="running"&&Zn.resume().catch(()=>{}))}function tv(){if(!Zn||Zn.state!=="running")return;const i=Zn;for(let e=0;e<6;e++){const t=i.currentTime+Math.floor(e/2)*.85+e%2*.21,n=i.createOscillator(),s=i.createGain();n.frequency.value=880,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.12,t+.01),s.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(s).connect(i.destination),n.onended=()=>{n.disconnect(),s.disconnect()},n.start(t),n.stop(t+.16)}}function Tc(i){const[e,t,n]=i.replace(",",".").split(":").map(Number);return e*3600+t*60+n}function nv(i){const e=[];for(const t of i.trim().replace(/\r/g,"").split(/\n[ \t]*\n/)){const n=t.match(/^(?:\d+\n)?(\d+:\d{2}:\d{2}[,.]\d{3}) --> (\d+:\d{2}:\d{2}[,.]\d{3})[^\n]*\n([\s\S]+)/);if(!n)continue;const s=Tc(n[1]),r=Tc(n[2]);r>s&&e.push({start:s,end:r,text:n[3].trim()})}return e.sort((t,n)=>t.start-n.start)}function iv(i,e){const t=document.createElement("section");t.className="lcd-lyrics";let n=[],s="",r,o,a=-1,l=0,c,d;function h(){clearTimeout(d),c=void 0}function u(){const f=i(),g=n.findIndex(p=>p.end>f),_=g>=0&&n[g].start<=f?g:-1,m=g<0?Math.max(0,n.length-1):g;return a===_&&l===m?!1:(a=_,l=m,!0)}return{panel:t,follow:h,sync:u,async open(f){if(h(),o===f&&n.length)return;r?.abort();const g=r=new AbortController;o=f,n=[],s="Loading lyrics…";try{const _=await fetch("/ipod/"+f,{signal:g.signal});if(!_.ok)throw new Error("Unavailable subtitles");const m=nv(await _.text());if(g.signal.aborted)return;n=m}catch{if(g.signal.aborted)return}s="Lyrics unavailable",u(),e()},turn(f){n.length&&(c=Math.max(0,Math.min(n.length-1,(c??l)+f)),clearTimeout(d),d=window.setTimeout(()=>{h(),e()},3e3),e())},render(){if(u(),t.replaceChildren(),!n.length){t.textContent=s;return}const f=Math.max(0,Math.min((c??l)-1,n.length-3));for(let g=f;g<Math.min(f+3,n.length);g++){const _=document.createElement("p");_.textContent=n[g].text,_.classList.toggle("current",g===a),t.append(_)}}}}function Wu(i){const e=Number(on("rating."+i.file));return Number.isInteger(e)&&e>=0&&e<=5?e:0}function Cc(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function sv(i,e,t,n,s){const r=new Audio,o=e.connect(r,!0);r.preload="none",r.volume=t.playbackVolume;let a=[],l=[],c=t.shuffle;function d(K){if(K==="Songs")return Cc(l);if(K!=="Albums")return l.slice();const te=new Map;for(const k of l){const ee=JSON.stringify([k.artist,k.album]);te.has(ee)||te.set(ee,[]),te.get(ee).push(k)}return Cc([...te.values()]).flatMap(k=>k.sort((ee,le)=>ee.track-le.track))}function h(){const K=a[u];K&&t.shuffle!==c&&(a=d(t.shuffle),u=a.indexOf(K)),c=t.shuffle,r.volume=t.playbackVolume,r.playbackRate=K?.kind==="audiobook"?t.audiobookRate:1;const te=K?.gainDb;e.configure(t.eq,t.soundCheck&&typeof te=="number"&&Number.isFinite(te)?Math.max(-24,Math.min(12,te)):0)}let u=-1,f="",g=0,_="progress",m,p=-1;const M=document.createElement("section");M.className="lcd-playing",M.innerHTML=`<div class="lcd-counter"></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-rating" role="img"></div>
    <div class="lcd-times"><span></span><span></span></div>`;const x=M.querySelector(".lcd-rating");for(let K=0;K<5;K++)x.append(document.createElement("span"));const v=iv(()=>r.currentTime,()=>{_==="lyrics"&&!M.hidden&&i()});M.append(v.panel);const y=M.querySelector("img");y.onload=i,y.onerror=()=>{_==="artwork"&&(_="rating"),i()};const S=M.querySelector(".lcd-counter"),[E,C,b]=Array.from(M.querySelectorAll(".lcd-credits > *")),A=M.querySelector(".lcd-level > div"),[T,D]=Array.from(M.querySelectorAll(".lcd-times span"));function N(K){return`${Math.floor(K/60)}:${String(K%60).padStart(2,"0")}`}function B(){clearTimeout(m),v.follow(),_="progress"}function I(K){_="volume",r.volume=t.adjustPlaybackVolume(K),clearTimeout(m),m=window.setTimeout(()=>{B(),M.hidden||i()},2e3),i()}function F(){f="",o(),r.play().catch(K=>{K.name!=="AbortError"&&(f="Unable to play",i())})}let z,q;function Y(){if(q?.kind==="audiobook"){const K=r.ended?0:z??r.currentTime;Gt("book."+q.file,String(K))}}function V(K){const te=K.chapters;if(!te?.length)return-1;const k=te.findIndex(ee=>ee.start>(z??r.currentTime));return k<0?te.length-1:k-1}let O=0;function U(){a[u]&&(Y(),Gt("playback",JSON.stringify({file:a[u].file,seconds:r.ended&&q?.kind==="audiobook"?0:z??r.currentTime,queue:a.map(K=>K.file),original:l.map(K=>K.file)})),O=performance.now())}r.onloadedmetadata=()=>{z!==void 0&&Number.isFinite(r.duration)&&(r.currentTime=Math.min(z,r.duration),z=void 0)},r.addEventListener("seeked",U),window.addEventListener("pagehide",U),document.addEventListener("visibilitychange",()=>{document.hidden&&U()});function W(K,te,k){const ee=_==="lyrics";Y(),B(),u=K;const le=a[K];q=le;const Ce=le.kind==="audiobook"?Number(on("book."+le.file)):0;z=k??te??(Number.isFinite(Ce)&&Ce>0?Ce:void 0),g=Wu(le);const _e="/ipod/";r.src=_e+le.file,ee&&le.lyrics&&(_="lyrics",v.open(le.lyrics)),h(),y.getAttribute("src")!==_e+le.cover&&(y.src=_e+le.cover),C.textContent=le.artist,b.textContent=le.album,te===void 0?(F(),U()):(r.preload="metadata",r.load()),i()}return r.onplay=i,r.onpause=()=>{U(),i()},r.ondurationchange=r.ontimeupdate=()=>{if(!r.paused&&performance.now()-O>=5e3&&U(),_==="lyrics"){!M.hidden&&v.sync()&&i();return}!M.hidden&&_!=="volume"&&(p!==Math.floor(r.currentTime)||M.dataset.duration!==String(r.duration))&&i()},r.onerror=()=>{f="Unable to play",i()},r.onended=()=>{!r.ended||!a[u]||(q?.kind==="audiobook"?U():s(a[u]),t.repeat==="One"?W(u):u+1<a.length?W(u+1):t.repeat==="All"&&a.length?W(0):i())},{applySettings:h,restore(K){const te=on("playback");if(!(!te||u>=0))try{const k=JSON.parse(te);if(!k||!Number.isFinite(k.seconds)||k.seconds<0)return;const ee=new Map(K.map(_e=>[_e.file,_e])),le=ee.get(k.file);if(!le)return;const Ce=_e=>Array.isArray(_e)?_e.flatMap(He=>ee.get(He)??[]):[];a=Ce(k.queue),a.includes(le)||(a=[le]),l=Ce(k.original),l.includes(le)||(l=a.slice()),W(a.indexOf(le),k.seconds)}catch{}},panel:M,get volume(){return Math.min(r.volume,t.volumeLimit)},get active(){return u>=0},get paused(){return r.paused},render(){const K=a[u],te=V(K);E.textContent=K.chapters?.[te]?.title??K.title,C.textContent=te>=0?K.title:K.artist,S.textContent=f||(te>=0?`Chapter ${te+1} of ${K.chapters.length}`:`${u+1} of ${a.length}`);const k=Number.isFinite(r.duration)?r.duration:0;p=Math.floor(r.currentTime),M.dataset.duration=String(r.duration),M.dataset.mode=_,_==="lyrics"&&v.render(),_==="rating"&&(Array.from(x.children).forEach((le,Ce)=>{le.textContent=Ce<g?"★":"·"}),x.setAttribute("aria-label",g+" of 5 stars")),T.textContent=N(p),D.textContent=k?"−"+N(Math.ceil(Math.max(0,k-r.currentTime))):"−–:––";const ee=_==="volume"?r.volume:k?r.currentTime/k:0;A.style.width=`${100*Math.min(1,ee)}%`},start(K,te,k,ee){l=K.slice(),c=t.shuffle,a=d(k?"Songs":c);const le=k?0:a.indexOf(K[te]);!k&&c!=="Off"&&(a=[...a.slice(le),...a.slice(0,le)]);const Ce=l;return W(k||c!=="Off"?0:le,void 0,ee),_e=>{l!==Ce||r.ended||r.error||(_e?r.pause():r.paused&&F())}},toggle(){u<0||(r.paused?F():r.pause())},skip(K){const te=q?.chapters;if(q&&te?.length){const k=V(q),ee=K<0&&(z??r.currentTime)-te[k].start>3?k:Math.max(0,k+K);if(ee<te.length){r.readyState===0?z=te[ee].start:(z=void 0,r.currentTime=te[ee].start),U(),i();return}}K<0&&(r.currentTime>3||u===0)?r.currentTime=0:u+K>=0&&u+K<a.length&&W(u+K)},startScan(K){if(u<0||!Number.isFinite(r.duration))return;const te=r.src,k=!r.paused,ee=performance.now();r.pause();function le(){if(r.src!==te)return;const _e=performance.now()-ee>1800?3:1;r.currentTime=Math.max(0,Math.min(r.duration-.05,r.currentTime+_e*K))}le();const Ce=window.setInterval(le,150);return()=>{clearInterval(Ce),k&&r.src===te&&F()}},nextDisplayMode(){clearTimeout(m);const K=a[u].lyrics;_==="rating"&&K?(_="lyrics",v.open(K)):_==="lyrics"||_==="rating"?B():_==="seek"?_=y.naturalWidth?"artwork":"rating":_=_==="artwork"?"rating":"seek",i()},resetBar:B,turn(K){if(_==="lyrics")return v.turn(K);if(_==="rating"){const te=Math.max(0,Math.min(5,g+K));te!==g&&(g=te,Gt("rating."+a[u].file,String(g)),n(),i())}else _==="seek"?(Number.isFinite(r.duration)&&(r.currentTime=Math.min(r.duration,Math.max(0,r.currentTime+K*5))),i()):I(K)}}}function rv(){const i=new Map;function e(t){const n=i.get(t);if(n)return n;let s={count:0,lastPlayed:0};try{const r=JSON.parse(on("plays."+t)??"null");r&&Number.isSafeInteger(r.count)&&r.count>0&&Number.isFinite(r.lastPlayed)&&(s={count:r.count,lastPlayed:r.lastPlayed})}catch{}return i.set(t,s),s}return{finish(t){const n={count:e(t.file).count+1,lastPlayed:Date.now()};i.set(t.file,n),Gt("plays."+t.file,JSON.stringify(n))},playlists(t){const n=t.filter(r=>e(r.file).count>0).sort((r,o)=>e(o.file).lastPlayed-e(r.file).lastPlayed),s=n.slice().sort((r,o)=>e(o.file).count-e(r.file).count);return{recent:n,most:s.slice(0,25)}}}}function ov(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.firstName=="string"&&typeof e.lastName=="string"&&!!(e.firstName+e.lastName).trim()&&Array.isArray(e.fields)&&e.fields.every(t=>t&&typeof t.label=="string"&&typeof t.value=="string")}function Uo(i,e){return(e?[i.lastName,i.firstName]:[i.firstName,i.lastName]).filter(Boolean).join(e?", ":" ")}function av(){const i={name:"Contacts",children:[]};let e=[];return{menu:i,async load(){const t=await fetch("/ipod/contacts/library.json");if(!t.ok||t.headers.get("content-type")?.includes("text/html"))return;const n=await t.json();if(!Array.isArray(n)||!n.every(ov))throw new Error("Invalid contacts catalog");e=n},update(t,n){i.children=e.slice().sort((s,r)=>Uo(s,t).localeCompare(Uo(r,t))).map(s=>({name:Uo(s,n),contact:s}))}}}const Ds=4;function lv(i,e,t){for(const n of e.fields.slice(t,t+Ds)){const s=document.createElement("li");s.className="lcd-contact-field";const r=document.createElement("small");r.textContent=n.label;const o=document.createElement("span");o.textContent=n.value,s.append(r,o),i.append(s)}}function cv(i){const e=["Movies","Music Videos","TV Shows","Video Podcasts"].map(_=>({name:_,children:[]})),t={name:"Videos",children:[...e]};async function n(){const _=await fetch("/ipod/videos/library.json");if(!_.ok||_.headers.get("content-type")?.includes("text/html"))return;const m=await _.json();if(Array.isArray(m))for(const p of e)p.children=m.filter(M=>M&&typeof M.title=="string"&&typeof M.file=="string"&&Array.isArray(M.categories)&&M.categories.includes(p.name)).map(M=>({name:M.title,video:M.file}))}const{ctx:s,texture:r}=js(),o=document.createElement("video");o.playsInline=!0,o.preload="none";let a=!1,l=!0,c=!1,d,h="";function u(){if(!a)return;if(s.fillStyle="#000",s.fillRect(0,0,320,240),o.readyState>=2&&o.videoWidth){const m=240/o.videoHeight,p=l?Math.min(320/o.videoWidth,m):m,M=o.videoWidth*p,x=o.videoHeight*p;s.drawImage(o,(320-M)/2,(240-x)/2,M,x)}const _=h||(o.ended?"Replay":o.paused&&o.readyState>=2?"Paused":"");if(c&&!h&&Number.isFinite(o.duration)&&o.duration>0){const m=Math.floor(o.currentTime),p=Math.ceil(Math.max(0,o.duration-o.currentTime)),M=E=>`${Math.floor(E/60)}:${String(E%60).padStart(2,"0")}`,x=22,v=194,y=276,S=9;s.save(),s.beginPath(),s.roundRect(x,v,y,S,3),s.strokeStyle="rgba(255,255,255,.8)",s.lineWidth=1,s.fillStyle="rgba(0,0,0,.55)",s.fill(),s.stroke(),s.clip(),s.fillStyle="#f6f6f6",s.fillRect(x,v,y*Math.min(1,o.currentTime/o.duration),S),s.restore(),s.font="bold 13px sans-serif",s.fillStyle="#fff",s.save(),s.shadowColor="#222",s.shadowBlur=2,s.textAlign="left",s.fillText(M(m),x,222),s.textAlign="right",s.fillText("−"+M(p),x+y,222),s.restore()}else _&&(s.fillStyle="rgba(0,0,0,.72)",s.fillRect(0,212,320,28),s.fillStyle="#fff",s.textAlign="center",s.font="600 13px sans-serif",s.fillText(_,160,231));r.needsUpdate=!0,i()}function f(){d=void 0,u(),a&&!o.paused&&!o.ended&&o.requestVideoFrameCallback&&(d=o.requestVideoFrameCallback(f))}function g(){h="",o.play().catch(_=>{!a||_.name==="AbortError"||(h="Unable to play video",u())})}return o.onplaying=()=>{h="",d===void 0&&f()},o.ontimeupdate=()=>{"requestVideoFrameCallback"in o||u()},o.onloadeddata=o.onseeked=o.onpause=o.onended=u,o.onerror=()=>{h="Unable to load video",u()},{menu:t,texture:r,loadLibrary:n,open(_,m,p){a=!0,l=p,c=!1,o.src="/ipod/"+_,o.volume=m,g(),u()},toggle(){o.paused?g():o.pause()},get scrubbing(){return c},toggleScrubber(){c=!c,u()},seek(_){Number.isFinite(o.duration)&&(o.currentTime=Math.max(0,Math.min(o.duration,o.currentTime+_)))},setVolume(_){o.volume=_},close(){a=!1,d!==void 0&&o.cancelVideoFrameCallback(d),d=void 0,o.pause(),o.removeAttribute("src"),o.load()}}}const uv="/ipod/assets/breakdance-blue-Bsmvjc_L.webp",hv="/ipod/assets/breakdance-handstand-CBN06EmE.webp",dv="/ipod/assets/breakdance-profile-C1p5wprQ.webp",fv="/ipod/assets/breakdance-trio-DpGTCjrR.webp",pv="/ipod/assets/campaign-pink-CEKyC_HX.webp",mv="/ipod/assets/campaign-purple-RODjmsAw.webp",gv="/ipod/assets/dance-blue-Ds4gfDfF.webp",_v="/ipod/assets/dance-lime-CzjdZ8HW.webp",vv="/ipod/assets/dance-magenta-DOeNnVAO.webp",xv="/ipod/assets/dance-yellow-RH4hwqbl.webp",Mv="/ipod/assets/hip-hop-duet-Cvn7QuLk.webp",yv="/ipod/assets/hip-hop-green-7xmP9EXA.webp",Sv="/ipod/assets/hip-hop-pink-8VpYNYbf.webp",Av="/ipod/assets/portrait-fuchsia-CX_LhqIr.webp",bv="/ipod/assets/portrait-headband-C6kimeS9.webp",wv="/ipod/assets/portrait-mint-CT_gx3Z5.webp",Ev="/ipod/assets/portrait-scarlet-DKK-wY88.webp",Tv="/ipod/assets/portrait-sky-BphYGuXU.webp",Cv="/ipod/assets/portrait-violet-zI_WgBBb.webp",Rv="/ipod/assets/rock-green-CDS9XUw7.webp",Pv="/ipod/assets/rock-purple-cCXTPUTY.webp",Lv="/ipod/assets/rock-yellow-3_dMfXfM.webp",Dv="/ipod/assets/saturday-blue-BOMiconG.webp",Iv="/ipod/assets/saturday-green-DHlVxpOD.webp",Uv="/ipod/assets/saturday-reach-beRkcB-g.webp",Nv="/ipod/assets/stereo-rock-duet-yw3cxo-B.webp",Fv="/ipod/assets/stereo-rock-gold-D57N45Eb.webp",Ov="/ipod/assets/stereo-rock-jump-DJZm0RKF.webp",Bv="/ipod/assets/wired-green-C2svlXSB.webp",kv="/ipod/assets/wired-orange-gQE8JwF6.webp",zv=["Off","Push Across","Push Down","Wipe Across","Wipe Down","Wipe From Center","Cube Across","Cube Down","Dissolve","Page Flip","Radial","Swirl"],Et=320,yt=240,Rc=Uint16Array.from({length:256},(i,e)=>{const t=e/255;return Math.round(4095*(t<=.04045?t/12.92:((t+.055)/1.055)**2.4))}),Hv=Uint8ClampedArray.from({length:4096},(i,e)=>{const t=e/4095;return 255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055)});function Gv(i,e){const t=document.createElement("canvas");t.width=Et,t.height=yt;const n=t.getContext("2d",{willReadFrequently:!0});function s(l){return n.drawImage(l,0,0,Et,yt),n.getImageData(0,0,Et,yt).data}const r=s(i),o=s(e),a=new ImageData(Et,yt);return a.data.fill(255),(l,c)=>{for(let d=0;d<r.length;d+=4)for(let h=d;h<d+3;h++){const u=Rc[r[h]];a.data[h]=Hv[Math.round(u+(Rc[o[h]]-u)*c)]}l.putImageData(a,0,0)}}function Pc(i,e,t,n){const s=n?yt:Et,r=n?Et:yt,o=Math.sin(t),a=Math.cos(t);if(a<1e-4)return;const l=h=>{const u=(h-.5)*s,f=s/2,g=1/(1.6-.6*(a-u/f*o));return{pos:s/2+(u*a+f*o)*g,extent:r*g}};let c=l(0);const d=Math.ceil(s/2);for(let h=0;h<d;h++){const u=l((h+1)/d),f=u.pos-c.pos;if(f>0){const g=(r-c.extent)/2;n?i.drawImage(e,0,h*e.height/d,e.width,e.height/d,g,c.pos,c.extent,f+.6):i.drawImage(e,h*e.width/d,0,e.width/d,e.height,c.pos,g,f+.6,c.extent)}c=u}}function Vv(i,e,t,n,s){const r=(o,a=0,l=0)=>i.drawImage(o,a,l,Et,yt);if(e.startsWith("Cube")){i.fillStyle="#08090a",i.fillRect(0,0,Et,yt);const o=s*Math.PI/2,a=e==="Cube Down",l=a?-1:1;Pc(i,t,-o*l,a),Pc(i,n,(Math.PI/2-o)*l,a);return}if(e.startsWith("Push")){const o=e==="Push Across"?Et:0,a=o?0:-yt;r(t,-o*s,-a*s),r(n,o*(1-s),a*(1-s));return}if(r(t),i.save(),e==="Page Flip"){r(n);const o=Et*(1-s),a=Math.sin(s*Math.PI)*54;if(o>0&&i.drawImage(t,0,0,t.width*o/Et,t.height,0,0,o,yt),a>.1){i.beginPath(),i.moveTo(o,0),i.quadraticCurveTo(o-a*.45,yt*.5,o-a,yt),i.quadraticCurveTo(o+a*.25,yt*.58,o,0),i.clip();const l=i.createLinearGradient(o-a,0,o+a*.1,0);l.addColorStop(0,"#697480"),l.addColorStop(.55,"#eff1f3"),l.addColorStop(1,"#a3abb3"),i.fillStyle=l,i.fillRect(o-a,0,a*1.2,yt)}}else{if(i.beginPath(),e==="Wipe Across")i.rect(0,0,Et*s,yt);else if(e==="Wipe Down")i.rect(0,0,Et,yt*s);else if(e==="Wipe From Center")i.rect(Et*(1-s)/2,yt*(1-s)/2,Et*s,yt*s);else{const o=Math.hypot(Et,yt)/2+2,a=-Math.PI/2,l=2*Math.PI*s,c=e==="Swirl"?Math.PI*1.5:0,d=c?64:1,h=(u,f)=>i.lineTo(Et/2+o*u*Math.cos(a+c*u+f),yt/2+o*u*Math.sin(a+c*u+f));i.moveTo(Et/2,yt/2);for(let u=1;u<=d;u++)h(u/d,0);i.arc(Et/2,yt/2,o,a+c,a+c+l);for(let u=d;u>=0;u--)h(u/d,l);i.closePath()}i.clip(),r(n)}i.restore()}function Wv(i){const e=document.createElement("canvas");e.width=Et,e.height=yt;const t=e.getContext("2d"),n=new as(e);n.colorSpace=Bt,n.generateMipmaps=!1,n.minFilter=It;let s=0,r=0;function o(){s++,r&&(cancelAnimationFrame(r),r=0,i(null))}async function a(l,c,d,h){if(l==="Off"){o();return}const u=++s;try{await Promise.all([c.decode(),d.decode()])}catch{u===s&&o();return}if(u!==s)return;let f=c;if(r){const x=e.cloneNode();x.getContext("2d").drawImage(e,0,0),f=x,cancelAnimationFrame(r)}const g=l==="Dissolve"?Gv(f,d):void 0,_=g?950:550;let m=performance.now(),p=0;function M(x){p+=Math.min(80,Math.max(0,x-m)),m=x;const v=Math.min(1,p/_);if(v>=1){r=0,i(null);return}const y=v*v*(3-2*v);g?g(t,y):Vv(t,l,h?d:f,h?f:d,h?1-y:y),n.needsUpdate=!0,i(n),r=requestAnimationFrame(M)}M(m)}return{play:a,stop:o}}const Lc=[["saturday-blue","Saturday - Blue"],["breakdance-profile","Breakdance - Profile"],["portrait-scarlet","Portrait - Scarlet"],["dance-blue","Dance - Blue"],["breakdance-blue","Breakdance - Blue"],["stereo-rock-jump","Stereo Rock - Jump"],["breakdance-handstand","Breakdance - Handstand"],["dance-lime","Dance - Lime"],["portrait-violet","Portrait - Violet"],["campaign-purple","iPod Silhouettes · Purple"],["campaign-pink","iPod Silhouettes · Pink"],["wired-orange","iPod Silhouettes · Wired, October 2003"],["dance-yellow","Dance - Yellow"],["dance-magenta","Dance - Magenta"],["saturday-reach","Saturday - Reach"],["portrait-headband","Portrait - Headband"],["hip-hop-duet","Hip Hop - Duet"],["hip-hop-pink","Hip Hop - Pink"],["portrait-sky","Portrait - Sky"],["hip-hop-green","Hip Hop - Green"],["stereo-rock-duet","Stereo Rock - Duet"],["stereo-rock-gold","Stereo Rock - Gold"],["portrait-fuchsia","Portrait - Fuchsia"],["rock-yellow","Rock - Yellow"],["rock-purple","Rock - Purple"],["wired-green","iPod Silhouettes · Wired, November 2003"],["rock-green","Rock - Green"],["breakdance-trio","Breakdance - Trio"],["saturday-green","Saturday - Green"],["portrait-mint","Portrait - Mint"]];function Xv(i,e,t,n,s){const r=Lc.map(([,Y])=>({name:Y})),o={name:"Photo Library",children:r};function a(Y,V,O){const U="photos."+Y,W=on(U);let K=W&&V.includes(W)?W:O;return{name:Y,value:()=>K,initialIndex:()=>V.indexOf(K),children:V.map(te=>({name:te,action(){return K=te,Gt(U,te),"back"}}))}}const l=a("Time Per Slide",["Manual","2 Seconds","3 Seconds","5 Seconds","10 Seconds","20 Seconds"],"3 Seconds"),c=a("Repeat",["Off","On"],"Off"),d=a("Shuffle Photos",["Off","On"],"Off");on("photos.Transitions")==="Push"&&Gt("photos.Transitions","Push Across");const h=matchMedia("(prefers-reduced-motion: reduce)"),u=a("Transitions",zv,h.matches?"Off":"Dissolve"),f=Wv(t),g={name:"Slideshow Settings",children:[l,c,d,u]};let _,m;function p(Y){_=a("Music",["Off",...Y],"Off"),g.children=[l,_,c,d,u]}const M={name:"Photos",children:[o,g]},x={name:"Slideshow"};let v=[],y=0,S=!1,E;function C(){window.clearTimeout(E);const Y=parseInt(l.value());v.length&&!S&&Number.isFinite(Y)&&(E=window.setTimeout(()=>A(1),Y*1e3))}function b(Y){if(v=r.map((V,O)=>O),y=Y,d.value()==="On"){v.splice(Y,1);for(let V=v.length-1;V>0;V--){const O=Math.floor(Math.random()*(V+1));[v[V],v[O]]=[v[O],v[V]]}v.unshift(Y),y=0}S=!1,m=s(_.value()),C()}function A(Y){if(!v.length)return;const V=y+Y;if(V>=v.length&&c.value()!=="On"){D(),n();return}const O=v[y];y=c.value()==="On"?(V%v.length+v.length)%v.length:Math.max(0,V),e(),O!==v[y]&&z(O,v[y],Y<0),C()}function T(){S=!S,m?.(S),C()}function D(){f.stop(),window.clearTimeout(E),v=[],m?.(!0),m=void 0}const N=document.createElement("section");N.hidden=!0;const B=document.createElement("div");B.className="lcd-photo-grid";const I=document.createElement("div");I.className="lcd-photo-full",N.append(B,I);const F=[];function z(Y,V,O){const U=u.value(),W=on("photos.Transitions")===U;f.play(h.matches&&!W?"Off":U,F[Y],F[V],O)}function q(Y,V){const O=Y===x?v[y]??-1:r.indexOf(Y);if(N.hidden=Y!==o&&O<0,O<0&&f.stop(),N.hidden)return"";if(!F.length)for(const[W,K]of Lc){const te=document.createElement("div"),k=new Image;k.alt=K,k.onload=()=>{N.hidden||i()},k.src=new URL(Object.assign({"../assets/photos/breakdance-blue.webp":uv,"../assets/photos/breakdance-handstand.webp":hv,"../assets/photos/breakdance-profile.webp":dv,"../assets/photos/breakdance-trio.webp":fv,"../assets/photos/campaign-pink.webp":pv,"../assets/photos/campaign-purple.webp":mv,"../assets/photos/dance-blue.webp":gv,"../assets/photos/dance-lime.webp":_v,"../assets/photos/dance-magenta.webp":vv,"../assets/photos/dance-yellow.webp":xv,"../assets/photos/hip-hop-duet.webp":Mv,"../assets/photos/hip-hop-green.webp":yv,"../assets/photos/hip-hop-pink.webp":Sv,"../assets/photos/portrait-fuchsia.webp":Av,"../assets/photos/portrait-headband.webp":bv,"../assets/photos/portrait-mint.webp":wv,"../assets/photos/portrait-scarlet.webp":Ev,"../assets/photos/portrait-sky.webp":Tv,"../assets/photos/portrait-violet.webp":Cv,"../assets/photos/rock-green.webp":Rv,"../assets/photos/rock-purple.webp":Pv,"../assets/photos/rock-yellow.webp":Lv,"../assets/photos/saturday-blue.webp":Dv,"../assets/photos/saturday-green.webp":Iv,"../assets/photos/saturday-reach.webp":Uv,"../assets/photos/stereo-rock-duet.webp":Nv,"../assets/photos/stereo-rock-gold.webp":Fv,"../assets/photos/stereo-rock-jump.webp":Ov,"../assets/photos/wired-green.webp":Bv,"../assets/photos/wired-orange.webp":kv})[`../assets/photos/${W}.webp`],import.meta.url).href,F.push(k),te.append(k),B.append(te)}if(B.hidden=O>=0,I.hidden=O<0,O>=0){if(I.dataset.index!==String(O)){const W=F[O].cloneNode();W.onload=()=>{!N.hidden&&!I.hidden&&i()},I.replaceChildren(W),I.dataset.index=String(O)}}else{const K=Math.floor(V/30)*30;F.forEach((te,k)=>{const ee=te.parentElement;ee.hidden=k<K||k>=K+30,ee.classList.toggle("selected",k===V)})}const U=O>=0?O:V;return`${r[U].name}, ${U+1} of ${r.length}`}return{menu:M,library:o,entries:r,slideshow:x,setMusicChoices:p,transition:z,start:b,move:A,toggle:T,stop:D,panel:N,render:q}}function br(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function qv(i,e){const t=document.createElement("section");t.className="lcd-quiz";const n=document.createElement("div"),s=document.createElement("ol"),r=document.createElement("footer");t.append(n,s,r);const o=new Audio,a=e.connect(o);let l=[],c=[],d=[],h,u="closed",f="",g=0,_=0,m=0,p=0,M=0,x=12,v=100,y=0,S,E=0;function C(){return n.textContent=f,s.replaceChildren(...d.map((B,I)=>{const F=document.createElement("li");return F.textContent=B.title,F.classList.toggle("selected",I===p),F})),r.textContent=`Score: ${g}     ${_}/${m}`,[f,d[p]?.title,r.textContent].filter(Boolean).join(", ")}function b(B){u==="playing"&&(u="feedback",o.pause(),m++,B&&(_++,g+=v),f=B?`Correct! +${v}`:`Answer: ${h.title}`,i(),S=window.setTimeout(D,1500))}function A(){u="error",o.pause(),d=[],f="Clip unavailable. Press Center to try again.",i()}function T(){a();const B=E;o.play().catch(I=>{B===E&&I.name!=="AbortError"&&A()})}function D(){if(E++,l.length<2){u="empty",d=[],f="Add at least two songs to play.",i();return}c.length||(c=br(l)),h=c.pop(),d=br([h,...br(l.filter(B=>B!==h)).slice(0,4)]),p=y=M=0,v=100,u="loading",f="Loading clip…",o.src="/ipod/"+h.file,T(),i()}o.onloadedmetadata=()=>{if(u==="loading"){if(!Number.isFinite(o.duration)||o.duration<=0){A();return}x=Math.min(12,o.duration),M=Math.random()*Math.max(0,o.duration-x),o.currentTime=M}},o.onplaying=()=>{u==="loading"&&(u="playing",f="Name that tune",i())},o.ontimeupdate=()=>{if(u!=="playing")return;const B=Math.max(0,(o.currentTime-M)/x);if(B>=1){b(!1);return}if(v=Math.max(1,Math.ceil(100*(1-B))),Math.floor(B*5)>y&&d.length>1){y++;const I=d[p];d.splice(d.indexOf(br(d.filter(F=>F!==h))[0]),1),p=d.includes(I)?d.indexOf(I):Math.min(p,d.length-1),i()}},o.onended=()=>b(!1),o.onerror=()=>{(u==="loading"||u==="playing"||u==="paused")&&A()};function N(){u==="playing"?(u="paused",o.pause(),f="Paused",i()):u==="paused"&&(u="loading",f="Resuming…",T(),i())}return{panel:t,render:C,toggle:N,open(B,I){l=[...new Map(B.filter(F=>F.kind!=="audiobook").map(F=>[F.title.trim().toLocaleLowerCase(),F])).values()],c=[],g=_=m=0,o.volume=I,D()},updateLibrary(B,I){u==="empty"&&this.open(B,I)},turn(B){u==="playing"&&(p=Math.min(d.length-1,Math.max(0,p+B)),i())},select(){u==="playing"?b(d[p]===h):u==="paused"?N():u==="error"&&D()},close(){E++,u="closed",clearTimeout(S),o.pause(),o.removeAttribute("src"),o.load()}}}const Dc=2,As=6,Ic=i=>i.suit>=2;function Uc(){const i=Array.from({length:13},()=>[]),e=i[0];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)e.push({rank:r,suit:s,up:!1});for(let s=e.length-1;s>0;s--){const r=Math.floor(Math.random()*(s+1));[e[s],e[r]]=[e[r],e[s]]}for(let s=0;s<7;s++)for(let r=s;r<7;r++){const o=e.pop();o.up=s===r,i[As+r].push(o)}function t(s,r){const o=i[s.pile],a=o[s.index],l=i[r].at(-1);return!a?.up||r<Dc||r===s.pile||s.pile<As&&s.index!==o.length-1?!1:r<As?s.index===o.length-1&&(l?l.suit===a.suit&&l.rank+1===a.rank:a.rank===1):l?Ic(l)!==Ic(a)&&l.rank===a.rank+1:a.rank===13}function n(s){return i.flatMap((r,o)=>t(s,o)?[o]:[])}return{piles:i,destinations:n,draw(){if(!e.length){for(;i[1].length;){const s=i[1].pop();s.up=!1,e.push(s)}return}for(let s=0;s<3&&e.length;s++){const r=e.pop();r.up=!0,i[1].push(r)}},move(s,r){if(!t(s,r))return!1;i[r].push(...i[s.pile].splice(s.index));const o=i[s.pile].at(-1);return o&&s.pile>=As&&(o.up=!0),!0},get won(){return i.slice(Dc,As).every(s=>s.length===13)}}}const Yv="/ipod/assets/solitaire-courts-DEMlu2Pa.png",Nc=["♣","♠","♥","♦"],Zv=["","A","2","3","4","5","6","7","8","9","10","J","Q","K"],Rn=40,yn=61,Fc=[[],[[0,0]],[[0,-1],[0,1]],[[0,-1],[0,0],[0,1]],[[-1,-1],[1,-1],[-1,1],[1,1]]];function jv(i){if(i<=4)return Fc[i];if(i===5)return[...Fc[4],[0,0]];const e=[-1,1].flatMap(t=>(i>=9?[-1,-.34,.34,1]:[-1,0,1]).map(n=>[t,n]));return(i===7||i===8||i===10)&&e.push([0,-.55]),(i===8||i===10)&&e.push([0,.55]),i===9&&e.push([0,0]),e}function Kv(i){const{ctx:e,texture:t}=js(),n=new Image;n.src=Yv;const s=e.createLinearGradient(0,24,320,240);s.addColorStop(0,"#56a149"),s.addColorStop(.55,"#398b41"),s.addColorStop(1,"#27773e");const r=e.createLinearGradient(0,0,0,24);r.addColorStop(0,"#f7f8fd"),r.addColorStop(1,"#b6c3da");const o=new Path2D("M9 23 Q8 20 6 17 L2 12 Q1 10 3 9 Q4 9 5 10 L9 14 L6 5 Q6 3 8 3 Q9 3 9.5 5 L12 11 L10.5 2.5 Q10.5 0.5 12 0.5 Q13.5 0.5 14 2.5 L15.5 10 L15.5 2 Q15.5 0 17 0 Q18.5 0 18.5 2 L18.5 11 L20 5 Q20.5 3.5 22 4 Q23 4.5 22.5 6.5 L21.5 15 Q21 19 18 23 Z");let a=Uc(),l=!1,c=!1,d=!1,h={pile:0,index:a.piles[0].length-1},u,f=0;function g(x,v,y){e.fillStyle="#294635",e.beginPath(),e.roundRect(v,y,Rn,yn,3.5),e.fill();const S=e.createLinearGradient(v,y,v+Rn,y+yn*.7);if(S.addColorStop(0,"#f5f7fc"),S.addColorStop(.42,"#f3f5fa"),S.addColorStop(.46,"#e6e9f0"),S.addColorStop(1,"#e2e5ec"),e.fillStyle=S,e.beginPath(),e.roundRect(v+.8,y+.4,Rn-1.6,yn-1.6,2.8),e.fill(),!x.up){e.fillStyle="#3070c6",e.fillRect(v+4,y+3,Rn-8,yn-7),e.save(),e.beginPath(),e.rect(v+4,y+3,Rn-8,yn-7),e.clip(),e.strokeStyle="#92b5ec",e.lineWidth=.6;for(let E=0;E<Rn-8+yn-7;E+=4)e.beginPath(),e.moveTo(v+4+Math.max(0,E-(yn-7)),y+3+Math.min(E,yn-7)),e.lineTo(v+4+Math.min(E,Rn-8),y+3+Math.max(0,E-(Rn-8))),e.stroke();e.restore(),e.fillStyle="#3977c6",e.fillRect(v+10,y+10,20,39),e.strokeStyle="#a0c1ed",e.strokeRect(v+9,y+9,22,41),e.fillStyle="#c5d9fb",e.beginPath(),e.moveTo(v+20,y+24),e.bezierCurveTo(v+8,y+18,v+12,y+39,v+19,y+38),e.bezierCurveTo(v+22,y+36,v+25,y+40,v+28,y+32),e.bezierCurveTo(v+24,y+31,v+24,y+27,v+28,y+25),e.quadraticCurveTo(v+25,y+20,v+20,y+24),e.fill(),e.beginPath(),e.ellipse(v+22,y+21,3,1.4,-.8,0,Math.PI*2),e.fill();return}if(e.fillStyle=x.suit>=2?"#be3634":"#192435",e.font="bold 11.5px Arial",e.textAlign="left",e.fillText(Zv[x.rank]+Nc[x.suit],v+2,y+11),e.textAlign="center",x.rank>10)n.naturalWidth&&(e.drawImage(n,(x.rank-11)*72,0,72,88,v+2,y+14,36,44),e.strokeStyle="#bcc3ce",e.lineWidth=.5,e.strokeRect(v+1.75,y+13.75,36.5,44.5));else{e.font=(x.rank===1?"31":x.rank>=9?"14":"15")+"px Georgia, serif";for(const[E,C]of jv(Math.min(x.rank,10)))e.fillText(Nc[x.suit],v+20+E*10,y+40+C*17)}}const _=x=>x<2?4+x*46:x<6?4+(x+1)*45:4+(x-6)*45;function m(){return a.piles.flatMap((x,v)=>u||v<6||!x.length?[{pile:v,index:Math.max(0,x.length-1)}]:x.flatMap((y,S)=>y.up?[{pile:v,index:S}]:[]))}function p(){if(!l)return;e.fillStyle=s,e.fillRect(0,0,320,240),e.fillStyle=r,e.fillRect(0,0,320,24),e.fillStyle="#283549",e.font='600 17px "Source Sans 3", sans-serif',e.textAlign="center",e.fillText("Solitaire",160,18),e.fillStyle="#738193",e.fillRect(289,6,22,10),e.fillRect(311,9,2,4),e.fillStyle="#8ec461",e.fillRect(291,7,16,7);let x=_(h.pile)+10,v=40;a.piles.forEach((y,S)=>{const E=_(S),C=S<6?26:90,b=u?.pile===S?y.slice(0,u.index):y;if(!b.length){e.beginPath(),e.roundRect(E+.5,C+.5,Rn-1,yn-1,2.5),e.fillStyle="rgba(14,65,33,.30)",e.fill();const I=e.createLinearGradient(E,C,E+Rn,C+yn);I.addColorStop(0,"rgba(12,49,25,.55)"),I.addColorStop(.5,"rgba(33,90,46,.18)"),I.addColorStop(1,"rgba(176,223,153,.65)"),e.strokeStyle=I,e.lineWidth=1,e.stroke()}const A=S===1?Math.max(0,b.length-3):S<6?Math.max(0,b.length-1):0,T=b.map(I=>I.up?14:4),D=T.slice(0,-1).reduce((I,F)=>I+F,0),N=Math.min(1,(238-C-yn)/Math.max(1,D));let B=C;for(let I=A;I<b.length;I++){const F=E+(S===1?(I-A)*19:0);g(b[I],F,B),h.pile===S&&(u||I===h.index)&&(x=F+8,v=B+(I===b.length-1?18:2)),S>=6&&(B+=T[I]*N)}h.pile===S&&!b.length&&(v=C+17)}),u&&g(a.piles[u.pile][u.index],140,178),e.save(),e.translate(x,v),e.fillStyle="#e7edfa",e.strokeStyle="#2d405b",e.lineWidth=.9,e.fill(o),e.stroke(o),e.restore(),(c||a.won)&&(e.fillStyle="#edf1f7",e.fillRect(90,90,140,64),e.textAlign="center",e.fillStyle="#233247",e.font="bold 14px Arial",e.fillText(a.won?"You won!":"Solitaire",160,109),e.font="13px Arial",e.fillText(a.won?"Center to deal again":d?"Resume  › New Deal":"› Resume    New Deal",160,136)),t.needsUpdate=!0,i()}n.onload=p;function M(){a=Uc(),h={pile:0,index:a.piles[0].length-1},u=void 0,c=d=!1,f=0}return{texture:t,hint:"Turn to select a card. Center picks up or places it. Play/Pause opens game options.",open(){l=!0,f=0,p()},close(){l=!1,c=!1},pause(){c=!c,d=!1,p()},move(x){f+=x;const v=Math.trunc(f/.2);if(!v)return;if(f-=v*.2,c){d=v>0,p();return}const y=m(),S=y.findIndex(E=>E.pile===h.pile&&(u||E.index===h.index));h=y[((Math.max(0,S)+v)%y.length+y.length)%y.length],p()},press(){if(a.won||c&&d){M(),p();return}if(c){c=!1,p();return}if(u){if(h.pile!==u.pile&&!a.move(u,h.pile))return;u=void 0,h.index=Math.max(0,a.piles[h.pile].length-1)}else if(h.pile===0)a.draw(),h.index=Math.max(0,a.piles[0].length-1);else{const x=a.destinations(h);if(!x.length)return;u={...h},h={pile:x[0],index:Math.max(0,a.piles[x[0]].length-1)}}p()}}}function Jv(i,e){const{ctx:t,texture:n}=js(),s=t.createLinearGradient(0,20,0,240);s.addColorStop(0,"#4082e7"),s.addColorStop(.52,"#4082ee"),s.addColorStop(1,"#79a6ef");const r=t.createLinearGradient(0,0,0,25);r.addColorStop(0,"#d6d6ef"),r.addColorStop(1,"#a4acd4");const o=240,a=224,l=29;let c=[],d=[],h=[],u=[],f="closed",g=0,_=0,m=0,p=0,M=0,x=0,v=0;function y(V,O,U,W,K,te=1){t.strokeStyle=K,t.lineWidth=te,t.beginPath(),t.moveTo(V,O),t.lineTo(U,W),t.stroke()}function S(V,O,U,W,K){t.fillStyle=K,t.beginPath(),t.ellipse(V,O,U,W,0,0,2*Math.PI),t.fill()}function E(V,O,U){t.fillStyle=O,t.fill(V),U&&(t.lineWidth=.8,t.strokeStyle=U,t.stroke(V))}function C(V,O,U,W,K){const te=t.createLinearGradient(0,V,0,V+O);return te.addColorStop(0,U),te.addColorStop(.44,W),te.addColorStop(1,K),te}const b=new Path2D("M-22 -6 L-19 -6 L-16 -1 L-7 -2 Q-4 -6 1 -5 Q7 -5 12 -1 Q15 1 10 3 Q5 5 -4 3 L-8 1 L-18 0 Z"),A=new Path2D("M5 -4 Q9 -3 12 0 L6 1 Z"),T=new Path2D("M-8 0 C-8 -9 7 -11 8 0 Q6 -2 4 0 Q1 -2 0 1 Q-2 -2 -4 0 Q-6 -2 -8 0 Z"),D=new Path2D("M-26 0 V-10 Q-26 -14 -21 -16 H21 Q26 -14 26 -10 V0 Z"),N=new Path2D("M-13 0 V-15 C-13 -35 13 -35 13 -15 V0 Z");function B(){t.fillStyle=s,t.fillRect(0,25,320,215),t.fillStyle=r,t.fillRect(0,0,320,25),t.font='600 15px "Source Sans 3", sans-serif',t.fillStyle="#334857",t.textAlign="right",t.fillText(String(_),282,18),t.fillStyle="#747e99",t.fillRect(288,6,22,10),t.fillRect(310,9,2,4),t.fillStyle=C(7,8,"#8fbc6d","#a6d765","#73ab49"),t.fillRect(290,7,13,8),t.fillStyle="#3995bb",e()&&(t.beginPath(),t.moveTo(7,5),t.lineTo(16,10),t.lineTo(7,15),t.fill());for(const O of c){t.save(),t.translate(O.x,O.y),t.scale(Math.sign(O.vx),1),t.scale(1.22,1.15),y(-6,6,9,6,"#38465c"),y(-3,3,-3,6,"#344155"),y(5,3,5,6,"#344155"),E(b,C(-5,10,"#5f5962","#303141","#202536")),E(A,C(-4,6,"#ab7c78","#805857","#493e4a")),y(0,-5,0,-7,"#36394b",2);const U=16+2*Math.cos(m*26);y(-U,-7,U,-7,"#3d506c",.9),t.restore()}for(const O of d)!O.landed&&O.y>=O.opening&&(y(O.x-7,O.y-9,O.x-1,O.y+1,"#657597",.8),y(O.x+7,O.y-9,O.x+1,O.y+1,"#657597",.8),t.save(),t.translate(O.x,O.y-9),E(T,C(-7,8,"#eee7f4","#d7d4e4","#9b9fb9")),t.restore()),S(O.x,O.y,2,2,"#3a4946"),y(O.x,O.y+2,O.x,O.y+6,"#4d5943",3),y(O.x,O.y+5,O.x-2,O.y+9,"#36443e"),y(O.x,O.y+5,O.x+2,O.y+9,"#36443e");for(const O of h)S(O.x,O.y,3,4,"#334567"),S(O.x-.6,O.y-1.4,1.4,1.2,"#99a7c6");for(const O of u)t.fillStyle="#585643",t.fillRect(O.x-1,O.y-1,3,3);t.save(),t.translate(160,a),t.rotate(g),t.fillStyle="#5a6384",t.fillRect(-3.3,-l,6.6,l);const V=t.createLinearGradient(-2.5,0,2.5,0);V.addColorStop(0,"#858dab"),V.addColorStop(.4,"#d7dbeb"),V.addColorStop(1,"#828cad"),t.fillStyle=V,t.fillRect(-2.4,1-l,4.8,l-1),t.restore(),t.save(),t.translate(160,240),E(D,C(-16,16,"#aab1d0","#949cbd","#59617d"),"#66708e"),E(N,C(-30,30,"#b6bfde","#a5aece","#68708f"),"#626e93"),t.restore(),f!=="playing"&&(t.fillStyle="rgba(244,249,250,.94)",t.fillRect(67,94,186,46),t.textAlign="center",t.fillStyle="#243744",t.font='600 18px "Source Sans 3", sans-serif',t.fillText(f==="over"?"Game Over":f==="paused"?"Paused":"Parachute",160,115),t.font="13px sans-serif",t.fillText(f==="paused"?"Press Center to resume":"Press Center to start",160,133)),n.needsUpdate=!0,i()}function I(V){const O=c.find(W=>Math.abs(W.x-V.x)<12&&Math.abs(W.y-V.y)<6);if(O){c.splice(c.indexOf(O),1),_+=2;for(let W=0;W<5;W++)u.push({x:O.x,y:O.y,vx:O.vx*.5+(Math.random()-.5)*62,vy:-Math.random()*35});return!0}const U=d.find(W=>!W.landed&&Math.abs(W.x-V.x)<(W.y>=W.opening?8:3)&&V.y>=W.y-(W.y>=W.opening?17:2)&&V.y<=W.y+9);return U?(d.splice(d.indexOf(U),1),_+=2,!0):!1}function F(V){if(m+=V,p-=V,M-=V,p<=0){const U=Math.random()<.5?1:-1;c.push({x:U>0?-22:342,y:39+Math.random()*32,vx:U*(48+Math.min(35,m*.25)),dropX:22+Math.random()*276,dropped:!1}),p=Math.max(.95,2.4-m*.008)+Math.random()*.65}for(const U of c)U.x+=U.vx*V,!U.dropped&&(U.x-U.dropX)*Math.sign(U.vx)>=0&&(d.push({x:U.x,y:U.y+6,opening:U.y+25+Math.random()*30,landed:!1}),U.dropped=!0);c=c.filter(U=>U.x>=-25&&U.x<=345);for(const U of d){if(U.landed)continue;U.y+=V*(U.y<U.opening?64:22);const W=Math.abs(U.x-160);if(W<13&&U.y+9>=o-29||W<26&&U.y+9>=o-15){f="over";return}if(U.y+9>=o&&(U.y=o-9,U.landed=!0,d.filter(K=>K.landed).length>=5)){f="over";return}}h=h.filter(U=>(U.x+=U.vx*V,U.y+=U.vy*V,U.y>25&&U.x>=0&&U.x<=320&&!I(U)));const O=u;u=[];for(const U of O)U.x+=U.vx*V,U.y+=U.vy*V,U.vy+=90*V,U.y<o&&!I(U)&&u.push(U)}function z(V){let O=v?Math.min(.05,(V-v)/1e3):0;for(v=V;O>0&&f==="playing";){const U=Math.min(.008333333333333333,O);F(U),O-=U}B(),f==="playing"&&(x=requestAnimationFrame(z))}function q(){f="playing",v=0,x=requestAnimationFrame(z)}function Y(){cancelAnimationFrame(x),f="ready",c=[],d=[],h=[],u=[],g=_=m=p=M=0,B()}return{texture:n,open:Y,close(){f="closed",cancelAnimationFrame(x)},move(V){(f==="playing"||f==="ready")&&(g=Math.max(-1.48,Math.min(1.48,g+V)),f==="ready"&&B())},press(){if(f==="over"&&Y(),f==="paused"||f==="ready"){q();return}f!=="playing"||M>0||(M=.12,_=Math.max(0,_-1),h.push({x:160+Math.sin(g)*l,y:a-Math.cos(g)*l,vx:Math.sin(g)*225,vy:-Math.cos(g)*225}))},pause(){f==="paused"?q():f==="playing"&&(cancelAnimationFrame(x),f="paused",B())}}}function $v(i,e){const{ctx:t,texture:n}=js(),s=4,r=27,o=230,a=9;let l=s,c=130,d=0,h=0,u=160,f=0,g=3,_=2,m=[],p=0,M=0,x=0,v=0,y="closed";const S=(q,Y,V)=>Math.max(Y,Math.min(V,q));function E(){m=Array(_*a).fill(!0),p=m.length}function C(){y="serve",M=1.05,l=s,c=130,u=160;const q=Math.min(215,110+f*.8);d=q*.82,h=q*.57}function b(q,Y,V){const O=t.createLinearGradient(0,q,0,q+Y);return V.forEach((U,W)=>O.addColorStop(W/(V.length-1),U)),O}function A(q,Y,V){const O=t.createRadialGradient(q-V*.35,Y-V*.45,0,q,Y,V);O.addColorStop(0,"#fff"),O.addColorStop(.3,"#c7d8e2"),O.addColorStop(.63,"#647987"),O.addColorStop(1,"#263744"),t.fillStyle=O,t.beginPath(),t.arc(q,Y,V,0,2*Math.PI),t.fill()}const T=[["#ffabac","#ed6b72","#ba404b"],["#ffbf87","#ed9960","#be693e"],["#fff4ac","#f1cd71","#b99743"],["#c6eeac","#8cc37d","#477b54"],["#94dbff","#469dde","#206aab"]];function D(){const q=t.createLinearGradient(0,160,320,40);q.addColorStop(0,"#76cde9"),q.addColorStop(.55,"#65b6e7"),q.addColorStop(1,"#659bd7"),t.fillStyle=q,t.fillRect(0,0,320,240),t.fillStyle=b(0,20,["#fbfdff","#dce7ef","#b9c9d7"]),t.fillRect(0,0,320,20),t.fillStyle="#3c9ec9",e()?(t.beginPath(),t.moveTo(8,5),t.lineTo(16,10),t.lineTo(8,15),t.fill()):(t.fillRect(8,5,3,10),t.fillRect(13,5,3,10));for(let Y=0;Y<g;Y++)A(48+12*Y,10,4.5);t.fillStyle="#344252",t.font='600 16px "Source Sans 3", sans-serif',t.textAlign="right",t.fillText(String(f),284,16),t.fillStyle="#778993",t.fillRect(290,5,22,10),t.fillRect(312,8,2,4),t.fillStyle=b(6,8,["#cfeb9a","#6ab04d","#548a3f"]),t.fillRect(292,6,18,8),m.forEach((Y,V)=>{if(!Y)return;const O=Math.floor(V/a),U=3+V%a*35,W=24+O*15,K=T[O];t.fillStyle="#56829f",t.fillRect(U,W+1,32,10),t.fillStyle=b(W,9,K),t.fillRect(U,W,32,9)}),A(l,c,s),t.fillStyle=b(o,7,["#87949e","#384958","#1e2b35","#4d5963"]),t.fillRect(u-r,o,r*2,7),(y==="paused"||y==="over")&&(t.fillStyle="rgba(245,250,255,.9)",t.fillRect(85,99,150,40),t.fillStyle="#263849",t.textAlign="center",t.font='600 16px "Source Sans 3", sans-serif',t.fillText(y==="paused"?"Paused":"Game Over",160,118),t.font="12px sans-serif",t.fillText(y==="paused"?"Press Center to resume":"Press Center to play again",160,133)),n.needsUpdate=!0,i()}function N(q){if(y==="serve"){M-=q,M<=0&&(y="moving");return}if(y!=="moving")return;const Y=l,V=c;if(l+=d*q,c+=h*q,(l<s||l>320-s)&&(l=S(l,s,320-s),d=-d),c<20+s&&(c=20+s,h=Math.abs(h)),h>0&&V+s<=o&&c+s>=o&&Math.abs(l-u)<=r+s){const O=S((l-u)/r,-1,1)*1.12,U=Math.hypot(d,h);d=U*Math.sin(O),h=-U*Math.cos(O),c=o-s}if(c-s>240){g>0?(g--,C()):y="over";return}for(let O=0;O<m.length;O++){if(!m[O])continue;const U=3+O%a*35,W=24+Math.floor(O/a)*15;if(l+s<=U||l-s>=U+32||c+s<=W||c-s>=W+9)continue;m[O]=!1,p--,f++,V+s<=W||V-s>=W+9?(h=-h,c=V):(d=-d,l=Y);const K=Math.min(1.025,235/Math.hypot(d,h));d*=K,h*=K,p||(_=Math.min(T.length,_+1),E(),C());break}}function B(q){let Y=v?Math.min(.05,(q-v)/1e3):0;for(v=q;Y>0;){const V=Math.min(Y,.008333333333333333);N(V),Y-=V}D(),(y==="serve"||y==="moving")&&(x=requestAnimationFrame(B))}function I(){cancelAnimationFrame(x),v=0,D(),x=requestAnimationFrame(B)}function F(){f=0,g=3,_=2,E(),C(),I()}let z="moving";return{texture:n,open:F,move(q){(y==="serve"||y==="moving")&&(u=S(u+q,r,320-r))},press(){if(y==="over"){F();return}if(y==="paused"){y=z,I();return}(y==="serve"||y==="moving")&&(z=y,y="paused",cancelAnimationFrame(x),D())},close(){y="closed",cancelAnimationFrame(x)}}}const bs=[..."abcdefghijklmnopqrstuvwxyz0123456789","←","DONE"],Oc=i=>i.normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase();function Qv(){const i={name:"Search",children:[]},e={name:"Search",children:[],prepare(){t="",n=0,h()}};let t="",n=0,s=[];const r=new Map,o=document.createElement("section");o.className="lcd-search",o.innerHTML='<div class="search-preview"></div><div class="search-controls"><div class="search-field"><span></span><i></i></div><div class="search-keys"></div></div>';const a=o.querySelector(".search-preview"),l=o.querySelector(".search-field span"),c=o.querySelector(".search-keys"),d=bs.map(u=>{const f=document.createElement("span");return u==="←"?(f.className="search-backspace",f.setAttribute("aria-label","Backspace")):f.textContent=u,c.append(f),f});function h(){const u=Oc(t).trim();i.children=u?s.filter(f=>f.text.includes(u)).map(f=>f.item):[],a.replaceChildren();for(const f of i.children.slice(0,6)){const g=document.createElement("div");g.textContent=f.name,a.append(g)}u&&!i.children.length&&(a.textContent="No results"),l.textContent=t}return{menu:e,results:i,panel:o,setLibrary(u,f,g){r.clear(),s=[...u.map(m=>{const p={name:m.title};return r.set(p,m),p}),...f,...g].map(m=>({text:Oc(m.name),item:m})),h()},song(u){return u&&r.get(u)},matchedSongs(){return i.children.flatMap(u=>r.get(u)??[])},turn(u){n=Math.max(0,Math.min(bs.length-1,n+u))},edit(u){t=u?t+" ":t.slice(0,-1),h()},press(){const u=bs[n];return u==="DONE"?!!i.children.length:(t=u==="←"?t.slice(0,-1):t+u,h(),!1)},render(){return d.forEach((u,f)=>u.classList.toggle("active",f===n)),[t,bs[n]==="←"?"Backspace":bs[n]].filter(Boolean).join(", ")}}}const Bc={Africa:["Africa/Cairo","Africa/Johannesburg"],Americas:["America/Chicago","America/New_York","America/Los_Angeles","America/Toronto"],Asia:["Asia/Hong_Kong","Asia/Kolkata","Asia/Shanghai","Asia/Tokyo"],Europe:["Europe/Berlin","Europe/London","Europe/Paris"],Pacific:["Pacific/Auckland","Australia/Sydney"]},Xu="America/Los_Angeles",ws=i=>i===Xu?"San Jose":i.split("/")[1].replaceAll("_"," "),kc="ipod.worldClocks";function No(){return{enabled:!1,hour:7,minute:0,sound:"Beep",lastDay:""}}function ex(i,e,t,n){const s=new Set(Object.values(Bc).flat());let r=[Xu,"Australia/Sydney","Asia/Tokyo"].map(_=>({zone:_,alarm:No()}));const o=["Beep",...i];try{const _=JSON.parse(localStorage.getItem(kc)??"null");Array.isArray(_)&&(r=_.flatMap(m=>{const p=typeof m=="string"?m:m?.zone;if(!s.has(p))return[];const M=No(),x=m?.alarm;return x&&(M.enabled=x.enabled===!0,Number.isInteger(x.hour)&&x.hour>=0&&x.hour<24&&(M.hour=x.hour),Number.isInteger(x.minute)&&x.minute>=0&&x.minute<60&&(M.minute=x.minute),o.includes(x.sound)&&(M.sound=x.sound),typeof x.lastDay=="string"&&(M.lastDay=x.lastDay)),[{zone:p,alarm:M}]}))}catch{}const a={name:"Clock"};function l(){try{localStorage.setItem(kc,JSON.stringify(r))}catch{}}function c(_){return l(),g(),_}function d(_){const m=v=>e()?String(v).padStart(2,"0"):String(v%12||12),p=v=>e()?"":v<12?" AM":" PM",M=v=>String(v).padStart(2,"0");function x(v,y,S,E){const C={name:v,value:()=>y()[S()],children:[],initialIndex:S,prepare(){C.children=y().map((b,A)=>({name:b,action(){const T=C.name!=="Sound"&&S()!==A;return E(A),T&&(_.lastDay=""),l(),T&&t(),"back"}}))}};return C}return{name:"Alarm Clock",children:[{name:"Alarm",value:()=>_.enabled?"On":"Off",action(){return _.enabled=!_.enabled,_.lastDay="",l(),t(),"stay"}},{name:"Time",value:()=>m(_.hour)+":"+M(_.minute)+p(_.hour),children:[x("Hour",()=>Array.from({length:24},(v,y)=>m(y)+p(y)),()=>_.hour,v=>_.hour=v),x("Minute",()=>Array.from({length:60},(v,y)=>M(y)),()=>_.minute,v=>_.minute=v)]},x("Sound",()=>o,()=>o.indexOf(_.sound),v=>_.sound=o[v])]}}const h=new Map;function u(_,m){for(const{zone:p,alarm:M}of r){if(!M.enabled)continue;let x=h.get(p);x||(x=new Intl.DateTimeFormat("en-US",{timeZone:p,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),h.set(p,x));const v=Object.fromEntries(x.formatToParts(_).map(S=>[S.type,S.value])),y=[v.year,v.month,v.day].join("-");Number(v.hour)!==M.hour||Number(v.minute)!==M.minute||M.lastDay===y||(M.lastDay=y,l(),m(ws(p),M.sound))}}function f(_,m){return{name:_,heading:"Region",children:Object.entries(Bc).map(([p,M])=>({name:p,heading:"City",children:[...M].sort((x,v)=>ws(x).localeCompare(ws(v))).map(x=>({name:ws(x),clockAction(){const v=m??r.length;m===void 0?r.push({zone:x,alarm:No()}):x!==r[v].zone&&(r[v].zone=x,r[v].alarm.lastDay="");const y=c(v);return t(),y}}))}))}}function g(){a.children=r.map(({zone:_,alarm:m},p)=>({name:ws(_),zone:_,alarmEnabled:()=>m.enabled,children:[d(m),n,f("Change City",p),{name:"Delete This Clock",clockAction(){return r.splice(p,1),c(Math.min(p,r.length))}}]})),a.children.push(f("New Clock"))}return g(),{clock:a,checkAlarms:u}}const zc=new Map;function Hc(i,e,t,n=!1){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","lcd-clock-face"),s.setAttribute("viewBox","0 0 100 100"),s.setAttribute("width","88"),s.setAttribute("height","88"),s.setAttribute("aria-hidden","true");const r=n?"#adb1b5":t?"#f3f4f5":"#333638",o=n?'<path d="M45.3 3.25 A47 47 0 0 1 54.7 3.25" fill="none" stroke-width="5.5"/>':'<path d="M50 2.5v5.5" fill="none" stroke-width="2.4"/>',a=Array.from({length:12},(l,c)=>`<g transform="rotate(${c*30} 50 50)">${o}</g>`).join("");return s.innerHTML=`
    ${n?"":`<circle cx="50" cy="50" r="49" fill="${t?"#22272d":"#f5f5f1"}" stroke="#989fa5"/>`}
    <g stroke="${r}">${a}</g>
    <g fill="${r}">
      <rect transform="rotate(${i} 50 50)" x="46.6" y="22.7" width="6.8" height="27.3" rx="3.4"/>
      <rect transform="rotate(${e} 50 50)" x="47.7" y="11.4" width="4.6" height="38.6" rx="2.3"/>
    </g>`,s}function tx(i,e,t,n=!1){const s=e.zone;if(!s){i.replaceChildren(Hc(46,314,!1,!0),e.name);return}let r=zc.get(s);r||(r=new Intl.DateTimeFormat("en-US",{timeZone:s,weekday:"long",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}),zc.set(s,r));const o=Object.fromEntries(r.formatToParts(t).map(u=>[u.type,u.value])),a=Number(o.hour)%12+(o.dayPeriod==="PM"?12:0),l=Number(o.minute);i.replaceChildren(Hc(a*30+l/2,l*6,a<6||a>=18));const c=document.createElement("span"),d=n?`${String(a).padStart(2,"0")}:${o.minute}`:`${o.hour}:${o.minute} ${o.dayPeriod}`;c.textContent=`${d}
${e.name}`;const h=document.createElement("span");if(h.className="lcd-clock-date",h.textContent=`${o.weekday}
${o.month} ${o.day} ${o.year}`,i.append(c),e.alarmEnabled?.()){const u=document.createElementNS("http://www.w3.org/2000/svg","svg");u.setAttribute("viewBox","0 0 24 24"),u.setAttribute("width","24"),u.setAttribute("height","24"),u.setAttribute("aria-label","Alarm on"),u.innerHTML='<path fill="currentColor" d="M10 3a2 2 0 014 0c3 .9 5 3.5 5 7v4l2 3v1H3v-1l2-3v-4c0-3.5 2-6.1 5-7zm-1 17h6a3 3 0 01-6 0z"/>',i.append(u)}i.append(h)}const nx=new Intl.DateTimeFormat("en-US",{month:"short",year:"numeric"}),Gc=new Intl.DateTimeFormat("en-US",{dateStyle:"full"});function Vc(i){const e=[];let t="";for(const n of i)for(const s of n.match(/.{1,95}(?:\s|$)|.{1,95}/gu)??[])t.length+s.length>128&&(e.push(t),t=""),t+=(t?`
`:"")+s.trim();return t&&e.push(t),e}function ix(){const i={name:"All",children:[]},e={name:"To Do",children:[]},t={name:"Alarms"},n={name:"Calendar",heading:"Calendars",children:[i,e,t]};let s=new Date,r=[],o,a=0,l="";const c={name:"",children:[]},d=m=>[m.getFullYear(),String(m.getMonth()+1).padStart(2,"0"),String(m.getDate()).padStart(2,"0")].join("-");function h(m){const p=d(m);return r.filter(M=>M.first<=p&&M.last>=p)}function u(){const m=s.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});return c.name=m,c.children=h(s).map(p=>{const M=p.first===p.last?Gc.format(s):p.first+" – "+p.last,x=[p.title,M,p.time,p.location,p.notes].filter(Boolean);return{name:p.title,pages:Vc(x)}}),c.notice=c.children.length?void 0:l||"No events",c}async function f(m,p,M){const x=++a;l="Loading events…",o??=fetch("/ipod/calendars/library.ics").then(async v=>{if((v.status===404||v.headers.get("content-type")?.includes("text/html"))&&(v=await fetch("/ipod/calendars/us-holidays.ics")),!v.ok)throw new Error("Calendar unavailable");return v.text()});try{const[v,y]=await Promise.all([o,Gu(()=>import("./calendar-events-Dq232g5e.js"),[])]);if(x!==a)return;const S=y.readCalendar(v,m,p);r=S.events,e.children=S.tasks.map(E=>({name:E.title,value:()=>E.completed?"Done":"",pages:Vc([E.title,E.dueLabel?"Due "+E.dueLabel:"No due date",E.completed?"Completed":"",E.notes].filter(Boolean))})),e.notice=e.children.length?void 0:"No tasks",l=""}catch{if(x!==a)return;o=void 0,r=[],l="Calendar unavailable",e.children=[],e.notice=l}u(),M()}const g=document.createElement("section");g.className="lcd-calendar";for(const m of["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]){const p=document.createElement("span");p.textContent=m,g.append(p)}const _=Array.from({length:42},()=>{const m=document.createElement("div");return g.append(m),m});return{menu:n,month:i,todo:e,alarms:t,panel:g,prepareAgenda:u,load:f,open(m=new Date,p){const M=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:p,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(m).map(x=>[x.type,Number(x.value)]));s=new Date(M.year,M.month-1,M.day,12)},step(m){s.setDate(s.getDate()+m)},get dateLabel(){return Gc.format(s)},render(){const m=s.getFullYear(),p=s.getMonth(),M=new Date(m,p,1,12),x=new Date(m,p,1-(M.getDay()||7),12);for(const v of _){const y=x.getMonth()===p;v.classList.toggle("outside",!y),v.classList.toggle("chosen",y&&x.getDate()===s.getDate()),v.classList.toggle("has-events",h(x).length>0),v.textContent=String(x.getDate()),x.setDate(x.getDate()+1)}return nx.format(s)}}}const qu="ipod.stopwatch.sessions",Yu=i=>String(i).padStart(2,"0");function Zu(i){const e=Math.floor(i/1e3);return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(Yu).join(":")}function Zi(i){return Zu(i)+"."+String(Math.floor(i)%1e3).padStart(3,"0")}function sx(){try{const i=JSON.parse(localStorage.getItem(qu)??"[]");if(Array.isArray(i))return i.filter(e=>e&&Number.isFinite(new Date(e.date).getTime())&&typeof e.date=="number"&&Array.isArray(e.laps)&&e.laps.length&&e.laps.every(t=>typeof t=="number"&&Number.isSafeInteger(t)&&t>=0))}catch{}return[]}function rx(){const i={name:"Timer",heading:"Stopwatch",children:[]},e={name:"Stopwatch",children:[i]},t=sx(),n=new Map;function s(){n.clear(),e.children=[i,...t.map(v=>{const y=v.laps.reduce((E,C)=>E+C,0),S={name:"Delete Session"};return n.set(S,v),{name:new Date(v.date).toLocaleString("en-US",{dateStyle:"short",timeStyle:"short"}),children:[{name:"Total  "+Zi(y)},{name:"Shortest  "+Zi(v.laps.reduce((E,C)=>Math.min(E,C)))},{name:"Longest  "+Zi(v.laps.reduce((E,C)=>Math.max(E,C)))},{name:"Average  "+Zi(y/v.laps.length)},...v.laps.map((E,C)=>({name:`Lap ${C+1}  ${Zi(E)}`})),S]}})]}function r(){s();try{localStorage.setItem(qu,JSON.stringify(t))}catch{}}s();const o=document.createElement("section");o.className="lcd-stopwatch",o.innerHTML='<div class="stopwatch-glass"><div class="stopwatch-total"><strong></strong><small></small></div><div class="stopwatch-laps"></div></div><div class="stopwatch-controls"><span></span><span></span></div>';const a=o.querySelector("strong"),l=o.querySelector("small"),c=o.querySelector(".stopwatch-laps"),d=Array.from(o.querySelectorAll(".stopwatch-controls span"));let h=0,u="ready",f=0,g=0,_=0,m=0,p=[];const M=()=>_+(u==="running"?Math.floor(performance.now()-g):0);function x(){_=m=h=0,p=[],u="ready"}return{menu:e,timer:i,panel:o,get running(){return u==="running"},step(v){const y=Math.max(0,Math.min(1,h+v));return y===h?!1:(h=y,!0)},remove(v){const y=n.get(v);return y?(t.splice(t.indexOf(y),1),r(),!0):!1},press(){const v=M();if(h===0)u==="running"?(_=v,u="paused"):(u==="ready"&&(f=Date.now()),g=performance.now(),u="running");else if(u==="running")p.push(v-m),m=v;else{if(u==="paused")return t.unshift({date:f,laps:[...p,v-m]}),r(),x(),!0;x()}return!1},render(){const v=M();a.textContent=Zu(v),l.textContent="."+Yu(Math.floor(v%1e3/10));const y=[...p.slice(-2),v-m].reverse();c.innerHTML=y.map((E,C)=>`<div><small>Lap ${p.length+1-C}</small> ${Zi(E)}</div>`).join("");const S=u==="running"?["Pause","Lap"]:u==="paused"?["Resume","Done"]:["Start","Clear"];return d.forEach((E,C)=>{E.textContent=S[C],E.classList.toggle("active",C===h)}),"Stopwatch, "+S[h]}}}const Wc={closed:"",new:"Enter New Code",old:"Enter Old Code",confirm:"Screen Lock",unlock:"Enter Code"},Xc="ipod.screenLock";function ox(i){let e="",t=!1;try{const x=JSON.parse(localStorage.getItem(Xc)??"null");typeof x?.code=="string"&&/^\d{4}$/.test(x.code)&&(e=x.code,t=x.locked===!0)}catch{}function n(){try{localStorage.setItem(Xc,JSON.stringify({code:e,locked:t}))}catch{}}const s={name:e?"Change Combination":"Set Combination",children:[]},r={name:"Turn Screen Lock On",children:[]},o={name:"Screen Lock",children:[s,r]};let a=t?"unlock":"closed",l,c=[0,0,0,0],d=0,h=!1,u;function f(x){window.clearTimeout(u),u=void 0,a=x,c=x==="confirm"?e.split("").map(Number):[0,0,0,0],d=0,h=!1}const g=document.createElement("section");g.className="lcd-lock";const _=Array.from({length:100},(x,v)=>`<path transform="rotate(${v*3.6} 100 100)" d="M100 23v${v%10===0?14:7}"/>`).join("");g.innerHTML=`
    <div class="lock-digits"><b></b><b></b><b></b><b></b></div>
    <svg class="lock-dial" viewBox="0 0 200 200" width="264" height="264" aria-hidden="true">
      <defs><linearGradient id="lock-steel" x2=".35" y2="1"><stop stop-color="#f1f2f1"/><stop offset=".48" stop-color="#bdbebf"/><stop offset="1" stop-color="#7e8082"/></linearGradient></defs>
      <circle cx="100" cy="101" r="98" fill="url(#lock-steel)" stroke="#707274" stroke-width="2"/>
      <circle cx="100" cy="100" r="78" fill="#222325" stroke="#777"/>
      <g class="lock-ticks" stroke="#e9e8e6" stroke-width="1.6">${_}</g>
      <circle cx="100" cy="100" r="41" fill="url(#lock-steel)" stroke="#555" stroke-width="2"/>
      <circle cx="100" cy="100" r="33" fill="url(#lock-steel)" stroke="#666" stroke-width="2"/>
    </svg>
    <div class="lock-options"><span>Lock</span><span>Cancel</span></div>`;const m=Array.from(g.querySelectorAll("b")),p=g.querySelector(".lock-options"),M=g.querySelector(".lock-ticks");return{menu:o,panel:g,requestCode(x,v){l={expected:x,done:v},f(x?"old":"new")},get active(){return a!=="closed"},open(x){if(x===s)f(e?"old":"new");else if(x===r)f(e?"confirm":"new");else return!1;return!0},turn(x){u===void 0&&(a==="confirm"?h=x>0:c[d]=((c[d]+x)%10+10)%10)},move(x){u===void 0&&a!=="confirm"&&(d=Math.max(0,Math.min(3,d+x)))},back(){t||(l=void 0,f("closed"))},select(){if(u!==void 0)return;if(a==="confirm"){h||(t=!0,n()),f(t?"unlock":"closed");return}if(d<3){d++;return}const x=c.join("");if(l&&(!l.expected||l.expected===x)){const{done:v}=l;l=void 0,f("closed"),v(x)}else if(!l&&a==="new")e=x,s.name="Change Combination",n(),f("closed");else if(l||x!==e){const v=a;u=window.setTimeout(()=>{f(v),i()},550)}else a==="old"?f("new"):(t=!1,n(),f("closed"))},render(){return m.forEach((x,v)=>{x.textContent=String(c[v]),x.classList.toggle("active",a!=="confirm"&&d===v)}),g.classList.toggle("incorrect",u!==void 0),p.hidden=a!=="confirm",p.children[0].classList.toggle("active",!h),p.children[1].classList.toggle("active",h),M.setAttribute("transform",`rotate(${c[d]*36} 100 100)`),Wc[a]},get announcement(){return u!==void 0?"Incorrect combination":a==="confirm"?h?"Cancel":"Lock":`${Wc[a]}, digit ${d+1} of 4, ${c[d]}`}}}const ax="Music|Photos|Videos|Extras|Settings|Shuffle Songs|Now Playing|About|Main Menu|Shuffle|Repeat|Volume Limit|Backlight Timer|Brightness|Audiobooks|EQ|Sound Check|Clicker|Date & Time|Contacts|Language|Legal|Reset All Settings|Off|On|Songs|Albums|One|All|Always On|Slower|Normal|Faster|Cancel|Reset|Reset Main Menu|Clock|Games|Calendar|Notes|Stopwatch|Screen Lock|Artists|Playlists|Genres|Composers|Sort|Display|Time|Time in Title|Set Time Zone|Set Date & Time|Year|Month|Day|Hour|Minute|Compilations",lx="音乐|照片|视频|附加功能|设置|随机播放歌曲|正在播放|关于|主菜单|随机播放|重复播放|音量限制|背光计时器|亮度|有声读物|均衡器|音量平衡|点按声|日期与时间|通讯录|语言|法律信息|还原所有设置|关|开|歌曲|专辑|单曲|全部|始终开启|较慢|正常|较快|取消|还原|还原主菜单|时钟|游戏|日历|备忘录|秒表|屏幕锁|表演者|播放列表|类型|作曲者|排序|显示|时间|标题栏显示时间|设置时区|设置日期与时间|年|月|日|小时|分钟|合辑",cx=lx.split("|"),ux=new Map(ax.split("|").map((i,e)=>[i,cx[e]]));function hx(i,e,t){const n=["Year","Month","Day","Hour","Minute"],s=()=>Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:e(),year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(i()).map(r=>[r.type,Number(r.value)]));return{name:"Set Date & Time",children:n.map((r,o)=>{const a={name:r,value:()=>String(s()[r.toLowerCase()]),children:[]};return a.prepare=()=>{const l=s(),c=[1970,1,1,0,0][o],d=[2099,12,new Date(l.year,l.month,0).getDate(),23,59][o];a.children=Array.from({length:d-c+1},(h,u)=>{const f=u+c;return{name:String(f),action(){const g=s(),_={...g,[r.toLowerCase()]:f};_.day=Math.min(_.day,new Date(_.year,_.month,0).getDate());const m=p=>Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute);return t(m(_)-m(g)),"back"}}}),a.initialIndex=()=>Math.min(d-c,Math.max(0,l[r.toLowerCase()]-c))},a})}}const Fo={Off:[0,0,0],Acoustic:[3,1,2],"Bass Booster":[5,0,0],"Bass Reducer":[-5,0,0],Classical:[2,-1,2],Dance:[4,1,3],Deep:[4,-1,-2],Electronic:[3,-2,3],Flat:[0,0,0],"Hip Hop":[4,0,1],Jazz:[2,1,2],Latin:[2,0,3],Loudness:[4,0,4],Lounge:[1,2,0],Piano:[0,2,2],Pop:[-1,3,1],"R&B":[3,2,0],Rock:[3,-1,3],"Small Speakers":[2,2,-1],"Spoken Word":[-3,4,-2],"Treble Booster":[0,0,5],"Treble Reducer":[0,0,-5],"Vocal Booster":[-1,4,1]};function dx(i,e,t){const n="settings.v1";let s={};try{const A=JSON.parse(on(n)??"{}");A&&typeof A=="object"&&!Array.isArray(A)&&(s=A)}catch{}function r(){Gt(n,JSON.stringify(s))}function o(A,T,D=T[0]){const N=()=>T.includes(s[A])?s[A]:D,B=I=>{s[A]=I,r()};return{get:N,set:B,cycle:()=>B(T[(T.indexOf(N())+1)%T.length])}}function a(A,T=["Off","On"],D=T[0],N=A){const B=o(N,T,D);return{name:A,value:B.get,action(){return B.cycle(),"stay"}}}function l(A,T,D=T[0],N="back"){const B=o(A,T,D);return{name:A,initialIndex:()=>T.indexOf(B.get()),children:T.map(I=>({name:I,value:()=>B.get()===I?"✓":"",action(){return B.set(I),N}}))}}const c=i.children.slice(),d=[...c,...c.filter(A=>["Music","Extras"].includes(A.name)).flatMap(A=>A.children??[])],h=d.filter(A=>A!==e).map(A=>a(A.name,["Off","On"],c.includes(A)?"On":"Off","menu."+A.name));function u(){i.children=d.filter(A=>A===e||(s["menu."+A.name]??(c.includes(A)?"On":"Off"))==="On")}for(const A of h){const T=A.action;A.action=()=>(T(),u(),"stay")}const f={name:"Main Menu",children:[...h,{name:"Reset Main Menu",action(){for(const A of Object.keys(s))A.startsWith("menu.")&&delete s[A];return u(),r(),"back"}}]};function g(A,T){return{name:A,children:[],level:()=>Math.max(0,Math.min(100,Number(s[A]??T)||0)),adjust(D){s[A]=String(Math.max(0,Math.min(100,this.level()+D*5))),r()}}}const _=g("Brightness",75),m=g("Volume Limit",100),p={name:"Set Combination",children:[]},M={name:"Volume Limit",children:[p,{name:"Done",action:()=>"back"}],prepare(){const A=[p];s.volumeCode&&A.push({name:"Remove Combination",action(){return delete s.volumeCode,r(),"back"}}),this.children=[...A,{name:"Done",action:()=>"back"}]}},x=Intl.DateTimeFormat().resolvedOptions().timeZone,v=[...new Set([x,"UTC","America/Los_Angeles","America/Chicago","America/New_York","Europe/London","Europe/Paris","Asia/Shanghai","Asia/Tokyo","Australia/Sydney"])],y=()=>v.includes(s["Set Time Zone"])?s["Set Time Zone"]:x,S=()=>Number(s.clockOffset)||0,E=()=>new Date(Date.now()+S()),C=hx(E,y,A=>{s.clockOffset=String(S()+A),r()}),b={name:"Reset All Settings",initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:"Reset",action(){return s=s.volumeCode?{volumeCode:s.volumeCode,"Volume Limit":String(m.level())}:{},u(),r(),"back"}}]};return e.children=[t,f,a("Shuffle",["Off","Songs","Albums"]),a("Repeat",["Off","One","All"]),m,l("Backlight Timer",["Off","2 Seconds","5 Seconds","10 Seconds","15 Seconds","20 Seconds","Always On"],"Always On"),_,l("Audiobooks",["Slower","Normal","Faster"],"Normal"),l("EQ",Object.keys(Fo),"Off","stay"),a("Compilations"),a("Sound Check"),a("Clicker",["Off","On"],"On"),{name:"Date & Time",children:[l("Set Time Zone",v,x),C,a("Time",["12-hour","24-hour"]),a("Time in Title")]},{name:"Contacts",children:[a("Sort",["First Last","Last, First"]),a("Display",["First Last","Last, First"])]},l("Language",["English","简体中文"]),{name:"Legal",notice:"iPod is a trademark of Apple Inc. This independent recreation is built with Three.js, licensed under the MIT License."},b],u(),{volume:m,calendarAlarm:a("Alarms",["Beep","Silent","Off"],"Beep","calendarAlarm"),widescreen:a("Widescreen",["Off","On"],"On"),get playbackVolume(){const A=Number(s.playbackVolume??.5);return Math.min(m.level()/100,Math.max(0,Number.isFinite(A)?A:.5))},adjustPlaybackVolume(A){const T=Math.max(0,Math.min(m.level()/100,this.playbackVolume+A/20));return s.playbackVolume=String(T),r(),T},volumeOptions:M,setVolumeCode:p,get volumeCode(){return s.volumeCode??""},saveVolumeCode(A){s.volumeCode=A,r()},get contactsSortLastFirst(){return s.Sort==="Last, First"},get contactsDisplayLastFirst(){return s.Display==="Last, First"},get compilations(){return s.Compilations==="On"},get shuffle(){return s.Shuffle??"Off"},get repeat(){return s.Repeat??"Off"},get volumeLimit(){return m.level()/100},get brightness(){return _.level()/100},get light(){return s["Backlight Timer"]??"Always On"},get clicker(){return s.Clicker!=="Off"},get eq(){return Fo[s.EQ]??Fo.Off},get soundCheck(){return s["Sound Check"]==="On"},get audiobookRate(){return s.Audiobooks==="Faster"?1.25:s.Audiobooks==="Slower"?.75:1},get titleClock(){return s["Time in Title"]==="On"},get hour24(){return s.Time==="24-hour"},get zone(){return y()},now:E,label:A=>s.Language==="简体中文"?ux.get(A)??A:A}}const fx={title:"Alice's Adventures in Wonderland",artist:"Lewis Carroll",album:"Read by Kara Shallenberg",kind:"audiobook",track:1,file:"audiobooks/alice/alice.m4a",cover:"audiobooks/alice/cover.jpg",chapters:[{title:"Down the Rabbit-Hole",start:0},{title:"The Pool of Tears",start:796.009},{title:"A Caucus-Race and a Long Tale",start:1571.014},{title:"The Rabbit Sends in a Little Bill",start:2204.004},{title:"Advice from a Caterpillar",start:3140.01},{title:"Pig and Pepper",start:3971.018},{title:"A Mad Tea-Party",start:4958.021},{title:"The Queen's Croquet-Ground",start:5853.005},{title:"The Mock Turtle's Story",start:6770.009},{title:"The Lobster Quadrille",start:7681.005},{title:"Who Stole the Tarts?",start:8511.022},{title:"Alice's Evidence",start:9244.019}]};function px(i){if(!i||typeof i!="object")return!1;const e=i;return["title","artist","album","file","cover"].every(t=>typeof e[t]=="string"&&e[t]!=="")&&typeof e.track=="number"&&Number.isInteger(e.track)&&e.track>0&&(e.chapters===void 0||Array.isArray(e.chapters)&&e.chapters.every((t,n,s)=>t&&typeof t.title=="string"&&Number.isFinite(t.start)&&(n===0?t.start===0:t.start>s[n-1].start)))}async function mx(){try{const i=await fetch("/ipod/music/library.json",{headers:{Accept:"application/json"}});if(i.status===404||i.headers.get("content-type")?.includes("text/html"))return[];if(!i.ok)throw new Error(`HTTP ${i.status}`);const e=await i.json();if(!Array.isArray(e)||!e.every(px))throw new Error("Expected an array of song records");return e}catch(i){return console.warn("Unable to load music/library.json",i),[]}}const gx="/ipod/assets/jeantimex-avatar-CbcZb2X2.png";function Es(i){return Array.from(new Set(i.map(e=>e.album)),e=>({name:e,songs:i.filter(t=>t.album===e).sort((t,n)=>t.track-n.track)}))}function wr(i,e,t){const n=new Map;for(const s of i){const r=s[e],o=typeof r=="string"&&r.trim()||(e==="genre"?"Unknown Genre":e==="composer"?"Unknown Composer":"Unknown Artist");n.has(o)||n.set(o,[]),n.get(o).push(s)}return[...n].sort(([s],[r])=>s.localeCompare(r)).map(([s,r])=>({name:s,children:t(r)}))}function _x(i,e,t,n,s,r,o){const a=av(),l=Qv(),c={name:"Artists",children:[]},d={name:"Albums",children:[]},h={name:"Songs",songs:[]},u={name:"Genres",children:[]},f={name:"Composers",children:[]},g={name:"Top Rated",songs:[],prepare(){const K=h.songs.map(te=>({song:te,rating:Wu(te)}));this.songs=K.filter(({rating:te})=>te>=4).sort((te,k)=>k.rating-te.rating).map(({song:te})=>te)}},_={name:"On-The-Go",songs:[]},m={name:"English Songs",songs:[]},p={name:"Audiobooks",children:[]},M={name:"Compilations",children:[]},x={name:"Chinese Songs",songs:[]},v=rv(),y={name:"Recently Played",songs:[]},S={name:"Top 25 Most Played",songs:[]},E=[m,x,_,g,y,S];function C(){const{recent:K,most:te}=v.playlists(h.songs);y.songs=K,S.songs=te}const b={name:"Music",children:[{name:"Playlists",children:E},c,d,h,u,f,p,l.menu]};function A(K,te){Gt(K,JSON.stringify(te.songs.map(k=>k.file)))}function T(){g.prepare(),A("playlist.topRated",g)}const D={name:"Shuffle Songs"},N={name:"Now Playing"},B={name:"About"},{clock:I,checkAlarms:F}=ex(E.map(K=>K.name),()=>O.hour24,o,r),z=ix(),q=rx(),Y={name:"Settings"},V={name:"iPod",children:[b,t,n,{name:"Extras",children:[I,{name:"Games",children:e},a.menu,z.menu,{name:"Notes",children:[{name:"A Letter to Steve",pages:q_}]},q.menu,i,s]},Y,D,N]},O=dx(V,Y,B);n.children.push({name:"Video Settings",children:[O.widescreen]}),Object.assign(z.alarms,O.calendarAlarm);const U=b.children;function W(){a.update(O.contactsSortLastFirst,O.contactsDisplayLastFirst),b.children=O.compilations?[...U,M]:U}return W(),{search:l,settings:O,contacts:a,applyMenuSettings:W,rootMenu:V,nowPlaying:N,about:B,clock:I,checkAlarms:F,playlists:E,calendar:z,stopwatch:q,shuffleSongs:D,songMenu:h,onTheGo:_,topRated:g,updateTopRated:T,onSongFinished(K){v.finish(K),C()},setLibrary(K){p.children=K.filter(k=>k.kind==="audiobook").map(k=>({name:k.title,book:k,children:k.chapters?.length?[{name:"Resume",book:k},...k.chapters.map((ee,le)=>({name:`${le+1}. ${ee.title}`,book:k,chapterStart:ee.start}))]:void 0}));const te=K.filter(k=>k.kind!=="audiobook");try{const k=JSON.parse(on("onTheGo")??"[]"),ee=new Map(K.map(le=>[le.file,le]));Array.isArray(k)&&(_.songs=k.flatMap(le=>ee.get(le)??[]))}catch{}M.children=Es(te.filter(k=>k.compilation)),h.songs=te,C(),T(),m.songs=te.filter(k=>k.language==="en"),x.songs=te.filter(k=>k.language==="zh"),A("playlist.english",m),A("playlist.chinese",x),d.children=Es(te),c.children=wr(te,"artist",Es),u.children=wr(te,"genre",k=>wr(k,"artist",Es)),f.children=wr(te,"composer",Es),l.setLibrary(te,c.children,d.children)}}}function vx(i,e,t,n,s,r){const o=document.createElement("div");o.className="ipod-lcd";const a=document.createElement("header"),l=document.createElement("span"),c=document.createElement("i"),d=document.createElement("span");d.className="lcd-play-state",d.setAttribute("aria-hidden","true");const h=document.createElement("span");h.className="lcd-sleep-indicator",a.append(d,h,l,c);const u=document.createElement("ul"),f=document.createElement("div");f.className="lcd-menu-body";const g=document.createElement("div");g.className="lcd-scroll-track",g.setAttribute("aria-hidden","true");const _=document.createElement("div");g.append(_),f.append(u,g),o.append(a,f);const m=J_(o,s),p=new Ua({color:0,emissive:16777215,emissiveMap:m.texture,toneMapped:!1,ior:n.ior,roughness:n.roughness});i(new $e(new Xt(5.04,3.78),p),0,e,t);let M,x;function v(){M&&(clearTimeout(x),p.emissiveMap=m.texture,M.dispose(),M=void 0,ge(),s())}function y(){b||(M=Xr(320,240,re=>{re.fillStyle="#050505",re.fillRect(0,0,320,240),re.translate(160-12*2.8,120-11.4*2.8),re.scale(2.8,2.8);const Ee=re.createLinearGradient(0,0,0,23);Ee.addColorStop(0,"#eee"),Ee.addColorStop(1,"#aaa"),re.fillStyle=Ee,re.fill(Hu)}),p.emissiveMap=M,Q.textContent="Starting iPod",s(),x=window.setTimeout(v,1200))}const S=cv(s),E=Xv(()=>m.requestPaint(),()=>ge(),re=>{p.emissiveMap=re??m.texture,s()},()=>{fe().menu===E.slideshow&&(ae.pop(),ge("back"))},re=>{const Ee=_e.find(ze=>ze.name===re);if(Ee?.prepare?.(),Ee?.songs?.length)return J.start(Ee.songs,0,!1);J.active&&!J.paused&&J.toggle()});function C(re){E.start(re),ae.push({menu:E.slideshow,index:0,first:0}),Ae(),ge("forward")}let b=!1;const A=V_(Fe,()=>ge()),T=ox(()=>ge()),D={name:"Music Quiz",children:[]},N={name:"Solitaire",children:[]},B={name:"Parachute",children:[]},I={name:"1A2B",children:[]},F={name:"Brick",children:[]},z=Y_(document.querySelector("#music-spectrum"),r),q=qv(()=>ge(),z),Y=X_(()=>ge(),()=>{J.active&&!J.paused&&J.toggle()},(re,Ee)=>{if(fe().menu!==re&&fe().menu!==Ee)return;const ze=ae.findIndex(De=>De.menu===Y.menu);ze>=0&&ae.splice(ze+1),ge("back")});let V=!1;const{search:O,settings:U,contacts:W,applyMenuSettings:K,rootMenu:te,nowPlaying:k,about:ee,clock:le,checkAlarms:Ce,playlists:_e,calendar:He,stopwatch:We,shuffleSongs:Ye,songMenu:oe,setLibrary:he,onSongFinished:j,updateTopRated:de,onTheGo:L,topRated:ye}=_x(T.menu,[F,D,B,N,I],E.menu,S.menu,Y.menu,A.menu,()=>Pi(!0));E.setMusicChoices(_e.map(re=>re.name));const ae=[{menu:te,index:0,first:0}],fe=()=>ae[ae.length-1];function ve(re){Ae(),J.start([re.book],0,!1,re.chapterStart),w(k),ge("forward")}const P=new WeakMap;function w(re){if(!re.initialIndex&&(re.children||re.songs)){const ze=P.get(re);if(ze){ae.push(ze);return}}const Ee={menu:re,index:re.initialIndex?.()??0,first:0};!re.initialIndex&&(re.children||re.songs)&&P.set(re,Ee),ae.push(Ee)}let X;const Q=document.createElement("span");Q.className="lcd-announcement",Q.setAttribute("role","status"),document.body.append(Q);const J=sv(()=>ge(),z,U,de,j),se=new Map,Oe=()=>J.active&&!J.paused,Se=new Map([[I,()=>H_(s)],[N,()=>Kv(s)],[F,()=>{const re=$v(s,Oe);return{...re,move:Ee=>re.move(Ee*74),pause:re.press,hint:"Turn the wheel to move the paddle."}}],[B,()=>({...Jv(s,Oe),hint:"Turn the wheel to aim. Press Center to start or fire."})]]),Ue=()=>T.active?void 0:se.get(fe().menu),Ae=()=>{U.clicker&&ev()};let pe;const we=W_(i,e,t,s);function Fe(){b||(v(),b=!0,A.cancel(),clearTimeout(pe),clearTimeout(Me),clearTimeout(ce),clearInterval(Pe),Pe=void 0,J.active&&!J.paused&&J.toggle(),fe().menu.video&&S.close(),Ue()?.close(),fe().menu===D&&q.close(),V=!1,ae.some(re=>re.menu===Y.menu)&&Y.close(),E.stop(),we.hide(),T.back(),ae.splice(1),fe().index=fe().first=0,p.emissiveMap=m.texture,p.emissiveIntensity=0,Q.textContent="iPod asleep",s())}function ke(){return b?(b=!1,Ve(),ge(),!0):!1}function be(re){p.emissiveIntensity=(.25+U.brightness)*(re?1:.35),ht&&s()}function Ve(){v(),clearTimeout(pe),be(U.light!=="Off");const re=parseInt(U.light);Number.isFinite(re)&&(pe=window.setTimeout(()=>be(!1),re*1e3))}const G=document.createElement("section");G.className="lcd-about",G.innerHTML=`
    <div class="lcd-about-author">
      <img alt="jeantimex’s GitHub avatar" width="104" height="104">
      <div><h2>iPod 3D</h2><p>By jeantimex</p></div>
    </div>
    <p>A tribute to the 2005 iPod, modeled in code with Three.js. Spin the click wheel to browse your music and play a song.</p>
    <p class="lcd-about-release">Released <time datetime="2026-12-06">December 6, 2026</time><br>
      Built <time datetime="2026-12-08T06:37:17.153Z"></time></p>
  `;const Re=G.querySelector(".lcd-about-release time:last-child");Re.textContent=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit",timeZoneName:"short"}).format(new Date(Re.dateTime));const xe=G.querySelector("img");xe.onload=()=>{fe().menu===ee&&m.requestPaint()},xe.src=gx,o.append(J.panel,E.panel,G,He.panel,We.panel,T.panel,O.panel,q.panel);let Pe;function me(){document.hidden||m.paintingSnapshot||(We.render(),m.requestPaint())}let ce,Me;function ge(re,Ee=!1){if(b||M)return;const ze=fe();ze.menu===ye&&(re==="back"&&ye.prepare(),ze.index=Math.min(ze.index,Math.max(0,ye.songs.length-1))),ze.menu.children?.length&&(ze.index=Math.min(ze.index,ze.menu.children.length-1));const{menu:De,index:nt}=ze,{name:ct}=De,qt=A.remaining();if(h.hidden=T.active||!qt||De!==le&&De!==k,h.hidden||(h.textContent=String(qt),h.setAttribute("aria-label","Sleep timer: "+qt+" minutes remaining")),clearTimeout(Me),De.video&&!T.active){Q.textContent=De.name;return}const $t=Ue();if($t){Q.textContent=De.name+". "+$t.hint;return}const dt=T.active?"":E.render(De,nt);if(T.active&&(E.panel.hidden=!0),T.panel.hidden=!T.active,q.panel.hidden=T.active||De!==D,O.panel.hidden=T.active||De!==O.menu,o.classList.toggle("lock-open",T.active),T.active){f.hidden=J.panel.hidden=G.hidden=He.panel.hidden=We.panel.hidden=!0,l.textContent=T.render(),Q.textContent=T.announcement,m.requestPaint(re);return}if(l.textContent=U.label(De.heading??ct),U.titleClock&&De.children?.length){let Je=function(){l.textContent=U.now().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!U.hour24,timeZone:U.zone}),m.requestPaint(),Me=window.setTimeout(Je,6e4-U.now().getTime()%6e4)};Me=window.setTimeout(Je,1800)}const Qt=De===le;u.classList.toggle("lcd-clocks",Qt);const gn=Qt?4:9;window.clearTimeout(ce);const cs=U.now();if(Qt&&(ce=window.setTimeout(ge,6e4-cs.getTime()%6e4)),d.dataset.state=J.active?J.paused?"paused":"playing":"idle",J.panel.hidden=!(De===k&&J.active),G.hidden=De!==ee,He.panel.hidden=De!==He.month,We.panel.hidden=De!==We.timer,f.hidden=!E.panel.hidden||!G.hidden||!J.panel.hidden||!He.panel.hidden||!We.panel.hidden||!O.panel.hidden||!q.panel.hidden,(We.panel.hidden||!We.running)&&(window.clearInterval(Pe),Pe=void 0),!We.panel.hidden){Q.textContent=We.render(),We.running&&Pe===void 0&&(Pe=window.setInterval(me,66)),m.requestPaint(re);return}if(dt){Q.textContent=dt,m.requestPaint(re);return}if(!q.panel.hidden){Q.textContent=q.render(),m.requestPaint(re);return}if(!O.panel.hidden){Q.textContent=O.render(),m.requestPaint(re);return}if(!He.panel.hidden){l.textContent=He.render(),Q.textContent=He.dateLabel,m.requestPaint(re);return}if(f.hidden){J.panel.hidden||J.render(),Q.textContent=(G.hidden?J.panel:G).textContent,m.requestPaint(re);return}if(u.replaceChildren(),De.contact){const Je=De.contact.fields;g.hidden=Je.length<=Ds,g.hidden||(_.style.height=100*Ds/Je.length+"%",_.style.top=100*nt/Je.length+"%"),lv(u,De.contact,nt),Q.textContent=[De.name,...Je.slice(nt,nt+Ds).map(_n=>_n.label+" "+_n.value)].join(", "),m.requestPaint(re);return}if(De.pages){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-letter",Je.textContent=De.pages[nt];const _n=document.createElement("li");_n.className="lcd-letter-page",_n.textContent=nt+1+" / "+De.pages.length,u.append(Je,_n),Q.textContent=Je.textContent+" "+_n.textContent,m.requestPaint(re);return}if(De.notice){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-legal",Je.textContent=De.notice,u.append(Je),Q.textContent=De.notice,m.requestPaint(re);return}if(De.level){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-setting-meter",Je.innerHTML='<div class="lcd-level"><div></div></div>',Je.querySelector(".lcd-level > div").style.width=De.level()+"%",u.append(Je),Q.textContent=De.name+" "+De.level()+"%",m.requestPaint(re);return}const ln=De.songs?.map(Je=>Je.title)??De.children?.map(Je=>Je.name)??[];ze.first=_t.clamp(ze.first,Math.max(0,nt-gn+1),nt),g.hidden=ln.length<=gn,g.hidden||(_.style.height=`${gn/ln.length*100}%`,_.style.top=`${ze.first/ln.length*100}%`);for(let Je=ze.first;Je<Math.min(ln.length,ze.first+gn);Je++){const _n=De.songs?ln[Je]:U.label(ln[Je]),Bn=document.createElement("li");Bn.textContent=_n;const us=De.children?.[Je]?.value?.();if(us){const kn=document.createElement("span");kn.className="lcd-setting-value",kn.textContent=U.label(us),Bn.append(kn)}if(Qt&&tx(Bn,De.children[Je],cs,U.hour24),Bn.classList.toggle("selected",Je===nt&&!(X?.menu===De&&X.index===Je)),De.children?.[Je]===ee||De.children?.[Je].notice||De.children?.[Je].pages||De.children?.[Je].contact||De.children?.[Je].children||De.children?.[Je].songs){const kn=document.createElement("span");kn.className="lcd-menu-arrow",kn.setAttribute("aria-hidden","true"),Bn.append(kn),us&&Bn.classList.add("lcd-value-with-arrow")}u.append(Bn)}if(!ln.length){const Je=document.createElement("li");Je.textContent=De===ye?"Rate songs 4 or 5 stars to add them.":ct==="Now Playing"||ct==="Shuffle Songs"?"No song selected":"No items",u.append(Je)}Q.textContent=[ct,ln[nt]].filter(Boolean).join(", "),Ee&&!Qt&&ln.length?m.paintSelection(u,g):m.requestPaint(re)}let ht=!1;Ve(),ht=!0,A.update(),ge(),W.load().then(()=>{W.update(U.contactsSortLastFirst,U.contactsDisplayLastFirst),ge()}).catch(re=>console.warn("Unable to load contacts",re)),S.loadLibrary().then(()=>ge()).catch(re=>console.warn("Unable to load video library",re)),mx().then(re=>{const Ee=[...re,fx];he(Ee),J.restore(Ee),q.updateLibrary(oe.songs,J.volume),ge()}),window.addEventListener("pointerup",Ec,{once:!0}),window.addEventListener("keydown",Ec,{once:!0});let lt,Jt=U.now().getTime();function mn(re,Ee){ke()||Ve();const ze=re+" · Alarm";we.show(ze),Q.textContent=ze;const De=_e.find(nt=>nt.name===Ee);De?.prepare?.(),De?.songs?.length?J.start(De.songs,0,!1):tv()}function Pi(re=!1){clearTimeout(lt);const Ee=U.now(),ze=Math.floor(Ee.getTime()/6e4),De=Math.floor(Jt/6e4),nt=!re&&ze>=De&&ze-De<=5?Math.min(De+1,ze):ze;Jt=Ee.getTime();for(let ct=nt;ct<=ze;ct++)Ce(new Date(ct*6e4),mn);lt=window.setTimeout(Pi,6e4-Ee.getTime()%6e4)}Pi(),document.addEventListener("visibilitychange",()=>Pi()),document.fonts.load('600 34px "Source Sans 3"').then(()=>m.requestPaint(),()=>{});function ci(re,Ee=1){Ve();const ze=fe().menu;if(ze.contact&&!T.active){const dt=fe(),Qt=_t.clamp(dt.index+re,0,Math.max(0,ze.contact.fields.length-Ds));Qt!==dt.index&&(dt.index=Qt,Ae(),ge());return}if(ze.video&&!T.active){if(S.scrubbing)return S.seek(re*2);S.setVolume(U.adjustPlaybackVolume(re)),J.applySettings();return}const De=Ue();if(De){De.move(re*16/74),Ae();return}if(ze===E.slideshow&&!T.active)return E.move(re);const nt=E.entries.indexOf(ze);if(nt>=0&&!T.active){const dt=_t.clamp(nt+re,0,E.entries.length-1);dt!==nt&&(fe().menu=E.entries[dt],ae[ae.length-2].index=dt,Ae(),ge(),E.transition(nt,dt,re<0));return}if(ze===D&&!T.active){q.turn(re),Ae();return}if(ze===O.menu&&!T.active){O.turn(re),Ae(),ge();return}if(ze.adjust){ze.adjust(re),J.applySettings(),Ve(),Ae(),ge();return}if(T.active){T.turn(re),Ae(),ge();return}if(fe().menu===We.timer){We.step(re)&&(Ae(),ge());return}if(fe().menu===He.month){He.step(re),Ae(),ge();return}if(fe().menu===k&&J.active){J.turn(re);return}const ct=fe(),qt=ct.menu.pages?.length??ct.menu.songs?.length??ct.menu.children?.length;if(!qt)return;const $t=_t.clamp(ct.index+re*Ee,0,qt-1);$t!==ct.index&&(ct.index=$t,Ae(),ge(void 0,!0))}return{sleep:Fe,wakeFromSleep:ke,showBootScreen:y,get asleep(){return b},step:ci,centerHoldAction(){const re=fe(),{menu:Ee,index:ze}=re,De=Ee.songs?.[ze]??O.song(Ee.children?.[ze]);if(!(T.active||!De))return()=>{if(T.active||fe()!==re||re.index!==ze)return;const nt=L.songs;if(Ee===L)nt.splice(ze,1),re.index=Math.max(0,Math.min(ze,nt.length-1));else{nt.push(De);const ct=X={menu:Ee,index:ze};window.setTimeout(()=>{X===ct&&(X=void 0,ge())},240)}Gt("onTheGo",JSON.stringify(nt.map(ct=>ct.file))),Ve(),Ae(),ge(),Q.textContent=De.title+(Ee===L?" removed from":" added to")+" On-The-Go"}},turnGameWheel(re,Ee){const ze=Ue();return ze?(Ve(),ze.move(re),Ee&&Ae(),!0):!1},get canScan(){return!T.active&&fe().menu===k&&J.active},startScan(re){if(this.canScan)return Ve(),J.startScan(re)},togglePlayback(){if(Ve(),ae.some(qt=>qt.menu===Y.menu)&&!T.active)return Y.toggle(fe().menu);if(fe().menu.video&&!T.active)return S.toggle();const re=Ue();if(re){re.pause();return}if(fe().menu===D&&!T.active){q.toggle();return}if(T.active)return;const{menu:Ee,index:ze}=fe(),De=Ee.children?.[ze];if(De?.book)return ve(De);if(Ee===E.slideshow)return E.toggle();if(De===E.library)return C(0);if(Ee===E.library)return C(ze);const nt=E.entries.indexOf(Ee);if(nt>=0)return C(nt);De?.songs&&De.prepare?.();const ct=De?.songs??Ee.songs;if(ct){ct.length&&(Ae(),J.start(ct,De?.songs?0:ze,!1),ae.push({menu:k,index:0,first:0}),ge("forward"));return}J.toggle()},skip(re){if(!T.active&&fe().menu===E.slideshow)return E.move(re);if(fe().menu.video&&!T.active)return Ve(),S.seek(re*10);if(!T.active&&(fe().menu===E.library||E.entries.includes(fe().menu))){ci(re);return}Ve();const Ee=Ue();if(Ee){Ee.move(re*16/74);return}if(fe().menu===D&&!T.active){q.turn(re);return}if(fe().menu===O.menu&&!T.active){O.edit(re>0),Ae(),ge();return}if(T.active){T.move(re),ge();return}if(ae.some(ze=>ze.menu===Y.menu))return ci(re);J.active?J.skip(re):ci(re)},select(){if(Ve(),T.active){Ae(),T.select(),ge(T.active?void 0:"back");return}if(fe().menu===We.timer){Ae(),We.press()?(ae.pop(),ge("back")):ge();return}if(fe().menu===k&&J.active){J.nextDisplayMode();return}const re=fe(),Ee=re.menu.children?.[re.index];if(Ee?.book&&!Ee.children)return ve(Ee);if(re.menu===He.month){ae.push({menu:He.prepareAgenda(),index:0,first:0}),Ae(),ge("forward");return}if(re.menu===E.slideshow)return E.toggle();const ze=E.entries.indexOf(re.menu);if(ze>=0)return C(ze);if(re.menu.video)return S.toggleScrubber();if(Ee?.video){Ae(),J.active&&!J.paused&&J.toggle(),ae.push({menu:Ee,index:0,first:0}),p.emissiveMap=S.texture,S.open(Ee.video,J.volume,U.widescreen.value()==="On"),ge();return}const De=Ue();if(De){De.press();return}const nt=Ee&&Se.get(Ee),ct=Ee&&(se.get(Ee)??nt?.());if(Ee&&ct){se.set(Ee,ct),Ae(),ae.push({menu:Ee,index:0,first:0}),p.emissiveMap=ct.texture,ct.open(),ge();return}if(re.menu===D){q.select();return}if(Ee===D){V=J.active&&!J.paused,V&&J.toggle(),ae.push({menu:D,index:0,first:0}),q.open(oe.songs??[],J.volume),Ae(),ge("forward");return}if(re.menu===O.menu){Ae();const dt=O.press();dt&&ae.push({menu:O.results,index:0,first:0}),ge(dt?"forward":void 0);return}const qt=O.song(Ee);if(qt){const dt=O.matchedSongs();Ae(),J.start(dt,dt.indexOf(qt),!1),ae.push({menu:k,index:0,first:0}),ge("forward");return}if(Ee?.prepare?.(),Ee===U.volume&&U.volumeCode){T.requestCode(U.volumeCode,()=>{ae.push({menu:U.volume,index:0,first:0})}),ge("forward");return}if(re.menu===U.volume){U.volumeOptions.prepare?.(),re.menu=U.volumeOptions,re.index=re.first=0,Ae(),ge("forward");return}if(Ee===U.setVolumeCode){T.requestCode("",dt=>{U.saveVolumeCode(dt),ae.pop()}),ge("forward");return}if(re.menu.level||Ee?.action){const dt=re.menu.level||Ee?.action?.()==="back";dt&&ae.pop(),J.applySettings(),K(),Ve(),Ae(),ge(dt?"back":void 0);return}if(T.open(Ee)){Ae(),ge("forward");return}if(Ee&&We.remove(Ee)){ae.pop(),fe().index=fe().first=0,Ae(),ge("back");return}if(ae.at(-2)?.menu===We.menu&&re.menu!==We.timer)return;const $t=Ee===Ye?oe.songs:re.menu.songs;if(!(!$t?.length&&!Ee)){if(Ae(),Ee===He.month&&He.open(U.now(),U.zone),(Ee===He.month||Ee===He.todo)&&He.load(U.zone,U.hour24,ge),Ee?.clockAction){const dt=Ee.clockAction(),Qt=ae.findIndex(gn=>gn.menu===le);ae.splice(Qt+1),fe().index=dt,ge("back");return}$t?.length&&J.start($t,Ee===Ye?0:re.index,Ee===Ye),w($t?.length?k:Ee),ge("forward")}},back(){if(Ve(),T.active){T.back(),ge(T.active?void 0:"back");return}if(Ue()?.back?.()){Ae();return}if(ae.length>1){fe().menu===E.slideshow&&E.stop(),fe().menu===Y.menu&&Y.close(),fe().menu.video&&(S.close(),p.emissiveMap=m.texture);const re=Ue();re&&(re.close(),p.emissiveMap=m.texture),fe().menu===D&&(q.close(),V&&J.toggle(),V=!1),fe().menu===k&&J.resetBar(),Ae(),ae.pop(),ge("back")}}}}function xx(i){const e=[[kr,-.012],[kr,-.003],[.235,.001],[.227,.003],[.195,.003],[.185,.001],[.178,-.007],[.175,-.019],[.175,-.061]],t=new Fr(e.map(([S,E])=>new ue(S,E)),128);i(new $e(t,Sn(14014426,1,.15)),Lr,5.2,xi);const n=[[.175,-.061,9669502],[.175,-.115,6445906],[.176,-.24,3814704],[.176,-.48,2104860],[.176,-1.16,1184273],[.001,-1.17,789515]],s=new Fr(n.map(([S,E])=>new ue(S,E)),128),r=[];for(let S=0;S<s.getAttribute("position").count;S++){const E=new Ze(n[S%n.length][2]);r.push(E.r,E.g,E.b)}s.setAttribute("color",new rt(r,3)),i(new $e(s,new dn({vertexColors:!0,metalness:.12,roughness:.64})),Lr,5.2,xi);const o=new Mu([new H(.181,-.57,0),new H(.174,-.49,0),new H(.154,-.4,0),new H(.161,-.36,0),new H(.178,-.34,0)]),a=[],l=[];o.getPoints(20).forEach((S,E)=>{if(a.push(S.x,S.y,-.017,S.x,S.y,.017),E>0){const C=2*E;l.push(C-2,C-1,C,C,C-1,C+1)}});const c=new Tt;c.setAttribute("position",new rt(a,3)),c.setIndex(l),c.computeVertexNormals();const d=Sn(7955270,.62,.38);d.side=An,i(new $e(c,d),Lr,5.2,xi);function h(S,E,C,b){const A=Xr(512,256,b),T=new dn({map:A,transparent:!0,depthWrite:!1,roughness:.63,metalness:.18}),D=new $e(new Xt(E,C),T);D.rotation.x=-Math.PI/2,i(D,S,5.201,xi)}h(-.75,.49,.245,S=>{S.fillStyle="#8a8984",S.textAlign="center",S.font="500 163px Arial";const E=S.measureText("HOLD");S.fillText("HOLD",256,128+(E.actualBoundingBoxAscent-E.actualBoundingBoxDescent)/2)}),h(1.81,.25,.25,S=>{S.scale(2,1),S.strokeStyle=S.fillStyle="#81817c",S.lineWidth=13,S.lineCap="round",S.beginPath(),S.moveTo(37,154),S.lineTo(37,140),S.bezierCurveTo(37,86,77,47,128,47),S.bezierCurveTo(179,47,219,86,219,140),S.lineTo(219,154),S.stroke();for(const E of[56,176])S.beginPath(),S.roundRect(E,132,24,83,6),S.fill()});function u(S,E,C,b,A,T,D){const N=Dr(S/10,E/10,E/20-b-1e-4,C/10,b,A);return N.rotation.x=-Math.PI/2,i(N,T,D-C/10-b,xi)}const f=u(12.75,3.25,.2,.004,Sn(4604992,0,.54),Ls,5.149),g=Sn(12566979,1,.48),_=Si.travel/10,m=u(Si.capLength,Si.capWidth,.33,.022,g,Ls-_/2,5.225),p=u(4.4,3.15,.15,.006,Sn(13582616,0,.4),Ls-.417,5.164);p.visible=!1;let M=!1,x=0;function v(){M=!M}function y(S,E){const C=M?1:0;if(x===C)return!1;const b=E?1:S/.16;return x+=_t.clamp(C-x,-b,b),m.position.x=Ls+(_t.smoothstep(x,0,1)-.5)*_,p.visible=x>0,!0}return{holdParts:[m,f,p],toggleHold:v,updateHold:y,isLocked:()=>M}}const Oo={white:{face:16053231,wheel:12566973,center:16250609,wheelEdge:11054251,centerEdge:12172215},black:{face:592137,wheel:2368547,center:1250067,wheelEdge:1513239,centerEdge:2236961}};function Mx(i,e){const t=Oo.white,n=new ii;function s(j,de,L,ye){return j.position.set(de,L,ye),n.add(j),j}const r=Sn(13752284,1,.115),o=Dr(6.1,10.4,.32,.695,.225,r,!0,.275,.009);z_(o,r),s(o,0,0,-.32),s(Dr(6.09,10.39,.531,.008,.009,Sn(7896189,.7,.28)),0,0,.39);const a=new Ua({color:t.center,roughness:.24,clearcoat:1,clearcoatRoughness:.17}),l=new Ua({color:t.face,metalness:0,ior:1.585,roughness:.085}),c=2.56,d=.404+.12+.074,h=new Ws,u=2.62,f=2.01,g=.09;h.moveTo(-u+g,-f),h.lineTo(u-g,-f),h.quadraticCurveTo(u,-f,u,-f+g),h.lineTo(u,f-g),h.quadraticCurveTo(u,f,u-g,f),h.lineTo(-u+g,f),h.quadraticCurveTo(-u,f,-u,f-g),h.lineTo(-u,-f+g),h.quadraticCurveTo(-u,-f,-u+g,-f);const _=h.getPoints(16).slice(0,-1).map(j=>new ue(j.x,j.y+c));s(Dr(6.09,10.39,.466,.12,.074,l,!1,.009,.074,_),0,0,.404);const m=new La;m.moveTo(-2.52,-1.89),m.lineTo(-2.52,1.89),m.lineTo(2.52,1.89),m.lineTo(2.52,-1.89),m.closePath(),h.holes.push(m),s(new $e(new al(h,16),Sn(3159352,.14,.26)),0,c,d);const p=vx(s,c,d,l,i,e);function M(j,de,L,ye){const ae=new $e(new il(j,j,.014,128),ye);return ae.rotation.x=Math.PI/2,s(ae,0,de,L)}function x(j,de,L,ye){const ae=new ol(j,j+de,192,4),fe=ae.getAttribute("position"),ve=[];for(let w=0;w<fe.count;w++){const X=Math.hypot(fe.getX(w),fe.getY(w))-j,Q=1-_t.clamp(X/de,0,1);ve.push(.028,.032,.036,.12*Q*Q)}ae.setAttribute("color",new rt(ve,4));const P=new oi({vertexColors:!0,transparent:!0,depthWrite:!1});return s(new $e(ae,P),0,L,ye)}const v=-2.12,y=x(2.09,.045,v,.599),S=Sn(t.wheelEdge,.14),E=Sn(t.wheel,0,.56);M(2.1,v,.596,S);const C=M(2.074,v,.607,E),b=Xr(768,768,j=>{j.fillStyle="#000",j.fillRect(0,0,768,768),j.fillStyle="#fff",j.textAlign="center",j.font="bold 46px Arial",j.fillText("MENU",384,97);function de(ye,ae,fe){j.beginPath(),j.moveTo(ye,ae-14),j.lineTo(ye+fe*20,ae),j.lineTo(ye,ae+14),j.fill()}const L=1.12;for(const ye of[-1,1])j.save(),j.translate(384+306*ye,384),j.scale(ye*L,L),de(-18,0,1),de(2,0,1),j.fillRect(21,-14,5,28),j.restore();j.translate(384,694),j.scale(L,L),de(-28,0,1),j.fillRect(1,-14,7,28),j.fillRect(14,-14,7,28)});b.colorSpace=Dn;const A=new oi({color:16777215,alphaMap:b,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),T=s(new $e(new Xt(4.12,4.12),A),0,v,.618),D=new ii;D.position.set(0,v,.607),n.add(D),D.attach(C),D.attach(T);const N=new ue,B=new ue,I=y.geometry.getAttribute("color"),F=y.geometry.getAttribute("position"),z=new Float32Array(I.array);let q=!1,Y=0;function V(j,de){if(!q&&performance.now()>=Y&&B.set(0,0),N.equals(B))return!1;const L=de?1:Math.min(1,j/(q?.04:.075));N.x+=_t.clamp(B.x-N.x,-L,L),N.y+=_t.clamp(B.y-N.y,-L,L),D.rotation.set(-N.y*.004,N.x*.004,0);for(let ye=0;ye<I.count;ye++){const ae=(N.x*F.getX(ye)+N.y*F.getY(ye))/2.1;I.setW(ye,z[4*ye+3]*(1+2*Math.max(0,ae)))}return I.needsUpdate=!0,!0}x(.757,.038,v,.615);const O=Sn(t.centerEdge),U=M(.763,v,.623,O),W=M(.737,v,.635,a);let K=!1,te=0,k=0;function ee(j,de){const L=K||performance.now()<k?1:0;if(L===te)return!1;const ye=de?1:j/(L?.045:.085);return te+=_t.clamp(L-te,-ye,ye),W.position.z=.635-.019*te,U.position.z=.623-.009*te,!0}const le={face:l,wheel:E,wheelEdge:S,center:a,centerEdge:O},Ce=Object.keys(le).map(j=>({color:le[j].color,white:new Ze(Oo.white[j]),black:new Ze(Oo.black[j])}));function _e(j){const de=_t.smootherstep(j,0,1);for(const{color:L,white:ye,black:ae}of Ce)L.lerpColors(ye,ae,de)}const{holdParts:He,toggleHold:We,updateHold:Ye,isLocked:oe}=xx(s),he=F_();return he.position.set(0,-5.2,xi),n.add(he),{model:n,setFinishBlend:_e,showBootScreen:p.showBootScreen,holdParts:He,toggleHold:We,updateHold:Ye,updateCenterPress:ee,updateWheelPress:V,pressWheel(j,de){B.set(j,de).normalize(),q=!0,Y=performance.now()+65},releaseWheel(j=!1){q=!1,j&&(Y=0)},setCenterPressed(j){K=j,j&&(k=performance.now()+65)},wheel:{y:v,z:.614,radius:2.1,centerRadius:.763},get asleep(){return p.asleep},sleep(){oe()||p.sleep()},centerHoldAction(){const j=!oe()&&!p.asleep&&p.centerHoldAction();if(j)return()=>{!oe()&&!p.asleep&&j()}},select(){!oe()&&!p.wakeFromSleep()&&p.select()},togglePlayback(){!oe()&&!p.wakeFromSleep()&&p.togglePlayback()},get canScan(){return!oe()&&!p.asleep&&p.canScan},startScan(j){if(!oe()&&!p.asleep)return p.startScan(j)},skip(j){!oe()&&!p.wakeFromSleep()&&p.skip(j)},back(){!oe()&&!p.wakeFromSleep()&&p.back()},step(j,de=1){!oe()&&!p.asleep&&p.step(j,de)},turnGameWheel(j,de){return!oe()&&!p.asleep&&p.turnGameWheel(j,de)}}}class yx extends _u{constructor(){super(),this.name="RoomEnvironment";const e=new li;e.deleteAttribute("uv");const t=new dn({side:Vt}),n=new dn,s=new pf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new vu(e,n,6),a=new Rt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new $e(e,ji(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new $e(e,ji(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new $e(e,ji(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const h=new $e(e,ji(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const u=new $e(e,ji(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new $e(e,ji(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ji(i){return new rf({color:0,emissive:16777215,emissiveIntensity:i})}function Sx(i,e){const t=new Fa(i),n=new yx,s=new $e(new Xt(9,13),new oi({color:2237993}));s.position.set(.8,-.9,-7),s.rotation.z=-.17,n.add(s);const r=new $e(new Xt(.8,13),new oi({color:new Ze(3.4,3.4,3.4)}));r.position.set(-4.15,0,-6.7),r.rotation.z=-.17,n.add(r);const o=new $e(new Xt(3.5,16),r.material);o.position.set(5.8,1,-2.4),o.lookAt(0,0,0),n.add(o),e.environment=t.fromScene(n,.01).texture,n.dispose(),t.dispose(),e.environmentIntensity=.84,e.add(new df(16777215,11714767,1.25));const a=new gf(16776438,2.1);a.position.set(-7,12,8),e.add(a),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-6,right:6,top:6.5,bottom:-6.5,near:7,far:24}),a.shadow.camera.updateProjectionMatrix(),a.shadow.bias=-45e-6,a.shadow.normalBias=.001,a.shadow.intensity=.48}function Ax(i,e,t){const n=new $e(new Xt(120,120),new Wt({transparent:!0,depthWrite:!1,uniforms:{theme:t},vertexShader:`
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
      }`}));n.rotation.x=-Math.PI/2,n.position.y=e,n.renderOrder=-1,i.add(n);const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d"),o=r.createRadialGradient(128,128,0,128,128,128);o.addColorStop(0,"rgba(45,55,66,.51)"),o.addColorStop(.4,"rgba(57,68,77,.29)"),o.addColorStop(1,"rgba(65,75,88,0)"),r.fillStyle=o,r.fillRect(0,0,256,256);const a=new $e(new Xt(10,4.3),new oi({map:new as(s),transparent:!0,depthWrite:!1,toneMapped:!1}));return a.rotation.x=-Math.PI/2,a.position.set(.35,e+.01,0),i.add(a),a}function bx(i,e,t,n){const s=!$u(),r=new p_({canvas:e,alpha:!0,antialias:!0});r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=Is,r.toneMapping=Ha,r.toneMappingExposure=1.05;const o=new _u,a=new Kt(32,1,.1,180);Sx(r,o);let l=!1;Q_().catch(W=>console.warn("Click-wheel audio unavailable during startup",W)).finally(()=>{l=!0,M=!0});let c=!1,d;const h=Mx(()=>{c=!0,d?.invalidate(),M=!0},W=>m.displayHue(W));o.add(h.model),h.model.traverse(W=>{W instanceof $e&&W.material instanceof dn&&!W.material.transparent&&(W.castShadow=!0,W.receiveShadow=!0)});const u=-5.58;d=m_(h.model),d.mirror.position.y=u,o.add(d.mirror),o.traverse(W=>{W instanceof Hr&&W.layers.enable(1)});let f=!1,g=!1,_=!1;const m=g_(()=>{g=!0,b()});o.add(m.group);const p=Ax(o,u,m.theme);a.position.set(0,0,24);let M=!0;const x=matchMedia("(prefers-reduced-motion: reduce)"),v=U_(e,a,h.model,p,m.rotation.value,x,()=>{r.shadowMap.needsUpdate=!0,d.invalidate(),M=!0});e.addEventListener("pointerdown",()=>{e.dataset.pointerFocus=""},!0);const y=()=>{delete e.dataset.pointerFocus};e.addEventListener("blur",y),e.addEventListener("keydown",y),v_(e,a,h,v.stop);const S=new Pu,E=new ue;let C=!1;e.addEventListener("pointerdown",W=>{C=W.isPrimary&&W.button===0,E.set(W.clientX,W.clientY)}),e.addEventListener("pointermove",W=>{W.buttons&&E.distanceToSquared({x:W.clientX,y:W.clientY})>36&&(C=!1)}),e.addEventListener("pointercancel",()=>{C=!1}),e.addEventListener("click",W=>{if(!C||Math.hypot(W.clientX-E.x,W.clientY-E.y)>6)return;C=!1;const K=e.getBoundingClientRect(),te=new ue(2*(W.clientX-K.left)/K.width-1,1-2*(W.clientY-K.top)/K.height);S.setFromCamera(te,a);const k=S.intersectObjects(h.model.children.filter(ee=>ee.visible),!1)[0];k||(m.ripple(te.x,te.y,x.matches),M=!0),k&&h.holdParts.some(ee=>ee===k.object)&&h.toggleHold()}),e.onkeydown=W=>{W.key==="ArrowDown"||W.key==="ArrowUp"?(W.preventDefault(),h.step(W.key==="ArrowDown"?1:-1)):W.key==="ArrowLeft"||W.key==="ArrowRight"?(W.preventDefault(),h.skip(W.key==="ArrowLeft"?-1:1)):(W.key==="Escape"||W.key==="Backspace")&&(W.preventDefault(),h.back())};function b(){document.hidden||(p.visible=a.position.y>u,r.render(o,a),_&&g&&c&&l&&!f&&(f=!0,s&&(h.showBootScreen(),Gt("launched","1")),n()))}const A=Array.from(document.querySelectorAll(".swatch[data-finish]"));let T=on("finish")==="black"?1:0,D=T;h.setFinishBlend(T);for(const W of A)W.setAttribute("aria-pressed",String(W.dataset.finish===(T?"black":"white"))),W.onclick=()=>{D=W.dataset.finish==="black"?1:0,Gt("finish",D?"black":"white");for(const K of A)K.setAttribute("aria-pressed",String(K===W))};const N=a.position.z,B=new ai().setFromObject(h.model),I=B.getSize(new H);new ResizeObserver(()=>{const W=i.clientWidth,K=i.clientHeight;if(!W||!K)return;const te=W/K,k=_t.clamp(Math.min(W,K)*.045,12,40),ee=i.getBoundingClientRect(),le=document.getElementById("reset-view").getBoundingClientRect().top,Ce=K>=W,_e=Ce?document.querySelector(".caption").getBoundingClientRect().bottom-ee.top:0,He=Ce?ee.bottom-le:0,Ye=Math.min(Math.max(1,W-2*k)/I.x,Math.max(1,K-_e-He-2*k)/I.y)*.855,oe=N-B.max.z;m.viewportHeight.value=K,m.aspect.value=te,a.aspect=te,a.fov=_t.radToDeg(2*Math.atan(K/(2*Ye*oe))),a.updateProjectionMatrix();const{gestureCamera:he}=v;he.aspect=te,he.fov=a.fov,he.updateProjectionMatrix();const j=Math.min(devicePixelRatio,2),de=Math.min(j*1.25,Math.sqrt(3e6/(W*K)));m.pixelRatio.value=de,r.setDrawingBufferSize(W,K,de),_=!0,b()}).observe(i);const z=.35,q=1e3/30;let Y=0,V=0;r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;function O(W){const K=Math.min((W-V)/1e3,.05);V=W;const te=h.updateCenterPress(K,x.matches),k=h.updateWheelPress(K,x.matches);if((h.updateHold(K,x.matches)||te||k)&&(d.invalidate(),r.shadowMap.needsUpdate=!0,M=!0),T!==D){const We=x.matches?1:K/.55;T+=_t.clamp(D-T,-We,We),h.setFinishBlend(T),d.invalidate(),M=!0}v.update(W,K);const ee=t()?1:0,le=m.theme.value!==ee,Ce=M||le||r.shadowMap.needsUpdate,_e=!x.matches&&W+.1>=Y;x.matches||(m.time.value+=K*z,m.advance(K));const He=x.matches?1:K/.8;m.theme.value+=_t.clamp(ee-m.theme.value,-He,He),(Ce||_e)&&b(),_e&&(Y+=q,Y<=W&&(Y=W+q)),M=!1}function U(){V=performance.now(),Y=V,M=!0,r.setAnimationLoop(document.hidden?null:O)}document.addEventListener("visibilitychange",U),U()}const qc=document.getElementById("stage"),wx=document.getElementById("scene"),Ts=document.getElementById("startup");function Yc(){Ts.classList.contains("ready")||(document.querySelector("main").inert=!1,Ts.classList.add("ready"),Ts.addEventListener("animationend",i=>{i.target===Ts&&Ts.remove()}))}const ju=document.getElementById("theme-switch");let Ai=on("theme")==="dark";function Ku(){document.documentElement.dataset.theme=Ai?"dark":"light",ju.setAttribute("aria-checked",String(Ai)),document.querySelector('meta[name="theme-color"]')?.setAttribute("content",Ai?"#172744":"#e3e9ef")}Ku();ju.onclick=()=>{Ai=!Ai,Ku(),Gt("theme",Ai?"dark":"light")};requestAnimationFrame(()=>requestAnimationFrame(()=>{try{bx(qc,wx,()=>Ai,Yc)}catch(i){qc.textContent="3D display unavailable · WebGL 2 required",Yc(),console.error(i)}}));
