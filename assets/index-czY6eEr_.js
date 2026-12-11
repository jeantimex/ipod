(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function sh(){try{for(let i=0;i<localStorage.length;i++)if(localStorage.key(i)?.startsWith("ipod."))return!0}catch{}return!1}function Jt(i){try{return localStorage.getItem("ipod."+i)}catch{return null}}function Vt(i,e){try{localStorage.setItem("ipod."+i,e)}catch{}}const Ga="182",$i={ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rh=0,_c=1,oh=2,Ds=1,ah=2,Ts=3,oi=0,Yt=1,hn=2,Wn=0,Qi=1,vc=2,xc=3,Sc=4,ch=5,xi=100,lh=101,uh=102,hh=103,dh=104,fh=200,ph=201,mh=202,gh=203,Go=204,Wo=205,_h=206,vh=207,xh=208,Sh=209,Mh=210,yh=211,Ah=212,bh=213,wh=214,Xo=0,qo=1,Yo=2,ts=3,Zo=4,jo=5,Ko=6,Jo=7,nu=0,Th=1,Eh=2,Nn=0,iu=1,su=2,ru=3,ou=4,au=5,cu=6,Wa=7,lu=300,wi=301,ns=302,$o=303,Qo=304,Xr=306,Or=1e3,Vn=1001,ea=1002,Ft=1003,Ch=1004,Qs=1005,Rt=1006,$r=1007,Gn=1008,rn=1009,uu=1010,hu=1011,Fs=1012,Xa=1013,In=1014,An=1015,Un=1016,qa=1017,Ya=1018,Os=1020,du=35902,fu=35899,pu=1021,mu=1022,bn=1023,Yn=1026,yi=1027,Za=1028,ja=1029,is=1030,Ka=1031,Ja=1033,Pr=33776,Dr=33777,Lr=33778,Nr=33779,ta=35840,na=35841,ia=35842,sa=35843,ra=36196,oa=37492,aa=37496,ca=37488,la=37489,ua=37490,ha=37491,da=37808,fa=37809,pa=37810,ma=37811,ga=37812,_a=37813,va=37814,xa=37815,Sa=37816,Ma=37817,ya=37818,Aa=37819,ba=37820,wa=37821,Ta=36492,Ea=36494,Ca=36495,Ra=36283,Pa=36284,Da=36285,La=36286,Rh=3200,gu=0,Ph=1,dn="",Ut="srgb",Ti="srgb-linear",kr="linear",pt="srgb",Ni=7680,Mc=519,Dh=512,Lh=513,Nh=514,$a=515,Ih=516,Uh=517,Qa=518,Fh=519,yc=35044,Ac="300 es",Pn=2e3,Br=2001;function _u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){const i=ks("canvas");return i.style.display="block",i}const bc={};function wc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ke(...i){const e="THREE."+i.shift();console.warn(e,...i)}function at(...i){const e="THREE."+i.shift();console.error(e,...i)}function Bs(...i){const e=i.join(" ");e in bc||(bc[e]=!0,Ke(...i))}function kh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const Ls=Math.PI/180,zs=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function ec(i,e){return(i%e+e)%e}function Bh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zh(i,e,t){return i!==e?(t-i)/(e-i):0}function Ns(i,e,t){return(1-t)*i+t*e}function Hh(i,e,t,n){return Ns(i,e,1-Math.exp(-t*n))}function Vh(i,e=1){return e-Math.abs(ec(i,e*2)-e)}function Gh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qh(i,e){return i+Math.random()*(e-i)}function Yh(i){return i*(.5-Math.random())}function Zh(i){i!==void 0&&(Tc=i);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jh(i){return i*Ls}function Kh(i){return i*zs}function Jh(i){return(i&i-1)===0&&i!==0}function $h(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ed(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ut={DEG2RAD:Ls,RAD2DEG:zs,generateUUID:Ri,clamp:Qe,euclideanModulo:ec,mapLinear:Bh,inverseLerp:zh,lerp:Ns,damp:Hh,pingpong:Vh,smoothstep:Gh,smootherstep:Wh,randInt:Xh,randFloat:qh,randFloatSpread:Yh,seededRandom:Zh,degToRad:jh,radToDeg:Kh,isPowerOfTwo:Jh,ceilPowerOfTwo:$h,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:ed,normalize:Xt,denormalize:Ki};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let m=c*d+l*f+u*g+h*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){const y=Math.acos(m),x=Math.sin(y);p=Math.sin(p*y)/x,a=Math.sin(a*y)/x,c=c*p+d*a,l=l*p+f*a,u=u*p+g*a,h=h*p+v*a}else{c=c*p+d*a,l=l*p+f*a,u=u*p+g*a,h=h*p+v*a;const y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,n=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ec.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qr.copy(this).projectOnVector(e),this.sub(Qr)}reflect(e){return this.sub(Qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qr=new V,Ec=new Zn;class et{constructor(e,t,n,s,r,o,a,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],x=s[4],_=s[7],A=s[2],b=s[5],T=s[8];return r[0]=o*v+a*y+c*A,r[3]=o*m+a*x+c*b,r[6]=o*p+a*_+c*T,r[1]=l*v+u*y+h*A,r[4]=l*m+u*x+h*b,r[7]=l*p+u*_+h*T,r[2]=d*v+f*y+g*A,r[5]=d*m+f*x+g*b,r[8]=d*p+f*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(eo.makeScale(e,t)),this}rotate(e){return this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new et,Cc=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){const i={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dn?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ti]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}const lt=td();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class nd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=ks("canvas")),Ii.width=e.width,Ii.height=e.height;const s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ks("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let id=0;class tc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(to(s[o].image)):r.push(to(s[o]))}else r=to(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let sd=0;const no=new V;class Ot extends Ci{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=Vn,s=Vn,r=Rt,o=Gn,a=bn,c=rn,l=Ot.DEFAULT_ANISOTROPY,u=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ri(),this.name="",this.source=new tc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(no).x}get height(){return this.source.getSize(no).y}get depth(){return this.source.getSize(no).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Or:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Or:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=lu;Ot.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(f+1)/2,A=(p+1)/2,b=(u+d)/4,T=(h+v)/4,E=(g+m)/4;return x>_&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=T/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rd extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Ot(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new tc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends rd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class vu extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class od extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),tr.subVectors(this.max,hs),Ui.subVectors(e.a,hs),Fi.subVectors(e.b,hs),Oi.subVectors(e.c,hs),Kn.subVectors(Fi,Ui),Jn.subVectors(Oi,Fi),hi.subVectors(Ui,Oi);let t=[0,-Kn.z,Kn.y,0,-Jn.z,Jn.y,0,-hi.z,hi.y,Kn.z,0,-Kn.x,Jn.z,0,-Jn.x,hi.z,0,-hi.x,-Kn.y,Kn.x,0,-Jn.y,Jn.x,0,-hi.y,hi.x,0];return!io(t,Ui,Fi,Oi,tr)||(t=[1,0,0,0,1,0,0,0,1],!io(t,Ui,Fi,Oi,tr))?!1:(nr.crossVectors(Kn,Jn),t=[nr.x,nr.y,nr.z],io(t,Ui,Fi,Oi,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new V,new V,new V,new V,new V,new V,new V,new V],vn=new V,er=new ai,Ui=new V,Fi=new V,Oi=new V,Kn=new V,Jn=new V,hi=new V,hs=new V,tr=new V,nr=new V,di=new V;function io(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);const a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=e.dot(di),l=t.dot(di),u=n.dot(di);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const ad=new ai,ds=new V,so=new V;class os{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ad.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const t=ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(so)),this.expandByPoint(ds.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const kn=new V,ro=new V,ir=new V,$n=new V,oo=new V,sr=new V,ao=new V;class qs{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ro.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(ro);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ir),a=$n.dot(this.direction),c=-$n.dot(ir),l=$n.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ro).addScaledVector(ir,d),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){oo.subVectors(t,e),sr.subVectors(n,e),ao.crossVectors(oo,sr);let o=this.direction.dot(ao),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,e);const c=a*this.direction.dot(sr.crossVectors($n,sr));if(c<0)return null;const l=a*this.direction.dot(oo.cross($n));if(l<0||c+l>o)return null;const u=-a*$n.dot(ao);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),o=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cd,e,ld)}lookAt(e,t,n){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Qn.crossVectors(n,tn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Qn.crossVectors(n,tn)),Qn.normalize(),rr.crossVectors(tn,Qn),s[0]=Qn.x,s[4]=rr.x,s[8]=tn.x,s[1]=Qn.y,s[5]=rr.y,s[9]=tn.y,s[2]=Qn.z,s[6]=rr.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],A=n[15],b=s[0],T=s[4],E=s[8],w=s[12],M=s[1],R=s[5],P=s[9],I=s[13],D=s[2],N=s[6],F=s[10],H=s[14],X=s[3],Y=s[7],G=s[11],B=s[15];return r[0]=o*b+a*M+c*D+l*X,r[4]=o*T+a*R+c*N+l*Y,r[8]=o*E+a*P+c*F+l*G,r[12]=o*w+a*I+c*H+l*B,r[1]=u*b+h*M+d*D+f*X,r[5]=u*T+h*R+d*N+f*Y,r[9]=u*E+h*P+d*F+f*G,r[13]=u*w+h*I+d*H+f*B,r[2]=g*b+v*M+m*D+p*X,r[6]=g*T+v*R+m*N+p*Y,r[10]=g*E+v*P+m*F+p*G,r[14]=g*w+v*I+m*H+p*B,r[3]=y*b+x*M+_*D+A*X,r[7]=y*T+x*R+_*N+A*Y,r[11]=y*E+x*P+_*F+A*G,r[15]=y*w+x*I+_*H+A*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],y=c*f-l*d,x=a*f-l*h,_=a*d-c*h,A=o*f-l*u,b=o*d-c*u,T=o*h-a*u;return t*(v*y-m*x+p*_)-n*(g*y-m*A+p*b)+s*(g*x-v*A+p*T)-r*(g*_-v*b+m*T)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=h*m*l-v*d*l+v*c*f-a*m*f-h*c*p+a*d*p,x=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,_=u*v*l-g*h*l+g*a*f-o*v*f-u*a*p+o*h*p,A=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,b=t*y+n*x+s*_+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=y*T,e[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*T,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*T,e[4]=x*T,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*T,e[8]=_*T,e[9]=(g*h*r-u*v*r-g*n*f+t*v*f+u*n*p-t*h*p)*T,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*T,e[12]=A*T,e[13]=(u*v*s-g*h*s+g*n*d-t*v*d-u*n*m+t*h*m)*T,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*T,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,y=c*l,x=c*u,_=c*h,A=n.x,b=n.y,T=n.z;return s[0]=(1-(v+p))*A,s[1]=(f+_)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(d+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+x)*T,s[9]=(m-y)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),a=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),xn.copy(this);const l=1/r,u=1/o,h=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Br)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Pn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Br)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ki=new V,xn=new st,cd=new V(0,0,0),ld=new V(1,1,1),Qn=new V,rr=new V,tn=new V,Pc=new st,Dc=new Zn;class mn{constructor(e=0,t=0,n=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class nc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ud=0;const Lc=new V,Bi=new Zn,Bn=new st,or=new V,fs=new V,hd=new V,dd=new Zn,Nc=new V(1,0,0),Ic=new V(0,1,0),Uc=new V(0,0,1),Fc={type:"added"},fd={type:"removed"},zi={type:"childadded",child:null},co={type:"childremoved",child:null};class It extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new V,t=new mn,n=new Zn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new et}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Lc.copy(e).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?or.copy(e):or.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(fs,or,this.up):Bn.lookAt(or,fs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fc),zi.child=e,this.dispatchEvent(zi),zi.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fd),co.child=e,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}It.DEFAULT_UP=new V(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new V,zn=new V,lo=new V,Hn=new V,Hi=new V,Vi=new V,Oc=new V,uo=new V,ho=new V,fo=new V,po=new Mt,mo=new Mt,go=new Mt;class yn{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),zn.subVectors(n,t),lo.subVectors(e,t);const o=Sn.dot(Sn),a=Sn.dot(zn),c=Sn.dot(lo),l=zn.dot(zn),u=zn.dot(lo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(o,Hn.y),c.addScaledVector(a,Hn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,n),go.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(po,r.x),o.addScaledVector(mo,r.y),o.addScaledVector(go,r.z),o}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),zn.subVectors(e,t),Sn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Sn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Hi.subVectors(s,n),Vi.subVectors(r,n),uo.subVectors(e,n);const c=Hi.dot(uo),l=Vi.dot(uo);if(c<=0&&l<=0)return t.copy(n);ho.subVectors(e,s);const u=Hi.dot(ho),h=Vi.dot(ho);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Hi,o);fo.subVectors(e,r);const f=Hi.dot(fo),g=Vi.dot(fo);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Vi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Oc.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Oc,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Hi,o).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ar={h:0,s:0,l:0};function _o(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=ec(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_o(o,r,e+1/3),this.g=_o(o,r,e),this.b=_o(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return lt.workingToColorSpace(Ht.copy(this),e),Math.round(Qe(Ht.r*255,0,255))*65536+Math.round(Qe(Ht.g*255,0,255))*256+Math.round(Qe(Ht.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Ut){lt.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(ar);const n=Ns(ei.h,ar.h,t),s=Ns(ei.s,ar.s,t),r=Ns(ei.l,ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new We;We.NAMES=xu;let pd=0;class as extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Qi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ys extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new V,cr=new he;let md=0;class pn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yc&&(e.usage=this.usage),e}}class Su extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Mu extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let gd=0;const ln=new st,vo=new It,Gi=new V,nn=new ai,ps=new ai,Nt=new V;class Tt extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?Mu:Su)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(nn.min,ps.min),nn.expandByPoint(Nt),Nt.addVectors(nn.max,ps.max),nn.expandByPoint(Nt)):(nn.expandByPoint(ps.min),nn.expandByPoint(ps.max))}nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nt.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(e,l),Nt.add(Gi)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new V,c[E]=new V;const l=new V,u=new V,h=new V,d=new he,f=new he,g=new he,v=new V,m=new V;function p(E,w,M){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[E].add(v),a[w].add(v),a[M].add(v),c[E].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,w=y.length;E<w;++E){const M=y[E],R=M.start,P=M.count;for(let I=R,D=R+P;I<D;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const x=new V,_=new V,A=new V,b=new V;function T(E){A.fromBufferAttribute(s,E),b.copy(A);const w=a[E];x.copy(w),x.sub(A.multiplyScalar(A.dot(w))).normalize(),_.crossVectors(b,w);const R=_.dot(c[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,R)}for(let E=0,w=y.length;E<w;++E){const M=y[E],R=M.start,P=M.count;for(let I=R,D=R+P;I<D;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new pn(d,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kc=new st,fi=new qs,lr=new os,Bc=new V,ur=new V,hr=new V,dr=new V,xo=new V,fr=new V,zc=new V,pr=new V;class rt extends It{constructor(e=new Tt,t=new Ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(xo.fromBufferAttribute(h,e),o?fr.addScaledVector(xo,u):fr.addScaledVector(xo.sub(t),u))}t.add(fr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(lr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(lr,Bc)===null||fi.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(kc.copy(r).invert(),fi.copy(e.ray).applyMatrix4(kc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,A=x;_<A;_+=3){const b=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);s=mr(this,p,e,n,l,u,h,b,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=mr(this,o,e,n,l,u,h,y,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,A=x;_<A;_+=3){const b=_,T=_+1,E=_+2;s=mr(this,p,e,n,l,u,h,b,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,_=m+2;s=mr(this,o,e,n,l,u,h,y,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function _d(i,e,t,n,s,r,o,a){let c;if(e.side===Yt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===oi,a),c===null)return null;pr.copy(a),pr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(pr);return l<t.near||l>t.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ur),i.getVertexPosition(c,hr),i.getVertexPosition(l,dr);const u=_d(i,e,t,n,ur,hr,dr,zc);if(u){const h=new V;yn.getBarycoord(zc,ur,hr,dr,h),s&&(u.uv=yn.getInterpolatedAttribute(s,a,c,l,h,new he)),r&&(u.uv1=yn.getInterpolatedAttribute(r,a,c,l,h,new he)),o&&(u.normal=yn.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new V,materialIndex:0};yn.getNormal(ur,hr,dr,d.normal),u.face=d,u.barycoord=h}return u}class Pi extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function g(v,m,p,y,x,_,A,b,T,E,w){const M=_/T,R=A/E,P=_/2,I=A/2,D=b/2,N=T+1,F=E+1;let H=0,X=0;const Y=new V;for(let G=0;G<F;G++){const B=G*R-I;for(let z=0;z<N;z++){const ne=z*M-P;Y[v]=ne*y,Y[m]=B*x,Y[p]=D,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=b>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(z/T),h.push(1-G/E),H+=1}}for(let G=0;G<E;G++)for(let B=0;B<T;B++){const z=d+B+N*G,ne=d+B+N*(G+1),ge=d+(B+1)+N*(G+1),q=d+(B+1)+N*G;c.push(z,ne,q),c.push(ne,ge,q),X+=6}a.addGroup(f,X,w),f+=X,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=ss(i[t]);for(const s in n)e[s]=n[s]}return e}function vd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Au={clone:ss,merge:qt};var xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class bu extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new V,Hc=new he,Vc=new he;class sn extends bu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Hc,Vc),t.subVectors(Vc,Hc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Xi=1;class Md extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Wi,Xi,e,t);s.layers=this.layers,this.add(s);const r=new sn(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const o=new sn(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const a=new sn(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const c=new sn(Wi,Xi,e,t);c.layers=this.layers,this.add(c);const l=new sn(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wu extends Ot{constructor(e=[],t=wi,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tu extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Wn});r.uniforms.tEquirect.value=t;const o=new rt(s,r),a=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Rt),new Md(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class ii extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yd={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Eu extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zs extends Ot{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ft,u=Ft,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gc extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qi=new st,Wc=new st,gr=[],Xc=new ai,Ad=new st,ms=new rt,gs=new os;class bd extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ad)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Xc.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(Xc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),gs.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),Wc.multiplyMatrices(n,qi),ms.matrixWorld=Wc,ms.raycast(e,gr);for(let o=0,a=gr.length;o<a;o++){const c=gr[o];c.instanceId=r,c.object=this,t.push(c)}gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,Za,An));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mo=new V,wd=new V,Td=new et;class Cn{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Mo.subVectors(n,t).cross(wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Td.getNormalMatrix(e),s=this.coplanarPoint(Mo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new os,Ed=new he(.5,.5),_r=new V;class ic{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],x=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,f-u,p-g,A-y).normalize(),s[1].setComponents(l+o,f+u,p+g,A+y).normalize(),s[2].setComponents(l+a,f+h,p+v,A+x).normalize(),s[3].setComponents(l-a,f-h,p-v,A-x).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,A-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,A-_).normalize(),t===Pn)s[5].setComponents(l+c,f+d,p+m,A+_).normalize();else if(t===Br)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);const t=Ed.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(_r.x=s.normal.x>0?e.max.x:e.min.x,_r.y=s.normal.y>0?e.max.y:e.min.y,_r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cd extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qc=new st,Na=new qs,vr=new os,xr=new V;class Rd extends It{constructor(e=new Tt,t=new Cd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;qc.copy(s).invert(),Na.copy(e.ray).applyMatrix4(qc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);xr.fromBufferAttribute(h,m),Yc(xr,m,c,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)xr.fromBufferAttribute(h,g),Yc(xr,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yc(i,e,t,n,s,r,o){const a=Na.distanceSqToPoint(i);if(a<t){const c=new V;Na.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class js extends Ot{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hs extends Ot{constructor(e,t,n=In,s,r,o,a=Ft,c=Ft,l,u=Yn,h=1){if(u!==Yn&&u!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Pd extends Hs{constructor(e,t=In,n=wi,s,r,o=Ft,a=Ft,c,l=Yn){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Cu extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sc extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function y(){const _=new V,A=new V;let b=0;const T=(t-e)/n;for(let E=0;E<=r;E++){const w=[],M=E/r,R=M*(t-e)+e;for(let P=0;P<=s;P++){const I=P/s,D=I*c+a,N=Math.sin(D),F=Math.cos(D);A.x=R*N,A.y=-M*n+m,A.z=R*F,h.push(A.x,A.y,A.z),_.set(N,T,F).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-M),w.push(g++)}v.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){const M=v[w][E],R=v[w+1][E],P=v[w+1][E+1],I=v[w][E+1];(e>0||w!==0)&&(u.push(M,R,I),b+=3),(t>0||w!==r-1)&&(u.push(R,P,I),b+=3)}l.addGroup(p,b,0),p+=b}function x(_){const A=g,b=new he,T=new V;let E=0;const w=_===!0?e:t,M=_===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const R=g;for(let P=0;P<=s;P++){const D=P/s*c+a,N=Math.cos(D),F=Math.sin(D);T.x=w*F,T.y=m*M,T.z=w*N,h.push(T.x,T.y,T.z),d.push(0,M,0),b.x=N*.5+.5,b.y=F*.5*M+.5,f.push(b.x,b.y),g++}for(let P=0;P<s;P++){const I=A+P,D=R+P;_===!0?u.push(D,D+1,I):u.push(D+1,D,I),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new V,s=[],r=[],o=[],a=new V,c=new st;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class rc extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Dd extends rc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function oc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Sr=new V,yo=new oc,Ao=new oc,bo=new oc;class Ru extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),l=Sr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),yo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,m),Ao.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,m),bo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(yo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Ao.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),bo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(yo.calc(c),Ao.calc(c),bo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Ld(i,e){const t=1-i;return t*t*e}function Nd(i,e){return 2*(1-i)*i*e}function Id(i,e){return i*i*e}function Is(i,e,t,n){return Ld(i,e)+Nd(i,t)+Id(i,n)}function Ud(i,e){const t=1-i;return t*t*t*e}function Fd(i,e){const t=1-i;return 3*t*t*i*e}function Od(i,e){return 3*(1-i)*i*i*e}function kd(i,e){return i*i*i*e}function Us(i,e,t,n,s){return Ud(i,e)+Fd(i,t)+Od(i,n)+kd(i,s)}class Pu extends Fn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,s.x,r.x,o.x,a.x),Us(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bd extends Fn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,s.x,r.x,o.x,a.x),Us(e,s.y,r.y,o.y,a.y),Us(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Du extends Fn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zd extends Fn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lu extends Fn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Is(e,s.x,r.x,o.x),Is(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hd extends Fn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Is(e,s.x,r.x,o.x),Is(e,s.y,r.y,o.y),Is(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nu extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Zc(a,c.x,l.x,u.x,h.x),Zc(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var Ia=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:Ru,CubicBezierCurve:Pu,CubicBezierCurve3:Bd,EllipseCurve:rc,LineCurve:Du,LineCurve3:zd,QuadraticBezierCurve:Lu,QuadraticBezierCurve3:Hd,SplineCurve:Nu});class Vd extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ia[s.type]().fromJSON(s))}return this}}class Ua extends Vd{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Du(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Lu(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Pu(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Nu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new rc(e,t,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vs extends Ua{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ua().fromJSON(s))}return this}}function Gd(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Iu(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Zd(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Gs(r,o,t,a,c,l,0),o}function Iu(i,e,t,n,s){let r;if(s===of(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=jc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=jc(o/n|0,i[o],i[o+1],r);return r&&rs(r,r.next)&&(Xs(r),r=r.next),r}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rs(t,t.next)||At(t.prev,t,t.next)===0)){if(Xs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Qd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Xd(i,n,s,r):Wd(i)){e.push(c.i,i.i,l.i),Xs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=qd(Ei(i),e),Gs(i,e,t,n,s,r,2)):o===2&&Yd(i,e,t,n,s,r):Gs(Ei(i),e,t,n,s,r,1);break}}}function Wd(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Es(s,a,r,c,o,l,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xd(i,e,t,n){const s=i.prev,r=i,o=i.next;if(At(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),v=Math.max(a,c,l),m=Math.max(u,h,d),p=Fa(f,g,e,t,n),y=Fa(v,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Es(a,u,c,h,l,d,x.x,x.y)&&At(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Es(a,u,c,h,l,d,_.x,_.y)&&At(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Es(a,u,c,h,l,d,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Es(a,u,c,h,l,d,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function qd(i,e){let t=i;do{const n=t.prev,s=t.next.next;!rs(n,s)&&Fu(n,t,t.next,s)&&Ws(n,s)&&Ws(s,n)&&(e.push(n.i,t.i,s.i),Xs(t),Xs(t.next),t=i=s),t=t.next}while(t!==i);return Ei(t)}function Yd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nf(o,a)){let c=Ou(o,a);o=Ei(o,o.next),c=Ei(c,c.next),Gs(o,e,t,n,s,r,0),Gs(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zd(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Iu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(tf(l))}s.sort(jd);for(let r=0;r<s.length;r++)t=Kd(s[r],t);return t}function jd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kd(i,e){const t=Jd(i,e);if(!t)return e;const n=Ou(t,i);return Ei(n,n.next),Ei(t,t.next)}function Jd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(rs(i,t))return t;do{if(rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Uu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Ws(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&$d(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function $d(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function Qd(i,e,t,n){let s=i;do s.z===0&&(s.z=Fa(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Fa(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Es(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Uu(i,e,t,n,s,r,o,a)}function nf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sf(i,e)&&(Ws(i,e)&&Ws(e,i)&&rf(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||rs(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rs(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){const s=yr(At(i,e,t)),r=yr(At(i,e,n)),o=yr(At(t,n,i)),a=yr(At(t,n,e));return!!(s!==r&&o!==a||s===0&&Mr(i,t,e)||r===0&&Mr(i,n,e)||o===0&&Mr(t,i,n)||a===0&&Mr(t,e,n))}function Mr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yr(i){return i>0?1:i<0?-1:0}function sf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ws(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function rf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ou(i,e){const t=Oa(i.i,i.x,i.y),n=Oa(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jc(i,e,t,n){const s=Oa(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oa(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class af{static triangulate(e,t,n=2){return Gd(e,t,n)}}class fn{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return fn.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Kc(e),Jc(n,e);let o=e.length;t.forEach(Kc);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Jc(n,t[c]);const a=af.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Kc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class zr extends Tt{constructor(e=new Vs([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:cf;let x,_=!1,A,b,T,E;if(p){x=p.getSpacedPoints(u),_=!0,d=!1;const re=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(u,re),b=new V,T=new V,E=new V}d||(m=0,f=0,g=0,v=0);const w=a.extractPoints(l);let M=w.shape;const R=w.holes;if(!fn.isClockWise(M)){M=M.reverse();for(let re=0,le=R.length;re<le;re++){const ue=R[re];fn.isClockWise(ue)&&(R[re]=ue.reverse())}}function I(re){const ue=10000000000000001e-36;let Me=re[0];for(let U=1;U<=re.length;U++){const Be=U%re.length,ye=re[Be],Ge=ye.x-Me.x,xe=ye.y-Me.y,L=Ge*Ge+xe*xe,S=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(Me.x),Math.abs(Me.y)),O=ue*S*S;if(L<=O){re.splice(Be,1),U--;continue}Me=ye}}I(M),R.forEach(I);const D=R.length,N=M;for(let re=0;re<D;re++){const le=R[re];M=M.concat(le)}function F(re,le,ue){return le||at("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(le,ue)}const H=M.length;function X(re,le,ue){let Me,U,Be;const ye=re.x-le.x,Ge=re.y-le.y,xe=ue.x-re.x,L=ue.y-re.y,S=ye*ye+Ge*Ge,O=ye*L-Ge*xe;if(Math.abs(O)>Number.EPSILON){const J=Math.sqrt(S),ie=Math.sqrt(xe*xe+L*L),$=le.x-Ge/J,Re=le.y+ye/J,fe=ue.x-L/ie,ce=ue.y+xe/ie,He=((fe-$)*L-(ce-Re)*xe)/(ye*L-Ge*xe);Me=$+ye*He-re.x,U=Re+Ge*He-re.y;const me=Me*Me+U*U;if(me<=2)return new he(Me,U);Be=Math.sqrt(me/2)}else{let J=!1;ye>Number.EPSILON?xe>Number.EPSILON&&(J=!0):ye<-Number.EPSILON?xe<-Number.EPSILON&&(J=!0):Math.sign(Ge)===Math.sign(L)&&(J=!0),J?(Me=-Ge,U=ye,Be=Math.sqrt(S)):(Me=ye,U=Ge,Be=Math.sqrt(S/2))}return new he(Me/Be,U/Be)}const Y=[];for(let re=0,le=N.length,ue=le-1,Me=re+1;re<le;re++,ue++,Me++)ue===le&&(ue=0),Me===le&&(Me=0),Y[re]=X(N[re],N[ue],N[Me]);const G=[];let B,z=Y.concat();for(let re=0,le=D;re<le;re++){const ue=R[re];B=[];for(let Me=0,U=ue.length,Be=U-1,ye=Me+1;Me<U;Me++,Be++,ye++)Be===U&&(Be=0),ye===U&&(ye=0),B[Me]=X(ue[Me],ue[Be],ue[ye]);G.push(B),z=z.concat(B)}let ne;if(m===0)ne=fn.triangulateShape(N,R);else{const re=[],le=[];for(let ue=0;ue<m;ue++){const Me=ue/m,U=f*Math.cos(Me*Math.PI/2),Be=g*Math.sin(Me*Math.PI/2)+v;for(let ye=0,Ge=N.length;ye<Ge;ye++){const xe=F(N[ye],Y[ye],Be);oe(xe.x,xe.y,-U),Me===0&&re.push(xe)}for(let ye=0,Ge=D;ye<Ge;ye++){const xe=R[ye];B=G[ye];const L=[];for(let S=0,O=xe.length;S<O;S++){const J=F(xe[S],B[S],Be);oe(J.x,J.y,-U),Me===0&&L.push(J)}Me===0&&le.push(L)}}ne=fn.triangulateShape(re,le)}const ge=ne.length,q=g+v;for(let re=0;re<H;re++){const le=d?F(M[re],z[re],q):M[re];_?(T.copy(A.normals[0]).multiplyScalar(le.x),b.copy(A.binormals[0]).multiplyScalar(le.y),E.copy(x[0]).add(T).add(b),oe(E.x,E.y,E.z)):oe(le.x,le.y,0)}for(let re=1;re<=u;re++)for(let le=0;le<H;le++){const ue=d?F(M[le],z[le],q):M[le];_?(T.copy(A.normals[re]).multiplyScalar(ue.x),b.copy(A.binormals[re]).multiplyScalar(ue.y),E.copy(x[re]).add(T).add(b),oe(E.x,E.y,E.z)):oe(ue.x,ue.y,h/u*re)}for(let re=m-1;re>=0;re--){const le=re/m,ue=f*Math.cos(le*Math.PI/2),Me=g*Math.sin(le*Math.PI/2)+v;for(let U=0,Be=N.length;U<Be;U++){const ye=F(N[U],Y[U],Me);oe(ye.x,ye.y,h+ue)}for(let U=0,Be=R.length;U<Be;U++){const ye=R[U];B=G[U];for(let Ge=0,xe=ye.length;Ge<xe;Ge++){const L=F(ye[Ge],B[Ge],Me);_?oe(L.x,L.y+x[u-1].y,x[u-1].x+ue):oe(L.x,L.y,h+ue)}}}k(),j();function k(){const re=s.length/3;if(d){let le=0,ue=H*le;for(let Me=0;Me<ge;Me++){const U=ne[Me];se(U[2]+ue,U[1]+ue,U[0]+ue)}le=u+m*2,ue=H*le;for(let Me=0;Me<ge;Me++){const U=ne[Me];se(U[0]+ue,U[1]+ue,U[2]+ue)}}else{for(let le=0;le<ge;le++){const ue=ne[le];se(ue[2],ue[1],ue[0])}for(let le=0;le<ge;le++){const ue=ne[le];se(ue[0]+H*u,ue[1]+H*u,ue[2]+H*u)}}n.addGroup(re,s.length/3-re,0)}function j(){const re=s.length/3;let le=0;ae(N,le),le+=N.length;for(let ue=0,Me=R.length;ue<Me;ue++){const U=R[ue];ae(U,le),le+=U.length}n.addGroup(re,s.length/3-re,1)}function ae(re,le){let ue=re.length;for(;--ue>=0;){const Me=ue;let U=ue-1;U<0&&(U=re.length-1);for(let Be=0,ye=u+m*2;Be<ye;Be++){const Ge=H*Be,xe=H*(Be+1),L=le+Me+Ge,S=le+U+Ge,O=le+U+xe,J=le+Me+xe;Se(L,S,O,J)}}}function oe(re,le,ue){c.push(re),c.push(le),c.push(ue)}function se(re,le,ue){Ve(re),Ve(le),Ve(ue);const Me=s.length/3,U=y.generateTopUV(n,s,Me-3,Me-2,Me-1);ke(U[0]),ke(U[1]),ke(U[2])}function Se(re,le,ue,Me){Ve(re),Ve(le),Ve(Me),Ve(le),Ve(ue),Ve(Me);const U=s.length/3,Be=y.generateSideWallUV(n,s,U-6,U-3,U-2,U-1);ke(Be[0]),ke(Be[1]),ke(Be[3]),ke(Be[1]),ke(Be[2]),ke(Be[3])}function Ve(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function ke(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ia[s.type]().fromJSON(s)),new zr(n,e.options)}}const cf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-h),new he(d,1-g),new he(v,1-p)]:[new he(a,1-c),new he(u,1-h),new he(f,1-g),new he(m,1-p)]}};function lf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hr extends Tt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new V,d=new he,f=new V,g=new V,v=new V;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){const x=n+y*u*s,_=Math.sin(x),A=Math.cos(x);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*_,h.y=e[b].y,h.z=e[b].x*A,o.push(h.x,h.y,h.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);const T=c[3*b+0]*_,E=c[3*b+1],w=c[3*b+0]*A;l.push(T,E,w)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const _=x+y*e.length,A=_,b=_+e.length,T=_+e.length+1,E=_+1;r.push(A,b,E),r.push(T,E,b)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.points,e.segments,e.phiStart,e.phiLength)}}class on extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*d-o;for(let x=0;x<l;x++){const _=x*h-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,_=y+l*(p+1),A=y+1+l*(p+1),b=y+1+l*p;f.push(x,_,b),f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.widthSegments,e.heightSegments)}}class ac extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=e;const d=(t-e)/s,f=new V,g=new he;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,x=y,_=y+n+1,A=y+n+2,b=y+1;a.push(x,_,b),a.push(_,A,b)}}this.setIndex(a),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class cc extends Tt{constructor(e=new Vs([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(o,2));function l(u){const h=s.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;fn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];fn.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=fn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){const y=v[m],x=y[0]+h,_=y[1]+h,A=y[2]+h;n.push(x,_,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return uf(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new cc(n,e.curveSegments)}}function uf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class lc extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new V,d=new V,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const b=A/t;h.x=-e*Math.cos(s+b*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+b*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(b+_,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=u[p][y+1],_=u[p][y],A=u[p+1][y],b=u[p+1][y+1];(p!==0||o>0)&&f.push(x,_,b),(p!==n-1||c<Math.PI)&&f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hf extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dn extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ai extends Dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class df extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ff extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const wo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class pf{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const mf=new pf;class uc{constructor(e){this.manager=e!==void 0?e:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}uc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yi=new WeakMap;class gf extends uc{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=wo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Yi.get(o);h===void 0&&(h=[],Yi.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=ks("img");function c(){u(),t&&t(this);const h=Yi.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Yi.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),wo.remove(`image:${e}`);const d=Yi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}Yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class _f extends uc{constructor(e){super(e)}load(e,t,n,s){const r=new Ot,o=new gf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class hc extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class vf extends hc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const To=new st,$c=new V,Qc=new V;class xf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;$c.setFromMatrixPosition(e.matrixWorld),t.position.copy($c),Qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qc),t.updateMatrixWorld(),To.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dc extends bu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Sf extends xf{constructor(){super(new dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mf extends hc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Sf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class yf extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const el=new st;class ku{constructor(e,t,n=0,s=1/0){this.ray=new qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new nc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return el.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(el),this}intersectObject(e,t=!0,n=[]){return ka(e,this,n,t),n.sort(tl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ka(e[s],this,n,t);return n.sort(tl),n}}function tl(i,e){return i.distance-e.distance}function ka(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ka(r[o],e,t,!0)}}class Vr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Af extends Ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ke("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function nl(i,e,t,n){const s=bf(n);switch(t){case pu:return i*e;case Za:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case Ka:return i*e*2/s.components*s.byteLength;case mu:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:case sa:return Math.max(i,16)*Math.max(e,8)/4;case ta:case ia:return Math.max(i,8)*Math.max(e,8)/2;case ra:case oa:case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ta:case Ea:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ra:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case La:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bf(i){switch(i){case rn:case uu:return{byteLength:1,components:1};case Fs:case hu:case Un:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case In:case Xa:case An:return{byteLength:4,components:1};case du:case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);function Bu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wf(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bf=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jf=`#define PI 3.141592653589793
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,bp=`uniform sampler2D dfgLUT;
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
}`,wp=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u1=`float getShadowMask() {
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
}`,h1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`#include <common>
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
}`,L1=`#if DEPTH_PACKING == 3200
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
}`,N1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`uniform float scale;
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
}`,k1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,z1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,V1=`#define LAMBERT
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
}`,G1=`#define MATCAP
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
}`,W1=`#define MATCAP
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
}`,X1=`#define NORMAL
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
}`,q1=`#define NORMAL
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
}`,Y1=`#define PHONG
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
}`,Z1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,K1=`#define STANDARD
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
}`,J1=`#define TOON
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
}`,$1=`#define TOON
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
}`,Q1=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Tf,alphahash_pars_fragment:Ef,alphamap_fragment:Cf,alphamap_pars_fragment:Rf,alphatest_fragment:Pf,alphatest_pars_fragment:Df,aomap_fragment:Lf,aomap_pars_fragment:Nf,batching_pars_vertex:If,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:kf,iridescence_fragment:Bf,bumpmap_pars_fragment:zf,clipping_planes_fragment:Hf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Wf,color_fragment:Xf,color_pars_fragment:qf,color_pars_vertex:Yf,color_vertex:Zf,common:jf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:$f,displacementmap_vertex:Qf,emissivemap_fragment:ep,emissivemap_pars_fragment:tp,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:op,envmap_pars_vertex:ap,envmap_physical_pars_fragment:vp,envmap_vertex:cp,fog_vertex:lp,fog_pars_vertex:up,fog_fragment:hp,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:_p,lights_toon_fragment:xp,lights_toon_pars_fragment:Sp,lights_phong_fragment:Mp,lights_phong_pars_fragment:yp,lights_physical_fragment:Ap,lights_physical_pars_fragment:bp,lights_fragment_begin:wp,lights_fragment_maps:Tp,lights_fragment_end:Ep,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Dp,map_fragment:Lp,map_pars_fragment:Np,map_particle_fragment:Ip,map_particle_pars_fragment:Up,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:kp,morphcolor_vertex:Bp,morphnormal_vertex:zp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Vp,normal_fragment_begin:Gp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:$p,opaque_fragment:Qp,packing:e1,premultiplied_alpha_fragment:t1,project_vertex:n1,dithering_fragment:i1,dithering_pars_fragment:s1,roughnessmap_fragment:r1,roughnessmap_pars_fragment:o1,shadowmap_pars_fragment:a1,shadowmap_pars_vertex:c1,shadowmap_vertex:l1,shadowmask_pars_fragment:u1,skinbase_vertex:h1,skinning_pars_vertex:d1,skinning_vertex:f1,skinnormal_vertex:p1,specularmap_fragment:m1,specularmap_pars_fragment:g1,tonemapping_fragment:_1,tonemapping_pars_fragment:v1,transmission_fragment:x1,transmission_pars_fragment:S1,uv_pars_fragment:M1,uv_pars_vertex:y1,uv_vertex:A1,worldpos_vertex:b1,background_vert:w1,background_frag:T1,backgroundCube_vert:E1,backgroundCube_frag:C1,cube_vert:R1,cube_frag:P1,depth_vert:D1,depth_frag:L1,distance_vert:N1,distance_frag:I1,equirect_vert:U1,equirect_frag:F1,linedashed_vert:O1,linedashed_frag:k1,meshbasic_vert:B1,meshbasic_frag:z1,meshlambert_vert:H1,meshlambert_frag:V1,meshmatcap_vert:G1,meshmatcap_frag:W1,meshnormal_vert:X1,meshnormal_frag:q1,meshphong_vert:Y1,meshphong_frag:Z1,meshphysical_vert:j1,meshphysical_frag:K1,meshtoon_vert:J1,meshtoon_frag:$1,points_vert:Q1,points_frag:em,shadow_vert:tm,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},De={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Rn={basic:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:qt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:qt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:qt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:qt([De.points,De.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:qt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:qt([De.common,De.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:qt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:qt([De.sprite,De.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:qt([De.common,De.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:qt([De.lights,De.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Rn.physical={uniforms:qt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Ar={r:0,b:0,g:0},mi=new mn,rm=new st;function om(i,e,t,n,s,r,o){const a=new We(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const A=g(x);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===Xr)?(u===void 0&&(u=new rt(new Pi(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:ss(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),mi.copy(_.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(mi)),u.material.toneMapped=lt.getTransfer(A.colorSpace)!==pt,(h!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new rt(new on(2,2),new kt({name:"BackgroundMaterial",uniforms:ss(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=lt.getTransfer(A.colorSpace)!==pt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(Ar,yu(i)),n.buffers.color.setClear(Ar.r,Ar.g,Ar.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m,dispose:y}}function am(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,R,P,I,D){let N=!1;const F=h(I,P,R);r!==F&&(r=F,l(r.object)),N=f(M,I,P,D),N&&g(M,I,P,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(M,R,P,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,R,P){const I=P.wireframe===!0;let D=n[M.id];D===void 0&&(D={},n[M.id]=D);let N=D[R.id];N===void 0&&(N={},D[R.id]=N);let F=N[I];return F===void 0&&(F=d(c()),N[I]=F),F}function d(M){const R=[],P=[],I=[];for(let D=0;D<t;D++)R[D]=0,P[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:I,object:M,attributes:{},index:null}}function f(M,R,P,I){const D=r.attributes,N=R.attributes;let F=0;const H=P.getAttributes();for(const X in H)if(H[X].location>=0){const G=D[X];let B=N[X];if(B===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),G===void 0||G.attribute!==B||B&&G.data!==B.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function g(M,R,P,I){const D={},N=R.attributes;let F=0;const H=P.getAttributes();for(const X in H)if(H[X].location>=0){let G=N[X];G===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(G=M.instanceColor));const B={};B.attribute=G,G&&G.data&&(B.data=G.data),D[X]=B,F++}r.attributes=D,r.attributesNum=F,r.index=I}function v(){const M=r.newAttributes;for(let R=0,P=M.length;R<P;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){const P=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;P[M]=1,I[M]===0&&(i.enableVertexAttribArray(M),I[M]=1),D[M]!==R&&(i.vertexAttribDivisor(M,R),D[M]=R)}function y(){const M=r.newAttributes,R=r.enabledAttributes;for(let P=0,I=R.length;P<I;P++)R[P]!==M[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function x(M,R,P,I,D,N,F){F===!0?i.vertexAttribIPointer(M,R,P,D,N):i.vertexAttribPointer(M,R,P,I,D,N)}function _(M,R,P,I){v();const D=I.attributes,N=P.getAttributes(),F=R.defaultAttributeValues;for(const H in N){const X=N[H];if(X.location>=0){let Y=D[H];if(Y===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){const G=Y.normalized,B=Y.itemSize,z=e.get(Y);if(z===void 0)continue;const ne=z.buffer,ge=z.type,q=z.bytesPerElement,k=ge===i.INT||ge===i.UNSIGNED_INT||Y.gpuType===Xa;if(Y.isInterleavedBufferAttribute){const j=Y.data,ae=j.stride,oe=Y.offset;if(j.isInstancedInterleavedBuffer){for(let se=0;se<X.locationSize;se++)p(X.location+se,j.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<X.locationSize;se++)m(X.location+se);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let se=0;se<X.locationSize;se++)x(X.location+se,B/X.locationSize,ge,G,ae*q,(oe+B/X.locationSize*se)*q,k)}else{if(Y.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)p(X.location+j,Y.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let j=0;j<X.locationSize;j++)m(X.location+j);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let j=0;j<X.locationSize;j++)x(X.location+j,B/X.locationSize,ge,G,B*q,B/X.locationSize*j*q,k)}}else if(F!==void 0){const G=F[H];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(X.location,G);break;case 3:i.vertexAttrib3fv(X.location,G);break;case 4:i.vertexAttrib4fv(X.location,G);break;default:i.vertexAttrib1fv(X.location,G)}}}}y()}function A(){E();for(const M in n){const R=n[M];for(const P in R){const I=R[P];for(const D in I)u(I[D].object),delete I[D];delete R[P]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const P in R){const I=R[P];for(const D in I)u(I[D].object),delete I[D];delete R[P]}delete n[M.id]}function T(M){for(const R in n){const P=n[R];if(P[M.id]===void 0)continue;const I=P[M.id];for(const D in I)u(I[D].object),delete I[D];delete P[M.id]}}function E(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function cm(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==rn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==An&&!E)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,maxSamples:A,samples:b}}function um(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Cn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:n,x=y*4;let _=p.clippingState||null;c.value=_,_=u(g,d,x,f);for(let A=0;A!==x;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function hm(i){let e=new WeakMap;function t(o,a){return a===$o?o.mapping=wi:a===Qo&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$o||a===Qo)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Tu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const si=4,il=[.125,.215,.35,.446,.526,.582],Si=20,dm=256,_s=new dc,sl=new We;let Eo=null,Co=0,Ro=0,Po=!1;const fm=new V;class Ba{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=fm}=r;Eo=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Eo,Co,Ro),this._renderer.xr.enabled=Po,e.scissorTest=!1,Zi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wi||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eo=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Un,format:bn,colorSpace:Ti,depthBuffer:!1},s=rl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rl(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=pm(r)),this._blurMaterial=gm(r,e,t),this._ggxMaterial=mm(r,e,t)}return s}_compileMaterial(e){const t=new rt(new Tt,e);this._renderer.compile(t,_s)}_sceneToCubeUV(e,t,n,s,r){const c=new sn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(sl),h.toneMapping=Nn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new rt(new Pi,new Ys({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let p=!1;const y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(sl),p=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));const A=this._cubeSize;Zi(s,_*A,x>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(v,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===wi||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=al()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ol());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Zi(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,_s)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=0+l*1.25,f=h*d,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-si?n-g+si:0),p=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Zi(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(a,_s),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Zi(e,m,p,3*v,2*v),s.setRenderTarget(e),s.render(a,_s)}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&at("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=l;const d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Si-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Si;m>Si&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Si}`);const p=[];let y=0;for(let T=0;T<Si;++T){const E=T/v,w=Math.exp(-E*E/2);p.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const _=this._sizeLods[s],A=3*_*(s>x-si?s-x+si:0),b=4*(this._cubeSize-_);Zi(t,A,b,3*_,2*_),c.setRenderTarget(t),c.render(h,_s)}}function pm(i){const e=[],t=[],n=[];let s=i;const r=i-si+1+il.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-si?c=il[o-i+si-1]:o===0&&(c=0),t.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,E=b>2?0:-1,w=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(w,v*g*b),x.set(d,m*g*b);const M=[b,b,b,b,b,b];_.set(M,p*g*b)}const A=new Tt;A.setAttribute("position",new pn(y,v)),A.setAttribute("uv",new pn(x,m)),A.setAttribute("faceIndex",new pn(_,p)),n.push(new rt(A,null)),s>si&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function rl(i,e,t){const n=new wn(i,e,t);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zi(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mm(i,e,t){return new kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:qr(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function gm(i,e,t){const n=new Float32Array(Si),s=new V(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qr(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ol(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qr(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function al(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function qr(){return`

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
	`}function _m(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===$o||c===Qo,u=c===wi||c===ns;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ba(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Ba(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function vm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function xm(i,e,t,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const A=y[x+0],b=y[x+1],T=y[x+2];d.push(A,b,b,T,T,A)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const A=x+0,b=x+1,T=x+2;d.push(A,b,b,T,T,A)}}else return;const m=new(_u(d)?Mu:Su)(d,1);m.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Sm(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Mm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ym(i,e,t){const n=new WeakMap,s=new Mt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const b=new Float32Array(_*A*4*h),T=new vu(b,_,A,h);T.type=An,T.needsUpdate=!0;const E=x*4;for(let M=0;M<h;M++){const R=m[M],P=p[M],I=y[M],D=_*A*4*M;for(let N=0;N<R.count;N++){const F=N*E;f===!0&&(s.fromBufferAttribute(R,N),b[D+F+0]=s.x,b[D+F+1]=s.y,b[D+F+2]=s.z,b[D+F+3]=0),g===!0&&(s.fromBufferAttribute(P,N),b[D+F+4]=s.x,b[D+F+5]=s.y,b[D+F+6]=s.z,b[D+F+7]=0),v===!0&&(s.fromBufferAttribute(I,N),b[D+F+8]=s.x,b[D+F+9]=s.y,b[D+F+10]=s.z,b[D+F+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new he(_,A)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Am(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const bm={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[ou]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[Wa]:"NEUTRAL_TONE_MAPPING",[au]:"CUSTOM_TONE_MAPPING"};function wm(i,e,t,n,s){const r=new wn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new wn(e,t,{type:Un,depthBuffer:!1,stencilBuffer:!1}),a=new Tt;a.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new nt([0,2,0,0,2,0],2));const c=new hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new rt(a,c),u=new dc(-1,1,1,-1,0,1);let h=null,d=null,f=!1,g,v=null,m=[],p=!1;this.setSize=function(y,x){r.setSize(y,x),o.setSize(y,x);for(let _=0;_<m.length;_++){const A=m[_];A.setSize&&A.setSize(y,x)}},this.setEffects=function(y){m=y,p=m.length>0&&m[0].isRenderPass===!0;const x=r.width,_=r.height;for(let A=0;A<m.length;A++){const b=m[A];b.setSize&&b.setSize(x,_)}},this.begin=function(y,x){if(f||y.toneMapping===Nn&&m.length===0)return!1;if(v=x,x!==null){const _=x.width,A=x.height;(r.width!==_||r.height!==A)&&this.setSize(_,A)}return p===!1&&y.setRenderTarget(r),g=y.toneMapping,y.toneMapping=Nn,!0},this.hasRenderPass=function(){return p},this.end=function(y,x){y.toneMapping=g,f=!0;let _=r,A=o;for(let b=0;b<m.length;b++){const T=m[b];if(T.enabled!==!1&&(T.render(y,A,_,x),T.needsSwap!==!1)){const E=_;_=A,A=E}}if(h!==y.outputColorSpace||d!==y.toneMapping){h=y.outputColorSpace,d=y.toneMapping,c.defines={},lt.getTransfer(h)===pt&&(c.defines.SRGB_TRANSFER="");const b=bm[d];b&&(c.defines[b]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(v),y.render(l,u),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),c.dispose()}}const zu=new Ot,za=new Hs(1,1),Hu=new vu,Vu=new od,Gu=new wu,cl=[],ll=[],ul=new Float32Array(16),hl=new Float32Array(9),dl=new Float32Array(4);function cs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=cl[s];if(r===void 0&&(r=new Float32Array(s),cl[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yr(i,e){let t=ll[e];t===void 0&&(t=new Int32Array(e),ll[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Pm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;dl.set(n),i.uniformMatrix2fv(this.addr,!1,dl),Lt(t,n)}}function Dm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;hl.set(n),i.uniformMatrix3fv(this.addr,!1,hl),Lt(t,n)}}function Lm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;ul.set(n),i.uniformMatrix4fv(this.addr,!1,ul),Lt(t,n)}}function Nm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Hm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(za.compareFunction=t.isReversedDepthBuffer()?Qa:$a,r=za):r=zu,t.setTexture2D(e||r,s)}function Vm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vu,s)}function Gm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gu,s)}function Wm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hu,s)}function Xm(i){switch(i){case 5126:return Tm;case 35664:return Em;case 35665:return Cm;case 35666:return Rm;case 35674:return Pm;case 35675:return Dm;case 35676:return Lm;case 5124:case 35670:return Nm;case 35667:case 35671:return Im;case 35668:case 35672:return Um;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return km;case 36295:return Bm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(i,e){i.uniform1fv(this.addr,e)}function Ym(i,e){const t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function Zm(i,e){const t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function jm(i,e){const t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function Km(i,e){const t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jm(i,e){const t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $m(i,e){const t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qm(i,e){i.uniform1iv(this.addr,e)}function e0(i,e){i.uniform2iv(this.addr,e)}function t0(i,e){i.uniform3iv(this.addr,e)}function n0(i,e){i.uniform4iv(this.addr,e)}function i0(i,e){i.uniform1uiv(this.addr,e)}function s0(i,e){i.uniform2uiv(this.addr,e)}function r0(i,e){i.uniform3uiv(this.addr,e)}function o0(i,e){i.uniform4uiv(this.addr,e)}function a0(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=za:o=zu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function c0(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vu,r[o])}function l0(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gu,r[o])}function u0(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hu,r[o])}function h0(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return Zm;case 35666:return jm;case 35674:return Km;case 35675:return Jm;case 35676:return $m;case 5124:case 35670:return Qm;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return u0}}class d0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xm(t.type)}}class f0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h0(t.type)}}class p0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function fl(i,e){i.seq.push(e),i.map[e.id]=e}function m0(i,e,t){const n=i.name,s=n.length;for(Do.lastIndex=0;;){const r=Do.exec(n),o=Do.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fl(t,l===void 0?new d0(a,i,e):new f0(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new p0(a),fl(t,h)),t=h}}}class Ir{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);m0(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function pl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const g0=37297;let _0=0;function v0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ml=new et;function x0(i){lt._getMatrix(ml,lt.workingColorSpace,i);const e=`mat3( ${ml.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v0(i.getShaderSource(e),a)}else return r}function S0(i,e){const t=x0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const M0={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[ou]:"ACESFilmic",[cu]:"AgX",[Wa]:"Neutral",[au]:"Custom"};function y0(i,e){const t=M0[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const br=new V;function A0(){lt.getLuminanceCoefficients(br);const i=br.x.toFixed(4),e=br.y.toFixed(4),t=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function w0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Cs(i){return i!==""}function _l(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(i){return i.replace(E0,R0)}const C0=new Map;function R0(i,e){let t=tt[e];if(t===void 0){const n=C0.get(e);if(n!==void 0)t=tt[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ha(t)}const P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xl(i){return i.replace(P0,D0)}function D0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const L0={[Ds]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function N0(i){return L0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const I0={[wi]:"ENVMAP_TYPE_CUBE",[ns]:"ENVMAP_TYPE_CUBE",[Xr]:"ENVMAP_TYPE_CUBE_UV"};function U0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":I0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const F0={[ns]:"ENVMAP_MODE_REFRACTION"};function O0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const k0={[nu]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Eh]:"ENVMAP_BLENDING_ADD"};function B0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":k0[i.combine]||"ENVMAP_BLENDING_NONE"}function z0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=N0(t),l=U0(t),u=O0(t),h=B0(t),d=z0(t),f=b0(t),g=w0(r),v=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cs).join(`
`),p.length>0&&(p+=`
`)):(m=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),p=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Nn?y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,S0("linearToOutputTexel",t.outputColorSpace),A0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),o=Ha(o),o=_l(o,t),o=vl(o,t),a=Ha(a),a=_l(a,t),a=vl(a,t),o=xl(o),a=xl(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,_=y+p+a,A=pl(s,s.VERTEX_SHADER,x),b=pl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(b)||"",N=P.trim(),F=I.trim(),H=D.trim();let X=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,b);else{const G=gl(s,A,"vertex"),B=gl(s,b,"fragment");at("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+G+`
`+B)}else N!==""?Ke("WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(Y=!1);Y&&(R.diagnostics={runnable:X,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(A),s.deleteShader(b),E=new Ir(s,v),w=T0(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,g0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}let V0=0;class G0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new W0(e),t.set(e,n)),n}}class W0{constructor(e){this.id=V0++,this.code=e,this.usedTimes=0}}function X0(i,e,t,n,s,r,o){const a=new nc,c=new G0,l=new Set,u=[],h=new Map,d=s.logarithmicDepthBuffer;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,R,P,I){const D=P.fog,N=I.geometry,F=w.isMeshStandardMaterial?P.environment:null,H=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),X=H&&H.mapping===Xr?H.image.height:null,Y=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&Ke("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const G=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,B=G!==void 0?G.length:0;let z=0;N.morphAttributes.position!==void 0&&(z=1),N.morphAttributes.normal!==void 0&&(z=2),N.morphAttributes.color!==void 0&&(z=3);let ne,ge,q,k;if(Y){const ct=Rn[Y];ne=ct.vertexShader,ge=ct.fragmentShader}else ne=w.vertexShader,ge=w.fragmentShader,c.update(w),q=c.getVertexShaderID(w),k=c.getFragmentShaderID(w);const j=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),oe=I.isInstancedMesh===!0,se=I.isBatchedMesh===!0,Se=!!w.map,Ve=!!w.matcap,ke=!!H,re=!!w.aoMap,le=!!w.lightMap,ue=!!w.bumpMap,Me=!!w.normalMap,U=!!w.displacementMap,Be=!!w.emissiveMap,ye=!!w.metalnessMap,Ge=!!w.roughnessMap,xe=w.anisotropy>0,L=w.clearcoat>0,S=w.dispersion>0,O=w.iridescence>0,J=w.sheen>0,ie=w.transmission>0,$=xe&&!!w.anisotropyMap,Re=L&&!!w.clearcoatMap,fe=L&&!!w.clearcoatNormalMap,ce=L&&!!w.clearcoatRoughnessMap,He=O&&!!w.iridescenceMap,me=O&&!!w.iridescenceThicknessMap,we=J&&!!w.sheenColorMap,Ie=J&&!!w.sheenRoughnessMap,_e=!!w.specularMap,Te=!!w.specularColorMap,$e=!!w.specularIntensityMap,W=ie&&!!w.transmissionMap,Pe=ie&&!!w.thicknessMap,ve=!!w.gradientMap,be=!!w.alphaMap,pe=w.alphaTest>0,de=!!w.alphaHash,Ee=!!w.extensions;let Ze=Nn;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ze=i.toneMapping);const mt={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:ne,fragmentShader:ge,defines:w.defines,customVertexShaderID:q,customFragmentShaderID:k,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:se,batchingColor:se&&I._colorsTexture!==null,instancing:oe,instancingColor:oe&&I.instanceColor!==null,instancingMorph:oe&&I.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ti,alphaToCoverage:!!w.alphaToCoverage,map:Se,matcap:Ve,envMap:ke,envMapMode:ke&&H.mapping,envMapCubeUVHeight:X,aoMap:re,lightMap:le,bumpMap:ue,normalMap:Me,displacementMap:U,emissiveMap:Be,normalMapObjectSpace:Me&&w.normalMapType===Ph,normalMapTangentSpace:Me&&w.normalMapType===gu,metalnessMap:ye,roughnessMap:Ge,anisotropy:xe,anisotropyMap:$,clearcoat:L,clearcoatMap:Re,clearcoatNormalMap:fe,clearcoatRoughnessMap:ce,dispersion:S,iridescence:O,iridescenceMap:He,iridescenceThicknessMap:me,sheen:J,sheenColorMap:we,sheenRoughnessMap:Ie,specularMap:_e,specularColorMap:Te,specularIntensityMap:$e,transmission:ie,transmissionMap:W,thicknessMap:Pe,gradientMap:ve,opaque:w.transparent===!1&&w.blending===Qi&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:pe,alphaHash:de,combine:w.combine,mapUv:Se&&v(w.map.channel),aoMapUv:re&&v(w.aoMap.channel),lightMapUv:le&&v(w.lightMap.channel),bumpMapUv:ue&&v(w.bumpMap.channel),normalMapUv:Me&&v(w.normalMap.channel),displacementMapUv:U&&v(w.displacementMap.channel),emissiveMapUv:Be&&v(w.emissiveMap.channel),metalnessMapUv:ye&&v(w.metalnessMap.channel),roughnessMapUv:Ge&&v(w.roughnessMap.channel),anisotropyMapUv:$&&v(w.anisotropyMap.channel),clearcoatMapUv:Re&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(w.sheenRoughnessMap.channel),specularMapUv:_e&&v(w.specularMap.channel),specularColorMapUv:Te&&v(w.specularColorMap.channel),specularIntensityMapUv:$e&&v(w.specularIntensityMap.channel),transmissionMapUv:W&&v(w.transmissionMap.channel),thicknessMapUv:Pe&&v(w.thicknessMap.channel),alphaMapUv:be&&v(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Me||xe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Se||be),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Se&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:Be&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hn,flipSided:w.side===Yt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ee&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&w.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=g[w.type];let R;if(M){const P=Rn[M];R=Au.clone(P.uniforms)}else R=w.uniforms;return R}function A(w,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new H0(i,M,w,r),u.push(R),h.set(M,R)),R}function b(w){if(--w.usedTimes===0){const M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),h.delete(w.cacheKey),w.destroy()}}function T(w){c.remove(w)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:E}}function q0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Y0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ml(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Y0),n.length>1&&n.sort(d||Ml),s.length>1&&s.sort(d||Ml)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Z0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new yl,i.set(n,[o])):s>=r.length?(o=new yl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function j0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new We};break;case"SpotLight":t={position:new V,direction:new V,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function K0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let J0=0;function $0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Q0(i){const e=new j0,t=K0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const s=new V,r=new st,o=new st;function a(l){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,x=0,_=0,A=0,b=0,T=0;l.sort($0);for(let w=0,M=l.length;w<M;w++){const R=l[w],P=R.color,I=R.intensity,D=R.distance;let N=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===is?N=R.shadow.map.texture:N=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=P.r*I,h+=P.g*I,d+=P.b*I;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],I);T++}else if(R.isDirectionalLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=F,f++}else if(R.isSpotLight){const F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(P).multiplyScalar(I),F.distance=D,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[v]=F;const H=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,H.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[v]=H.matrix,R.castShadow){const X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=N,_++}v++}else if(R.isRectAreaLight){const F=e.get(R);F.color.copy(P).multiplyScalar(I),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){const H=R.shadow,X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=F,g++}else if(R.isHemisphereLight){const F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(I),F.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==x||E.numSpotShadows!==_||E.numSpotMaps!==A||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,E.directionalLength=f,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=x,E.numSpotShadows=_,E.numSpotMaps=A,E.numLightProbes=T,n.version=J0++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Al(i){const e=new Q0(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function e2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Al(i),e.set(s,[a])):r>=o.length?(a=new Al(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`,i2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],s2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],bl=new st,vs=new V,Lo=new V;function r2(i,e,t){let n=new ic;const s=new he,r=new he,o=new Mt,a=new df,c=new ff,l={},u=t.maxTextureSize,h={[oi]:Yt,[Yt]:oi,[hn]:hn},d=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:t2,fragmentShader:n2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Tt;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(b,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;b.type===ah&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),b.type=Ds);const w=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Wn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=p!==this.type;I&&T.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=b.length;D<N;D++){const F=b[D],H=F.shadow;if(H===void 0){Ke("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const X=H.getFrameExtents();if(s.multiply(X),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,H.mapSize.y=r.y)),H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ts){if(F.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new wn(s.x,s.y,{format:is,type:Un,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new Hs(s.x,s.y,An),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=Yn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft}else{F.isPointLight?(H.map=new Tu(s.x),H.map.depthTexture=new Pd(s.x,In)):(H.map=new wn(s.x,s.y),H.map.depthTexture=new Hs(s.x,s.y,In)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=Yn;const G=i.state.buffers.depth.getReversed();this.type===Ds?(H.map.depthTexture.compareFunction=G?Qa:$a,H.map.depthTexture.minFilter=Rt,H.map.depthTexture.magFilter=Rt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft)}H.camera.updateProjectionMatrix()}const Y=H.map.isWebGLCubeRenderTarget?6:1;for(let G=0;G<Y;G++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,G),i.clear();else{G===0&&(i.setRenderTarget(H.map),i.clear());const B=H.getViewport(G);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),P.viewport(o)}if(F.isPointLight){const B=H.camera,z=H.matrix,ne=F.distance||B.far;ne!==B.far&&(B.far=ne,B.updateProjectionMatrix()),vs.setFromMatrixPosition(F.matrixWorld),B.position.copy(vs),Lo.copy(B.position),Lo.add(i2[G]),B.up.copy(s2[G]),B.lookAt(Lo),B.updateMatrixWorld(),z.makeTranslation(-vs.x,-vs.y,-vs.z),bl.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bl,B.coordinateSystem,B.reversedDepth)}else H.updateMatrices(F);n=H.getFrustum(),_(T,E,H.camera,F,this.type)}H.isPointLightShadow!==!0&&this.type===Ts&&y(H,E),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,R)};function y(b,T){const E=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new wn(s.x,s.y,{format:is,type:Un})),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,E,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,E,f,v,null)}function x(b,T,E,w){let M=null;const R=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)M=R;else if(M=E.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=M.uuid,I=T.uuid;let D=l[P];D===void 0&&(D={},l[P]=D);let N=D[I];N===void 0&&(N=M.clone(),D[I]=N,T.addEventListener("dispose",A)),M=N}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Ts?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=i.properties.get(M);P.light=E}return M}function _(b,T,E,w,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Ts)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const I=e.update(b),D=b.material;if(Array.isArray(D)){const N=I.groups;for(let F=0,H=N.length;F<H;F++){const X=N[F],Y=D[X.materialIndex];if(Y&&Y.visible){const G=x(b,Y,w,M);b.onBeforeShadow(i,b,T,E,I,G,X),i.renderBufferDirect(E,null,I,G,b,X),b.onAfterShadow(i,b,T,E,I,G,X)}}}else if(D.visible){const N=x(b,D,w,M);b.onBeforeShadow(i,b,T,E,I,N,null),i.renderBufferDirect(E,null,I,N,b,null),b.onAfterShadow(i,b,T,E,I,N,null)}}const P=b.children;for(let I=0,D=P.length;I<D;I++)_(P[I],T,E,w,M)}function A(b){b.target.removeEventListener("dispose",A);for(const E in l){const w=l[E],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const o2={[Xo]:qo,[Yo]:Ko,[Zo]:Jo,[ts]:jo,[qo]:Xo,[Ko]:Yo,[Jo]:Zo,[jo]:ts};function a2(i,e){function t(){let W=!1;const Pe=new Mt;let ve=null;const be=new Mt(0,0,0,0);return{setMask:function(pe){ve!==pe&&!W&&(i.colorMask(pe,pe,pe,pe),ve=pe)},setLocked:function(pe){W=pe},setClear:function(pe,de,Ee,Ze,mt){mt===!0&&(pe*=Ze,de*=Ze,Ee*=Ze),Pe.set(pe,de,Ee,Ze),be.equals(Pe)===!1&&(i.clearColor(pe,de,Ee,Ze),be.copy(Pe))},reset:function(){W=!1,ve=null,be.set(-1,0,0,0)}}}function n(){let W=!1,Pe=!1,ve=null,be=null,pe=null;return{setReversed:function(de){if(Pe!==de){const Ee=e.get("EXT_clip_control");de?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),Pe=de;const Ze=pe;pe=null,this.setClear(Ze)}},getReversed:function(){return Pe},setTest:function(de){de?j(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(de){ve!==de&&!W&&(i.depthMask(de),ve=de)},setFunc:function(de){if(Pe&&(de=o2[de]),be!==de){switch(de){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=de}},setLocked:function(de){W=de},setClear:function(de){pe!==de&&(Pe&&(de=1-de),i.clearDepth(de),pe=de)},reset:function(){W=!1,ve=null,be=null,pe=null,Pe=!1}}}function s(){let W=!1,Pe=null,ve=null,be=null,pe=null,de=null,Ee=null,Ze=null,mt=null;return{setTest:function(ct){W||(ct?j(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(ct){Pe!==ct&&!W&&(i.stencilMask(ct),Pe=ct)},setFunc:function(ct,Gt,ze){(ve!==ct||be!==Gt||pe!==ze)&&(i.stencilFunc(ct,Gt,ze),ve=ct,be=Gt,pe=ze)},setOp:function(ct,Gt,ze){(de!==ct||Ee!==Gt||Ze!==ze)&&(i.stencilOp(ct,Gt,ze),de=ct,Ee=Gt,Ze=ze)},setLocked:function(ct){W=ct},setClear:function(ct){mt!==ct&&(i.clearStencil(ct),mt=ct)},reset:function(){W=!1,Pe=null,ve=null,be=null,pe=null,de=null,Ee=null,Ze=null,mt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,A=null,b=null,T=new We(0,0,0),E=0,w=!1,M=null,R=null,P=null,I=null,D=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=H>=2);let Y=null,G={};const B=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),ne=new Mt().fromArray(B),ge=new Mt().fromArray(z);function q(W,Pe,ve,be){const pe=new Uint8Array(4),de=i.createTexture();i.bindTexture(W,de),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<ve;Ee++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(Pe+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return de}const k={};k[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ts),ue(!1),Me(_c),j(i.CULL_FACE),re(Wn);function j(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function ae(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function oe(W,Pe){return h[W]!==Pe?(i.bindFramebuffer(W,Pe),h[W]=Pe,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Pe),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function se(W,Pe){let ve=f,be=!1;if(W){ve=d.get(Pe),ve===void 0&&(ve=[],d.set(Pe,ve));const pe=W.textures;if(ve.length!==pe.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ee=pe.length;de<Ee;de++)ve[de]=i.COLOR_ATTACHMENT0+de;ve.length=pe.length,be=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,be=!0);be&&i.drawBuffers(ve)}function Se(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const Ve={[xi]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[uh]:i.FUNC_REVERSE_SUBTRACT};Ve[hh]=i.MIN,Ve[dh]=i.MAX;const ke={[fh]:i.ZERO,[ph]:i.ONE,[mh]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[_h]:i.DST_ALPHA,[gh]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[Sh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function re(W,Pe,ve,be,pe,de,Ee,Ze,mt,ct){if(W===Wn){v===!0&&(ae(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),W!==ch){if(W!==m||ct!==w){if((p!==xi||_!==xi)&&(i.blendEquation(i.FUNC_ADD),p=xi,_=xi),ct)switch(W){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFunc(i.ONE,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",W);break}else switch(W){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xc:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",W);break}y=null,x=null,A=null,b=null,T.set(0,0,0),E=0,m=W,w=ct}return}pe=pe||Pe,de=de||ve,Ee=Ee||be,(Pe!==p||pe!==_)&&(i.blendEquationSeparate(Ve[Pe],Ve[pe]),p=Pe,_=pe),(ve!==y||be!==x||de!==A||Ee!==b)&&(i.blendFuncSeparate(ke[ve],ke[be],ke[de],ke[Ee]),y=ve,x=be,A=de,b=Ee),(Ze.equals(T)===!1||mt!==E)&&(i.blendColor(Ze.r,Ze.g,Ze.b,mt),T.copy(Ze),E=mt),m=W,w=!1}function le(W,Pe){W.side===hn?ae(i.CULL_FACE):j(i.CULL_FACE);let ve=W.side===Yt;Pe&&(ve=!ve),ue(ve),W.blending===Qi&&W.transparent===!1?re(Wn):re(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const be=W.stencilWrite;a.setTest(be),be&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Be(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(W){M!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),M=W)}function Me(W){W!==rh?(j(i.CULL_FACE),W!==R&&(W===_c?i.cullFace(i.BACK):W===oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),R=W}function U(W){W!==P&&(F&&i.lineWidth(W),P=W)}function Be(W,Pe,ve){W?(j(i.POLYGON_OFFSET_FILL),(I!==Pe||D!==ve)&&(i.polygonOffset(Pe,ve),I=Pe,D=ve)):ae(i.POLYGON_OFFSET_FILL)}function ye(W){W?j(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Ge(W){W===void 0&&(W=i.TEXTURE0+N-1),Y!==W&&(i.activeTexture(W),Y=W)}function xe(W,Pe,ve){ve===void 0&&(Y===null?ve=i.TEXTURE0+N-1:ve=Y);let be=G[ve];be===void 0&&(be={type:void 0,texture:void 0},G[ve]=be),(be.type!==W||be.texture!==Pe)&&(Y!==ve&&(i.activeTexture(ve),Y=ve),i.bindTexture(W,Pe||k[W]),be.type=W,be.texture=Pe)}function L(){const W=G[Y];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function J(){try{i.texSubImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function ie(){try{i.texSubImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function fe(){try{i.texStorage2D(...arguments)}catch(W){at("WebGLState:",W)}}function ce(){try{i.texStorage3D(...arguments)}catch(W){at("WebGLState:",W)}}function He(){try{i.texImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function me(){try{i.texImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function we(W){ne.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ne.copy(W))}function Ie(W){ge.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ge.copy(W))}function _e(W,Pe){let ve=l.get(Pe);ve===void 0&&(ve=new WeakMap,l.set(Pe,ve));let be=ve.get(W);be===void 0&&(be=i.getUniformBlockIndex(Pe,W.name),ve.set(W,be))}function Te(W,Pe){const be=l.get(Pe).get(W);c.get(Pe)!==be&&(i.uniformBlockBinding(Pe,be,W.__bindingPointIndex),c.set(Pe,be))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,G={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,A=null,b=null,T=new We(0,0,0),E=0,w=!1,M=null,R=null,P=null,I=null,D=null,ne.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ae,bindFramebuffer:oe,drawBuffers:se,useProgram:Se,setBlending:re,setMaterial:le,setFlipSided:ue,setCullFace:Me,setLineWidth:U,setPolygonOffset:Be,setScissorTest:ye,activeTexture:Ge,bindTexture:xe,unbindTexture:L,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:He,texImage3D:me,updateUBOMapping:_e,uniformBlockBinding:Te,texStorage2D:fe,texStorage3D:ce,texSubImage2D:J,texSubImage3D:ie,compressedTexSubImage2D:$,compressedTexSubImage3D:Re,scissor:we,viewport:Ie,reset:$e}}function c2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return f?new OffscreenCanvas(L,S):ks("canvas")}function v(L,S,O){let J=1;const ie=xe(L);if((ie.width>O||ie.height>O)&&(J=O/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const $=Math.floor(J*ie.width),Re=Math.floor(J*ie.height);h===void 0&&(h=g($,Re));const fe=S?g($,Re):h;return fe.width=$,fe.height=Re,fe.getContext("2d").drawImage(L,0,0,$,Re),Ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+$+"x"+Re+")."),fe}else return"data"in L&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,S,O,J,ie=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=S;if(S===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),S===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),S===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){const Re=ie?kr:lt.getTransfer(J);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=Re===pt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(L,S){let O;return L?S===null||S===In||S===Os?O=i.DEPTH24_STENCIL8:S===An?O=i.DEPTH32F_STENCIL8:S===Fs&&(O=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===In||S===Os?O=i.DEPTH_COMPONENT24:S===An?O=i.DEPTH_COMPONENT32F:S===Fs&&(O=i.DEPTH_COMPONENT16),O}function A(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ft&&L.minFilter!==Rt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function b(L){const S=L.target;S.removeEventListener("dispose",b),E(S),S.isVideoTexture&&u.delete(S)}function T(L){const S=L.target;S.removeEventListener("dispose",T),M(S)}function E(L){const S=n.get(L);if(S.__webglInit===void 0)return;const O=L.source,J=d.get(O);if(J){const ie=J[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(L),Object.keys(J).length===0&&d.delete(O)}n.remove(L)}function w(L){const S=n.get(L);i.deleteTexture(S.__webglTexture);const O=L.source,J=d.get(O);delete J[S.__cacheKey],o.memory.textures--}function M(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let ie=0;ie<S.__webglFramebuffer[J].length;ie++)i.deleteFramebuffer(S.__webglFramebuffer[J][ie]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=L.textures;for(let J=0,ie=O.length;J<ie;J++){const $=n.get(O[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(O[J])}n.remove(L)}let R=0;function P(){R=0}function I(){const L=R;return L>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function D(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function N(L,S){const O=n.get(L);if(L.isVideoTexture&&ye(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&O.__version!==L.version){const J=L.image;if(J===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{k(O,L,S);return}}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function F(L,S){const O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){k(O,L,S);return}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function H(L,S){const O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){k(O,L,S);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function X(L,S){const O=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&O.__version!==L.version){j(O,L,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}const Y={[Or]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},G={[Ft]:i.NEAREST,[Ch]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},B={[Dh]:i.NEVER,[Fh]:i.ALWAYS,[Lh]:i.LESS,[$a]:i.LEQUAL,[Nh]:i.EQUAL,[Qa]:i.GEQUAL,[Ih]:i.GREATER,[Uh]:i.NOTEQUAL};function z(L,S){if(S.type===An&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Rt||S.magFilter===$r||S.magFilter===Qs||S.magFilter===Gn||S.minFilter===Rt||S.minFilter===$r||S.minFilter===Qs||S.minFilter===Gn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Y[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,G[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,G[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,B[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ft||S.minFilter!==Qs&&S.minFilter!==Gn||S.type===An&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ne(L,S){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",b));const J=S.source;let ie=d.get(J);ie===void 0&&(ie={},d.set(J,ie));const $=D(S);if($!==L.__cacheKey){ie[$]===void 0&&(ie[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ie[$].usedTimes++;const Re=ie[L.__cacheKey];Re!==void 0&&(ie[L.__cacheKey].usedTimes--,Re.usedTimes===0&&w(S)),L.__cacheKey=$,L.__webglTexture=ie[$].texture}return O}function ge(L,S,O){return Math.floor(Math.floor(L/O)/S)}function q(L,S,O,J){const $=L.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,O,J,S.data);else{$.sort((me,we)=>me.start-we.start);let Re=0;for(let me=1;me<$.length;me++){const we=$[Re],Ie=$[me],_e=we.start+we.count,Te=ge(Ie.start,S.width,4),$e=ge(we.start,S.width,4);Ie.start<=_e+1&&Te===$e&&ge(Ie.start+Ie.count-1,S.width,4)===Te?we.count=Math.max(we.count,Ie.start+Ie.count-we.start):(++Re,$[Re]=Ie)}$.length=Re+1;const fe=i.getParameter(i.UNPACK_ROW_LENGTH),ce=i.getParameter(i.UNPACK_SKIP_PIXELS),He=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let me=0,we=$.length;me<we;me++){const Ie=$[me],_e=Math.floor(Ie.start/4),Te=Math.ceil(Ie.count/4),$e=_e%S.width,W=Math.floor(_e/S.width),Pe=Te,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,$e,W,Pe,ve,O,J,S.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function k(L,S,O){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);const ie=ne(L,S),$=S.source;t.bindTexture(J,L.__webglTexture,i.TEXTURE0+O);const Re=n.get($);if($.version!==Re.__version||ie===!0){t.activeTexture(i.TEXTURE0+O);const fe=lt.getPrimaries(lt.workingColorSpace),ce=S.colorSpace===dn?null:lt.getPrimaries(S.colorSpace),He=S.colorSpace===dn||fe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let me=v(S.image,!1,s.maxTextureSize);me=Ge(S,me);const we=r.convert(S.format,S.colorSpace),Ie=r.convert(S.type);let _e=x(S.internalFormat,we,Ie,S.colorSpace,S.isVideoTexture);z(J,S);let Te;const $e=S.mipmaps,W=S.isVideoTexture!==!0,Pe=Re.__version===void 0||ie===!0,ve=$.dataReady,be=A(S,me);if(S.isDepthTexture)_e=_(S.format===yi,S.type),Pe&&(W?t.texStorage2D(i.TEXTURE_2D,1,_e,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,_e,me.width,me.height,0,we,Ie,null));else if(S.isDataTexture)if($e.length>0){W&&Pe&&t.texStorage2D(i.TEXTURE_2D,be,_e,$e[0].width,$e[0].height);for(let pe=0,de=$e.length;pe<de;pe++)Te=$e[pe],W?ve&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,we,Ie,Te.data):t.texImage2D(i.TEXTURE_2D,pe,_e,Te.width,Te.height,0,we,Ie,Te.data);S.generateMipmaps=!1}else W?(Pe&&t.texStorage2D(i.TEXTURE_2D,be,_e,me.width,me.height),ve&&q(S,me,we,Ie)):t.texImage2D(i.TEXTURE_2D,0,_e,me.width,me.height,0,we,Ie,me.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){W&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,_e,$e[0].width,$e[0].height,me.depth);for(let pe=0,de=$e.length;pe<de;pe++)if(Te=$e[pe],S.format!==bn)if(we!==null)if(W){if(ve)if(S.layerUpdates.size>0){const Ee=nl(Te.width,Te.height,S.format,S.type);for(const Ze of S.layerUpdates){const mt=Te.data.subarray(Ze*Ee/Te.data.BYTES_PER_ELEMENT,(Ze+1)*Ee/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ze,Te.width,Te.height,1,we,mt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,me.depth,we,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,_e,Te.width,Te.height,me.depth,0,Te.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,me.depth,we,Ie,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,_e,Te.width,Te.height,me.depth,0,we,Ie,Te.data)}else{W&&Pe&&t.texStorage2D(i.TEXTURE_2D,be,_e,$e[0].width,$e[0].height);for(let pe=0,de=$e.length;pe<de;pe++)Te=$e[pe],S.format!==bn?we!==null?W?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,_e,Te.width,Te.height,0,Te.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?ve&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,we,Ie,Te.data):t.texImage2D(i.TEXTURE_2D,pe,_e,Te.width,Te.height,0,we,Ie,Te.data)}else if(S.isDataArrayTexture)if(W){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,_e,me.width,me.height,me.depth),ve)if(S.layerUpdates.size>0){const pe=nl(me.width,me.height,S.format,S.type);for(const de of S.layerUpdates){const Ee=me.data.subarray(de*pe/me.data.BYTES_PER_ELEMENT,(de+1)*pe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,me.width,me.height,1,we,Ie,Ee)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,we,Ie,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,me.width,me.height,me.depth,0,we,Ie,me.data);else if(S.isData3DTexture)W?(Pe&&t.texStorage3D(i.TEXTURE_3D,be,_e,me.width,me.height,me.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,we,Ie,me.data)):t.texImage3D(i.TEXTURE_3D,0,_e,me.width,me.height,me.depth,0,we,Ie,me.data);else if(S.isFramebufferTexture){if(Pe)if(W)t.texStorage2D(i.TEXTURE_2D,be,_e,me.width,me.height);else{let pe=me.width,de=me.height;for(let Ee=0;Ee<be;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,_e,pe,de,0,we,Ie,null),pe>>=1,de>>=1}}else if($e.length>0){if(W&&Pe){const pe=xe($e[0]);t.texStorage2D(i.TEXTURE_2D,be,_e,pe.width,pe.height)}for(let pe=0,de=$e.length;pe<de;pe++)Te=$e[pe],W?ve&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,we,Ie,Te):t.texImage2D(i.TEXTURE_2D,pe,_e,we,Ie,Te);S.generateMipmaps=!1}else if(W){if(Pe){const pe=xe(me);t.texStorage2D(i.TEXTURE_2D,be,_e,pe.width,pe.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ie,me)}else t.texImage2D(i.TEXTURE_2D,0,_e,we,Ie,me);m(S)&&p(J),Re.__version=$.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function j(L,S,O){if(S.image.length!==6)return;const J=ne(L,S),ie=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+O);const $=n.get(ie);if(ie.version!==$.__version||J===!0){t.activeTexture(i.TEXTURE0+O);const Re=lt.getPrimaries(lt.workingColorSpace),fe=S.colorSpace===dn?null:lt.getPrimaries(S.colorSpace),ce=S.colorSpace===dn||Re===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const He=S.isCompressedTexture||S.image[0].isCompressedTexture,me=S.image[0]&&S.image[0].isDataTexture,we=[];for(let de=0;de<6;de++)!He&&!me?we[de]=v(S.image[de],!0,s.maxCubemapSize):we[de]=me?S.image[de].image:S.image[de],we[de]=Ge(S,we[de]);const Ie=we[0],_e=r.convert(S.format,S.colorSpace),Te=r.convert(S.type),$e=x(S.internalFormat,_e,Te,S.colorSpace),W=S.isVideoTexture!==!0,Pe=$.__version===void 0||J===!0,ve=ie.dataReady;let be=A(S,Ie);z(i.TEXTURE_CUBE_MAP,S);let pe;if(He){W&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,$e,Ie.width,Ie.height);for(let de=0;de<6;de++){pe=we[de].mipmaps;for(let Ee=0;Ee<pe.length;Ee++){const Ze=pe[Ee];S.format!==bn?_e!==null?W?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee,0,0,Ze.width,Ze.height,_e,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee,$e,Ze.width,Ze.height,0,Ze.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee,0,0,Ze.width,Ze.height,_e,Te,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee,$e,Ze.width,Ze.height,0,_e,Te,Ze.data)}}}else{if(pe=S.mipmaps,W&&Pe){pe.length>0&&be++;const de=xe(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,$e,de.width,de.height)}for(let de=0;de<6;de++)if(me){W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,we[de].width,we[de].height,_e,Te,we[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,$e,we[de].width,we[de].height,0,_e,Te,we[de].data);for(let Ee=0;Ee<pe.length;Ee++){const mt=pe[Ee].image[de].image;W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee+1,0,0,mt.width,mt.height,_e,Te,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee+1,$e,mt.width,mt.height,0,_e,Te,mt.data)}}else{W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,_e,Te,we[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,$e,_e,Te,we[de]);for(let Ee=0;Ee<pe.length;Ee++){const Ze=pe[Ee];W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee+1,0,0,_e,Te,Ze.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee+1,$e,_e,Te,Ze.image[de])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),$.__version=ie.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ae(L,S,O,J,ie,$){const Re=r.convert(O.format,O.colorSpace),fe=r.convert(O.type),ce=x(O.internalFormat,Re,fe,O.colorSpace),He=n.get(S),me=n.get(O);if(me.__renderTarget=S,!He.__hasExternalTextures){const we=Math.max(1,S.width>>$),Ie=Math.max(1,S.height>>$);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,$,ce,we,Ie,S.depth,0,Re,fe,null):t.texImage2D(ie,$,ce,we,Ie,0,Re,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ie,me.__webglTexture,0,U(S)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ie,me.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(L,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){const J=S.depthTexture,ie=J&&J.isDepthTexture?J.type:null,$=_(S.stencilBuffer,ie),Re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Be(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(S),$,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(S),$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,L)}else{const J=S.textures;for(let ie=0;ie<J.length;ie++){const $=J[ie],Re=r.convert($.format,$.colorSpace),fe=r.convert($.type),ce=x($.internalFormat,Re,fe,$.colorSpace);Be(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(S),ce,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(S),ce,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ce,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(L,S,O){const J=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=n.get(S.depthTexture);if(ie.__renderTarget=S,(!ie.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,S.depthTexture.addEventListener("dispose",b)),ie.__webglTexture===void 0){ie.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),z(i.TEXTURE_CUBE_MAP,S.depthTexture);const He=r.convert(S.depthTexture.format),me=r.convert(S.depthTexture.type);let we;S.depthTexture.format===Yn?we=i.DEPTH_COMPONENT24:S.depthTexture.format===yi&&(we=i.DEPTH24_STENCIL8);for(let Ie=0;Ie<6;Ie++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,S.width,S.height,0,He,me,null)}}else N(S.depthTexture,0);const $=ie.__webglTexture,Re=U(S),fe=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ce=S.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Yn)Be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,fe,$,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,ce,fe,$,0);else if(S.depthTexture.format===yi)Be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,fe,$,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,ce,fe,$,0);else throw new Error("Unknown depthTexture format")}function Se(L){const S=n.get(L),O=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=J}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let J=0;J<6;J++)se(S.__webglFramebuffer[J],L,J);else{const J=L.texture.mipmaps;J&&J.length>0?se(S.__webglFramebuffer[0],L,0):se(S.__webglFramebuffer,L,0)}else if(O){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),oe(S.__webglDepthbuffer[J],L,!1);else{const ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,$)}}else{const J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),oe(S.__webglDepthbuffer,L,!1);else{const ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(L,S,O){const J=n.get(L);S!==void 0&&ae(J.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Se(L)}function ke(L){const S=L.texture,O=n.get(L),J=n.get(S);L.addEventListener("dispose",T);const ie=L.textures,$=L.isWebGLCubeRenderTarget===!0,Re=ie.length>1;if(Re||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),$){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let ce=0;ce<S.mipmaps.length;ce++)O.__webglFramebuffer[fe][ce]=i.createFramebuffer()}else O.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)O.__webglFramebuffer[fe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Re)for(let fe=0,ce=ie.length;fe<ce;fe++){const He=n.get(ie[fe]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Be(L)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const ce=ie[fe];O.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);const He=r.convert(ce.format,ce.colorSpace),me=r.convert(ce.type),we=x(ce.internalFormat,He,me,ce.colorSpace,L.isXRRenderTarget===!0),Ie=U(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,we,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),z(i.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ce=0;ce<S.mipmaps.length;ce++)ae(O.__webglFramebuffer[fe][ce],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ce);else ae(O.__webglFramebuffer[fe],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let fe=0,ce=ie.length;fe<ce;fe++){const He=ie[fe],me=n.get(He);let we=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,me.__webglTexture),z(we,He),ae(O.__webglFramebuffer,L,He,i.COLOR_ATTACHMENT0+fe,we,0),m(He)&&p(we)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),z(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let ce=0;ce<S.mipmaps.length;ce++)ae(O.__webglFramebuffer[ce],L,S,i.COLOR_ATTACHMENT0,fe,ce);else ae(O.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,fe,0);m(S)&&p(fe),t.unbindTexture()}L.depthBuffer&&Se(L)}function re(L){const S=L.textures;for(let O=0,J=S.length;O<J;O++){const ie=S[O];if(m(ie)){const $=y(L),Re=n.get(ie).__webglTexture;t.bindTexture($,Re),p($),t.unbindTexture()}}}const le=[],ue=[];function Me(L){if(L.samples>0){if(Be(L)===!1){const S=L.textures,O=L.width,J=L.height;let ie=i.COLOR_BUFFER_BIT;const $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(L),fe=S.length>1;if(fe)for(let He=0;He<S.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const ce=L.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let He=0;He<S.length;He++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[He]);const me=n.get(S[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,ie,i.NEAREST),c===!0&&(le.length=0,ue.length=0,le.push(i.COLOR_ATTACHMENT0+He),L.depthBuffer&&L.resolveDepthBuffer===!1&&(le.push($),ue.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let He=0;He<S.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,Re.__webglColorRenderbuffer[He]);const me=n.get(S[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function U(L){return Math.min(s.maxSamples,L.samples)}function Be(L){const S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(L){const S=o.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function Ge(L,S){const O=L.colorSpace,J=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==Ti&&O!==dn&&(lt.getTransfer(O)===pt?(J!==bn||ie!==rn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",O)),S}function xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=X,this.rebindTextures=Ve,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Be,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function l2(i,e){function t(n,s=dn){let r;const o=lt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===hu)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===bn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===Pr||n===Dr||n===Lr||n===Nr)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ra||n===oa||n===aa||n===ca||n===la||n===ua||n===ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ra||n===oa)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ca)return r.COMPRESSED_R11_EAC;if(n===la)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===Sa||n===Ma||n===ya||n===Aa||n===ba||n===wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===Ea||n===Ca)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ta)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ra||n===Pa||n===Da||n===La)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const u2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`;class d2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Cu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kt({vertexShader:u2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f2 extends Ci{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new d2,p={},y=t.getContextAttributes();let x=null,_=null;const A=[],b=[],T=new he;let E=null;const w=new sn;w.viewport=new Mt;const M=new sn;M.viewport=new Mt;const R=[w,M],P=new yf;let I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=A[k];return j===void 0&&(j=new So,A[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=A[k];return j===void 0&&(j=new So,A[k]=j),j.getGripSpace()},this.getHand=function(k){let j=A[k];return j===void 0&&(j=new So,A[k]=j),j.getHandSpace()};function N(k){const j=b.indexOf(k.inputSource);if(j===-1)return;const ae=A[j];ae!==void 0&&(ae.update(k.inputSource,k.frame,l||o),ae.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let k=0;k<A.length;k++){const j=b[k];j!==null&&(b[k]=null,A[k].disconnect(j))}I=null,D=null,m.reset();for(const k in p)delete p[k];e.setRenderTarget(x),f=null,d=null,h=null,s=null,_=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,oe=null,se=null;y.depth&&(se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?yi:Yn,oe=y.stencil?Os:In);const Se={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new wn(d.textureWidth,d.textureHeight,{format:bn,type:rn,depthTexture:new Hs(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new wn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(k){for(let j=0;j<k.removed.length;j++){const ae=k.removed[j],oe=b.indexOf(ae);oe>=0&&(b[oe]=null,A[oe].disconnect(ae))}for(let j=0;j<k.added.length;j++){const ae=k.added[j];let oe=b.indexOf(ae);if(oe===-1){for(let Se=0;Se<A.length;Se++)if(Se>=b.length){b.push(ae),oe=Se;break}else if(b[Se]===null){b[Se]=ae,oe=Se;break}if(oe===-1)break}const se=A[oe];se&&se.connect(ae)}}const X=new V,Y=new V;function G(k,j,ae){X.setFromMatrixPosition(j.matrixWorld),Y.setFromMatrixPosition(ae.matrixWorld);const oe=X.distanceTo(Y),se=j.projectionMatrix.elements,Se=ae.projectionMatrix.elements,Ve=se[14]/(se[10]-1),ke=se[14]/(se[10]+1),re=(se[9]+1)/se[5],le=(se[9]-1)/se[5],ue=(se[8]-1)/se[0],Me=(Se[8]+1)/Se[0],U=Ve*ue,Be=Ve*Me,ye=oe/(-ue+Me),Ge=ye*-ue;if(j.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ge),k.translateZ(ye),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),se[10]===-1)k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const xe=Ve+ye,L=ke+ye,S=U-Ge,O=Be+(oe-Ge),J=re*ke/L*xe,ie=le*ke/L*xe;k.projectionMatrix.makePerspective(S,O,J,ie,xe,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function B(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,ae=k.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),P.near=M.near=w.near=j,P.far=M.far=w.far=ae,(I!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,D=P.far),P.layers.mask=k.layers.mask|6,w.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const oe=k.parent,se=P.cameras;B(P,oe);for(let Se=0;Se<se.length;Se++)B(se[Se],oe);se.length===2?G(P,w,M):P.projectionMatrix.copy(w.projectionMatrix),z(k,P,oe)};function z(k,j,ae){ae===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(ae.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=zs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(k){return p[k]};let ne=null;function ge(k,j){if(u=j.getViewerPose(l||o),g=j,u!==null){const ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let oe=!1;ae.length!==P.cameras.length&&(P.cameras.length=0,oe=!0);for(let ke=0;ke<ae.length;ke++){const re=ae[ke];let le=null;if(f!==null)le=f.getViewport(re);else{const Me=h.getViewSubImage(d,re);le=Me.viewport,ke===0&&(e.setRenderTargetTextures(_,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(_))}let ue=R[ke];ue===void 0&&(ue=new sn,ue.layers.enable(ke),ue.viewport=new Mt,R[ke]=ue),ue.matrix.fromArray(re.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(re.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(le.x,le.y,le.width,le.height),ke===0&&(P.matrix.copy(ue.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),oe===!0&&P.cameras.push(ue)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const ke=h.getDepthInformation(ae[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(se&&se.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let ke=0;ke<ae.length;ke++){const re=ae[ke].camera;if(re){let le=p[re];le||(le=new Cu,p[re]=le);const ue=h.getCameraImage(re);le.sourceTexture=ue}}}}for(let ae=0;ae<A.length;ae++){const oe=b[ae],se=A[ae];oe!==null&&se!==void 0&&se.update(oe,j,l||o)}ne&&ne(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const q=new Bu;q.setAnimationLoop(ge),this.setAnimationLoop=function(k){ne=k},this.dispose=function(){}}}const gi=new mn,p2=new st;function m2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,gi.copy(_),gi.x*=-1,gi.y*=-1,gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(p2.makeRotationFromEuler(gi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(y,A);const b=e.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function u(y){const x=h();y.__bindingPointIndex=x;const _=i.createBuffer(),A=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],_=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,T=_.length;b<T;b++){const E=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,M=E.length;w<M;w++){const R=E[w];if(f(R,b,w,A)===!0){const P=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let D=0;for(let N=0;N<I.length;N++){const F=I[N],H=v(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+D,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,D),D+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,_,A){const b=y.value,T=x+"_"+_;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{const E=A[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[T]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(y){const x=y.uniforms;let _=0;const A=16;for(let T=0,E=x.length;T<E;T++){const w=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,R=w.length;M<R;M++){const P=w[M],I=Array.isArray(P.value)?P.value:[P.value];for(let D=0,N=I.length;D<N;D++){const F=I[D],H=v(F),X=_%A,Y=X%H.boundary,G=X+Y;_+=Y,G!==0&&A-G<H.storage&&(_+=A-G),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=H.storage}}}const b=_%A;return b>0&&(_+=A-b),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}const _2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Tn=null;function v2(){return Tn===null&&(Tn=new Zs(_2,16,16,is,Un),Tn.name="DFG_LUT",Tn.minFilter=Rt,Tn.magFilter=Rt,Tn.wrapS=Vn,Tn.wrapT=Vn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}class x2{constructor(e={}){const{canvas:t=Oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=f,m=new Set([Ja,Ka,ja]),p=new Set([rn,In,Fs,Os,qa,Ya]),y=new Uint32Array(4),x=new Int32Array(4);let _=null,A=null;const b=[],T=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let M=!1;this._outputColorSpace=Ut;let R=0,P=0,I=null,D=-1,N=null;const F=new Mt,H=new Mt;let X=null;const Y=new We(0);let G=0,B=t.width,z=t.height,ne=1,ge=null,q=null;const k=new Mt(0,0,B,z),j=new Mt(0,0,B,z);let ae=!1;const oe=new ic;let se=!1,Se=!1;const Ve=new st,ke=new V,re=new Mt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function Me(){return I===null?ne:1}let U=n;function Be(C,Z){return t.getContext(C,Z)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ga}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",ct,!1),U===null){const Z="webgl2";if(U=Be(Z,C),U===null)throw Be(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw at("WebGLRenderer: "+C.message),C}let ye,Ge,xe,L,S,O,J,ie,$,Re,fe,ce,He,me,we,Ie,_e,Te,$e,W,Pe,ve,be,pe;function de(){ye=new vm(U),ye.init(),ve=new l2(U,ye),Ge=new lm(U,ye,e,ve),xe=new a2(U,ye),Ge.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),L=new Mm(U),S=new q0,O=new c2(U,ye,xe,S,Ge,ve,L),J=new hm(w),ie=new _m(w),$=new wf(U),be=new am(U,$),Re=new xm(U,$,L,be),fe=new Am(U,Re,$,L),$e=new ym(U,Ge,O),Ie=new um(S),ce=new X0(w,J,ie,ye,Ge,be,Ie),He=new m2(w,S),me=new Z0,we=new e2(ye),Te=new om(w,J,ie,xe,fe,g,c),_e=new r2(w,fe,Ge),pe=new g2(U,L,Ge,xe),W=new cm(U,ye,L),Pe=new Sm(U,ye,L),L.programs=ce.programs,w.capabilities=Ge,w.extensions=ye,w.properties=S,w.renderLists=me,w.shadowMap=_e,w.state=xe,w.info=L}de(),v!==rn&&(E=new wm(v,t.width,t.height,s,r));const Ee=new f2(w,U);this.xr=Ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=ye.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ye.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(C){C!==void 0&&(ne=C,this.setSize(B,z,!1))},this.getSize=function(C){return C.set(B,z)},this.setSize=function(C,Z,ee=!0){if(Ee.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,z=Z,t.width=Math.floor(C*ne),t.height=Math.floor(Z*ne),ee===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(B*ne,z*ne).floor()},this.setDrawingBufferSize=function(C,Z,ee){B=C,z=Z,ne=ee,t.width=Math.floor(C*ee),t.height=Math.floor(Z*ee),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(v===rn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(k)},this.setViewport=function(C,Z,ee,te){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,Z,ee,te),xe.viewport(F.copy(k).multiplyScalar(ne).round())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,Z,ee,te){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,Z,ee,te),xe.scissor(H.copy(j).multiplyScalar(ne).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(C){xe.setScissorTest(ae=C)},this.setOpaqueSort=function(C){ge=C},this.setTransparentSort=function(C){q=C},this.getClearColor=function(C){return C.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,ee=!0){let te=0;if(C){let K=!1;if(I!==null){const Ce=I.texture.format;K=m.has(Ce)}if(K){const Ce=I.texture.type,Ue=p.has(Ce),Ne=Te.getClearColor(),Oe=Te.getClearAlpha(),Xe=Ne.r,je=Ne.g,qe=Ne.b;Ue?(y[0]=Xe,y[1]=je,y[2]=qe,y[3]=Oe,U.clearBufferuiv(U.COLOR,0,y)):(x[0]=Xe,x[1]=je,x[2]=qe,x[3]=Oe,U.clearBufferiv(U.COLOR,0,x))}else te|=U.COLOR_BUFFER_BIT}Z&&(te|=U.DEPTH_BUFFER_BIT),ee&&(te|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),Te.dispose(),me.dispose(),we.dispose(),S.dispose(),J.dispose(),ie.dispose(),fe.dispose(),be.dispose(),pe.dispose(),ce.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",ci),Ee.removeEventListener("sessionend",li),Q.stop()};function Ze(C){C.preventDefault(),wc("WebGLRenderer: Context Lost."),M=!0}function mt(){wc("WebGLRenderer: Context Restored."),M=!1;const C=L.autoReset,Z=_e.enabled,ee=_e.autoUpdate,te=_e.needsUpdate,K=_e.type;de(),L.autoReset=C,_e.enabled=Z,_e.autoUpdate=ee,_e.needsUpdate=te,_e.type=K}function ct(C){at("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Gt(C){const Z=C.target;Z.removeEventListener("dispose",Gt),ze(Z)}function ze(C){Js(C),S.remove(C)}function Js(C){const Z=S.get(C).programs;Z!==void 0&&(Z.forEach(function(ee){ce.releaseProgram(ee)}),C.isShaderMaterial&&ce.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ee,te,K,Ce){Z===null&&(Z=le);const Ue=K.isMesh&&K.matrixWorld.determinant()<0,Ne=an(C,Z,ee,te,K);xe.setMaterial(te,Ue);let Oe=ee.index,Xe=1;if(te.wireframe===!0){if(Oe=Re.getWireframeAttribute(ee),Oe===void 0)return;Xe=2}const je=ee.drawRange,qe=ee.attributes.position;let it=je.start*Xe,gt=(je.start+je.count)*Xe;Ce!==null&&(it=Math.max(it,Ce.start*Xe),gt=Math.min(gt,(Ce.start+Ce.count)*Xe)),Oe!==null?(it=Math.max(it,0),gt=Math.min(gt,Oe.count)):qe!=null&&(it=Math.max(it,0),gt=Math.min(gt,qe.count));const bt=gt-it;if(bt<0||bt===1/0)return;be.setup(K,te,Ne,ee,Oe);let wt,xt=W;if(Oe!==null&&(wt=$.get(Oe),xt=Pe,xt.setIndex(wt)),K.isMesh)te.wireframe===!0?(xe.setLineWidth(te.wireframeLinewidth*Me()),xt.setMode(U.LINES)):xt.setMode(U.TRIANGLES);else if(K.isLine){let Ye=te.linewidth;Ye===void 0&&(Ye=1),xe.setLineWidth(Ye*Me()),K.isLineSegments?xt.setMode(U.LINES):K.isLineLoop?xt.setMode(U.LINE_LOOP):xt.setMode(U.LINE_STRIP)}else K.isPoints?xt.setMode(U.POINTS):K.isSprite&&xt.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Bs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))xt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ye=K._multiDrawStarts,ft=K._multiDrawCounts,ht=K._multiDrawCount,Qt=Oe?$.get(Oe).bytesPerElement:1,Li=S.get(te).currentProgram.getUniforms();for(let en=0;en<ht;en++)Li.setValue(U,"_gl_DrawID",en),xt.render(Ye[en]/Qt,ft[en])}else if(K.isInstancedMesh)xt.renderInstances(it,bt,K.count);else if(ee.isInstancedBufferGeometry){const Ye=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ft=Math.min(ee.instanceCount,Ye);xt.renderInstances(it,bt,ft)}else xt.render(it,bt)};function ls(C,Z,ee){C.transparent===!0&&C.side===hn&&C.forceSinglePass===!1?(C.side=Yt,C.needsUpdate=!0,Bt(C,Z,ee),C.side=oi,C.needsUpdate=!0,Bt(C,Z,ee),C.side=hn):Bt(C,Z,ee)}this.compile=function(C,Z,ee=null){ee===null&&(ee=C),A=we.get(ee),A.init(Z),T.push(A),ee.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),C!==ee&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights();const te=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let Ue=0;Ue<Ce.length;Ue++){const Ne=Ce[Ue];ls(Ne,ee,K),te.add(Ne)}else ls(Ce,ee,K),te.add(Ce)}),A=T.pop(),te},this.compileAsync=function(C,Z,ee=null){const te=this.compile(C,Z,ee);return new Promise(K=>{function Ce(){if(te.forEach(function(Ue){S.get(Ue).currentProgram.isReady()&&te.delete(Ue)}),te.size===0){K(C);return}setTimeout(Ce,10)}ye.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Di=null;function Kr(C){Di&&Di(C)}function ci(){Q.stop()}function li(){Q.start()}const Q=new Bu;Q.setAnimationLoop(Kr),typeof self<"u"&&Q.setContext(self),this.setAnimationLoop=function(C){Di=C,Ee.setAnimationLoop(C),C===null?Q.stop():Q.start()},Ee.addEventListener("sessionstart",ci),Ee.addEventListener("sessionend",li),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;const ee=Ee.enabled===!0&&Ee.isPresenting===!0,te=E!==null&&(I===null||ee)&&E.begin(w,I);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Z),Z=Ee.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,Z,I),A=we.get(C,T.length),A.init(Z),T.push(A),Ve.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),oe.setFromProjectionMatrix(Ve,Pn,Z.reversedDepth),Se=this.localClippingEnabled,se=Ie.init(this.clippingPlanes,Se),_=me.get(C,b.length),_.init(),b.push(_),Ee.enabled===!0&&Ee.isPresenting===!0){const Ue=w.xr.getDepthSensingMesh();Ue!==null&&Ae(Ue,Z,-1/0,w.sortObjects)}Ae(C,Z,0,w.sortObjects),_.finish(),w.sortObjects===!0&&_.sort(ge,q),ue=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ue&&Te.addToRenderList(_,C),this.info.render.frame++,se===!0&&Ie.beginShadows();const K=A.state.shadowsArray;if(_e.render(K,C,Z),se===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),(te&&E.hasRenderPass())===!1){const Ue=_.opaque,Ne=_.transmissive;if(A.setupLights(),Z.isArrayCamera){const Oe=Z.cameras;if(Ne.length>0)for(let Xe=0,je=Oe.length;Xe<je;Xe++){const qe=Oe[Xe];Le(Ue,Ne,C,qe)}ue&&Te.render(C);for(let Xe=0,je=Oe.length;Xe<je;Xe++){const qe=Oe[Xe];Fe(_,C,qe,qe.viewport)}}else Ne.length>0&&Le(Ue,Ne,C,Z),ue&&Te.render(C),Fe(_,C,Z)}I!==null&&P===0&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),te&&E.end(w),C.isScene===!0&&C.onAfterRender(w,C,Z),be.resetDefaultState(),D=-1,N=null,T.pop(),T.length>0?(A=T[T.length-1],se===!0&&Ie.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,b.pop(),b.length>0?_=b[b.length-1]:_=null};function Ae(C,Z,ee,te){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)A.pushLight(C),C.castShadow&&A.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||oe.intersectsSprite(C)){te&&re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ve);const Ue=fe.update(C),Ne=C.material;Ne.visible&&_.push(C,Ue,Ne,ee,re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||oe.intersectsObject(C))){const Ue=fe.update(C),Ne=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),re.copy(C.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),re.copy(Ue.boundingSphere.center)),re.applyMatrix4(C.matrixWorld).applyMatrix4(Ve)),Array.isArray(Ne)){const Oe=Ue.groups;for(let Xe=0,je=Oe.length;Xe<je;Xe++){const qe=Oe[Xe],it=Ne[qe.materialIndex];it&&it.visible&&_.push(C,Ue,it,ee,re.z,qe)}}else Ne.visible&&_.push(C,Ue,Ne,ee,re.z,null)}}const Ce=C.children;for(let Ue=0,Ne=Ce.length;Ue<Ne;Ue++)Ae(Ce[Ue],Z,ee,te)}function Fe(C,Z,ee,te){const{opaque:K,transmissive:Ce,transparent:Ue}=C;A.setupLightsView(ee),se===!0&&Ie.setGlobalState(w.clippingPlanes,ee),te&&xe.viewport(F.copy(te)),K.length>0&&ot(K,Z,ee),Ce.length>0&&ot(Ce,Z,ee),Ue.length>0&&ot(Ue,Z,ee),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Le(C,Z,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[te.id]===void 0){const it=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[te.id]=new wn(1,1,{generateMipmaps:!0,type:it?Un:rn,minFilter:Gn,samples:Ge.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Ce=A.state.transmissionRenderTarget[te.id],Ue=te.viewport||F;Ce.setSize(Ue.z*w.transmissionResolutionScale,Ue.w*w.transmissionResolutionScale);const Ne=w.getRenderTarget(),Oe=w.getActiveCubeFace(),Xe=w.getActiveMipmapLevel();w.setRenderTarget(Ce),w.getClearColor(Y),G=w.getClearAlpha(),G<1&&w.setClearColor(16777215,.5),w.clear(),ue&&Te.render(ee);const je=w.toneMapping;w.toneMapping=Nn;const qe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),A.setupLightsView(te),se===!0&&Ie.setGlobalState(w.clippingPlanes,te),ot(C,ee,te),O.updateMultisampleRenderTarget(Ce),O.updateRenderTargetMipmap(Ce),ye.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,bt=Z.length;gt<bt;gt++){const wt=Z[gt],{object:xt,geometry:Ye,material:ft,group:ht}=wt;if(ft.side===hn&&xt.layers.test(te.layers)){const Qt=ft.side;ft.side=Yt,ft.needsUpdate=!0,dt(xt,ee,te,Ye,ft,ht),ft.side=Qt,ft.needsUpdate=!0,it=!0}}it===!0&&(O.updateMultisampleRenderTarget(Ce),O.updateRenderTargetMipmap(Ce))}w.setRenderTarget(Ne,Oe,Xe),w.setClearColor(Y,G),qe!==void 0&&(te.viewport=qe),w.toneMapping=je}function ot(C,Z,ee){const te=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Ce=C.length;K<Ce;K++){const Ue=C[K],{object:Ne,geometry:Oe,group:Xe}=Ue;let je=Ue.material;je.allowOverride===!0&&te!==null&&(je=te),Ne.layers.test(ee.layers)&&dt(Ne,Z,ee,Oe,je,Xe)}}function dt(C,Z,ee,te,K,Ce){C.onBeforeRender(w,Z,ee,te,K,Ce),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(w,Z,ee,te,C,Ce),K.transparent===!0&&K.side===hn&&K.forceSinglePass===!1?(K.side=Yt,K.needsUpdate=!0,w.renderBufferDirect(ee,Z,te,K,C,Ce),K.side=oi,K.needsUpdate=!0,w.renderBufferDirect(ee,Z,te,K,C,Ce),K.side=hn):w.renderBufferDirect(ee,Z,te,K,C,Ce),C.onAfterRender(w,Z,ee,te,K,Ce)}function Bt(C,Z,ee){Z.isScene!==!0&&(Z=le);const te=S.get(C),K=A.state.lights,Ce=A.state.shadowsArray,Ue=K.state.version,Ne=ce.getParameters(C,K.state,Ce,Z,ee),Oe=ce.getProgramCacheKey(Ne);let Xe=te.programs;te.environment=C.isMeshStandardMaterial?Z.environment:null,te.fog=Z.fog,te.envMap=(C.isMeshStandardMaterial?ie:J).get(C.envMap||te.environment),te.envMapRotation=te.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",Gt),Xe=new Map,te.programs=Xe);let je=Xe.get(Oe);if(je!==void 0){if(te.currentProgram===je&&te.lightsStateVersion===Ue)return vt(C,Ne),je}else Ne.uniforms=ce.getUniforms(C),C.onBeforeCompile(Ne,w),je=ce.acquireProgram(Ne,Oe),Xe.set(Oe,je),te.uniforms=Ne.uniforms;const qe=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=Ie.uniform),vt(C,Ne),te.needsLights=$s(C),te.lightsStateVersion=Ue,te.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.lightProbe.value=K.state.probe,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.directionalShadowMap.value=K.state.directionalShadowMap,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotShadowMap.value=K.state.spotShadowMap,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMap.value=K.state.pointShadowMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),te.currentProgram=je,te.uniformsList=null,je}function $t(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Ir.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function vt(C,Z){const ee=S.get(C);ee.outputColorSpace=Z.outputColorSpace,ee.batching=Z.batching,ee.batchingColor=Z.batchingColor,ee.instancing=Z.instancing,ee.instancingColor=Z.instancingColor,ee.instancingMorph=Z.instancingMorph,ee.skinning=Z.skinning,ee.morphTargets=Z.morphTargets,ee.morphNormals=Z.morphNormals,ee.morphColors=Z.morphColors,ee.morphTargetsCount=Z.morphTargetsCount,ee.numClippingPlanes=Z.numClippingPlanes,ee.numIntersection=Z.numClipIntersection,ee.vertexAlphas=Z.vertexAlphas,ee.vertexTangents=Z.vertexTangents,ee.toneMapping=Z.toneMapping}function an(C,Z,ee,te,K){Z.isScene!==!0&&(Z=le),O.resetTextureUnits();const Ce=Z.fog,Ue=te.isMeshStandardMaterial?Z.environment:null,Ne=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ti,Oe=(te.isMeshStandardMaterial?ie:J).get(te.envMap||Ue),Xe=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,je=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),qe=!!ee.morphAttributes.position,it=!!ee.morphAttributes.normal,gt=!!ee.morphAttributes.color;let bt=Nn;te.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=w.toneMapping);const wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,xt=wt!==void 0?wt.length:0,Ye=S.get(te),ft=A.state.lights;if(se===!0&&(Se===!0||C!==N)){const Wt=C===N&&te.id===D;Ie.setState(te,C,Wt)}let ht=!1;te.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==ft.state.version||Ye.outputColorSpace!==Ne||K.isBatchedMesh&&Ye.batching===!1||!K.isBatchedMesh&&Ye.batching===!0||K.isBatchedMesh&&Ye.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ye.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ye.instancing===!1||!K.isInstancedMesh&&Ye.instancing===!0||K.isSkinnedMesh&&Ye.skinning===!1||!K.isSkinnedMesh&&Ye.skinning===!0||K.isInstancedMesh&&Ye.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ye.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ye.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ye.instancingMorph===!1&&K.morphTexture!==null||Ye.envMap!==Oe||te.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ie.numPlanes||Ye.numIntersection!==Ie.numIntersection)||Ye.vertexAlphas!==Xe||Ye.vertexTangents!==je||Ye.morphTargets!==qe||Ye.morphNormals!==it||Ye.morphColors!==gt||Ye.toneMapping!==bt||Ye.morphTargetsCount!==xt)&&(ht=!0):(ht=!0,Ye.__version=te.version);let Qt=Ye.currentProgram;ht===!0&&(Qt=Bt(te,Z,K));let Li=!1,en=!1,us=!1;const St=Qt.getUniforms(),Zt=Ye.uniforms;if(xe.useProgram(Qt.program)&&(Li=!0,en=!0,us=!0),te.id!==D&&(D=te.id,en=!0),Li||N!==C){xe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(U,"projectionMatrix",C.projectionMatrix),St.setValue(U,"viewMatrix",C.matrixWorldInverse);const jt=St.map.cameraPosition;jt!==void 0&&jt.setValue(U,ke.setFromMatrixPosition(C.matrixWorld)),Ge.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&St.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,en=!0,us=!0)}if(Ye.needsLights&&(ft.state.directionalShadowMap.length>0&&St.setValue(U,"directionalShadowMap",ft.state.directionalShadowMap,O),ft.state.spotShadowMap.length>0&&St.setValue(U,"spotShadowMap",ft.state.spotShadowMap,O),ft.state.pointShadowMap.length>0&&St.setValue(U,"pointShadowMap",ft.state.pointShadowMap,O)),K.isSkinnedMesh){St.setOptional(U,K,"bindMatrix"),St.setOptional(U,K,"bindMatrixInverse");const Wt=K.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),St.setValue(U,"boneTexture",Wt.boneTexture,O))}K.isBatchedMesh&&(St.setOptional(U,K,"batchingTexture"),St.setValue(U,"batchingTexture",K._matricesTexture,O),St.setOptional(U,K,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",K._indirectTexture,O),St.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",K._colorsTexture,O));const cn=ee.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&$e.update(K,ee,Qt),(en||Ye.receiveShadow!==K.receiveShadow)&&(Ye.receiveShadow=K.receiveShadow,St.setValue(U,"receiveShadow",K.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Zt.envMap.value=Oe,Zt.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Z.environment!==null&&(Zt.envMapIntensity.value=Z.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=v2()),en&&(St.setValue(U,"toneMappingExposure",w.toneMappingExposure),Ye.needsLights&&jn(Zt,us),Ce&&te.fog===!0&&He.refreshFogUniforms(Zt,Ce),He.refreshMaterialUniforms(Zt,te,ne,z,A.state.transmissionRenderTarget[C.id]),Ir.upload(U,$t(Ye),Zt,O)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ir.upload(U,$t(Ye),Zt,O),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&St.setValue(U,"center",K.center),St.setValue(U,"modelViewMatrix",K.modelViewMatrix),St.setValue(U,"normalMatrix",K.normalMatrix),St.setValue(U,"modelMatrix",K.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const Wt=te.uniformsGroups;for(let jt=0,Jr=Wt.length;jt<Jr;jt++){const ui=Wt[jt];pe.update(ui,Qt),pe.bind(ui,Qt)}}return Qt}function jn(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function $s(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,Z,ee){const te=S.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),S.get(C.texture).__webglTexture=Z,S.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){const ee=S.get(C);ee.__webglFramebuffer=Z,ee.__useDefaultFramebuffer=Z===void 0};const gn=U.createFramebuffer();this.setRenderTarget=function(C,Z=0,ee=0){I=C,R=Z,P=ee;let te=null,K=!1,Ce=!1;if(C){const Ne=S.get(C);if(Ne.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(U.FRAMEBUFFER,Ne.__webglFramebuffer),F.copy(C.viewport),H.copy(C.scissor),X=C.scissorTest,xe.viewport(F),xe.scissor(H),xe.setScissorTest(X),D=-1;return}else if(Ne.__webglFramebuffer===void 0)O.setupRenderTarget(C);else if(Ne.__hasExternalTextures)O.rebindTextures(C,S.get(C.texture).__webglTexture,S.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const je=C.depthTexture;if(Ne.__boundDepthTexture!==je){if(je!==null&&S.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(C)}}const Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ce=!0);const Xe=S.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[Z])?te=Xe[Z][ee]:te=Xe[Z],K=!0):C.samples>0&&O.useMultisampledRTT(C)===!1?te=S.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?te=Xe[ee]:te=Xe,F.copy(C.viewport),H.copy(C.scissor),X=C.scissorTest}else F.copy(k).multiplyScalar(ne).floor(),H.copy(j).multiplyScalar(ne).floor(),X=ae;if(ee!==0&&(te=gn),xe.bindFramebuffer(U.FRAMEBUFFER,te)&&xe.drawBuffers(C,te),xe.viewport(F),xe.scissor(H),xe.setScissorTest(X),K){const Ne=S.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ne.__webglTexture,ee)}else if(Ce){const Ne=Z;for(let Oe=0;Oe<C.textures.length;Oe++){const Xe=S.get(C.textures[Oe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Oe,Xe.__webglTexture,ee,Ne)}}else if(C!==null&&ee!==0){const Ne=S.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,ee)}D=-1},this.readRenderTargetPixels=function(C,Z,ee,te,K,Ce,Ue,Ne=0){if(!(C&&C.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=S.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){xe.bindFramebuffer(U.FRAMEBUFFER,Oe);try{const Xe=C.textures[Ne],je=Xe.format,qe=Xe.type;if(!Ge.textureFormatReadable(je)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(qe)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-te&&ee>=0&&ee<=C.height-K&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne),U.readPixels(Z,ee,te,K,ve.convert(je),ve.convert(qe),Ce))}finally{const Xe=I!==null?S.get(I).__webglFramebuffer:null;xe.bindFramebuffer(U.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ee,te,K,Ce,Ue,Ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=S.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(Z>=0&&Z<=C.width-te&&ee>=0&&ee<=C.height-K){xe.bindFramebuffer(U.FRAMEBUFFER,Oe);const Xe=C.textures[Ne],je=Xe.format,qe=Xe.type;if(!Ge.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,it),U.bufferData(U.PIXEL_PACK_BUFFER,Ce.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne),U.readPixels(Z,ee,te,K,ve.convert(je),ve.convert(qe),0);const gt=I!==null?S.get(I).__webglFramebuffer:null;xe.bindFramebuffer(U.FRAMEBUFFER,gt);const bt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await kh(U,bt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,it),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ce),U.deleteBuffer(it),U.deleteSync(bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,ee=0){const te=Math.pow(2,-ee),K=Math.floor(C.image.width*te),Ce=Math.floor(C.image.height*te),Ue=Z!==null?Z.x:0,Ne=Z!==null?Z.y:0;O.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,ee,0,0,Ue,Ne,K,Ce),xe.unbindTexture()};const Je=U.createFramebuffer(),_n=U.createFramebuffer();this.copyTextureToTexture=function(C,Z,ee=null,te=null,K=0,Ce=null){Ce===null&&(K!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=K,K=0):Ce=0);let Ue,Ne,Oe,Xe,je,qe,it,gt,bt;const wt=C.isCompressedTexture?C.mipmaps[Ce]:C.image;if(ee!==null)Ue=ee.max.x-ee.min.x,Ne=ee.max.y-ee.min.y,Oe=ee.isBox3?ee.max.z-ee.min.z:1,Xe=ee.min.x,je=ee.min.y,qe=ee.isBox3?ee.min.z:0;else{const cn=Math.pow(2,-K);Ue=Math.floor(wt.width*cn),Ne=Math.floor(wt.height*cn),C.isDataArrayTexture?Oe=wt.depth:C.isData3DTexture?Oe=Math.floor(wt.depth*cn):Oe=1,Xe=0,je=0,qe=0}te!==null?(it=te.x,gt=te.y,bt=te.z):(it=0,gt=0,bt=0);const xt=ve.convert(Z.format),Ye=ve.convert(Z.type);let ft;Z.isData3DTexture?(O.setTexture3D(Z,0),ft=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(O.setTexture2DArray(Z,0),ft=U.TEXTURE_2D_ARRAY):(O.setTexture2D(Z,0),ft=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);const ht=U.getParameter(U.UNPACK_ROW_LENGTH),Qt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Li=U.getParameter(U.UNPACK_SKIP_PIXELS),en=U.getParameter(U.UNPACK_SKIP_ROWS),us=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xe),U.pixelStorei(U.UNPACK_SKIP_ROWS,je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);const St=C.isDataArrayTexture||C.isData3DTexture,Zt=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const cn=S.get(C),Wt=S.get(Z),jt=S.get(cn.__renderTarget),Jr=S.get(Wt.__renderTarget);xe.bindFramebuffer(U.READ_FRAMEBUFFER,jt.__webglFramebuffer),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let ui=0;ui<Oe;ui++)St&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,S.get(C).__webglTexture,K,qe+ui),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,S.get(Z).__webglTexture,Ce,bt+ui)),U.blitFramebuffer(Xe,je,Ue,Ne,it,gt,Ue,Ne,U.DEPTH_BUFFER_BIT,U.NEAREST);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||S.has(C)){const cn=S.get(C),Wt=S.get(Z);xe.bindFramebuffer(U.READ_FRAMEBUFFER,Je),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,_n);for(let jt=0;jt<Oe;jt++)St?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,K,qe+jt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,K),Zt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.__webglTexture,Ce,bt+jt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,Ce),K!==0?U.blitFramebuffer(Xe,je,Ue,Ne,it,gt,Ue,Ne,U.COLOR_BUFFER_BIT,U.NEAREST):Zt?U.copyTexSubImage3D(ft,Ce,it,gt,bt+jt,Xe,je,Ue,Ne):U.copyTexSubImage2D(ft,Ce,it,gt,Xe,je,Ue,Ne);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Zt?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(ft,Ce,it,gt,bt,Ue,Ne,Oe,xt,Ye,wt.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D(ft,Ce,it,gt,bt,Ue,Ne,Oe,xt,wt.data):U.texSubImage3D(ft,Ce,it,gt,bt,Ue,Ne,Oe,xt,Ye,wt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ce,it,gt,Ue,Ne,xt,Ye,wt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ce,it,gt,wt.width,wt.height,xt,wt.data):U.texSubImage2D(U.TEXTURE_2D,Ce,it,gt,Ue,Ne,xt,Ye,wt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ht),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Li),U.pixelStorei(U.UNPACK_SKIP_ROWS,en),U.pixelStorei(U.UNPACK_SKIP_IMAGES,us),Ce===0&&Z.generateMipmaps&&U.generateMipmap(ft),xe.unbindTexture()},this.initRenderTarget=function(C){S.get(C).__webglFramebuffer===void 0&&O.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?O.setTextureCube(C,0):C.isData3DTexture?O.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?O.setTexture2DArray(C,0):O.setTexture2D(C,0),xe.unbindTexture()},this.resetState=function(){R=0,P=0,I=null,xe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class Zr extends rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new sn;const n=this,s=t.color!==void 0?new We(t.color):new We(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||Zr.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Cn,h=new V,d=new V,f=new V,g=new st,v=new V(0,0,-1),m=new Mt,p=new V,y=new V,x=new Mt,_=new st,A=this.camera,b=new wn(r,o,{samples:l,type:Un}),T=new kt({name:c.name!==void 0?c.name:"unspecified",uniforms:Au.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(E,w,M){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(M.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),y.subVectors(d,v),y.reflect(h).negate(),y.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(h),A.lookAt(y),A.far=M.far,A.updateMatrixWorld(),A.projectionMatrix.copy(M.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(A.projectionMatrix),_.multiply(A.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const P=A.projectionMatrix;x.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],x.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],x.z=-1,x.w=(1+P.elements[10])/P.elements[14],m.multiplyScalar(2/m.dot(x)),P.elements[2]=m.x,P.elements[6]=m.y,P.elements[10]=m.z+1-a,P.elements[14]=m.w,n.visible=!1;const I=E.getRenderTarget(),D=E.xr.enabled,N=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(b),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(w,A),E.xr.enabled=D,E.shadowMap.autoUpdate=N,E.setRenderTarget(I);const F=M.viewport;F!==void 0&&E.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}Zr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function S2(i){i.traverse(a=>a.layers.enable(1));const e=new Zr(new on(120,120),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.001,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:new st},color:{value:new We}},vertexShader:`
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
        }`}});e.camera.layers.set(1);const t=e.material;t.transparent=!0,t.depthWrite=!1,e.rotation.x=-Math.PI/2,e.renderOrder=-2;const n=e.onBeforeRender.bind(e),s=new st,r=new st;let o=!0;return e.onBeforeRender=(...a)=>{const c=a[2];!o&&s.equals(c.matrixWorld)&&r.equals(c.projectionMatrix)||(n(...a),s.copy(c.matrixWorld),r.copy(c.projectionMatrix),o=!1)},{mirror:e,invalidate(){o=!0}}}const wl=`varying float energy,seed,note,tilt;\r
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
`,Tl=`uniform float time,aspect,pixelRatio,layer,variants;\r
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
`,xs=[[1668818,6600182],[166097,5227511],[38823,5099745],[31083,5093036],[3706428,8505220],[6856504,11457921],[11514923,14477173],[16498733,16773494],[16752640,16766287],[16088064,16758605],[15092249,16747109],[13840175,15037299],[12720219,15753874],[8069026,12216520],[5320104,9795021],[3162015,7964363]].map(i=>i.map(e=>new We(e)));function M2(i){const e={value:1},t={value:0},n={value:1},s={value:1},r={value:new st},o={value:0},a={value:0},c={value:Array.from({length:4},()=>new V(0,0,-10))};let l=0,u=0,h=1;function d(b,T,E){for(const w of f)w.fromLight.copy(w.lightHue.value),w.fromDark.copy(w.darkHue.value);if(u=(u+5)%xs.length,h=E?1:0,E){g(0);return}c.value[l].set(b,T,a.value),l=(l+1)%c.value.length}const f=[0,12].map(b=>({offset:b,lightHue:{value:new We},darkHue:{value:new We},fromLight:new We,fromDark:new We}));function g(b){a.value+=b;const T=a.value/24+u;h=Math.min(1,h+b/1.6);const E=1-ut.smoothstep(h,0,1),w=ut.smoothstep(T%1,0,1);for(const{offset:M,lightHue:R,darkHue:P,fromLight:I,fromDark:D}of f){const N=(Math.floor(T)+M)%xs.length,F=xs[N],H=xs[(N+1)%xs.length];R.value.lerpColors(F[0],H[0],w).convertLinearToSRGB().lerp(I,E),P.value.lerpColors(F[1],H[1],w).convertLinearToSRGB().lerp(D,E)}}g(0);const v=new ii,m=Math.random,p=74,y=new _f().load(new URL("/ipod/assets/music-notes-B852g1zj.png",import.meta.url).href,i,void 0,i);y.flipY=!1;const x=Math.floor(m()*p);for(let b=0;b<2;b++){const T=b===0?4800:3200,E=b===0?8:6,w=new Float32Array((T+E)*3),M=new Float32Array(T+E);for(let q=0;q<T+E;q++){w[q*3]=q<T?m():(q-T+.35*b)/E;const k=Math.floor(m()*18);w[q*3+1]=(k+.5+(m()-.5)*.65)/18,w[q*3+2]=m(),q>=T&&(M[q]=1+(x+(q-T)*17+b*9)%p)}const R=new Tt;R.setAttribute("position",new pn(w.subarray(0,T*3),3));const P=new kt({transparent:!0,depthWrite:!1,uniforms:{time:t,aspect:n,viewportHeight:s,rotation:r,theme:o,noteAtlas:{value:y},variants:{value:p},pixelRatio:e,layer:{value:b},clock:a,impacts:c,lightHue:f[b].lightHue,darkHue:f[b].darkHue,bend:{value:new Mt(m()*6.28,m()*6.28,1.1+m()*.8,1.9+m()*.9)}},vertexShader:Tl,fragmentShader:wl}),I=new Rd(R,P);I.frustumCulled=!1,I.renderOrder=-100+b,v.add(I);const D=new on(1,1,128,16).translate(.5,.5,0),N=new kt({uniforms:P.uniforms,defines:{WATER_SURFACE:1},vertexShader:Tl,fragmentShader:wl,side:hn,forceSinglePass:!0,transparent:!0,depthWrite:!1}),F=new rt(D,N);F.frustumCulled=!1,F.renderOrder=-102+b,v.add(F);const H=[],X=[],Y=[],G=[];for(let q=0;q<E;q++){const k=T+q;for(const[ae,oe]of[[-1,-1],[1,-1],[1,1],[-1,1]])H.push(w[k*3],w[k*3+1],w[k*3+2]),X.push(ae,oe),Y.push(M[k]);const j=q*4;G.push(j,j+1,j+2,j,j+2,j+3)}const B=new Tt;B.setAttribute("position",new nt(H,3)),B.setAttribute("corner",new nt(X,2)),B.setAttribute("glyph",new nt(Y,1)),B.setIndex(G);const z=f[1-b],ne=new kt({uniforms:{...P.uniforms,lightHue:z.lightHue,darkHue:z.darkHue},defines:{NOTE_QUAD:1},vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,transparent:!0,depthWrite:!1}),ge=new rt(B,ne);ge.frustumCulled=!1,ge.renderOrder=-90+b,v.add(ge)}const _=new We;function A(b){const{lightHue:T,darkHue:E}=f[b];return"#"+_.lerpColors(T.value,E.value,o.value).getHexString(Ti)}return{group:v,time:t,aspect:n,viewportHeight:s,pixelRatio:e,theme:o,rotation:r,advance:g,ripple:d,displayHue:A}}class y2{position;touched=!1;lastScroll=0;direction=0;velocity=0;lift(){this.touched=!1}reset(){this.position=void 0,this.direction=this.velocity=0,this.lift()}sample(e,t){const n=(Math.round(e*48/Math.PI)+120)%96,s=Math.round(t*1e3),r=s-this.lastScroll;if(!this.touched&&r>15e4&&this.reset(),this.touched=!0,this.position===void 0)return this.position=n,0;let o=n-this.position;if(o>48&&(o-=96),o<-48&&(o+=96),Math.abs(o)<4)return 0;const a=Math.sign(o),c=r>0?Math.floor(1e6*Math.abs(o)/r):0,l=Math.floor(c*360/96);this.velocity=Math.min(16777215,Math.floor((15*this.velocity+l)/16)),(a!==this.direction||r>25e4)&&(this.velocity=0),this.direction=a,this.position=n,this.lastScroll=s;const u=Math.floor(65536/270)*this.velocity>>>12,h=Math.imul(u,u),d=Math.imul(h,h)+32768>>>16;return a*Math.max(1,d)}}function A2(i,e,t,n){const{wheel:s,model:r}=t,o=new ku,a=new st,c=new qs,l=new he,u=new V,h=new Cn(new V(0,0,1),-s.z);function d(z,ne){return l.set((z.clientX-ne.left)/ne.width*2-1,1-(z.clientY-ne.top)/ne.height*2),o.setFromCamera(l,e),c.copy(o.ray).applyMatrix4(a),c.direction.z>=0||!c.intersectPlane(h,u)?!1:(u.y-=s.y,!0)}let f=null,g=!1,v=!1,m=null;const p=new y2,y=new he,x=new he;let _,A,b=!1;function T(){b=!0,Math.abs(x.x)>=Math.abs(x.y)?t.pressWheel(Math.sign(x.x),0):t.pressWheel(0,Math.sign(x.y))}function E(z){clearTimeout(A),t.releaseWheel(z),b=!1}let w=!1,M=!1;function R(){t.asleep||(_=window.setTimeout(()=>{w=!0,t.sleep()},1500))}let P=!1,I,D;function N(z){_=window.setTimeout(()=>{D=t.startScan(z),w=!!D},420)}function F(){clearTimeout(_),D?.(),D=void 0,w=!1}function H(){F(),t.setCenterPressed(!0);const z=t.centerHoldAction();return z?(_=window.setTimeout(()=>{w=!0,z()},650),!0):!1}i.addEventListener("keydown",z=>{if(z.key===" "){if(z.preventDefault(),z.stopImmediatePropagation(),z.repeat||M||P||I||f!==null)return;M=!0,t.pressWheel(0,-1),R();return}if(M){z.preventDefault(),z.stopImmediatePropagation();return}if((z.key==="ArrowLeft"||z.key==="ArrowRight")&&(t.canScan||I)){if(z.preventDefault(),z.stopImmediatePropagation(),z.repeat||I||P||f!==null)return;I=z.key;const ne=z.key==="ArrowRight"?1:-1;t.pressWheel(ne,0),N(ne);return}z.key!=="Enter"||I||(z.preventDefault(),!(z.repeat||P||f!==null)&&(H()?P=!0:t.select()))}),i.addEventListener("keyup",z=>{if(z.key===" "&&M){M=!1;const ne=w;F(),E(!1),ne||t.togglePlayback();return}if(z.key===I){const ne=w;I=void 0,F(),E(!1),ne||t.skip(z.key==="ArrowRight"?1:-1);return}z.key!=="Enter"||f!==null||(t.setCenterPressed(!1),P&&(P=!1,w||t.select(),F()))});function X(){p.reset(),m=null,E(!0),t.setCenterPressed(!1),f=null,M=!1,I=void 0,P=!1,F()}i.addEventListener("blur",X),window.addEventListener("blur",X);function Y(){v=!0,t.setCenterPressed(!1),E(!0),F()}function G(z){const ne=Math.atan2(-u.y,u.x),ge=p.sample(ne,z.timeStamp),q=m===null?0:ne-m;if(m=ne,!v&&(ge||Math.hypot(z.clientX-y.x,z.clientY-y.y)>4)&&Y(),!v)return;const k=Math.atan2(Math.sin(q),Math.cos(q)),j=t.turnGameWheel(k,ge!==0);ge&&!j&&t.step(Math.sign(ge),Math.abs(ge))}i.addEventListener("pointerdown",z=>{if(f!==null||M||P||I){z.stopImmediatePropagation();return}if(g=!1,!!z.isPrimary&&(a.copy(r.matrixWorld).invert(),!(!d(z,i.getBoundingClientRect())||Math.hypot(u.x,u.y)>s.radius)&&(z.stopImmediatePropagation(),z.button===0)))if(n(),i.focus({preventScroll:!0}),f=z.pointerId,i.setPointerCapture(f),g=!0,y.set(z.clientX,z.clientY),x.set(u.x,u.y),v=!1,m=null,x.length()<s.centerRadius)H();else{if(G(z),v)return;A=window.setTimeout(T,65),t.canScan&&Math.abs(x.x)>Math.abs(x.y)?N(Math.sign(x.x)):x.y<-Math.abs(x.x)&&R()}},!0),i.addEventListener("pointermove",z=>{if(z.pointerId!==f)return;z.stopImmediatePropagation();const ne=z.getCoalescedEvents?.(),ge=i.getBoundingClientRect();a.copy(r.matrixWorld).invert();for(const q of ne?.length?ne:[z]){const k=d(q,ge)?Math.hypot(u.x,u.y):1/0;k>=s.centerRadius&&k<=s.radius?G(q):(p.lift(),m=null,!v&&Math.hypot(q.clientX-y.x,q.clientY-y.y)>4&&Y())}},!0),i.addEventListener("pointerup",z=>{if(z.pointerId!==f)return;z.stopImmediatePropagation(),f=null,p.lift(),t.setCenterPressed(!1);const ne=w;if(F(),ne||v||Math.hypot(z.clientX-y.x,z.clientY-y.y)>4){E(!0);return}x.length()>=s.centerRadius&&!b&&T(),E(!1),x.length()<s.centerRadius?t.select():x.y>Math.abs(x.x)?t.back():x.x<-Math.abs(x.y)?t.skip(-1):x.x>=Math.abs(x.y)?t.skip(1):t.togglePlayback()},!0);function B(z){z.pointerId===f&&X()}i.addEventListener("lostpointercapture",B),i.addEventListener("pointercancel",B,!0),i.addEventListener("click",z=>{g&&(z.stopImmediatePropagation(),g=!1)},!0)}const El={type:"change"},fc={type:"start"},Wu={type:"end"},wr=new qs,Cl=new Cn,b2=Math.cos(70*ut.DEG2RAD),Pt=new V,Kt=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},No=1e-6;class w2 extends Af{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Zn,this._lastTargetPosition=new V,this._quat=new Zn().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vr,this._sphericalDelta=new Vr,this._scale=1,this._panOffset=new V,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new V,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=E2.bind(this),this._onPointerDown=T2.bind(this),this._onPointerUp=C2.bind(this),this._onContextMenu=U2.bind(this),this._onMouseWheel=D2.bind(this),this._onKeyDown=L2.bind(this),this._onTouchStart=N2.bind(this),this._onTouchMove=I2.bind(this),this._onMouseDown=R2.bind(this),this._onMouseMove=P2.bind(this),this._interceptControlDown=F2.bind(this),this._interceptControlUp=O2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(El),this.update(),this.state=_t.NONE}update(e=null){const t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Kt:n>Math.PI&&(n-=Kt),s<-Math.PI?s+=Kt:s>Math.PI&&(s-=Kt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Pt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new V(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(wr.origin.copy(this.object.position),wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wr.direction))<b2?this.object.lookAt(this.target):(Cl.setFromNormalAndCoplanarPoint(this.object.up,this.target),wr.intersectPlane(Cl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>No||8*(1-this._lastQuaternion.dot(this.object.quaternion))>No||this._lastTargetPosition.distanceToSquared(this.target)>No?(this.dispatchEvent(El),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kt/60*this.autoRotateSpeed*e:Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pt.copy(s).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function T2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function E2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function C2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wu),this.state=_t.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function R2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_t.DOLLY;break;case $i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}break;case $i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(fc)}function P2(i){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function D2(i){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(i.preventDefault(),this.dispatchEvent(fc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wu))}function L2(i){this.enabled!==!1&&this._handleKeyDown(i)}function N2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=_t.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_t.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(fc)}function I2(i){switch(this._trackPointer(i),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_t.NONE}}function U2(i){this.enabled!==!1&&i.preventDefault()}function F2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k2(i,e,t,n){const s=new he,r=new he,o=new Vr;let a=!1,c=0;function l(){a=!1,s.set(0,0)}i.addEventListener("start",()=>{l(),a=!0,r.set(i.getAzimuthalAngle(),i.getPolarAngle()),c=performance.now()}),i.addEventListener("change",()=>{if(!a)return;const h=i.getAzimuthalAngle(),d=i.getPolarAngle(),f=performance.now(),g=Math.max((f-c)/1e3,.004),v=-Math.expm1(-g/.035),m=h-r.x;s.x=ut.lerp(s.x,Math.atan2(Math.sin(m),Math.cos(m))/g,v),s.y=ut.lerp(s.y,(d-r.y)/g,v),r.set(h,d),c=f}),i.addEventListener("end",()=>{a=!1;const h=(performance.now()-c)/1e3;if(n.matches||h>=.12)return l();s.multiplyScalar(Math.exp(-h/.055)).clampLength(0,5)}),t.addEventListener("pointercancel",l,!0),window.addEventListener("blur",l);function u(h){if(a||s.lengthSq()===0)return;if(n.matches||s.length()<.08)return l();const d=.16,f=Math.exp(-h/d),g=d*(1-f);o.set(i.getDistance(),i.getPolarAngle()+s.y*g,i.getAzimuthalAngle()+s.x*g),o.phi=ut.clamp(o.phi,i.minPolarAngle,i.maxPolarAngle),o.makeSafe(),e.position.setFromSpherical(o).add(i.target),s.multiplyScalar(f),i.update()}return{stop:l,update:u}}function B2(i,e,t,n,s,r,o){const a=e.position.z,c=e.clone(),l=new w2(c,i);l.enableDamping=!1,l.minDistance=8,l.maxDistance=40,l.update();const u=k2(l,c,i,r),h=new V,d=new V,f=new st;l.addEventListener("change",()=>{t.quaternion.copy(c.quaternion).invert(),d.subVectors(l.target,h).applyQuaternion(t.quaternion),h.copy(l.target),e.position.x+=d.x,e.position.y+=d.y,e.position.z=l.getDistance();const T=f.makeRotationFromQuaternion(t.quaternion).elements;n.scale.set(Math.hypot(6.1*T[0],10.4*T[4],1.1*T[8])/6.1,Math.hypot(3*T[2],5*T[6],1.7*T[10])/1.7,1),t.updateMatrixWorld(!0),e.updateMatrixWorld(),o()});const g=new mn(0,0,0,"YXZ"),v=new mn(0,0,0,"YXZ"),m=new Zn,p=new Zn;let y=0,x=0;const _=new Vr;let A;document.getElementById("reset-view").onclick=()=>{if(A)return;u.stop();const T=performance.now(),E=l.getDistance(),w=l.getAzimuthalAngle(),M=l.getPolarAngle(),R=l.target.clone(),P=e.position.clone(),I=x;l.enabled=!1,A=D=>{const N=r.matches?1:ut.clamp((D-T)/750,0,1),F=1-ut.smootherstep(N,0,1);l.target.copy(R).multiplyScalar(F),_.set(ut.lerp(a,E,F),ut.lerp(Math.PI/2,M,F),w*F),c.position.setFromSpherical(_).add(l.target),l.update(),e.position.set(P.x*F,P.y*F,_.radius),h.copy(l.target),x=I*F,y=l.getAzimuthalAngle(),o(),N===1&&(l.enabled=!0,A=void 0)},A(T)};function b(T,E){A?A(T):u.update(E),g.setFromQuaternion(c.quaternion,"YXZ");const w=g.y-y;x+=Math.atan2(Math.sin(w),Math.cos(w)),y=g.y,v.set(g.x*.32,.6*Math.tanh(x*.55),g.z*.32,"YXZ"),m.setFromEuler(v).invert(),p.slerp(m,r.matches?1:1-Math.exp(-E/.44)),s.makeRotationFromQuaternion(p)}return{gestureCamera:c,update:b,stop:()=>{u.stop(),A=void 0,l.enabled=!0}}}const Ss=new V;function un(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ss.copy(e),Ss[n]=0,Ss.normalize();const l=.5*o/(o+a),u=1-Ss.angleTo(i)/c;return Math.sign(Ss[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Gr extends Pi{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new V,l=new V,u=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,v=new V,m=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[y+0]=un(v,l,"z","y",r,n),f[y+1]=1-un(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[y+0]=1-un(v,l,"z","y",r,n),f[y+1]=1-un(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[y+0]=1-un(v,l,"x","z",r,e),f[y+1]=un(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[y+0]=1-un(v,l,"x","z",r,e),f[y+1]=1-un(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[y+0]=1-un(v,l,"x","y",r,e),f[y+1]=1-un(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[y+0]=un(v,l,"x","y",r,e),f[y+1]=1-un(v,l,"y","x",r,t);break}}static fromJSON(e){return new Gr(e.width,e.height,e.depth,e.segments,e.radius)}}const Xu=2.36,qu=.485,Yu=.092;function Zu(i,e,t){const n=[];for(let s=0;s<4;s++){const r=(s===0||s===3?1:-1)*(i/2-t),o=(s<2?1:-1)*(e/2-t);for(let a=0;a<=12;a++){const c=(s+a/12)*Math.PI/2;n.push(new he(r+t*Math.cos(c),o+t*Math.sin(c)))}}return n}function z2(i,e,t,n){const s=n.map(c=>new he(i[3*c],i[3*c+2])),r=(s[0].y+s[2].y)/2,o=Zu(Xu,qu,Yu),a=[...n];for(const c of o)c.y+=r,a.push(i.length/3),i.push(c.x,i[3*n[0]+1],c.y),e.push(0,-1,0);for(const c of fn.triangulateShape(s,[o]))t.push(...c.map(l=>a[l]))}function Rl(i,e,t=!1){const n=[],s=[],r=[];for(const[a,c,l,u]of i){const h=Zu(a,c,l),d=h.flatMap((g,v)=>{const m=h[(v+1)%h.length];return!t||Math.abs(m.x-g.x)<1?[g]:Array.from({length:40},(p,y)=>g.clone().lerp(m,y/40))}),f=n.length/3;for(const g of d)if(n.push(g.x,g.y,u),t){const v=Math.max(0,-u-.035),m=(1-ut.smoothstep(Math.abs(g.x),.75,.94))*(1-ut.smoothstep(g.y,-.13,-.06))*ut.smoothstep(v,.02,.14),p=.09+.86*Math.exp(-7.8*v);r.push(p*(1-.66*m),.5)}if(f!==0)for(let g=0;g<d.length;g++){const v=f-d.length+g,m=f-d.length+(g+1)%d.length;s.push(v,m,v+d.length,m,m+d.length,v+d.length)}}const o=new Tt;return o.setAttribute("position",new nt(n,3)),t&&o.setAttribute("uv",new nt(r,2)),o.setIndex(s),o.computeVertexNormals(),new rt(o,e)}function H2(){const i=new ii,e=new We(15196633),t=new We(1315862),n=new Ai({color:e,metalness:0,ior:1.54,roughness:.32});i.add(Rl([[Xu,qu,Yu,-.016],[2.358,.483,.091,.001],[2.346,.471,.087,.007],[2.324,.449,.08,.009],[2.253,.378,.058,.009],[2.229,.354,.05,.006],[2.214,.339,.044,.001],[2.202,.327,.04,-.008],[2.196,.321,.038,-.04]],n));const s=new Uint8Array(256*4);for(let E=0;E<256;E++)s.set([E,E,E,255],4*E);const r=new Zs(s,256,1);r.magFilter=r.minFilter=Rt,r.needsUpdate=!0;const o=new Dn({color:9079952,metalness:.94,roughness:.32}),a=o.clone();a.aoMap=r,i.add(Rl([[2.196,.321,.038,-.039],[2.187,.311,.034,-.048],[2.175,.302,.032,-.067],[2.172,.3,.031,-.1],[2.17,.297,.03,-.15],[2.17,.297,.03,-.21],[2.17,.297,.03,-.28],[2.17,.297,.03,-.375]],a,!0));const c=new Dn({color:1447190,roughness:.78}),l=new rt(new Pi(2.18,.305,.04),c);l.position.z=-.39,i.add(l);const u=30,h=.05,d=new Vs,f=.803,g=-.181,v=-.265,m=.0105;d.moveTo(-f,-.377),d.lineTo(f,-.377),d.lineTo(f,g-.012),d.quadraticCurveTo(f,g,f-.012,g);for(let E=u-1;E>=0;E--){const w=(E-(u-1)/2)*h;d.lineTo(w+m,g),d.lineTo(w+m,v),d.quadraticCurveTo(w,v-.012,w-m,v),d.lineTo(w-m,g)}d.lineTo(-f+.012,g),d.quadraticCurveTo(-f,g,-f,g-.012),d.closePath();const p=new Dn({color:5657426,roughness:.66,envMapIntensity:.28}),y=new rt(new zr(d,{curveSegments:4,depth:.018,bevelThickness:.002,bevelSize:.002,bevelSegments:3}),p);y.rotation.x=Math.PI/2,y.position.y=-.053,i.add(y);const x=new rt(new Gr(1.615,.039,.207,4,.013),p);x.position.set(0,-.089,-.277),i.add(x);const _=new bd(new Gr(.013,.007,.069,1,.0025),new Dn({color:12756588,roughness:.26,metalness:.95,envMapIntensity:.55}),u);for(let E=0;E<u;E++)_.setMatrixAt(E,new st().makeTranslation((E-(u-1)/2)*h,-.067,-.233));i.add(_);const A=new Vs;A.moveTo(0,-.32),A.lineTo(.015,-.32),A.lineTo(.015,-.24),A.quadraticCurveTo(.022,-.21,.046,-.18),A.quadraticCurveTo(.064,-.153,.035,-.126),A.lineTo(.014,-.117),A.lineTo(.008,-.13),A.quadraticCurveTo(.055,-.15,.034,-.18),A.quadraticCurveTo(.006,-.213,0,-.24),A.closePath();const b=new zr(A,{depth:.033,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2});for(const E of[-1,1]){const w=new rt(b,o);w.rotation.x=Math.PI/2,w.scale.x=-E,w.position.set(E*1.077,.093,0),i.add(w)}i.rotation.x=Math.PI/2;function T(E){n.color.lerpColors(e,t,ut.smootherstep(Math.min(1,E),0,1))}return{group:i,setFinishBlend:T}}const bi={slotLength:13,slotWidth:3.5,capLength:10.8,capWidth:3.2,travel:2,depth:.55},Mi=(-.32+.375)/2,Rs=-1.7,Ur=2.26,Wr=.24;function V2(i,e){const t=i.getAttribute("position"),n=Array.from(t.array),s=Array.from(i.getAttribute("normal").array),r=Array.from(i.index.array),[o,a,,,c,l]=r.splice(e,6),u=t.getY(o),h=[o,a,c,l].map(y=>new he(t.getX(y),-t.getZ(y))),d=[],f=[],g=[{inset:0,drop:0,slope:0},{inset:.065,drop:.02,slope:.5},{inset:.13,drop:.08,slope:1},{inset:.16,drop:.16,slope:Math.PI/2},{inset:.16,drop:bi.depth,slope:Math.PI/2}];for(const{inset:y,drop:x,slope:_}of g){const A=[],b=[],T=(bi.slotWidth/2-y)/10,E=(bi.slotLength-bi.slotWidth)/20;for(let w=0;w<2;w++)for(let M=0;M<=40;M++){const R=(w-.5+M/40)*Math.PI,P=Math.cos(R),I=Math.sin(R),D=Rs+(w===0?E:-E)+T*P,N=-.34750000000000003+T*I;A.push(n.length/3),n.push(D,u-x/10,-N),b.push(new he(D,N)),s.push(-P*Math.sin(_),Math.cos(_),I*Math.sin(_))}d.push(A),f.push(b)}const v=[],m=[];for(let y=0;y<96;y++){const x=2*Math.PI*y/96,_=Ur+Wr*Math.cos(x),A=Mi+.32+Wr*Math.sin(x);v.push(new he(_,-A)),m.push(n.length/3),n.push(_,u,A),s.push(0,1,0)}const p=[o,a,c,l,...d[0],...m];for(const y of fn.triangulateShape(h,[f[0],v]))r.push(...y.map(x=>p[x]));for(let y=1;y<d.length;y++){const x=d[y-1],_=d[y];for(let A=0;A<x.length;A++){const b=(A+1)%x.length;r.push(x[A],x[b],_[A],x[b],_[b],_[A])}}i.setIndex(r),i.setAttribute("position",new nt(n,3)),i.setAttribute("normal",new nt(s,3))}function Io(i){return Math.max(3,Math.ceil(Math.PI/(4*Math.acos(1-Math.min(1,2e-4/i)))))}function Fr(i,e,t,n,s,r,o=!1,a=s,c=s,l){const u=[],h=[],d=[],f=o?56:Io(t+s),g=o?32:Io(a),v=Io(c),m=4*(f+1),p=i/2-s-t,y=e/2-s-t;function x(b,T,E){const w=Math.cos(b),M=Math.sin(b),R=o&&b<0?2/2.45:1,P=t+s-E*(1-w**R),I=T+E*Math.sign(M)*Math.abs(M)**R,D=w**(2-R),N=Math.sign(M)*Math.abs(M)**(2-R),F=Math.hypot(D,N);for(let H=0;H<4;H++){const X=H===0||H===3?p:-p,Y=H<2?y:-y;for(let G=0;G<=f;G++){const B=(H+G/f)*Math.PI/2,z=Math.cos(B),ne=Math.sin(B);u.push(X+P*z,Y+P*ne,I),h.push(D*z/F,D*ne/F,N/F)}}}for(let b=0;b<=g;b++)x((b/g-1)*Math.PI/2,0,a);for(let b=0;b<=v;b++)x(b/v*Math.PI/2,n,c);const _=u.length/3-m;for(let b=0;b<_;b+=m)for(let T=0;T<m;T++){const E=b+T,w=b+(T+1)%m;o&&b===g*m&&T===3*(f+1)-1?z2(u,h,d,[E,w,w+m,E+m]):d.push(E,w,E+m,w,w+m,E+m)}for(const[b,T,E]of[[0,-a,-1],[_,n+c,1]]){if(E>0&&l){const M=Array.from({length:m},(P,I)=>new he(u[3*(b+I)],u[3*(b+I)+1])),R=M.map((P,I)=>b+I);for(const P of l)R.push(u.length/3),u.push(P.x,P.y,T),h.push(0,0,1);for(const P of fn.triangulateShape(M,[l]))d.push(...P.map(I=>R[I]));continue}const w=u.length/3;u.push(0,0,T),h.push(0,0,E);for(let M=0;M<m;M++){const R=b+M,P=b+(M+1)%m;E>0?d.push(w,R,P):d.push(w,P,R)}}const A=new Tt;return A.setAttribute("position",new nt(u,3)),A.setAttribute("normal",new nt(h,3)),A.setIndex(d),o&&V2(A,6*(g*m+f)),new rt(A,r)}function ri(i,e=0,t=.35){return new Dn({color:i,metalness:e,roughness:t})}function jr(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");t(s);const r=new js(n);return r.colorSpace=Ut,r.anisotropy=8,r}const pc=new Path2D("M17.1 0.2C17.4 2.6 15.1 5.6 12.4 5.5C12.1 3.2 14.7 0.5 17.1 0.2Z M21.1 8.0C18.1 9.8 18.1 14.2 21.7 15.8C21.0 18.0 18.9 22.4 16.8 22.6C15.3 22.8 14.4 21.6 12.6 21.6C10.9 21.6 9.9 22.8 8.3 22.6C5.9 22.3 2.5 16.9 2.4 12.6C2.2 8.4 4.7 5.6 7.9 5.5C9.9 5.4 11.1 6.7 12.5 6.7C13.9 6.7 15.3 5.2 17.3 5.4C18.8 5.4 20.1 6.2 21.1 8Z"),ju=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 221 38" fill-rule="evenodd">
  <!-- Outlines traced from ITE EMC & Safety Marks, page 3, Monrad Monsen (2009).
       https://ewh.ieee.org/r5/denver/rockymountainemc/archive/2009/Dec_2009/RMCEMC_Standards_20091215.pdf -->
  <path id="fcc" d="M4.49 1.59C3.87 1.85 2.84 2.71 2.21 3.52 1.08 4.95 1.06 5.31 1.2 20.82L1.34 36.66 4.42 36.82 7.49 36.98 7.49 29.45 7.49 21.91 13.41 22.06 19.32 22.21 20.61 25.37C25.72 37.95 43.42 40.9 52.42 30.68 55.19 27.54 55.15 27.3 51.92 27.3 49.72 27.3 48.84 27.61 46.92 29.08 35.65 37.68 19.74 26.19 25.95 13.93 29.73 6.47 40.25 4.62 47.2 10.19 48.81 11.48 49.69 11.77 51.88 11.77 55.24 11.77 55.25 11.45 51.93 8.04 47.84 3.84 44.28 2.41 37.95 2.41 33.12 2.41 32.58 2.52 29.16 4.28 24.82 6.52 21.67 9.98 20.3 14.04L19.34 16.86 13.4 17.01 7.45 17.16 7.61 12.46 7.76 7.76 14.18 7.49 20.61 7.23 20.77 4.15 20.93 1.07 13.27 1.1C9.06 1.12 5.11 1.34 4.49 1.59M34.66 9.32C25.62 12.55 23.88 22.73 31.47 28.06 35.45 30.86 42.18 30.56 45.78 27.44 47.02 26.36 48.7 24.05 48.7 23.43 48.7 22.56 43.78 23.02 42.36 24.02 38.98 26.41 34.71 25.69 32.63 22.38 29.07 16.68 36.59 11.03 42.36 15.06 43.89 16.13 48.7 16.47 48.7 15.51 48.7 15.21 47.71 13.88 46.5 12.57 43.26 9.05 38.82 7.84 34.66 9.32"/>
  <path id="ce" d="M76.01 1.87C64.6 5.81 60.52 20.52 68.16 30.18 71.09 33.88 75.8 36.44 80.89 37.09L84.27 37.52 84.27 34.62 84.27 31.72 81.07 31.42C66.29 29.99 65.98 7.8 80.72 6.58L84.27 6.28 84.27 3.46 84.27 0.64 81.86 0.67C80.53 0.68 77.9 1.22 76.01 1.87M108.57 1.35C104.88 2.21 102.83 3.47 99.88 6.67 96.19 10.68 95.04 13.59 95.01 19 94.97 28.57 101.71 36.01 111.48 37.17L114.54 37.54 114.54 34.55 114.54 31.56 112.23 31.56C107.86 31.56 102.26 27.51 101.31 23.67L100.88 21.9 106.1 21.9 111.32 21.9 111.32 19 111.32 16.1 106.17 16.1C100.47 16.1 100.3 15.94 102.34 12.32 104.09 9.21 107.7 6.93 111.48 6.57L114.54 6.28 114.54 3.46C114.54 0.32 113.9 0.09 108.57 1.35"/>
  <path id="vcci" d="M131.84 2.5C128.39 2.88 127.65 3.12 127.21 3.97 125.74 6.79 125.9 32.55 127.39 34.19 129.53 36.56 168.3 36.82 170.74 34.49 171.79 33.49 172.37 25.91 172.2 15.18 172.01 2.44 172.45 3.22 164.92 2.44 158.77 1.8 137.73 1.84 131.84 2.5M136.48 3.82C131.39 4.06 129.31 4.34 129.03 4.8 127.82 6.75 127.37 30.05 128.51 32.16 129.39 33.8 131.34 33.96 150.54 33.96 167.05 33.95 168.53 33.88 169.3 33.11 170.06 32.35 170.16 30.93 170.3 18.78 170.45 5.44 170.44 5.29 169.44 4.75 167.35 3.63 150.25 3.15 136.48 3.82M139.6 7.15C131.34 7.56 131.5 7.44 131.36 13.54 131.13 23.65 131.47 28.68 132.44 29.69 133.8 31.09 164.45 31.17 165.85 29.78 167.5 28.13 167.89 11.13 166.33 8.72 165.75 7.82 165.08 7.66 160.78 7.39 152.24 6.87 146.58 6.81 139.6 7.15M135.62 8.87L133.4 9.07 133.09 12.02C132.71 15.56 132.96 27.82 133.42 28.27 134.87 29.72 163.31 29.58 164.77 28.12 165.22 27.68 165.44 25.09 165.56 18.79L165.73 10.06 164.61 9.45C163.5 8.83 140.95 8.38 135.62 8.87M149.87 12.74C146.92 14.52 145.8 19.11 147.51 22.33 149.07 25.26 153.61 27 156.15 25.64 157.86 24.72 156.74 23.78 154.27 24.07 147.9 24.83 146.02 15.48 152.23 13.91 153.3 13.64 154.51 13.62 155.17 13.86 156.39 14.32 157.18 13.64 156.75 12.51 156.4 11.59 151.49 11.75 149.87 12.74M137.61 18.76L137.61 24.22 138.98 24.22C140.22 24.22 140.64 23.74 143.26 19.32 146.1 14.52 146.6 13.3 145.72 13.3 144.95 13.3 143.78 13.87 143.78 14.24 143.78 14.92 139.86 21.38 139.45 21.38 139.22 21.38 139.03 19.56 139.03 17.34 139.03 14.07 138.9 13.3 138.32 13.3 137.73 13.3 137.61 14.22 137.61 18.76M159.58 13.64C159.15 13.79 158.98 15.32 158.98 19.04 158.98 23.91 159.04 24.22 159.93 24.22 160.82 24.22 160.88 23.91 160.88 19.03 160.88 13.88 160.72 13.23 159.58 13.64M150.94 16.93C149.71 18.5 149.71 19.21 150.94 20.95 151.7 22.02 152.29 22.32 153.59 22.32 155.65 22.32 155.54 21.43 153.37 20.46 151.15 19.46 151.49 17.49 153.95 17.03 155.65 16.72 155.38 15.67 153.59 15.67 152.36 15.67 151.67 16 150.94 16.93"/>
  <path id="ctick" d="M196.43 1.15C187.3 3.35 182.18 10.05 182.18 19.8 182.18 25.72 183.53 29.21 187.25 32.93 190.98 36.66 194.46 38 200.44 38 208.6 38 213.24 35.37 217.19 28.52 219.33 24.8 220.23 16.87 218.77 14.51 218.6 14.24 215.39 17.09 211.64 20.84 202.56 29.93 201.19 30.96 199.43 30.04 196.39 28.46 195.74 27.31 195.08 22.24 194.12 14.91 195.51 11.74 199.69 11.74L201.61 11.74 202 15.33C202.59 20.93 203.13 20.95 208.77 15.55 214.71 9.86 215.71 8.82 215.71 8.39 215.71 8.21 214.64 7.04 213.34 5.79 209.11 1.76 201.99-0.2 196.43 1.15"/>
</svg>
`,G2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 115.405 32.127">\r
  <!-- Steve Jobs, via https://commons.wikimedia.org/wiki/File:Steve_Jobs_signature.svg -->\r
  <path d="M1.083,21.714c3.581-2.6,7.1-5.293,10.52-8.1c1.794-1.473,3.783-2.999,5.189-4.868c2.44-3.243,1.304,1.738,0.855,3.121 c-0.392,1.207-0.931,2.358-1.563,3.457c-1.505,2.619-3.861,0.331-5.184-1.121c-0.653-0.717-1.71,0.348-1.061,1.061 c3.236,3.553,6.17,3.802,8.373-0.771c0.411-0.853,3.811-9.377,0.066-8.854c-1.528,0.214-2.325,1.848-3.267,2.883 c-1.52,1.671-3.338,3.101-5.079,4.529c-3.118,2.56-6.345,4.997-9.609,7.367C-0.448,20.981,0.299,22.283,1.083,21.714 L1.083,21.714z"/>\r
  <path d="M34.325,0.086c-3.309,1.644-6.099,4.23-8.26,7.193c-1.268,1.736-4.383,7.741-1.497,9.432 c3.147,1.844,13.155-6.106,11.57-9.438c-1.793-3.77-9.793,6.985-8.197,10.557c3.325,7.448,11.625-7.326,12.744-9.718 c0.405-0.867-0.772-1.587-1.295-0.758c-0.875,1.388-5.464,8.436-2.558,9.796c3.772,1.766,6.271-4.255,7.262-6.885 c0.304-0.808-0.965-1.308-1.371-0.578c-2.206,3.96,2.027,6.27,5.157,3.536c1.328-1.16,3.15-2.747,2.881-4.689 c-0.153-1.101-1.688-0.436-2.137-0.084c-0.991,0.776-7.61,7.429-4.212,8.534c3.96,1.288,8.636-5.643,10.605-8.206 c-0.432-0.253-0.863-0.505-1.295-0.758c-0.787,1.513-3.6,5.72-2.333,7.425c0.219,0.294,0.481,0.409,0.847,0.345 c1.644-0.294,2.851-2.355,3.911-3.477c1.404-1.484,2.392,0.462,3.896,1.148c4.396,2.006,7.931-4.104,9.641-7.017 c0.491-0.836-0.806-1.591-1.295-0.758c-1.625,2.769-4.58,8.313-8.505,6.003c-0.721-0.424-1.581-1.707-2.515-1.707 c-1.57,0-2.747,1.747-3.667,2.773c-2.387,2.666,0.693-2.785,1.314-3.979c0.459-0.883-0.72-1.506-1.295-0.758 c-0.854,1.111-1.775,2.167-2.71,3.21c-0.707,0.79-1.466,1.525-2.234,2.254c-0.257,0.243-3.767,2.461-3.641,1.776 c0.335-1.828,2.31-3.655,3.544-4.898c1.835-1.849-1.862,1.956-1.05,1.091c-0.508,0.395-1.015,0.788-1.522,1.183 c-2.008-0.513-2.705-1.243-2.092-2.19c-0.457-0.193-0.914-0.386-1.371-0.578c-0.328,0.871-0.728,1.7-1.145,2.531 c-0.62,1.238-4.406,3.866-3.55,1.079c0.577-1.88,1.687-3.707,2.732-5.365c-0.432-0.253-0.863-0.505-1.295-0.758 c-1.522,3.253-3.382,6.456-5.82,9.104c-0.553,0.6-4.986,4.088-4.255-0.784c0.201-1.337,0.949-2.581,1.619-3.729 c0.551-0.944,1.25-1.791,1.974-2.605c0.394-0.441,2.243-1.944,1.386-0.436c-1.058,1.863-3.002,3.444-4.676,4.723 c-2.249,1.716-5.183,3.079-4.252-1.311c1.006-4.749,5.503-8.842,9.717-10.936C35.949,0.95,35.188-0.343,34.325,0.086 L34.325,0.086z"/>\r
  <path d="M17.705,6.149c4.844,0.46,10.066,0.952,14.866-0.026c0.947-0.193,0.546-1.64-0.398-1.447 c-4.648,0.948-9.775,0.42-14.467-0.026C16.742,4.558,16.75,6.059,17.705,6.149L17.705,6.149z"/>\r
  <path d="M73.839,13.123c5.137,1.601,13.068-5.896,16.396-8.526c-0.393-0.303-0.785-0.605-1.178-0.909 c-2.965,4.024-5.973,8.018-9.006,11.989c-3.881,5.08-7.712,10.938-12.543,15.192c-0.728,0.641,0.338,1.697,1.061,1.061 c4.677-4.119,8.344-9.727,12.122-14.641c3.265-4.246,6.484-8.531,9.661-12.844C90.9,3.7,89.782,3.055,89.174,3.536 c-2.719,2.149-10.637,9.48-14.937,8.14C73.312,11.388,72.918,12.836,73.839,13.123L73.839,13.123z"/>\r
  <path d="M79.083,16.047c4.24-2.226,13.07-2.992,15.363-8.048c0.33-0.728-0.362-1.596-1.166-1.355 c-2.436,0.728-4.558,3.172-6.148,5.013c-2.701,3.128-1.733,7.558,2.788,4.679c2.242-1.428,3.884-4.233,5.197-6.472 c0.425-0.724-1.527-0.022-0.053,0.088c1.218,0.092,2.351-0.367,3.467-0.802c0.314-0.122,13.683-7.056,8.152-8.577 c-3.808-1.047-9.869,9.673-11.22,12.178c-1.656,3.071-1.266,7.479,2.846,4.199c0.989-0.79,9.202-9.808,4.883-10.704 c-0.347-0.071-0.651,0.048-0.847,0.345c-1.67,2.526-0.65,7.192,2.947,5.808c1.353-0.521,2.586-1.479,3.79-2.267 c1.241-0.813,5.406-3.459,3.909,0.065c-0.331,0.781-2.038,4.104-3.025,3.564c1.749,0.955,3.194,0.727,4.937,0.029 c0.887-0.355,0.5-1.807-0.398-1.447c-2.567,1.028-7.533-3.086-8.486,1.265c-0.478,2.181,2.471,2.936,3.933,2.329 c2.214-0.919,7.898-10.394,2.911-9.309c-1.693,0.368-3.09,1.28-4.537,2.207c-1.684,1.079-5.193,4.226-5.07,0.085 c0.105-3.545-1.487,1.916-2.311,3.142c-0.53,0.791-5.583,6.092-5.047,3.56c0.938-4.423,5.199-8.873,8.293-11.934 c0.264-0.261,2.646-1.719,1.65-0.61c-0.926,1.031-2.516,1.788-3.69,2.49c-1.163,0.695-5.667,3.901-7.067,2.852 c-0.322-0.241-0.846-0.06-1.026,0.269c-1.177,2.144-2.592,4.147-4.327,5.873c-2.763,1.215-3.564,1.003-2.408-0.636 c0.531-0.961,1.367-1.791,2.114-2.585c1.074-1.14,2.308-2.167,3.633-2.998c-0.211-0.655-0.499-0.646-0.865,0.026 c-0.697,0.575-1.428,1.104-2.191,1.587c-1.56,1.04-3.199,1.896-5.074,2.12c-2.245,0.268-4.637,1.64-6.612,2.677 C77.469,15.201,78.228,16.496,79.083,16.047L79.083,16.047z"/>\r
</svg>\r
`,W2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 633 402">\r
  <!-- Intact four-signature group traced from the user-provided crop. -->\r
  <path d="M595,0c0,.34,0,.67,0,1c-1.53,.12-1.53,.12-1.83,.15c-2.02,.19-2.02,.19-2.42,.23c-2.61,.23-4.51,.51-6.89,1.63c-.63,.34-1.25,.66-1.86,.99c-2.52,.5-4.69,.85-7,2c-.68,.34-1.34,.67-2,1c-2.81,.49-4.62,.72-6.94,2.44c-1.84,1.4-2.92,1.95-5.06,2.62c-2.49,.76-4.7,1.71-7,2.94c-1.79,.95-3.51,1.84-5.45,2.46c-2.57,.79-4.45,1.47-6.67,3.04C540,22,540,22,538.06,23c-2,.97-3.88,2.06-5.77,3.21c-1.08,.66-1.08,.66-1.29,.79c-.85,.51-1.67,1.01-2.5,1.5c-.85,.51-1.67,1.01-2.5,1.5c-1.68,.98-3.34,1.98-5,3c-1.33,1.01-2.66,2.01-4,3c-2.13,1.07-4.06,2.04-6,3.44c-.68,.53-1.34,1.04-2,1.56c-1.35,.98-2.68,1.98-4,3c-.53,.57-1.05,1.13-1.56,1.69C502,47,502,47,499,47c-.49-1.81-.93-3.61-1.25-5.46c-.36-2.23-.72-4.41-1.25-6.6c-.59-2.3-1.05-4.61-1.5-6.94c-.69-3.84-1.52-7.39-3-11c-1.57-.67-1.57-.67-3-1c-1.5,1.12-1.5,1.12-3,3c-.26,2.98-.13,5.33,.44,8.25C487,30,487,30,487.25,32.36c.4,4.27,.77,8.46,1.75,12.64c.17,.66,.34,1.3,.5,1.94c.17,.7,.34,1.38,.5,2.06c.27,1.02,.52,2.04,.75,3.06C491,55,491,55,489.81,56.63C488,58,488,58,482.06,63.94c-.7,.7-1.38,1.38-2.06,2.06c-.45,.44-.89,.87-1.33,1.29c-1.13,1.12-1.13,1.12-1.36,1.34c-.79,.77-1.56,1.55-2.31,2.37c-1,2-1,2-2.41,3.29c-.56,.45-1.11,.89-1.65,1.34c-.98,.79-1.96,1.58-2.94,2.37c-.14-6.67,.33-13.24,1.5-19.81c.17-.75,.34-1.47,.5-2.19c.33-1.67,.66-3.33,1-5c.54-2.17,1.06-4.31,1.5-6.5c.17-.85,.34-1.67,.5-2.5c.92-3.04,1.24-5,0-8c-1.56-.75-1.56-.75-3-1c-2.21,2.21-3.84,3.26-4.5,6.38c-.17,.89-.33,1.75-.5,2.62c-1.17,2.35-2.04,4.17-2.62,6.75c-.13,.77-.26,1.51-.38,2.25c-.68,0-1.34,0-2,0c-.71-2.84-2.18-4.74-4-7c-.68-.68-1.34-1.34-2-2c-.58-1.93-.87-2.87-2.34-4.32c-1.56-1.21-3.12-2.44-4.66-3.68c-2.96-2.96-6.87-4.37-11-5c-5.34,.22-8.24,2.24-12,6c.37,2.62,.37,2.62,1,5c2.1-.6,4.04-1,6.22-1.17c1.9-.01,1.9-.01,2.28-.02c2.28-.04,2.28-.04,4.5,.19c3.73,1.61,7.13,3.41,9.13,7.06c.73,1.62,.73,1.62,.87,1.94c.68,.68,1.34,1.34,2,2c.32,1,.66,2,1,3c1.79,2.23,2.92,3.7,3.63,6.5c.12,.85,.25,1.68,.37,2.5c.93,3.12,1.15,5.98,1.22,9.2c.01,1.68,.01,1.68,.02,2.01c.01,1.43,.03,2.85,.04,4.27c.01,1.49,.02,2.97,.03,4.46c.05,2.2,.09,4.41,.11,6.61c0,.71,0,1.41,.01,2.1c.1,4.02,.2,6.97-2.38,10.22C452,103,452,103,450.84,104.48c-1.37,1.74-2.74,3.42-4.28,5.02c-.92,.89-1.84,1.78-2.75,2.69c-1.09,1.09-1.09,1.09-1.31,1.31c-1.83,1.83-3.67,3.67-5.5,5.5c-2.39,2.61-4.31,4.68-7.56,6.19c-.83,.27-1.64,.54-2.44,.81c-2,1.25-2,1.25-4,2c-2.63-.75-2.63-.75-5-2c-2-2-2-2-2.5-3.87c-.17-.73-.33-1.43-.5-2.13c-1.57-3.03-2.48-5.61-3-9c0-1.02,0-2.01,0-3c-.09-7.19-.16-14.08,1.5-21.12c.17-.64,.34-1.26,.5-1.88c1.9-10.59,7.14-15.53,15.38-21.81c.55-.41,1.08-.8,1.62-1.19c-.34-1.36-.67-2.68-1-4c-1.83,.31-1.83,.31-2.19,.38C419.45,60.23,413.88,65.09,409,72c-2.25,4.8-5.6,7.78-9.71,10.99c-.88,.69-1.75,1.38-2.61,2.08c-1.22,.99-2.44,1.97-3.68,2.93c-1.88,1.25-3.68,2.52-5.44,3.94c-.85,.69-1.7,1.37-2.56,2.06c-3.04,2.28-6.09,4.55-9,7c-.68,.68-1.34,1.34-2,2c-2.21-3.32-2.31-6.34-2.37-10.2c0-.78,0-1.54,0-2.3c-.08-2.23-.1-4.42,.02-6.65c.62-3.27,.62-3.27,5.76-6.83c1.21-.64,2.4-1.33,3.59-2.02c.68-.68,1.34-1.34,2-2c2.12-1.06,4.03-2.02,5.94-3.44C391,68,391,68,393.44,66.5c3.26-1.91,6.53-3.73,9.56-6c2-1.5,2-1.5,3.29-2.29c1.24-.72,2.48-1.46,3.71-2.21c2-2,2-2,3.29-2.85c1.24-.72,2.47-1.43,3.71-2.15c-.34-1.7-.67-3.35-1-5c-1.32,.69-2.66,1.35-4,2c-2.61,.98-4.76,1.82-7,3.5c-2,1.5-2,1.5-4.62,2.56c-.81,.32-1.6,.63-2.38,.94c-2,2-2,2-3.87,3c-2.07,.97-4.12,1.93-6.13,3c-.68,.68-1.34,1.34-2,2c-2.58,1.02-4.81,1.86-7.06,3.5c-1.9,1.47-3.76,2.49-5.94,3.5c-.56-1.25-.56-1.25-1-3c1.47-5.8,1.81-12.21,0-18c-.68-.34-1.34-.67-2-1c-2,.69-2,.69-4,2c-1.53,2.26-2.12,4.35-2.56,7c-.14,1-.28,2-.44,3c-1.01,3.42-1.02,6.53-.87,10.06c.11,2.07,.06,3.85-.13,5.94c-1.44,1.87-2.35,2.77-4.56,3.56c-1.2,.37-1.2,.37-1.44,.44c-.68,.68-1.34,1.34-2,2c-2.07,.66-3.21,1.16-5,2.5c-.68,.51-1.34,1.01-2,1.5c-1.99,.66-3.14,1.1-4.87,2.38C340,90,340,90,337.56,91.5c-1.69,.99-3.38,1.99-5.06,3c-.85,.51-1.67,1.01-2.5,1.5c-2.42,1.42-4.75,2.82-7,4.5c-2,1.5-2,1.5-3.29,2.29c-1.24,.72-2.48,1.46-3.71,2.21c-.68,.68-1.34,1.34-2,2c-2.12,1.06-4.07,2.05-6,3.44c-.68,.53-1.34,1.04-2,1.56c-1.35,.98-2.68,1.98-4,3c-1.72,1.79-2.99,2.99-5.19,4.19c-.61,.27-1.21,.54-1.81,.81c.68,.68,1.34,1.34,2,2c3.08,1.91,5.39,2.38,9,2c.68-.68,1.34-1.34,2-2c2.15-1.08,4.07-2.05,6-3.5c.68-.51,1.34-1,2-1.5c2.13-1.06,4.02-2.02,5.94-3.44c.7-.53,1.38-1.04,2.06-1.56c2.4-1.44,4.76-2.82,7-4.5c.68-.51,1.34-1,2-1.5c1.67-1,3.33-2,5-3c1.33-1.01,2.66-2.01,4-3c2.13-1.06,4.02-2.02,5.94-3.44c.7-.53,1.38-1.04,2.06-1.56c1.67-1,3.33-2,5-3c2.77-2.2,3.38-3,7-3c0,1.02,0,2.01,0,3c.35,1.33,.69,2.66,1,4c0,1.67,0,3.33,0,5c.53,2.43,1.03,4.52,.88,7c-1.63,3.72-4.54,6.27-8.07,8.19C354,117,354,117,352,119c-2,2-2,2-3.55,2.31c-4.3,.31-6.91,1.23-10.45,3.69c.34,1.36,.67,2.68,1,4c2.49,.62,4.45,1.1,7,.63c.68-.22,1.34-.42,2-.63c3.85-.58,6.04-1.45,9-4c.68-.68,1.34-1.34,2-2c2.97-1.98,4.38-3,8-3c.12,.42,.25,.83,.37,1.24c.17,.56,.34,1.1,.51,1.64c.49,1.61,.49,1.61,1.12,3.12c.68,.68,1.34,1.34,2,2c1.57,1.82,3.1,3.51,5,5c2.9,1.14,5.44,1.07,8.5,.69c.85-.24,1.68-.46,2.5-.69c4.26-.99,6.8-2.39,9.77-5.62c.86-.96,1.75-1.9,2.65-2.82c.89-.88,1.78-1.76,2.66-2.64c.77-.77,.77-.77,.92-.92c1.77,4.89,4.12,9.46,8.88,12c.72,.34,1.42,.67,2.12,1c.77,.38,1.51,.75,2.25,1.13c.6,.29,1.17,.58,1.75,.87c-2,.32-4,.63-6,1c-2.05,.53-4.01,1-6.11,1.28c-4.65,.46-9.28,.97-13.89,1.72c-3.19,.67-6.32,1.16-9.56,1.5c-2.23,.22-4.33,.47-6.51,1c-1.93,.5-1.93,.5-3.61,.78c-.55,.08-1.09,.15-1.63,.22c-.62,.09-1.22,.17-1.83,.25c-4.65,.62-9.27,1.26-13.86,2.25c-2.5,.67-4.94,1.15-7.5,1.5c-1.17,.15-2.34,.32-3.5,.5c-2.09,.54-4.08,1.01-6.22,1.28c-2.98,.29-5.9,.5-8.81,1.22c-1.97,.5-1.97,.5-3.97,.78c-2.76,.3-5.48,.6-8.19,1.22c-1.5,.42-3.03,.75-4.56,1.06c-1.88,.37-1.88,.37-2.25,.44c-.34,1.02-.67,2.01-1,3c1.19,1.5,1.19,1.5,3,3c2.81,.31,5.41-.04,8.19-.44c2.99-.46,5.98-.78,9-1.06c2.37-.21,4.61-.45,6.92-1c1.89-.5,1.89-.5,3.45-.78c1.48-.23,2.96-.46,4.44-.72c1.32-.37,2.66-.71,4-1c2.7,0,5.25,.19,7.88-.47c2.12-.53,2.12-.53,4.52-.81c3.5-.3,6.96-.61,10.41-1.22c.75-.17,1.47-.33,2.19-.5c1.67-.33,3.33-.66,5-1c1.32-.37,2.66-.71,4-1c2.55,0,4.87,.02,7.38-.44c1.44-.31,2.89-.6,4.35-.81c1.76-.24,3.52-.48,5.27-.75c1.95-.55,3.63-1,5.66-.99c2.78,.08,4.78,.25,7.34-.95c2.86-1.52,2.86-1.52,9-2.06c3,0,3,0,5.38-.44c.89-.19,1.75-.37,2.62-.56c1.67-.33,3.33-.67,5-1c2.39-.53,4.8-.96,7.21-1.39c.82-.12,1.62-.24,2.42-.36c1.91-.3,1.91-.3,2.28-.36c2.09,.11,2.09,.11,3.77,1.56C451,143,451,143,452.44,143.56c.53,.15,1.04,.3,1.56,.44c3.05,1.83,5.31,2.24,8.78,2.22c.58-.01,1.15-.02,1.72-.03c3.01-.01,5.82-.04,8.76-.7c.59-.17,1.17-.33,1.74-.49c3.49,0,6.73-.18,10.17-.71c1.84-.29,3.67-.54,5.52-.79c1.1-.15,2.21-.32,3.31-.5c2.13-.55,4.17-1.02,6.36-1.32c2-.2,2-.2,2.39-.24c1.42-.15,2.83-.3,4.25-.44c-2,2-4,4-6,6c-1.39,1.46-2.79,2.83-4.35,4.09c-2.72,2.18-5.12,4.34-7.34,7.04c-.76,.96-1.53,1.92-2.31,2.87c-3.29,2.82-3.53,4.79-4,9c2.4,.86,3.52,1.23,5.88,.13C491,169,491,169,492.45,168.71c2.44-.33,4.32-.59,6.55-1.71c2-1,2-1,3.44-1.28c2.46-.35,4.36-.62,6.62-1.72c1.94-1,1.94-1,4.32-1.5c2.08-.4,3.93-.89,5.93-1.56c.92-.32,1.8-.63,2.69-.94c.34,.68,.67,1.34,1,2c-2.14,3.85-2.22,6.7-2,11c2.38-.37,2.38-.37,5-1c.68-.68,1.34-1.34,2-2c2.8-2.49,4.75-4.12,5.81-7.81c.07-.75,.13-1.47,.19-2.19c.68,0,1.34,0,2,0c.51,.64,1.01,1.26,1.5,1.88C539,164,539,164,541,166c1.02,.98,2.02,1.98,3,3c1,2,1,2,2.81,2.94c.75,.36,1.47,.71,2.19,1.06c2.26,1.9,3.19,3.05,6.19,2.88c1.81-.88,1.81-.88,2.56-2.25c.4-2.63,.54-4.19-.94-6.44c-.61-.75-1.21-1.47-1.81-2.19c-2.13-2.62-4.23-5.23-6.62-7.62C547,156,547,156,545.5,154.06c-1.48-2.03-2.97-4.06-4.5-6.06c-2-2-2-2-3.44-4.37c-.51-.89-1.03-1.76-1.56-2.63c-1.01-1.33-2.01-2.66-3-4c-.67-1.33-1.33-2.67-2-4c-1.01-1.33-2.01-2.66-3-4c-.68-2.04-1.12-3.16-2.44-4.94C524,122,524,122,522.94,120c-.67-1.43-1.36-2.84-2.06-4.25c-.3-.59-.59-1.17-.88-1.75c2.1-2.26,3.87-3.92,6.5-5.56c2.33-1.34,4.4-2.77,6.5-4.44c.68-.68,1.34-1.34,2-2c1.01-.65,2.01-1.32,3-2c2.1-2.17,4.01-4.11,6.63-5.62c.8-.47,1.59-.93,2.37-1.38c2-2,2-2,3.22-3c1.27-.99,2.54-1.98,3.78-3c2-2,2-2,3.44-3.22c2.27-1.87,4.48-3.7,6.56-5.78c.64-.64,1.26-1.26,1.88-1.87c.7-.71,1.41-1.42,2.12-2.13c1.74-1.8,3.47-3.57,5.41-5.15c3.2-2.56,5.88-5.18,8.44-8.38c.73-.93,1.47-1.86,2.21-2.79c.98-1.22,1.96-2.45,2.94-3.68c1.32-1.68,2.66-3.34,4-5c2-2,2-2,3.44-4.44c.5-.86,1.02-1.72,1.56-2.56c2-1.92,2.98-2.94,4.06-5.56c.32-.83,.63-1.64,.94-2.44c2-2,2-2,2.53-3.37c.43-1.57,.89-3.1,1.47-4.63c1.89-2.42,3.14-3.97,3.56-7c.12-1,.27-2,.44-3c.7-1.32,1.37-2.65,2-4c.53-3.22,.35-5.37-1.25-8.25c-2.48-2.48-4.59-3.65-8.11-3.95c-.81,.03-1.6,.05-2.39,.07C597.83-.09,596.42-.05,595,0Zm-6,11c7.16-.46,7.16-.46,10.06,1.13c1.15,2.29,1.02,3.91,.46,6.39c-.76,2.16-2.07,3.72-3.52,5.48c-.16,.48-.31,.96-.47,1.46c-.58,1.69-1.3,2.64-2.47,3.98c-1.31,1.57-2.2,2.83-3.12,4.69c-1.05,2.1-2.25,3.25-3.94,4.87c-.97,1.2-1.94,2.39-2.89,3.6c-1.23,1.55-2.48,3.07-3.73,4.59c-.41,.49-.81,.97-1.23,1.48c-1.62,1.87-3.4,3.58-5.15,5.33c-.78,.93-1.55,1.87-2.31,2.81c-2.41,2.91-4.99,5.56-7.69,8.19c-.2,.21-.2,.21-1.21,1.25c-3.55,3.63-7.39,6.8-11.33,10c-2.47,2.03-4.81,4.07-7.02,6.38c-1.59,1.63-3.09,2.86-5.06,4c-2.23,1.29-3.62,2.53-5.38,4.37c-1.32,1.02-2.65,2.02-4,3c-.66,.5-1.32,.99-2,1.5c-.66,.5-1.32,.99-2,1.5c-.64,.5-1.28,.99-1.94,1.5c-2.28,1.66-4.62,3.08-7.06,4.5c-2.54-2.99-3.33-5.17-4-9c-.33-.62-.66-1.24-1-1.87c-1.18-2.52-1.39-4.74-1.72-7.47c-.36-2.13-1.29-3.75-2.28-5.66c-.3-1.52-.5-3.04-.72-4.57C506,73,506,73,505,71.06c-1.67-3.44-2-7.26-2-11.06c1.17-1.18,1.17-1.18,2.75-2.44c.28-.22,.28-.22,1.67-1.33c1.84-1.43,3.71-2.84,5.58-4.23c.81-.67,1.63-1.33,2.44-2c1.68-1.36,3.38-2.53,5.25-3.62C523,45,523,45,525,43c1.23-.75,2.47-1.49,3.71-2.21C530,40,530,40,532,38.5c2.24-1.68,4.6-3.06,7-4.5c.66-.52,1.32-1.03,2-1.56c2.23-1.6,4.46-2.44,7-3.44c.66-.66,1.32-1.32,2-2c.78-.31,1.57-.62,2.38-.94C555,25,555,25,557,23.5c2.24-1.68,4.39-2.52,7-3.5c.32-.16,.32-.16,1.94-1c3.1-1.5,6.36-2.46,9.64-3.5c2.3-.74,4.35-1.46,6.48-2.62c2.41-1.09,4.32-1.03,6.94-.88c0-.33,0-.66,0-1ZM493,69c1.66,2.88,2.27,5.32,2.71,8.55C496,79,496,79,497.13,81.19c.87,1.81,.87,1.81,.5,3.56c-.21,.41-.42,.83-.63,1.25c-.99,0-1.98,0-3,0c-.1,.41-.21,.83-.31,1.25C493,89,493,89,491.56,90.88C490,93,490,93,489,95.5c-1.03,2.57-2.31,4.32-4,6.5c-.33,.66-.66,1.32-1,2c-1.12,2.25-2.42,4.05-4,6c-.31,.39-.62,.78-.94,1.18c-1,1.13-1,1.13-3.06,2.82c-2.12,.13-2.12,.13-4-1c-.9-2.09-1.5-3.82-2-6c-.19-.78-.37-1.57-.56-2.37c-.15-.87-.29-1.74-.44-2.63c-.06-.33-.06-.33-.39-1.98c-.94-5.55-.94-5.55,.52-7.64c.61-.46,1.23-.91,1.87-1.38c.79-.95,1.56-1.91,2.31-2.87c2.18-2.66,4.54-4.71,7.21-6.84c2.04-1.78,3.64-3.83,5.32-5.94c1.52-1.76,3.25-3.03,5.16-4.35c.66-.66,1.32-1.32,2-2ZM401,91c.7,2.18,1.11,3.58,.52,5.82c-.79,3.32-.49,6.55-.36,9.94C401,109,401,109,399,111c-.33,.83-.66,1.65-1,2.5c-1,2.5-1,2.5-3,4.5c-.43,.8-.87,1.61-1.31,2.44c-2.11,3.6-5.01,4.8-8.75,6.5c-1.94,.06-1.94,.06-4-1.56c-3.91-4.51-5.45-8.52-5.94-14.38c1.24-.72,2.47-1.43,3.71-2.15C380,108,380,108,382,106c1.32-1.01,2.66-2.01,4-3c.66-.49,1.32-.99,2-1.5c1.31-.98,2.62-1.96,3.94-2.94c3.16-2.39,6.25-4.75,9.06-7.56Zm99,5c2,1,2,1,3,3.75c.16,.54,.32,1.07,.49,1.63c.47,1.48,1.05,2.93,1.64,4.37C506,108,506,108,506,110c-.78,.12-1.57,.25-2.37,.38C501,111,501,111,499,113c-1.37,.56-1.37,.56-2.87,1c-1.94,.59-3.55,1.21-5.38,2.13C489,117,489,117,487,117c.58-.72,1.16-1.44,1.75-2.19c.36-.45,.72-.91,1.1-1.38c.75-.93,1.5-1.85,2.27-2.77c1.82-2.19,3.01-3.98,3.88-6.66c.25-.32,.25-.32,1.5-1.94c1.51-2.08,2.05-3.55,2.5-6.06Zm-42,13c2,1,2,1,2.81,2.75c2.56,4.85,6,7.52,11.19,9.25c1.34,.65,2.68,1.31,4,2c-.46,.05-.92,.1-1.39,.15c-3.65,.44-6.34,1.11-9.61,2.85c-1.67,.33-3.33,.67-5,1c-2.31,1.06-2.31,1.06-4,2c-1-3.35-1.22-6.59-1.25-10.06c-.01-.27-.01-.27-.06-1.61c-.03-2.7,.06-4.03,1.83-6.14c.49-.39,.98-.78,1.48-1.19c0-.33,0-.66,0-1Zm51,11c1.31,.19,1.31,.19,3,1c2.07,2.95,3.34,5.42,4,9c-.45,.06-.89,.12-1.36,.18c-4.19,.59-8.36,1.19-12.45,2.32c-2.71,.62-5.43,.92-8.19,1.22c-2,.28-2,.28-3.98,.78c-2.12,.52-4.16,.78-6.33,1c-2.84,.29-5.63,.65-8.44,1.13c-2.94,.44-5.36,.16-8.25-.63c1.82-1.82,4.59-2.23,7-3c2.9-.94,5.75-1.89,8.56-3.06c2.44-.94,2.44-.94,5-1.44c2.48-.51,4.2-1.35,6.44-2.5c1.51-.53,3.03-1.01,4.56-1.5c1.44-.5,1.44-.5,3.5-1.56c2.28-1.1,4.45-1.53,6.94-1.94c0-.33,0-.66,0-1Zm-66,6c1.06,1.87,1.06,1.87,2,4c-.33,.66-.66,1.32-1,2c-1.93,.38-1.93,.38-4.31,.56c-3.01,.25-5.78,.63-8.69,1.44c1.91-1.91,4.63-2.83,7.06-3.94c2.04-1.11,3.39-2.35,4.94-4.06Zm79,14c2.22,2.22,2.93,4.08,4,7c-.45,.06-.45,.06-2.75,.38c-2.74,.45-4.8,1.28-7.25,2.62c-1.66,.68-3.33,1.35-5,2c2.97-3.83,6.04-7.04,9.86-10.02c.38-.32,.75-.65,1.14-.98c0-.33,0-.66,0-1Z"/>\r
  <path d="M106.31,39.81c-2.98,.03-4.22,1.01-6.8,1.44c-2.77,.29-5.05,.53-7.57,1.75C90,44,90,44,88.57,44.25c-2.76,.33-4.3,.56-6.63,2.19c-1.62,1.3-1.62,1.3-1.94,1.56c-2.69,1.07-4.94,1.95-7.31,3.63c-.58,.46-1.13,.92-1.69,1.37c-.65-2.75-1.94-4.12-4-6c-.66,.32-1.3,.63-1.94,.94c-2.32,2.32-2.32,2.32-2.68,6.62c-.04,.81-.07,1.6-.11,2.38c-.33,2.49-.33,2.49-3.6,5.14c-3.24,2.56-5.94,5.22-8.51,8.45c-.97,1.23-.97,1.23-1.16,1.47c-2.12,2.48-3.8,4.52-5.06,7.56c-.32,.83-.63,1.64-.94,2.44c-1.79,2.29-2.92,3.64-3.56,6.5c-.15,.85-.3,1.68-.44,2.5c-1.02,1.82-1.02,1.82-2,4c-.59,6.53-.94,14.49,2.31,20.38c1.97,1.89,2.95,2.54,5.69,2.62c5.27-2.87,5.27-2.87,10.13-14.75c.29-.76,.58-1.51,.87-2.25c.89,.3,1.76,.59,2.63,.88c1.12,.37,2.24,.75,3.37,1.12c2.01,.64,4.02,1.27,6,2c2.27,1.17,3.98,2,6.5,2.5c2.5,.5,2.5,.5,4.63,1.5c1.87,1,1.87,1,3.3,1.5c2.54,.81,5.07,1.59,7.57,2.5c3.3,1.65,6.49,2.89,10,4c3.48,1.1,6.79,2.22,10,4c1,1,1,1,1.24,3.4c.02,1.01,.05,1.99,.07,2.98c.12,2.96,.12,2.96-.31,5.62c-1.79,1.76-3.32,2.72-5.63,3.66c-1.49,.4-2.93,.79-4.37,1.34c-.68,.68-1.34,1.34-2,2c-2.79,.51-4.67,.76-7,2.44c-2,1.56-2,1.56-4.5,2.62c-.85,.32-1.67,.63-2.5,.94c-1.33,.68-2.66,1.35-4,2c-2.47,.54-3.88,.91-5.94,2.44C73,152,73,152,70.56,153.06c-3.25,1.19-6.46,2.39-9.56,3.94c-.68,.34-1.34,.67-2,1c-1.67,.67-3.33,1.33-5,2c-1.33,.68-2.66,1.35-4,2c-2.58,0-2.58,0-7,2c-2.3,1.78-4.18,3.17-6.94,4.06c-1.92,.59-3.74,1.21-5.62,1.94c-.83,.34-1.64,.67-2.44,1c-.85,.34-1.67,.67-2.5,1c-.85,.34-1.67,.67-2.5,1c-3.63,1.36-6.74,2.95-10,5c.34,1.36,.67,2.68,1,4c1.67,.32,3.33,.66,5,1c4.67,1.45,9.59,1.44,14.38,.56c2.57-.55,5.06-.82,7.68-1.06c2.41-.21,4.69-.44,7.04-1c1.9-.5,1.9-.5,3.58-.78c.55-.08,1.09-.15,1.63-.22c1.23-.17,2.46-.34,3.69-.5c3.5-.42,6.83-.86,10.19-2c2.28-.81,4.46-1.47,6.81-2c3.8-.7,7.39-1.62,11-3c1.33-.68,2.66-1.35,4-2c2.49-.5,4.69-.86,7-1.94c2-1.06,2-1.06,4.44-2.06c.87-.34,1.71-.67,2.56-1c2.15-.88,4.28-1.78,6.51-2.46c2.55-.78,4.37-1.45,6.55-3.04c.66-.51,1.3-1,1.94-1.5c2.59-1.04,4.8-1.85,7.06-3.5c.66-.51,1.3-1,1.94-1.5c1.33-.67,2.67-1.33,4-2c4.04-2.85,6.64-5.12,8-10c-.78-2.91-1.9-4.85-3.62-7.31c-.47-.58-.93-1.13-1.38-1.69c1.07-2.9,2.45-4.49,4.81-6.37c3.21-2.55,5.7-5.4,8.19-8.63c1.88-2.53,3.72-4.82,6-7c.55,4.03,1.14,8.02,2,12c.81,3.04,1.32,6.03,1.75,9.14c.72,5.33,1.44,10.63,2.75,15.86c.17,.68,.34,1.34,.5,2c.7,3.83,1.72,7.33,3,11c1.7,.34,3.35,.67,5,1c1.27-2.09,2.11-3.34,1.69-5.81c-.69-2.19-.69-2.19-.95-3.86c-.23-1.78-.47-3.56-.74-5.33c-.35-1.33-.69-2.66-1-4c.07-2.75,.24-4.52-1-7c-.34-.68-.67-1.34-1-2c0-1.67,0-3.33,0-5c-1.04-1.95-1.98-3.43-2.06-5.66c.09-2.77,.34-4.75-.88-7.28C161,114,161,114,160.57,112.12c-.6-3.95-1-6.69,1.43-10.12c2.13,2.13,3.55,4.39,5,7c.65,1.34,1.32,2.68,2,4c.68,.68,1.34,1.34,2,2c1.02,2.58,1.86,4.81,3.5,7.06c.51,.66,1.01,1.3,1.5,1.94c1.24,2.49,2.01,4.01,4,6c.68,.68,1.34,1.34,2,2c.28,.7,.54,1.38,.81,2.06C184,136,184,136,186.44,136.94c2.56,.06,2.56,.06,4.06-1.06c1.5-1.88,1.5-1.88,2.72-3.06c1.99-1.87,3.59-3.47,4.91-5.88c.29-.66,.58-1.3,.87-1.94c1.85-2.31,3.15-4.19,4-7c.65-2.17,1.2-3.27,2.56-5.19C207,111,207,111,207.69,109.25c.1-.42,.21-.84,.31-1.25c1.03,1.31,2.02,2.65,3,4c.65,1.34,1.32,2.67,2,4c3.33,4.81,6.89,7.91,12.56,9.59c.49,.14,.96,.27,1.44,.41c2.73,.99,3.63,1.12,6.44,.19c.87-.41,1.71-.8,2.56-1.19c3.48-1.27,6.14-2.64,9-5c.68-.68,1.34-1.34,2-2c1.55-1.42,2.8-2.43,3.5-4.44c.17-.53,.34-1.04,.5-1.56c2.28-2.57,3.28-4.52,3.81-7.87c.46-5.1-.41-8.45-3.68-12.38c-3.03-2.49-5.18-3.86-9.13-3.81c-1,.04-2,.06-3,.06c-3.96-1.15-6.99-.78-11,0c-3.11,.82-5.77,1.09-9,1c.31-1.75,.31-1.75,1-4c2.8-3.5,3.5-5.62,4-10c-2.48-.89-3.62-1.15-6.12-.19c-3.19,2.02-6.17,5.05-7.38,8.69c-.5,1.5-.5,1.5-1.94,3.44c-1.49,1.97-2.55,3.81-3.56,6.06c-.6,2.06-1.13,3.17-2.44,4.94C201,100,201,100,199.94,102c-.32,.68-.63,1.34-.94,2c-.68,1.32-1.35,2.66-2,4c-.63,1.68-1.3,3.35-2,5c-1.56,2.06-2.87,3.48-3.5,6c-.62,2.5-.62,2.5-3.5,6c-1.71-1.56-2.93-2.87-4-4.94c-.34-.7-.67-1.38-1-2.06c-1.02-1.32-2.02-2.65-3-4c-1.03-2.58-1.83-4.77-3.5-7c-1.5-2-1.5-2-2.56-4.5c-.32-.85-.63-1.67-.94-2.5c-.7-1.32-1.37-2.65-2-4c-.29-1.67-.63-3.34-1-5c-1.87-2.42-3.15-3.97-3.56-7c-.13-1.44-.13-1.44-.44-3c-1.13-2.15-1.97-3.8-2.34-6.22c-.22-3.22-.25-5.95-1.69-8.87c-.33-.65-.65-1.28-.97-1.91c0-2.96,.33-5.3-.94-8c-1.06-2-1.06-2-1.35-3.44c-.44-3.2-.87-5.81-2.71-8.56c-1.62-.75-1.62-.75-3-1c-1.98,1.5-1.98,1.5-3.09,2.61c-1.37,2.1-1.37,2.1-1.31,7.23c.03,.74,.06,1.45,.09,2.16c.04,3.46,.03,6.81,.83,10.19C150,67,150,67,150.06,69.44c-.08,3.3-.31,6.46,.44,9.7c.63,2.32,.63,2.32,.5,6.86c-1.01,.3-2.01,.65-3,1c-2.2,1.17-3.98,2-6.44,2.5c-7.85,1.53-17.88,6.47-22.75,13.13c-.27,.46-.54,.92-.81,1.37c-2,2-2,2-2.62,4.63c-.32,1.98-.32,1.98-.38,2.37c-3.29,0-5.04-.63-8-2c-2.36-1.84-3.66-2.93-6.62-3.56c-.81-.15-1.6-.3-2.38-.44c-2-2-2-2-4.37-2.5c-.9-.17-1.76-.33-2.63-.5c-1.81-.94-3.42-1.9-5.44-2.25c-1.55-.19-3.04-.38-4.56-.75c-2.45-1.84-3.97-3.15-7-3.56c-2.04-.25-3.17-.52-5.06-1.44C67,93,67,93,64.25,92.38c-1.88-.32-1.88-.32-2.25-.38c1.45-.92,2.84-1.87,4.17-2.95c1.97-1.63,3.74-3,6.02-4.17c.61-.3,1.21-.59,1.81-.88c.68-.68,1.34-1.34,2-2c2.37-1.14,4.41-2.26,6.44-3.94c1.27-1.06,2.52-2.03,3.92-2.92c1.22-.7,2.43-1.42,3.64-2.14c.68-.68,1.34-1.34,2-2c2.89-1.64,5.2-3.09,7.5-5.5c.81-.85,1.64-1.69,2.5-2.5c3.77-2.17,6.2-4.13,8.87-7.52c.94-1.24,.94-1.24,1.13-1.48c1.42-1.77,2.7-3.43,3.75-5.44c.39-2.45,.03-4.21-.75-6.56c-2.17-1.41-3.75-1.98-6.32-2.23c-1.98,.04-1.98,.04-2.37,.04ZM99,47c1.98,.33,3.96,.66,6,1c0,3.19-.24,4.4-2,7c-2.37,1.06-2.37,1.06-5,2c-1.35,.97-2.69,1.97-4,3c-2.5,1.54-5.03,3.02-7.56,4.5C84,66,84,66,81.94,67.56C80.02,68.98,78.13,69.94,76,71c-1.34,.99-2.67,1.99-4,3c-.87,.53-1.74,1.05-2.62,1.56C67,77,67,77,65,79c-.66,0-1.32,0-2,0c.85-10.27,.85-10.27,3-14c1.88-1.12,1.88-1.12,4-2c1.78-1.27,3.5-2.59,5.19-3.98C79.48,55.51,83.81,53,89,51c.64-.35,1.28-.7,1.94-1.06C93.62,48.72,96.08,48.4,99,48c0-.33,0-.66,0-1ZM57,73c0,4.95-.69,8.66-3,13c-.06,.35-.06,.35-.37,2.13c-.21,.61-.42,1.23-.63,1.87c-1.33,.67-2.67,1.33-4,2c-.87,1.88-.87,1.88-1,4c.35,.64,.7,1.28,1.06,1.94C50,100,50,100,49.13,102.75c-.38,.74-.75,1.49-1.13,2.25c-.99,0-1.98,0-3,0c-1.48-4.98-1.45-8.42,1-13c0-.99,0-1.98,0-3c1.97-4.54,4.43-8.57,8-12c1.02-1.32,2.02-2.65,3-4ZM227,96c1.42-.03,2.83-.05,4.25-.06c.79-.01,1.58-.03,2.39-.04c3.81,.16,7.15,1.03,10.36,3.1c2.05,2.62,3,4.15,3,7.5c-1.7,4.25-4.43,6.72-8.5,8.75c-.82,.25-1.65,.5-2.5,.75c-.8,.25-1.61,.5-2.44,.75c-3.33,.33-5.65-.07-8.56-1.75c-4.57-4.17-6.67-9.03-8-15c3.33-1.43,6.4-2.38,10-3c0-.33,0-.66,0-1Zm-84,2c0,3.94-1.21,5.96-3.56,9.06C138,109,138,109,137.5,110.5c-.5,1.5-.5,1.5-1.94,3.38c-1.68,2.28-2.6,4.47-3.56,7.12c-2.13,0-3.98-.07-6.06-.37c-.26-.04-.26-.04-1.54-.22C123,120,123,120,121,118c.23-.36,.23-.36,1.38-2.19c1.1-1.81,1.76-3.25,2.43-5.31c3.08-6.47,9.89-9.01,16.19-11.5c.66-.33,1.32-.66,2-1Zm-16,37c.99,.33,1.98,.66,3,1c.63,2.37,.63,2.37,1,5c-3.3,3.3-6.15,5.25-10.63,6.47C119,148,119,148,117,150c-1.65,.71-3.32,1.37-5,2c-2.38,.93-4.71,1.86-7,3c-3.25,1.63-6.6,2.89-10.06,4c-1.8,.58-3.31,1.19-5,2.06c-2.28,1.11-4.46,1.44-6.94,1.94c-.64,.33-1.28,.66-1.94,1c-1.88,.91-3.09,1.22-5.12,1.5c-2.77,.47-3.76,.94-5.94,2.5c-.99,0-1.98,0-3,0c-1.67,.31-3.34,.64-5,1c-1.67,.33-3.33,.67-5,1c-.91,.21-1.81,.41-2.75,.63c-.74,.12-1.48,.24-2.25,.37c-.33-.33-.66-.66-1-1c.45-.13,.45-.13,2.75-.81c2.19-.72,3.43-1.33,5.31-2.75c2.32-1.72,4.13-1.95,6.94-2.44c1.35-.63,2.68-1.3,4-2c.83-.31,1.65-.62,2.5-.94C75,160,75,160,77,158.44c2.35-1.69,4.17-1.95,7-2.44c1.35-.63,2.68-1.3,4-2c1.67-.67,3.33-1.33,5-2c.66-.33,1.32-.66,2-1c2-1,2-1,4.5-1.94c2.5-1.06,2.5-1.06,4.44-2.56c2.56-1.86,5.06-2.58,8.06-3.5c2.7-.99,5.03-2.02,7.5-3.5c2.48-1.49,4.8-2.5,7.5-3.5c0-.33,0-.66,0-1ZM48,171l1,0l0,1l-1,0l0-1Z"/>\r
  <path d="M580.51,132.8c-2.87,.38-4.1,2.56-4.51,5.2c.77,2.19,1.35,3.57,3.31,4.88c1.69,.12,1.69,.12,4.32-.57C586,141,586,141,586.94,139.13c.07-2.58-.62-3.95-1.94-6.13c-1.5-.07-2.99-.13-4.49-.2Z"/>\r
  <path d="M108,181c0,6.33,0,12.67,0,19c4.8,0,7.09,.34,11-2c.94-2.5,.94-2.5,1-5c-.68-.68-1.34-1.34-2-2c0-.68,0-1.34,0-2c.21-.64,.42-1.26,.63-1.87C119,185,119,185,117,181c-3.06,0-6.03,0-9,0Zm3,2c1.65,0,3.3,0,5,0c.33,1.32,.66,2.64,1,4c-1.98,.66-3.96,1.32-6,2c0-1.98,0-3.96,0-6Zm0,8c1.65,0,3.3,0,5,0c.17,.83,.17,.83,1,5c-1.87,1.06-1.87,1.06-4,2c-.66-.33-1.32-.66-2-1c0-1.98,0-3.96,0-6Z"/>\r
  <path d="M413,181c-.02,1.83-.04,3.66-.05,5.49c0,.77-.01,1.51-.01,2.26c-.01,.75-.02,1.48-.03,2.21c0,.73,0,1.44-.01,2.15c-.02,2.8,.34,5.19,1.1,7.89c.59-1.61,1.02-3.13,1.32-4.82c.08-.64,.16-1.25,.24-1.87c.09-.64,.17-1.26,.26-1.88c.06-.49,.12-.96,.18-1.43c1.02-.34,2.01-.67,3-1c.68,.68,1.34,1.34,2,2c0,2.67,0,5.33,0,8c1.02,.34,2.01,.67,3,1c.23-3.36,.36-6.64,0-10c-1.14-1.99-2.08-2.68-4-4c-1.7,.68-3.35,1.34-5,2c0-2.38,0-4.69,0-7c-.68-.34-1.34-.67-2-1Z"/>\r
  <path d="M470,181c-.34,.34-.67,.67-1,1c-.1,1.41-.1,1.41-.06,3.06c.02,1,.04,1.97,.06,2.94c-2.93,0-5.2,.14-8,1c-1.81,2.31-2.02,3.58-1.87,6.5c1.09,3.13,2.39,4.34,4.87,6.5c2.32-1.41,3.42-2.12,6.14-1.56c.63,.19,1.25,.38,1.86,.56c.04-2.1,.07-4.2,.1-6.3c.01-.88,.02-1.73,.03-2.57c.01-.87,.03-1.71,.05-2.56c0-.83,.01-1.63,.02-2.44c.01-.76,.02-1.51,.03-2.25C472,183,472,183,470,181Zm-6,9c1.65,.33,3.3,.66,5,1c0,2.31,0,4.62,0,7c-1.65,.33-3.3,.66-5,1c-1.13-1.69-1.13-1.69-2-4c.88-2.75,.88-2.75,2-5Z"/>\r
  <path d="M398,182c-.34,1.02-.67,2.01-1,3c2.04,0,4.02,0,6,0c0,5,0,10,0,15c.68,.34,1.34,.67,2,1c2.03-4.05,1.38-9.68,.5-14.06c-.17-.66-.33-1.3-.5-1.94c1.7,0,3.35,0,5,0c.34-.68,.67-1.34,1-2c-1.75-.56-1.75-.56-4-1c-2.65,.68-3.98,1-6.75,.56c-.76-.19-1.51-.37-2.25-.56Z"/>\r
  <path d="M453.69,181.94c-2.66-.05-4.07,.19-6.69,1.06c0,6,0,12,0,18c3.4,0,6.7,0,10,0c.34-.68,.67-1.34,1-2c-2.72,0-5.36,0-8,0c0-2.04,0-4.02,0-6c2.04,0,4.02,0,6,0c.34-1.02,.67-2.01,1-3c-2.38,0-4.69,0-7,0c0-1.7,0-3.35,0-5c2.04,0,4.02,0,6,0c.34-1.02,.67-2.01,1-3c-1.19-.03-1.19-.03-1.43-.04c-.64,0-1.26-.01-1.88-.02Z"/>\r
  <path d="M131,186c-2.83-.28-4.45-.27-7,1c-1.19,2.25-1.19,2.25-2,5c.2,2.78,.69,4.49,2.13,6.88c2.59,1.55,2.59,1.55,8.87,.12c1.33-2.75,2.03-4.55,1.81-7.62c-.9-2.65-1.5-3.81-3.81-5.38Zm-4,2c2.06,.44,2.06,.44,4,1c1.07,4.38,1.07,4.38,.81,6.75c-.81,1.25-.81,1.25-2.87,1.94c-.64,.1-1.28,.2-1.94,.31c-1.59-2.52-2.04-3.68-1.69-6.69C126,189,126,189,127,188Z"/>\r
  <path d="M138,186c-.34,.34-.67,.67-1,1c.37,1.32,.69,2.66,1,4c-.58,2.33-1.03,3.78-.69,6.19C138,199,138,199,140,200c-.19-4.42-.56-8.16,2-12c1.36,.34,2.68,.67,4,1c0,3.4,0,6.7,0,10c1.02,.34,2.01,.67,3,1c.06-1.25,.11-2.51,.15-3.76c.01-.53,.02-1.04,.04-1.55c.11-3.18,.34-4.97-1.57-7.56C146,186,146,186,143.94,186.31C142,187,142,187,140,187c-.68-.34-1.34-.67-2-1Z"/>\r
  <path d="M161,186c-3.56-.35-5.97-.42-8.19,2.63c-1.13,3.3-.95,6.07,.19,9.37c1.75,1.5,1.75,1.5,4,2c3.35-.32,4.59-.59,7-3c1.07-2.04,.98-3.16,.75-5.5c-.83-2.76-1.37-3.88-3.75-5.5Zm-4,2c2.06,.44,2.06,.44,4,1c1.07,4.38,1.07,4.38,.81,6.75c-.81,1.25-.81,1.25-2.87,1.94c-.64,.1-1.28,.2-1.94,.31c-1.59-2.52-2.04-3.68-1.69-6.69C156,189,156,189,157,188Z"/>\r
  <path d="M432.94,187.56C430,188,430,188,428,190c-.83,1.77-1.01,2.87-.88,4.82c.11,.64,.21,1.25,.32,1.87c.18,1.1,.36,2.21,.56,3.31c2.62,1,2.62,1,9,1c.34-.68,.67-1.34,1-2c-2.38,0-4.69,0-7,0c-.68-1.36-1.34-2.68-2-4c3.06,0,6.03,0,9,0c.34-.68,.67-1.34,1-2c-1.06-2.62-1.06-2.62-1.91-3.95c-1.4-1.35-2.22-1.44-4.15-1.49ZM431,190c1.65,.33,3.3,.66,5,1c-.33,.66-.66,1.32-1,2c-1.98,0-3.96,0-6,0c.66-.99,1.32-1.98,2-3Z"/>\r
  <path d="M480.94,187.81C478,188,478,188,476,190c-.83,1.77-1.01,2.87-.88,4.82c.11,.64,.21,1.25,.32,1.87c.18,1.1,.36,2.21,.56,3.31c2.31,.91,3.1,.98,5.69,.56c.78-.19,1.55-.37,2.31-.56c0,1.02,0,2.01,0,3c-.68,.68-1.34,1.34-2,2c-.89-.13-1.76-.25-2.62-.37c-.81-.22-1.6-.42-2.38-.63c0,1.02,0,2.01,0,3c3.33,.23,5.13,.41,8.19-1.03c2.26-2.46,2.26-2.46,2.16-7.57c-.03-.71-.07-1.4-.1-2.09c-.06-2.44-.13-4.87-.25-7.31c-2.1-.73-3.84-1.16-6.06-1.19ZM479,190c1.65,.33,3.3,.66,5,1c.69,2.31,.69,2.31,1,5c-1.19,1.88-1.19,1.88-3,3c-2.19-.31-2.19-.31-4-1c-1.23-4.55-1.23-4.55-.06-6.81c.35-.39,.7-.79,1.06-1.19Z"/>\r
  <path d="M495.88,187.63c-4.02,.52-4.02,.52-5.88,6.37c.15,3.2,.56,4.52,2.75,6.88c2.25,1.12,2.25,1.12,4.94,.93C500,201,500,201,501,199c-2.38,0-4.69,0-7,0c-.68-1.36-1.34-2.68-2-4c3.06,0,6.03,0,9,0c.34-.68,.67-1.34,1-2c-1.06-2.62-1.06-2.62-1.9-3.95c-1.43-1.37-2.27-1.41-4.22-1.42ZM494,190c1.65,.33,3.3,.66,5,1c-.33,.66-.66,1.32-1,2c-1.65,0-3.3,0-5,0c.33-.99,.66-1.98,1-3Z"/>\r
  <path d="M238,308c1.07-2.92,1.78-4.78,4-7c.48-.87,.96-1.75,1.44-2.62c.52-.8,1.04-1.59,1.56-2.38c1,0,2,0,3,0c.66,1.81,1,3.05,1,5c-1.19,.76-2.39,1.52-3.63,2.21c-1.91,1.1-3.61,2.46-5.37,3.79c-.67,.33-1.33,.67-2,1ZM182,196.06c-2.36-.07-3.23,.43-5,1.94c.38,1.88,.38,1.88,1,4c2,2,2,2,3.31,4.25c1.23,2.11,2.62,3.95,4.19,5.81c1.42,1.67,2.79,3.32,4.13,5.07c1.44,1.96,2.88,3.93,4.37,5.87c.68,.68,1.34,1.34,2,2c.65,1.34,1.32,2.68,2,4c2,1,2,1,3.44,3.31c1.36,2.38,2.85,4.55,4.56,6.69c1.75,1.5,1.75,1.5,3,3c-.12,1.94-.12,1.94-1,4c-1.02,1.32-2.02,2.65-3,4c-.15,.89-.29,1.76-.44,2.63c-.56,2.37-.56,2.37-2.62,3.68c-.66,.24-1.3,.46-1.94,.69c.34,1.7,.67,3.35,1,5c.6,.21,1.17,.42,1.75,.63c2.87,.47,3.86-.01,6.25-1.63c2.22-2.3,3.16-4.15,3.69-7.25c.26-2.3,.26-2.3,.31-2.75c2.75,1.04,3.88,1.81,5.5,4.31c1.53,2.83,3.4,5.26,5.5,7.69c2,2,2,2,3.44,4.38c1.37,2.34,2.87,4.49,4.56,6.62c2,2,2,2,3.44,4.38c1.37,2.34,2.87,4.49,4.56,6.62c.68,.68,1.34,1.34,2,2c-.68,.99-1.34,1.99-2,3c-.99,1.68-1.97,3.35-3,5c-1.31,1.74-2.65,3.43-3.79,5.29c-1.27,2.19-2.4,3.9-4.21,5.71c-.98-1.35-1.98-2.68-3-4c-1.02-.98-2.02-1.98-3-3c-1.27-2.63-2.56-4.77-4.44-7c-1.95-2.27-3.79-4.58-5.56-7c-2.15-3.17-4.54-5.45-7.52-7.82c-1.24-.99-1.24-.99-1.48-1.18c-2.13-1.88-2.13-1.88-4-3c-2.09,.13-2.09,.13-6.62,2.19c-2.39,1.82-2.8,2.31-3.69,5c-.58,2.35-.58,2.35-.69,2.81c-.68,0-1.34,0-2,0c-.68-.68-1.34-1.34-2-2c-1.57-2.61-2.84-4.84-5-7c-2.23-.97-3.47-1-6-1c-2,2-2,2-2.56,3.88c-.15,.72-.3,1.42-.44,2.12c-.48,1.81-.94,3.59-1.21,5.45c-.46,3.21-1.14,5.69-2.79,8.55c-.68,0-1.34,0-2,0c-.56-1.25-.56-1.25-1-3c.59-2.25,1.01-4.21,1.13-6.55c0-.96,0-1.9,0-2.84c0-1.05,.01-2.1,.01-3.15c-.01-1.63-.02-3.27-.01-4.9c.02-4.9,.09-9.77-.64-14.63C164,255,164,255,164,252c.06-3.42,.29-6.78-.5-10.12c-.17-.64-.33-1.26-.5-1.88c.09-3.93-.06-6.86-1.43-10.56c-.19-.49-.38-.96-.57-1.44c-1.18-3.09-2.4-6.1-4-9c-.68-.68-1.34-1.34-2-2c-2.4-2.78-3.84-4.86-7.62-5.31c-.81,.1-1.6,.21-2.38,.31c-3.22,0-4.3,.37-7,2c-1.72,1.77-1.72,1.77-2.06,2.13C134,218,134,218,131,218c-1.85-1.85-3.02-3.01-5.44-4.12c-4.86-1.66-9.7-3.09-14.62-1c-.66,.38-1.3,.75-1.94,1.12c-2.6,.95-4.61,1.65-6.69,3.5c-1.09,1.25-1.09,1.25-1.31,1.5c-2,2-2,2-3,3.88c-.34,.72-.67,1.42-1,2.12c-1.33,2.34-2.14,4.36-2.56,7c-.14,1-.29,2-.44,3c-1.03,3.43-1.08,6.54-1.04,10.1c.02,.64,.03,1.27,.04,1.9c0,2.67,.31,4.46,1,7c.56,1.96,.98,3.86,1.21,5.89c.32,2.99,.53,5.54,1.79,8.3c.34,.61,.67,1.21,1,1.81c.49,2.81,.72,4.62,2.44,6.94c1.93,2.55,1.93,2.55,3.56,8.06c-1.69-.61-3.35-1.29-5-2c-2.29-1.79-3.64-2.92-6.5-3.56c-.85-.15-1.67-.3-2.5-.44c-2-1.12-2-1.12-4-2c-5.73,.59-9.99,2.53-13.87,6.72c-.38,.43-.76,.86-1.13,1.28c-2.3,2.47-3.16,4.22-3.62,7.5c-.28,2.58-.68,4.99-1.38,7.5c-1.05-3.89-1.7-7.82-2.25-11.8c-.34-2.47-.68-4.9-1.25-7.32c-.17-.64-.33-1.26-.5-1.88c-.33-1.67-.67-3.33-1-5c-.54-1.97-.98-3.86-1.21-5.89c-.32-2.99-.53-5.54-1.79-8.3c-1-1.81-1-1.81-1.5-4.18c-.73-3.82-1.87-7.33-3.56-10.82c-.32-.61-.63-1.21-.94-1.81c-.44-1.5-.44-1.5-1-3c-3.1-4.57-6.42-8.74-12-10c-2.33,1.33-2.33,1.33-6,5c-.72,5.97,.09,12.24,1.5,18.06c.5,1.94,.5,1.94,.71,3.37c.22,1.54,.45,3.05,.79,4.57c1.22,2.31,2.01,3.5,1.94,6.13C37,269,37,269,34.63,270.06C32,271,32,271,30.38,272.44c-.47,.53-.93,1.04-1.38,1.56c-2.12,1.86-3.03,3.06-4.19,5.69c-.68,1.93-.68,1.93-.81,2.31c-1.84-1.66-3.1-3.17-4.37-5.31c-2.38-4.07-4.79-7.82-9.13-9.88c-2.75,.21-3.24,.51-5.19,2.32C1.32,273.65-.1,279.2-.14,285.14c0,.52,.01,1.03,.01,1.54c0,1.11-.01,2.21-.01,3.31c.01,1.73,.01,3.45,.01,5.17c0,1.13-.01,2.26-.01,3.39c.01,.56,.01,1.1,.01,1.63c-.01,2.91,.1,5.66,.61,8.53c.43,1.91,.43,1.91,.52,2.29c.49,2.72,1.07,5.32,1.94,7.94c.53,1.54,1.07,3.08,1.56,4.63c.48,1.49,.96,2.97,1.5,4.43c1.44,2.8,2,3.76,2,7c-.65,1.89-1.08,3.42-.8,5.41c1.12,4.02,3.17,7.39,6.8,9.59c2.81-.19,2.81-.19,5-1c.56-2.25,.56-2.25,1-5c-.34-1.33-.68-2.66-1-4c.68-.68,1.34-1.34,2-2c2.66-1.55,3.85-2,7-2c.53,.81,1.05,1.59,1.56,2.38c2.16,3.94,5.79,7.59,10.07,9.25c1.46,.45,2.91,.91,4.37,1.37c.34,.68,.67,1.34,1,2c.68,.68,1.34,1.34,2,2c.51,2.78,.73,4.64,2.44,6.94c1.42,1.88,2.03,3.12,2.75,5.31c.27,.94,.54,1.84,.81,2.75c2.38,.63,2.38,.63,5,1c.68-.68,1.34-1.34,2-2c-.53-3.86-2.27-7.53-4-11c-1.14-2.28-2.07-4.62-3-7c2-2,2-2,4.44-3.44c2.94-1.73,4.96-3.47,6.62-6.5c.32-.7,.63-1.38,.94-2.06c1.22-2.15,1.97-3.72,2.23-6.2c-.01-.8-.02-1.57-.03-2.35c-.01-.87-.02-1.71-.02-2.56c-.02-.89-.04-1.77-.05-2.64c-.03-2.52-.06-5.05-.1-7.57c-.01-.57-.02-1.13-.03-1.68c1.79,1.73,3.54,3.33,4.94,5.38c2.42,4.61,5.92,7.58,10.06,10.62c3.9,2.47,8.58,3.43,13.13,2.63c1.56-.53,1.56-.53,1.87-.63c2.44-.25,2.44-.25,5-1c3.52-2.5,5.49-5.33,6.64-9.47c.3-1.28,.3-1.28,.36-1.53c.92-3.01,1.11-5.71,1.09-8.83c-.01-.59-.02-1.16-.03-1.73c-.01-1.15-.02-2.3-.02-3.44c-.02-1.02-.03-2.01-.04-3c0-3,0-3-.5-5.19c-.17-.61-.33-1.21-.5-1.81c2.61,.36,3.72,.64,5.38,2.75c1.77,2.45,3.67,4.07,6,5.96c1.09,.86,2.16,1.74,3.24,2.61c.53,.45,1.05,.88,1.57,1.31c.94,.78,1.88,1.57,2.81,2.37c1.86,2.01,2.89,2.95,5.44,4.06c.87,.32,1.71,.63,2.56,.94c.62,.36,1.21,.71,1.81,1.06c4.74,2.03,10.27,2.58,15.19,.94c3.96-2.6,6.07-4.77,7.49-9.34c.35-1.13,.71-2.26,1.08-3.39c.19-.56,.37-1.1,.56-1.64c.73-2.2,.73-2.2,.87-2.63c2.23,.26,3.82,.41,6,0c4.35-2.9,7.48-7.72,8.63-12.75C178,286,178,286,179,285c1.1,1.46,1.1,1.46,1.31,1.75c.58,.77,1.13,1.51,1.69,2.25c2.26,3.49,4.03,4.71,8,6c2.52-2.18,4.11-3.79,5.13-7c.71-2.5,1.63-4.7,2.87-7c3.17,2.11,5.41,4.52,7.77,7.45c.42,.53,.83,1.04,1.23,1.55c1.34,1.66,2.69,3.32,4,5c.99,1.34,1.99,2.68,3,4c1.02,.98,2.02,1.98,3,3c1.27,2.72,2.44,4.52,4.63,6.56c1.35,1.19,1.35,1.19,2.37,2.44c0,3.46-1.11,5.25-3,8c-2.43,2.99-3.69,5.1-4,9c.68,.68,1.34,1.34,2,2c.66-.11,1.3-.21,1.94-.31c.7-.24,1.38-.46,2.06-.69c1.86-.49,2.92-.93,4.39-2.19c.44-.47,.87-.92,1.3-1.37c.45-.47,.88-.93,1.32-1.38c.34-.36,.66-.71,.99-1.06c1.45,1.31,2.74,2.59,3.8,4.24c.73,1.26,1.46,2.51,2.2,3.76c.68,.68,1.34,1.34,2,2c1,1.67,2,3.33,3,5c.68,.68,1.34,1.34,2,2c.67,1.33,1.33,2.67,2,4c.68,.68,1.34,1.34,2,2c1,1.67,2,3.33,3,5c2.22,2.22,2.93,4.08,4,7c-13,13-26,26-39,39c.38,2.12,.38,2.12,1,4c1.62,.81,1.62,.81,4,1c3.43-2.01,6.03-4.94,8.5-8c1.74-2.18,3.53-3.98,5.69-5.75c2.45-1.94,4.6-4.04,6.81-6.25c1.32-1.91,2.59-3.64,4.35-5.16c2.11-1.68,4.16-3.28,5.94-5.32c1.64-2.06,3.18-4.06,5.18-5.8c2.68-2.13,5.04-4.19,7.22-6.84c1.29-1.62,2.56-3.14,4-4.63c2.08-1.98,3.95-4.01,5.75-6.25c.82-1.03,1.67-2.03,2.56-3c1.76-1.1,2.82-1.5,3.55-3.48c.45-1.52,.45-1.52,1.47-2.7c3.75-3.45,6.94-7.26,10.11-11.24c.95-1.2,1.91-2.39,2.87-3.58c2-2,2-2,3.5-4.5c1.25-2.09,1.25-2.09,1.5-2.5c2-2,2-2,2.5-3.5c.17-.51,.33-1,.5-1.5c2-2,2-2,2.56-3.37c.45-1.55,.92-3.09,1.44-4.63c1.25-2.29,1.98-3.7,2.19-6.31c-.16-2.25-.16-2.25-.19-2.69c-.13-4.01-.45-6.84-3.31-9.81c-2.64-2.44-5.24-4.18-8.91-4.2c-1.9,.27-1.9,.27-2.28,.32c-2.25,.3-4.42,.67-6.62,1.21c-1.57,.4-1.57,.4-1.88,.48c-2.52,.44-4.68,.85-7,1.94c-.68,.36-1.34,.71-2,1.06c-2.37,.95-4.72,1.86-7,3c-.68,.34-1.34,.67-2,1c-1.68,.63-3.35,1.3-5,2c-2.18,1.79-3.21,3-6.06,3c-1.94-1-1.94-1-3.44-3.25c-.76-1.45-1.5-2.75-2.5-4.05c-1.03-1.22-2.04-2.44-3-3.7c-1.18-2.36-2.26-4.4-3.94-6.44c-1.04-1.25-2.01-2.48-2.88-3.85c-1.58-2.71-3.23-5.25-5.18-7.71c-.68-.68-1.34-1.34-2-2c-1.55-2.66-2-3.85-2-7c3.98-1.47,6.02-3.02,9-6c1.23-3.26,2.36-6.36,4.6-9.07c1.84-1.23,1.84-1.23,5.84-1.18c6.18,.34,12.44-.58,17.62-4.19c1.94-1.56,1.94-1.56,4.38-3c1.82-1.06,3.43-2.22,5.06-3.56c1.25-1.04,2.48-1.99,3.86-2.85c2.17-1.27,3.84-2.35,5.64-4.15c-.88-2.1-1.47-3.64-3.37-4.94c-1.63-.06-1.63-.06-3.5,1.19c-.73,.6-1.43,1.17-2.13,1.75c-2.4,1.44-4.76,2.82-7,4.5c-2,1.5-2,1.5-3.29,2.29c-1.24,.72-2.48,1.46-3.71,2.21c-2,2-2,2-4.87,2.56c-1.05,.14-2.09,.29-3.13,.44c-2.12,.63-2.12,.63-4,1c-1.88-.56-1.88-.56-4-1c-2.95,.54-5.33,1.44-7.62,3.38c-.47,.55-.93,1.08-1.38,1.62c-2.35,2.14-3.84,3.61-5.06,6.56c-.32,.83-.63,1.64-.94,2.44c-2.21,2.84-4.64,3.82-8,5c-.68-.68-1.34-1.34-2-2c-2-2-2-2-3.44-4.44c-.94-1.62-1.72-2.72-3.06-4.06c-1.5-1.5-1.5-1.5-2.94-3.87c-1.06-1.86-2.21-3.53-3.56-5.19c-1.73-2.11-3.38-4.25-5-6.44c-.99-1.34-1.99-2.68-3-4c-.68-.68-1.34-1.34-2-2c-.56-1.73-.86-2.84-2.09-4.21c-1.35-1.22-2.65-2.47-3.91-3.79c-1.69-2.81-3.13-5.24-5.5-7.5c-1.32-1.25-2.4-2.33-3.35-3.89c-1.18-2.25-1.8-3.45-4.15-4.55ZM143,219c3.07,.24,4.56,.52,6.69,2.81c1.22,2.03,2.31,4.05,3.31,6.19c.37,.64,.74,1.28,1.13,1.94c1.05,2.49,.94,4.37,.87,7.06c.17,.62,.33,1.24,.5,1.88c.59,2.51,.53,4.77,.44,7.34c.06,1.78,.06,1.78,.56,3.62c.75,3.24,.54,6.44,.46,9.74c-.04,3,.28,5.53,1.04,8.42c-.16,.8-.33,1.61-.5,2.44c-.56,2.87-.08,4.73,.5,7.56c-.3,1.34-.64,2.67-1,4c-.09,2.01-.05,3.99,0,6c-1-1-2-2-3-3c-.66-.62-1.32-1.24-2-1.87c-2.1-2.24-3.48-4.48-5-7.13c-.52-.66-1.03-1.32-1.56-2c-1.61-2.24-2.47-4.42-3.44-7c-.35-.66-.7-1.32-1.06-2c-1.08-2.31-1.44-4.51-1.94-7c-.35-.62-.7-1.24-1.06-1.87c-1.15-2.6-1.06-4.55-.91-7.35c-.03-1.78-.03-1.78-.55-3.69c-.92-3.99,.01-8.07,.52-12.09c.06-.61,.12-1.22,.19-1.84c.43-3.52,1.58-5.46,3.81-8.16c.63-1.69,.63-1.69,1-3c.33-.33,.66-.66,1-1Zm-23,1c2.76,1.02,3.91,1.91,6,4c.7,.6,1.4,1.2,2.13,1.81C130,228,130,228,130.31,230.5c-.31,2.5-.31,2.5-.81,4.38c-.72,3.04-.57,6.01-.5,9.12c0,1.56,0,3.12-.04,4.68c-.05,3.29,.02,6.16,1.04,9.32c.15,.46,.29,.92,.44,1.4c1.05,3.26,2.26,6.43,3.56,9.6c.31,.85,.62,1.69,.94,2.56C136,274,136,274,137.5,276c1.5,2,1.5,2,2.38,4.44c1.23,2.8,2.56,4.18,4.76,6.23c1.45,1.42,2.67,2.92,3.92,4.52c1.91,2.34,3.55,3.74,6.44,4.81c0,4.41-.1,8.42-2.31,12.31c-1.86,1.86-3.16,2.92-5.69,3.69c-2-.81-2-.81-4-2c-.66-.14-1.32-.29-2-.44c-2.48-.69-3.98-2-6-3.56c-1-.34-2-.68-3-1c-2.33-2.33-4.67-4.67-7-7c.89,.35,1.77,.7,2.69,1.06c3.08,1.03,5.18,.98,8.31-.06c.66-.66,1.32-1.32,2-2c.68-.45,1.36-.91,2.06-1.37c2.2-1.85,2.56-2.85,2.94-5.63c-3.52-2.06-3.52-2.06-5.5-1.81c-1.5,.81-1.5,.81-3.37,2.5c-.71,.43-1.41,.86-2.13,1.31c-2.56-.81-2.56-.81-5-2c-3,0-3,0-5.56,.56C119,291,119,291,117,290c-.75-1.21-1.51-2.43-2.21-3.68C114,285,114,285,112.44,283c-1.61-2.23-2.42-4.45-3.44-7c-.52-.66-1.03-1.32-1.56-2c-1.69-2.35-1.95-4.17-2.44-7c-.33-.6-.66-1.2-1-1.81c-1.24-2.73-1.47-5.23-1.75-8.19c-.25-2-.25-2-.77-3.78c-.7-3.24-.66-6.41-.67-9.72c-.01-.66-.02-1.33-.03-2.01c-.02-3.74,.25-6.21,2.22-9.49c.14-.85,.29-1.69,.44-2.56c.64-2.78,1.41-3.64,3.56-5.44c.66-.66,1.32-1.32,2-2c3.4-2.74,6.81-2.42,11-2ZM41,240c2.26,2.26,2.87,4.04,4,7c.17,.32,.17,.32,1,1.94c1.57,3.24,2.65,6.62,3.5,10.12C50,261,50,261,51,263.25c.88,2.43,1.24,4.27,1.5,6.81c.33,3.12,1.06,5.15,2.5,7.94c.46,2.32,.75,4.65,1,7c-3.5-3.5-5.24-7.43-7-12c-.33-.66-.66-1.32-1-2c-1.97-3.94-3.22-7.67-4-12c-.16-.66-.33-1.32-.5-2c-.58-2.32-1.03-4.66-1.5-7c-.19-.64-.37-1.28-.56-1.94c-.58-2.74-.5-5.26-.44-8.06Zm-1,35c2.24,2.24,2.84,4.1,4,7c.66,.66,1.32,1.32,2,2c.67,1.33,1.33,2.67,2,4c.5,.66,.99,1.32,1.5,2c1.45,1.93,2.42,3.85,3.5,6c.66,.66,1.32,1.32,2,2c0,.99,0,1.98,0,3c-.66,.66-1.32,1.32-2,2c-.82,.97-1.63,1.95-2.44,2.94C48.8,308.07,47,310.08,45,312c-.66,.72-1.32,1.44-2,2.19C41,316,41,316,38,316c-.12-.74-.25-1.48-.37-2.25c-.59-2.59-1.39-4.42-2.63-6.75c-.67-1.67-1.33-3.33-2-5c-.99-2.05-2.03-4.06-3.12-6.06c-1.23-2.71-.93-5.14-.5-8c.06-.51,.13-1.02,.21-1.54C30,285,30,285,32,283c.12-.47,.25-.95,.38-1.44c.93-2.32,2.58-3.18,4.62-4.56c.58-.39,1.16-.78,1.75-1.19c.21-.13,.21-.13,1.25-.81ZM9,276c3.73,3.38,5.78,7.56,8,12c.54,.86,1.08,1.71,1.63,2.56c1.7,3.03,1.37,5.51,1.33,8.87c0,1.34-.01,2.67-.02,4.01c-.01,.67-.02,1.33-.03,2.02c-.01,3.37,.12,6.29,1.09,9.54c.16,1.16,.31,2.33,.44,3.5c.3,2.3,.63,3.63,1.69,5.75C24,326,24,326,23.74,327.54C23,329,23,329,21.66,329.73c-.26,.08-.26,.08-1.6,.46c-.52,.16-1.05,.31-1.59,.48C17,331,17,331,15,331c-.12-.74-.25-1.48-.37-2.25C14,326,14,326,13,324c-1.15-2.31-1.5-4.48-2-7c-.33-.62-.66-1.24-1-1.87c-1.16-2.48-1.45-4.65-1.75-7.35C8,306,8,306,7.49,304.14c-.48-2.12-.62-3.94-.62-6.11c0-.37,0-.37-.01-2.23c.01-.38,.01-.38,.02-2.3c-.01-.76-.01-1.52-.02-2.3c0-.74,.01-1.47,.01-2.23c0-.67,0-1.33,0-2.02c.14-2.09,.58-3.93,1.13-5.95c.34-1.67,.68-3.33,1-5Zm80,10c2.06,.94,2.06,.94,4,2c.85,.31,1.69,.62,2.56,.94c2.43,1.06,3.72,2.07,5.44,4.06c-.33,.99-.66,1.98-1,3c-.43-.14-.43-.14-2.62-.87c-.55-.19-1.1-.37-1.67-.56c-1.08-.36-2.16-.73-3.23-1.11C89,292.23,85.65,291.52,82,291c-3,3.63-3,3.63-3,7c0,3,0,3-.56,5.44c-.46,2.7-.15,3.97,.56,6.56c.09,2.01,.05,3.99,0,6c-3.25-3.25-3.47-6.28-3.79-10.78C75,303,75,303,74.46,300.91c-.68-2.83-.31-5.15,.54-7.91c3.75-5.96,6.94-8.79,14-7Zm201,3c7.28-.47,7.28-.47,9.94,1.25c1.22,2.02,1.85,3.39,2.06,5.75c-.81,1.88-.81,1.88-2,4c-.33,.97-.64,1.95-.94,2.94c-1.48,4.6-4.19,8.23-7.06,12.06c-.49,.85-.99,1.69-1.5,2.56c-1.37,2.22-2.64,3.65-4.5,5.44c-1.03,1.26-2.04,2.53-3.04,3.82C282,328,282,328,280,330c-.72-1.24-1.43-2.47-2.15-3.71C277,325,277,325,275,323c-1.82-2.2-3.01-4.02-4.06-6.69C270,314,270,314,268,313c-.75-1.21-1.5-2.43-2.2-3.67c-.8-1.33-.8-1.33-2.49-3.45C262,304,262,304,262,301c.37-.14,.37-.14,2.25-.87c3.2-1.31,5.99-2.52,8.69-4.69c2.38-1.67,4.22-1.94,7.06-2.44c.64-.33,1.28-.66,1.94-1c2.68-1.3,5.11-1.6,8.06-2c0-.33,0-.66,0-1ZM86,300c4.11,.44,7.32,1.03,11,3c.99,0,1.98,0,3,0c.66,.33,1.32,.66,2,1c.05,2.08,.09,4.17,.13,6.25c.01,.59,.03,1.17,.05,1.78c.04,3.55-.28,5.86-2.18,8.97c-.35,.99-.7,1.99-1,3c-3.41,.78-6.51,1.1-10,1c-.07-.37-.07-.37-.44-2.25C88,320,88,320,87.44,318.06c-.58-2.7-.44-5.3-.44-8.06c-.16-.66-.33-1.32-.5-2c-.68-2.72-.56-5.2-.5-8Zm167,7c1.44,.31,1.44,.31,3,1c.34,1,.68,2,1,3c.87,1.21,.87,1.21,1.88,2.38c1.38,1.66,2.59,3.31,3.68,5.18c1.35,2.29,2.81,4.34,4.44,6.44c2.25,2.9,4.14,5.84,6,9c.66,1,1.33,2,2,3c-.39,.3-.77,.61-1.17,.92c-3.01,2.42-5.56,4.8-7.88,7.88c-1.5,1.9-3.21,3.52-4.95,5.2c-3.31-3.31-5.6-7-8-11c-.49-.66-.99-1.32-1.5-2c-1.15-1.53-2.11-2.98-3.06-4.62C247,331,247,331,245,329c-.67-1.33-1.33-2.67-2-4c-1.56-2.21-3.09-4.09-5-6c1.98-3.97,6.31-5.79,10-8c3.6-2.6,3.6-2.6,5-4ZM58,308c.92,3.09,1,5.79,1,9c.16,.62,.32,1.24,.49,1.88c.55,2.27,.68,4.29,.7,6.62c.01,.75,.03,1.51,.04,2.28c-.26,2.48-1.03,4.06-2.23,6.22c-.1,.52-.21,1.03-.31,1.56c-1.18,2.47-3.32,3.26-5.69,4.44c-.99,0-1.98,0-3,0c-.14-.37-.14-.37-.87-2.25c-.66-1.61-1.35-3.2-2.13-4.75c-3-6-3-6-3-9c1.32-1.02,2.65-2.02,4-3c4.1-3.73,8.51-8.02,11-13Zm-29,6c1.52,2.94,2.8,5.92,4,9c-.66,0-1.32,0-2,0c-.07-.37-.07-.37-.44-2.25c-.46-2.27-.98-4.51-1.56-6.75Zm6,16c2.22,2.22,2.93,4.08,4,7c-.66,0-1.32,0-2,0c-.12-.43-.25-.87-.37-1.31c-.66-1.78-1.53-3.15-2.63-4.69c.33-.33,.66-.66,1-1Z"/>\r
  <path d="M478,261c0-2.44,.01-4.87,.04-7.31c0-1.71,.01-3.42,.02-5.13c.01-.87,.02-1.73,.03-2.6c0-.84,0-1.68,.01-2.52c0-.76,.01-1.53,.01-2.29c-.17-3.22-1.05-6.12-2.11-9.15c-1.87,.25-1.87,.25-4,1c-1.12,1.81-1.12,1.81-2,4c-.33,.63-.67,1.25-1,1.88c-1.66,3.52-2.8,7.04-3.5,10.87C465,252,465,252,463,254c-2-1-2-1-3.94-2.5c-2.94-2.14-4.41-2.5-8.06-2.5c-1.69,.5-1.69,.5-3,1c-.15,.75-.29,1.5-.44,2.25c-.56,2.75-.56,2.75-1.09,4.49c-.64,3.09-.59,6.07-.57,9.21c0,.67,.01,1.34,.01,2c0,2.1,.01,4.2,.03,6.3c0,1.43,.01,2.85,.01,4.28c.01,3.49,.03,6.98,.05,10.47c3.42,0,5.96-.44,9-2c3.2-3.31,3.22-6.34,3.19-10.81c-.05-1.73-.11-3.46-.19-5.19c.46,.67,.92,1.33,1.38,2c.54,.67,1.08,1.33,1.62,2c.67,0,1.33,0,2,0c1.07-1.65,2.04-3.28,3-5c.66-1.01,1.32-2.01,2-3c.13,.75,.25,1.5,.38,2.25c.58,2.57,1.39,4.44,2.62,6.75c.35,.99,.7,1.99,1,3c1.33-.33,2.67-.67,4-1c.33-2,.67-4,1-6c.94,.08,1.88,.17,2.81,.25c1.65,.02,1.65,.02,3.19-.25c1.87-2,1.87-2,3-4c.67,.67,1.33,1.33,2,2c3.88-1.19,5.74-2.48,8.11-5.78c1.42-1.94,3.2-3.53,4.89-5.22c.4,.65,.79,1.29,1.19,1.94c2.19,2.5,3.57,2.71,6.81,3.06c4.87-5.6,4.87-5.6,6.63-8.87c.45-.71,.91-1.42,1.37-2.13c3,0,3,0,5.31,1.06c3.18,1.11,5.63,1.35,8.69-.06c1.94-1.82,3.43-3.86,5-6c2-2,2-2,4.38-2.06c.87,.02,1.75,.04,2.62,.06c.67-.17,1.33-.33,2-.5c2.38-.6,4.55-.5,7-.5c.63-.17,1.25-.33,1.88-.5c2.01-.47,3.57-.53,5.62-.5c2.7,.05,4.88-.32,7.5-1c1,0,2,.03,3,.06c2.83,.07,4.51-.69,7-2.06c1,0,2,0,3,0c1.67-.31,3.34-.64,5-1c.13-2.37,.13-2.37,0-5c-2-2-2-2-4.37-2.19c-2.36,.17-4.36,.59-6.63,1.19c-1,0-2,0-3,0c-2.43,.45-4.84,.96-7.25,1.5c-3.2,.58-6.39,.91-9.62,1.25c-2.41,.28-4.75,.75-7.13,1.25c-2.33,.36-4.66,.68-7,1c.33-1.33,.67-2.67,1-4c-2.33-2.16-3.39-3.01-6.62-2.94c-2.38,.94-2.38,.94-3.44,2.75c-.31,.73-.63,1.46-.94,2.19c-1.25,1.44-2.6,2.69-4,4c-2.93-2.93-3.04-6.06-3.12-10.06c.1-2.55,.42-4.52,1.12-6.94c1.13-4.74,1.13-4.74,0-7c-.96,.13-1.92,.25-2.87,.38c-.54,.07-1.08,.14-1.62,.21C518,218,518,218,516,220c-1.97,3.93-2.09,6.72-2,11c-.17,.63-.33,1.26-.5,1.89c-.72,3.06-.47,5.97-.34,9.09C513,244,513,244,511,246c-.99,.68-1.99,1.35-3,2c.85-7.45,.85-7.45,1.56-10.06c.67-2.97,.52-5.92,.44-8.94c-1.33-.67-2.67-1.33-4-2c-.44,.75-.87,1.5-1.31,2.25c-1.01,1.69-2.01,3.14-3.25,4.69c-1.54,2.2-2.15,4.09-2.91,6.62c-.77,2.1-2.19,3.66-3.53,5.44c-.58,1.52-1.06,3.05-1.53,4.61c-.57,1.67-1.39,3-2.47,4.39c-.33-1.33-.67-2.67-1-4c-2.29,.17-3.65,.65-5.27,2.3c-.87,1.05-1.72,2.12-2.56,3.2c-1.27,1.63-2.67,3.08-4.17,4.5Z"/>\r
  <path d="M360,249c-.65,1.01-1.32,2.01-2,3c-2,2-2,2-3,4.38c-.34,.89-.67,1.75-1,2.62c-1.31,2.38-2.12,4.33-2.5,7c-.28,2.01-.59,3.19-1.5,5.06c-1,1.94-1,1.94-1.56,4.38c-.15,.87-.3,1.71-.44,2.56c-.77,3.35-1.18,6.65-1.5,10.06c-.14,1.65-.31,3.3-.5,4.94c-.83,3.13-1.08,5.75-1,9c.04,1.67,.04,3.33,0,5c-.59,2.2-1.01,4.13-1.13,6.41c0,.9,0,1.78,0,2.65c-.01,2.44-.01,2.44-.01,2.92c.01,1.51,.01,3.02,.01,4.54c0,.51,0,1.01-.01,1.5c0,.99,.01,1.96,.01,2.92c0,2.51,.06,4.75,.6,7.2c.43,1.52,.78,3.06,1.09,4.61c.15,.77,.3,1.51,.44,2.25c.77,.26,1.51,.5,2.25,.75c2.75,.25,2.75,.25,4.88-1.44c.63-.78,1.25-1.55,1.87-2.31c1.47-1.8,2.76-3.29,3.5-5.5c.17-.51,.34-1,.5-1.5c1.86-2.35,3.19-4.27,4.06-7.12c.41-1.51,.41-1.51,.94-2.88c2-2,2-2,2.5-4.5c.5-2.5,.5-2.5,2.5-4.5c.05,.5,.1,.98,.15,1.46c.19,1.6,.19,1.6,.23,1.92c.32,2.92,.43,3.43,2.62,5.62c1.02,0,2.01,0,3,0c1.5-2.5,2.16-4.64,2.5-7.5c.34-2.86,1-5,2.5-7.5c1.02,.98,2.02,1.98,3,3c1.5,2.19,1.5,2.19,3,4c1.02,0,2.01,0,3,0c.61-3.67,1.28-7.28,4-10c1.65,.71,3.32,1.37,5,2c3,0,3,0,4.5-1.31c1.25-1.41,1.25-1.41,1.5-1.69c1-1,2-2,3-3c.4-.57,.8-1.13,1.19-1.69c2.46-1.78,2.46-1.78,9.81-1.31c-.12,2.25-.12,2.25,0,5c1.14,2.2,1.98,3.9,2.41,6.36c.08,.81,.15,1.6,.22,2.39c.13,1.42,.25,2.83,.37,4.25c-3.07,.91-5.43,1.57-8,3.5c-1.81,1.35-2.91,1.9-5,2.56c-1.86,.57-3.42,1.14-5.19,2c-1.51,.79-1.51,.79-1.81,.94c-1.5,.44-1.5,.44-3,1c-2.16,1.66-3.98,2.99-6.5,4.06C389,330,389,330,387,331c-.68,.34-1.34,.67-2,1c-1.68,.64-3.34,1.31-5,2c-2.13,1.31-4.14,2.7-6.51,3.53c-2.55,.77-4.33,1.35-6.49,2.97c-2,1.5-2,1.5-3.44,2.03c-2.58,.78-4.45,1.39-6.68,2.97C355,347,355,347,353,348.06c-1.34,.63-2.67,1.28-4,1.94c-.68,.34-1.34,.67-2,1c-1.34,.65-2.67,1.32-4,2c-1.66,1.02-3.32,2.02-5,3c-1.67,.66-3.34,1.33-5,2c-.68,.68-1.34,1.34-2,2c-2.56,.81-2.56,.81-5,2c-.94,2.5-.94,2.5-1,5c.68,.68,1.34,1.34,2,2c3,0,3,0,5-.94c.68-.36,1.34-.71,2-1.06c1.5-.44,1.5-.44,3-1c2.22-1.7,4.01-3,6.63-4.06c1.98-.79,1.98-.79,2.37-.94c2-2,2-2,3.37-2.53c2.6-.71,4.45-1.33,6.63-2.97c2-1.5,2-1.5,3.44-2.03c2.58-.78,4.45-1.39,6.69-2.97C368,349,368,349,370,347.94c2-.94,2-.94,6-2.94c1.32-.68,2.66-1.35,4-2c3.07-1.23,6.06-2.48,9-4c1.32-.68,2.66-1.35,4-2c2.67-1.03,5.09-2.05,7.56-3.5c2.12-1.3,4.19-2.45,6.44-3.5c1.67-.67,3.33-1.33,5-2c1.79-.93,3.52-1.84,5.44-2.46c2.56-.78,4.39-1.41,6.56-3.04c1.81-1.35,2.91-1.9,5-2.56c1.81-.55,3.35-1.11,5.06-1.94c.66-.34,1.3-.67,1.94-1c2.37-.95,4.72-1.86,7-3c.68-.34,1.34-.67,2-1c1.67-.67,3.33-1.33,5-2c2.29-1.18,4.49-2.2,6.94-3c1.91-.61,3.75-1.27,5.62-2c.83-.34,1.64-.67,2.44-1c1.67-.65,3.34-1.32,5-2c2.31-1.19,4.53-2.21,7-3c1-.32,2-.65,3-1c2.21-1.14,3.93-1.99,6.38-2.5c2.99-.57,5.78-1.41,8.62-2.5c2.4-1.28,4.32-2.12,7-2.5c2.01-.28,3.19-.59,5.06-1.5c.66-.34,1.3-.67,1.94-1c2.52-.5,4.69-.85,7-2c2-1,2-1,4.38-1.5c2.62-.5,2.62-.5,4.1-.97c1.5-.52,3-1.05,4.52-1.53c2.76-.55,5.4-1.09,8.06-2c2.3-.79,4.56-1.48,6.94-2c3.16-.48,6.1-.97,9.13-2c2.9-1.01,5.68-1.87,8.75-2.21c3.01-.32,5.52-.49,8.25-1.85c.63-.32,1.25-.63,1.87-.94c2.9,0,5.25,.37,7.88-.94c2.19-1.09,3.7-1.35,6.12-1.62c2.07-.22,3.98-.44,6-.94c1.99-.5,3.9-.76,5.94-1c3.06-.36,6.05-.83,9.06-1.5c1.94-.56,1.94-.56,4-1c2.76,0,5.32,.17,8-.5c2-.5,2-.5,4.88-.44c3.37,.08,5.98-.86,9.12-2.06c0-2.04,0-4.02,0-6c-1.85-.79-3.09-1-5.12-.91c-1.94,.24-1.94,.24-2.32,.29c-1.52,.18-3.04,.38-4.56,.62c-1.33,.34-2.67,.67-4,1c-2.38,0-4.55-.1-6.87,.44c-1.88,.49-3.65,.8-5.57,1.06c-2.04,.28-4.03,.59-6.06,1c-1.4,.28-2.81,.54-4.22,.75c-2.5,.34-4.95,.67-7.4,1.25c-.64,.17-1.26,.33-1.88,.5c-1.67,.33-3.33,.67-5,1c-1.32,.37-2.66,.71-4,1c-1.67-.04-3.33-.04-5,0c-1.32,.68-2.66,1.35-4,2c-2.98,0-5.33-.31-8.06,.94c-2.33,1.27-4.32,1.63-6.94,2.06c-3.18,.39-6.11,.56-9,2c-2,1-2,1-3.66,1.28c-2.7,.32-4.89,.49-7.34,1.72c-2,1-2,1-3.66,1.28c-2.71,.32-4.92,.52-7.4,1.72c-1.94,1-1.94,1-3.37,1.28c-2.45,.34-4.33,.6-6.57,1.72c-2,1-2,1-3.44,1.28c-2.46,.35-4.36,.62-6.62,1.72c-.66,.34-1.3,.67-1.94,1c-2.48,.5-4.66,.83-6.94,1.94C490,287,490,287,488.56,287.5c-2.28,.73-4.41,1.43-6.56,2.5c-2.11,1.05-4.19,1.78-6.42,2.5c-3.27,1.03-6.51,1.97-9.58,3.5c-1.66,.83-3.18,1.43-4.94,2c-1.91,.61-3.75,1.27-5.62,2c-.83,.34-1.64,.67-2.44,1c-1.67,.65-3.34,1.32-5,2c-1.79,.93-3.53,1.84-5.44,2.5c-2.29,.73-4.45,1.45-6.62,2.5c-2.26,1.16-4.58,2.08-6.94,3c-1.79-2.03-2.21-3.82-2.56-6.44c-.23-1.91-.47-3.69-.94-5.56c-.5-2-.5-2-.75-3.66c-.34-2.52-.67-4.99-1.25-7.46c-.41-1.53-.75-3.08-1.06-4.63c-.15-.76-.3-1.51-.44-2.25c-.62-.23-1.21-.46-1.81-.69c-2.19-.31-2.19-.31-4,.75c-1.35,2.2-1.28,2.69-.88,5.13c.58,2.35,.58,2.35,.69,2.81c-2.72,0-5.36,0-8,0c-1-2-1-2-3-4c-2.63,2.18-3.48,3-7,3c-3.62-.98-5.99-1.13-9.45,.21c-4.13,2.1-7.42,4.61-8.92,9.1c-.22,.92-.42,1.8-.63,2.69c-2.4-2.9-4.31-3.5-8-4c-.35,.42-.69,.83-1.02,1.24c-.46,.56-.91,1.1-1.35,1.64c-.87,1.04-1.75,2.09-2.63,3.12c-1.79,1.79-2.94,3.46-4.2,5.63c-.55,.94-1.1,1.87-1.66,2.81c-.28,.46-.55,.92-.83,1.37c-.44,.75-.88,1.47-1.31,2.19c-.34-.34-.67-.67-1-1c.03-.69,.06-1.37,.09-2.04c.09-.88,.19-1.73,.29-2.58c.34-3.12,.72-6.22,1.18-9.32c.17-1.02,.31-2.04,.44-3.06c0-5.43,.2-11.15,2-16.31c1-2.69,1-2.69,1.56-5.25c.45-2.49,.93-4.96,1.44-7.44c1.68-5.77,.97-11.17,0-17c-1.36-.34-2.68-.67-4-1Z"/>\r
  <path d="M97,357c-.37,1.32-.69,2.66-1,4c0,1.02,0,2.01,0,3c-2.93,0-5.2,.14-8,1c-1.62,1.91-1.99,3.26-2.03,5.75c.26,3.11,.43,4.73,2.84,6.81C91,378,91,378,93.25,377.13c.6-.39,1.17-.76,1.75-1.13c1.02,.68,2.01,1.34,3,2c.02-1.95,.04-3.9,.05-5.85c0-.81,.01-1.61,.01-2.4c.02-1.97,.02-1.97,.03-2.36c.01-1.9,.01-1.9,.01-2.28c.02-2.88-.31-5.33-1.1-8.11Zm-7,9c1.65,.33,3.3,.66,5,1c.33,1.98,.66,3.96,1,6c-3.57,2.09-3.57,2.09-5.75,1.63c-.41-.21-.82-.42-1.25-.63c-1.23-4.55-1.23-4.55-.06-6.81c.35-.39,.7-.79,1.06-1.19Z"/>\r
  <path d="M497,357c0,6,0,12,0,18c1.02,0,2.01,0,3,0c0-5.7,.46-11.45-1-17c-.68-.34-1.34-.67-2-1Z"/>\r
  <path d="M503,357c0,6,0,12,0,18c1.02,.34,2.01,.67,3,1c0-6,0-12,0-18c-1.02-.34-2.01-.67-3-1Z"/>\r
  <path d="M156,359c-6.15-1.2-11.39-.08-13.94,6.38c-.08,3.26,.52,5.69,1.94,8.62c1.68,2.32,2.7,2.9,5.44,3.81c2.88,.21,4.15-.29,6.56-1.81c-1.33-.34-2.66-.68-4-1c-.89-.11-1.76-.21-2.62-.31c-2.38-.69-2.38-.69-3.75-2.44c-1.18-4.22,.31-7.55,2.37-11.25c2.38,0,4.69,0,7,0c.34-.68,.67-1.34,1-2Z"/>\r
  <path d="M159,358c0,6,0,12,0,18c1.02,.34,2.01,.67,3,1c0-6,0-12,0-18c-1.02-.34-2.01-.67-3-1Z"/>\r
  <path d="M397,358c0,6,0,12,0,18c3.4,0,6.7,0,10,0c.34-.68,.67-1.34,1-2c-2.72,0-5.36,0-8,0c0-5,0-10,0-15c-1.02-.34-2.01-.67-3-1Z"/>\r
  <path d="M461,358c-1,2-1,2-1.06,4.21c.09,3.66,.31,7.3-.44,10.92c-.17,.63-.33,1.25-.5,1.87c.68,.34,1.34,.67,2,1c1-2,1-2,1.32-4.16c.08-.84,.16-1.65,.24-2.46c.09-.85,.17-1.66,.26-2.48c.06-.65,.12-1.27,.18-1.9c1.4,1.4,1.4,1.4,3,5c.31,1.67,.64,3.34,1,5c.68,.34,1.34,.67,2,1c2.19-3.13,3.77-6,4.63-9.75c.12-.76,.25-1.51,.37-2.25c1.1,1.1,1.1,1.1,1.44,6c.18,2.75,.18,2.75,.56,5c.68,.34,1.34,.67,2,1c.1-5.49,.72-11.69-1-17c-.68-.34-1.34-.67-2-1c-2.19,3.13-3.77,6-4.62,9.75c-.13,.77-.26,1.51-.38,2.25c-.68,0-1.34,0-2,0c-.47-1.45-.95-2.89-1.43-4.34c-.2-.56-.38-1.11-.57-1.66c-.94-2.81-.94-2.81-2-5c-1.62-.81-1.62-.81-3-1Z"/>\r
  <path d="M548,358c0,5,0,10,0,15c-1.36,.34-2.68,.67-4,1c-.34,.68-.67,1.34-1,2c2.64,.21,4.38,.4,6.66-1.06c1.68-2.43,1.68-2.43,1.6-7.18c-.02-.66-.05-1.3-.07-1.95c-.05-2.27-.11-4.54-.19-6.81c-1.02-.34-2.01-.67-3-1Z"/>\r
  <path d="M75,359c-1.22,2.19-2,4.02-2.5,6.5c-.17,.85-.33,1.68-.5,2.5c-1.52,3.05-2.44,5.62-3,9c.68,.34,1.34,.67,2,1c.81-2.38,.81-2.38,2-5c2.19-2,2.19-2,6-2c1.02,2.84,1.22,4.61,4,6c0-2.46-.43-4.6-1-7c-1.28-2.47-2.18-4.51-2.62-7.25c-.13-.93-.26-1.84-.38-2.75c-1.36-.34-2.68-.67-4-1Zm1,3c1.46,2.65,2,3.89,2,7c-.99,0-1.98,0-3,0c0-2.62,.31-4.51,1-7Z"/>\r
  <path d="M193,360c-.37,1.37-.37,1.37-1,3c-.68,.68-1.34,1.34-2,2c.68,.34,1.34,.67,2,1c-.09,3.86,.11,7.22,1,11c1.02,.34,2.01,.67,3,1c.68-.68,1.34-1.34,2-2c-1.36-.68-2.68-1.34-4-2c0-2.38,0-4.69,0-7c1.36-.68,2.68-1.34,4-2c-2.15-1.07-2.74-1.61-4.06-3.56c-.32-.49-.63-.97-.94-1.44Z"/>\r
  <path d="M414.56,362.94c-3.07,.07-3.07,.07-4.56,3.06c2.04-.34,4.02-.67,6-1c.34,1.02,.67,2.01,1,3c-2.38,.34-4.69,.67-7,1c-.57,1.93-.57,1.93-.69,2.31c-.31,2.69-.31,2.69,.88,4.57C412,377,412,377,414,376.69c.68-.24,1.34-.46,2-.69c1.02,0,2.01,0,3,0c.19-.38,.38-.75,.56-1.12c.99-4.23-.45-8.23-2.56-11.88c-.83-.02-1.63-.04-2.44-.06ZM413,370c1.32,.33,2.64,.66,4,1c-.33,.99-.66,1.98-1,3c-.99,0-1.98,0-3,0c0-1.33,0-2.67,0-4Z"/>\r
  <path d="M423,363c0,4,0,8,0,12c1.02,.34,2.01,.67,3,1c0-3.06,0-6.03,0-9c1.02-.34,2.01-.67,3-1c.34-.68,.67-1.34,1-2c-1.02,0-2.01,0-3,0c-1.36-.34-2.68-.67-4-1Z"/>\r
  <path d="M432,363c0,4,0,8,0,12c1.02,.34,2.01,.67,3,1c0-3.06,0-6.03,0-9c1.02-.34,2.01-.67,3-1c.34-.68,.67-1.34,1-2c-1.02,0-2.01,0-3,0c-.68,0-1.34,0-2,0c-.68-.34-1.34-.67-2-1Z"/>\r
  <path d="M440,363c0,2,0,2,.88,3.75c1.33,2.68,2.61,5.28,3.12,8.25c-.75,2.25-.75,2.25-2,4c-.68,.68-1.34,1.34-2,2c.68,.34,1.34,.67,2,1c3.12-2.97,5.7-5.8,7.06-9.94c.61-2.02,1.27-3.98,2.07-5.93c.29-.73,.58-1.43,.87-2.13c-.68-.34-1.34-.67-2-1c-1.52,1.95-2.36,3.86-3.12,6.19c-.3,.95-.59,1.88-.88,2.81c-1.52-1.93-2.06-3.25-2.62-5.69c-.13-.78-.26-1.55-.38-2.31c-1.02-.34-2.01-.67-3-1Z"/>\r
  <path d="M482,363c-.11,4.45,.27,8.62,1,13c3.33,0,6.67,0,10,0c0-4,0-8,0-12c-1.02,0-2.01,0-3,0c0,2,0,4,0,6c0,1.02,0,2.01,0,3c-1.36,.34-2.68,.67-4,1c-1-1.81-1-1.81-2-4c0-2,0-4,0-6c-.68-.34-1.34-.67-2-1Z"/>\r
  <path d="M517.6,363.41c-2.7-.48-4.1-.66-6.6,.59c-1.19,2.25-1.19,2.25-2,5c.2,2.8,.32,4.35,2.38,6.31c2.95,1.25,2.95,1.25,8.62-.31c-1.89-.7-3.7-1.15-5.69-1.56c-.78-.15-1.55-.3-2.31-.44c0-1.02,0-2.01,0-3c3.2,.09,5.93-.09,9-1c-.21-.83-.42-1.63-.62-2.44C519,364,519,364,517.6,363.41ZM513,365c1.65,.33,3.3,.66,5,1c-.33,.66-.66,1.32-1,2c-1.65,0-3.3,0-5,0c.33-.99,.66-1.98,1-3Z"/>\r
  <path d="M524,363c-.34,.34-.67,.67-1,1c-.05,1.33-.1,2.67-.09,4c.01,.53,.02,1.05,.03,1.56c.01,1.82,.03,3.63,.06,5.44c1.02,.34,2.01,.67,3,1c-.21-4.18-.34-7.35,2-11c1.36,.34,2.68,.67,4,1c0,3.06,0,6.03,0,9c1.02,.34,2.01,.67,3,1c.19-4.24,.79-8.51-2-12c-2-.87-2-.87-4-1c-.68,.68-1.34,1.34-2,2c-1.02-.68-2.01-1.34-3-2Z"/>\r
  <path d="M555,363c0,.68,0,1.34,0,2c-.08,3.82-.18,7.31,1,11c.34-1.33,.68-2.66,1-4c.44-2.69,.44-2.69,1-5c2-1,2-1,4-3c-1.02,0-2.01,0-3,0c-.68,0-1.34,0-2,0c-.68-.34-1.34-.67-2-1Z"/>\r
  <path d="M103,364c-.34,.68-.67,1.34-1,2c1.98-.1,1.98-.1,2.38-.12C107,366,107,366,109,368c-2.71,.86-2.71,.86-8,3c0,1.7,0,3.35,0,5c1.7,.68,3.35,1.34,5,2c.68-.68,1.34-1.34,2-2c1.02,.68,2.01,1.34,3,2c.85-1.9,1.04-2.82,.56-4.87c-.19-.73-.37-1.43-.56-2.13c.02-.89,.04-1.76,.06-2.62C111,366,111,366,109,364c-1.51-.2-1.51-.2-6,0Zm2,7c1.32,.33,2.64,.66,4,1c-.33,.99-.66,1.98-1,3c-.99,0-1.98,0-3,0c0-1.33,0-2.67,0-4Z"/>\r
  <path d="M115,364c0,4.33,0,8.67,0,13c.68,0,1.34,0,2,0c.5-1.31,.5-1.31,1-3c0-2.84,.4-5.24,1-8c1.36,.34,2.68,.67,4,1c0,3.4,0,6.7,0,10c1.02,0,2.01,0,3,0c-.09-3.86,.11-7.22,1-11c1.36,.34,2.68,.67,4,1c0,3.4,0,6.7,0,10c1.02,0,2.01,0,3,0c.12-4.1-.35-7.96-1-12c-2.38-.62-2.38-.62-5-1c-.68,.68-1.34,1.34-2,2c-.42-.36-.84-.71-1.25-1.06c-1.75-.94-1.75-.94-3.69-.5c-.7,.19-1.38,.37-2.06,.56c-1.36-.34-2.68-.67-4-1Z"/>\r
  <path d="M166,364c0,1.02,0,2.01,0,3c1.7-.34,3.35-.67,5-1c0,1.02,0,2.01,0,3c-2.37,.25-2.37,.25-5,1c-1.31,2.06-1.31,2.06-2,4c.45,.51,.88,1.01,1.31,1.5C167,377,167,377,175,377c.22-4.85,.19-8.62-2-13c-2.38,0-4.69,0-7,0Zm2,7c1.32,.33,2.64,.66,4,1c-.33,.99-.66,1.98-1,3c-.99,0-1.98,0-3,0c0-1.33,0-2.67,0-4Z"/>\r
  <path d="M177,364c0,.34,0,.67,0,1c2.21,4.26,4,8.16,4,13c-1.88,1.88-2.34,2.57-3,5c.68,0,1.34,0,2,0c4.31-3.59,4.31-3.59,9-18c-.68-.34-1.34-.67-2-1c-2.11,2.39-2.11,2.39-2.85,8.57c-.13,1.19-.13,1.19-.15,1.43c-1.53-1.96-2.26-3.76-2.94-6.12c-.4-1.58-.4-1.58-1.06-2.88c-1.57-.68-1.57-.68-3-1Z"/>\r
  <path d="M209,364c-2.89-.55-5.34-.33-8,1c-1.59,2.35-2.02,3.65-1.87,6.5c1.08,3.11,2.19,4.57,4.87,6.5c2.86-.07,4.43-.63,6.81-2.19c1.4-2.12,1.62-3.78,1.47-6.31c-.48-2.57-1.32-3.8-3.28-5.5Zm-5,2c1.65,.33,3.3,.66,5,1c.75,2.25,.75,2.25,1,5c-1.15,1.7-2.39,2.68-4,4c-1.44-.69-1.44-.69-3-2c-.81-2.44-.81-2.44-1-5c.94-1.81,.94-1.81,2-3Z"/>\r
  <path d="M215,364c0,4.33,0,8.67,0,13c1.02,0,2.01,0,3,0c0-3.4,0-6.7,0-10c1.36-.34,2.68-.67,4-1c2,2,2,2,2.2,4.16c-.03,.84-.05,1.65-.07,2.47c-.02,.84-.04,1.65-.06,2.47c-.02,.65-.05,1.27-.07,1.9c.68,0,1.34,0,2,0c1.05-2.77,1.15-5.05,.69-8c-.83-2.41-1.6-3.53-3.69-5c-.66,.13-1.3,.25-1.94,.38c-.7,.21-1.38,.41-2.06,.62c-1.36-.34-2.68-.67-4-1Z"/>\r
</svg>\r
`;function X2(i){const e=new DOMParser().parseFromString(W2,"image/svg+xml"),t=Array.from(e.querySelectorAll("path"),s=>new Path2D(s.getAttribute("d")));i.fillStyle=i.strokeStyle="#fff",i.textAlign="center",i.save(),i.translate(65,38),i.scale(480/633,304/402);for(const s of t)i.fill(s);i.restore(),i.save(),i.translate(253,358),i.scale(4.45,4.45),i.fill(pc),i.restore(),i.font="500 79px Arial",i.fillText("iPod",305,599,153),i.font="500 27px Arial",i.fillText("Special Edition",305,645),i.save(),i.beginPath(),i.roundRect(278,672,54,42,7),i.fill(),i.globalCompositeOperation="destination-out",i.font='300 31px "Helvetica Neue", Arial, sans-serif',i.fillText("U2",305,703),i.restore(),i.lineWidth=3.2,i.beginPath(),i.roundRect(251,809,108,49,7),i.stroke(),i.font="bold 30px Arial",i.fillText("30GB",305,845),i.font="10px Arial",i.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451),i.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426);const n=new DOMParser().parseFromString(ju,"image/svg+xml");i.save(),i.translate(305-221/2,930);for(const s of Array.from(n.querySelectorAll("path")))i.fill(new Path2D(s.getAttribute("d")),"evenodd");i.restore()}function q2(i,e){const t=i.geometry.getAttribute("position"),n=[];for(let c=0;c<t.count;c++)n.push(.5-t.getX(c)/6.1,.5+t.getY(c)/10.4);i.geometry.setAttribute("uv",new nt(n,2));const s=Pl(!1),r=Pl(!0);function o({pbr:c,normal:l,tone:u}){e.roughnessMap=c,e.metalnessMap=c,e.normalMap=l,e.normalScale.set(1,1),e.map=u,e.needsUpdate=!0}let a=!1;return o(s),c=>{a!==c&&(a=c,o(a?r:s))}}function Pl(i){const n=document.createElement("canvas");n.width=1220,n.height=2080;const s=n.getContext("2d",{willReadFrequently:!0});if(s.scale(2,2),i)X2(s);else{s.fillStyle=s.strokeStyle="#fff",s.textAlign="center",s.save(),s.translate(253,358),s.scale(4.45,4.45),s.fill(pc),s.restore(),s.font="500 79px Arial",s.fillText("iPod",305,599,153),s.save(),s.translate(305,704),s.scale(1.65,1.65),s.translate(-115.405/2,-32.127/2),new DOMParser().parseFromString(G2,"image/svg+xml").querySelectorAll("path").forEach(b=>s.fill(new Path2D(b.getAttribute("d")))),s.restore(),s.lineWidth=3.2,s.beginPath(),s.roundRect(251,809,108,49,7),s.stroke(),s.font="bold 30px Arial",s.fillText("30GB",305,845),s.font="10px Arial",s.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451),s.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426);const A=new DOMParser().parseFromString(ju,"image/svg+xml");s.save(),s.translate(305-221/2,930),A.querySelectorAll("path").forEach(b=>{s.fill(new Path2D(b.getAttribute("d")),"evenodd")}),s.restore()}const r=1220*2080,o=s.getImageData(0,0,1220,2080).data,a=new Float32Array(r);for(let _=0;_<r;_++)a[_]=o[_*4+3]/255;const c=new Float32Array(r);for(let _=1;_<2079;_++){const A=_*1220;for(let b=1;b<1219;b++){const T=A+b,E=a[T];E===0&&a[T-1]===0&&a[T+1]===0&&a[T-1220]===0&&a[T+1220]===0||(c[T]=(E*4+(a[T-1]+a[T+1]+a[T-1220]+a[T+1220])*2+a[T-1220-1]+a[T-1220+1]+a[T+1220-1]+a[T+1220+1])/16)}}const l=new Uint8Array(r*4),u=new Uint8Array(r*4),h=new Uint8Array(r*4),d=i?[44,48,54]:[255,255,255],f=i?[216,220,223]:[194,197,201],g=i?10:9,v=i?112:122,m=i?212:184,p=i?.25:.14,y=i?.08:.06;for(let _=0;_<2080;_++){const A=_*1220,b=_>0?_-1:0,T=_<2079?_+1:2079;for(let E=0;E<1220;E++){const w=A+E,M=w*4,R=a[w];if(R===0){l[M]=d[0],l[M+1]=d[1],l[M+2]=d[2],l[M+3]=255,u[M]=255,u[M+1]=g,u[M+2]=255,u[M+3]=255,h[M]=128,h[M+1]=128,h[M+2]=255,h[M+3]=255;continue}let P=Math.imul(E^2654435761,2246822507)^Math.imul(_^3266489909,668265261);P=Math.imul(P^P>>>15,739982445);const I=((P>>>24)/255-.5)*2,D=((P>>>16&255)/255-.5)*2,N=((P>>>8&255)/255-.5)*2,F=I*4*R;l[M]=Math.max(0,Math.min(255,Math.round(d[0]+(f[0]-d[0])*R+F))),l[M+1]=Math.max(0,Math.min(255,Math.round(d[1]+(f[1]-d[1])*R+F))),l[M+2]=Math.max(0,Math.min(255,Math.round(d[2]+(f[2]-d[2])*R+F))),l[M+3]=255;const H=g+(v-g)*R+D*9*R;u[M]=255,u[M+1]=Math.max(0,Math.min(255,Math.round(H))),u[M+2]=Math.round(255-(255-m)*R),u[M+3]=255;const X=E>0?E-1:0,Y=E<1219?E+1:1219,G=c[b*1220+X],B=c[b*1220+E],z=c[b*1220+Y],ne=c[A+X],ge=c[A+Y],q=c[T*1220+X],k=c[T*1220+E],j=c[T*1220+Y],ae=(z+2*ge+j-(G+2*ne+q))*.25,oe=(q+2*k+j-(G+2*B+z))*.25;let se=ae*p*R+D*y*R,Se=oe*p*R+N*y*R,Ve=1;const ke=1/Math.hypot(se,Se,Ve);se*=ke,Se*=ke,Ve*=ke,h[M]=Math.round((se*.5+.5)*255),h[M+1]=Math.round((Se*.5+.5)*255),h[M+2]=Math.round((Ve*.5+.5)*255),h[M+3]=255}}function x(_,A){const b=new Zs(_,1220,2080);return b.flipY=!0,b.colorSpace=A,b.generateMipmaps=!0,b.minFilter=Gn,b.magFilter=Rt,b.anisotropy=8,b.needsUpdate=!0,b}return{pbr:x(u,dn),normal:x(h,dn),tone:x(l,Ut)}}function Ks(){const i=document.createElement("canvas");i.width=640,i.height=480;const e=i.getContext("2d");e.scale(2,2);const t=new js(i);return t.colorSpace=Ut,t.anisotropy=8,{ctx:e,texture:t}}const Uo=[..."0123456789"],Fo=5;function Y2(i){const{ctx:e,texture:t}=Ks(),n=[];let s="",r="0",o=!1,a=0,c=0;function l(){const p=Uo.slice();for(s="";s.length<4;)s+=p.splice(Math.floor(Math.random()*p.length),1)[0];n.length=0,r="0",o=!1,a=c=0}function u(){return n.at(-1)?.score==="4A0B"}function h(p,y,x,_,A,b=!1){e.font=(b?"600 ":"")+_+'px "Source Sans 3", sans-serif',e.fillStyle=A,e.fillText(p,y,x)}function d(){const p="#273846",y="#566a7a";e.fillStyle="#f5f7f9",e.fillRect(0,0,320,240);const x=e.createLinearGradient(0,0,0,22);x.addColorStop(0,"#fbfdff"),x.addColorStop(1,"#adbcc9"),e.fillStyle=x,e.fillRect(0,0,320,22),e.textAlign="center",h(o?"Guess History":"1A2B",160,17,17,p,!0),e.textAlign="left",h("Guess",12,42,14,y,!0),e.textAlign="right",h("Result",306,42,14,y,!0);const _=n.slice(a,a+Fo);if(_.length||(e.textAlign="center",h("Guess four different digits.",160,97,17,p),h("A: right position   B: other position",160,120,15,y)),_.forEach((A,b)=>{const T=47+b*23;e.fillStyle=b%2?"#f4f6f9":"#e5ecf2",e.fillRect(0,T,320,23),e.textAlign="left",h(String(a+b+1),12,T+17,14,y),h(A.code.split("").join("  "),51,T+18,18,p,!0),e.textAlign="right",h(A.score,306,T+18,18,p,!0)}),e.textAlign="center",o)h(_.length?a+1+"–"+(a+_.length)+" of "+n.length:"No guesses yet",160,191,16,p),h("Turn to scroll · Center to return",160,222,15,y);else if(u())h("Code cracked in "+n.length+"!",160,191,20,p,!0),h("Center: new game · Play: history",160,222,15,y);else{for(let A=0;A<4;A++){const b=84+A*39,T=A===r.length-1;e.fillStyle=T?"#337ccc":"#e0e7ee",e.fillRect(b,168,35,36),h(r[A]??"–",b+17.5,194,23,T?"#fff":p,!0)}h((r.length===4?"Center: submit":"Center: next digit")+" · Play: history",160,228,15,y)}t.needsUpdate=!0,i()}function f(){a=Math.max(0,n.length-Fo)}function g(){o=!o,c=0,f(),d()}function v(p){c+=p;const y=Math.trunc(c/.2);if(y){if(c-=y*.2,o)a=Math.max(0,Math.min(Math.max(0,n.length-Fo),a+y));else if(!u()){const x=r.slice(0,-1),_=Uo.filter(b=>!x.includes(b)),A=_.indexOf(r.slice(-1));r=x+_[((A+y)%_.length+_.length)%_.length]}d()}}function m(){if(o)return g();if(u())l();else if(r.length<4)r+=Uo.find(p=>!r.includes(p));else{const p=[...r].filter((x,_)=>s[_]===x).length,y=[...r].filter(x=>s.includes(x)).length;n.push({code:r,score:p+"A"+(y-p)+"B"}),r="0",f()}d()}return l(),{texture:t,hint:"Turn to change a digit. Center confirms. Play/Pause opens guess history.",open(){c=0,d()},close(){o=!1,f()},move:v,press:m,pause:g,back(){if(o)g();else if(!u()&&r.length>1)r=r.slice(0,-1),d();else return!1;return!0}}}const Z2=[0,15,30,60,90,120],Oo=6e4;function j2(i,e,t=n=>n){const n=Number(Jt("sleepDeadline"));let s=Number.isFinite(n)&&n>0?n:0,r;function o(){clearTimeout(r),s&&(s=0,Vt("sleepDeadline","0"))}function a(){return Math.max(0,Math.ceil((s-Date.now())/Oo))}function c(){if(clearTimeout(r),!s)return;const u=a();u?r=window.setTimeout(c,s-Date.now()-(u-1)*Oo):(o(),i()),e()}const l={name:"Sleep Timer",value:()=>a()?a()+" "+t("Minutes"):t("Off"),children:Z2.map(u=>({name:u?u+" Minutes":"Off",action(){return s=u?Date.now()+u*Oo:0,Vt("sleepDeadline",String(s)),c(),"back"}}))};return document.addEventListener("visibilitychange",c),window.addEventListener("pageshow",c),{menu:l,remaining:a,update:c,cancel:o}}function K2(i,e,t,n){const s=jr(640,64,()=>{}),r=s.image.getContext("2d"),o=new Ys({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),a=i(new rt(new on(5.04,.504),o),0,e-1.48,t+.002);a.visible=!1;let c;function l(){clearTimeout(c),a.visible=!1,n()}return{hide:l,show(u){r.clearRect(0,0,640,64),r.font='600 32px "Source Sans 3", sans-serif';const h=Math.min(630,Math.ceil(r.measureText(u).width)+48),d=r.createLinearGradient(0,4,0,60);d.addColorStop(0,"#fff"),d.addColorStop(1,"#d5dee7"),r.fillStyle=d,r.strokeStyle="#788795",r.lineWidth=2,r.beginPath(),r.roundRect((640-h)/2,4,h,56,8),r.fill(),r.stroke(),r.fillStyle="#252b30",r.textAlign="center",r.textBaseline="middle",r.fillText(u,320,32),s.needsUpdate=!0,a.visible=!0,n(),clearTimeout(c),c=window.setTimeout(l,8e3)}}}async function Tr(i,e){const t=await new Promise((n,s)=>{const r=indexedDB.open("ipod.voiceMemos",1);r.onupgradeneeded=()=>r.result.createObjectStore("recordings"),r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)});try{return await new Promise((n,s)=>{const r=t.transaction("recordings",i),o=e(r.objectStore("recordings"));r.oncomplete=()=>n(o.result),r.onabort=()=>s(r.error)})}finally{t.close()}}function J2(i,e,t){const n={name:"Voice Memos",children:[],prepare:T},s=new Audio;let r=[],o,a,c=!1,l=!1,u=!1,h=0,d=0,f=0,g,v=Jt("memoQuality")==="Stereo"?"Stereo":"Mono",m="";const p=new Intl.DateTimeFormat("en-US",{month:"numeric",day:"numeric"}),y=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),x=new Map;function _(N){const F=x.get(N);if(F)return F;const H=p.format(N)+" "+y.format(N),X={name:H},Y={initialIndex:()=>0,name:"Delete",heading:"Delete "+H+"?"};let G=!1;async function B(){if(!G){G=!0;try{await Tr("readwrite",z=>z.delete(N))}catch{G=!1,Y.heading="Could not delete. Retry?",b();return}g===N&&E(),r=r.filter(z=>z!==N),x.delete(N),b(),t(X,Y)}}return Y.children=[{name:"Cancel",action:()=>"back"},A("Delete",()=>{B()})],X.children=[A("Play",()=>{w(N)}),Y],x.set(N,X),X}function A(N,F,H){return{name:N,value:()=>H??"",action(){return F(),"stay"}}}function b(){if(c||l)n.children=[{name:c?"Waiting for microphone…":"Saving…"}];else if(a)n.children=[A("Retry Save",()=>{R()}),{name:m}];else if(o){const N=o.state==="paused";n.children=[A(N?"Resume":"Pause",M),A("Stop and Save",P)]}else n.children=[A("Record Now",()=>{I()}),A("Quality",()=>{v=v==="Mono"?"Stereo":"Mono",Vt("memoQuality",v),b()},v==="Stereo"?"High":"Low"),...r.map(_)],m&&n.children.splice(1,0,{name:m});u&&i()}async function T(){u=!0,b();try{r=(await Tr("readonly",N=>N.getAllKeys())).map(Number).reverse()}catch{m="Local storage unavailable"}b()}function E(){d++,g=void 0,s.pause();const N=s.getAttribute("src");N&&(s.removeAttribute("src"),s.load(),URL.revokeObjectURL(N))}async function w(N){if(g===N&&!s.paused){s.pause(),b();return}g!==N&&E();const F=++d;try{if(g!==N){const H=await Tr("readonly",X=>X.get(N));if(!u||F!==d)return;s.src=URL.createObjectURL(H),g=N}e(),await s.play()}catch{F===d&&(E(),m="Unable to play memo")}b()}s.onended=()=>{E(),b()};function M(N=n){if(N!==n){for(const[F,H]of x)H===N&&w(F);return}if(o?.state==="recording")o.pause();else if(o?.state==="paused")o.resume();else if(g!==void 0){w(g);return}b()}async function R(){if(!(!a||l)){l=!0,b();try{await Tr("readwrite",N=>N.add(a,f)),r=[f,...r],a=void 0,m=""}catch{m="Could not save locally"}finally{l=!1,b()}}}function P(){o&&o.state!=="inactive"&&o.stop()}async function I(){if(c||o||l||a)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){m="Microphone unavailable",b();return}E(),c=!0;const N=++h;b();let F;try{const H=v==="Stereo";if(F=await navigator.mediaDevices.getUserMedia({audio:{channelCount:{ideal:H?2:1},sampleRate:{ideal:H?44100:22050}}}),N!==h){F.getTracks().forEach(B=>B.stop());return}const X=F,Y=new MediaRecorder(X),G=[];Y.ondataavailable=B=>{B.data.size&&G.push(B.data)},Y.onstop=()=>{X.getTracks().forEach(B=>B.stop()),o=void 0,G.length?(a=new Blob(G,{type:Y.mimeType||G[0].type}),R()):(m="No audio recorded",b())},e(),Y.start(),o=Y,f=Date.now(),m=""}catch(H){F?.getTracks().forEach(X=>X.stop()),N===h&&(m=H instanceof DOMException&&H.name==="NotAllowedError"?"Microphone access denied":"Microphone unavailable")}finally{N===h&&(c=!1,b())}}function D(){u=!1,h++,c=!1,P(),E()}return window.addEventListener("pagehide",D),{menu:n,toggle:M,close:D}}const $2=[`Dear Steve,

On a train today you might see someone talking to a phone in one language and a stranger hearing them in another. Things like that are becoming ordinary. I wish you were here to see it.`,"I asked an AI to help me build your iPod again. It wrote code in seconds. I spent much longer turning the little iPod over, trying to get the light on its steel back just right. I thought you’d understand.",`Thank you for making the iPod, Steve. You gave us the simple pleasure of picking a song, slipping it into a pocket, and watching the world go by. I wanted to give a little of that back to you.

Su`];function Q2(i,e){const t=i.getContext("2d"),n=48,s=new Uint16Array(n+1);let r,o,a=[],c,l=[0,0,0],u=0;function h(M,R){a.forEach((P,I)=>{M[I]!==l[I]&&P.gain.setTargetAtTime(M[I],P.context.currentTime,.012)}),c&&R!==u&&c.gain.setTargetAtTime(10**(R/20),c.context.currentTime,.012),l=M,u=R}const d=new Uint8Array(1024),f=new Float32Array(n),g=320,v=220;let m,p="",y="";const x=matchMedia("(prefers-reduced-motion: reduce)"),_=new Set;let A=0,b=-1/0;function T(M){const R=m===void 0?0:Math.max(0,M-m);if(m!==void 0&&R>=g+v){i.hidden=!0,m=void 0;return}if(A=requestAnimationFrame(T),!o||!t||M-b<(x.matches?200:32))return;b=M,m===void 0&&o.getByteFrequencyData(d);const P=(1-Math.min(1,R/g))**2,I=1-Math.max(0,R-g)/v,D=i.width/2,N=D/n,F=i.height*.8;t.clearRect(0,0,i.width,i.height);const H=e(0),X=e(1);if(H!==p||X!==y){const Y=t.createLinearGradient(0,0,i.width,0);Y.addColorStop(0,H),Y.addColorStop(1,X),t.fillStyle=Y,p=H,y=X}for(let Y=0;Y<n;Y++){if(m===void 0){let z=0;for(let ne=s[Y];ne<s[Y+1];ne++)z=Math.max(z,d[ne]);f[Y]=(z/255)**2*(F-3)}const G=2+f[Y]*P,B=I*Math.min(1,(n-Y)/6);for(const z of[D+Y*N,D-(Y+1)*N])t.globalAlpha=B,t.fillRect(z+1,F-G,N-2,G),t.globalAlpha=B*.2,t.fillRect(z+1,F+2,N-2,G*.19)}}function E(){if(cancelAnimationFrame(A),!o||document.hidden||!_.size&&(i.hidden||x.matches)){m=void 0,i.hidden=!0;return}_.size?(m=void 0,i.hidden=!1):m??=performance.now(),A=requestAnimationFrame(T)}document.addEventListener("visibilitychange",E);function w(M,R=!1){let P=!1;M.addEventListener("playing",()=>{_.add(M),E()});for(const I of["pause","waiting","ended","emptied","error"])M.addEventListener(I,()=>{_.delete(M),E()});return async function(){if(!(!t||!window.AudioContext))try{if(r??=new AudioContext,r.state!=="running"&&await r.resume(),P)return;if(!o){const N=r.createAnalyser();N.fftSize=d.length*2,N.smoothingTimeConstant=.78;for(let F=0;F<=n;F++){const H=40*350**(F/n);s[F]=Math.min(d.length,Math.max(F?s[F-1]+1:1,Math.round(H*N.fftSize/r.sampleRate)))}N.connect(r.destination),o=N}let D=r.createMediaElementSource(M);R&&(a=[160,1100,4500].map((N,F)=>{const H=r.createBiquadFilter();return H.type=["lowshelf","peaking","highshelf"][F],H.frequency.value=N,H.gain.value=l[F],D.connect(H),D=H,H}),c=r.createGain(),c.gain.value=10**(u/20),D.connect(c),D=c),D.connect(o),P=!0,E()}catch{E()}}}return{connect:w,configure:h}}const eg="modulepreload",tg=function(i){return"/ipod/"+i},Dl={},Ku=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(l){return Promise.all(l.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=o?.nonce||o?.getAttribute("nonce");s=c(t.map(l=>{if(l=tg(l),l in Dl)return;Dl[l]=!0;const u=l.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":eg,u||(d.as="script"),d.crossOrigin="",d.href=l,a&&d.setAttribute("nonce",a),document.head.appendChild(d),u)return new Promise((f,g)=>{d.addEventListener("load",f),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};function ng(i,e,t){const n=getComputedStyle(e),s=e.offsetTop,r=e.offsetWidth,o=e.firstElementChild.clientHeight;i.save(),i.fillStyle=getComputedStyle(e.closest(".ipod-lcd")).backgroundColor,i.fillRect(0,s,i.canvas.width,i.canvas.height-s),i.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,i.textBaseline="middle";for(const a of Array.from(e.children)){const c=a,l=c.offsetTop,u=c.classList.contains("selected");if(u){const v=i.createLinearGradient(0,l,0,l+o);v.addColorStop(0,"#6eb6f8"),v.addColorStop(1,"#2371ce"),i.fillStyle=v,i.fillRect(0,l,r,o)}i.fillStyle=u?"white":n.color;const h=l+o/2,d=c.querySelector(".lcd-setting-value"),f=c.querySelector(".lcd-menu-arrow"),g=d?d.offsetLeft:r-(f?38:14);i.save(),i.beginPath(),i.rect(14,l,Math.max(0,g-14),o),i.clip(),i.fillText(c.firstChild?.textContent??"",14,h),i.restore(),d&&i.fillText(d.textContent??"",d.offsetLeft,h),f&&(i.beginPath(),i.moveTo(r-28,h-8),i.lineTo(r-20,h),i.lineTo(r-28,h+8),i.lineWidth=4,i.strokeStyle=i.fillStyle,i.stroke())}if(!t.hidden){const a=i.canvas.width,c=i.createLinearGradient(r,0,a,0);c.addColorStop(0,"#b8c1ca"),c.addColorStop(.17,"#dbe2e8"),c.addColorStop(1,"#eaf0f4"),i.fillStyle=c,i.fillRect(r,s,a-r,t.offsetHeight);const l=t.firstElementChild,u=i.createLinearGradient(r,0,a,0);u.addColorStop(0,"#6388ae"),u.addColorStop(.09,"#77a3cf"),u.addColorStop(.24,"#b9d8ef"),u.addColorStop(.36,"#89b5df"),u.addColorStop(.6,"#7caddd"),u.addColorStop(1,"#94bfe9"),i.fillStyle=u,i.fillRect(r,s+l.offsetTop,a-r,l.offsetHeight)}i.restore()}function ig(i,e){const t=document.createElement("canvas");t.width=640,t.height=480,t.setAttribute("layoutsubtree",""),t.setAttribute("content","drawable"),i.setAttribute("drawable","");const n=document.createElement("div");n.className="lcd-source",n.setAttribute("aria-hidden","true"),n.append(t),document.body.append(n);const s=t.getContext("2d"),r=document.createElement("canvas");r.width=t.width,r.height=t.height;const o=r.getContext("2d"),a=r.cloneNode(),c=a.getContext("2d"),l=new js(r);l.colorSpace=Ut,l.anisotropy=8;const u=matchMedia("(prefers-reduced-motion: reduce)");let h,d=0,f=!1;function g(){l.needsUpdate=!0,e()}function v(){const E=h;if(h=void 0,!E&&d&&!u.matches)return;if(cancelAnimationFrame(d),d=0,!E||u.matches||!f){o.drawImage(t,0,0),f=!0,g();return}c.drawImage(r,0,0);const w=performance.now(),{width:M,height:R}=r,P=i.querySelector("header").offsetHeight,I=R-P,D=E==="forward"?1:-1;function N(F){const H=u.matches?1:Math.min(1,(F-w)/180),X=D*Math.round(M*H*(2-H));o.drawImage(t,0,0,M,P,0,0,M,P),o.drawImage(a,0,P,M,I,-X,P,M,I),o.drawImage(t,0,P,M,I,D*M-X,P,M,I),g(),d=H<1?requestAnimationFrame(N):0}N(w)}let m=!!(s.drawElementImage&&t.requestPaint),p=0,y=!1;const x=i.querySelector("header");let _="",A=-1;async function b(){if(!y){y=!0;try{const{default:E}=await Ku(async()=>{const{default:M}=await import("./html2canvas.esm-DXEQVQnt.js");return{default:M}},[]);let w;do{w=p;const M=await E(i,{scale:1,width:640,height:480,logging:!1,ignoreElements:R=>R.tagName==="CANVAS"||R.tagName==="MAIN"||R.id==="startup"});w===p&&(s.drawImage(M,0,0),_=x.outerHTML,v())}while(w!==p&&A!==p)}finally{y=!1}}}function T(E){E&&(h=E),p++,m?t.requestPaint():b()}if(m){let E=-1;t.append(i),t.addEventListener("paint",()=>{if(!(!m||E===p))try{s.drawElementImage(i,0,0,640,480),E=p,v()}catch{m=!1,n.append(i),T()}})}else n.append(i);return{texture:l,requestPaint:T,paintSelection(E,w){if(m||!f||h||_!==x.outerHTML){T();return}A=++p,ng(s,E,w),v()},get paintingSnapshot(){return y}}}const sg="data:audio/wav;base64,UklGRqQKAABXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YYAKAAAAAAAAAAAsACwAhgBZAAAAAABZAFkAAACn/wAAhgBZAPT+9P5ZAFkAp/9N/9T/hgCzACwAWQCzAIYAswDfAIYALAB6//T+Tf8AAAAA3wCSAQAA1P+GALMAZgFmAVkAev8sAN8ALAAsAIYAhgCGAAAAp/9ZAIYATf8h/wAATf96/1kATf+a/kH+uv3b/IH8mv6GACwAAACn/9T/swA5Ad8ALAAsAIH87vrU/3r/uv3U/ywAIf8U/qf/3wAAAN8AOQGGAHr/B/3B+hv7NP3H/pr++/t0+/T+swBmAewBOQHfADkBZgGzAL8B7AGzAJ8C+QLsAZIBZgEMAYYAvwGzAOwBjASSAdT/LADfAAwB3wAsAK78x/4MAfv7gfzH/kH+bv70/nr/jv30/gwBjv0U/tT/bv4U/hT+Qf6a/lkAZgGzAAwBkgFmAQAAbv5B/iH/WQAsADkBvwEh//T+swDfACwAIf/H/nr/DAHfAN8ARgJZAPT+OQFyAjkB5/37+2H9If/sAQUE3wCO/Xr/7AEMAW7+uv05AWYBWQDMAvkCOQH0/jT9FP4MAXICOQFyApIBbv5ZAFkAIf8AANT/mv4H/dT/AABN//kCswAU/m7+5/3n/fT+kgH0/gf9swBB/tv8AACGAHr/Qf4U/pr+bv7n/UH+If9u/sf+9P4U/uf99P6zAHr/x/4sAAAAswDfAE3/mv4h/9T/p//U/wwBJQMFBJIB1P/U/9T/1P/U/7MAhgAsALMAkgFGAhkCvwFGAp8CkgHn/dv8hgCSAZIB5QRsBVID7AFmAZIBev8AAOUEMgTfAAwBDAEMAQwBWQCn/6f/hgCGABT+lPrh+Qf9p/96/7r9bv4sAE3/x/6n/wAAAAC1+RDskeFK5mH9KBzZMX8xVRyO/evh2dXY3ALy2AqCHHsfXRJGAqL0tutD8Cf8ZQjXEaMUKg5h/YPuV+c36IL1bAXKEN0VUBHFBY/2nPA19jT9pQa9DyoOXwSU+uLy4vJU/DcPwCi6KyUKGOJuyWjFE9eP9u8aZTbkOfsip//Y4yzZ8t6j7dT/PRMuIPUe0Q0V9zfo/uYC8uwBJBFcGd0V3gfI91zyHPTo9k3/MgRmAQAALABmAYYALABfBPkC9P5mAX8DUgPZA1IDOQH0/o79Qf4sAJr+gfz0/nICEgXFBdkDAAAb+074m/cB+RT+fwOlBtIGfwOa/kj7+/s0/SH/nwLMAmYBWQDn/Sf8zvu6/fT+If/sAawDUgNGAiH/J/zO+xT+WQCSAX8D7AHfAFIDZgEU/o79x/5N/7r9bv7fAL8BcgLfAOf9NP1u/qf/1P8h/+f9jv2O/dv8jv2a/m7+Tf85AcwCOQFh/TT95/0H/W7+p/96/yH/FP66/a789P4ZAm7+uv1GAgwBmv70/mYBcgJB/if8FP66/dv8Qf70/tT/3wCGAE3/5/2a/kH+FP4ZAn8DDAHU/wAAswBN/0H+WQBN/479FP4h/xkCjAQlA9T/ev8ZAsf+NP2GAEH+Tf+sAyUDWQCa/tT/If8h/wwBmv6zAOUEzAKn/0H+p/8sACH/9P4sAOwBDAFN//T+If/U/ywA7AFSAwAAFP45AZIBLAAh/7r9bv4AAAwBev8U/t8ADAFN//T+If9mAZ8CkgFB/hT+hgAH/Sf8If8AACwAp/+n/6f/9P7b/Af91P+zADkB9P50+/v7mv4sAEH+p/8lAywATf8AAAAAswAsAE3/ev9yAlkAQf7sAQAATf8lA38DZgF6/wAA1P8AAIYAx/4MAX8DGQKGAAAAWQDU/9T/swBZACwALADU/3r/p/9N//T+x/4h/4YAAABN/wAAp/9N/3r/p/9N/03/Tf/H/oYA3wB6/98ARgI5AXr/If/fAOwBLAAh/1kAWQDU/1kAhgAsAHr/1P8MAd8A3wAsAKf/swAMAaf/mv56/7MALAAAALMAGQIlA+wBLABZADkB3wDU/7MAOQGzADkBLABN/98AvwEMAU3/If+zAFkA1P8AAG7+Yf30/jkBGQJZAPT+1P8sAKf/LAAAAKf/AADU/3r/1P8MAXICDAF6/wAAWQAsAFkAWQAsAAAAswCGACwA3wCGAIYADAGzACwALADfAKf/ev85Acf+uv0AAHr/x/5N/wAAev9B/nr/AAB6/4YAWQAAAIYAhgDU/3r/p/8sAIYAp/8AAHICJQO/AQAAp/9ZAHr/ev+zAFkALACGACwA1P/U/9T/Tf/U/4YAp//U/7MAhgCGAHr/5/3b/GH9Tf96/ywAkgE5AbMAhgBZAFkAWQCGAIYAswCGAAAALAAsACwAhgCGAIYA3wDMAjIEnwLfANT/If8h/03/1P8sAKf/p/9mASwAbv70/sf+mv7U/2YBzALsAdT/Tf96/5r+Qf7U/1kALABN/yH/3wAsAE3/DAGGAJr+9P4AAKf/x/66/SH/cgJmAaf/DAFmAYYAhgBZAIYALAB6/0H+x/6zAFkAIf+a/sf+p/8AACwALADH/iH/DAEsAE3/p/9N/8f+mv4h/5r+bv5N/8f+9P4h/0H+9P4sADkBev/0/jkBev9B/iwAp/8h/03/ev9N/3r/WQCn/03/1P9N/3r/p/+n/3r/p//U/3r/p/96/03/hgA5AQwBWQDU/3r/If9ZAGYBWQDU/wAA1P/U/9T/p/8AAIYAZgFGAmYB1P+zABkCOQEAAKf/ZgG/AfT+9P4sAPT+Tf/U//T+If8AAN8AOQEAAE3/ZgFmAXr/LACzAAAA9P56/zkB1P96/wAA9P7U/4YAp/8h/6f/hgDU/1kADAEsAN8AkgGzACwAWQCGAIYAhgBZAFkAswAAACH/p/+zADkBDAGGADkBDAGGADkBswDU/9T/1P+n/wAAWQCn/9T/LAD0/nr/WQBN/8f+Tf8sALMAAADH/nr/DAEAAHr/WQCzALMALAAMATkBAABZAAAAIf8AALMAswBZAFkAhgCGALMAWQB6/yH/p/8sAIYALADU/6f/p/9ZAKf/x/4AAIYALADU/9T/AAAAACwAp/96/wAAp//U/ywAAAB6/yH/1P8sANT/AAAsAFkAp/9N/yH/ev+n/8f+p/85AdT/ev8sACwALAAsACwAWQCGACwAAADU//T+x/5N/03/ev8AAIYAAAAh/3r/9P70/qf/p/+n/6f/LACGAAAAhgBZAE3/ev/U/6f/1P8sALMAWQAsAFkAAACn/9T/1P96/6f/AACGAIYAWQCzAIYALABZAFkAAACn/9T/WQCzAFkAAACn/3r/p/+n/6f/p//U/ywALAAsAFkA1P9N/6f/AADU/6f/p/8AAFkAAACn/9T/p/8AAFkAAACn/9T/LADU/wAAhgAAAKf/AADU/9T/AADU/6f/AAAAAKf/LAAsANT/AAAsACwAAAAsACwA1P/U/9T/1P/U/wAAAAAAAAAAAAAAANT/1P8sAAAA1P8sACwALAAAANT/AAAAAAAAAAAAAAAAAAAAANT/AAAsACwAAAAAAAAA1P8AAAAAAAAAAAAALAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";let qn,Ms,ko,Ll=0;function Ju(i){return ko??=fetch(sg).then(e=>{if(!e.ok)throw new Error(`Click-wheel sound returned HTTP ${e.status}`);return e.arrayBuffer()}).then(e=>i.decodeAudioData(e)).catch(e=>{throw ko=void 0,e}),ko}async function rg(){window.AudioContext&&(qn??=new AudioContext({latencyHint:"interactive"}),await Ju(qn))}function og(){const i=qn;if(!i)return;const e=++Ll,t=performance.now();Promise.all([Ju(i),i.state==="running"?void 0:i.resume()]).then(([n])=>{if(e!==Ll||performance.now()-t>150)return;Ms||(Ms=i.createGain(),Ms.gain.value=.5,Ms.connect(i.destination));const s=i.createBufferSource();s.buffer=n,s.connect(Ms),s.start()}).catch(()=>{})}function Nl(){window.AudioContext&&(qn??=new AudioContext({latencyHint:"interactive"}),qn.state!=="running"&&qn.resume().catch(()=>{}))}function ag(){if(!qn||qn.state!=="running")return;const i=qn;for(let e=0;e<6;e++){const t=i.currentTime+Math.floor(e/2)*.85+e%2*.21,n=i.createOscillator(),s=i.createGain();n.frequency.value=880,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.12,t+.01),s.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(s).connect(i.destination),n.onended=()=>{n.disconnect(),s.disconnect()},n.start(t),n.stop(t+.16)}}function Il(i){const[e,t,n]=i.replace(",",".").split(":").map(Number);return e*3600+t*60+n}function cg(i){const e=[];for(const t of i.trim().replace(/\r/g,"").split(/\n[ \t]*\n/)){const n=t.match(/^(?:\d+\n)?(\d+:\d{2}:\d{2}[,.]\d{3}) --> (\d+:\d{2}:\d{2}[,.]\d{3})[^\n]*\n([\s\S]+)/);if(!n)continue;const s=Il(n[1]),r=Il(n[2]);r>s&&e.push({start:s,end:r,text:n[3].trim()})}return e.sort((t,n)=>t.start-n.start)}function lg(i,e){const t=document.createElement("section");t.className="lcd-lyrics";let n=[],s="",r,o,a=-1,c=0,l,u;function h(){clearTimeout(u),l=void 0}function d(){const f=i(),g=n.findIndex(p=>p.end>f),v=g>=0&&n[g].start<=f?g:-1,m=g<0?Math.max(0,n.length-1):g;return a===v&&c===m?!1:(a=v,c=m,!0)}return{panel:t,follow:h,sync:d,async open(f){if(h(),o===f&&n.length)return;r?.abort();const g=r=new AbortController;o=f,n=[],s="Loading lyrics…";try{const v=await fetch("/ipod/"+f,{signal:g.signal});if(!v.ok)throw new Error("Unavailable subtitles");const m=cg(await v.text());if(g.signal.aborted)return;n=m}catch{if(g.signal.aborted)return}s="Lyrics unavailable",d(),e()},turn(f){n.length&&(l=Math.max(0,Math.min(n.length-1,(l??c)+f)),clearTimeout(u),u=window.setTimeout(()=>{h(),e()},3e3),e())},render(){if(d(),t.replaceChildren(),!n.length){t.textContent=s;return}const f=Math.max(0,Math.min((l??c)-1,n.length-3));for(let g=f;g<Math.min(f+3,n.length);g++){const v=document.createElement("p");v.textContent=n[g].text,v.classList.toggle("current",g===a),t.append(v)}}}}const ug="/ipod/assets/shuffle-1766485-CcEcisVS.png",hg="/ipod/assets/repeat-8462984-Dvc8Fgxi.png";function $u(i){const e=Number(Jt("rating."+i.file));return Number.isInteger(e)&&e>=0&&e<=5?e:0}function Ul(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function dg(i,e,t,n,s){const r=new Audio,o=e.connect(r,!0);r.preload="none",r.volume=t.playbackVolume;let a=[],c=[],l=t.shuffle;function u(k){if(k==="Songs")return Ul(c);if(k!=="Albums")return c.slice();const j=new Map;for(const ae of c){const oe=JSON.stringify([ae.artist,ae.album]);j.has(oe)||j.set(oe,[]),j.get(oe).push(ae)}return Ul([...j.values()]).flatMap(ae=>ae.sort((oe,se)=>oe.track-se.track))}function h(){const k=a[d];k&&t.shuffle!==l&&(a=u(t.shuffle),d=a.indexOf(k)),l=t.shuffle,r.volume=t.playbackVolume,r.playbackRate=k?.kind==="audiobook"?t.audiobookRate:1;const j=k?.gainDb;e.configure(t.eq,t.soundCheck&&typeof j=="number"&&Number.isFinite(j)?Math.max(-24,Math.min(12,j)):0)}let d=-1,f="",g=0,v="progress",m,p=-1;const y=document.createElement("section");y.className="lcd-playing",y.innerHTML=`<div class="lcd-counter"><span class="lcd-track-count"></span><span class="lcd-play-modes"><i class="lcd-repeat-mode" aria-label="Repeat"></i><i class="lcd-shuffle-mode" aria-label="Shuffle"></i></span></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-rating" role="img"></div>
    <div class="lcd-times"><span></span><span></span></div>`;const x=y.querySelector(".lcd-rating");for(let k=0;k<5;k++)x.append(document.createElement("span"));const _=lg(()=>r.currentTime,()=>{v==="lyrics"&&!y.hidden&&i()});y.append(_.panel);const A=y.querySelector("img");A.onload=i,A.onerror=()=>{v==="artwork"&&(v="rating"),i()};const b=y.querySelector(".lcd-track-count"),T=y.querySelector(".lcd-repeat-mode"),E=y.querySelector(".lcd-shuffle-mode");T.style.setProperty("--play-mode-icon",`url("${hg}")`),E.style.setProperty("--play-mode-icon",`url("${ug}")`);const[w,M,R]=Array.from(y.querySelectorAll(".lcd-credits > *")),P=y.querySelector(".lcd-level > div"),[I,D]=Array.from(y.querySelectorAll(".lcd-times span"));function N(k){return`${Math.floor(k/60)}:${String(k%60).padStart(2,"0")}`}function F(){clearTimeout(m),_.follow(),v="progress"}function H(k){v="volume",r.volume=t.adjustPlaybackVolume(k),clearTimeout(m),m=window.setTimeout(()=>{F(),y.hidden||i()},2e3),i()}function X(){f="",o(),r.play().catch(k=>{k.name!=="AbortError"&&(f="Unable to play",i())})}let Y,G;function B(){if(G?.kind==="audiobook"){const k=r.ended?0:Y??r.currentTime;Vt("book."+G.file,String(k))}}function z(k){const j=k.chapters;if(!j?.length)return-1;const ae=j.findIndex(oe=>oe.start>(Y??r.currentTime));return ae<0?j.length-1:ae-1}let ne=0;function ge(){a[d]&&(B(),Vt("playback",JSON.stringify({file:a[d].file,seconds:r.ended&&G?.kind==="audiobook"?0:Y??r.currentTime,queue:a.map(k=>k.file),original:c.map(k=>k.file)})),ne=performance.now())}r.onloadedmetadata=()=>{Y!==void 0&&Number.isFinite(r.duration)&&(r.currentTime=Math.min(Y,r.duration),Y=void 0)},r.addEventListener("seeked",ge),window.addEventListener("pagehide",ge),document.addEventListener("visibilitychange",()=>{document.hidden&&ge()});function q(k,j,ae){const oe=v==="lyrics";B(),F(),d=k;const se=a[k];G=se;const Se=se.kind==="audiobook"?Number(Jt("book."+se.file)):0;Y=ae??j??(Number.isFinite(Se)&&Se>0?Se:void 0),g=$u(se);const Ve="/ipod/";r.src=Ve+se.file,oe&&se.lyrics&&(v="lyrics",_.open(se.lyrics)),h(),A.getAttribute("src")!==Ve+se.cover&&(A.src=Ve+se.cover),M.textContent=se.artist,R.textContent=se.album,j===void 0?(X(),ge()):(r.preload="metadata",r.load()),i()}return r.onplay=i,r.onpause=()=>{ge(),i()},r.ondurationchange=r.ontimeupdate=()=>{if(!r.paused&&performance.now()-ne>=5e3&&ge(),v==="lyrics"){!y.hidden&&_.sync()&&i();return}!y.hidden&&v!=="volume"&&(p!==Math.floor(r.currentTime)||y.dataset.duration!==String(r.duration))&&i()},r.onerror=()=>{f="Unable to play",i()},r.onended=()=>{!r.ended||!a[d]||(G?.kind==="audiobook"?ge():s(a[d]),t.repeat==="One"?q(d):d+1<a.length?q(d+1):t.repeat==="All"&&a.length?q(0):i())},{applySettings:h,restore(k){const j=Jt("playback");if(!(!j||d>=0))try{const ae=JSON.parse(j);if(!ae||!Number.isFinite(ae.seconds)||ae.seconds<0)return;const oe=new Map(k.map(Ve=>[Ve.file,Ve])),se=oe.get(ae.file);if(!se)return;const Se=Ve=>Array.isArray(Ve)?Ve.flatMap(ke=>oe.get(ke)??[]):[];a=Se(ae.queue),a.includes(se)||(a=[se]),c=Se(ae.original),c.includes(se)||(c=a.slice()),q(a.indexOf(se),ae.seconds)}catch{}},panel:y,get volume(){return Math.min(r.volume,t.volumeLimit)},get active(){return d>=0},get paused(){return r.paused},render(){const k=a[d],j=z(k);w.textContent=k.chapters?.[j]?.title??k.title,M.textContent=j>=0?k.title:k.artist,b.textContent=f||(j>=0?`Chapter ${j+1} of ${k.chapters.length}`:`${d+1} of ${a.length}`),T.hidden=t.repeat==="Off",T.dataset.mode=t.repeat==="One"?"one":"all",T.setAttribute("aria-label",t.repeat==="One"?"Repeat one":"Repeat all"),E.hidden=t.shuffle==="Off",E.dataset.mode=t.shuffle==="Albums"?"albums":"songs",E.setAttribute("aria-label",t.shuffle==="Albums"?"Shuffle albums":"Shuffle songs");const ae=Number.isFinite(r.duration)?r.duration:0;p=Math.floor(r.currentTime),y.dataset.duration=String(r.duration),y.dataset.mode=v,v==="lyrics"&&_.render(),v==="rating"&&(Array.from(x.children).forEach((se,Se)=>{se.textContent=Se<g?"★":"·"}),x.setAttribute("aria-label",g+" of 5 stars")),I.textContent=N(p),D.textContent=ae?"−"+N(Math.ceil(Math.max(0,ae-r.currentTime))):"−–:––";const oe=v==="volume"?r.volume:ae?r.currentTime/ae:0;P.style.width=`${100*Math.min(1,oe)}%`},start(k,j,ae,oe){c=k.slice(),l=t.shuffle,a=u(ae?"Songs":l);const se=ae?0:a.indexOf(k[j]);!ae&&l!=="Off"&&(a=[...a.slice(se),...a.slice(0,se)]);const Se=c;return q(ae||l!=="Off"?0:se,void 0,oe),Ve=>{c!==Se||r.ended||r.error||(Ve?r.pause():r.paused&&X())}},toggle(){d<0||(r.paused?X():r.pause())},skip(k){const j=G?.chapters;if(G&&j?.length){const ae=z(G),oe=k<0&&(Y??r.currentTime)-j[ae].start>3?ae:Math.max(0,ae+k);if(oe<j.length){r.readyState===0?Y=j[oe].start:(Y=void 0,r.currentTime=j[oe].start),ge(),i();return}}k<0&&(r.currentTime>3||d===0)?r.currentTime=0:d+k>=0&&d+k<a.length&&q(d+k)},startScan(k){if(d<0||!Number.isFinite(r.duration))return;const j=r.src,ae=!r.paused,oe=performance.now();r.pause();function se(){if(r.src!==j)return;const Ve=performance.now()-oe>1800?3:1;r.currentTime=Math.max(0,Math.min(r.duration-.05,r.currentTime+Ve*k))}se();const Se=window.setInterval(se,150);return()=>{clearInterval(Se),ae&&r.src===j&&X()}},nextDisplayMode(){clearTimeout(m);const k=a[d].lyrics;v==="rating"&&k?(v="lyrics",_.open(k)):v==="lyrics"||v==="rating"?F():v==="seek"?v=A.naturalWidth?"artwork":"rating":v=v==="artwork"?"rating":"seek",i()},resetBar:F,turn(k){if(v==="lyrics")return _.turn(k);if(v==="rating"){const j=Math.max(0,Math.min(5,g+k));j!==g&&(g=j,Vt("rating."+a[d].file,String(g)),n(),i())}else v==="seek"?(Number.isFinite(r.duration)&&(r.currentTime=Math.min(r.duration,Math.max(0,r.currentTime+k*5))),i()):H(k)}}}function fg(){const i=new Map;function e(t){const n=i.get(t);if(n)return n;let s={count:0,lastPlayed:0};try{const r=JSON.parse(Jt("plays."+t)??"null");r&&Number.isSafeInteger(r.count)&&r.count>0&&Number.isFinite(r.lastPlayed)&&(s={count:r.count,lastPlayed:r.lastPlayed})}catch{}return i.set(t,s),s}return{finish(t){const n={count:e(t.file).count+1,lastPlayed:Date.now()};i.set(t.file,n),Vt("plays."+t.file,JSON.stringify(n))},playlists(t){const n=t.filter(r=>e(r.file).count>0).sort((r,o)=>e(o.file).lastPlayed-e(r.file).lastPlayed),s=n.slice().sort((r,o)=>e(o.file).count-e(r.file).count);return{recent:n,most:s.slice(0,25)}}}}function pg(i){const e={name:"On-The-Go",songs:[],children:[]},t=[];let n=[];const s=c=>Array.isArray(c)?c.filter(l=>typeof l=="string"):[];try{const c=JSON.parse(Jt("onTheGo")??"[]");if(n=s(Array.isArray(c)?c:c?.draft),Array.isArray(c?.saved))for(const l of c.saved)t.push({menu:{name:`New Playlist ${t.length+1}`,songs:[]},files:s(l)})}catch{}const r=["Save Playlist","Clear Playlist"].map(c=>({name:c,initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:c,action(){if(!e.songs.length)return"back";if(c==="Save Playlist"){const l=e.songs.slice(),u={name:`New Playlist ${t.length+1}`,songs:l};t.push({menu:u,files:l.map(h=>h.file)}),i(u)}return e.songs=[],a(),"back"}}]}));function o(){const c=e.songs;e.children=c.length?[...c.map(l=>({name:l.title})),...r]:[]}function a(){n=e.songs.map(c=>c.file),Vt("onTheGo",JSON.stringify({draft:n,saved:t.map(c=>c.files)})),o()}return{menu:e,savedMenus:t.map(c=>c.menu),persist:a,restore(c){const l=new Map(c.map(h=>[h.file,h])),u=h=>h.flatMap(d=>l.get(d)??[]);e.songs=u(n);for(const h of t)h.menu.songs=u(h.files);o()}}}function mg(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.firstName=="string"&&typeof e.lastName=="string"&&!!(e.firstName+e.lastName).trim()&&Array.isArray(e.fields)&&e.fields.every(t=>t&&typeof t.label=="string"&&typeof t.value=="string")}function Bo(i,e){return(e?[i.lastName,i.firstName]:[i.firstName,i.lastName]).filter(Boolean).join(e?", ":" ")}function gg(){const i={name:"Contacts",children:[]};let e=[];return{menu:i,async load(){const t=await fetch("/ipod/contacts/library.json");if(!t.ok||t.headers.get("content-type")?.includes("text/html"))return;const n=await t.json();if(!Array.isArray(n)||!n.every(mg))throw new Error("Invalid contacts catalog");e=n},update(t,n){i.children=e.slice().sort((s,r)=>Bo(s,t).localeCompare(Bo(r,t))).map(s=>({name:Bo(s,n),contact:s}))}}}const Ps=4;function _g(i,e,t){for(const n of e.fields.slice(t,t+Ps)){const s=document.createElement("li");s.className="lcd-contact-field";const r=document.createElement("small");r.textContent=n.label;const o=document.createElement("span");o.textContent=n.value,s.append(r,o),i.append(s)}}function vg(i,e=t=>t){const t=["Movies","Music Videos","TV Shows","Video Podcasts"].map(m=>({name:m,children:[]})),n={name:"Videos",children:[...t]};async function s(){const m=await fetch("/ipod/videos/library.json");if(!m.ok||m.headers.get("content-type")?.includes("text/html"))return;const p=await m.json();if(Array.isArray(p))for(const y of t)y.children=p.filter(x=>x&&typeof x.title=="string"&&typeof x.file=="string"&&Array.isArray(x.categories)&&x.categories.includes(y.name)).map(x=>({name:x.title,video:x.file}))}const{ctx:r,texture:o}=Ks(),a=document.createElement("video");a.playsInline=!0,a.preload="none";let c=!1,l=!0,u=!1,h,d="";function f(){if(!c)return;if(r.fillStyle="#000",r.fillRect(0,0,320,240),a.readyState>=2&&a.videoWidth){const p=240/a.videoHeight,y=l?Math.min(320/a.videoWidth,p):p,x=a.videoWidth*y,_=a.videoHeight*y;r.drawImage(a,(320-x)/2,(240-_)/2,x,_)}const m=d?e(d):a.ended?e("Replay"):a.paused&&a.readyState>=2?e("Paused"):"";if(u&&!d&&Number.isFinite(a.duration)&&a.duration>0){const p=Math.floor(a.currentTime),y=Math.ceil(Math.max(0,a.duration-a.currentTime)),x=E=>`${Math.floor(E/60)}:${String(E%60).padStart(2,"0")}`,_=22,A=194,b=276,T=9;r.save(),r.beginPath(),r.roundRect(_,A,b,T,3),r.strokeStyle="rgba(255,255,255,.8)",r.lineWidth=1,r.fillStyle="rgba(0,0,0,.55)",r.fill(),r.stroke(),r.clip(),r.fillStyle="#f6f6f6",r.fillRect(_,A,b*Math.min(1,a.currentTime/a.duration),T),r.restore(),r.font="bold 13px sans-serif",r.fillStyle="#fff",r.save(),r.shadowColor="#222",r.shadowBlur=2,r.textAlign="left",r.fillText(x(p),_,222),r.textAlign="right",r.fillText("−"+x(y),_+b,222),r.restore()}else m&&(r.fillStyle="rgba(0,0,0,.72)",r.fillRect(0,212,320,28),r.fillStyle="#fff",r.textAlign="center",r.font="600 13px sans-serif",r.fillText(m,160,231));o.needsUpdate=!0,i()}function g(){h=void 0,f(),c&&!a.paused&&!a.ended&&a.requestVideoFrameCallback&&(h=a.requestVideoFrameCallback(g))}function v(){d="",a.play().catch(m=>{!c||m.name==="AbortError"||(d="Unable to play video",f())})}return a.onplaying=()=>{d="",h===void 0&&g()},a.ontimeupdate=()=>{"requestVideoFrameCallback"in a||f()},a.onloadeddata=a.onseeked=a.onpause=a.onended=f,a.onerror=()=>{d="Unable to load video",f()},{menu:n,texture:o,loadLibrary:s,open(m,p,y){c=!0,l=y,u=!1,a.src="/ipod/"+m,a.volume=p,v(),f()},toggle(){a.paused?v():a.pause()},get scrubbing(){return u},toggleScrubber(){u=!u,f()},seek(m){Number.isFinite(a.duration)&&(a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+m)))},setVolume(m){a.volume=m},close(){c=!1,h!==void 0&&a.cancelVideoFrameCallback(h),h=void 0,a.pause(),a.removeAttribute("src"),a.load()}}}const xg="/ipod/assets/breakdance-blue-Bsmvjc_L.webp",Sg="/ipod/assets/breakdance-handstand-CBN06EmE.webp",Mg="/ipod/assets/breakdance-profile-C1p5wprQ.webp",yg="/ipod/assets/breakdance-trio-DpGTCjrR.webp",Ag="/ipod/assets/campaign-pink-CEKyC_HX.webp",bg="/ipod/assets/campaign-purple-RODjmsAw.webp",wg="/ipod/assets/dance-blue-Ds4gfDfF.webp",Tg="/ipod/assets/dance-lime-CzjdZ8HW.webp",Eg="/ipod/assets/dance-magenta-DOeNnVAO.webp",Cg="/ipod/assets/dance-yellow-RH4hwqbl.webp",Rg="/ipod/assets/hip-hop-duet-Cvn7QuLk.webp",Pg="/ipod/assets/hip-hop-green-7xmP9EXA.webp",Dg="/ipod/assets/hip-hop-pink-8VpYNYbf.webp",Lg="/ipod/assets/portrait-fuchsia-CX_LhqIr.webp",Ng="/ipod/assets/portrait-headband-C6kimeS9.webp",Ig="/ipod/assets/portrait-mint-CT_gx3Z5.webp",Ug="/ipod/assets/portrait-scarlet-DKK-wY88.webp",Fg="/ipod/assets/portrait-sky-BphYGuXU.webp",Og="/ipod/assets/portrait-violet-zI_WgBBb.webp",kg="/ipod/assets/rock-green-CDS9XUw7.webp",Bg="/ipod/assets/rock-purple-cCXTPUTY.webp",zg="/ipod/assets/rock-yellow-3_dMfXfM.webp",Hg="/ipod/assets/saturday-blue-BOMiconG.webp",Vg="/ipod/assets/saturday-green-DHlVxpOD.webp",Gg="/ipod/assets/saturday-reach-beRkcB-g.webp",Wg="/ipod/assets/stereo-rock-duet-yw3cxo-B.webp",Xg="/ipod/assets/stereo-rock-gold-D57N45Eb.webp",qg="/ipod/assets/stereo-rock-jump-DJZm0RKF.webp",Yg="/ipod/assets/wired-green-C2svlXSB.webp",Zg="/ipod/assets/wired-orange-gQE8JwF6.webp",jg=["Off","Push Across","Push Down","Wipe Across","Wipe Down","Wipe From Center","Cube Across","Cube Down","Dissolve","Page Flip","Radial","Swirl"],Ct=320,yt=240,Fl=Uint16Array.from({length:256},(i,e)=>{const t=e/255;return Math.round(4095*(t<=.04045?t/12.92:((t+.055)/1.055)**2.4))}),Kg=Uint8ClampedArray.from({length:4096},(i,e)=>{const t=e/4095;return 255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055)});function Jg(i,e){const t=document.createElement("canvas");t.width=Ct,t.height=yt;const n=t.getContext("2d",{willReadFrequently:!0});function s(c){return n.drawImage(c,0,0,Ct,yt),n.getImageData(0,0,Ct,yt).data}const r=s(i),o=s(e),a=new ImageData(Ct,yt);return a.data.fill(255),(c,l)=>{for(let u=0;u<r.length;u+=4)for(let h=u;h<u+3;h++){const d=Fl[r[h]];a.data[h]=Kg[Math.round(d+(Fl[o[h]]-d)*l)]}c.putImageData(a,0,0)}}function Ol(i,e,t,n){const s=n?yt:Ct,r=n?Ct:yt,o=Math.sin(t),a=Math.cos(t);if(a<1e-4)return;const c=h=>{const d=(h-.5)*s,f=s/2,g=1/(1.6-.6*(a-d/f*o));return{pos:s/2+(d*a+f*o)*g,extent:r*g}};let l=c(0);const u=Math.ceil(s/2);for(let h=0;h<u;h++){const d=c((h+1)/u),f=d.pos-l.pos;if(f>0){const g=(r-l.extent)/2;n?i.drawImage(e,0,h*e.height/u,e.width,e.height/u,g,l.pos,l.extent,f+.6):i.drawImage(e,h*e.width/u,0,e.width/u,e.height,l.pos,g,f+.6,l.extent)}l=d}}function $g(i,e,t,n,s){const r=(o,a=0,c=0)=>i.drawImage(o,a,c,Ct,yt);if(e.startsWith("Cube")){i.fillStyle="#08090a",i.fillRect(0,0,Ct,yt);const o=s*Math.PI/2,a=e==="Cube Down",c=a?-1:1;Ol(i,t,-o*c,a),Ol(i,n,(Math.PI/2-o)*c,a);return}if(e.startsWith("Push")){const o=e==="Push Across"?Ct:0,a=o?0:-yt;r(t,-o*s,-a*s),r(n,o*(1-s),a*(1-s));return}if(r(t),i.save(),e==="Page Flip"){r(n);const o=Ct*(1-s),a=Math.sin(s*Math.PI)*54;if(o>0&&i.drawImage(t,0,0,t.width*o/Ct,t.height,0,0,o,yt),a>.1){i.beginPath(),i.moveTo(o,0),i.quadraticCurveTo(o-a*.45,yt*.5,o-a,yt),i.quadraticCurveTo(o+a*.25,yt*.58,o,0),i.clip();const c=i.createLinearGradient(o-a,0,o+a*.1,0);c.addColorStop(0,"#697480"),c.addColorStop(.55,"#eff1f3"),c.addColorStop(1,"#a3abb3"),i.fillStyle=c,i.fillRect(o-a,0,a*1.2,yt)}}else{if(i.beginPath(),e==="Wipe Across")i.rect(0,0,Ct*s,yt);else if(e==="Wipe Down")i.rect(0,0,Ct,yt*s);else if(e==="Wipe From Center")i.rect(Ct*(1-s)/2,yt*(1-s)/2,Ct*s,yt*s);else{const o=Math.hypot(Ct,yt)/2+2,a=-Math.PI/2,c=2*Math.PI*s,l=e==="Swirl"?Math.PI*1.5:0,u=l?64:1,h=(d,f)=>i.lineTo(Ct/2+o*d*Math.cos(a+l*d+f),yt/2+o*d*Math.sin(a+l*d+f));i.moveTo(Ct/2,yt/2);for(let d=1;d<=u;d++)h(d/u,0);i.arc(Ct/2,yt/2,o,a+l,a+l+c);for(let d=u;d>=0;d--)h(d/u,c);i.closePath()}i.clip(),r(n)}i.restore()}function Qg(i){const e=document.createElement("canvas");e.width=Ct,e.height=yt;const t=e.getContext("2d"),n=new js(e);n.colorSpace=Ut,n.generateMipmaps=!1,n.minFilter=Rt;let s=0,r=0;function o(){s++,r&&(cancelAnimationFrame(r),r=0,i(null))}async function a(c,l,u,h){if(c==="Off"){o();return}const d=++s;try{await Promise.all([l.decode(),u.decode()])}catch{d===s&&o();return}if(d!==s)return;let f=l;if(r){const x=e.cloneNode();x.getContext("2d").drawImage(e,0,0),f=x,cancelAnimationFrame(r)}const g=c==="Dissolve"?Jg(f,u):void 0,v=g?950:550;let m=performance.now(),p=0;function y(x){p+=Math.min(80,Math.max(0,x-m)),m=x;const _=Math.min(1,p/v);if(_>=1){r=0,i(null);return}const A=_*_*(3-2*_);g?g(t,A):$g(t,c,h?u:f,h?f:u,h?1-A:A),n.needsUpdate=!0,i(n),r=requestAnimationFrame(y)}y(m)}return{play:a,stop:o}}const kl=[["saturday-blue","Saturday - Blue"],["breakdance-profile","Breakdance - Profile"],["portrait-scarlet","Portrait - Scarlet"],["dance-blue","Dance - Blue"],["breakdance-blue","Breakdance - Blue"],["stereo-rock-jump","Stereo Rock - Jump"],["breakdance-handstand","Breakdance - Handstand"],["dance-lime","Dance - Lime"],["portrait-violet","Portrait - Violet"],["campaign-purple","iPod Silhouettes · Purple"],["campaign-pink","iPod Silhouettes · Pink"],["wired-orange","iPod Silhouettes · Wired, October 2003"],["dance-yellow","Dance - Yellow"],["dance-magenta","Dance - Magenta"],["saturday-reach","Saturday - Reach"],["portrait-headband","Portrait - Headband"],["hip-hop-duet","Hip Hop - Duet"],["hip-hop-pink","Hip Hop - Pink"],["portrait-sky","Portrait - Sky"],["hip-hop-green","Hip Hop - Green"],["stereo-rock-duet","Stereo Rock - Duet"],["stereo-rock-gold","Stereo Rock - Gold"],["portrait-fuchsia","Portrait - Fuchsia"],["rock-yellow","Rock - Yellow"],["rock-purple","Rock - Purple"],["wired-green","iPod Silhouettes · Wired, November 2003"],["rock-green","Rock - Green"],["breakdance-trio","Breakdance - Trio"],["saturday-green","Saturday - Green"],["portrait-mint","Portrait - Mint"]];function e3(i,e,t,n,s){const r=kl.map(([,Y])=>({name:Y})),o={name:"Photo Library",children:r};function a(Y,G,B){const z="photos."+Y,ne=Jt(z);let ge=ne&&G.includes(ne)?ne:B;return{name:Y,value:()=>ge,initialIndex:()=>G.indexOf(ge),children:G.map(q=>({name:q,action(){return ge=q,Vt(z,q),"back"}}))}}const c=a("Time Per Slide",["Manual","2 Seconds","3 Seconds","5 Seconds","10 Seconds","20 Seconds"],"3 Seconds"),l=a("Repeat",["Off","On"],"Off"),u=a("Shuffle Photos",["Off","On"],"Off");Jt("photos.Transitions")==="Push"&&Vt("photos.Transitions","Push Across");const h=matchMedia("(prefers-reduced-motion: reduce)"),d=a("Transitions",jg,h.matches?"Off":"Dissolve"),f=Qg(t),g={name:"Slideshow Settings",children:[c,l,u,d]};let v,m;function p(Y){v=a("Music",["Off",...Y],"Off"),g.children=[c,v,l,u,d]}const y={name:"Photos",children:[o,g]},x={name:"Slideshow"};let _=[],A=0,b=!1,T;function E(){window.clearTimeout(T);const Y=parseInt(c.value());_.length&&!b&&Number.isFinite(Y)&&(T=window.setTimeout(()=>M(1),Y*1e3))}function w(Y){if(_=r.map((G,B)=>B),A=Y,u.value()==="On"){_.splice(Y,1);for(let G=_.length-1;G>0;G--){const B=Math.floor(Math.random()*(G+1));[_[G],_[B]]=[_[B],_[G]]}_.unshift(Y),A=0}b=!1,m=s(v.value()),E()}function M(Y){if(!_.length)return;const G=A+Y;if(G>=_.length&&l.value()!=="On"){P(),n();return}const B=_[A];A=l.value()==="On"?(G%_.length+_.length)%_.length:Math.max(0,G),e(),B!==_[A]&&H(B,_[A],Y<0),E()}function R(){b=!b,m?.(b),E()}function P(){f.stop(),window.clearTimeout(T),_=[],m?.(!0),m=void 0}const I=document.createElement("section");I.hidden=!0;const D=document.createElement("div");D.className="lcd-photo-grid";const N=document.createElement("div");N.className="lcd-photo-full",I.append(D,N);const F=[];function H(Y,G,B){const z=d.value(),ne=Jt("photos.Transitions")===z;f.play(h.matches&&!ne?"Off":z,F[Y],F[G],B)}function X(Y,G){const B=Y===x?_[A]??-1:r.indexOf(Y);if(I.hidden=Y!==o&&B<0,B<0&&f.stop(),I.hidden)return"";if(!F.length)for(const[ne,ge]of kl){const q=document.createElement("div"),k=new Image;k.alt=ge,k.onload=()=>{I.hidden||i()},k.src=new URL(Object.assign({"../assets/photos/breakdance-blue.webp":xg,"../assets/photos/breakdance-handstand.webp":Sg,"../assets/photos/breakdance-profile.webp":Mg,"../assets/photos/breakdance-trio.webp":yg,"../assets/photos/campaign-pink.webp":Ag,"../assets/photos/campaign-purple.webp":bg,"../assets/photos/dance-blue.webp":wg,"../assets/photos/dance-lime.webp":Tg,"../assets/photos/dance-magenta.webp":Eg,"../assets/photos/dance-yellow.webp":Cg,"../assets/photos/hip-hop-duet.webp":Rg,"../assets/photos/hip-hop-green.webp":Pg,"../assets/photos/hip-hop-pink.webp":Dg,"../assets/photos/portrait-fuchsia.webp":Lg,"../assets/photos/portrait-headband.webp":Ng,"../assets/photos/portrait-mint.webp":Ig,"../assets/photos/portrait-scarlet.webp":Ug,"../assets/photos/portrait-sky.webp":Fg,"../assets/photos/portrait-violet.webp":Og,"../assets/photos/rock-green.webp":kg,"../assets/photos/rock-purple.webp":Bg,"../assets/photos/rock-yellow.webp":zg,"../assets/photos/saturday-blue.webp":Hg,"../assets/photos/saturday-green.webp":Vg,"../assets/photos/saturday-reach.webp":Gg,"../assets/photos/stereo-rock-duet.webp":Wg,"../assets/photos/stereo-rock-gold.webp":Xg,"../assets/photos/stereo-rock-jump.webp":qg,"../assets/photos/wired-green.webp":Yg,"../assets/photos/wired-orange.webp":Zg})[`../assets/photos/${ne}.webp`],import.meta.url).href,F.push(k),q.append(k),D.append(q)}if(D.hidden=B>=0,N.hidden=B<0,B>=0){if(N.dataset.index!==String(B)){const ne=F[B].cloneNode();ne.onload=()=>{!I.hidden&&!N.hidden&&i()},N.replaceChildren(ne),N.dataset.index=String(B)}}else{const ge=Math.floor(G/30)*30;F.forEach((q,k)=>{const j=q.parentElement;j.hidden=k<ge||k>=ge+30,j.classList.toggle("selected",k===G)})}const z=B>=0?B:G;return`${r[z].name}, ${z+1} of ${r.length}`}return{menu:y,library:o,entries:r,slideshow:x,setMusicChoices:p,transition:H,start:w,move:M,toggle:R,stop:P,panel:I,render:X}}function Er(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function t3(i,e){const t=document.createElement("section");t.className="lcd-quiz";const n=document.createElement("div"),s=document.createElement("ol"),r=document.createElement("footer");t.append(n,s,r);const o=new Audio,a=e.connect(o);let c=[],l=[],u=[],h,d="closed",f="",g=0,v=0,m=0,p=0,y=0,x=12,_=100,A=0,b,T=0;function E(){return n.textContent=f,s.replaceChildren(...u.map((D,N)=>{const F=document.createElement("li");return F.textContent=D.title,F.classList.toggle("selected",N===p),F})),r.textContent=`Score: ${g}     ${v}/${m}`,[f,u[p]?.title,r.textContent].filter(Boolean).join(", ")}function w(D){d==="playing"&&(d="feedback",o.pause(),m++,D&&(v++,g+=_),f=D?`Correct! +${_}`:`Answer: ${h.title}`,i(),b=window.setTimeout(P,1500))}function M(){d="error",o.pause(),u=[],f="Clip unavailable. Press Center to try again.",i()}function R(){a();const D=T;o.play().catch(N=>{D===T&&N.name!=="AbortError"&&M()})}function P(){if(T++,c.length<2){d="empty",u=[],f="Add at least two songs to play.",i();return}l.length||(l=Er(c)),h=l.pop(),u=Er([h,...Er(c.filter(D=>D!==h)).slice(0,4)]),p=A=y=0,_=100,d="loading",f="Loading clip…",o.src="/ipod/"+h.file,R(),i()}o.onloadedmetadata=()=>{if(d==="loading"){if(!Number.isFinite(o.duration)||o.duration<=0){M();return}x=Math.min(12,o.duration),y=Math.random()*Math.max(0,o.duration-x),o.currentTime=y}},o.onplaying=()=>{d==="loading"&&(d="playing",f="Name that tune",i())},o.ontimeupdate=()=>{if(d!=="playing")return;const D=Math.max(0,(o.currentTime-y)/x);if(D>=1){w(!1);return}if(_=Math.max(1,Math.ceil(100*(1-D))),Math.floor(D*5)>A&&u.length>1){A++;const N=u[p];u.splice(u.indexOf(Er(u.filter(F=>F!==h))[0]),1),p=u.includes(N)?u.indexOf(N):Math.min(p,u.length-1),i()}},o.onended=()=>w(!1),o.onerror=()=>{(d==="loading"||d==="playing"||d==="paused")&&M()};function I(){d==="playing"?(d="paused",o.pause(),f="Paused",i()):d==="paused"&&(d="loading",f="Resuming…",R(),i())}return{panel:t,render:E,toggle:I,open(D,N){c=[...new Map(D.filter(F=>F.kind!=="audiobook").map(F=>[F.title.trim().toLocaleLowerCase(),F])).values()],l=[],g=v=m=0,o.volume=N,P()},updateLibrary(D,N){d==="empty"&&this.open(D,N)},turn(D){d==="playing"&&(p=Math.min(u.length-1,Math.max(0,p+D)),i())},select(){d==="playing"?w(u[p]===h):d==="paused"?I():d==="error"&&P()},close(){T++,d="closed",clearTimeout(b),o.pause(),o.removeAttribute("src"),o.load()}}}const Bl=2,ys=6,zl=i=>i.suit>=2;function Hl(){const i=Array.from({length:13},()=>[]),e=i[0];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)e.push({rank:r,suit:s,up:!1});for(let s=e.length-1;s>0;s--){const r=Math.floor(Math.random()*(s+1));[e[s],e[r]]=[e[r],e[s]]}for(let s=0;s<7;s++)for(let r=s;r<7;r++){const o=e.pop();o.up=s===r,i[ys+r].push(o)}function t(s,r){const o=i[s.pile],a=o[s.index],c=i[r].at(-1);return!a?.up||r<Bl||r===s.pile||s.pile<ys&&s.index!==o.length-1?!1:r<ys?s.index===o.length-1&&(c?c.suit===a.suit&&c.rank+1===a.rank:a.rank===1):c?zl(c)!==zl(a)&&c.rank===a.rank+1:a.rank===13}function n(s){return i.flatMap((r,o)=>t(s,o)?[o]:[])}return{piles:i,destinations:n,draw(){if(!e.length){for(;i[1].length;){const s=i[1].pop();s.up=!1,e.push(s)}return}for(let s=0;s<3&&e.length;s++){const r=e.pop();r.up=!0,i[1].push(r)}},move(s,r){if(!t(s,r))return!1;i[r].push(...i[s.pile].splice(s.index));const o=i[s.pile].at(-1);return o&&s.pile>=ys&&(o.up=!0),!0},get won(){return i.slice(Bl,ys).every(s=>s.length===13)}}}const n3="/ipod/assets/solitaire-courts-DEMlu2Pa.png",Vl=["♣","♠","♥","♦"],i3=["","A","2","3","4","5","6","7","8","9","10","J","Q","K"],En=40,Mn=61,Gl=[[],[[0,0]],[[0,-1],[0,1]],[[0,-1],[0,0],[0,1]],[[-1,-1],[1,-1],[-1,1],[1,1]]];function s3(i){if(i<=4)return Gl[i];if(i===5)return[...Gl[4],[0,0]];const e=[-1,1].flatMap(t=>(i>=9?[-1,-.34,.34,1]:[-1,0,1]).map(n=>[t,n]));return(i===7||i===8||i===10)&&e.push([0,-.55]),(i===8||i===10)&&e.push([0,.55]),i===9&&e.push([0,0]),e}function r3(i){const{ctx:e,texture:t}=Ks(),n=new Image;n.src=n3;const s=e.createLinearGradient(0,24,320,240);s.addColorStop(0,"#56a149"),s.addColorStop(.55,"#398b41"),s.addColorStop(1,"#27773e");const r=e.createLinearGradient(0,0,0,24);r.addColorStop(0,"#f7f8fd"),r.addColorStop(1,"#b6c3da");const o=new Path2D("M9 23 Q8 20 6 17 L2 12 Q1 10 3 9 Q4 9 5 10 L9 14 L6 5 Q6 3 8 3 Q9 3 9.5 5 L12 11 L10.5 2.5 Q10.5 0.5 12 0.5 Q13.5 0.5 14 2.5 L15.5 10 L15.5 2 Q15.5 0 17 0 Q18.5 0 18.5 2 L18.5 11 L20 5 Q20.5 3.5 22 4 Q23 4.5 22.5 6.5 L21.5 15 Q21 19 18 23 Z");let a=Hl(),c=!1,l=!1,u=!1,h={pile:0,index:a.piles[0].length-1},d,f=0;function g(x,_,A){e.fillStyle="#294635",e.beginPath(),e.roundRect(_,A,En,Mn,3.5),e.fill();const b=e.createLinearGradient(_,A,_+En,A+Mn*.7);if(b.addColorStop(0,"#f5f7fc"),b.addColorStop(.42,"#f3f5fa"),b.addColorStop(.46,"#e6e9f0"),b.addColorStop(1,"#e2e5ec"),e.fillStyle=b,e.beginPath(),e.roundRect(_+.8,A+.4,En-1.6,Mn-1.6,2.8),e.fill(),!x.up){e.fillStyle="#3070c6",e.fillRect(_+4,A+3,En-8,Mn-7),e.save(),e.beginPath(),e.rect(_+4,A+3,En-8,Mn-7),e.clip(),e.strokeStyle="#92b5ec",e.lineWidth=.6;for(let T=0;T<En-8+Mn-7;T+=4)e.beginPath(),e.moveTo(_+4+Math.max(0,T-(Mn-7)),A+3+Math.min(T,Mn-7)),e.lineTo(_+4+Math.min(T,En-8),A+3+Math.max(0,T-(En-8))),e.stroke();e.restore(),e.fillStyle="#3977c6",e.fillRect(_+10,A+10,20,39),e.strokeStyle="#a0c1ed",e.strokeRect(_+9,A+9,22,41),e.fillStyle="#c5d9fb",e.beginPath(),e.moveTo(_+20,A+24),e.bezierCurveTo(_+8,A+18,_+12,A+39,_+19,A+38),e.bezierCurveTo(_+22,A+36,_+25,A+40,_+28,A+32),e.bezierCurveTo(_+24,A+31,_+24,A+27,_+28,A+25),e.quadraticCurveTo(_+25,A+20,_+20,A+24),e.fill(),e.beginPath(),e.ellipse(_+22,A+21,3,1.4,-.8,0,Math.PI*2),e.fill();return}if(e.fillStyle=x.suit>=2?"#be3634":"#192435",e.font="bold 11.5px Arial",e.textAlign="left",e.fillText(i3[x.rank]+Vl[x.suit],_+2,A+11),e.textAlign="center",x.rank>10)n.naturalWidth&&(e.drawImage(n,(x.rank-11)*72,0,72,88,_+2,A+14,36,44),e.strokeStyle="#bcc3ce",e.lineWidth=.5,e.strokeRect(_+1.75,A+13.75,36.5,44.5));else{e.font=(x.rank===1?"31":x.rank>=9?"14":"15")+"px Georgia, serif";for(const[T,E]of s3(Math.min(x.rank,10)))e.fillText(Vl[x.suit],_+20+T*10,A+40+E*17)}}const v=x=>x<2?4+x*46:x<6?4+(x+1)*45:4+(x-6)*45;function m(){return a.piles.flatMap((x,_)=>d||_<6||!x.length?[{pile:_,index:Math.max(0,x.length-1)}]:x.flatMap((A,b)=>A.up?[{pile:_,index:b}]:[]))}function p(){if(!c)return;e.fillStyle=s,e.fillRect(0,0,320,240),e.fillStyle=r,e.fillRect(0,0,320,24),e.fillStyle="#283549",e.font='600 17px "Source Sans 3", sans-serif',e.textAlign="center",e.fillText("Solitaire",160,18),e.fillStyle="#738193",e.fillRect(289,6,22,10),e.fillRect(311,9,2,4),e.fillStyle="#8ec461",e.fillRect(291,7,16,7);let x=v(h.pile)+10,_=40;a.piles.forEach((A,b)=>{const T=v(b),E=b<6?26:90,w=d?.pile===b?A.slice(0,d.index):A;if(!w.length){e.beginPath(),e.roundRect(T+.5,E+.5,En-1,Mn-1,2.5),e.fillStyle="rgba(14,65,33,.30)",e.fill();const N=e.createLinearGradient(T,E,T+En,E+Mn);N.addColorStop(0,"rgba(12,49,25,.55)"),N.addColorStop(.5,"rgba(33,90,46,.18)"),N.addColorStop(1,"rgba(176,223,153,.65)"),e.strokeStyle=N,e.lineWidth=1,e.stroke()}const M=b===1?Math.max(0,w.length-3):b<6?Math.max(0,w.length-1):0,R=w.map(N=>N.up?14:4),P=R.slice(0,-1).reduce((N,F)=>N+F,0),I=Math.min(1,(238-E-Mn)/Math.max(1,P));let D=E;for(let N=M;N<w.length;N++){const F=T+(b===1?(N-M)*19:0);g(w[N],F,D),h.pile===b&&(d||N===h.index)&&(x=F+8,_=D+(N===w.length-1?18:2)),b>=6&&(D+=R[N]*I)}h.pile===b&&!w.length&&(_=E+17)}),d&&g(a.piles[d.pile][d.index],140,178),e.save(),e.translate(x,_),e.fillStyle="#e7edfa",e.strokeStyle="#2d405b",e.lineWidth=.9,e.fill(o),e.stroke(o),e.restore(),(l||a.won)&&(e.fillStyle="#edf1f7",e.fillRect(90,90,140,64),e.textAlign="center",e.fillStyle="#233247",e.font="bold 14px Arial",e.fillText(a.won?"You won!":"Solitaire",160,109),e.font="13px Arial",e.fillText(a.won?"Center to deal again":u?"Resume  › New Deal":"› Resume    New Deal",160,136)),t.needsUpdate=!0,i()}n.onload=p;function y(){a=Hl(),h={pile:0,index:a.piles[0].length-1},d=void 0,l=u=!1,f=0}return{texture:t,hint:"Turn to select a card. Center picks up or places it. Play/Pause opens game options.",open(){c=!0,f=0,p()},close(){c=!1,l=!1},pause(){l=!l,u=!1,p()},move(x){f+=x;const _=Math.trunc(f/.2);if(!_)return;if(f-=_*.2,l){u=_>0,p();return}const A=m(),b=A.findIndex(T=>T.pile===h.pile&&(d||T.index===h.index));h=A[((Math.max(0,b)+_)%A.length+A.length)%A.length],p()},press(){if(a.won||l&&u){y(),p();return}if(l){l=!1,p();return}if(d){if(h.pile!==d.pile&&!a.move(d,h.pile))return;d=void 0,h.index=Math.max(0,a.piles[h.pile].length-1)}else if(h.pile===0)a.draw(),h.index=Math.max(0,a.piles[0].length-1);else{const x=a.destinations(h);if(!x.length)return;d={...h},h={pile:x[0],index:Math.max(0,a.piles[x[0]].length-1)}}p()}}}function o3(i,e){const{ctx:t,texture:n}=Ks(),s=t.createLinearGradient(0,20,0,240);s.addColorStop(0,"#4082e7"),s.addColorStop(.52,"#4082ee"),s.addColorStop(1,"#79a6ef");const r=t.createLinearGradient(0,0,0,25);r.addColorStop(0,"#d6d6ef"),r.addColorStop(1,"#a4acd4");const o=240,a=224,c=29;let l=[],u=[],h=[],d=[],f="closed",g=0,v=0,m=0,p=0,y=0,x=0,_=0;function A(G,B,z,ne,ge,q=1){t.strokeStyle=ge,t.lineWidth=q,t.beginPath(),t.moveTo(G,B),t.lineTo(z,ne),t.stroke()}function b(G,B,z,ne,ge){t.fillStyle=ge,t.beginPath(),t.ellipse(G,B,z,ne,0,0,2*Math.PI),t.fill()}function T(G,B,z){t.fillStyle=B,t.fill(G),z&&(t.lineWidth=.8,t.strokeStyle=z,t.stroke(G))}function E(G,B,z,ne,ge){const q=t.createLinearGradient(0,G,0,G+B);return q.addColorStop(0,z),q.addColorStop(.44,ne),q.addColorStop(1,ge),q}const w=new Path2D("M-22 -6 L-19 -6 L-16 -1 L-7 -2 Q-4 -6 1 -5 Q7 -5 12 -1 Q15 1 10 3 Q5 5 -4 3 L-8 1 L-18 0 Z"),M=new Path2D("M5 -4 Q9 -3 12 0 L6 1 Z"),R=new Path2D("M-8 0 C-8 -9 7 -11 8 0 Q6 -2 4 0 Q1 -2 0 1 Q-2 -2 -4 0 Q-6 -2 -8 0 Z"),P=new Path2D("M-26 0 V-10 Q-26 -14 -21 -16 H21 Q26 -14 26 -10 V0 Z"),I=new Path2D("M-13 0 V-15 C-13 -35 13 -35 13 -15 V0 Z");function D(){t.fillStyle=s,t.fillRect(0,25,320,215),t.fillStyle=r,t.fillRect(0,0,320,25),t.font='600 15px "Source Sans 3", sans-serif',t.fillStyle="#334857",t.textAlign="right",t.fillText(String(v),282,18),t.fillStyle="#747e99",t.fillRect(288,6,22,10),t.fillRect(310,9,2,4),t.fillStyle=E(7,8,"#8fbc6d","#a6d765","#73ab49"),t.fillRect(290,7,13,8),t.fillStyle="#3995bb",e()&&(t.beginPath(),t.moveTo(7,5),t.lineTo(16,10),t.lineTo(7,15),t.fill());for(const B of l){t.save(),t.translate(B.x,B.y),t.scale(Math.sign(B.vx),1),t.scale(1.22,1.15),A(-6,6,9,6,"#38465c"),A(-3,3,-3,6,"#344155"),A(5,3,5,6,"#344155"),T(w,E(-5,10,"#5f5962","#303141","#202536")),T(M,E(-4,6,"#ab7c78","#805857","#493e4a")),A(0,-5,0,-7,"#36394b",2);const z=16+2*Math.cos(m*26);A(-z,-7,z,-7,"#3d506c",.9),t.restore()}for(const B of u)!B.landed&&B.y>=B.opening&&(A(B.x-7,B.y-9,B.x-1,B.y+1,"#657597",.8),A(B.x+7,B.y-9,B.x+1,B.y+1,"#657597",.8),t.save(),t.translate(B.x,B.y-9),T(R,E(-7,8,"#eee7f4","#d7d4e4","#9b9fb9")),t.restore()),b(B.x,B.y,2,2,"#3a4946"),A(B.x,B.y+2,B.x,B.y+6,"#4d5943",3),A(B.x,B.y+5,B.x-2,B.y+9,"#36443e"),A(B.x,B.y+5,B.x+2,B.y+9,"#36443e");for(const B of h)b(B.x,B.y,3,4,"#334567"),b(B.x-.6,B.y-1.4,1.4,1.2,"#99a7c6");for(const B of d)t.fillStyle="#585643",t.fillRect(B.x-1,B.y-1,3,3);t.save(),t.translate(160,a),t.rotate(g),t.fillStyle="#5a6384",t.fillRect(-3.3,-c,6.6,c);const G=t.createLinearGradient(-2.5,0,2.5,0);G.addColorStop(0,"#858dab"),G.addColorStop(.4,"#d7dbeb"),G.addColorStop(1,"#828cad"),t.fillStyle=G,t.fillRect(-2.4,1-c,4.8,c-1),t.restore(),t.save(),t.translate(160,240),T(P,E(-16,16,"#aab1d0","#949cbd","#59617d"),"#66708e"),T(I,E(-30,30,"#b6bfde","#a5aece","#68708f"),"#626e93"),t.restore(),f!=="playing"&&(t.fillStyle="rgba(244,249,250,.94)",t.fillRect(67,94,186,46),t.textAlign="center",t.fillStyle="#243744",t.font='600 18px "Source Sans 3", sans-serif',t.fillText(f==="over"?"Game Over":f==="paused"?"Paused":"Parachute",160,115),t.font="13px sans-serif",t.fillText(f==="paused"?"Press Center to resume":"Press Center to start",160,133)),n.needsUpdate=!0,i()}function N(G){const B=l.find(ne=>Math.abs(ne.x-G.x)<12&&Math.abs(ne.y-G.y)<6);if(B){l.splice(l.indexOf(B),1),v+=2;for(let ne=0;ne<5;ne++)d.push({x:B.x,y:B.y,vx:B.vx*.5+(Math.random()-.5)*62,vy:-Math.random()*35});return!0}const z=u.find(ne=>!ne.landed&&Math.abs(ne.x-G.x)<(ne.y>=ne.opening?8:3)&&G.y>=ne.y-(ne.y>=ne.opening?17:2)&&G.y<=ne.y+9);return z?(u.splice(u.indexOf(z),1),v+=2,!0):!1}function F(G){if(m+=G,p-=G,y-=G,p<=0){const z=Math.random()<.5?1:-1;l.push({x:z>0?-22:342,y:39+Math.random()*32,vx:z*(48+Math.min(35,m*.25)),dropX:22+Math.random()*276,dropped:!1}),p=Math.max(.95,2.4-m*.008)+Math.random()*.65}for(const z of l)z.x+=z.vx*G,!z.dropped&&(z.x-z.dropX)*Math.sign(z.vx)>=0&&(u.push({x:z.x,y:z.y+6,opening:z.y+25+Math.random()*30,landed:!1}),z.dropped=!0);l=l.filter(z=>z.x>=-25&&z.x<=345);for(const z of u){if(z.landed)continue;z.y+=G*(z.y<z.opening?64:22);const ne=Math.abs(z.x-160);if(ne<13&&z.y+9>=o-29||ne<26&&z.y+9>=o-15){f="over";return}if(z.y+9>=o&&(z.y=o-9,z.landed=!0,u.filter(ge=>ge.landed).length>=5)){f="over";return}}h=h.filter(z=>(z.x+=z.vx*G,z.y+=z.vy*G,z.y>25&&z.x>=0&&z.x<=320&&!N(z)));const B=d;d=[];for(const z of B)z.x+=z.vx*G,z.y+=z.vy*G,z.vy+=90*G,z.y<o&&!N(z)&&d.push(z)}function H(G){let B=_?Math.min(.05,(G-_)/1e3):0;for(_=G;B>0&&f==="playing";){const z=Math.min(.008333333333333333,B);F(z),B-=z}D(),f==="playing"&&(x=requestAnimationFrame(H))}function X(){f="playing",_=0,x=requestAnimationFrame(H)}function Y(){cancelAnimationFrame(x),f="ready",l=[],u=[],h=[],d=[],g=v=m=p=y=0,D()}return{texture:n,open:Y,close(){f="closed",cancelAnimationFrame(x)},move(G){(f==="playing"||f==="ready")&&(g=Math.max(-1.48,Math.min(1.48,g+G)),f==="ready"&&D())},press(){if(f==="over"&&Y(),f==="paused"||f==="ready"){X();return}f!=="playing"||y>0||(y=.12,v=Math.max(0,v-1),h.push({x:160+Math.sin(g)*c,y:a-Math.cos(g)*c,vx:Math.sin(g)*225,vy:-Math.cos(g)*225}))},pause(){f==="paused"?X():f==="playing"&&(cancelAnimationFrame(x),f="paused",D())}}}function a3(i,e){const{ctx:t,texture:n}=Ks(),s=4,r=27,o=230,a=9;let c=s,l=130,u=0,h=0,d=160,f=0,g=3,v=2,m=[],p=0,y=0,x=0,_=0,A="closed";const b=(X,Y,G)=>Math.max(Y,Math.min(G,X));function T(){m=Array(v*a).fill(!0),p=m.length}function E(){A="serve",y=1.05,c=s,l=130,d=160;const X=Math.min(215,110+f*.8);u=X*.82,h=X*.57}function w(X,Y,G){const B=t.createLinearGradient(0,X,0,X+Y);return G.forEach((z,ne)=>B.addColorStop(ne/(G.length-1),z)),B}function M(X,Y,G){const B=t.createRadialGradient(X-G*.35,Y-G*.45,0,X,Y,G);B.addColorStop(0,"#fff"),B.addColorStop(.3,"#c7d8e2"),B.addColorStop(.63,"#647987"),B.addColorStop(1,"#263744"),t.fillStyle=B,t.beginPath(),t.arc(X,Y,G,0,2*Math.PI),t.fill()}const R=[["#ffabac","#ed6b72","#ba404b"],["#ffbf87","#ed9960","#be693e"],["#fff4ac","#f1cd71","#b99743"],["#c6eeac","#8cc37d","#477b54"],["#94dbff","#469dde","#206aab"]];function P(){const X=t.createLinearGradient(0,160,320,40);X.addColorStop(0,"#76cde9"),X.addColorStop(.55,"#65b6e7"),X.addColorStop(1,"#659bd7"),t.fillStyle=X,t.fillRect(0,0,320,240),t.fillStyle=w(0,20,["#fbfdff","#dce7ef","#b9c9d7"]),t.fillRect(0,0,320,20),t.fillStyle="#3c9ec9",e()?(t.beginPath(),t.moveTo(8,5),t.lineTo(16,10),t.lineTo(8,15),t.fill()):(t.fillRect(8,5,3,10),t.fillRect(13,5,3,10));for(let Y=0;Y<g;Y++)M(48+12*Y,10,4.5);t.fillStyle="#344252",t.font='600 16px "Source Sans 3", sans-serif',t.textAlign="right",t.fillText(String(f),284,16),t.fillStyle="#778993",t.fillRect(290,5,22,10),t.fillRect(312,8,2,4),t.fillStyle=w(6,8,["#cfeb9a","#6ab04d","#548a3f"]),t.fillRect(292,6,18,8),m.forEach((Y,G)=>{if(!Y)return;const B=Math.floor(G/a),z=3+G%a*35,ne=24+B*15,ge=R[B];t.fillStyle="#56829f",t.fillRect(z,ne+1,32,10),t.fillStyle=w(ne,9,ge),t.fillRect(z,ne,32,9)}),M(c,l,s),t.fillStyle=w(o,7,["#87949e","#384958","#1e2b35","#4d5963"]),t.fillRect(d-r,o,r*2,7),(A==="paused"||A==="over")&&(t.fillStyle="rgba(245,250,255,.9)",t.fillRect(85,99,150,40),t.fillStyle="#263849",t.textAlign="center",t.font='600 16px "Source Sans 3", sans-serif',t.fillText(A==="paused"?"Paused":"Game Over",160,118),t.font="12px sans-serif",t.fillText(A==="paused"?"Press Center to resume":"Press Center to play again",160,133)),n.needsUpdate=!0,i()}function I(X){if(A==="serve"){y-=X,y<=0&&(A="moving");return}if(A!=="moving")return;const Y=c,G=l;if(c+=u*X,l+=h*X,(c<s||c>320-s)&&(c=b(c,s,320-s),u=-u),l<20+s&&(l=20+s,h=Math.abs(h)),h>0&&G+s<=o&&l+s>=o&&Math.abs(c-d)<=r+s){const B=b((c-d)/r,-1,1)*1.12,z=Math.hypot(u,h);u=z*Math.sin(B),h=-z*Math.cos(B),l=o-s}if(l-s>240){g>0?(g--,E()):A="over";return}for(let B=0;B<m.length;B++){if(!m[B])continue;const z=3+B%a*35,ne=24+Math.floor(B/a)*15;if(c+s<=z||c-s>=z+32||l+s<=ne||l-s>=ne+9)continue;m[B]=!1,p--,f++,G+s<=ne||G-s>=ne+9?(h=-h,l=G):(u=-u,c=Y);const ge=Math.min(1.025,235/Math.hypot(u,h));u*=ge,h*=ge,p||(v=Math.min(R.length,v+1),T(),E());break}}function D(X){let Y=_?Math.min(.05,(X-_)/1e3):0;for(_=X;Y>0;){const G=Math.min(Y,.008333333333333333);I(G),Y-=G}P(),(A==="serve"||A==="moving")&&(x=requestAnimationFrame(D))}function N(){cancelAnimationFrame(x),_=0,P(),x=requestAnimationFrame(D)}function F(){f=0,g=3,v=2,T(),E(),N()}let H="moving";return{texture:n,open:F,move(X){(A==="serve"||A==="moving")&&(d=b(d+X,r,320-r))},press(){if(A==="over"){F();return}if(A==="paused"){A=H,N();return}(A==="serve"||A==="moving")&&(H=A,A="paused",cancelAnimationFrame(x),P())},close(){A="closed",cancelAnimationFrame(x)}}}const _i=[..."abcdefghijklmnopqrstuvwxyz0123456789","←","DONE"],Wl=i=>i.normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase();function c3(i=e=>e){const e={name:"Search",children:[]},t={name:"Search",children:[],prepare(){n="",s=0,d()}};let n="",s=0,r=[];const o=new Map,a=document.createElement("section");a.className="lcd-search",a.innerHTML='<div class="search-preview"></div><div class="search-controls"><div class="search-field"><span></span><i></i></div><div class="search-keys"></div></div>';const c=a.querySelector(".search-preview"),l=a.querySelector(".search-field span"),u=a.querySelector(".search-keys"),h=_i.map(f=>{const g=document.createElement("span");return f==="←"?(g.className="search-backspace",g.setAttribute("aria-label",i("Backspace"))):g.textContent=f,u.append(g),g});function d(){const f=Wl(n).trim();e.children=f?r.filter(g=>g.text.includes(f)).map(g=>g.item):[],c.replaceChildren();for(const g of e.children.slice(0,6)){const v=document.createElement("div");v.textContent=g.name,c.append(v)}f&&!e.children.length&&(c.textContent=i("No results")),l.textContent=n}return{menu:t,results:e,panel:a,setLibrary(f,g,v){o.clear(),r=[...f.map(p=>{const y={name:p.title};return o.set(y,p),y}),...g,...v].map(p=>({text:Wl(p.name),item:p})),d()},song(f){return f&&o.get(f)},matchedSongs(){return e.children.flatMap(f=>o.get(f)??[])},turn(f){s=Math.max(0,Math.min(_i.length-1,s+f))},edit(f){n=f?n+" ":n.slice(0,-1),d()},press(){const f=_i[s];return f==="DONE"?!!e.children.length:(n=f==="←"?n.slice(0,-1):n+f,d(),!1)},render(){return h.forEach((f,g)=>{f.classList.toggle("active",g===s),_i[g]==="DONE"&&(f.textContent=i("Done")),_i[g]==="←"&&f.setAttribute("aria-label",i("Backspace"))}),[n,_i[s]==="←"?"Backspace":_i[s]].filter(Boolean).join(", ")}}}const Xl={Africa:["Africa/Cairo","Africa/Johannesburg"],Americas:["America/Chicago","America/New_York","America/Los_Angeles","America/Toronto"],Asia:["Asia/Hong_Kong","Asia/Kolkata","Asia/Shanghai","Asia/Tokyo"],Europe:["Europe/Berlin","Europe/London","Europe/Paris"],Pacific:["Pacific/Auckland","Australia/Sydney"]},Qu="America/Los_Angeles",As=i=>i===Qu?"San Jose":i.split("/")[1].replaceAll("_"," "),ql="ipod.worldClocks";function zo(){return{enabled:!1,hour:7,minute:0,sound:"Beep",lastDay:""}}function l3(i,e,t,n){const s=new Set(Object.values(Xl).flat());let r=[Qu,"Australia/Sydney","Asia/Tokyo"].map(g=>({zone:g,alarm:zo()}));try{const g=JSON.parse(localStorage.getItem(ql)??"null");Array.isArray(g)&&(r=g.flatMap(v=>{const m=typeof v=="string"?v:v?.zone;if(!s.has(m))return[];const p=zo(),y=v?.alarm;return y&&(p.enabled=y.enabled===!0,Number.isInteger(y.hour)&&y.hour>=0&&y.hour<24&&(p.hour=y.hour),Number.isInteger(y.minute)&&y.minute>=0&&y.minute<60&&(p.minute=y.minute),i.includes(y.sound)&&(p.sound=y.sound),typeof y.lastDay=="string"&&(p.lastDay=y.lastDay)),[{zone:m,alarm:p}]}))}catch{}const o={name:"Clock"};function a(){try{localStorage.setItem(ql,JSON.stringify(r))}catch{}}function c(g){return a(),f(),g}function l(g){const v=x=>e()?String(x).padStart(2,"0"):String(x%12||12),m=x=>e()?"":x<12?" AM":" PM",p=x=>String(x).padStart(2,"0");function y(x,_,A,b){const T={name:x,value:()=>_()[A()],children:[],initialIndex:A,prepare(){T.children=_().map((E,w)=>({name:E,action(){const M=T.name!=="Sound"&&A()!==w;return b(w),M&&(g.lastDay=""),a(),M&&t(),"back"}}))}};return T}return{name:"Alarm Clock",children:[{name:"Alarm",value:()=>g.enabled?"On":"Off",action(){return g.enabled=!g.enabled,g.lastDay="",a(),t(),"stay"}},{name:"Time",value:()=>v(g.hour)+":"+p(g.minute)+m(g.hour),children:[y("Hour",()=>Array.from({length:24},(x,_)=>v(_)+m(_)),()=>g.hour,x=>g.hour=x),y("Minute",()=>Array.from({length:60},(x,_)=>p(_)),()=>g.minute,x=>g.minute=x)]},y("Sound",()=>i,()=>i.indexOf(g.sound),x=>g.sound=i[x])]}}const u=new Map;function h(g,v){for(const{zone:m,alarm:p}of r){if(!p.enabled)continue;let y=u.get(m);y||(y=new Intl.DateTimeFormat("en-US",{timeZone:m,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),u.set(m,y));const x=Object.fromEntries(y.formatToParts(g).map(A=>[A.type,A.value])),_=[x.year,x.month,x.day].join("-");Number(x.hour)!==p.hour||Number(x.minute)!==p.minute||p.lastDay===_||(p.lastDay=_,a(),v(As(m),p.sound))}}function d(g,v){return{name:g,heading:"Region",children:Object.entries(Xl).map(([m,p])=>({name:m,heading:"City",children:[...p].sort((y,x)=>As(y).localeCompare(As(x))).map(y=>({name:As(y),clockAction(){const x=v??r.length;v===void 0?r.push({zone:y,alarm:zo()}):y!==r[x].zone&&(r[x].zone=y,r[x].alarm.lastDay="");const _=c(x);return t(),_}}))}))}}function f(){o.children=r.map(({zone:g,alarm:v},m)=>({name:As(g),zone:g,alarmEnabled:()=>v.enabled,children:[l(v),n,d("Change City",m),{name:"Delete This Clock",clockAction(){return r.splice(m,1),c(Math.min(m,r.length))}}]})),o.children.push(d("New Clock"))}return f(),{clock:o,checkAlarms:h}}const Yl=new Map;function Zl(i,e,t,n=!1){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","lcd-clock-face"),s.setAttribute("viewBox","0 0 100 100"),s.setAttribute("width","88"),s.setAttribute("height","88"),s.setAttribute("aria-hidden","true");const r=n?"#adb1b5":t?"#f3f4f5":"#333638",o=n?'<path d="M45.3 3.25 A47 47 0 0 1 54.7 3.25" fill="none" stroke-width="5.5"/>':'<path d="M50 2.5v5.5" fill="none" stroke-width="2.4"/>',a=Array.from({length:12},(c,l)=>`<g transform="rotate(${l*30} 50 50)">${o}</g>`).join("");return s.innerHTML=`
    ${n?"":`<circle cx="50" cy="50" r="49" fill="${t?"#22272d":"#f5f5f1"}" stroke="#989fa5"/>`}
    <g stroke="${r}">${a}</g>
    <g fill="${r}">
      <rect transform="rotate(${i} 50 50)" x="46.6" y="22.7" width="6.8" height="27.3" rx="3.4"/>
      <rect transform="rotate(${e} 50 50)" x="47.7" y="11.4" width="4.6" height="38.6" rx="2.3"/>
    </g>`,s}function u3(i,e,t,n=!1,s=o=>o,r="en"){const o=e.zone;if(!o){i.replaceChildren(Zl(46,314,!1,!0),e.name);return}const a=r+":"+o;let c=Yl.get(a);c||(c=new Intl.DateTimeFormat(r,{timeZone:o,weekday:"long",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}),Yl.set(a,c));const l=Object.fromEntries(c.formatToParts(t).map(v=>[v.type,v.value])),u=Number(l.hour)%12+(l.dayPeriod==="PM"?12:0),h=Number(l.minute);i.replaceChildren(Zl(u*30+h/2,h*6,u<6||u>=18));const d=document.createElement("span"),f=n?`${String(u).padStart(2,"0")}:${l.minute}`:`${l.hour}:${l.minute} ${l.dayPeriod}`;d.textContent=`${f}
${s(e.name)}`;const g=document.createElement("span");if(g.className="lcd-clock-date",g.textContent=`${l.weekday}
${l.month} ${l.day} ${l.year}`,i.append(d),e.alarmEnabled?.()){const v=document.createElementNS("http://www.w3.org/2000/svg","svg");v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("width","24"),v.setAttribute("height","24"),v.setAttribute("aria-label","Alarm on"),v.innerHTML='<path fill="currentColor" d="M10 3a2 2 0 014 0c3 .9 5 3.5 5 7v4l2 3v1H3v-1l2-3v-4c0-3.5 2-6.1 5-7zm-1 17h6a3 3 0 01-6 0z"/>',i.append(v)}i.append(g)}function jl(i){const e=[];let t="";for(const n of i)for(const s of n.match(/.{1,95}(?:\s|$)|.{1,95}/gu)??[])t.length+s.length>128&&(e.push(t),t=""),t+=(t?`
`:"")+s.trim();return t&&e.push(t),e}function h3(i=()=>"en",e=t=>t){const t={name:"All",children:[]},n={name:"To Do",children:[]},s={name:"Alarms"},r={name:"Calendar",heading:"Calendars",children:[t,n,s]};let o=new Date,a=[],c,l=0,u="";const h={name:"",children:[]},d=x=>[x.getFullYear(),String(x.getMonth()+1).padStart(2,"0"),String(x.getDate()).padStart(2,"0")].join("-");function f(x){const _=d(x);return a.filter(A=>A.first<=_&&A.last>=_)}function g(){const x=o.toLocaleDateString(i(),{weekday:"short",month:"short",day:"numeric"});return h.name=x,h.children=f(o).map(_=>{const A=_.first===_.last?new Intl.DateTimeFormat(i(),{dateStyle:"full"}).format(o):_.first+" – "+_.last,b=[_.title,A,_.time,_.location,_.notes].filter(Boolean);return{name:_.title,pages:jl(b)}}),h.notice=h.children.length?void 0:u||"No events",h}async function v(x,_,A){const b=++l;u="Loading events…",c??=fetch("/ipod/calendars/library.ics").then(async T=>{if((T.status===404||T.headers.get("content-type")?.includes("text/html"))&&(T=await fetch("/ipod/calendars/us-holidays.ics")),!T.ok)throw new Error("Calendar unavailable");return T.text()});try{const[T,E]=await Promise.all([c,Ku(()=>import("./calendar-events-Dq232g5e.js"),[])]);if(b!==l)return;const w=E.readCalendar(T,x,_);a=w.events,n.children=w.tasks.map(M=>({name:M.title,value:()=>M.completed?"Done":"",pages:jl([M.title,M.dueLabel?e("Due")+" "+M.dueLabel:e("No due date"),M.completed?e("Completed"):"",M.notes].filter(Boolean))})),n.notice=n.children.length?void 0:"No tasks",u=""}catch{if(b!==l)return;c=void 0,a=[],u="Calendar unavailable",n.children=[],n.notice=u}g(),A()}const m=document.createElement("section");m.className="lcd-calendar";const p=[];for(const x of["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]){const _=document.createElement("span");_.dataset.weekday=x,_.textContent=e(x),p.push(_),m.append(_)}const y=Array.from({length:42},()=>{const x=document.createElement("div");return m.append(x),x});return{menu:r,month:t,todo:n,alarms:s,panel:m,prepareAgenda:g,load:v,open(x=new Date,_){const A=Object.fromEntries(new Intl.DateTimeFormat(i(),{timeZone:_,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(x).map(b=>[b.type,Number(b.value)]));o=new Date(A.year,A.month-1,A.day,12)},step(x){o.setDate(o.getDate()+x)},get dateLabel(){return new Intl.DateTimeFormat(i(),{dateStyle:"full"}).format(o)},render(){p.forEach(T=>{T.textContent=e(T.dataset.weekday)});const x=o.getFullYear(),_=o.getMonth(),A=new Date(x,_,1,12),b=new Date(x,_,1-(A.getDay()||7),12);for(const T of y){const E=b.getMonth()===_;T.classList.toggle("outside",!E),T.classList.toggle("chosen",E&&b.getDate()===o.getDate()),T.classList.toggle("has-events",f(b).length>0),T.textContent=String(b.getDate()),b.setDate(b.getDate()+1)}return new Intl.DateTimeFormat(i(),{month:"short",year:"numeric"}).format(o)}}}const eh="ipod.stopwatch.sessions",th=i=>String(i).padStart(2,"0");function nh(i){const e=Math.floor(i/1e3);return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(th).join(":")}function ji(i){return nh(i)+"."+String(Math.floor(i)%1e3).padStart(3,"0")}function d3(){try{const i=JSON.parse(localStorage.getItem(eh)??"[]");if(Array.isArray(i))return i.filter(e=>e&&Number.isFinite(new Date(e.date).getTime())&&typeof e.date=="number"&&Array.isArray(e.laps)&&e.laps.length&&e.laps.every(t=>typeof t=="number"&&Number.isSafeInteger(t)&&t>=0))}catch{}return[]}function f3(i=t=>t,e=()=>"en"){const t={name:"Timer",heading:"Stopwatch",children:[]},n={name:"Stopwatch",children:[t]},s=d3(),r=new Map;function o(){r.clear(),n.children=[t,...s.map(b=>{const T=b.laps.reduce((w,M)=>w+M,0),E={name:"",children:[]};return E.prepare=()=>{const w={name:i("Delete Session")};r.set(w,b),E.name=new Date(b.date).toLocaleString(e(),{dateStyle:"short",timeStyle:"short"}),E.children=[{name:"Total",value:()=>ji(T)},{name:"Shortest",value:()=>ji(b.laps.reduce((M,R)=>Math.min(M,R)))},{name:"Longest",value:()=>ji(b.laps.reduce((M,R)=>Math.max(M,R)))},{name:"Average",value:()=>ji(T/b.laps.length)},...b.laps.map((M,R)=>({name:`${i("Lap")} ${R+1}`,value:()=>ji(M)})),w]},E.prepare(),E})]}function a(){o();try{localStorage.setItem(eh,JSON.stringify(s))}catch{}}o();const c=document.createElement("section");c.className="lcd-stopwatch",c.innerHTML='<div class="stopwatch-glass"><div class="stopwatch-total"><strong></strong><small></small></div><div class="stopwatch-laps"></div></div><div class="stopwatch-controls"><span></span><span></span></div>';const l=c.querySelector("strong"),u=c.querySelector("small"),h=c.querySelector(".stopwatch-laps"),d=Array.from(c.querySelectorAll(".stopwatch-controls span"));let f=0,g="ready",v=0,m=0,p=0,y=0,x=[];const _=()=>p+(g==="running"?Math.floor(performance.now()-m):0);function A(){p=y=f=0,x=[],g="ready"}return{menu:n,timer:t,panel:c,get running(){return g==="running"},step(b){const T=Math.max(0,Math.min(1,f+b));return T===f?!1:(f=T,!0)},remove(b){const T=r.get(b);return T?(s.splice(s.indexOf(T),1),a(),!0):!1},press(){const b=_();if(f===0)g==="running"?(p=b,g="paused"):(g==="ready"&&(v=Date.now()),m=performance.now(),g="running");else if(g==="running")x.push(b-y),y=b;else{if(g==="paused")return s.unshift({date:v,laps:[...x,b-y]}),a(),A(),!0;A()}return!1},render(){const b=_();l.textContent=nh(b),u.textContent="."+th(Math.floor(b%1e3/10));const T=[...x.slice(-2),b-y].reverse();h.innerHTML=T.map((w,M)=>`<div><small>${i("Lap")} ${x.length+1-M}</small> ${ji(w)}</div>`).join("");const E=g==="running"?["Pause","Lap"]:g==="paused"?["Resume","Done"]:["Start","Clear"];return d.forEach((w,M)=>{w.textContent=i(E[M]),w.classList.toggle("active",M===f)}),i("Stopwatch")+", "+i(E[f])}}}const Kl={closed:"",new:"Enter New Code",old:"Enter Old Code",confirm:"Screen Lock",unlock:"Enter Code"},Jl="ipod.screenLock";function p3(i,e=t=>t){let t="",n=!1;try{const _=JSON.parse(localStorage.getItem(Jl)??"null");typeof _?.code=="string"&&/^\d{4}$/.test(_.code)&&(t=_.code,n=_.locked===!0)}catch{}function s(){try{localStorage.setItem(Jl,JSON.stringify({code:t,locked:n}))}catch{}}const r={name:t?"Change Combination":"Set Combination",children:[]},o={name:"Turn Screen Lock On",children:[]},a={name:"Screen Lock",children:[r,o]};let c=n?"unlock":"closed",l,u=[0,0,0,0],h=0,d=!1,f;function g(_){window.clearTimeout(f),f=void 0,c=_,u=_==="confirm"?t.split("").map(Number):[0,0,0,0],h=0,d=!1}const v=document.createElement("section");v.className="lcd-lock";const m=Array.from({length:100},(_,A)=>`<path transform="rotate(${A*3.6} 100 100)" d="M100 23v${A%10===0?14:7}"/>`).join("");v.innerHTML=`
    <div class="lock-digits"><b></b><b></b><b></b><b></b></div>
    <svg class="lock-dial" viewBox="0 0 200 200" width="264" height="264" aria-hidden="true">
      <defs><linearGradient id="lock-steel" x2=".35" y2="1"><stop stop-color="#f1f2f1"/><stop offset=".48" stop-color="#bdbebf"/><stop offset="1" stop-color="#7e8082"/></linearGradient></defs>
      <circle cx="100" cy="101" r="98" fill="url(#lock-steel)" stroke="#707274" stroke-width="2"/>
      <circle cx="100" cy="100" r="78" fill="#222325" stroke="#777"/>
      <g class="lock-ticks" stroke="#e9e8e6" stroke-width="1.6">${m}</g>
      <circle cx="100" cy="100" r="41" fill="url(#lock-steel)" stroke="#555" stroke-width="2"/>
      <circle cx="100" cy="100" r="33" fill="url(#lock-steel)" stroke="#666" stroke-width="2"/>
    </svg>
    <div class="lock-options"><span></span><span></span></div>`;const p=Array.from(v.querySelectorAll("b")),y=v.querySelector(".lock-options");y.children[0].textContent=e("Lock"),y.children[1].textContent=e("Cancel");const x=v.querySelector(".lock-ticks");return{menu:a,panel:v,requestCode(_,A){l={expected:_,done:A},g(_?"old":"new")},get active(){return c!=="closed"},open(_){if(_===r)g(t?"old":"new");else if(_===o)g(t?"confirm":"new");else return!1;return!0},turn(_){f===void 0&&(c==="confirm"?d=_>0:u[h]=((u[h]+_)%10+10)%10)},move(_){f===void 0&&c!=="confirm"&&(h=Math.max(0,Math.min(3,h+_)))},back(){n||(l=void 0,g("closed"))},select(){if(f!==void 0)return;if(c==="confirm"){d||(n=!0,s()),g(n?"unlock":"closed");return}if(h<3){h++;return}const _=u.join("");if(l&&(!l.expected||l.expected===_)){const{done:A}=l;l=void 0,g("closed"),A(_)}else if(!l&&c==="new")t=_,r.name="Change Combination",s(),g("closed");else if(l||_!==t){const A=c;f=window.setTimeout(()=>{g(A),i()},550)}else c==="old"?g("new"):(n=!1,s(),g("closed"))},render(){return y.children[0].textContent=e("Lock"),y.children[1].textContent=e("Cancel"),p.forEach((_,A)=>{_.textContent=String(u[A]),_.classList.toggle("active",c!=="confirm"&&h===A)}),v.classList.toggle("incorrect",f!==void 0),y.hidden=c!=="confirm",y.children[0].classList.toggle("active",!d),y.children[1].classList.toggle("active",d),x.setAttribute("transform",`rotate(${u[h]*36} 100 100)`),e(Kl[c])},get announcement(){return f!==void 0?e("Incorrect combination"):c==="confirm"?e(d?"Cancel":"Lock"):`${e(Kl[c])}, ${e("Digit")} ${h+1} ${e("of 4")}, ${u[h]}`}}}function m3(i,e,t){const n=["Year","Month","Day","Hour","Minute"],s=()=>Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:e(),year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(i()).map(r=>[r.type,Number(r.value)]));return{name:"Set Date & Time",children:n.map((r,o)=>{const a={name:r,value:()=>String(s()[r.toLowerCase()]),children:[]};return a.prepare=()=>{const c=s(),l=[1970,1,1,0,0][o],u=[2099,12,new Date(c.year,c.month,0).getDate(),23,59][o];a.children=Array.from({length:u-l+1},(h,d)=>{const f=d+l;return{name:String(f),action(){const g=s(),v={...g,[r.toLowerCase()]:f};v.day=Math.min(v.day,new Date(v.year,v.month,0).getDate());const m=p=>Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute);return t(m(v)-m(g)),"back"}}}),a.initialIndex=()=>Math.min(u-l,Math.max(0,c[r.toLowerCase()]-l))},a})}}const vi={iPod:"iPod",Music:"Music",Photos:"Photos",Videos:"Videos",Extras:"Extras",Settings:"Settings","Shuffle Songs":"Shuffle Songs","Now Playing":"Now Playing",About:"About","Main Menu":"Main Menu",Shuffle:"Shuffle",Repeat:"Repeat","Volume Limit":"Volume Limit","Backlight Timer":"Backlight Timer",Brightness:"Brightness",Audiobooks:"Audiobooks",EQ:"EQ","Sound Check":"Sound Check",Clicker:"Clicker","Date & Time":"Date & Time",Contacts:"Contacts",Language:"Language",Legal:"Legal","Reset All Settings":"Reset All Settings",Off:"Off",On:"On",Songs:"Songs",Albums:"Albums",One:"One",All:"All","Always On":"Always On",Slower:"Slower",Normal:"Normal",Faster:"Faster",Cancel:"Cancel",Reset:"Reset","Reset Main Menu":"Reset Main Menu",Clock:"Clock",Games:"Games",Calendar:"Calendar",Calendars:"Calendars",Notes:"Notes",Stopwatch:"Stopwatch","Screen Lock":"Screen Lock",Artists:"Artists",Playlists:"Playlists",Genres:"Genres",Composers:"Composers",Sort:"Sort",Display:"Display",Time:"Time","Time in Title":"Time in Title","Set Time Zone":"Set Time Zone","Set Date & Time":"Set Date & Time",Year:"Year",Month:"Month",Day:"Day",Hour:"Hour",Minute:"Minute",Compilations:"Compilations","Photo Library":"Photo Library","Slideshow Settings":"Slideshow Settings","Time Per Slide":"Time Per Slide","Shuffle Photos":"Shuffle Photos",Transitions:"Transitions",Manual:"Manual","2 Seconds":"2 Seconds","3 Seconds":"3 Seconds","5 Seconds":"5 Seconds","10 Seconds":"10 Seconds","15 Seconds":"15 Seconds","20 Seconds":"20 Seconds","Push Across":"Push Across","Push Down":"Push Down",Dissolve:"Dissolve",Fade:"Fade",Wipe:"Wipe","Wipe Across":"Wipe Across","Wipe Down":"Wipe Down","Wipe From Center":"Wipe From Center","Cube Across":"Cube Across","Cube Down":"Cube Down","Page Flip":"Page Flip",Radial:"Radial",Swirl:"Swirl","To Do":"To Do",Alarms:"Alarms",Region:"Region",City:"City","Alarm Clock":"Alarm Clock",Alarm:"Alarm",Sound:"Sound","Change City":"Change City","Delete This Clock":"Delete This Clock","New Clock":"New Clock","Calendar unavailable":"Calendar unavailable","No events":"No events","No tasks":"No tasks","No due date":"No due date","Loading events…":"Loading events…",Done:"Done",Timer:"Timer",Start:"Start",Pause:"Pause",Resume:"Resume",Lap:"Lap",Clear:"Clear","Delete Session":"Delete Session",Total:"Total",Shortest:"Shortest",Longest:"Longest",Average:"Average","English Songs":"English Songs","Chinese Songs":"Chinese Songs","Top Rated":"Top Rated","Recently Played":"Recently Played","Top 25 Most Played":"Top 25 Most Played",Search:"Search","No results":"No results",Backspace:"Backspace","Video Settings":"Video Settings","Music Quiz":"Music Quiz",Solitaire:"Solitaire",Parachute:"Parachute",Brick:"Brick","1A2B":"1A2B",Slideshow:"Slideshow","Set Combination":"Set Combination","Remove Combination":"Remove Combination","Change Combination":"Change Combination","Turn Screen Lock On":"Turn Screen Lock On","Sleep Timer":"Sleep Timer",Minutes:"Minutes","Stop and Save":"Stop and Save","Retry Save":"Retry Save","Saving…":"Saving…","Waiting for microphone…":"Waiting for microphone…",Delete:"Delete","On-The-Go":"On-The-Go","Save Playlist":"Save Playlist","Clear Playlist":"Clear Playlist","First Last":"First Last","Last, First":"Last, First","12-hour":"12-hour","24-hour":"24-hour","San Jose":"San Jose",Sydney:"Sydney",Tokyo:"Tokyo","Alarm on":"Alarm on",Acoustic:"Acoustic","Bass Booster":"Bass Booster","Bass Reducer":"Bass Reducer",Classical:"Classical",Dance:"Dance",Deep:"Deep",Electronic:"Electronic",Flat:"Flat","Hip Hop":"Hip Hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Loudness",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Small Speakers","Spoken Word":"Spoken Word","Treble Booster":"Treble Booster","Treble Reducer":"Treble Reducer","Vocal Booster":"Vocal Booster",Widescreen:"Widescreen","Voice Memos":"Voice Memos","Delete?":"Delete?","New Playlist":"New Playlist",Africa:"Africa",Americas:"Americas",Asia:"Asia",Europe:"Europe",Pacific:"Pacific",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghai",Kolkata:"Kolkata",Berlin:"Berlin",London:"London",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 Minutes","5 Minutes":"5 Minutes","10 Minutes":"10 Minutes","15 Minutes":"15 Minutes","20 Minutes":"20 Minutes","30 Minutes":"30 Minutes","45 Minutes":"45 Minutes","60 Minutes":"60 Minutes","90 Minutes":"90 Minutes","120 Minutes":"120 Minutes",Lock:"Lock","Incorrect combination":"Incorrect combination",Digit:"digit","of 4":"of 4","Enter New Code":"Enter New Code","Enter Old Code":"Enter Old Code","Enter Code":"Enter Code",Due:"Due",Completed:"Completed",Sun:"Sun",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Movies:"Movies","Music Videos":"Music Videos","TV Shows":"TV Shows","Video Podcasts":"Video Podcasts","Record Now":"Record Now",Quality:"Quality",High:"High",Low:"Low",Mono:"Mono",Stereo:"Stereo",Play:"Play","Local storage unavailable":"Local storage unavailable","Could not delete. Retry?":"Could not delete. Retry?","Unable to play video":"Unable to play video","Unable to load video":"Unable to load video",Replay:"Replay",Paused:"Paused",English:"English",简体中文:"简体中文",Japanese:"Japanese",French:"French",German:"German",Spanish:"Spanish","Traditional Chinese":"Traditional Chinese",Korean:"Korean"},ih={iPod:"iPod",Music:"音乐",Photos:"照片",Videos:"视频",Extras:"附加功能",Settings:"设置","Shuffle Songs":"随机播放歌曲","Now Playing":"正在播放",About:"关于","Main Menu":"主菜单",Shuffle:"随机播放",Repeat:"重复播放","Volume Limit":"音量限制","Backlight Timer":"背光计时器",Brightness:"亮度",Audiobooks:"有声读物",EQ:"均衡器","Sound Check":"音量平衡",Clicker:"点按声","Date & Time":"日期与时间",Contacts:"通讯录",Language:"语言",Legal:"法律信息","Reset All Settings":"还原所有设置",Off:"关",On:"开",Songs:"歌曲",Albums:"专辑",One:"单曲",All:"全部","Always On":"始终开启",Slower:"较慢",Normal:"正常",Faster:"较快",Cancel:"取消",Reset:"还原","Reset Main Menu":"还原主菜单",Clock:"时钟",Games:"游戏",Calendar:"日历",Calendars:"日历",Notes:"备忘录",Stopwatch:"秒表","Screen Lock":"屏幕锁",Artists:"表演者",Playlists:"播放列表",Genres:"类型",Composers:"作曲者",Sort:"排序",Display:"显示",Time:"时间","Time in Title":"标题栏显示时间","Set Time Zone":"设置时区","Set Date & Time":"设置日期与时间",Year:"年",Month:"月",Day:"日",Hour:"小时",Minute:"分钟",Compilations:"合辑","Photo Library":"照片图库","Slideshow Settings":"幻灯片设置","Time Per Slide":"每张幻灯片时长","Shuffle Photos":"随机播放照片",Transitions:"转场效果",Manual:"手动","2 Seconds":"2 秒","3 Seconds":"3 秒","5 Seconds":"5 秒","10 Seconds":"10 秒","15 Seconds":"15 秒","20 Seconds":"20 秒","Push Across":"向左推入","Push Down":"向下推入",Dissolve:"溶解",Fade:"淡入淡出",Wipe:"擦除","Wipe Across":"横向擦除","Wipe Down":"纵向擦除","Wipe From Center":"中心向外擦除","Cube Across":"横向立方体","Cube Down":"纵向立方体","Page Flip":"翻页",Radial:"放射",Swirl:"旋转","To Do":"待办事项",Alarms:"闹钟",Region:"地区",City:"城市","Alarm Clock":"闹钟",Alarm:"闹钟",Sound:"声音","Change City":"更改城市","Delete This Clock":"删除此时钟","New Clock":"新建时钟","Calendar unavailable":"日历不可用","No events":"没有日程","No tasks":"没有待办事项","No due date":"无截止日期","Loading events…":"正在加载日程…",Done:"完成",Timer:"计时器",Start:"开始",Pause:"暂停",Resume:"继续",Lap:"计圈",Clear:"清除","Delete Session":"删除记录",Total:"总计",Shortest:"最短",Longest:"最长",Average:"平均","English Songs":"英文歌曲","Chinese Songs":"中文歌曲","Top Rated":"最高评分","Recently Played":"最近播放","Top 25 Most Played":"播放次数最多的 25 首",Search:"搜索","No results":"没有结果",Backspace:"删除","Video Settings":"视频设置","Music Quiz":"音乐问答",Solitaire:"纸牌",Parachute:"降落伞",Brick:"砖块","1A2B":"1A2B",Slideshow:"幻灯片","Set Combination":"设置密码","Remove Combination":"移除密码","Change Combination":"更改密码","Turn Screen Lock On":"开启屏幕锁","Sleep Timer":"睡眠定时器",Minutes:"分钟","Stop and Save":"停止并保存","Retry Save":"重试保存","Saving…":"正在保存…","Waiting for microphone…":"正在等待麦克风…",Delete:"删除","On-The-Go":"随选播放","Save Playlist":"保存播放列表","Clear Playlist":"清空播放列表","First Last":"名 姓","Last, First":"姓, 名","12-hour":"12 小时制","24-hour":"24 小时制","San Jose":"圣何塞",Sydney:"悉尼",Tokyo:"东京","Voice Memos":"语音备忘录","Delete?":"删除？","New Playlist":"新建播放列表",Africa:"非洲",Americas:"美洲",Asia:"亚洲",Europe:"欧洲",Pacific:"太平洋地区",Chicago:"芝加哥","New York":"纽约",Toronto:"多伦多","Hong Kong":"香港",Shanghai:"上海",Kolkata:"加尔各答",Berlin:"柏林",London:"伦敦",Paris:"巴黎",Auckland:"奥克兰","2 Minutes":"2 分钟","5 Minutes":"5 分钟","10 Minutes":"10 分钟","15 Minutes":"15 分钟","20 Minutes":"20 分钟","30 Minutes":"30 分钟","45 Minutes":"45 分钟","60 Minutes":"60 分钟","90 Minutes":"90 分钟","120 Minutes":"120 分钟",Lock:"锁定","Incorrect combination":"密码错误",Digit:"第","of 4":"位，共 4 位","Enter New Code":"输入新密码","Enter Old Code":"输入旧密码","Enter Code":"输入密码",Due:"截止",Completed:"已完成",Sun:"日",Mon:"一",Tue:"二",Wed:"三",Thu:"四",Fri:"五",Sat:"六",Movies:"电影","Music Videos":"音乐视频","TV Shows":"电视节目","Video Podcasts":"视频播客","Record Now":"开始录音",Quality:"音质",High:"高",Low:"低",Mono:"单声道",Stereo:"立体声",Play:"播放","Local storage unavailable":"本地存储不可用","Could not delete. Retry?":"无法删除。重试？","Unable to play video":"无法播放视频","Unable to load video":"无法加载视频",Replay:"重播",Paused:"已暂停","Alarm on":"闹钟已开启",English:"英语",简体中文:"简体中文",Japanese:"日语",French:"法语",German:"德语",Spanish:"西班牙语","Traditional Chinese":"繁体中文",Korean:"韩语",Acoustic:"原声","Bass Booster":"低音增强器","Bass Reducer":"低音减弱器",Classical:"古典",Dance:"舞曲",Deep:"深沉",Electronic:"电子",Flat:"平直","Hip Hop":"嘻哈",Jazz:"爵士",Latin:"拉丁",Loudness:"响度",Lounge:"休闲",Piano:"钢琴",Pop:"流行","R&B":"节奏布鲁斯",Rock:"摇滚","Small Speakers":"小型扬声器","Spoken Word":"语音","Treble Booster":"高音增强器","Treble Reducer":"高音减弱器","Vocal Booster":"人声增强器",Widescreen:"宽屏"},g3={iPod:"iPod","1A2B":"1A2B","San Jose":"サンノゼ",Sydney:"シドニー",Tokyo:"東京",Music:"ミュージック",Photos:"写真",Videos:"ビデオ",Extras:"エクストラ",Settings:"設定","Shuffle Songs":"曲をシャッフル","Now Playing":"再生中",About:"情報","Main Menu":"メインメニュー",Shuffle:"シャッフル",Repeat:"リピート","Volume Limit":"音量制限","Backlight Timer":"バックライトタイマー",Brightness:"明るさ",Audiobooks:"オーディオブック",EQ:"イコライザ","Sound Check":"音量を自動調整",Clicker:"クリック音","Date & Time":"日付と時刻",Contacts:"連絡先",Language:"言語",Legal:"法的情報","Reset All Settings":"すべての設定をリセット",Off:"オフ",On:"オン",Songs:"曲",Albums:"アルバム",One:"1 曲",All:"すべて","Always On":"常にオン",Slower:"遅く",Normal:"標準",Faster:"速く",Cancel:"キャンセル",Reset:"リセット","Reset Main Menu":"メインメニューをリセット",Clock:"時計",Games:"ゲーム",Calendar:"カレンダー",Calendars:"カレンダー",Notes:"メモ",Stopwatch:"ストップウォッチ","Screen Lock":"画面ロック",Artists:"アーティスト",Playlists:"プレイリスト",Genres:"ジャンル",Composers:"作曲者",Sort:"並べ替え",Display:"表示",Time:"時刻","Time in Title":"タイトルに時刻を表示","Set Time Zone":"タイムゾーンを設定","Set Date & Time":"日付と時刻を設定",Year:"年",Month:"月",Day:"日",Hour:"時",Minute:"分",Compilations:"コンピレーション","Photo Library":"フォトライブラリ","Slideshow Settings":"スライドショー設定","Time Per Slide":"スライド表示時間","Shuffle Photos":"写真をシャッフル",Transitions:"切り替え効果",Manual:"手動","2 Seconds":"2 秒","3 Seconds":"3 秒","5 Seconds":"5 秒","10 Seconds":"10 秒","15 Seconds":"15 秒","20 Seconds":"20 秒","Push Across":"左へスライド","Push Down":"下へスライド",Dissolve:"ディゾルブ",Fade:"フェード",Wipe:"ワイプ","Wipe Across":"横方向ワイプ","Wipe Down":"縦方向ワイプ","Wipe From Center":"中央からワイプ","Cube Across":"横方向キューブ","Cube Down":"縦方向キューブ","Page Flip":"ページめくり",Radial:"放射状",Swirl:"渦巻き","To Do":"To Do",Alarms:"アラーム",Region:"地域",City:"都市","Alarm Clock":"目覚まし",Alarm:"アラーム",Sound:"サウンド","Change City":"都市を変更","Delete This Clock":"この時計を削除","New Clock":"新しい時計","Calendar unavailable":"カレンダーを利用できません","No events":"予定はありません","No tasks":"タスクはありません","No due date":"期限なし","Loading events…":"予定を読み込み中…",Done:"完了",Timer:"タイマー",Start:"開始",Pause:"一時停止",Resume:"再開",Lap:"ラップ",Clear:"クリア","Delete Session":"記録を削除",Total:"合計",Shortest:"最短",Longest:"最長",Average:"平均","English Songs":"英語の曲","Chinese Songs":"中国語の曲","Top Rated":"高評価","Recently Played":"最近再生した曲","Top 25 Most Played":"再生回数トップ 25",Search:"検索","No results":"結果がありません",Backspace:"削除","Video Settings":"ビデオ設定","Music Quiz":"ミュージッククイズ",Solitaire:"ソリティア",Parachute:"パラシュート",Brick:"ブリック",Slideshow:"スライドショー","Set Combination":"パスコードを設定","Remove Combination":"パスコードを削除","Change Combination":"パスコードを変更","Turn Screen Lock On":"画面ロックをオン","Sleep Timer":"スリープタイマー",Minutes:"分","Stop and Save":"停止して保存","Retry Save":"保存を再試行","Saving…":"保存中…","Waiting for microphone…":"マイクを待機中…",Delete:"削除","On-The-Go":"On-The-Go","Save Playlist":"プレイリストを保存","Clear Playlist":"プレイリストを消去","First Last":"名 姓","Last, First":"姓, 名","12-hour":"12 時間表示","24-hour":"24 時間表示","Alarm on":"アラームオン",Acoustic:"アコースティック","Bass Booster":"低音ブースター","Bass Reducer":"低音を弱める",Classical:"クラシック",Dance:"ダンス",Deep:"ディープ",Electronic:"エレクトロニック",Flat:"フラット","Hip Hop":"ヒップホップ",Jazz:"ジャズ",Latin:"ラテン",Loudness:"ラウドネス",Lounge:"ラウンジ",Piano:"ピアノ",Pop:"ポップ","R&B":"R&B",Rock:"ロック","Small Speakers":"小型スピーカー","Spoken Word":"スポークンワード","Treble Booster":"高音ブースター","Treble Reducer":"高音を弱める","Vocal Booster":"ボーカルブースター",Widescreen:"ワイドスクリーン","Voice Memos":"ボイスメモ","Delete?":"削除しますか？","New Playlist":"新規プレイリスト",Africa:"アフリカ",Americas:"アメリカ",Asia:"アジア",Europe:"ヨーロッパ",Pacific:"太平洋",Chicago:"シカゴ","New York":"ニューヨーク",Toronto:"トロント","Hong Kong":"香港",Shanghai:"上海",Kolkata:"コルカタ",Berlin:"ベルリン",London:"ロンドン",Paris:"パリ",Auckland:"オークランド","2 Minutes":"2 分","5 Minutes":"5 分","10 Minutes":"10 分","15 Minutes":"15 分","20 Minutes":"20 分","30 Minutes":"30 分","45 Minutes":"45 分","60 Minutes":"60 分","90 Minutes":"90 分","120 Minutes":"120 分",Lock:"ロック","Incorrect combination":"パスコードが違います",Digit:"桁目","of 4":"/ 4","Enter New Code":"新しいパスコードを入力","Enter Old Code":"古いパスコードを入力","Enter Code":"パスコードを入力",Due:"期限",Completed:"完了",Sun:"日",Mon:"月",Tue:"火",Wed:"水",Thu:"木",Fri:"金",Sat:"土",Movies:"ムービー","Music Videos":"ミュージックビデオ","TV Shows":"テレビ番組","Video Podcasts":"ビデオポッドキャスト","Record Now":"録音を開始",Quality:"音質",High:"高音質",Low:"低音質",Mono:"モノラル",Stereo:"ステレオ",Play:"再生","Local storage unavailable":"ローカルストレージを利用できません","Could not delete. Retry?":"削除できませんでした。再試行しますか？","Unable to play video":"ビデオを再生できません","Unable to load video":"ビデオを読み込めません",Replay:"もう一度再生",Paused:"一時停止中",English:"英語",简体中文:"簡体字中国語",Japanese:"日本語",French:"フランス語",German:"ドイツ語",Spanish:"スペイン語","Traditional Chinese":"繁体字中国語",Korean:"韓国語"},_3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sydney",Tokyo:"Tokyo",Music:"Musique",Photos:"Photos",Videos:"Vidéos",Extras:"Extras",Settings:"Réglages","Shuffle Songs":"Morceaux aléatoires","Now Playing":"À l’écoute",About:"À propos","Main Menu":"Menu principal",Shuffle:"Aléatoire",Repeat:"Répéter","Volume Limit":"Limite du volume","Backlight Timer":"Rétroéclairage",Brightness:"Luminosité",Audiobooks:"Livres audio",EQ:"Égaliseur","Sound Check":"Vérification du son",Clicker:"Clic de la molette","Date & Time":"Date et heure",Contacts:"Contacts",Language:"Langue",Legal:"Mentions légales","Reset All Settings":"Réinitialiser les réglages",Off:"Désactivé",On:"Activé",Songs:"Morceaux",Albums:"Albums",One:"Un",All:"Tous","Always On":"Toujours activé",Slower:"Plus lent",Normal:"Normal",Faster:"Plus rapide",Cancel:"Annuler",Reset:"Réinitialiser","Reset Main Menu":"Réinitialiser le menu principal",Clock:"Horloge",Games:"Jeux",Calendar:"Calendrier",Calendars:"Calendriers",Notes:"Notes",Stopwatch:"Chronomètre","Screen Lock":"Verrouillage de l’écran",Artists:"Artistes",Playlists:"Listes de lecture",Genres:"Genres",Composers:"Compositeurs",Sort:"Trier",Display:"Affichage",Time:"Heure","Time in Title":"Heure dans le titre","Set Time Zone":"Fuseau horaire","Set Date & Time":"Régler la date et l’heure",Year:"Année",Month:"Mois",Day:"Jour",Hour:"Heure",Minute:"Minute",Compilations:"Compilations","Photo Library":"Photothèque","Slideshow Settings":"Réglages du diaporama","Time Per Slide":"Durée par diapositive","Shuffle Photos":"Photos aléatoires",Transitions:"Transitions",Manual:"Manuel","2 Seconds":"2 secondes","3 Seconds":"3 secondes","5 Seconds":"5 secondes","10 Seconds":"10 secondes","15 Seconds":"15 secondes","20 Seconds":"20 secondes","Push Across":"Glissement horizontal","Push Down":"Glissement vertical",Dissolve:"Fondu enchaîné",Fade:"Fondu",Wipe:"Balayage","Wipe Across":"Balayage horizontal","Wipe Down":"Balayage vertical","Wipe From Center":"Balayage depuis le centre","Cube Across":"Cube horizontal","Cube Down":"Cube vertical","Page Flip":"Page tournée",Radial:"Radial",Swirl:"Tourbillon","To Do":"À faire",Alarms:"Alarmes",Region:"Région",City:"Ville","Alarm Clock":"Réveil",Alarm:"Alarme",Sound:"Son","Change City":"Changer de ville","Delete This Clock":"Supprimer cette horloge","New Clock":"Nouvelle horloge","Calendar unavailable":"Calendrier indisponible","No events":"Aucun événement","No tasks":"Aucune tâche","No due date":"Aucune échéance","Loading events…":"Chargement des événements…",Done:"Terminé",Timer:"Minuteur",Start:"Démarrer",Pause:"Pause",Resume:"Reprendre",Lap:"Tour",Clear:"Effacer","Delete Session":"Supprimer la session",Total:"Total",Shortest:"Plus court",Longest:"Plus long",Average:"Moyenne","English Songs":"Morceaux anglais","Chinese Songs":"Morceaux chinois","Top Rated":"Mieux notés","Recently Played":"Récemment écoutés","Top 25 Most Played":"25 plus écoutés",Search:"Rechercher","No results":"Aucun résultat",Backspace:"Retour arrière","Video Settings":"Réglages vidéo","Music Quiz":"Quiz musical",Solitaire:"Solitaire",Parachute:"Parachute",Brick:"Briques",Slideshow:"Diaporama","Set Combination":"Définir le code","Remove Combination":"Supprimer le code","Change Combination":"Modifier le code","Turn Screen Lock On":"Activer le verrouillage","Sleep Timer":"Minuteur de veille",Minutes:"minutes","Stop and Save":"Arrêter et enregistrer","Retry Save":"Réessayer","Saving…":"Enregistrement…","Waiting for microphone…":"En attente du microphone…",Delete:"Supprimer","On-The-Go":"À la volée","Save Playlist":"Enregistrer la liste","Clear Playlist":"Effacer la liste","First Last":"Prénom Nom","Last, First":"Nom, Prénom","12-hour":"12 heures","24-hour":"24 heures","Alarm on":"Alarme activée",Acoustic:"Acoustique","Bass Booster":"Amplification des basses","Bass Reducer":"Réduction des basses",Classical:"Classique",Dance:"Dance",Deep:"Graves",Electronic:"Électronique",Flat:"Plat","Hip Hop":"Hip-hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Contour",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Petits haut-parleurs","Spoken Word":"Parole","Treble Booster":"Amplification des aigus","Treble Reducer":"Réduction des aigus","Vocal Booster":"Amplification des voix",Widescreen:"Écran large","Voice Memos":"Mémos vocaux","Delete?":"Supprimer ?","New Playlist":"Nouvelle liste",Africa:"Afrique",Americas:"Amériques",Asia:"Asie",Europe:"Europe",Pacific:"Pacifique",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghai",Kolkata:"Calcutta",Berlin:"Berlin",London:"Londres",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 minutes","5 Minutes":"5 minutes","10 Minutes":"10 minutes","15 Minutes":"15 minutes","20 Minutes":"20 minutes","30 Minutes":"30 minutes","45 Minutes":"45 minutes","60 Minutes":"60 minutes","90 Minutes":"90 minutes","120 Minutes":"120 minutes",Lock:"Verrouiller","Incorrect combination":"Code incorrect",Digit:"chiffre","of 4":"sur 4","Enter New Code":"Saisir le nouveau code","Enter Old Code":"Saisir l’ancien code","Enter Code":"Saisir le code",Due:"Échéance",Completed:"Terminé",Sun:"Dim",Mon:"Lun",Tue:"Mar",Wed:"Mer",Thu:"Jeu",Fri:"Ven",Sat:"Sam",Movies:"Films","Music Videos":"Clips musicaux","TV Shows":"Séries TV","Video Podcasts":"Podcasts vidéo","Record Now":"Enregistrer",Quality:"Qualité",High:"Haute",Low:"Basse",Mono:"Mono",Stereo:"Stéréo",Play:"Lire","Local storage unavailable":"Stockage local indisponible","Could not delete. Retry?":"Suppression impossible. Réessayer ?","Unable to play video":"Lecture vidéo impossible","Unable to load video":"Chargement vidéo impossible",Replay:"Relire",Paused:"En pause",English:"Anglais",简体中文:"Chinois simplifié",Japanese:"Japonais",French:"Français",German:"Allemand",Spanish:"Espagnol","Traditional Chinese":"Chinois traditionnel",Korean:"Coréen"},v3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sydney",Tokyo:"Tokio",Music:"Musik",Photos:"Fotos",Videos:"Videos",Extras:"Extras",Settings:"Einstellungen","Shuffle Songs":"Zufällige Wiedergabe","Now Playing":"Aktueller Titel",About:"Info","Main Menu":"Hauptmenü",Shuffle:"Zufall",Repeat:"Wiederholen","Volume Limit":"Lautstärkebegrenzung","Backlight Timer":"Beleuchtung",Brightness:"Helligkeit",Audiobooks:"Hörbücher",EQ:"Equalizer","Sound Check":"Lautstärke anpassen",Clicker:"Klickton","Date & Time":"Datum & Uhrzeit",Contacts:"Kontakte",Language:"Sprache",Legal:"Rechtliches","Reset All Settings":"Alle Einstellungen zurücksetzen",Off:"Aus",On:"Ein",Songs:"Titel",Albums:"Alben",One:"Einzeln",All:"Alle","Always On":"Immer ein",Slower:"Langsamer",Normal:"Normal",Faster:"Schneller",Cancel:"Abbrechen",Reset:"Zurücksetzen","Reset Main Menu":"Hauptmenü zurücksetzen",Clock:"Uhr",Games:"Spiele",Calendar:"Kalender",Calendars:"Kalender",Notes:"Notizen",Stopwatch:"Stoppuhr","Screen Lock":"Bildschirmsperre",Artists:"Interpreten",Playlists:"Wiedergabelisten",Genres:"Genres",Composers:"Komponisten",Sort:"Sortieren",Display:"Anzeige",Time:"Uhrzeit","Time in Title":"Uhrzeit im Titel","Set Time Zone":"Zeitzone einstellen","Set Date & Time":"Datum & Uhrzeit einstellen",Year:"Jahr",Month:"Monat",Day:"Tag",Hour:"Stunde",Minute:"Minute",Compilations:"Zusammenstellungen","Photo Library":"Fotomediathek","Slideshow Settings":"Diaschau-Einstellungen","Time Per Slide":"Anzeigedauer","Shuffle Photos":"Fotos zufällig",Transitions:"Übergänge",Manual:"Manuell","2 Seconds":"2 Sekunden","3 Seconds":"3 Sekunden","5 Seconds":"5 Sekunden","10 Seconds":"10 Sekunden","15 Seconds":"15 Sekunden","20 Seconds":"20 Sekunden","Push Across":"Seitlich schieben","Push Down":"Nach unten schieben",Dissolve:"Überblenden",Fade:"Ausblenden",Wipe:"Wischen","Wipe Across":"Seitlich wischen","Wipe Down":"Nach unten wischen","Wipe From Center":"Von der Mitte wischen","Cube Across":"Würfel seitlich","Cube Down":"Würfel nach unten","Page Flip":"Seitenwechsel",Radial:"Radial",Swirl:"Wirbel","To Do":"Aufgaben",Alarms:"Wecker",Region:"Region",City:"Stadt","Alarm Clock":"Wecker",Alarm:"Alarm",Sound:"Ton","Change City":"Stadt ändern","Delete This Clock":"Diese Uhr löschen","New Clock":"Neue Uhr","Calendar unavailable":"Kalender nicht verfügbar","No events":"Keine Termine","No tasks":"Keine Aufgaben","No due date":"Kein Fälligkeitsdatum","Loading events…":"Termine werden geladen…",Done:"Fertig",Timer:"Timer",Start:"Start",Pause:"Pause",Resume:"Fortsetzen",Lap:"Runde",Clear:"Löschen","Delete Session":"Sitzung löschen",Total:"Gesamt",Shortest:"Kürzeste",Longest:"Längste",Average:"Durchschnitt","English Songs":"Englische Titel","Chinese Songs":"Chinesische Titel","Top Rated":"Bestbewertet","Recently Played":"Zuletzt gespielt","Top 25 Most Played":"25 meistgespielte Titel",Search:"Suchen","No results":"Keine Ergebnisse",Backspace:"Löschen","Video Settings":"Videoeinstellungen","Music Quiz":"Musikquiz",Solitaire:"Solitär",Parachute:"Fallschirm",Brick:"Steine",Slideshow:"Diaschau","Set Combination":"Code festlegen","Remove Combination":"Code entfernen","Change Combination":"Code ändern","Turn Screen Lock On":"Bildschirmsperre aktivieren","Sleep Timer":"Timer",Minutes:"Minuten","Stop and Save":"Stoppen und sichern","Retry Save":"Erneut speichern","Saving…":"Wird gespeichert…","Waiting for microphone…":"Warte auf Mikrofon…",Delete:"Löschen","On-The-Go":"On-The-Go","Save Playlist":"Wiedergabeliste sichern","Clear Playlist":"Wiedergabeliste leeren","First Last":"Vorname Nachname","Last, First":"Nachname, Vorname","12-hour":"12-Stunden-Format","24-hour":"24-Stunden-Format","Alarm on":"Alarm aktiv",Acoustic:"Akustik","Bass Booster":"Bassverstärkung","Bass Reducer":"Bassreduzierung",Classical:"Klassik",Dance:"Dance",Deep:"Tief",Electronic:"Elektronik",Flat:"Linear","Hip Hop":"Hip-Hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Loudness",Lounge:"Lounge",Piano:"Klavier",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Kleine Lautsprecher","Spoken Word":"Sprache","Treble Booster":"Höhenverstärkung","Treble Reducer":"Höhenreduzierung","Vocal Booster":"Stimmenverstärkung",Widescreen:"Breitbild","Voice Memos":"Sprachmemos","Delete?":"Löschen?","New Playlist":"Neue Wiedergabeliste",Africa:"Afrika",Americas:"Amerika",Asia:"Asien",Europe:"Europa",Pacific:"Pazifik",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hongkong",Shanghai:"Shanghai",Kolkata:"Kalkutta",Berlin:"Berlin",London:"London",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 Minuten","5 Minutes":"5 Minuten","10 Minutes":"10 Minuten","15 Minutes":"15 Minuten","20 Minutes":"20 Minuten","30 Minutes":"30 Minuten","45 Minutes":"45 Minuten","60 Minutes":"60 Minuten","90 Minutes":"90 Minuten","120 Minutes":"120 Minuten",Lock:"Sperren","Incorrect combination":"Falscher Code",Digit:"Ziffer","of 4":"von 4","Enter New Code":"Neuen Code eingeben","Enter Old Code":"Alten Code eingeben","Enter Code":"Code eingeben",Due:"Fällig",Completed:"Erledigt",Sun:"So",Mon:"Mo",Tue:"Di",Wed:"Mi",Thu:"Do",Fri:"Fr",Sat:"Sa",Movies:"Filme","Music Videos":"Musikvideos","TV Shows":"Fernsehsendungen","Video Podcasts":"Video-Podcasts","Record Now":"Jetzt aufnehmen",Quality:"Qualität",High:"Hoch",Low:"Niedrig",Mono:"Mono",Stereo:"Stereo",Play:"Wiedergabe","Local storage unavailable":"Lokaler Speicher nicht verfügbar","Could not delete. Retry?":"Löschen fehlgeschlagen. Erneut versuchen?","Unable to play video":"Video kann nicht wiedergegeben werden","Unable to load video":"Video kann nicht geladen werden",Replay:"Erneut abspielen",Paused:"Angehalten",English:"Englisch",简体中文:"Vereinfachtes Chinesisch",Japanese:"Japanisch",French:"Französisch",German:"Deutsch",Spanish:"Spanisch","Traditional Chinese":"Traditionelles Chinesisch",Korean:"Koreanisch"},x3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sídney",Tokyo:"Tokio",Music:"Música",Photos:"Fotos",Videos:"Vídeos",Extras:"Extras",Settings:"Ajustes","Shuffle Songs":"Canciones aleatorias","Now Playing":"Reproduciendo",About:"Acerca de","Main Menu":"Menú principal",Shuffle:"Aleatorio",Repeat:"Repetir","Volume Limit":"Límite de volumen","Backlight Timer":"Temporizador de retroiluminación",Brightness:"Brillo",Audiobooks:"Audiolibros",EQ:"Ecualizador","Sound Check":"Ajuste de volumen",Clicker:"Clic de la rueda","Date & Time":"Fecha y hora",Contacts:"Contactos",Language:"Idioma",Legal:"Aviso legal","Reset All Settings":"Restablecer ajustes",Off:"Desactivado",On:"Activado",Songs:"Canciones",Albums:"Álbumes",One:"Una",All:"Todas","Always On":"Siempre activado",Slower:"Más lento",Normal:"Normal",Faster:"Más rápido",Cancel:"Cancelar",Reset:"Restablecer","Reset Main Menu":"Restablecer menú principal",Clock:"Reloj",Games:"Juegos",Calendar:"Calendario",Calendars:"Calendarios",Notes:"Notas",Stopwatch:"Cronómetro","Screen Lock":"Bloqueo de pantalla",Artists:"Artistas",Playlists:"Listas de reproducción",Genres:"Géneros",Composers:"Compositores",Sort:"Ordenar",Display:"Mostrar",Time:"Hora","Time in Title":"Hora en el título","Set Time Zone":"Zona horaria","Set Date & Time":"Ajustar fecha y hora",Year:"Año",Month:"Mes",Day:"Día",Hour:"Hora",Minute:"Minuto",Compilations:"Recopilaciones","Photo Library":"Fototeca","Slideshow Settings":"Ajustes de diapositivas","Time Per Slide":"Duración por diapositiva","Shuffle Photos":"Fotos aleatorias",Transitions:"Transiciones",Manual:"Manual","2 Seconds":"2 segundos","3 Seconds":"3 segundos","5 Seconds":"5 segundos","10 Seconds":"10 segundos","15 Seconds":"15 segundos","20 Seconds":"20 segundos","Push Across":"Desplazar lateralmente","Push Down":"Desplazar hacia abajo",Dissolve:"Disolver",Fade:"Fundido",Wipe:"Barrido","Wipe Across":"Barrido horizontal","Wipe Down":"Barrido vertical","Wipe From Center":"Barrido desde el centro","Cube Across":"Cubo horizontal","Cube Down":"Cubo vertical","Page Flip":"Pasar página",Radial:"Radial",Swirl:"Espiral","To Do":"Tareas",Alarms:"Alarmas",Region:"Región",City:"Ciudad","Alarm Clock":"Despertador",Alarm:"Alarma",Sound:"Sonido","Change City":"Cambiar ciudad","Delete This Clock":"Eliminar este reloj","New Clock":"Nuevo reloj","Calendar unavailable":"Calendario no disponible","No events":"No hay eventos","No tasks":"No hay tareas","No due date":"Sin fecha límite","Loading events…":"Cargando eventos…",Done:"Hecho",Timer:"Temporizador",Start:"Iniciar",Pause:"Pausa",Resume:"Reanudar",Lap:"Vuelta",Clear:"Borrar","Delete Session":"Eliminar sesión",Total:"Total",Shortest:"Más corto",Longest:"Más largo",Average:"Promedio","English Songs":"Canciones en inglés","Chinese Songs":"Canciones en chino","Top Rated":"Mejor valoradas","Recently Played":"Reproducidas recientemente","Top 25 Most Played":"25 más reproducidas",Search:"Buscar","No results":"Sin resultados",Backspace:"Borrar","Video Settings":"Ajustes de vídeo","Music Quiz":"Concurso musical",Solitaire:"Solitario",Parachute:"Paracaídas",Brick:"Ladrillos",Slideshow:"Diapositivas","Set Combination":"Definir código","Remove Combination":"Eliminar código","Change Combination":"Cambiar código","Turn Screen Lock On":"Activar bloqueo de pantalla","Sleep Timer":"Temporizador de reposo",Minutes:"minutos","Stop and Save":"Detener y guardar","Retry Save":"Reintentar guardado","Saving…":"Guardando…","Waiting for microphone…":"Esperando al micrófono…",Delete:"Eliminar","On-The-Go":"Sobre la marcha","Save Playlist":"Guardar lista","Clear Playlist":"Vaciar lista","First Last":"Nombre Apellido","Last, First":"Apellido, Nombre","12-hour":"12 horas","24-hour":"24 horas","Alarm on":"Alarma activada",Acoustic:"Acústica","Bass Booster":"Realce de graves","Bass Reducer":"Reducción de graves",Classical:"Clásica",Dance:"Dance",Deep:"Profundo",Electronic:"Electrónica",Flat:"Plano","Hip Hop":"Hip-hop",Jazz:"Jazz",Latin:"Latina",Loudness:"Sonoridad",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Altavoces pequeños","Spoken Word":"Voz hablada","Treble Booster":"Realce de agudos","Treble Reducer":"Reducción de agudos","Vocal Booster":"Realce vocal",Widescreen:"Pantalla panorámica","Voice Memos":"Notas de voz","Delete?":"¿Eliminar?","New Playlist":"Nueva lista",Africa:"África",Americas:"América",Asia:"Asia",Europe:"Europa",Pacific:"Pacífico",Chicago:"Chicago","New York":"Nueva York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghái",Kolkata:"Calcuta",Berlin:"Berlín",London:"Londres",Paris:"París",Auckland:"Auckland","2 Minutes":"2 minutos","5 Minutes":"5 minutos","10 Minutes":"10 minutos","15 Minutes":"15 minutos","20 Minutes":"20 minutos","30 Minutes":"30 minutos","45 Minutes":"45 minutos","60 Minutes":"60 minutos","90 Minutes":"90 minutos","120 Minutes":"120 minutos",Lock:"Bloquear","Incorrect combination":"Código incorrecto",Digit:"dígito","of 4":"de 4","Enter New Code":"Introduce el código nuevo","Enter Old Code":"Introduce el código anterior","Enter Code":"Introduce el código",Due:"Vence",Completed:"Completado",Sun:"Dom",Mon:"Lun",Tue:"Mar",Wed:"Mié",Thu:"Jue",Fri:"Vie",Sat:"Sáb",Movies:"Películas","Music Videos":"Vídeos musicales","TV Shows":"Programas de TV","Video Podcasts":"Videopodcasts","Record Now":"Grabar ahora",Quality:"Calidad",High:"Alta",Low:"Baja",Mono:"Mono",Stereo:"Estéreo",Play:"Reproducir","Local storage unavailable":"Almacenamiento local no disponible","Could not delete. Retry?":"No se pudo eliminar. ¿Reintentar?","Unable to play video":"No se puede reproducir el vídeo","Unable to load video":"No se puede cargar el vídeo",Replay:"Repetir",Paused:"En pausa",English:"Inglés",简体中文:"Chino simplificado",Japanese:"Japonés",French:"Francés",German:"Alemán",Spanish:"Español","Traditional Chinese":"Chino tradicional",Korean:"Coreano"},S3={简:"簡",体:"體",关:"關",设:"設",时:"時",间:"間",钟:"鐘",随:"隨",机:"機",声:"聲",点:"點",击:"擊",复:"複",选:"選",项:"項",单:"單",乐:"樂",艺:"藝",书:"書",页:"頁",转:"轉",换:"換",层:"層",动:"動",静:"靜",竖:"豎",场:"場",无:"無",为:"為",来:"來",连:"連",应:"應",后:"後",发:"發",录:"錄",线:"線",统:"統",组:"組",级:"級",头:"頭",条:"條",画:"畫",还:"還",原:"原",这:"這",个:"個",们:"們",里:"裡",与:"與",话:"話",语:"語",读:"讀",写:"寫",盘:"盤",视:"視",频:"頻",闭:"閉",开:"開",远:"遠",数:"數",据:"據",过:"過",滤:"濾",删:"刪",除:"除",确:"確",认:"認",误:"誤",终:"終",结:"結",续:"續",继:"繼",进:"進",习:"習",题:"題",现:"現",览:"覽",馆:"館",让:"讓",界:"界",变:"變",齐:"齊",国:"國",区:"區",东:"東",亚:"亞",洲:"洲",纽:"紐",约:"約",伦:"倫",敦:"敦",略:"略",化:"化",释:"釋",键:"鍵"},M3={Videos:"影片",Extras:"其他",Settings:"設定","Now Playing":"正在播放",About:"關於","Main Menu":"主選單",Shuffle:"隨機播放",Repeat:"重複播放","Volume Limit":"音量限制","Backlight Timer":"背光計時器",Audiobooks:"有聲書","Sound Check":"音量平衡",Clicker:"點按音","Date & Time":"日期與時間",Contacts:"通訊錄",Legal:"法律資訊","Reset All Settings":"重置所有設定",Off:"關",On:"開",One:"單曲","Always On":"永遠開啟",Slower:"較慢",Faster:"較快","Reset Main Menu":"重置主選單",Calendar:"行事曆",Calendars:"行事曆",Notes:"備忘錄",Stopwatch:"秒錶","Screen Lock":"螢幕鎖定",Artists:"演出者",Playlists:"播放清單",Genres:"類型",Composers:"作曲者","Time in Title":"標題顯示時間","Set Time Zone":"設定時區","Set Date & Time":"設定日期與時間",Compilations:"合輯","Photo Library":"照片資料庫","Slideshow Settings":"幻燈片設定","Time Per Slide":"每張幻燈片時間","Shuffle Photos":"隨機播放照片",Transitions:"轉場效果","Push Across":"向左推入","Push Down":"向下推入",Dissolve:"溶解",Fade:"淡化","Wipe Across":"橫向擦除","Wipe Down":"縱向擦除","Wipe From Center":"由中心擦除","Cube Across":"橫向立方體","Cube Down":"縱向立方體","Page Flip":"翻頁","To Do":"待辦事項",Alarms:"鬧鐘",Region:"區域",City:"城市","Alarm Clock":"鬧鐘",Alarm:"鬧鐘",Sound:"聲音","Change City":"更改城市","Delete This Clock":"刪除此時鐘","New Clock":"新增時鐘","Calendar unavailable":"無法使用行事曆","No events":"沒有行程","No tasks":"沒有待辦事項","No due date":"沒有截止日期","Loading events…":"正在載入行程…",Done:"完成",Timer:"計時器",Pause:"暫停",Resume:"繼續",Lap:"計圈",Clear:"清除","Delete Session":"刪除紀錄","English Songs":"英文歌曲","Chinese Songs":"中文歌曲","Top Rated":"最高評分","Recently Played":"最近播放",Search:"搜尋","No results":"沒有結果","Video Settings":"影片設定","Music Quiz":"音樂問答",Solitaire:"接龍",Parachute:"降落傘",Slideshow:"幻燈片","Set Combination":"設定密碼","Remove Combination":"移除密碼","Change Combination":"更改密碼","Turn Screen Lock On":"啟用螢幕鎖定","Sleep Timer":"睡眠計時器",Minutes:"分鐘","Stop and Save":"停止並儲存","Retry Save":"重試儲存","Saving…":"正在儲存…","Waiting for microphone…":"正在等待麥克風…",Delete:"刪除","Save Playlist":"儲存播放清單","Clear Playlist":"清除播放清單","Alarm on":"鬧鐘已開啟",Widescreen:"寬螢幕","Voice Memos":"語音備忘錄","New Playlist":"新增播放清單",Americas:"美洲",Asia:"亞洲",Europe:"歐洲",Pacific:"太平洋地區","New York":"紐約","Hong Kong":"香港",Shanghai:"上海",Kolkata:"加爾各答",London:"倫敦",Paris:"巴黎",Lock:"鎖定","Incorrect combination":"密碼錯誤","Enter New Code":"輸入新密碼","Enter Old Code":"輸入舊密碼","Enter Code":"輸入密碼",Due:"截止",Completed:"已完成",Movies:"電影","Music Videos":"音樂影片","TV Shows":"電視節目","Video Podcasts":"影片 Podcast","Record Now":"開始錄音",Quality:"音質","Local storage unavailable":"無法使用本機儲存空間","Could not delete. Retry?":"無法刪除。要重試嗎？","Unable to play video":"無法播放影片","Unable to load video":"無法載入影片",Replay:"重新播放",Paused:"已暫停",English:"英文",简体中文:"簡體中文",Japanese:"日文",French:"法文",German:"德文",Spanish:"西班牙文","Traditional Chinese":"繁體中文",Korean:"韓文"},y3=Object.fromEntries(Object.entries(ih).map(([i,e])=>[i,M3[i]??[...e].map(t=>S3[t]??t).join("")])),A3={iPod:"iPod","1A2B":"1A2B","San Jose":"산호세",Sydney:"시드니",Tokyo:"도쿄",Music:"음악",Photos:"사진",Videos:"비디오",Extras:"기타",Settings:"설정","Shuffle Songs":"곡 셔플","Now Playing":"재생 중",About:"정보","Main Menu":"메인 메뉴",Shuffle:"셔플",Repeat:"반복","Volume Limit":"음량 제한","Backlight Timer":"백라이트 타이머",Brightness:"밝기",Audiobooks:"오디오북",EQ:"이퀄라이저","Sound Check":"사운드 확인",Clicker:"클릭음","Date & Time":"날짜 및 시간",Contacts:"연락처",Language:"언어",Legal:"법률 정보","Reset All Settings":"모든 설정 재설정",Off:"끔",On:"켬",Songs:"곡",Albums:"앨범",One:"한 곡",All:"전체","Always On":"항상 켬",Slower:"느리게",Normal:"보통",Faster:"빠르게",Cancel:"취소",Reset:"재설정","Reset Main Menu":"메인 메뉴 재설정",Clock:"시계",Games:"게임",Calendar:"캘린더",Calendars:"캘린더",Notes:"메모",Stopwatch:"스톱워치","Screen Lock":"화면 잠금",Artists:"아티스트",Playlists:"플레이리스트",Genres:"장르",Composers:"작곡가",Sort:"정렬",Display:"표시",Time:"시간","Time in Title":"제목에 시간 표시","Set Time Zone":"시간대 설정","Set Date & Time":"날짜 및 시간 설정",Year:"년",Month:"월",Day:"일",Hour:"시",Minute:"분",Compilations:"컴필레이션","Photo Library":"사진 보관함","Slideshow Settings":"슬라이드쇼 설정","Time Per Slide":"슬라이드 시간","Shuffle Photos":"사진 셔플",Transitions:"전환 효과",Manual:"수동","2 Seconds":"2초","3 Seconds":"3초","5 Seconds":"5초","10 Seconds":"10초","15 Seconds":"15초","20 Seconds":"20초","Push Across":"가로 밀기","Push Down":"아래로 밀기",Dissolve:"디졸브",Fade:"페이드",Wipe:"와이프","Wipe Across":"가로 와이프","Wipe Down":"세로 와이프","Wipe From Center":"중앙에서 와이프","Cube Across":"가로 큐브","Cube Down":"세로 큐브","Page Flip":"페이지 넘기기",Radial:"방사형",Swirl:"소용돌이","To Do":"할 일",Alarms:"알람",Region:"지역",City:"도시","Alarm Clock":"알람 시계",Alarm:"알람",Sound:"소리","Change City":"도시 변경","Delete This Clock":"이 시계 삭제","New Clock":"새 시계","Calendar unavailable":"캘린더를 사용할 수 없음","No events":"일정 없음","No tasks":"할 일 없음","No due date":"기한 없음","Loading events…":"일정을 불러오는 중…",Done:"완료",Timer:"타이머",Start:"시작",Pause:"일시 정지",Resume:"계속",Lap:"랩",Clear:"지우기","Delete Session":"세션 삭제",Total:"합계",Shortest:"최단",Longest:"최장",Average:"평균","English Songs":"영어 노래","Chinese Songs":"중국어 노래","Top Rated":"최고 평점","Recently Played":"최근 재생","Top 25 Most Played":"많이 재생한 곡 25개",Search:"검색","No results":"결과 없음",Backspace:"지우기","Video Settings":"비디오 설정","Music Quiz":"뮤직 퀴즈",Solitaire:"솔리테어",Parachute:"낙하산",Brick:"벽돌깨기",Slideshow:"슬라이드쇼","Set Combination":"암호 설정","Remove Combination":"암호 제거","Change Combination":"암호 변경","Turn Screen Lock On":"화면 잠금 켜기","Sleep Timer":"취침 타이머",Minutes:"분","Stop and Save":"중지 및 저장","Retry Save":"저장 다시 시도","Saving…":"저장 중…","Waiting for microphone…":"마이크 대기 중…",Delete:"삭제","On-The-Go":"즉석 재생목록","Save Playlist":"플레이리스트 저장","Clear Playlist":"플레이리스트 비우기","First Last":"이름 성","Last, First":"성, 이름","12-hour":"12시간제","24-hour":"24시간제","Alarm on":"알람 켜짐",Acoustic:"어쿠스틱","Bass Booster":"저음 강화","Bass Reducer":"저음 감소",Classical:"클래식",Dance:"댄스",Deep:"딥",Electronic:"전자음악",Flat:"플랫","Hip Hop":"힙합",Jazz:"재즈",Latin:"라틴",Loudness:"라우드니스",Lounge:"라운지",Piano:"피아노",Pop:"팝","R&B":"R&B",Rock:"록","Small Speakers":"소형 스피커","Spoken Word":"음성","Treble Booster":"고음 강화","Treble Reducer":"고음 감소","Vocal Booster":"보컬 강화",Widescreen:"와이드스크린","Voice Memos":"음성 메모","Delete?":"삭제할까요?","New Playlist":"새 플레이리스트",Africa:"아프리카",Americas:"아메리카",Asia:"아시아",Europe:"유럽",Pacific:"태평양",Chicago:"시카고","New York":"뉴욕",Toronto:"토론토","Hong Kong":"홍콩",Shanghai:"상하이",Kolkata:"콜카타",Berlin:"베를린",London:"런던",Paris:"파리",Auckland:"오클랜드","2 Minutes":"2분","5 Minutes":"5분","10 Minutes":"10분","15 Minutes":"15분","20 Minutes":"20분","30 Minutes":"30분","45 Minutes":"45분","60 Minutes":"60분","90 Minutes":"90분","120 Minutes":"120분",Lock:"잠금","Incorrect combination":"암호가 올바르지 않음",Digit:"번째 숫자","of 4":"/ 4","Enter New Code":"새 암호 입력","Enter Old Code":"기존 암호 입력","Enter Code":"암호 입력",Due:"기한",Completed:"완료",Sun:"일",Mon:"월",Tue:"화",Wed:"수",Thu:"목",Fri:"금",Sat:"토",Movies:"영화","Music Videos":"뮤직 비디오","TV Shows":"TV 프로그램","Video Podcasts":"비디오 팟캐스트","Record Now":"지금 녹음",Quality:"품질",High:"높음",Low:"낮음",Mono:"모노",Stereo:"스테레오",Play:"재생","Local storage unavailable":"로컬 저장소를 사용할 수 없음","Could not delete. Retry?":"삭제할 수 없습니다. 다시 시도할까요?","Unable to play video":"비디오를 재생할 수 없음","Unable to load video":"비디오를 불러올 수 없음",Replay:"다시 재생",Paused:"일시 정지됨",English:"영어",简体中文:"중국어(간체)",Japanese:"일본어",French:"프랑스어",German:"독일어",Spanish:"스페인어","Traditional Chinese":"중국어(번체)",Korean:"한국어"},$l={en:vi,"zh-CN":ih,ja:{...vi,...g3},fr:{...vi,..._3},de:{...vi,...v3},es:{...vi,...x3},"zh-TW":{...vi,...y3},ko:{...vi,...A3}};function b3(i,e){const t=e.match(/^New Playlist (\d+)$/);return t?`${$l[i]["New Playlist"]} ${t[1]}`:$l[i][e]??e}const Ho={English:"en",简体中文:"zh-CN",Japanese:"ja",French:"fr",German:"de",Spanish:"es","Traditional Chinese":"zh-TW",Korean:"ko"},Vo={Off:[0,0,0],Acoustic:[3,1,2],"Bass Booster":[5,0,0],"Bass Reducer":[-5,0,0],Classical:[2,-1,2],Dance:[4,1,3],Deep:[4,-1,-2],Electronic:[3,-2,3],Flat:[0,0,0],"Hip Hop":[4,0,1],Jazz:[2,1,2],Latin:[2,0,3],Loudness:[4,0,4],Lounge:[1,2,0],Piano:[0,2,2],Pop:[-1,3,1],"R&B":[3,2,0],Rock:[3,-1,3],"Small Speakers":[2,2,-1],"Spoken Word":[-3,4,-2],"Treble Booster":[0,0,5],"Treble Reducer":[0,0,-5],"Vocal Booster":[-1,4,1]};function w3(i,e,t){const n="settings.v1";let s={};try{const M=JSON.parse(Jt(n)??"{}");M&&typeof M=="object"&&!Array.isArray(M)&&(s=M)}catch{}function r(){Vt(n,JSON.stringify(s))}function o(M,R,P=R[0]){const I=()=>R.includes(s[M])?s[M]:P,D=N=>{s[M]=N,r()};return{get:I,set:D,cycle:()=>D(R[(R.indexOf(I())+1)%R.length])}}function a(M,R=["Off","On"],P=R[0],I=M){const D=o(I,R,P);return{name:M,value:D.get,action(){return D.cycle(),"stay"}}}function c(M,R,P=R[0],I="back"){const D=o(M,R,P);return{name:M,initialIndex:()=>R.indexOf(D.get()),children:R.map(N=>({name:N,value:()=>D.get()===N?"✓":"",action(){return D.set(N),I}}))}}const l=i.children.slice(),u=[...l,...l.filter(M=>["Music","Extras"].includes(M.name)).flatMap(M=>M.children??[])],h=u.filter(M=>M!==e).map(M=>a(M.name,["Off","On"],l.includes(M)?"On":"Off","menu."+M.name));function d(){i.children=u.filter(M=>M===e||(s["menu."+M.name]??(l.includes(M)?"On":"Off"))==="On")}for(const M of h){const R=M.action;M.action=()=>(R(),d(),"stay")}const f={name:"Main Menu",children:[...h,{name:"Reset Main Menu",action(){for(const M of Object.keys(s))M.startsWith("menu.")&&delete s[M];return d(),r(),"back"}}]};function g(M,R){return{name:M,children:[],level:()=>Math.max(0,Math.min(100,Number(s[M]??R)||0)),adjust(P){s[M]=String(Math.max(0,Math.min(100,this.level()+P*5))),r()}}}const v=g("Brightness",75),m=g("Volume Limit",100),p={name:"Set Combination",children:[]},y={name:"Volume Limit",children:[p,{name:"Done",action:()=>"back"}],prepare(){const M=[p];s.volumeCode&&M.push({name:"Remove Combination",action(){return delete s.volumeCode,r(),"back"}}),this.children=[...M,{name:"Done",action:()=>"back"}]}},x=Intl.DateTimeFormat().resolvedOptions().timeZone,_=[...new Set([x,"UTC","America/Los_Angeles","America/Chicago","America/New_York","Europe/London","Europe/Paris","Asia/Shanghai","Asia/Tokyo","Australia/Sydney"])],A=()=>_.includes(s["Set Time Zone"])?s["Set Time Zone"]:x,b=()=>Number(s.clockOffset)||0,T=()=>new Date(Date.now()+b()),E=m3(T,A,M=>{s.clockOffset=String(b()+M),r()}),w={name:"Reset All Settings",initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:"Reset",action(){return s=s.volumeCode?{volumeCode:s.volumeCode,"Volume Limit":String(m.level())}:{},d(),r(),"back"}}]};return e.children=[t,f,a("Shuffle",["Off","Songs","Albums"]),a("Repeat",["Off","One","All"]),m,c("Backlight Timer",["Off","2 Seconds","5 Seconds","10 Seconds","15 Seconds","20 Seconds","Always On"],"Always On"),v,c("Audiobooks",["Slower","Normal","Faster"],"Normal"),c("EQ",Object.keys(Vo),"Off","stay"),a("Compilations"),a("Sound Check"),a("Clicker",["Off","On"],"On"),{name:"Date & Time",children:[c("Set Time Zone",_,x),E,a("Time",["12-hour","24-hour"]),a("Time in Title")]},{name:"Contacts",children:[a("Sort",["First Last","Last, First"]),a("Display",["First Last","Last, First"])]},c("Language",Object.keys(Ho)),{name:"Legal",notice:"iPod is a trademark of Apple Inc. This independent recreation is built with Three.js, licensed under the MIT License."},w],d(),{volume:m,calendarAlarm:a("Alarms",["Beep","Silent","Off"],"Beep","calendarAlarm"),widescreen:a("Widescreen",["Off","On"],"On"),get playbackVolume(){const M=Number(s.playbackVolume??.5);return Math.min(m.level()/100,Math.max(0,Number.isFinite(M)?M:.5))},adjustPlaybackVolume(M){const R=Math.max(0,Math.min(m.level()/100,this.playbackVolume+M/20));return s.playbackVolume=String(R),r(),R},volumeOptions:y,setVolumeCode:p,get volumeCode(){return s.volumeCode??""},saveVolumeCode(M){s.volumeCode=M,r()},get contactsSortLastFirst(){return s.Sort==="Last, First"},get contactsDisplayLastFirst(){return s.Display==="Last, First"},get compilations(){return s.Compilations==="On"},get shuffle(){return s.Shuffle??"Off"},get repeat(){return s.Repeat??"Off"},get volumeLimit(){return m.level()/100},get brightness(){return v.level()/100},get light(){return s["Backlight Timer"]??"Always On"},get clicker(){return s.Clicker!=="Off"},get eq(){return Vo[s.EQ]??Vo.Off},get soundCheck(){return s["Sound Check"]==="On"},get audiobookRate(){return s.Audiobooks==="Faster"?1.25:s.Audiobooks==="Slower"?.75:1},get titleClock(){return s["Time in Title"]==="On"},get hour24(){return s.Time==="24-hour"},get zone(){return A()},now:T,get locale(){return Ho[s.Language]??"en"},label:M=>b3(Ho[s.Language]??"en",M)}}const T3={title:"Alice's Adventures in Wonderland",artist:"Lewis Carroll",album:"Read by Kara Shallenberg",kind:"audiobook",track:1,file:"audiobooks/alice/alice.m4a",cover:"audiobooks/alice/cover.jpg",chapters:[{title:"Down the Rabbit-Hole",start:0},{title:"The Pool of Tears",start:796.009},{title:"A Caucus-Race and a Long Tale",start:1571.014},{title:"The Rabbit Sends in a Little Bill",start:2204.004},{title:"Advice from a Caterpillar",start:3140.01},{title:"Pig and Pepper",start:3971.018},{title:"A Mad Tea-Party",start:4958.021},{title:"The Queen's Croquet-Ground",start:5853.005},{title:"The Mock Turtle's Story",start:6770.009},{title:"The Lobster Quadrille",start:7681.005},{title:"Who Stole the Tarts?",start:8511.022},{title:"Alice's Evidence",start:9244.019}]};function E3(i){if(!i||typeof i!="object")return!1;const e=i;return["title","artist","album","file","cover"].every(t=>typeof e[t]=="string"&&e[t]!=="")&&typeof e.track=="number"&&Number.isInteger(e.track)&&e.track>0&&(e.chapters===void 0||Array.isArray(e.chapters)&&e.chapters.every((t,n,s)=>t&&typeof t.title=="string"&&Number.isFinite(t.start)&&(n===0?t.start===0:t.start>s[n-1].start)))}async function C3(){try{const i=await fetch("/ipod/music/library.json",{headers:{Accept:"application/json"}});if(i.status===404||i.headers.get("content-type")?.includes("text/html"))return[];if(!i.ok)throw new Error(`HTTP ${i.status}`);const e=await i.json();if(!Array.isArray(e)||!e.every(E3))throw new Error("Expected an array of song records");return e}catch(i){return console.warn("Unable to load music/library.json",i),[]}}const R3="/ipod/assets/jeantimex-avatar-CbcZb2X2.png";function bs(i){return Array.from(new Set(i.map(e=>e.album)),e=>({name:e,songs:i.filter(t=>t.album===e).sort((t,n)=>t.track-n.track)}))}function Cr(i,e,t){const n=new Map;for(const s of i){const r=s[e],o=typeof r=="string"&&r.trim()||(e==="genre"?"Unknown Genre":e==="composer"?"Unknown Composer":"Unknown Artist");n.has(o)||n.set(o,[]),n.get(o).push(s)}return[...n].sort(([s],[r])=>s.localeCompare(r)).map(([s,r])=>({name:s,children:t(r)}))}function P3(i,e,t,n,s,r,o,a){let c=oe=>oe,l=()=>"en";const u=gg(),h=c3(oe=>c(oe)),d={name:"Artists",children:[]},f={name:"Albums",children:[]},g={name:"Songs",songs:[]},v={name:"Genres",children:[]},m={name:"Composers",children:[]},p={name:"Top Rated",songs:[],prepare(){const oe=g.songs.map(se=>({song:se,rating:$u(se)}));this.songs=oe.filter(({rating:se})=>se>=4).sort((se,Se)=>Se.rating-se.rating).map(({song:se})=>se)}},y=pg(oe=>{R.push(oe),Y.push(oe.name),a(R.map(se=>se.name))}),x=y.menu,_={name:"English Songs",songs:[]},A={name:"Audiobooks",children:[]},b={name:"Compilations",children:[]},T={name:"Chinese Songs",songs:[]},E=fg(),w={name:"Recently Played",songs:[]},M={name:"Top 25 Most Played",songs:[]},R=[_,T,x,p,w,M,...y.savedMenus];function P(){const{recent:oe,most:se}=E.playlists(g.songs);w.songs=oe,M.songs=se}const I={name:"Music",children:[{name:"Playlists",children:R},d,f,g,v,m,A,h.menu]};function D(oe,se){Vt(oe,JSON.stringify(se.songs.map(Se=>Se.file)))}function N(){p.prepare(),D("playlist.topRated",p)}const F={name:"Shuffle Songs"},H={name:"Now Playing"},X={name:"About"},Y=["Beep",...R.map(oe=>oe.name)],{clock:G,checkAlarms:B}=l3(Y,()=>k.hour24,o,r),z=h3(()=>l(),oe=>c(oe)),ne=f3(oe=>c(oe),()=>l()),ge={name:"Settings"},q={name:"iPod",children:[I,t,n,{name:"Extras",children:[G,{name:"Games",children:e},u.menu,z.menu,{name:"Notes",children:[{name:"A Letter to Steve",pages:$2}]},ne.menu,i,s]},ge,F,H]},k=w3(q,ge,X);c=k.label,l=()=>k.locale,n.children.push({name:"Video Settings",children:[k.widescreen]}),Object.assign(z.alarms,k.calendarAlarm);const j=I.children;function ae(){u.update(k.contactsSortLastFirst,k.contactsDisplayLastFirst),I.children=k.compilations?[...j,b]:j}return ae(),{search:h,settings:k,contacts:u,applyMenuSettings:ae,rootMenu:q,nowPlaying:H,about:X,clock:G,checkAlarms:B,playlists:R,calendar:z,stopwatch:ne,shuffleSongs:F,songMenu:g,onTheGo:x,persistOnTheGo:y.persist,topRated:p,updateTopRated:N,onSongFinished(oe){E.finish(oe),P()},setLibrary(oe){A.children=oe.filter(Se=>Se.kind==="audiobook").map(Se=>({name:Se.title,book:Se,children:Se.chapters?.length?[{name:"Resume",book:Se},...Se.chapters.map((Ve,ke)=>({name:`${ke+1}. ${Ve.title}`,book:Se,chapterStart:Ve.start}))]:void 0}));const se=oe.filter(Se=>Se.kind!=="audiobook");y.restore(oe),b.children=bs(se.filter(Se=>Se.compilation)),g.songs=se,P(),N(),_.songs=se.filter(Se=>Se.language==="en"),T.songs=se.filter(Se=>Se.language==="zh"),D("playlist.english",_),D("playlist.chinese",T),f.children=bs(se),d.children=Cr(se,"artist",bs),v.children=Cr(se,"genre",Se=>Cr(Se,"artist",bs)),m.children=Cr(se,"composer",bs),h.setLibrary(se,d.children,f.children)}}}function D3(i,e,t,n,s,r){const o=document.createElement("div");o.className="ipod-lcd";const a=document.createElement("header"),c=document.createElement("span"),l=document.createElement("i"),u=document.createElement("span");u.className="lcd-play-state",u.setAttribute("aria-hidden","true");const h=document.createElement("span");h.className="lcd-sleep-indicator",a.append(u,h,c,l);const d=document.createElement("ul");d.className="lcd-menu-list";const f=document.createElement("div");f.className="lcd-menu-body";const g=document.createElement("div");g.className="lcd-scroll-track",g.setAttribute("aria-hidden","true");const v=document.createElement("div");g.append(v),f.append(d,g),o.append(a,f);const m=ig(o,s),p=new Ai({color:329224,emissive:16777215,emissiveMap:m.texture,toneMapped:!1,ior:n.ior,roughness:.12,clearcoat:n.clearcoat,clearcoatRoughness:n.clearcoatRoughness});i(new rt(new on(5.04,3.78),p),0,e,t);let y,x;function _(){y&&(clearTimeout(x),p.emissiveMap=m.texture,y.dispose(),y=void 0,ze(),s())}function A(){M||(y=jr(320,240,Q=>{Q.fillStyle="#050505",Q.fillRect(0,0,320,240),Q.translate(160-12*2.8,120-11.4*2.8),Q.scale(2.8,2.8);const Ae=Q.createLinearGradient(0,0,0,23);Ae.addColorStop(0,"#eee"),Ae.addColorStop(1,"#aaa"),Q.fillStyle=Ae,Q.fill(pc)}),p.emissiveMap=y,fe.textContent="Starting iPod",s(),x=window.setTimeout(_,1200))}let b=Q=>Q;const T=vg(s,Q=>b(Q)),E=e3(()=>m.requestPaint(),()=>ze(),Q=>{p.emissiveMap=Q??m.texture,s()},()=>{O().menu===E.slideshow&&(S.pop(),ze("back"))},Q=>{const Ae=ke.find(Fe=>Fe.name===Q);if(Ae?.prepare?.(),Ae?.songs?.length)return ce.start(Ae.songs,0,!1);ce.active&&!ce.paused&&ce.toggle()});function w(Q){E.start(Q),S.push({menu:E.slideshow,index:0,first:0}),_e(),ze("forward")}let M=!1,R=Q=>Q;const P=j2(W,()=>ze(),Q=>R(Q));let I=Q=>Q;const D=p3(()=>ze(),Q=>I(Q)),N={name:"Music Quiz",children:[]},F={name:"Solitaire",children:[]},H={name:"Parachute",children:[]},X={name:"1A2B",children:[]},Y={name:"Brick",children:[]},G=Q2(document.querySelector("#music-spectrum"),r),B=t3(()=>ze(),G),z=J2(()=>ze(),()=>{ce.active&&!ce.paused&&ce.toggle()},(Q,Ae)=>{if(O().menu!==Q&&O().menu!==Ae)return;const Fe=S.findIndex(Le=>Le.menu===z.menu);Fe>=0&&S.splice(Fe+1),ze("back")});let ne=!1;const{search:ge,settings:q,contacts:k,applyMenuSettings:j,rootMenu:ae,nowPlaying:oe,about:se,clock:Se,checkAlarms:Ve,playlists:ke,calendar:re,stopwatch:le,shuffleSongs:ue,songMenu:Me,setLibrary:U,onSongFinished:Be,updateTopRated:ye,onTheGo:Ge,persistOnTheGo:xe,topRated:L}=P3(D.menu,[Y,N,H,F,X],E.menu,T.menu,z.menu,P.menu,()=>ci(!0),E.setMusicChoices);I=q.label,b=q.label,R=q.label,E.setMusicChoices(ke.map(Q=>Q.name));const S=[{menu:ae,index:0,first:0}],O=()=>S[S.length-1];function J(Q){_e(),ce.start([Q.book],0,!1,Q.chapterStart),$(oe),ze("forward")}const ie=new WeakMap;function $(Q){if(!Q.initialIndex&&(Q.children||Q.songs)){const Fe=ie.get(Q);if(Fe){S.push(Fe);return}}const Ae={menu:Q,index:Q.initialIndex?.()??0,first:0};!Q.initialIndex&&(Q.children||Q.songs)&&ie.set(Q,Ae),S.push(Ae)}let Re;const fe=document.createElement("span");fe.className="lcd-announcement",fe.setAttribute("role","status"),document.body.append(fe);const ce=dg(()=>ze(),G,q,ye,Be),He=new Map,me=()=>ce.active&&!ce.paused,we=new Map([[X,()=>Y2(s)],[F,()=>r3(s)],[Y,()=>{const Q=a3(s,me);return{...Q,move:Ae=>Q.move(Ae*74),pause:Q.press,hint:"Turn the wheel to move the paddle."}}],[H,()=>({...o3(s,me),hint:"Turn the wheel to aim. Press Center to start or fire."})]]),Ie=()=>D.active?void 0:He.get(O().menu),_e=()=>{q.clicker&&og()};let Te;const $e=K2(i,e,t,s);function W(){M||(_(),M=!0,P.cancel(),clearTimeout(Te),clearTimeout(Gt),clearTimeout(ct),clearInterval(Ze),Ze=void 0,ce.active&&!ce.paused&&ce.toggle(),O().menu.video&&T.close(),Ie()?.close(),O().menu===N&&B.close(),ne=!1,S.some(Q=>Q.menu===z.menu)&&z.close(),E.stop(),$e.hide(),D.back(),S.splice(1),O().index=O().first=0,p.emissiveMap=m.texture,p.emissiveIntensity=0,fe.textContent="iPod asleep",s())}function Pe(){return M?(M=!1,be(),ze(),!0):!1}function ve(Q){p.emissiveIntensity=(.25+q.brightness)*(Q?1:.35),Js&&s()}function be(){_(),clearTimeout(Te),ve(q.light!=="Off");const Q=parseInt(q.light);Number.isFinite(Q)&&(Te=window.setTimeout(()=>ve(!1),Q*1e3))}const pe=document.createElement("section");pe.className="lcd-about",pe.innerHTML=`
    <div class="lcd-about-author">
      <img alt="jeantimex’s GitHub avatar" width="104" height="104">
      <div><h2>iPod 3D</h2><p>By jeantimex</p></div>
    </div>
    <p>A tribute to the 2005 iPod, modeled in code with Three.js. Spin the click wheel to browse your music and play a song.</p>
    <p class="lcd-about-release">Released <time datetime="2026-12-06">December 6, 2026</time><br>
      Built <time datetime="2026-12-11T04:29:18.527Z"></time></p>
  `;const de=pe.querySelector(".lcd-about-release time:last-child");de.textContent=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit",timeZoneName:"short"}).format(new Date(de.dateTime));const Ee=pe.querySelector("img");Ee.onload=()=>{O().menu===se&&m.requestPaint()},Ee.src=R3,o.append(ce.panel,E.panel,pe,re.panel,le.panel,D.panel,ge.panel,B.panel);let Ze;function mt(){document.hidden||m.paintingSnapshot||(le.render(),m.requestPaint())}let ct,Gt;function ze(Q,Ae=!1){if(M||y)return;const Fe=O();Fe.menu===L&&(Q==="back"&&L.prepare(),Fe.index=Math.min(Fe.index,Math.max(0,L.songs.length-1))),Fe.menu.children&&(Fe.index=Math.min(Fe.index,Math.max(0,Fe.menu.children.length-1)));const{menu:Le,index:ot}=Fe,{name:dt}=Le,Bt=P.remaining();if(h.hidden=D.active||!Bt||Le!==Se&&Le!==oe,h.hidden||(h.textContent=String(Bt),h.setAttribute("aria-label","Sleep timer: "+Bt+" minutes remaining")),clearTimeout(Gt),Le.video&&!D.active){fe.textContent=Le.name;return}const $t=Ie();if($t){fe.textContent=Le.name+". "+$t.hint;return}const vt=D.active?"":E.render(Le,ot);if(D.active&&(E.panel.hidden=!0),D.panel.hidden=!D.active,B.panel.hidden=D.active||Le!==N,ge.panel.hidden=D.active||Le!==ge.menu,o.classList.toggle("lock-open",D.active),D.active){f.hidden=ce.panel.hidden=pe.hidden=re.panel.hidden=le.panel.hidden=!0,c.textContent=D.render(),fe.textContent=D.announcement,m.requestPaint(Q);return}if(c.textContent=q.label(Le.heading??dt),q.titleClock&&Le.children?.length){let Je=function(){c.textContent=q.now().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!q.hour24,timeZone:q.zone}),m.requestPaint(),Gt=window.setTimeout(Je,6e4-q.now().getTime()%6e4)};Gt=window.setTimeout(Je,1800)}const an=Le===Se;d.classList.toggle("lcd-clocks",an);const jn=an?4:9;window.clearTimeout(ct);const $s=q.now();if(an&&(ct=window.setTimeout(ze,6e4-$s.getTime()%6e4)),u.dataset.state=ce.active?ce.paused?"paused":"playing":"idle",ce.panel.hidden=!(Le===oe&&ce.active),pe.hidden=Le!==se,re.panel.hidden=Le!==re.month,le.panel.hidden=Le!==le.timer,f.hidden=!E.panel.hidden||!pe.hidden||!ce.panel.hidden||!re.panel.hidden||!le.panel.hidden||!ge.panel.hidden||!B.panel.hidden,(le.panel.hidden||!le.running)&&(window.clearInterval(Ze),Ze=void 0),!le.panel.hidden){fe.textContent=le.render(),le.running&&Ze===void 0&&(Ze=window.setInterval(mt,66)),m.requestPaint(Q);return}if(vt){fe.textContent=vt,m.requestPaint(Q);return}if(!B.panel.hidden){fe.textContent=B.render(),m.requestPaint(Q);return}if(!ge.panel.hidden){fe.textContent=ge.render(),m.requestPaint(Q);return}if(!re.panel.hidden){c.textContent=re.render(),fe.textContent=re.dateLabel,m.requestPaint(Q);return}if(f.hidden){ce.panel.hidden||ce.render(),fe.textContent=(pe.hidden?ce.panel:pe).textContent,m.requestPaint(Q);return}if(d.replaceChildren(),Le.contact){const Je=Le.contact.fields;g.hidden=Je.length<=Ps,g.hidden||(v.style.height=100*Ps/Je.length+"%",v.style.top=100*ot/Je.length+"%"),_g(d,Le.contact,ot),fe.textContent=[Le.name,...Je.slice(ot,ot+Ps).map(_n=>_n.label+" "+_n.value)].join(", "),m.requestPaint(Q);return}if(Le.pages){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-letter",Je.textContent=Le.pages[ot];const _n=document.createElement("li");_n.className="lcd-letter-page",_n.textContent=ot+1+" / "+Le.pages.length,d.append(Je,_n),fe.textContent=Je.textContent+" "+_n.textContent,m.requestPaint(Q);return}if(Le.notice){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-legal",Je.textContent=q.label(Le.notice),d.append(Je),fe.textContent=q.label(Le.notice),m.requestPaint(Q);return}if(Le.level){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-setting-meter",Je.innerHTML='<div class="lcd-level"><div></div></div>',Je.querySelector(".lcd-level > div").style.width=Le.level()+"%",d.append(Je),fe.textContent=Le.name+" "+Le.level()+"%",m.requestPaint(Q);return}const gn=Le.children?.map(Je=>Je.name)??Le.songs?.map(Je=>Je.title)??[];Fe.first=ut.clamp(Fe.first,Math.max(0,ot-jn+1),ot),g.hidden=gn.length<=jn,g.hidden||(v.style.height=`${jn/gn.length*100}%`,v.style.top=`${Fe.first/gn.length*100}%`);for(let Je=Fe.first;Je<Math.min(gn.length,Fe.first+jn);Je++){const _n=Le.songs?gn[Je]:q.label(gn[Je]),C=document.createElement("li");C.textContent=_n;const Z=Le.children?.[Je]?.value?.();if(Z){const ee=document.createElement("span");ee.className="lcd-setting-value",ee.textContent=q.label(Z),C.append(ee)}if(an&&u3(C,Le.children[Je],$s,q.hour24,q.label,q.locale),C.classList.toggle("selected",Je===ot&&!(Re?.menu===Le&&Re.index===Je)),Le.children?.[Je]===se||Le.children?.[Je].notice||Le.children?.[Je].pages||Le.children?.[Je].contact||Le.children?.[Je].children||Le.children?.[Je].songs){const ee=document.createElement("span");ee.className="lcd-menu-arrow",ee.setAttribute("aria-hidden","true"),C.append(ee),Z&&C.classList.add("lcd-value-with-arrow")}d.append(C)}if(!gn.length){const Je=document.createElement("li");Je.textContent=Le===L?"Rate songs 4 or 5 stars to add them.":dt==="Now Playing"||dt==="Shuffle Songs"?"No song selected":"No items",d.append(Je)}fe.textContent=[dt,gn[ot]].filter(Boolean).join(", "),Ae&&!an&&gn.length?m.paintSelection(d,g):m.requestPaint(Q)}let Js=!1;be(),Js=!0,P.update(),ze(),k.load().then(()=>{k.update(q.contactsSortLastFirst,q.contactsDisplayLastFirst),ze()}).catch(Q=>console.warn("Unable to load contacts",Q)),T.loadLibrary().then(()=>ze()).catch(Q=>console.warn("Unable to load video library",Q)),C3().then(Q=>{const Ae=[...Q,T3];U(Ae),ce.restore(Ae),B.updateLibrary(Me.songs,ce.volume),ze()}),window.addEventListener("pointerup",Nl,{once:!0}),window.addEventListener("keydown",Nl,{once:!0});let ls,Di=q.now().getTime();function Kr(Q,Ae){Pe()||be();const Fe=Q+" · "+q.label("Alarm");$e.show(Fe),fe.textContent=Fe;const Le=ke.find(ot=>ot.name===Ae);Le?.prepare?.(),Le?.songs?.length?ce.start(Le.songs,0,!1):ag()}function ci(Q=!1){clearTimeout(ls);const Ae=q.now(),Fe=Math.floor(Ae.getTime()/6e4),Le=Math.floor(Di/6e4),ot=!Q&&Fe>=Le&&Fe-Le<=5?Math.min(Le+1,Fe):Fe;Di=Ae.getTime();for(let dt=ot;dt<=Fe;dt++)Ve(new Date(dt*6e4),Kr);ls=window.setTimeout(ci,6e4-Ae.getTime()%6e4)}ci(),document.addEventListener("visibilitychange",()=>ci()),document.fonts.load('600 34px "Source Sans 3"').then(()=>m.requestPaint(),()=>{});function li(Q,Ae=1){be();const Fe=O().menu;if(Fe.contact&&!D.active){const vt=O(),an=ut.clamp(vt.index+Q,0,Math.max(0,Fe.contact.fields.length-Ps));an!==vt.index&&(vt.index=an,_e(),ze());return}if(Fe.video&&!D.active){if(_e(),T.scrubbing)return T.seek(Q*2);T.setVolume(q.adjustPlaybackVolume(Q)),ce.applySettings();return}const Le=Ie();if(Le){Le.move(Q*16/74),_e();return}if(Fe===E.slideshow&&!D.active)return _e(),E.move(Q);const ot=E.entries.indexOf(Fe);if(ot>=0&&!D.active){const vt=ut.clamp(ot+Q,0,E.entries.length-1);vt!==ot&&(O().menu=E.entries[vt],S[S.length-2].index=vt,_e(),ze(),E.transition(ot,vt,Q<0));return}if(Fe===N&&!D.active){B.turn(Q),_e();return}if(Fe===ge.menu&&!D.active){ge.turn(Q),_e(),ze();return}if(Fe.adjust){Fe.adjust(Q),ce.applySettings(),be(),_e(),ze();return}if(D.active){D.turn(Q),_e(),ze();return}if(O().menu===le.timer){le.step(Q)&&(_e(),ze());return}if(O().menu===re.month){re.step(Q),_e(),ze();return}if(O().menu===oe&&ce.active){ce.turn(Q),_e();return}const dt=O(),Bt=dt.menu.pages?.length??dt.menu.children?.length??dt.menu.songs?.length;if(!Bt)return;const $t=ut.clamp(dt.index+Q*Ae,0,Bt-1);$t!==dt.index&&(dt.index=$t,_e(),ze(void 0,!0))}return{sleep:W,wakeFromSleep:Pe,showBootScreen:A,get asleep(){return M},step:li,centerHoldAction(){const Q=O(),{menu:Ae,index:Fe}=Q,Le=Ae.songs?.[Fe]??ge.song(Ae.children?.[Fe]);if(!(D.active||!Le))return()=>{if(D.active||O()!==Q||Q.index!==Fe)return;const ot=Ge.songs;if(Ae===Ge)ot.splice(Fe,1),Q.index=Math.max(0,Math.min(Fe,ot.length-1));else{ot.push(Le);const dt=Re={menu:Ae,index:Fe};window.setTimeout(()=>{Re===dt&&(Re=void 0,ze())},240)}xe(),be(),_e(),ze(),fe.textContent=Le.title+(Ae===Ge?" removed from":" added to")+" On-The-Go"}},turnGameWheel(Q,Ae){const Fe=Ie();return Fe?(be(),Fe.move(Q),Ae&&_e(),!0):!1},get canScan(){return!D.active&&O().menu===oe&&ce.active},startScan(Q){if(this.canScan)return be(),ce.startScan(Q)},togglePlayback(){if(be(),S.some(Bt=>Bt.menu===z.menu)&&!D.active)return z.toggle(O().menu);if(O().menu.video&&!D.active)return T.toggle();const Q=Ie();if(Q){Q.pause();return}if(O().menu===N&&!D.active){B.toggle();return}if(D.active)return;const{menu:Ae,index:Fe}=O(),Le=Ae.children?.[Fe];if(Le?.book)return J(Le);if(Ae===E.slideshow)return E.toggle();if(Le===E.library)return w(0);if(Ae===E.library)return w(Fe);const ot=E.entries.indexOf(Ae);if(ot>=0)return w(ot);if(Le?.songs&&Le.prepare?.(),Ae===Ge&&!Ae.songs?.[Fe])return;const dt=Le?.songs??Ae.songs;if(dt){dt.length&&(_e(),ce.start(dt,Le?.songs?0:Fe,!1),S.push({menu:oe,index:0,first:0}),ze("forward"));return}ce.toggle()},skip(Q){if(!D.active&&O().menu===E.slideshow)return E.move(Q);if(O().menu.video&&!D.active)return be(),T.seek(Q*10);if(!D.active&&(O().menu===E.library||E.entries.includes(O().menu))){li(Q);return}be();const Ae=Ie();if(Ae){Ae.move(Q*16/74);return}if(O().menu===N&&!D.active){B.turn(Q);return}if(O().menu===ge.menu&&!D.active){ge.edit(Q>0),_e(),ze();return}if(D.active){D.move(Q),ze();return}if(S.some(Fe=>Fe.menu===z.menu))return li(Q);ce.active?ce.skip(Q):li(Q)},select(){if(be(),D.active){_e(),D.select(),ze(D.active?void 0:"back");return}if(O().menu===le.timer){_e(),le.press()?(S.pop(),ze("back")):ze();return}if(O().menu===oe&&ce.active){ce.nextDisplayMode();return}const Q=O(),Ae=Q.menu.children?.[Q.index];if(Ae?.book&&!Ae.children)return J(Ae);if(Q.menu===re.month){S.push({menu:re.prepareAgenda(),index:0,first:0}),_e(),ze("forward");return}if(Q.menu===E.slideshow)return E.toggle();const Fe=E.entries.indexOf(Q.menu);if(Fe>=0)return w(Fe);if(Q.menu.video)return T.toggleScrubber();if(Ae?.video){_e(),ce.active&&!ce.paused&&ce.toggle(),S.push({menu:Ae,index:0,first:0}),p.emissiveMap=T.texture,T.open(Ae.video,ce.volume,q.widescreen.value()==="On"),ze();return}const Le=Ie();if(Le){Le.press();return}const ot=Ae&&we.get(Ae),dt=Ae&&(He.get(Ae)??ot?.());if(Ae&&dt){He.set(Ae,dt),_e(),S.push({menu:Ae,index:0,first:0}),p.emissiveMap=dt.texture,dt.open(),ze();return}if(Q.menu===N){B.select();return}if(Ae===N){ne=ce.active&&!ce.paused,ne&&ce.toggle(),S.push({menu:N,index:0,first:0}),B.open(Me.songs??[],ce.volume),_e(),ze("forward");return}if(Q.menu===ge.menu){_e();const vt=ge.press();vt&&S.push({menu:ge.results,index:0,first:0}),ze(vt?"forward":void 0);return}const Bt=ge.song(Ae);if(Bt){const vt=ge.matchedSongs();_e(),ce.start(vt,vt.indexOf(Bt),!1),S.push({menu:oe,index:0,first:0}),ze("forward");return}if(Ae?.prepare?.(),Ae===q.volume&&q.volumeCode){D.requestCode(q.volumeCode,()=>{S.push({menu:q.volume,index:0,first:0})}),ze("forward");return}if(Q.menu===q.volume){q.volumeOptions.prepare?.(),Q.menu=q.volumeOptions,Q.index=Q.first=0,_e(),ze("forward");return}if(Ae===q.setVolumeCode){D.requestCode("",vt=>{q.saveVolumeCode(vt),S.pop()}),ze("forward");return}if(Q.menu.level||Ae?.action){const vt=Q.menu.level||Ae?.action?.()==="back";vt&&S.pop(),ce.applySettings(),j(),be(),_e(),ze(vt?"back":void 0);return}if(D.open(Ae)){_e(),ze("forward");return}if(Ae&&le.remove(Ae)){S.pop(),O().index=O().first=0,_e(),ze("back");return}if(S.at(-2)?.menu===le.menu&&Q.menu!==le.timer)return;const $t=Ae===ue?Me.songs:Q.menu.songs?.[Q.index]?Q.menu.songs:void 0;if(!(!$t?.length&&!Ae)){if(_e(),Ae===re.month&&re.open(q.now(),q.zone),(Ae===re.month||Ae===re.todo)&&re.load(q.zone,q.hour24,ze),Ae?.clockAction){const vt=Ae.clockAction(),an=S.findIndex(jn=>jn.menu===Se);S.splice(an+1),O().index=vt,ze("back");return}$t?.length&&ce.start($t,Ae===ue?0:Q.index,Ae===ue),$($t?.length?oe:Ae),ze("forward")}},back(){if(be(),D.active){D.back(),ze(D.active?void 0:"back");return}if(Ie()?.back?.()){_e();return}if(S.length>1){O().menu===E.slideshow&&E.stop(),O().menu===z.menu&&z.close(),O().menu.video&&(T.close(),p.emissiveMap=m.texture);const Q=Ie();Q&&(Q.close(),p.emissiveMap=m.texture),O().menu===N&&(B.close(),ne&&ce.toggle(),ne=!1),O().menu===oe&&ce.resetBar(),_e(),S.pop(),ze("back")}}}}function L3(i){const e=[[Wr,-.012],[Wr,-.003],[.235,.001],[.227,.003],[.195,.003],[.185,.001],[.178,-.007],[.175,-.019],[.175,-.061]],t=new Hr(e.map(([P,I])=>new he(P,I)),128);i(new rt(t,ri(14211806,1,.13)),Ur,5.2,Mi);const n=[[.175,-.061,9669502],[.175,-.115,6445906],[.176,-.24,3814704],[.176,-.48,2104860],[.176,-1.16,1184273],[.001,-1.17,789515]],s=new Hr(n.map(([P,I])=>new he(P,I)),128),r=[];for(let P=0;P<s.getAttribute("position").count;P++){const I=new We(n[P%n.length][2]);r.push(I.r,I.g,I.b)}s.setAttribute("color",new nt(r,3)),i(new rt(s,new Dn({vertexColors:!0,metalness:.12,roughness:.64})),Ur,5.2,Mi);const o=new Ru([new V(.181,-.57,0),new V(.174,-.49,0),new V(.154,-.4,0),new V(.161,-.36,0),new V(.178,-.34,0)]),a=[],c=[];o.getPoints(20).forEach((P,I)=>{if(a.push(P.x,P.y,-.017,P.x,P.y,.017),I>0){const D=2*I;c.push(D-2,D-1,D,D,D-1,D+1)}});const l=new Tt;l.setAttribute("position",new nt(a,3)),l.setIndex(c),l.computeVertexNormals();const u=ri(12755042,.94,.28);u.side=hn,i(new rt(l,u),Ur,5.2,Mi);function h(P,I,D,N){const F=jr(512,256,N),H=new Dn({map:F,transparent:!0,depthWrite:!1,roughness:.58,metalness:.38}),X=new rt(new on(I,D),H);X.rotation.x=-Math.PI/2,i(X,P,5.201,Mi)}h(-.75,.49,.245,P=>{P.fillStyle="#8a8984",P.textAlign="center",P.font="500 163px Arial";const I=P.measureText("HOLD");P.fillText("HOLD",256,128+(I.actualBoundingBoxAscent-I.actualBoundingBoxDescent)/2)}),h(1.81,.25,.25,P=>{P.scale(2,1),P.strokeStyle=P.fillStyle="#81817c",P.lineWidth=13,P.lineCap="round",P.beginPath(),P.moveTo(37,154),P.lineTo(37,140),P.bezierCurveTo(37,86,77,47,128,47),P.bezierCurveTo(179,47,219,86,219,140),P.lineTo(219,154),P.stroke();for(const I of[56,176])P.beginPath(),P.roundRect(I,132,24,83,6),P.fill()});function d(P,I,D,N,F,H,X){const Y=Fr(P/10,I/10,I/20-N-1e-4,D/10,N,F);return Y.rotation.x=-Math.PI/2,i(Y,H,X-D/10-N,Mi)}const f=d(12.75,3.25,.2,.004,ri(4604992,0,.54),Rs,5.149),g=new We(13159117),v=new We(3553599),m=ri(g,.96,.34),p=bi.travel/10,y=d(bi.capLength,bi.capWidth,.33,.022,m,Rs-p/2,5.225),x=new We(13582616),_=new We(13111342),A=new Ai({color:x,metalness:0,ior:1.52,roughness:.34}),b=d(4.4,3.15,.15,.006,A,Rs-.417,5.164);b.visible=!1;let T=!1,E=0;function w(){T=!T}function M(P,I){const D=T?1:0;if(E===D)return!1;const N=I?1:P/.16;return E+=ut.clamp(D-E,-N,N),y.position.x=Rs+(ut.smoothstep(E,0,1)-.5)*p,b.visible=E>0,!0}function R(P){const I=ut.smootherstep(ut.clamp(P-1,0,1),0,1);A.color.lerpColors(x,_,I),m.color.lerpColors(g,v,I)}return{holdParts:[y,f,b],toggleHold:w,updateHold:M,isLocked:()=>T,setU2Blend:R}}const Rr={white:{face:16316662,wheel:12764097,center:16185076,wheelEdge:11054251,centerEdge:12172215},black:{face:592137,wheel:3092270,center:723723,wheelEdge:1842204,centerEdge:2236961},u2:{face:592138,wheel:13111342,center:723724,wheelEdge:7670043,centerEdge:2697514}},Ql=14211806,N3=2895926;function I3(){const e=new Uint8Array(262144);let t=5351363;for(let s=0;s<256*256;s++){t=Math.imul(t,1664525)+1013904223>>>0;const r=(t>>>24)/255,o=Math.round(118+r*20),a=Math.round(115+r*15),c=s*4;e[c]=o,e[c+1]=a,e[c+2]=0,e[c+3]=255}const n=new Zs(e,256,256);return n.wrapS=n.wrapT=Or,n.repeat.set(3,3),n.colorSpace=dn,n.generateMipmaps=!0,n.minFilter=Gn,n.magFilter=Rt,n.needsUpdate=!0,n}function U3(i,e){const t=Rr.white,n=new ii;function s(S,O,J,ie){return S.position.set(O,J,ie),n.add(S),S}const r=ri(Ql,1,1),o=Fr(6.1,10.4,.32,.695,.225,r,!0,.275,.009),a=q2(o,r);s(o,0,0,-.32),s(Fr(6.09,10.39,.531,.008,.009,ri(9080464,.9,.24)),0,0,.39);const c=new Ai({color:t.center,metalness:0,ior:1.585,roughness:.28,clearcoat:.35,clearcoatRoughness:.22}),l=new Ai({color:t.face,metalness:0,ior:1.585,roughness:.16,clearcoat:1,clearcoatRoughness:.03}),u=2.56,h=.404+.12+.074,d=new Vs,f=2.62,g=2.01,v=.09;d.moveTo(-f+v,-g),d.lineTo(f-v,-g),d.quadraticCurveTo(f,-g,f,-g+v),d.lineTo(f,g-v),d.quadraticCurveTo(f,g,f-v,g),d.lineTo(-f+v,g),d.quadraticCurveTo(-f,g,-f,g-v),d.lineTo(-f,-g+v),d.quadraticCurveTo(-f,-g,-f+v,-g);const m=d.getPoints(16).slice(0,-1).map(S=>new he(S.x,S.y+u));s(Fr(6.09,10.39,.466,.12,.074,l,!1,.009,.074,m),0,0,.404);const p=new Ua;p.moveTo(-2.52,-1.89),p.lineTo(-2.52,1.89),p.lineTo(2.52,1.89),p.lineTo(2.52,-1.89),p.closePath(),d.holes.push(p);const y=new Ai({color:592396,metalness:0,ior:l.ior,roughness:.14,clearcoat:l.clearcoat,clearcoatRoughness:l.clearcoatRoughness});s(new rt(new cc(d,16),y),0,u,h);const x=D3(s,u,h,l,i,e);function _(S,O,J,ie){const $=new rt(new sc(S,S,.014,128),ie);return $.rotation.x=Math.PI/2,s($,0,O,J)}function A(S,O,J,ie){const $=new ac(S,S+O,192,4),Re=$.getAttribute("position"),fe=[];for(let He=0;He<Re.count;He++){const me=Math.hypot(Re.getX(He),Re.getY(He))-S,we=1-ut.clamp(me/O,0,1);fe.push(.028,.032,.036,.12*we*we)}$.setAttribute("color",new nt(fe,4));const ce=new Ys({vertexColors:!0,transparent:!0,depthWrite:!1});return s(new rt($,ce),0,J,ie)}const b=-2.12,T=A(2.09,.045,b,.599),E=I3(),w=ri(t.wheelEdge,0,.34),M=new Ai({color:t.wheel,metalness:0,ior:1.54,roughness:1,roughnessMap:E,bumpMap:E,bumpScale:.0012});_(2.1,b,.596,w);const R=_(2.074,b,.607,M),P=jr(768,768,S=>{S.fillStyle="#000",S.fillRect(0,0,768,768),S.fillStyle="#fff",S.textAlign="center",S.font="bold 46px Arial",S.fillText("MENU",384,97);function O(ie,$,Re){S.beginPath(),S.moveTo(ie,$-14),S.lineTo(ie+Re*20,$),S.lineTo(ie,$+14),S.fill()}const J=1.12;for(const ie of[-1,1])S.save(),S.translate(384+306*ie,384),S.scale(ie*J,J),O(-18,0,1),O(2,0,1),S.fillRect(21,-14,5,28),S.restore();S.translate(384,694),S.scale(J,J),O(-28,0,1),S.fillRect(1,-14,7,28),S.fillRect(14,-14,7,28)});P.colorSpace=dn;const I=new Dn({color:16053750,roughness:.52,metalness:0,alphaMap:P,transparent:!0,depthWrite:!1,fog:!1}),D=s(new rt(new on(4.12,4.12),I),0,b,.618),N=new ii;N.position.set(0,b,.607),n.add(N),N.attach(R),N.attach(D);const F=new he,H=new he,X=T.geometry.getAttribute("color"),Y=T.geometry.getAttribute("position"),G=new Float32Array(X.array);let B=!1,z=0;function ne(S,O){if(!B&&performance.now()>=z&&H.set(0,0),F.equals(H))return!1;const J=O?1:Math.min(1,S/(B?.04:.075));F.x+=ut.clamp(H.x-F.x,-J,J),F.y+=ut.clamp(H.y-F.y,-J,J),N.rotation.set(-F.y*.004,F.x*.004,0);for(let ie=0;ie<X.count;ie++){const $=(F.x*Y.getX(ie)+F.y*Y.getY(ie))/2.1;X.setW(ie,G[4*ie+3]*(1+2*Math.max(0,$)))}return X.needsUpdate=!0,!0}A(.757,.038,b,.615);const ge=ri(t.centerEdge),q=_(.763,b,.623,ge),k=_(.737,b,.635,c);let j=!1,ae=0,oe=0;function se(S,O){const J=j||performance.now()<oe?1:0;if(J===ae)return!1;const ie=O?1:S/(J?.045:.085);return ae+=ut.clamp(J-ae,-ie,ie),k.position.z=.635-.019*ae,q.position.z=.623-.009*ae,!0}const Se={face:l,wheel:M,wheelEdge:w,center:c,centerEdge:ge},Ve=Object.keys(Se).map(S=>({color:Se[S].color,white:new We(Rr.white[S]),black:new We(Rr.black[S]),u2:new We(Rr.u2[S])})),ke=new We(Ql),re=new We(N3),le=new We(16777215);function ue(S){const O=Math.min(1,S),J=ut.smootherstep(O,0,1);for(const{color:$,white:Re,black:fe,u2:ce}of Ve)S<=1?$.lerpColors(Re,fe,J):$.lerpColors(fe,ce,ut.smootherstep(S-1,0,1));const ie=S>=1.5;ie?r.color.copy(le):r.color.lerpColors(ke,re,S<=1?0:ut.smootherstep(S,1,1.5)),r.roughness=1,Ge(S),L(S),a(ie)}const{holdParts:Me,toggleHold:U,updateHold:Be,isLocked:ye,setU2Blend:Ge}=L3(s),{group:xe,setFinishBlend:L}=H2();return xe.position.set(0,-5.2,Mi),n.add(xe),{model:n,setFinishBlend:ue,showBootScreen:x.showBootScreen,holdParts:Me,toggleHold:U,updateHold:Be,updateCenterPress:se,updateWheelPress:ne,pressWheel(S,O){H.set(S,O).normalize(),B=!0,z=performance.now()+65},releaseWheel(S=!1){B=!1,S&&(z=0)},setCenterPressed(S){j=S,S&&(oe=performance.now()+65)},wheel:{y:b,z:.614,radius:2.1,centerRadius:.763},get asleep(){return x.asleep},sleep(){ye()||x.sleep()},centerHoldAction(){const S=!ye()&&!x.asleep&&x.centerHoldAction();if(S)return()=>{!ye()&&!x.asleep&&S()}},select(){!ye()&&!x.wakeFromSleep()&&x.select()},togglePlayback(){!ye()&&!x.wakeFromSleep()&&x.togglePlayback()},get canScan(){return!ye()&&!x.asleep&&x.canScan},startScan(S){if(!ye()&&!x.asleep)return x.startScan(S)},skip(S){!ye()&&!x.wakeFromSleep()&&x.skip(S)},back(){!ye()&&!x.wakeFromSleep()&&x.back()},step(S,O=1){!ye()&&!x.asleep&&x.step(S,O)},turnGameWheel(S,O){return!ye()&&!x.asleep&&x.turnGameWheel(S,O)}}}function F3(){const i=new Eu;i.add(new rt(new lc(60,64,32),new kt({side:Yt,depthWrite:!1,vertexShader:`
        varying vec3 direction;
        void main(){
          direction=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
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
        }`})));function e(t,n,s,r,o,a=0){const c=new rt(new on(t,n),new kt({transparent:!0,depthWrite:!1,side:hn,uniforms:{radiance:{value:s},feather:{value:r},size:{value:new he(t,n)}},vertexShader:`
        varying vec2 point;
        void main(){
          point=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform float radiance,feather;
        uniform vec2 size;
        varying vec2 point;
        void main(){
          vec2 edge=min(point,1.-point)*size;
          gl_FragColor=vec4(vec3(radiance),smoothstep(0.,feather,edge.x)*smoothstep(0.,feather,edge.y));
        }`}));c.position.set(...o),c.lookAt(0,0,0),c.rotateZ(a),i.add(c)}return e(30,26,2.7,6,[-4,32,4]),e(14,28,4.2,5,[-27,6,13]),e(5,30,3.4,1.5,[27,2,5]),e(3,30,2.8,1,[-13,0,-28]),e(3.2,44,2.1,.9,[-4.6,1.5,36],-.42),e(5,30,.03,1,[15,0,-30]),e(4,30,.03,1,[-30,0,-10]),i}function O3(i,e){const t=new Ba(i);e.environment=t.fromScene(F3(),0,.1,200,{size:512}).texture,t.dispose(),e.environmentIntensity=1,e.add(new vf(16777215,12634320,1));const n=new Mf(16776696,1.15);n.position.set(-7,12,8),e.add(n),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-6,right:6,top:6.5,bottom:-6.5,near:7,far:24}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-45e-6,n.shadow.normalBias=.001,n.shadow.intensity=.48}function k3(i,e,t){const n=new rt(new on(120,120),new kt({transparent:!0,depthWrite:!1,uniforms:{theme:t},vertexShader:`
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
      }`}));n.rotation.x=-Math.PI/2,n.position.y=e,n.renderOrder=-1,i.add(n);const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d"),o=r.createRadialGradient(128,128,0,128,128,128);o.addColorStop(0,"rgba(45,55,66,.51)"),o.addColorStop(.4,"rgba(57,68,77,.29)"),o.addColorStop(1,"rgba(65,75,88,0)"),r.fillStyle=o,r.fillRect(0,0,256,256);const a=new rt(new on(10,4.3),new Ys({map:new js(s),transparent:!0,depthWrite:!1,toneMapped:!1}));return a.rotation.x=-Math.PI/2,a.position.set(.35,e+.01,0),i.add(a),a}function B3(i,e,t,n){const s=!sh(),r=new x2({canvas:e,alpha:!0,antialias:!0});r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=Ds,r.toneMapping=Wa,r.toneMappingExposure=1;const o=new Eu,a=new sn(32,1,.1,180);O3(r,o);let c=!1;rg().catch(q=>console.warn("Click-wheel audio unavailable during startup",q)).finally(()=>{c=!0,y=!0});let l=!1,u;const h=U3(()=>{l=!0,u?.invalidate(),y=!0},q=>m.displayHue(q));o.add(h.model),h.model.traverse(q=>{q instanceof rt&&q.material instanceof Dn&&!q.material.transparent&&(q.castShadow=!0,q.receiveShadow=!0)});const d=-5.58;u=S2(h.model),u.mirror.position.y=d,o.add(u.mirror),o.traverse(q=>{q instanceof hc&&q.layers.enable(1)});let f=!1,g=!1,v=!1;const m=M2(()=>{g=!0,w()});o.add(m.group);const p=k3(o,d,m.theme);a.position.set(0,0,24);let y=!0;const x=matchMedia("(prefers-reduced-motion: reduce)"),_=B2(e,a,h.model,p,m.rotation.value,x,()=>{r.shadowMap.needsUpdate=!0,u.invalidate(),y=!0});e.addEventListener("pointerdown",()=>{e.dataset.pointerFocus=""},!0);const A=()=>{delete e.dataset.pointerFocus};e.addEventListener("blur",A),e.addEventListener("keydown",A),A2(e,a,h,_.stop);const b=new ku,T=new he;let E=!1;e.addEventListener("pointerdown",q=>{E=q.isPrimary&&q.button===0,T.set(q.clientX,q.clientY)}),e.addEventListener("pointermove",q=>{q.buttons&&T.distanceToSquared({x:q.clientX,y:q.clientY})>36&&(E=!1)}),e.addEventListener("pointercancel",()=>{E=!1}),e.addEventListener("click",q=>{if(!E||Math.hypot(q.clientX-T.x,q.clientY-T.y)>6)return;E=!1;const k=e.getBoundingClientRect(),j=new he(2*(q.clientX-k.left)/k.width-1,1-2*(q.clientY-k.top)/k.height);b.setFromCamera(j,a);const ae=b.intersectObjects(h.model.children.filter(oe=>oe.visible),!1)[0];ae||(m.ripple(j.x,j.y,x.matches),y=!0),ae&&h.holdParts.some(oe=>oe===ae.object)&&h.toggleHold()}),e.onkeydown=q=>{q.key==="ArrowDown"||q.key==="ArrowUp"?(q.preventDefault(),h.step(q.key==="ArrowDown"?1:-1)):q.key==="ArrowLeft"||q.key==="ArrowRight"?(q.preventDefault(),h.skip(q.key==="ArrowLeft"?-1:1)):(q.key==="Escape"||q.key==="Backspace")&&(q.preventDefault(),h.back())};function w(){document.hidden||(p.visible=a.position.y>d,r.render(o,a),v&&g&&l&&c&&!f&&(f=!0,s&&(h.showBootScreen(),Vt("launched","1")),n()))}const M=Array.from(document.querySelectorAll(".swatch[data-finish]")),R={white:0,black:1,u2:2};let P=R[Jt("finish")??"white"]??0,I=P;h.setFinishBlend(P);const D=document.getElementById("edition-year");D&&(D.textContent=P===2?"2006":"2005");for(const q of M)q.setAttribute("aria-pressed",String(R[q.dataset.finish??"white"]===P)),q.onclick=()=>{I=R[q.dataset.finish??"white"]??0,Vt("finish",q.dataset.finish??"white"),D&&(D.textContent=I===2?"2006":"2005");for(const k of M)k.setAttribute("aria-pressed",String(k===q))};const N=a.position.z,F=new ai().setFromObject(h.model),H=F.getSize(new V);new ResizeObserver(()=>{const q=i.clientWidth,k=i.clientHeight;if(!q||!k)return;const j=q/k,ae=ut.clamp(Math.min(q,k)*.045,12,40),oe=i.getBoundingClientRect(),se=document.getElementById("reset-view").getBoundingClientRect().top,Se=k>=q,Ve=Se?document.querySelector(".caption").getBoundingClientRect().bottom-oe.top:0,ke=Se?oe.bottom-se:0,le=Math.min(Math.max(1,q-2*ae)/H.x,Math.max(1,k-Ve-ke-2*ae)/H.y)*.855,ue=N-F.max.z;m.viewportHeight.value=k,m.aspect.value=j,a.aspect=j,a.fov=ut.radToDeg(2*Math.atan(k/(2*le*ue))),a.updateProjectionMatrix();const{gestureCamera:Me}=_;Me.aspect=j,Me.fov=a.fov,Me.updateProjectionMatrix();const U=Math.min(devicePixelRatio,2),Be=Math.min(U*1.25,Math.sqrt(3e6/(q*k)));m.pixelRatio.value=Be,r.setDrawingBufferSize(q,k,Be),v=!0,w()}).observe(i);const Y=.35,G=1e3/30;let B=0,z=0;r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;function ne(q){const k=Math.min((q-z)/1e3,.05);z=q;const j=h.updateCenterPress(k,x.matches),ae=h.updateWheelPress(k,x.matches);if((h.updateHold(k,x.matches)||j||ae)&&(u.invalidate(),r.shadowMap.needsUpdate=!0,y=!0),P!==I){const re=x.matches?1:k/.55;P+=ut.clamp(I-P,-re,re),h.setFinishBlend(P),u.invalidate(),y=!0}_.update(q,k);const oe=t()?1:0,se=m.theme.value!==oe,Se=y||se||r.shadowMap.needsUpdate,Ve=!x.matches&&q+.1>=B;x.matches||(m.time.value+=k*Y,m.advance(k));const ke=x.matches?1:k/.8;m.theme.value+=ut.clamp(oe-m.theme.value,-ke,ke),(Se||Ve)&&w(),Ve&&(B+=G,B<=q&&(B=q+G)),y=!1}function ge(){z=performance.now(),B=z,y=!0,r.setAnimationLoop(document.hidden?null:ne)}document.addEventListener("visibilitychange",ge),ge()}const eu=document.getElementById("stage"),z3=document.getElementById("scene"),ws=document.getElementById("startup");function tu(){ws.classList.contains("ready")||(document.querySelector("main").inert=!1,ws.classList.add("ready"),ws.addEventListener("animationend",i=>{i.target===ws&&ws.remove()}))}const Va=document.getElementById("theme-switch"),mc=window.matchMedia("(prefers-color-scheme: dark)");let ni=Jt("theme-mode")==="manual"?"manual":"system",Ln=ni==="system"?mc.matches:Jt("theme")==="dark";function gc(){document.documentElement.dataset.theme=Ln?"dark":"light",Va.setAttribute("aria-checked",String(Ln)),Va.title=ni==="system"?`Following system appearance (${Ln?"dark":"light"}). Click to choose manually.`:"Manual appearance selected. Click to follow system appearance.",document.querySelector('meta[name="theme-color"]')?.setAttribute("content",Ln?"#172744":"#e3e9ef")}gc();Va.onclick=()=>{ni==="system"?(ni="manual",Ln=!Ln):(ni="system",Ln=mc.matches),gc(),Vt("theme-mode",ni),ni==="manual"&&Vt("theme",Ln?"dark":"light")};mc.addEventListener("change",i=>{ni==="system"&&(Ln=i.matches,gc())});requestAnimationFrame(()=>requestAnimationFrame(()=>{try{B3(eu,z3,()=>Ln,tu)}catch(i){eu.textContent="3D display unavailable · WebGL 2 required",tu(),console.error(i)}}));
