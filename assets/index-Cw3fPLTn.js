(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function rh(){try{for(let i=0;i<localStorage.length;i++)if(localStorage.key(i)?.startsWith("ipod."))return!0}catch{}return!1}function Qt(i){try{return localStorage.getItem("ipod."+i)}catch{return null}}function Ht(i,e){try{localStorage.setItem("ipod."+i,e)}catch{}}const Wa="182",ts={ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oh=0,xc=1,ah=2,Ns=1,ch=2,Cs=3,oi=0,Yt=1,dn=2,Wn=0,ns=1,Sc=2,Mc=3,yc=4,lh=5,Si=100,uh=101,hh=102,dh=103,fh=104,ph=200,mh=201,gh=202,_h=203,Vo=204,Go=205,vh=206,xh=207,Sh=208,Mh=209,yh=210,Ah=211,bh=212,wh=213,Th=214,Wo=0,Xo=1,qo=2,ss=3,Yo=4,Zo=5,jo=6,Ko=7,Xa=0,Eh=1,Ch=2,In=0,iu=1,su=2,ru=3,qa=4,ou=5,au=6,cu=7,lu=300,Ti=301,rs=302,Jo=303,$o=304,Wr=306,Qo=1e3,Gn=1001,ea=1002,Ut=1003,Rh=1004,Qs=1005,It=1006,Jr=1007,Ai=1008,on=1009,uu=1010,hu=1011,ks=1012,Ya=1013,Un=1014,wn=1015,Fn=1016,Za=1017,ja=1018,Bs=1020,du=35902,fu=35899,pu=1021,mu=1022,Tn=1023,Yn=1026,bi=1027,Ka=1028,Ja=1029,os=1030,$a=1031,Qa=1033,Pr=33776,Lr=33777,Dr=33778,Nr=33779,ta=35840,na=35841,ia=35842,sa=35843,ra=36196,oa=37492,aa=37496,ca=37488,la=37489,ua=37490,ha=37491,da=37808,fa=37809,pa=37810,ma=37811,ga=37812,_a=37813,va=37814,xa=37815,Sa=37816,Ma=37817,ya=37818,Aa=37819,ba=37820,wa=37821,Ta=36492,Ea=36494,Ca=36495,Ra=36283,Pa=36284,La=36285,Da=36286,Ph=3200,ec=0,Lh=1,An="",zt="srgb",Ei="srgb-linear",Or="linear",pt="srgb",Ui=7680,Ac=519,Dh=512,Nh=513,Ih=514,tc=515,Uh=516,Fh=517,nc=518,Oh=519,bc=35044,wc="300 es",Dn=2e3,kr=2001;function gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kh(){const i=zs("canvas");return i.style.display="block",i}const Tc={};function Ec(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ke(...i){const e="THREE."+i.shift();console.warn(e,...i)}function at(...i){const e="THREE."+i.shift();console.error(e,...i)}function Hs(...i){const e=i.join(" ");e in Tc||(Tc[e]=!0,Ke(...i))}function Bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cc=1234567;const Is=Math.PI/180,Vs=180/Math.PI;function Li(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function ic(i,e){return(i%e+e)%e}function zh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hh(i,e,t){return i!==e?(t-i)/(e-i):0}function Us(i,e,t){return(1-t)*i+t*e}function Vh(i,e,t,n){return Us(i,e,1-Math.exp(-t*n))}function Gh(i,e=1){return e-Math.abs(ic(i,e*2)-e)}function Wh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yh(i,e){return i+Math.random()*(e-i)}function Zh(i){return i*(.5-Math.random())}function jh(i){i!==void 0&&(Cc=i);let e=Cc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kh(i){return i*Is}function Jh(i){return i*Vs}function $h(i){return(i&i-1)===0&&i!==0}function Qh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ed(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function td(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ht={DEG2RAD:Is,RAD2DEG:Vs,generateUUID:Li,clamp:et,euclideanModulo:ic,mapLinear:zh,inverseLerp:Hh,lerp:Us,damp:Vh,pingpong:Gh,smoothstep:Wh,smootherstep:Xh,randInt:qh,randFloat:Yh,randFloatSpread:Zh,seededRandom:jh,degToRad:Kh,radToDeg:Jh,isPowerOfTwo:$h,ceilPowerOfTwo:Qh,floorPowerOfTwo:ed,setQuaternionFromProperEuler:td,normalize:Xt,denormalize:Qi};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let p=c*d+l*f+u*g+h*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){const M=Math.acos(p),v=Math.sin(M);m=Math.sin(m*M)/v,a=Math.sin(a*M)/v,c=c*m+d*a,l=l*m+f*a,u=u*m+g*a,h=h*m+_*a}else{c=c*m+d*a,l=l*m+f*a,u=u*m+g*a,h=h*m+_*a;const M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $r.copy(this).projectOnVector(e),this.sub($r)}reflect(e){return this.sub($r.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new H,Rc=new Zn;class tt{constructor(e,t,n,s,r,o,a,c,l){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],v=s[4],x=s[7],A=s[2],b=s[5],E=s[8];return r[0]=o*_+a*M+c*A,r[3]=o*p+a*v+c*b,r[6]=o*m+a*x+c*E,r[1]=l*_+u*M+h*A,r[4]=l*p+u*v+h*b,r[7]=l*m+u*x+h*E,r[2]=d*_+f*M+g*A,r[5]=d*p+f*v+g*b,r[8]=d*m+f*x+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qr.makeScale(e,t)),this}rotate(e){return this.premultiply(Qr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new tt,Pc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){const i={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ei]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}const lt=nd();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Fi;class id{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fi===void 0&&(Fi=zs("canvas")),Fi.width=e.width,Fi.height=e.height;const s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sd=0;class sc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eo(s[o].image)):r.push(eo(s[o]))}else r=eo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?id.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let rd=0;const to=new H;class Ft extends Pi{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=Gn,s=Gn,r=It,o=Ai,a=Tn,c=on,l=Ft.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Li(),this.name="",this.source=new sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qo:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qo:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=lu;Ft.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,x=(f+1)/2,A=(m+1)/2,b=(u+d)/4,E=(h+_)/4,T=(g+p)/4;return v>x&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=E/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-_)/M,this.z=(d-u)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class od extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Ft(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new sc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends od{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class _u extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ad extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),tr.subVectors(this.max,fs),Oi.subVectors(e.a,fs),ki.subVectors(e.b,fs),Bi.subVectors(e.c,fs),Jn.subVectors(ki,Oi),$n.subVectors(Bi,ki),di.subVectors(Oi,Bi);let t=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-di.z,di.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,di.z,0,-di.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-di.y,di.x,0];return!no(t,Oi,ki,Bi,tr)||(t=[1,0,0,0,1,0,0,0,1],!no(t,Oi,ki,Bi,tr))?!1:(nr.crossVectors(Jn,$n),t=[nr.x,nr.y,nr.z],no(t,Oi,ki,Bi,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new H,new H,new H,new H,new H,new H,new H,new H],vn=new H,er=new ai,Oi=new H,ki=new H,Bi=new H,Jn=new H,$n=new H,di=new H,fs=new H,tr=new H,nr=new H,fi=new H;function no(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);const a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),c=e.dot(fi),l=t.dot(fi),u=n.dot(fi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const cd=new ai,ps=new H,io=new H;class ls{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):cd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);const t=ps.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(io)),this.expandByPoint(ps.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Bn=new H,so=new H,ir=new H,Qn=new H,ro=new H,sr=new H,oo=new H;class Zs{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){so.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(so);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ir),a=Qn.dot(this.direction),c=-Qn.dot(ir),l=Qn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(so).addScaledVector(ir,d),f}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){ro.subVectors(t,e),sr.subVectors(n,e),oo.crossVectors(ro,sr);let o=this.direction.dot(oo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,e);const c=a*this.direction.dot(sr.crossVectors(Qn,sr));if(c<0)return null;const l=a*this.direction.dot(ro.cross(Qn));if(l<0||c+l>o)return null;const u=-a*Qn.dot(oo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,_,p){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,_,p)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),o=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ld,e,ud)}lookAt(e,t,n){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ei.crossVectors(n,sn),ei.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ei.crossVectors(n,sn)),ei.normalize(),rr.crossVectors(sn,ei),s[0]=ei.x,s[4]=rr.x,s[8]=sn.x,s[1]=ei.y,s[5]=rr.y,s[9]=sn.y,s[2]=ei.z,s[6]=rr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],v=n[7],x=n[11],A=n[15],b=s[0],E=s[4],T=s[8],y=s[12],S=s[1],R=s[5],I=s[9],F=s[13],L=s[2],D=s[6],U=s[10],V=s[14],Y=s[3],Z=s[7],G=s[11],B=s[15];return r[0]=o*b+a*S+c*L+l*Y,r[4]=o*E+a*R+c*D+l*Z,r[8]=o*T+a*I+c*U+l*G,r[12]=o*y+a*F+c*V+l*B,r[1]=u*b+h*S+d*L+f*Y,r[5]=u*E+h*R+d*D+f*Z,r[9]=u*T+h*I+d*U+f*G,r[13]=u*y+h*F+d*V+f*B,r[2]=g*b+_*S+p*L+m*Y,r[6]=g*E+_*R+p*D+m*Z,r[10]=g*T+_*I+p*U+m*G,r[14]=g*y+_*F+p*V+m*B,r[3]=M*b+v*S+x*L+A*Y,r[7]=M*E+v*R+x*D+A*Z,r[11]=M*T+v*I+x*U+A*G,r[15]=M*y+v*F+x*V+A*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],M=c*f-l*d,v=a*f-l*h,x=a*d-c*h,A=o*f-l*u,b=o*d-c*u,E=o*h-a*u;return t*(_*M-p*v+m*x)-n*(g*M-p*A+m*b)+s*(g*v-_*A+m*E)-r*(g*x-_*b+p*E)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],M=h*p*l-_*d*l+_*c*f-a*p*f-h*c*m+a*d*m,v=g*d*l-u*p*l-g*c*f+o*p*f+u*c*m-o*d*m,x=u*_*l-g*h*l+g*a*f-o*_*f-u*a*m+o*h*m,A=g*h*c-u*_*c-g*a*d+o*_*d+u*a*p-o*h*p,b=t*M+n*v+s*x+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=M*E,e[1]=(_*d*r-h*p*r-_*s*f+n*p*f+h*s*m-n*d*m)*E,e[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*E,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*E,e[4]=v*E,e[5]=(u*p*r-g*d*r+g*s*f-t*p*f-u*s*m+t*d*m)*E,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*E,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*E,e[8]=x*E,e[9]=(g*h*r-u*_*r-g*n*f+t*_*f+u*n*m-t*h*m)*E,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*m+t*a*m)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*E,e[12]=A*E,e[13]=(u*_*s-g*h*s+g*n*d-t*_*d-u*n*p+t*h*p)*E,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*p-t*a*p)*E,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,_=o*u,p=o*h,m=a*h,M=c*l,v=c*u,x=c*h,A=n.x,b=n.y,E=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+x)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(d+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+v)*E,s[9]=(p-M)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let r=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),a=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),xn.copy(this);const l=1/r,u=1/o,h=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Dn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Dn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Dn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Dn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zi=new H,xn=new st,ld=new H(0,0,0),ud=new H(1,1,1),ei=new H,rr=new H,sn=new H,Dc=new st,Nc=new Zn;class an{constructor(e=0,t=0,n=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class rc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hd=0;const Ic=new H,Hi=new Zn,zn=new st,or=new H,ms=new H,dd=new H,fd=new Zn,Uc=new H(1,0,0),Fc=new H(0,1,0),Oc=new H(0,0,1),kc={type:"added"},pd={type:"removed"},Vi={type:"childadded",child:null},ao={type:"childremoved",child:null};class Pt extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new H,t=new an,n=new Zn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new tt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(Uc,e)}rotateY(e){return this.rotateOnAxis(Fc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uc,e)}translateY(e){return this.translateOnAxis(Fc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?or.copy(e):or.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(ms,or,this.up):zn.lookAt(or,ms,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(zn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pd),ao.child=e,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Pt.DEFAULT_UP=new H(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new H,Hn=new H,co=new H,Vn=new H,Gi=new H,Wi=new H,Bc=new H,lo=new H,uo=new H,ho=new H,fo=new Mt,po=new Mt,mo=new Mt;class bn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),Hn.subVectors(n,t),co.subVectors(e,t);const o=Sn.dot(Sn),a=Sn.dot(Hn),c=Sn.dot(co),l=Hn.dot(Hn),u=Hn.dot(co),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fo,r.x),o.addScaledVector(po,r.y),o.addScaledVector(mo,r.z),o}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),Hn.subVectors(e,t),Sn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Gi.subVectors(s,n),Wi.subVectors(r,n),lo.subVectors(e,n);const c=Gi.dot(lo),l=Wi.dot(lo);if(c<=0&&l<=0)return t.copy(n);uo.subVectors(e,s);const u=Gi.dot(uo),h=Wi.dot(uo);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Gi,o);ho.subVectors(e,r);const f=Gi.dot(ho),g=Wi.dot(ho);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Wi,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Bc.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Bc,a);const m=1/(p+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Gi,o).addScaledVector(Wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ar={h:0,s:0,l:0};function go(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=ic(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=go(o,r,e+1/3),this.g=go(o,r,e),this.b=go(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=vu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return lt.workingToColorSpace(Bt.copy(this),e),Math.round(et(Bt.r*255,0,255))*65536+Math.round(et(Bt.g*255,0,255))*256+Math.round(et(Bt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=zt){lt.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,s=Bt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(ar);const n=Us(ti.h,ar.h,t),s=Us(ti.s,ar.s,t),r=Us(ti.l,ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ge;Ge.NAMES=vu;let md=0;class Di extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=ns,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Go,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class jn extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new H,cr=new de;let gd=0;class mn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bc&&(e.usage=this.usage),e}}class xu extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Su extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let _d=0;const un=new st,_o=new Pt,Xi=new H,rn=new ai,gs=new ai,Nt=new H;class Ct extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?Su:xu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(rn.min,gs.min),rn.expandByPoint(Nt),Nt.addVectors(rn.max,gs.max),rn.expandByPoint(Nt)):(rn.expandByPoint(gs.min),rn.expandByPoint(gs.max))}rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nt.fromBufferAttribute(a,l),c&&(Xi.fromBufferAttribute(e,l),Nt.add(Xi)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new H,c[T]=new H;const l=new H,u=new H,h=new H,d=new de,f=new de,g=new de,_=new H,p=new H;function m(T,y,S){l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[T].add(_),a[y].add(_),a[S].add(_),c[T].add(p),c[y].add(p),c[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,y=M.length;T<y;++T){const S=M[T],R=S.start,I=S.count;for(let F=R,L=R+I;F<L;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const v=new H,x=new H,A=new H,b=new H;function E(T){A.fromBufferAttribute(s,T),b.copy(A);const y=a[T];v.copy(y),v.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(b,y);const R=x.dot(c[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,R)}for(let T=0,y=M.length;T<y;++T){const S=M[T],R=S.start,I=S.count;for(let F=R,L=R+I;F<L;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,h=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new mn(d,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zc=new st,pi=new Zs,lr=new ls,Hc=new H,ur=new H,hr=new H,dr=new H,vo=new H,fr=new H,Vc=new H,pr=new H;class $e extends Pt{constructor(e=new Ct,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(vo.fromBufferAttribute(h,e),o?fr.addScaledVector(vo,u):fr.addScaledVector(vo.sub(t),u))}t.add(fr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),pi.copy(e.ray).recast(e.near),!(lr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(lr,Hc)===null||pi.origin.distanceToSquared(Hc)>(e.far-e.near)**2))&&(zc.copy(r).invert(),pi.copy(e.ray).applyMatrix4(zc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,A=v;x<A;x+=3){const b=a.getX(x),E=a.getX(x+1),T=a.getX(x+2);s=mr(this,m,e,n,l,u,h,b,E,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);s=mr(this,o,e,n,l,u,h,M,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,A=v;x<A;x+=3){const b=x,E=x+1,T=x+2;s=mr(this,m,e,n,l,u,h,b,E,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=p,v=p+1,x=p+2;s=mr(this,o,e,n,l,u,h,M,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function vd(i,e,t,n,s,r,o,a){let c;if(e.side===Yt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===oi,a),c===null)return null;pr.copy(a),pr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(pr);return l<t.near||l>t.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ur),i.getVertexPosition(c,hr),i.getVertexPosition(l,dr);const u=vd(i,e,t,n,ur,hr,dr,Vc);if(u){const h=new H;bn.getBarycoord(Vc,ur,hr,dr,h),s&&(u.uv=bn.getInterpolatedAttribute(s,a,c,l,h,new de)),r&&(u.uv1=bn.getInterpolatedAttribute(r,a,c,l,h,new de)),o&&(u.normal=bn.getInterpolatedAttribute(o,a,c,l,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new H,materialIndex:0};bn.getNormal(ur,hr,dr,d.normal),u.face=d,u.barycoord=h}return u}class ci extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function g(_,p,m,M,v,x,A,b,E,T,y){const S=x/E,R=A/T,I=x/2,F=A/2,L=b/2,D=E+1,U=T+1;let V=0,Y=0;const Z=new H;for(let G=0;G<U;G++){const B=G*R-F;for(let z=0;z<D;z++){const ee=z*S-I;Z[_]=ee*M,Z[p]=B*v,Z[m]=L,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[p]=0,Z[m]=b>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(z/E),h.push(1-G/T),V+=1}}for(let G=0;G<T;G++)for(let B=0;B<E;B++){const z=d+B+D*G,ee=d+B+D*(G+1),ve=d+(B+1)+D*(G+1),X=d+(B+1)+D*G;c.push(z,ee,X),c.push(ee,ve,X),Y+=6}a.addGroup(f,Y,y),f+=Y,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function as(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=as(i[t]);for(const s in n)e[s]=n[s]}return e}function xd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const yu={clone:as,merge:qt};var Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Au extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new H,Gc=new de,Wc=new de;class $t extends Au{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Gc,Wc),t.subVectors(Wc,Gc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qi=-90,Yi=1;class yd extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $t(qi,Yi,e,t);s.layers=this.layers,this.add(s);const r=new $t(qi,Yi,e,t);r.layers=this.layers,this.add(r);const o=new $t(qi,Yi,e,t);o.layers=this.layers,this.add(o);const a=new $t(qi,Yi,e,t);a.layers=this.layers,this.add(a);const c=new $t(qi,Yi,e,t);c.layers=this.layers,this.add(c);const l=new $t(qi,Yi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bu extends Ft{constructor(e=[],t=Ti,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wu extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Wn});r.uniforms.tEquirect.value=t;const o=new $e(s,r),a=t.minFilter;return t.minFilter===Ai&&(t.minFilter=It),new yd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class si extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ad={type:"move"};class xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ad)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Tu extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class oc extends Ft{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ut,u=Ut,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xc extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zi=new st,qc=new st,gr=[],Yc=new ai,bd=new st,_s=new $e,vs=new ls;class Eu extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Yc.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Yc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),vs.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),qc.multiplyMatrices(n,Zi),_s.matrixWorld=qc,_s.raycast(e,gr);for(let o=0,a=gr.length;o<a;o++){const c=gr[o];c.instanceId=r,c.object=this,t.push(c)}gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(s*this.count),s,this.count,Ka,wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const So=new H,wd=new H,Td=new tt;class Pn{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=So.subVectors(n,t).cross(wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(So),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Td.getNormalMatrix(e),s=this.coplanarPoint(So).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new ls,Ed=new de(.5,.5),_r=new H;class ac{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],M=r[12],v=r[13],x=r[14],A=r[15];if(s[0].setComponents(l-o,f-u,m-g,A-M).normalize(),s[1].setComponents(l+o,f+u,m+g,A+M).normalize(),s[2].setComponents(l+a,f+h,m+_,A+v).normalize(),s[3].setComponents(l-a,f-h,m-_,A-v).normalize(),n)s[4].setComponents(c,d,p,x).normalize(),s[5].setComponents(l-c,f-d,m-p,A-x).normalize();else if(s[4].setComponents(l-c,f-d,m-p,A-x).normalize(),t===Dn)s[5].setComponents(l+c,f+d,m+p,A+x).normalize();else if(t===kr)s[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);const t=Ed.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(_r.x=s.normal.x>0?e.max.x:e.min.x,_r.y=s.normal.y>0?e.max.y:e.min.y,_r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cd extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zc=new st,Na=new Zs,vr=new ls,xr=new H;class Rd extends Pt{constructor(e=new Ct,t=new Cd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;Zc.copy(s).invert(),Na.copy(e.ray).applyMatrix4(Zc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=l.getX(g);xr.fromBufferAttribute(h,p),jc(xr,p,c,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)xr.fromBufferAttribute(h,g),jc(xr,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function jc(i,e,t,n,s,r,o){const a=Na.distanceSqToPoint(i);if(a<t){const c=new H;Na.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ci extends Ft{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gs extends Ft{constructor(e,t,n=Un,s,r,o,a=Ut,c=Ut,l,u=Yn,h=1){if(u!==Yn&&u!==bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Pd extends Gs{constructor(e,t=Un,n=Ti,s,r,o=Ut,a=Ut,c,l=Yn){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Cu extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class cc extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function M(){const x=new H,A=new H;let b=0;const E=(t-e)/n;for(let T=0;T<=r;T++){const y=[],S=T/r,R=S*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,L=F*c+a,D=Math.sin(L),U=Math.cos(L);A.x=R*D,A.y=-S*n+p,A.z=R*U,h.push(A.x,A.y,A.z),x.set(D,E,U).normalize(),d.push(x.x,x.y,x.z),f.push(F,1-S),y.push(g++)}_.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){const S=_[y][T],R=_[y+1][T],I=_[y+1][T+1],F=_[y][T+1];(e>0||y!==0)&&(u.push(S,R,F),b+=3),(t>0||y!==r-1)&&(u.push(R,I,F),b+=3)}l.addGroup(m,b,0),m+=b}function v(x){const A=g,b=new de,E=new H;let T=0;const y=x===!0?e:t,S=x===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),g++;const R=g;for(let I=0;I<=s;I++){const L=I/s*c+a,D=Math.cos(L),U=Math.sin(L);E.x=y*U,E.y=p*S,E.z=y*D,h.push(E.x,E.y,E.z),d.push(0,S,0),b.x=D*.5+.5,b.y=U*.5*S+.5,f.push(b.x,b.y),g++}for(let I=0;I<s;I++){const F=A+I,L=R+I;x===!0?u.push(L,L+1,F):u.push(L+1,L,F),T+=3}l.addGroup(m,T,x===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new de:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,s=[],r=[],o=[],a=new H,c=new st;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class lc extends On{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ld extends lc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function uc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Sr=new H,Mo=new uc,yo=new uc,Ao=new uc;class Ru extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),l=Sr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Mo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,p),yo.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,p),Ao.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Mo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),yo.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Ao.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Mo.calc(c),yo.calc(c),Ao.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Dd(i,e){const t=1-i;return t*t*e}function Nd(i,e){return 2*(1-i)*i*e}function Id(i,e){return i*i*e}function Fs(i,e,t,n){return Dd(i,e)+Nd(i,t)+Id(i,n)}function Ud(i,e){const t=1-i;return t*t*t*e}function Fd(i,e){const t=1-i;return 3*t*t*i*e}function Od(i,e){return 3*(1-i)*i*i*e}function kd(i,e){return i*i*i*e}function Os(i,e,t,n,s){return Ud(i,e)+Fd(i,t)+Od(i,n)+kd(i,s)}class Pu extends On{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,s.x,r.x,o.x,a.x),Os(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bd extends On{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,s.x,r.x,o.x,a.x),Os(e,s.y,r.y,o.y,a.y),Os(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lu extends On{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zd extends On{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Du extends On{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fs(e,s.x,r.x,o.x),Fs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hd extends On{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fs(e,s.x,r.x,o.x),Fs(e,s.y,r.y,o.y),Fs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nu extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Kc(a,c.x,l.x,u.x,h.x),Kc(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var Ia=Object.freeze({__proto__:null,ArcCurve:Ld,CatmullRomCurve3:Ru,CubicBezierCurve:Pu,CubicBezierCurve3:Bd,EllipseCurve:lc,LineCurve:Lu,LineCurve3:zd,QuadraticBezierCurve:Du,QuadraticBezierCurve3:Hd,SplineCurve:Nu});class Vd extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ia[s.type]().fromJSON(s))}return this}}class Ua extends Vd{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Lu(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Du(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Pu(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Nu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new lc(e,t,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ws extends Ua{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ua().fromJSON(s))}return this}}function Gd(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Iu(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Zd(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Xs(r,o,t,a,c,l,0),o}function Iu(i,e,t,n,s){let r;if(s===of(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Jc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Jc(o/n|0,i[o],i[o+1],r);return r&&cs(r,r.next)&&(Ys(r),r=r.next),r}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(cs(t,t.next)||At(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Qd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Xd(i,n,s,r):Wd(i)){e.push(c.i,i.i,l.i),Ys(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=qd(Ri(i),e),Xs(i,e,t,n,s,r,2)):o===2&&Yd(i,e,t,n,s,r):Xs(Ri(i),e,t,n,s,r,1);break}}}function Wd(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Rs(s,a,r,c,o,l,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xd(i,e,t,n){const s=i.prev,r=i,o=i.next;if(At(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),_=Math.max(a,c,l),p=Math.max(u,h,d),m=Fa(f,g,e,t,n),M=Fa(_,p,e,t,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Rs(a,u,c,h,l,d,v.x,v.y)&&At(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Rs(a,u,c,h,l,d,x.x,x.y)&&At(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Rs(a,u,c,h,l,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Rs(a,u,c,h,l,d,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qd(i,e){let t=i;do{const n=t.prev,s=t.next.next;!cs(n,s)&&Fu(n,t,t.next,s)&&qs(n,s)&&qs(s,n)&&(e.push(n.i,t.i,s.i),Ys(t),Ys(t.next),t=i=s),t=t.next}while(t!==i);return Ri(t)}function Yd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nf(o,a)){let c=Ou(o,a);o=Ri(o,o.next),c=Ri(c,c.next),Xs(o,e,t,n,s,r,0),Xs(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zd(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Iu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(tf(l))}s.sort(jd);for(let r=0;r<s.length;r++)t=Kd(s[r],t);return t}function jd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kd(i,e){const t=Jd(i,e);if(!t)return e;const n=Ou(t,i);return Ri(n,n.next),Ri(t,t.next)}function Jd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(cs(i,t))return t;do{if(cs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Uu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);qs(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&$d(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function $d(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function Qd(i,e,t,n){let s=i;do s.z===0&&(s.z=Fa(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Fa(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Rs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Uu(i,e,t,n,s,r,o,a)}function nf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sf(i,e)&&(qs(i,e)&&qs(e,i)&&rf(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||cs(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function cs(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){const s=yr(At(i,e,t)),r=yr(At(i,e,n)),o=yr(At(t,n,i)),a=yr(At(t,n,e));return!!(s!==r&&o!==a||s===0&&Mr(i,t,e)||r===0&&Mr(i,n,e)||o===0&&Mr(t,i,n)||a===0&&Mr(t,e,n))}function Mr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yr(i){return i>0?1:i<0?-1:0}function sf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qs(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function rf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ou(i,e){const t=Oa(i.i,i.x,i.y),n=Oa(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jc(i,e,t,n){const s=Oa(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oa(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class af{static triangulate(e,t,n=2){return Gd(e,t,n)}}class pn{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return pn.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];$c(e),Qc(n,e);let o=e.length;t.forEach($c);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Qc(n,t[c]);const a=af.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function $c(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Br extends Ct{constructor(e=new Ws([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:cf;let v,x=!1,A,b,E,T;if(m){v=m.getSpacedPoints(u),x=!0,d=!1;const ie=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,ie),b=new H,E=new H,T=new H}d||(p=0,f=0,g=0,_=0);const y=a.extractPoints(l);let S=y.shape;const R=y.holes;if(!pn.isClockWise(S)){S=S.reverse();for(let ie=0,le=R.length;ie<le;ie++){const ae=R[ie];pn.isClockWise(ae)&&(R[ie]=ae.reverse())}}function F(ie){const ae=10000000000000001e-36;let ye=ie[0];for(let N=1;N<=ie.length;N++){const re=N%ie.length,xe=ie[re],Re=xe.x-ye.x,fe=xe.y-ye.y,P=Re*Re+fe*fe,w=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(ye.x),Math.abs(ye.y)),k=ae*w*w;if(P<=k){ie.splice(re,1),N--;continue}ye=xe}}F(S),R.forEach(F);const L=R.length,D=S;for(let ie=0;ie<L;ie++){const le=R[ie];S=S.concat(le)}function U(ie,le,ae){return le||at("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(le,ae)}const V=S.length;function Y(ie,le,ae){let ye,N,re;const xe=ie.x-le.x,Re=ie.y-le.y,fe=ae.x-ie.x,P=ae.y-ie.y,w=xe*xe+Re*Re,k=xe*P-Re*fe;if(Math.abs(k)>Number.EPSILON){const te=Math.sqrt(w),ue=Math.sqrt(fe*fe+P*P),ne=le.x-Re/te,Fe=le.y+xe/te,ge=ae.x-P/ue,he=ae.y+fe/ue,Xe=((ge-ne)*P-(he-Fe)*fe)/(xe*P-Re*fe);ye=ne+xe*Xe-ie.x,N=Fe+Re*Xe-ie.y;const _e=ye*ye+N*N;if(_e<=2)return new de(ye,N);re=Math.sqrt(_e/2)}else{let te=!1;xe>Number.EPSILON?fe>Number.EPSILON&&(te=!0):xe<-Number.EPSILON?fe<-Number.EPSILON&&(te=!0):Math.sign(Re)===Math.sign(P)&&(te=!0),te?(ye=-Re,N=xe,re=Math.sqrt(w)):(ye=xe,N=Re,re=Math.sqrt(w/2))}return new de(ye/re,N/re)}const Z=[];for(let ie=0,le=D.length,ae=le-1,ye=ie+1;ie<le;ie++,ae++,ye++)ae===le&&(ae=0),ye===le&&(ye=0),Z[ie]=Y(D[ie],D[ae],D[ye]);const G=[];let B,z=Z.concat();for(let ie=0,le=L;ie<le;ie++){const ae=R[ie];B=[];for(let ye=0,N=ae.length,re=N-1,xe=ye+1;ye<N;ye++,re++,xe++)re===N&&(re=0),xe===N&&(xe=0),B[ye]=Y(ae[ye],ae[re],ae[xe]);G.push(B),z=z.concat(B)}let ee;if(p===0)ee=pn.triangulateShape(D,R);else{const ie=[],le=[];for(let ae=0;ae<p;ae++){const ye=ae/p,N=f*Math.cos(ye*Math.PI/2),re=g*Math.sin(ye*Math.PI/2)+_;for(let xe=0,Re=D.length;xe<Re;xe++){const fe=U(D[xe],Z[xe],re);oe(fe.x,fe.y,-N),ye===0&&ie.push(fe)}for(let xe=0,Re=L;xe<Re;xe++){const fe=R[xe];B=G[xe];const P=[];for(let w=0,k=fe.length;w<k;w++){const te=U(fe[w],B[w],re);oe(te.x,te.y,-N),ye===0&&P.push(te)}ye===0&&le.push(P)}}ee=pn.triangulateShape(ie,le)}const ve=ee.length,X=g+_;for(let ie=0;ie<V;ie++){const le=d?U(S[ie],z[ie],X):S[ie];x?(E.copy(A.normals[0]).multiplyScalar(le.x),b.copy(A.binormals[0]).multiplyScalar(le.y),T.copy(v[0]).add(E).add(b),oe(T.x,T.y,T.z)):oe(le.x,le.y,0)}for(let ie=1;ie<=u;ie++)for(let le=0;le<V;le++){const ae=d?U(S[le],z[le],X):S[le];x?(E.copy(A.normals[ie]).multiplyScalar(ae.x),b.copy(A.binormals[ie]).multiplyScalar(ae.y),T.copy(v[ie]).add(E).add(b),oe(T.x,T.y,T.z)):oe(ae.x,ae.y,h/u*ie)}for(let ie=p-1;ie>=0;ie--){const le=ie/p,ae=f*Math.cos(le*Math.PI/2),ye=g*Math.sin(le*Math.PI/2)+_;for(let N=0,re=D.length;N<re;N++){const xe=U(D[N],Z[N],ye);oe(xe.x,xe.y,h+ae)}for(let N=0,re=R.length;N<re;N++){const xe=R[N];B=G[N];for(let Re=0,fe=xe.length;Re<fe;Re++){const P=U(xe[Re],B[Re],ye);x?oe(P.x,P.y+v[u-1].y,v[u-1].x+ae):oe(P.x,P.y,h+ae)}}}O(),j();function O(){const ie=s.length/3;if(d){let le=0,ae=V*le;for(let ye=0;ye<ve;ye++){const N=ee[ye];se(N[2]+ae,N[1]+ae,N[0]+ae)}le=u+p*2,ae=V*le;for(let ye=0;ye<ve;ye++){const N=ee[ye];se(N[0]+ae,N[1]+ae,N[2]+ae)}}else{for(let le=0;le<ve;le++){const ae=ee[le];se(ae[2],ae[1],ae[0])}for(let le=0;le<ve;le++){const ae=ee[le];se(ae[0]+V*u,ae[1]+V*u,ae[2]+V*u)}}n.addGroup(ie,s.length/3-ie,0)}function j(){const ie=s.length/3;let le=0;ce(D,le),le+=D.length;for(let ae=0,ye=R.length;ae<ye;ae++){const N=R[ae];ce(N,le),le+=N.length}n.addGroup(ie,s.length/3-ie,1)}function ce(ie,le){let ae=ie.length;for(;--ae>=0;){const ye=ae;let N=ae-1;N<0&&(N=ie.length-1);for(let re=0,xe=u+p*2;re<xe;re++){const Re=V*re,fe=V*(re+1),P=le+ye+Re,w=le+N+Re,k=le+N+fe,te=le+ye+fe;Ee(P,w,k,te)}}}function oe(ie,le,ae){c.push(ie),c.push(le),c.push(ae)}function se(ie,le,ae){We(ie),We(le),We(ae);const ye=s.length/3,N=M.generateTopUV(n,s,ye-3,ye-2,ye-1);He(N[0]),He(N[1]),He(N[2])}function Ee(ie,le,ae,ye){We(ie),We(le),We(ye),We(le),We(ae),We(ye);const N=s.length/3,re=M.generateSideWallUV(n,s,N-6,N-3,N-2,N-1);He(re[0]),He(re[1]),He(re[3]),He(re[1]),He(re[2]),He(re[3])}function We(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function He(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ia[s.type]().fromJSON(s)),new Br(n,e.options)}}const cf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new de(r,o),new de(a,c),new de(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new de(o,1-c),new de(l,1-h),new de(d,1-g),new de(_,1-m)]:[new de(a,1-c),new de(u,1-h),new de(f,1-g),new de(p,1-m)]}};function lf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zr extends Ct{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new H,d=new de,f=new H,g=new H,_=new H;let p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){const v=n+M*u*s,x=Math.sin(v),A=Math.cos(v);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*A,o.push(h.x,h.y,h.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);const E=c[3*b+0]*x,T=c[3*b+1],y=c[3*b+0]*A;l.push(E,T,y)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){const x=v+M*e.length,A=x,b=x+e.length,E=x+e.length+1,T=x+1;r.push(A,b,T),r.push(E,T,b)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.points,e.segments,e.phiStart,e.phiLength)}}class Vt extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const M=m*d-o;for(let v=0;v<l;v++){const x=v*h-r;g.push(x,-M,0),_.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,x=M+l*(m+1),A=M+1+l*(m+1),b=M+1+l*m;f.push(v,x,b),f.push(x,A,b)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.widthSegments,e.heightSegments)}}class hc extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=e;const d=(t-e)/s,f=new H,g=new de;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const M=m+p,v=M,x=M+n+1,A=M+n+2,b=M+1;a.push(v,x,b),a.push(x,A,b)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dc extends Ct{constructor(e=new Ws([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function l(u){const h=s.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;pn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const M=g[p];pn.isClockWise(M)===!0&&(g[p]=M.reverse())}const _=pn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){const M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=_.length;p<m;p++){const M=_[p],v=M[0]+h,x=M[1]+h,A=M[2]+h;n.push(v,x,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return uf(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new dc(n,e.curveSegments)}}function uf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class hf extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fn extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ka extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class df extends Di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ff extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pf extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class mf{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const gf=new mf;class fc{constructor(e){this.manager=e!==void 0?e:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}fc.DEFAULT_MATERIAL_NAME="__DEFAULT";const ji=new WeakMap;class _f extends fc{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=bo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ji.get(o);h===void 0&&(h=[],ji.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=zs("img");function c(){u(),t&&t(this);const h=ji.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}ji.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),bo.remove(`image:${e}`);const d=ji.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}ji.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class vf extends fc{constructor(e){super(e)}load(e,t,n,s){const r=new Ft,o=new _f(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Xr extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class xf extends Xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const wo=new st,el=new H,tl=new H;class ku{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ac,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;el.setFromMatrixPosition(e.matrixWorld),t.position.copy(el),tl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tl),t.updateMatrixWorld(),wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Sf extends ku{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}}class Mf extends Xr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class pc extends Au{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yf extends ku{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Af extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new yf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class bf extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const nl=new st;class Bu{constructor(e,t,n=0,s=1/0){this.ray=new Zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nl),this}intersectObject(e,t=!0,n=[]){return Ba(e,this,n,t),n.sort(il),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ba(e[s],this,n,t);return n.sort(il),n}}function il(i,e){return i.distance-e.distance}function Ba(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ba(r[o],e,t,!0)}}class Hr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wf extends Pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ke("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function sl(i,e,t,n){const s=Tf(n);switch(t){case pu:return i*e;case Ka:return i*e/s.components*s.byteLength;case Ja:return i*e/s.components*s.byteLength;case os:return i*e*2/s.components*s.byteLength;case $a:return i*e*2/s.components*s.byteLength;case mu:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Qa:return i*e*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:case sa:return Math.max(i,16)*Math.max(e,8)/4;case ta:case ia:return Math.max(i,8)*Math.max(e,8)/2;case ra:case oa:case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ta:case Ea:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ra:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case Da:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tf(i){switch(i){case on:case uu:return{byteLength:1,components:1};case ks:case hu:case Fn:return{byteLength:2,components:1};case Za:case ja:return{byteLength:2,components:4};case Un:case Ya:case wn:return{byteLength:4,components:1};case du:case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);function zu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ef(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jf=`#define PI 3.141592653589793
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
} // validated`,$f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qf=`vec3 transformedNormal = objectNormal;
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
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Tp=`uniform sampler2D dfgLUT;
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
}`,Ep=`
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d1=`float getShadowMask() {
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
}`,f1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
}`,U1=`#define DISTANCE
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
}`,F1=`#define DISTANCE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`uniform float scale;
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
}`,z1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,V1=`uniform vec3 diffuse;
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
}`,G1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define MATCAP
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define NORMAL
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
}`,Z1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,K1=`#define PHONG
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
}`,J1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,em=`#define TOON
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
}`,tm=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Cf,alphahash_pars_fragment:Rf,alphamap_fragment:Pf,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Nf,aomap_fragment:If,aomap_pars_fragment:Uf,batching_pars_vertex:Ff,batching_vertex:Of,begin_vertex:kf,beginnormal_vertex:Bf,bsdfs:zf,iridescence_fragment:Hf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:jf,color_vertex:Kf,common:Jf,cube_uv_reflection_fragment:$f,defaultnormal_vertex:Qf,displacementmap_pars_vertex:ep,displacementmap_vertex:tp,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:op,envmap_common_pars_fragment:ap,envmap_pars_fragment:cp,envmap_pars_vertex:lp,envmap_physical_pars_fragment:Sp,envmap_vertex:up,fog_vertex:hp,fog_pars_vertex:dp,fog_fragment:fp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:vp,lights_pars_begin:xp,lights_toon_fragment:Mp,lights_toon_pars_fragment:yp,lights_phong_fragment:Ap,lights_phong_pars_fragment:bp,lights_physical_fragment:wp,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ep,lights_fragment_maps:Cp,lights_fragment_end:Rp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:Ip,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Op,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:zp,morphcolor_vertex:Hp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:Zp,normal_vertex:jp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:e1,opaque_fragment:t1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:s1,dithering_fragment:r1,dithering_pars_fragment:o1,roughnessmap_fragment:a1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:u1,shadowmap_vertex:h1,shadowmask_pars_fragment:d1,skinbase_vertex:f1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:g1,specularmap_fragment:_1,specularmap_pars_fragment:v1,tonemapping_fragment:x1,tonemapping_pars_fragment:S1,transmission_fragment:M1,transmission_pars_fragment:y1,uv_pars_fragment:A1,uv_pars_vertex:b1,uv_vertex:w1,worldpos_vertex:T1,background_vert:E1,background_frag:C1,backgroundCube_vert:R1,backgroundCube_frag:P1,cube_vert:L1,cube_frag:D1,depth_vert:N1,depth_frag:I1,distance_vert:U1,distance_frag:F1,equirect_vert:O1,equirect_frag:k1,linedashed_vert:B1,linedashed_frag:z1,meshbasic_vert:H1,meshbasic_frag:V1,meshlambert_vert:G1,meshlambert_frag:W1,meshmatcap_vert:X1,meshmatcap_frag:q1,meshnormal_vert:Y1,meshnormal_frag:Z1,meshphong_vert:j1,meshphong_frag:K1,meshphysical_vert:J1,meshphysical_frag:$1,meshtoon_vert:Q1,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:om},De={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ln={basic:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:qt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:qt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:qt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:qt([De.points,De.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:qt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:qt([De.common,De.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:qt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:qt([De.sprite,De.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:qt([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:qt([De.lights,De.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ln.physical={uniforms:qt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Ar={r:0,b:0,g:0},gi=new an,am=new st;function cm(i,e,t,n,s,r,o){const a=new Ge(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const A=g(v);A===null?m(a,c):A&&A.isColor&&(m(A,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===Wr)?(u===void 0&&(u=new $e(new ci(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:as(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gi.copy(x.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(gi)),u.material.toneMapped=lt.getTransfer(A.colorSpace)!==pt,(h!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new $e(new Vt(2,2),new Zt({name:"BackgroundMaterial",uniforms:as(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=lt.getTransfer(A.colorSpace)!==pt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(Ar,Mu(i)),n.buffers.color.setClear(Ar.r,Ar.g,Ar.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p,dispose:M}}function lm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,R,I,F,L){let D=!1;const U=h(F,I,R);r!==U&&(r=U,l(r.object)),D=f(S,F,I,L),D&&g(S,F,I,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(S,R,I,F),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,R,I){const F=I.wireframe===!0;let L=n[S.id];L===void 0&&(L={},n[S.id]=L);let D=L[R.id];D===void 0&&(D={},L[R.id]=D);let U=D[F];return U===void 0&&(U=d(c()),D[F]=U),U}function d(S){const R=[],I=[],F=[];for(let L=0;L<t;L++)R[L]=0,I[L]=0,F[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:F,object:S,attributes:{},index:null}}function f(S,R,I,F){const L=r.attributes,D=R.attributes;let U=0;const V=I.getAttributes();for(const Y in V)if(V[Y].location>=0){const G=L[Y];let B=D[Y];if(B===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(B=S.instanceColor)),G===void 0||G.attribute!==B||B&&G.data!==B.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function g(S,R,I,F){const L={},D=R.attributes;let U=0;const V=I.getAttributes();for(const Y in V)if(V[Y].location>=0){let G=D[Y];G===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));const B={};B.attribute=G,G&&G.data&&(B.data=G.data),L[Y]=B,U++}r.attributes=L,r.attributesNum=U,r.index=F}function _(){const S=r.newAttributes;for(let R=0,I=S.length;R<I;R++)S[R]=0}function p(S){m(S,0)}function m(S,R){const I=r.newAttributes,F=r.enabledAttributes,L=r.attributeDivisors;I[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),L[S]!==R&&(i.vertexAttribDivisor(S,R),L[S]=R)}function M(){const S=r.newAttributes,R=r.enabledAttributes;for(let I=0,F=R.length;I<F;I++)R[I]!==S[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function v(S,R,I,F,L,D,U){U===!0?i.vertexAttribIPointer(S,R,I,L,D):i.vertexAttribPointer(S,R,I,F,L,D)}function x(S,R,I,F){_();const L=F.attributes,D=I.getAttributes(),U=R.defaultAttributeValues;for(const V in D){const Y=D[V];if(Y.location>=0){let Z=L[V];if(Z===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){const G=Z.normalized,B=Z.itemSize,z=e.get(Z);if(z===void 0)continue;const ee=z.buffer,ve=z.type,X=z.bytesPerElement,O=ve===i.INT||ve===i.UNSIGNED_INT||Z.gpuType===Ya;if(Z.isInterleavedBufferAttribute){const j=Z.data,ce=j.stride,oe=Z.offset;if(j.isInstancedInterleavedBuffer){for(let se=0;se<Y.locationSize;se++)m(Y.location+se,j.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<Y.locationSize;se++)p(Y.location+se);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let se=0;se<Y.locationSize;se++)v(Y.location+se,B/Y.locationSize,ve,G,ce*X,(oe+B/Y.locationSize*se)*X,O)}else{if(Z.isInstancedBufferAttribute){for(let j=0;j<Y.locationSize;j++)m(Y.location+j,Z.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let j=0;j<Y.locationSize;j++)p(Y.location+j);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let j=0;j<Y.locationSize;j++)v(Y.location+j,B/Y.locationSize,ve,G,B*X,B/Y.locationSize*j*X,O)}}else if(U!==void 0){const G=U[V];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(Y.location,G);break;case 3:i.vertexAttrib3fv(Y.location,G);break;case 4:i.vertexAttrib4fv(Y.location,G);break;default:i.vertexAttrib1fv(Y.location,G)}}}}M()}function A(){T();for(const S in n){const R=n[S];for(const I in R){const F=R[I];for(const L in F)u(F[L].object),delete F[L];delete R[I]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const I in R){const F=R[I];for(const L in F)u(F[L].object),delete F[L];delete R[I]}delete n[S.id]}function E(S){for(const R in n){const I=n[R];if(I[S.id]===void 0)continue;const F=I[S.id];for(const L in F)u(F[L].object),delete F[L];delete I[S.id]}}function T(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function um(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Tn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const T=E===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==on&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==wn&&!T)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,maxSamples:A,samples:b}}function dm(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Pn,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{const M=r?0:n,v=M*4;let x=m.clippingState||null;c.value=x,x=u(g,d,v,f);for(let A=0;A!==v;++A)x[A]=t[A];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function fm(i){let e=new WeakMap;function t(o,a){return a===Jo?o.mapping=Ti:a===$o&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Jo||a===$o)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new wu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ri=4,rl=[.125,.215,.35,.446,.526,.582],Mi=20,pm=256,xs=new pc,ol=new Ge;let To=null,Eo=0,Co=0,Ro=!1;const mm=new H;class za{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=mm}=r;To=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(To,Eo,Co),this._renderer.xr.enabled=Ro,e.scissorTest=!1,Ki(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ti||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),To=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:Fn,format:Tn,colorSpace:Ei,depthBuffer:!1},s=al(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=al(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=gm(r)),this._blurMaterial=vm(r,e,t),this._ggxMaterial=_m(r,e,t)}return s}_compileMaterial(e){const t=new $e(new Ct,e);this._renderer.compile(t,xs)}_sceneToCubeUV(e,t,n,s,r){const c=new $t(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(ol),h.toneMapping=In,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new ci,new jn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let m=!1;const M=e.background;M?M.isColor&&(p.color.copy(M),e.background=null,m=!0):(p.color.copy(ol),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));const A=this._cubeSize;Ki(s,x*A,v>2?A:0,A,A),h.setRenderTarget(s),m&&h.render(_,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ti||e.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ki(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=0+l*1.25,f=h*d,{_lodMax:g}=this,_=this._sizeLods[n],p=3*_*(n>g-ri?n-g+ri:0),m=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Ki(r,p,m,3*_,2*_),s.setRenderTarget(r),s.render(a,xs),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Ki(e,p,m,3*_,2*_),s.setRenderTarget(e),s.render(a,xs)}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&at("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=l;const d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):Mi;p>Mi&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mi}`);const m=[];let M=0;for(let E=0;E<Mi;++E){const T=E/_,y=Math.exp(-T*T/2);m.push(y),E===0?M+=y:E<p&&(M+=2*y)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const x=this._sizeLods[s],A=3*x*(s>v-ri?s-v+ri:0),b=4*(this._cubeSize-x);Ki(t,A,b,3*x,2*x),c.setRenderTarget(t),c.render(h,xs)}}function gm(i){const e=[],t=[],n=[];let s=i;const r=i-ri+1+rl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ri?c=rl[o-i+ri-1]:o===0&&(c=0),t.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*f),v=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,T=b>2?0:-1,y=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];M.set(y,_*g*b),v.set(d,p*g*b);const S=[b,b,b,b,b,b];x.set(S,m*g*b)}const A=new Ct;A.setAttribute("position",new mn(M,_)),A.setAttribute("uv",new mn(v,p)),A.setAttribute("faceIndex",new mn(x,m)),n.push(new $e(A,null)),s>ri&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function al(i,e,t){const n=new En(i,e,t);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ki(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _m(i,e,t){return new Zt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:pm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:qr(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function vm(i,e,t){const n=new Float32Array(Mi),s=new H(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qr(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function cl(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qr(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ll(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qr(),fragmentShader:`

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
	`}function xm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Jo||c===$o,u=c===Ti||c===rs;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new za(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new za(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,e,t,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){const A=M[v+0],b=M[v+1],E=M[v+2];d.push(A,b,b,E,E,A)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const A=v+0,b=v+1,E=v+2;d.push(A,b,b,E,E,A)}}else return;const p=new(gu(d)?Su:xu)(d,1);p.version=_;const m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function ym(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function h(d,f,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*_[M];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Am(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,e,t){const n=new WeakMap,s=new Mt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*A*4*h),E=new _u(b,x,A,h);E.type=wn,E.needsUpdate=!0;const T=v*4;for(let S=0;S<h;S++){const R=p[S],I=m[S],F=M[S],L=x*A*4*S;for(let D=0;D<R.count;D++){const U=D*T;f===!0&&(s.fromBufferAttribute(R,D),b[L+U+0]=s.x,b[L+U+1]=s.y,b[L+U+2]=s.z,b[L+U+3]=0),g===!0&&(s.fromBufferAttribute(I,D),b[L+U+4]=s.x,b[L+U+5]=s.y,b[L+U+6]=s.z,b[L+U+7]=0),_===!0&&(s.fromBufferAttribute(F,D),b[L+U+8]=s.x,b[L+U+9]=s.y,b[L+U+10]=s.z,b[L+U+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new de(x,A)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wm(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Tm={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[qa]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[cu]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function Em(i,e,t,n,s){const r=new En(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new En(e,t,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),a=new Ct;a.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new rt([0,2,0,0,2,0],2));const c=new hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new $e(a,c),u=new pc(-1,1,1,-1,0,1);let h=null,d=null,f=!1,g,_=null,p=[],m=!1;this.setSize=function(M,v){r.setSize(M,v),o.setSize(M,v);for(let x=0;x<p.length;x++){const A=p[x];A.setSize&&A.setSize(M,v)}},this.setEffects=function(M){p=M,m=p.length>0&&p[0].isRenderPass===!0;const v=r.width,x=r.height;for(let A=0;A<p.length;A++){const b=p[A];b.setSize&&b.setSize(v,x)}},this.begin=function(M,v){if(f||M.toneMapping===In&&p.length===0)return!1;if(_=v,v!==null){const x=v.width,A=v.height;(r.width!==x||r.height!==A)&&this.setSize(x,A)}return m===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=In,!0},this.hasRenderPass=function(){return m},this.end=function(M,v){M.toneMapping=g,f=!0;let x=r,A=o;for(let b=0;b<p.length;b++){const E=p[b];if(E.enabled!==!1&&(E.render(M,A,x,v),E.needsSwap!==!1)){const T=x;x=A,A=T}}if(h!==M.outputColorSpace||d!==M.toneMapping){h=M.outputColorSpace,d=M.toneMapping,c.defines={},lt.getTransfer(h)===pt&&(c.defines.SRGB_TRANSFER="");const b=Tm[d];b&&(c.defines[b]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(_),M.render(l,u),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),c.dispose()}}const Hu=new Ft,Ha=new Gs(1,1),Vu=new _u,Gu=new ad,Wu=new bu,ul=[],hl=[],dl=new Float32Array(16),fl=new Float32Array(9),pl=new Float32Array(4);function us(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ul[s];if(r===void 0&&(r=new Float32Array(s),ul[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yr(i,e){let t=hl[e];t===void 0&&(t=new Int32Array(e),hl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function Dm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;pl.set(n),i.uniformMatrix2fv(this.addr,!1,pl),Dt(t,n)}}function Nm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;fl.set(n),i.uniformMatrix3fv(this.addr,!1,fl),Dt(t,n)}}function Im(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;dl.set(n),i.uniformMatrix4fv(this.addr,!1,dl),Dt(t,n)}}function Um(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Bm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Gm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ha.compareFunction=t.isReversedDepthBuffer()?nc:tc,r=Ha):r=Hu,t.setTexture2D(e||r,s)}function Wm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gu,s)}function Xm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wu,s)}function qm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vu,s)}function Ym(i){switch(i){case 5126:return Cm;case 35664:return Rm;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Nm;case 35676:return Im;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return km;case 5125:return Bm;case 36294:return zm;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Zm(i,e){i.uniform1fv(this.addr,e)}function jm(i,e){const t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function Km(i,e){const t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function Jm(i,e){const t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function $m(i,e){const t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qm(i,e){const t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e0(i,e){const t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t0(i,e){i.uniform1iv(this.addr,e)}function n0(i,e){i.uniform2iv(this.addr,e)}function i0(i,e){i.uniform3iv(this.addr,e)}function s0(i,e){i.uniform4iv(this.addr,e)}function r0(i,e){i.uniform1uiv(this.addr,e)}function o0(i,e){i.uniform2uiv(this.addr,e)}function a0(i,e){i.uniform3uiv(this.addr,e)}function c0(i,e){i.uniform4uiv(this.addr,e)}function l0(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ha:o=Hu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function u0(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gu,r[o])}function h0(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wu,r[o])}function d0(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vu,r[o])}function f0(i){switch(i){case 5126:return Zm;case 35664:return jm;case 35665:return Km;case 35666:return Jm;case 35674:return $m;case 35675:return Qm;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return o0;case 36295:return a0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return d0}}class p0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ym(t.type)}}class m0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f0(t.type)}}class g0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Po=/(\w+)(\])?(\[|\.)?/g;function ml(i,e){i.seq.push(e),i.map[e.id]=e}function _0(i,e,t){const n=i.name,s=n.length;for(Po.lastIndex=0;;){const r=Po.exec(n),o=Po.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ml(t,l===void 0?new p0(a,i,e):new m0(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new g0(a),ml(t,h)),t=h}}}class Ir{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);_0(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function gl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const v0=37297;let x0=0;function S0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const _l=new tt;function M0(i){lt._getMatrix(_l,lt.workingColorSpace,i);const e=`mat3( ${_l.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+S0(i.getShaderSource(e),a)}else return r}function y0(i,e){const t=M0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const A0={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[qa]:"ACESFilmic",[au]:"AgX",[cu]:"Neutral",[ou]:"Custom"};function b0(i,e){const t=A0[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const br=new H;function w0(){lt.getLuminanceCoefficients(br);const i=br.x.toFixed(4),e=br.y.toFixed(4),t=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function E0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ps(i){return i!==""}function xl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Va(i){return i.replace(R0,L0)}const P0=new Map;function L0(i,e){let t=nt[e];if(t===void 0){const n=P0.get(e);if(n!==void 0)t=nt[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Va(t)}const D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(i){return i.replace(D0,N0)}function N0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const I0={[Ns]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function U0(i){return I0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const F0={[Ti]:"ENVMAP_TYPE_CUBE",[rs]:"ENVMAP_TYPE_CUBE",[Wr]:"ENVMAP_TYPE_CUBE_UV"};function O0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":F0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const k0={[rs]:"ENVMAP_MODE_REFRACTION"};function B0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":k0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const z0={[Xa]:"ENVMAP_BLENDING_MULTIPLY",[Eh]:"ENVMAP_BLENDING_MIX",[Ch]:"ENVMAP_BLENDING_ADD"};function H0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":z0[i.combine]||"ENVMAP_BLENDING_NONE"}function V0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function G0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=U0(t),l=O0(t),u=B0(t),h=H0(t),d=V0(t),f=T0(t),g=E0(r),_=s.createProgram();let p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`)):(p=[yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),m=[yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?nt.tonemapping_pars_fragment:"",t.toneMapping!==In?b0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,y0("linearToOutputTexel",t.outputColorSpace),w0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),o=Va(o),o=xl(o,t),o=Sl(o,t),a=Va(a),a=xl(a,t),a=Sl(a,t),o=Ml(o),a=Ml(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+o,x=M+m+a,A=gl(s,s.VERTEX_SHADER,v),b=gl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(b)||"",D=I.trim(),U=F.trim(),V=L.trim();let Y=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,b);else{const G=vl(s,A,"vertex"),B=vl(s,b,"fragment");at("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+G+`
`+B)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(U===""||V==="")&&(Z=!1);Z&&(R.diagnostics={runnable:Y,programLog:D,vertexShader:{log:U,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(A),s.deleteShader(b),T=new Ir(s,_),y=C0(s,_)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,v0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=b,this}let W0=0;class X0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new q0(e),t.set(e,n)),n}}class q0{constructor(e){this.id=W0++,this.code=e,this.usedTimes=0}}function Y0(i,e,t,n,s,r,o){const a=new rc,c=new X0,l=new Set,u=[],h=new Map,d=s.logarithmicDepthBuffer;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,R,I,F){const L=I.fog,D=F.geometry,U=y.isMeshStandardMaterial?I.environment:null,V=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),Y=V&&V.mapping===Wr?V.image.height:null,Z=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&Ke("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,B=G!==void 0?G.length:0;let z=0;D.morphAttributes.position!==void 0&&(z=1),D.morphAttributes.normal!==void 0&&(z=2),D.morphAttributes.color!==void 0&&(z=3);let ee,ve,X,O;if(Z){const ct=Ln[Z];ee=ct.vertexShader,ve=ct.fragmentShader}else ee=y.vertexShader,ve=y.fragmentShader,c.update(y),X=c.getVertexShaderID(y),O=c.getFragmentShaderID(y);const j=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),oe=F.isInstancedMesh===!0,se=F.isBatchedMesh===!0,Ee=!!y.map,We=!!y.matcap,He=!!V,ie=!!y.aoMap,le=!!y.lightMap,ae=!!y.bumpMap,ye=!!y.normalMap,N=!!y.displacementMap,re=!!y.emissiveMap,xe=!!y.metalnessMap,Re=!!y.roughnessMap,fe=y.anisotropy>0,P=y.clearcoat>0,w=y.dispersion>0,k=y.iridescence>0,te=y.sheen>0,ue=y.transmission>0,ne=fe&&!!y.anisotropyMap,Fe=P&&!!y.clearcoatMap,ge=P&&!!y.clearcoatNormalMap,he=P&&!!y.clearcoatRoughnessMap,Xe=k&&!!y.iridescenceMap,_e=k&&!!y.iridescenceThicknessMap,Ce=te&&!!y.sheenColorMap,Ue=te&&!!y.sheenRoughnessMap,Se=!!y.specularMap,we=!!y.specularColorMap,Qe=!!y.specularIntensityMap,W=ue&&!!y.transmissionMap,Le=ue&&!!y.thicknessMap,Me=!!y.gradientMap,be=!!y.alphaMap,me=y.alphaTest>0,pe=!!y.alphaHash,Te=!!y.extensions;let Ze=In;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ze=i.toneMapping);const mt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:ee,fragmentShader:ve,defines:y.defines,customVertexShaderID:X,customFragmentShaderID:O,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:se,batchingColor:se&&F._colorsTexture!==null,instancing:oe,instancingColor:oe&&F.instanceColor!==null,instancingMorph:oe&&F.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ei,alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:We,envMap:He,envMapMode:He&&V.mapping,envMapCubeUVHeight:Y,aoMap:ie,lightMap:le,bumpMap:ae,normalMap:ye,displacementMap:N,emissiveMap:re,normalMapObjectSpace:ye&&y.normalMapType===Lh,normalMapTangentSpace:ye&&y.normalMapType===ec,metalnessMap:xe,roughnessMap:Re,anisotropy:fe,anisotropyMap:ne,clearcoat:P,clearcoatMap:Fe,clearcoatNormalMap:ge,clearcoatRoughnessMap:he,dispersion:w,iridescence:k,iridescenceMap:Xe,iridescenceThicknessMap:_e,sheen:te,sheenColorMap:Ce,sheenRoughnessMap:Ue,specularMap:Se,specularColorMap:we,specularIntensityMap:Qe,transmission:ue,transmissionMap:W,thicknessMap:Le,gradientMap:Me,opaque:y.transparent===!1&&y.blending===ns&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:me,alphaHash:pe,combine:y.combine,mapUv:Ee&&_(y.map.channel),aoMapUv:ie&&_(y.aoMap.channel),lightMapUv:le&&_(y.lightMap.channel),bumpMapUv:ae&&_(y.bumpMap.channel),normalMapUv:ye&&_(y.normalMap.channel),displacementMapUv:N&&_(y.displacementMap.channel),emissiveMapUv:re&&_(y.emissiveMap.channel),metalnessMapUv:xe&&_(y.metalnessMap.channel),roughnessMapUv:Re&&_(y.roughnessMap.channel),anisotropyMapUv:ne&&_(y.anisotropyMap.channel),clearcoatMapUv:Fe&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(y.sheenRoughnessMap.channel),specularMapUv:Se&&_(y.specularMap.channel),specularColorMapUv:we&&_(y.specularColorMap.channel),specularIntensityMapUv:Qe&&_(y.specularIntensityMap.channel),transmissionMapUv:W&&_(y.transmissionMap.channel),thicknessMapUv:Le&&_(y.thicknessMap.channel),alphaMapUv:be&&_(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ye||fe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Ee||be),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:re&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===dn,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Te&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&y.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function m(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(S,y),v(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const S=g[y.type];let R;if(S){const I=Ln[S];R=yu.clone(I.uniforms)}else R=y.uniforms;return R}function A(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new G0(i,S,y,r),u.push(R),h.set(S,R)),R}function b(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){c.remove(y)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:T}}function Z0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function j0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Al(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,_,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),e++,m}function a(h,d,f,g,_,p){const m=o(h,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(h,d,f,g,_,p){const m=o(h,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(h,d){t.length>1&&t.sort(h||j0),n.length>1&&n.sort(d||Al),s.length>1&&s.sort(d||Al)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function K0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new bl,i.set(n,[o])):s>=r.length?(o=new bl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function J0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ge};break;case"SpotLight":t={position:new H,direction:new H,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function $0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Q0=0;function e2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t2(i){const e=new J0,t=$0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const s=new H,r=new st,o=new st;function a(l){let u=0,h=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,M=0,v=0,x=0,A=0,b=0,E=0;l.sort(e2);for(let y=0,S=l.length;y<S;y++){const R=l[y],I=R.color,F=R.intensity,L=R.distance;let D=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===os?D=R.shadow.map.texture:D=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=I.r*F,h+=I.g*F,d+=I.b*F;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],F);E++}else if(R.isDirectionalLight){const U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,Y=t.get(R);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=U,f++}else if(R.isSpotLight){const U=e.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(I).multiplyScalar(F),U.distance=L,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[_]=U;const V=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,V.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[_]=V.matrix,R.castShadow){const Y=t.get(R);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=D,x++}_++}else if(R.isRectAreaLight){const U=e.get(R);U.color.copy(I).multiplyScalar(F),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=U,p++}else if(R.isPointLight){const U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const V=R.shadow,Y=t.get(R);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=R.shadow.matrix,v++}n.point[g]=U,g++}else if(R.isHemisphereLight){const U=e.get(R);U.skyColor.copy(R.color).multiplyScalar(F),U.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[m]=U,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==M||T.numPointShadows!==v||T.numSpotShadows!==x||T.numSpotMaps!==A||T.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=M,T.numPointShadows=v,T.numSpotShadows=x,T.numSpotMaps=A,T.numLightProbes=E,n.version=Q0++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0;const p=u.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(v.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function wl(i){const e=new t2(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function n2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new wl(i),e.set(s,[a])):r>=o.length?(a=new wl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const i2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s2=`uniform sampler2D shadow_pass;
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
}`,r2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],o2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Tl=new st,Ss=new H,Lo=new H;function a2(i,e,t){let n=new ac;const s=new de,r=new de,o=new Mt,a=new ff,c=new pf,l={},u=t.maxTextureSize,h={[oi]:Yt,[Yt]:oi,[dn]:dn},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:i2,fragmentShader:s2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $e(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let m=this.type;this.render=function(b,E,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;b.type===ch&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),b.type=Ns);const y=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Wn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==this.type;F&&E.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=b.length;L<D;L++){const U=b[L],V=U.shadow;if(V===void 0){Ke("WebGLShadowMap:",U,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Y=V.getFrameExtents();if(s.multiply(Y),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,V.mapSize.y=r.y)),V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Cs){if(U.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new En(s.x,s.y,{format:os,type:Fn,minFilter:It,magFilter:It,generateMipmaps:!1}),V.map.texture.name=U.name+".shadowMap",V.map.depthTexture=new Gs(s.x,s.y,wn),V.map.depthTexture.name=U.name+".shadowMapDepth",V.map.depthTexture.format=Yn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut}else{U.isPointLight?(V.map=new wu(s.x),V.map.depthTexture=new Pd(s.x,Un)):(V.map=new En(s.x,s.y),V.map.depthTexture=new Gs(s.x,s.y,Un)),V.map.depthTexture.name=U.name+".shadowMap",V.map.depthTexture.format=Yn;const G=i.state.buffers.depth.getReversed();this.type===Ns?(V.map.depthTexture.compareFunction=G?nc:tc,V.map.depthTexture.minFilter=It,V.map.depthTexture.magFilter=It):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut)}V.camera.updateProjectionMatrix()}const Z=V.map.isWebGLCubeRenderTarget?6:1;for(let G=0;G<Z;G++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,G),i.clear();else{G===0&&(i.setRenderTarget(V.map),i.clear());const B=V.getViewport(G);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),I.viewport(o)}if(U.isPointLight){const B=V.camera,z=V.matrix,ee=U.distance||B.far;ee!==B.far&&(B.far=ee,B.updateProjectionMatrix()),Ss.setFromMatrixPosition(U.matrixWorld),B.position.copy(Ss),Lo.copy(B.position),Lo.add(r2[G]),B.up.copy(o2[G]),B.lookAt(Lo),B.updateMatrixWorld(),z.makeTranslation(-Ss.x,-Ss.y,-Ss.z),Tl.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Tl,B.coordinateSystem,B.reversedDepth)}else V.updateMatrices(U);n=V.getFrustum(),x(E,T,V.camera,U,this.type)}V.isPointLightShadow!==!0&&this.type===Cs&&M(V,T),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,S,R)};function M(b,E){const T=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new En(s.x,s.y,{format:os,type:Fn})),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,T,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,T,f,_,null)}function v(b,E,T,y){let S=null;const R=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=T.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const I=S.uuid,F=E.uuid;let L=l[I];L===void 0&&(L={},l[I]=L);let D=L[F];D===void 0&&(D=S.clone(),L[F]=D,E.addEventListener("dispose",A)),S=D}if(S.visible=E.visible,S.wireframe=E.wireframe,y===Cs?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=T}return S}function x(b,E,T,y,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Cs)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const F=e.update(b),L=b.material;if(Array.isArray(L)){const D=F.groups;for(let U=0,V=D.length;U<V;U++){const Y=D[U],Z=L[Y.materialIndex];if(Z&&Z.visible){const G=v(b,Z,y,S);b.onBeforeShadow(i,b,E,T,F,G,Y),i.renderBufferDirect(T,null,F,G,b,Y),b.onAfterShadow(i,b,E,T,F,G,Y)}}}else if(L.visible){const D=v(b,L,y,S);b.onBeforeShadow(i,b,E,T,F,D,null),i.renderBufferDirect(T,null,F,D,b,null),b.onAfterShadow(i,b,E,T,F,D,null)}}const I=b.children;for(let F=0,L=I.length;F<L;F++)x(I[F],E,T,y,S)}function A(b){b.target.removeEventListener("dispose",A);for(const T in l){const y=l[T],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const c2={[Wo]:Xo,[qo]:jo,[Yo]:Ko,[ss]:Zo,[Xo]:Wo,[jo]:qo,[Ko]:Yo,[Zo]:ss};function l2(i,e){function t(){let W=!1;const Le=new Mt;let Me=null;const be=new Mt(0,0,0,0);return{setMask:function(me){Me!==me&&!W&&(i.colorMask(me,me,me,me),Me=me)},setLocked:function(me){W=me},setClear:function(me,pe,Te,Ze,mt){mt===!0&&(me*=Ze,pe*=Ze,Te*=Ze),Le.set(me,pe,Te,Ze),be.equals(Le)===!1&&(i.clearColor(me,pe,Te,Ze),be.copy(Le))},reset:function(){W=!1,Me=null,be.set(-1,0,0,0)}}}function n(){let W=!1,Le=!1,Me=null,be=null,me=null;return{setReversed:function(pe){if(Le!==pe){const Te=e.get("EXT_clip_control");pe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),Le=pe;const Ze=me;me=null,this.setClear(Ze)}},getReversed:function(){return Le},setTest:function(pe){pe?j(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(pe){Me!==pe&&!W&&(i.depthMask(pe),Me=pe)},setFunc:function(pe){if(Le&&(pe=c2[pe]),be!==pe){switch(pe){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=pe}},setLocked:function(pe){W=pe},setClear:function(pe){me!==pe&&(Le&&(pe=1-pe),i.clearDepth(pe),me=pe)},reset:function(){W=!1,Me=null,be=null,me=null,Le=!1}}}function s(){let W=!1,Le=null,Me=null,be=null,me=null,pe=null,Te=null,Ze=null,mt=null;return{setTest:function(ct){W||(ct?j(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(ct){Le!==ct&&!W&&(i.stencilMask(ct),Le=ct)},setFunc:function(ct,Gt,ze){(Me!==ct||be!==Gt||me!==ze)&&(i.stencilFunc(ct,Gt,ze),Me=ct,be=Gt,me=ze)},setOp:function(ct,Gt,ze){(pe!==ct||Te!==Gt||Ze!==ze)&&(i.stencilOp(ct,Gt,ze),pe=ct,Te=Gt,Ze=ze)},setLocked:function(ct){W=ct},setClear:function(ct){mt!==ct&&(i.clearStencil(ct),mt=ct)},reset:function(){W=!1,Le=null,Me=null,be=null,me=null,pe=null,Te=null,Ze=null,mt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,x=null,A=null,b=null,E=new Ge(0,0,0),T=0,y=!1,S=null,R=null,I=null,F=null,L=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,V=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),U=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),U=V>=2);let Z=null,G={};const B=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),ee=new Mt().fromArray(B),ve=new Mt().fromArray(z);function X(W,Le,Me,be){const me=new Uint8Array(4),pe=i.createTexture();i.bindTexture(W,pe),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<Me;Te++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Le+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return pe}const O={};O[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ss),ae(!1),ye(xc),j(i.CULL_FACE),ie(Wn);function j(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function ce(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function oe(W,Le){return h[W]!==Le?(i.bindFramebuffer(W,Le),h[W]=Le,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Le),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function se(W,Le){let Me=f,be=!1;if(W){Me=d.get(Le),Me===void 0&&(Me=[],d.set(Le,Me));const me=W.textures;if(Me.length!==me.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Te=me.length;pe<Te;pe++)Me[pe]=i.COLOR_ATTACHMENT0+pe;Me.length=me.length,be=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,be=!0);be&&i.drawBuffers(Me)}function Ee(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const We={[Si]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[hh]:i.FUNC_REVERSE_SUBTRACT};We[dh]=i.MIN,We[fh]=i.MAX;const He={[ph]:i.ZERO,[mh]:i.ONE,[gh]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[yh]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[_h]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[Mh]:i.ONE_MINUS_DST_COLOR,[xh]:i.ONE_MINUS_DST_ALPHA,[Ah]:i.CONSTANT_COLOR,[bh]:i.ONE_MINUS_CONSTANT_COLOR,[wh]:i.CONSTANT_ALPHA,[Th]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(W,Le,Me,be,me,pe,Te,Ze,mt,ct){if(W===Wn){_===!0&&(ce(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),W!==lh){if(W!==p||ct!==y){if((m!==Si||x!==Si)&&(i.blendEquation(i.FUNC_ADD),m=Si,x=Si),ct)switch(W){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",W);break}else switch(W){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",W);break}M=null,v=null,A=null,b=null,E.set(0,0,0),T=0,p=W,y=ct}return}me=me||Le,pe=pe||Me,Te=Te||be,(Le!==m||me!==x)&&(i.blendEquationSeparate(We[Le],We[me]),m=Le,x=me),(Me!==M||be!==v||pe!==A||Te!==b)&&(i.blendFuncSeparate(He[Me],He[be],He[pe],He[Te]),M=Me,v=be,A=pe,b=Te),(Ze.equals(E)===!1||mt!==T)&&(i.blendColor(Ze.r,Ze.g,Ze.b,mt),E.copy(Ze),T=mt),p=W,y=!1}function le(W,Le){W.side===dn?ce(i.CULL_FACE):j(i.CULL_FACE);let Me=W.side===Yt;Le&&(Me=!Me),ae(Me),W.blending===ns&&W.transparent===!1?ie(Wn):ie(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const be=W.stencilWrite;a.setTest(be),be&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),re(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(W){S!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),S=W)}function ye(W){W!==oh?(j(i.CULL_FACE),W!==R&&(W===xc?i.cullFace(i.BACK):W===ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),R=W}function N(W){W!==I&&(U&&i.lineWidth(W),I=W)}function re(W,Le,Me){W?(j(i.POLYGON_OFFSET_FILL),(F!==Le||L!==Me)&&(i.polygonOffset(Le,Me),F=Le,L=Me)):ce(i.POLYGON_OFFSET_FILL)}function xe(W){W?j(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Re(W){W===void 0&&(W=i.TEXTURE0+D-1),Z!==W&&(i.activeTexture(W),Z=W)}function fe(W,Le,Me){Me===void 0&&(Z===null?Me=i.TEXTURE0+D-1:Me=Z);let be=G[Me];be===void 0&&(be={type:void 0,texture:void 0},G[Me]=be),(be.type!==W||be.texture!==Le)&&(Z!==Me&&(i.activeTexture(Me),Z=Me),i.bindTexture(W,Le||O[W]),be.type=W,be.texture=Le)}function P(){const W=G[Z];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function te(){try{i.texSubImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function ue(){try{i.texSubImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function ge(){try{i.texStorage2D(...arguments)}catch(W){at("WebGLState:",W)}}function he(){try{i.texStorage3D(...arguments)}catch(W){at("WebGLState:",W)}}function Xe(){try{i.texImage2D(...arguments)}catch(W){at("WebGLState:",W)}}function _e(){try{i.texImage3D(...arguments)}catch(W){at("WebGLState:",W)}}function Ce(W){ee.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ee.copy(W))}function Ue(W){ve.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ve.copy(W))}function Se(W,Le){let Me=l.get(Le);Me===void 0&&(Me=new WeakMap,l.set(Le,Me));let be=Me.get(W);be===void 0&&(be=i.getUniformBlockIndex(Le,W.name),Me.set(W,be))}function we(W,Le){const be=l.get(Le).get(W);c.get(Le)!==be&&(i.uniformBlockBinding(Le,be,W.__bindingPointIndex),c.set(Le,be))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,G={},h={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,x=null,A=null,b=null,E=new Ge(0,0,0),T=0,y=!1,S=null,R=null,I=null,F=null,L=null,ee.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ce,bindFramebuffer:oe,drawBuffers:se,useProgram:Ee,setBlending:ie,setMaterial:le,setFlipSided:ae,setCullFace:ye,setLineWidth:N,setPolygonOffset:re,setScissorTest:xe,activeTexture:Re,bindTexture:fe,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:k,texImage2D:Xe,texImage3D:_e,updateUBOMapping:Se,uniformBlockBinding:we,texStorage2D:ge,texStorage3D:he,texSubImage2D:te,texSubImage3D:ue,compressedTexSubImage2D:ne,compressedTexSubImage3D:Fe,scissor:Ce,viewport:Ue,reset:Qe}}function u2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):zs("canvas")}function _(P,w,k){let te=1;const ue=fe(P);if((ue.width>k||ue.height>k)&&(te=k/Math.max(ue.width,ue.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ne=Math.floor(te*ue.width),Fe=Math.floor(te*ue.height);h===void 0&&(h=g(ne,Fe));const ge=w?g(ne,Fe):h;return ge.width=ne,ge.height=Fe,ge.getContext("2d").drawImage(P,0,0,ne,Fe),Ke("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ne+"x"+Fe+")."),ge}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,w,k,te,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=w;if(w===i.RED&&(k===i.FLOAT&&(ne=i.R32F),k===i.HALF_FLOAT&&(ne=i.R16F),k===i.UNSIGNED_BYTE&&(ne=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(ne=i.R8UI),k===i.UNSIGNED_SHORT&&(ne=i.R16UI),k===i.UNSIGNED_INT&&(ne=i.R32UI),k===i.BYTE&&(ne=i.R8I),k===i.SHORT&&(ne=i.R16I),k===i.INT&&(ne=i.R32I)),w===i.RG&&(k===i.FLOAT&&(ne=i.RG32F),k===i.HALF_FLOAT&&(ne=i.RG16F),k===i.UNSIGNED_BYTE&&(ne=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(ne=i.RG8UI),k===i.UNSIGNED_SHORT&&(ne=i.RG16UI),k===i.UNSIGNED_INT&&(ne=i.RG32UI),k===i.BYTE&&(ne=i.RG8I),k===i.SHORT&&(ne=i.RG16I),k===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),k===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),k===i.UNSIGNED_INT&&(ne=i.RGB32UI),k===i.BYTE&&(ne=i.RGB8I),k===i.SHORT&&(ne=i.RGB16I),k===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),k===i.UNSIGNED_INT&&(ne=i.RGBA32UI),k===i.BYTE&&(ne=i.RGBA8I),k===i.SHORT&&(ne=i.RGBA16I),k===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){const Fe=ue?Or:lt.getTransfer(te);k===i.FLOAT&&(ne=i.RGBA32F),k===i.HALF_FLOAT&&(ne=i.RGBA16F),k===i.UNSIGNED_BYTE&&(ne=Fe===pt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(P,w){let k;return P?w===null||w===Un||w===Bs?k=i.DEPTH24_STENCIL8:w===wn?k=i.DEPTH32F_STENCIL8:w===ks&&(k=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===Bs?k=i.DEPTH_COMPONENT24:w===wn?k=i.DEPTH_COMPONENT32F:w===ks&&(k=i.DEPTH_COMPONENT16),k}function A(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ut&&P.minFilter!==It?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function b(P){const w=P.target;w.removeEventListener("dispose",b),T(w),w.isVideoTexture&&u.delete(w)}function E(P){const w=P.target;w.removeEventListener("dispose",E),S(w)}function T(P){const w=n.get(P);if(w.__webglInit===void 0)return;const k=P.source,te=d.get(k);if(te){const ue=te[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&y(P),Object.keys(te).length===0&&d.delete(k)}n.remove(P)}function y(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const k=P.source,te=d.get(k);delete te[w.__cacheKey],o.memory.textures--}function S(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ue=0;ue<w.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=P.textures;for(let te=0,ue=k.length;te<ue;te++){const ne=n.get(k[te]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(k[te])}n.remove(P)}let R=0;function I(){R=0}function F(){const P=R;return P>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function L(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function D(P,w){const k=n.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const te=P.image;if(te===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{O(k,P,w);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function U(P,w){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){O(k,P,w);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function V(P,w){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){O(k,P,w);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function Y(P,w){const k=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&k.__version!==P.version){j(k,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}const Z={[Qo]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},G={[Ut]:i.NEAREST,[Rh]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[Jr]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},B={[Dh]:i.NEVER,[Oh]:i.ALWAYS,[Nh]:i.LESS,[tc]:i.LEQUAL,[Ih]:i.EQUAL,[nc]:i.GEQUAL,[Uh]:i.GREATER,[Fh]:i.NOTEQUAL};function z(P,w){if(w.type===wn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===It||w.magFilter===Jr||w.magFilter===Qs||w.magFilter===Ai||w.minFilter===It||w.minFilter===Jr||w.minFilter===Qs||w.minFilter===Ai)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,G[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,G[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,B[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ut||w.minFilter!==Qs&&w.minFilter!==Ai||w.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ee(P,w){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",b));const te=w.source;let ue=d.get(te);ue===void 0&&(ue={},d.set(te,ue));const ne=L(w);if(ne!==P.__cacheKey){ue[ne]===void 0&&(ue[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ue[ne].usedTimes++;const Fe=ue[P.__cacheKey];Fe!==void 0&&(ue[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&y(w)),P.__cacheKey=ne,P.__webglTexture=ue[ne].texture}return k}function ve(P,w,k){return Math.floor(Math.floor(P/k)/w)}function X(P,w,k,te){const ne=P.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,te,w.data);else{ne.sort((_e,Ce)=>_e.start-Ce.start);let Fe=0;for(let _e=1;_e<ne.length;_e++){const Ce=ne[Fe],Ue=ne[_e],Se=Ce.start+Ce.count,we=ve(Ue.start,w.width,4),Qe=ve(Ce.start,w.width,4);Ue.start<=Se+1&&we===Qe&&ve(Ue.start+Ue.count-1,w.width,4)===we?Ce.count=Math.max(Ce.count,Ue.start+Ue.count-Ce.start):(++Fe,ne[Fe]=Ue)}ne.length=Fe+1;const ge=i.getParameter(i.UNPACK_ROW_LENGTH),he=i.getParameter(i.UNPACK_SKIP_PIXELS),Xe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let _e=0,Ce=ne.length;_e<Ce;_e++){const Ue=ne[_e],Se=Math.floor(Ue.start/4),we=Math.ceil(Ue.count/4),Qe=Se%w.width,W=Math.floor(Se/w.width),Le=we,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,Qe,W,Le,Me,k,te,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,he),i.pixelStorei(i.UNPACK_SKIP_ROWS,Xe)}}function O(P,w,k){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);const ue=ee(P,w),ne=w.source;t.bindTexture(te,P.__webglTexture,i.TEXTURE0+k);const Fe=n.get(ne);if(ne.version!==Fe.__version||ue===!0){t.activeTexture(i.TEXTURE0+k);const ge=lt.getPrimaries(lt.workingColorSpace),he=w.colorSpace===An?null:lt.getPrimaries(w.colorSpace),Xe=w.colorSpace===An||ge===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let _e=_(w.image,!1,s.maxTextureSize);_e=Re(w,_e);const Ce=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type);let Se=v(w.internalFormat,Ce,Ue,w.colorSpace,w.isVideoTexture);z(te,w);let we;const Qe=w.mipmaps,W=w.isVideoTexture!==!0,Le=Fe.__version===void 0||ue===!0,Me=ne.dataReady,be=A(w,_e);if(w.isDepthTexture)Se=x(w.format===bi,w.type),Le&&(W?t.texStorage2D(i.TEXTURE_2D,1,Se,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Se,_e.width,_e.height,0,Ce,Ue,null));else if(w.isDataTexture)if(Qe.length>0){W&&Le&&t.texStorage2D(i.TEXTURE_2D,be,Se,Qe[0].width,Qe[0].height);for(let me=0,pe=Qe.length;me<pe;me++)we=Qe[me],W?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,we.width,we.height,Ce,Ue,we.data):t.texImage2D(i.TEXTURE_2D,me,Se,we.width,we.height,0,Ce,Ue,we.data);w.generateMipmaps=!1}else W?(Le&&t.texStorage2D(i.TEXTURE_2D,be,Se,_e.width,_e.height),Me&&X(w,_e,Ce,Ue)):t.texImage2D(i.TEXTURE_2D,0,Se,_e.width,_e.height,0,Ce,Ue,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){W&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Se,Qe[0].width,Qe[0].height,_e.depth);for(let me=0,pe=Qe.length;me<pe;me++)if(we=Qe[me],w.format!==Tn)if(Ce!==null)if(W){if(Me)if(w.layerUpdates.size>0){const Te=sl(we.width,we.height,w.format,w.type);for(const Ze of w.layerUpdates){const mt=we.data.subarray(Ze*Te/we.data.BYTES_PER_ELEMENT,(Ze+1)*Te/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ze,we.width,we.height,1,Ce,mt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,we.width,we.height,_e.depth,Ce,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,Se,we.width,we.height,_e.depth,0,we.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,we.width,we.height,_e.depth,Ce,Ue,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,Se,we.width,we.height,_e.depth,0,Ce,Ue,we.data)}else{W&&Le&&t.texStorage2D(i.TEXTURE_2D,be,Se,Qe[0].width,Qe[0].height);for(let me=0,pe=Qe.length;me<pe;me++)we=Qe[me],w.format!==Tn?Ce!==null?W?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,we.width,we.height,Ce,we.data):t.compressedTexImage2D(i.TEXTURE_2D,me,Se,we.width,we.height,0,we.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,we.width,we.height,Ce,Ue,we.data):t.texImage2D(i.TEXTURE_2D,me,Se,we.width,we.height,0,Ce,Ue,we.data)}else if(w.isDataArrayTexture)if(W){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Se,_e.width,_e.height,_e.depth),Me)if(w.layerUpdates.size>0){const me=sl(_e.width,_e.height,w.format,w.type);for(const pe of w.layerUpdates){const Te=_e.data.subarray(pe*me/_e.data.BYTES_PER_ELEMENT,(pe+1)*me/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,_e.width,_e.height,1,Ce,Ue,Te)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ce,Ue,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,_e.width,_e.height,_e.depth,0,Ce,Ue,_e.data);else if(w.isData3DTexture)W?(Le&&t.texStorage3D(i.TEXTURE_3D,be,Se,_e.width,_e.height,_e.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ce,Ue,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Se,_e.width,_e.height,_e.depth,0,Ce,Ue,_e.data);else if(w.isFramebufferTexture){if(Le)if(W)t.texStorage2D(i.TEXTURE_2D,be,Se,_e.width,_e.height);else{let me=_e.width,pe=_e.height;for(let Te=0;Te<be;Te++)t.texImage2D(i.TEXTURE_2D,Te,Se,me,pe,0,Ce,Ue,null),me>>=1,pe>>=1}}else if(Qe.length>0){if(W&&Le){const me=fe(Qe[0]);t.texStorage2D(i.TEXTURE_2D,be,Se,me.width,me.height)}for(let me=0,pe=Qe.length;me<pe;me++)we=Qe[me],W?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ce,Ue,we):t.texImage2D(i.TEXTURE_2D,me,Se,Ce,Ue,we);w.generateMipmaps=!1}else if(W){if(Le){const me=fe(_e);t.texStorage2D(i.TEXTURE_2D,be,Se,me.width,me.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ue,_e)}else t.texImage2D(i.TEXTURE_2D,0,Se,Ce,Ue,_e);p(w)&&m(te),Fe.__version=ne.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function j(P,w,k){if(w.image.length!==6)return;const te=ee(P,w),ue=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);const ne=n.get(ue);if(ue.version!==ne.__version||te===!0){t.activeTexture(i.TEXTURE0+k);const Fe=lt.getPrimaries(lt.workingColorSpace),ge=w.colorSpace===An?null:lt.getPrimaries(w.colorSpace),he=w.colorSpace===An||Fe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Xe=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let pe=0;pe<6;pe++)!Xe&&!_e?Ce[pe]=_(w.image[pe],!0,s.maxCubemapSize):Ce[pe]=_e?w.image[pe].image:w.image[pe],Ce[pe]=Re(w,Ce[pe]);const Ue=Ce[0],Se=r.convert(w.format,w.colorSpace),we=r.convert(w.type),Qe=v(w.internalFormat,Se,we,w.colorSpace),W=w.isVideoTexture!==!0,Le=ne.__version===void 0||te===!0,Me=ue.dataReady;let be=A(w,Ue);z(i.TEXTURE_CUBE_MAP,w);let me;if(Xe){W&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Qe,Ue.width,Ue.height);for(let pe=0;pe<6;pe++){me=Ce[pe].mipmaps;for(let Te=0;Te<me.length;Te++){const Ze=me[Te];w.format!==Tn?Se!==null?W?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te,0,0,Ze.width,Ze.height,Se,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te,Qe,Ze.width,Ze.height,0,Ze.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te,0,0,Ze.width,Ze.height,Se,we,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te,Qe,Ze.width,Ze.height,0,Se,we,Ze.data)}}}else{if(me=w.mipmaps,W&&Le){me.length>0&&be++;const pe=fe(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Qe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(_e){W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ce[pe].width,Ce[pe].height,Se,we,Ce[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Qe,Ce[pe].width,Ce[pe].height,0,Se,we,Ce[pe].data);for(let Te=0;Te<me.length;Te++){const mt=me[Te].image[pe].image;W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te+1,0,0,mt.width,mt.height,Se,we,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te+1,Qe,mt.width,mt.height,0,Se,we,mt.data)}}else{W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Se,we,Ce[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Qe,Se,we,Ce[pe]);for(let Te=0;Te<me.length;Te++){const Ze=me[Te];W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te+1,0,0,Se,we,Ze.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te+1,Qe,Se,we,Ze.image[pe])}}}p(w)&&m(i.TEXTURE_CUBE_MAP),ne.__version=ue.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ce(P,w,k,te,ue,ne){const Fe=r.convert(k.format,k.colorSpace),ge=r.convert(k.type),he=v(k.internalFormat,Fe,ge,k.colorSpace),Xe=n.get(w),_e=n.get(k);if(_e.__renderTarget=w,!Xe.__hasExternalTextures){const Ce=Math.max(1,w.width>>ne),Ue=Math.max(1,w.height>>ne);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ne,he,Ce,Ue,w.depth,0,Fe,ge,null):t.texImage2D(ue,ne,he,Ce,Ue,0,Fe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),re(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ue,_e.__webglTexture,0,N(w)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ue,_e.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(P,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const te=w.depthTexture,ue=te&&te.isDepthTexture?te.type:null,ne=x(w.stencilBuffer,ue),Fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(w),ne,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(w),ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,P)}else{const te=w.textures;for(let ue=0;ue<te.length;ue++){const ne=te[ue],Fe=r.convert(ne.format,ne.colorSpace),ge=r.convert(ne.type),he=v(ne.internalFormat,Fe,ge,ne.colorSpace);re(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(w),he,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(w),he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(P,w,k){const te=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=n.get(w.depthTexture);if(ue.__renderTarget=w,(!ue.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),te){if(ue.__webglInit===void 0&&(ue.__webglInit=!0,w.depthTexture.addEventListener("dispose",b)),ue.__webglTexture===void 0){ue.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),z(i.TEXTURE_CUBE_MAP,w.depthTexture);const Xe=r.convert(w.depthTexture.format),_e=r.convert(w.depthTexture.type);let Ce;w.depthTexture.format===Yn?Ce=i.DEPTH_COMPONENT24:w.depthTexture.format===bi&&(Ce=i.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ce,w.width,w.height,0,Xe,_e,null)}}else D(w.depthTexture,0);const ne=ue.__webglTexture,Fe=N(w),ge=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,he=w.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Yn)re(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ge,ne,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,he,ge,ne,0);else if(w.depthTexture.format===bi)re(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ge,ne,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,he,ge,ne,0);else throw new Error("Unknown depthTexture format")}function Ee(P){const w=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const te=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){const ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",ue)};te.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=te}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)se(w.__webglFramebuffer[te],P,te);else{const te=P.texture.mipmaps;te&&te.length>0?se(w.__webglFramebuffer[0],P,0):se(w.__webglFramebuffer,P,0)}else if(k){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),oe(w.__webglDepthbuffer[te],P,!1);else{const ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}else{const te=P.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),oe(w.__webglDepthbuffer,P,!1);else{const ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(P,w,k){const te=n.get(P);w!==void 0&&ce(te.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ee(P)}function He(P){const w=P.texture,k=n.get(P),te=n.get(w);P.addEventListener("dispose",E);const ue=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Fe=ue.length>1;if(Fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,o.memory.textures++),ne){k.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ge]=[];for(let he=0;he<w.mipmaps.length;he++)k.__webglFramebuffer[ge][he]=i.createFramebuffer()}else k.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)k.__webglFramebuffer[ge]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let ge=0,he=ue.length;ge<he;ge++){const Xe=n.get(ue[ge]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&re(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ge=0;ge<ue.length;ge++){const he=ue[ge];k.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ge]);const Xe=r.convert(he.format,he.colorSpace),_e=r.convert(he.type),Ce=v(he.internalFormat,Xe,_e,he.colorSpace,P.isXRRenderTarget===!0),Ue=N(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Ce,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,k.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),z(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)ce(k.__webglFramebuffer[ge][he],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,he);else ce(k.__webglFramebuffer[ge],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);p(w)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ge=0,he=ue.length;ge<he;ge++){const Xe=ue[ge],_e=n.get(Xe);let Ce=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ce=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,_e.__webglTexture),z(Ce,Xe),ce(k.__webglFramebuffer,P,Xe,i.COLOR_ATTACHMENT0+ge,Ce,0),p(Xe)&&m(Ce)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,te.__webglTexture),z(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)ce(k.__webglFramebuffer[he],P,w,i.COLOR_ATTACHMENT0,ge,he);else ce(k.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ge,0);p(w)&&m(ge),t.unbindTexture()}P.depthBuffer&&Ee(P)}function ie(P){const w=P.textures;for(let k=0,te=w.length;k<te;k++){const ue=w[k];if(p(ue)){const ne=M(P),Fe=n.get(ue).__webglTexture;t.bindTexture(ne,Fe),m(ne),t.unbindTexture()}}}const le=[],ae=[];function ye(P){if(P.samples>0){if(re(P)===!1){const w=P.textures,k=P.width,te=P.height;let ue=i.COLOR_BUFFER_BIT;const ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(P),ge=w.length>1;if(ge)for(let Xe=0;Xe<w.length;Xe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const he=P.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Xe=0;Xe<w.length;Xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Xe]);const _e=n.get(w[Xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,ue,i.NEAREST),c===!0&&(le.length=0,ae.length=0,le.push(i.COLOR_ATTACHMENT0+Xe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(le.push(ne),ae.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Xe=0;Xe<w.length;Xe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Xe]);const _e=n.get(w[Xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function N(P){return Math.min(s.maxSamples,P.samples)}function re(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xe(P){const w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Re(P,w){const k=P.colorSpace,te=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Ei&&k!==An&&(lt.getTransfer(k)===pt?(te!==Tn||ue!==on)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",k)),w}function fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=Y,this.rebindTextures=We,this.setupRenderTarget=He,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=re,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function h2(i,e){function t(n,s=An){let r;const o=lt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===hu)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===Tn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===os)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Dr||n===Nr)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ra||n===oa||n===aa||n===ca||n===la||n===ua||n===ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ra||n===oa)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ca)return r.COMPRESSED_R11_EAC;if(n===la)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===Sa||n===Ma||n===ya||n===Aa||n===ba||n===wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===Ea||n===Ca)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ta)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ra||n===Pa||n===La||n===Da)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const d2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f2=`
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

}`;class p2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Cu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zt({vertexShader:d2,fragmentShader:f2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m2 extends Pi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new p2,m={},M=t.getContextAttributes();let v=null,x=null;const A=[],b=[],E=new de;let T=null;const y=new $t;y.viewport=new Mt;const S=new $t;S.viewport=new Mt;const R=[y,S],I=new bf;let F=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let j=A[O];return j===void 0&&(j=new xo,A[O]=j),j.getTargetRaySpace()},this.getControllerGrip=function(O){let j=A[O];return j===void 0&&(j=new xo,A[O]=j),j.getGripSpace()},this.getHand=function(O){let j=A[O];return j===void 0&&(j=new xo,A[O]=j),j.getHandSpace()};function D(O){const j=b.indexOf(O.inputSource);if(j===-1)return;const ce=A[j];ce!==void 0&&(ce.update(O.inputSource,O.frame,l||o),ce.dispatchEvent({type:O.type,data:O.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let O=0;O<A.length;O++){const j=b[O];j!==null&&(b[O]=null,A[O].disconnect(j))}F=null,L=null,p.reset();for(const O in m)delete m[O];e.setRenderTarget(v),f=null,d=null,h=null,s=null,x=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,oe=null,se=null;M.depth&&(se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?bi:Yn,oe=M.stencil?Bs:Un);const Ee={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new En(d.textureWidth,d.textureHeight,{format:Tn,type:on,depthTexture:new Gs(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new En(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(O){for(let j=0;j<O.removed.length;j++){const ce=O.removed[j],oe=b.indexOf(ce);oe>=0&&(b[oe]=null,A[oe].disconnect(ce))}for(let j=0;j<O.added.length;j++){const ce=O.added[j];let oe=b.indexOf(ce);if(oe===-1){for(let Ee=0;Ee<A.length;Ee++)if(Ee>=b.length){b.push(ce),oe=Ee;break}else if(b[Ee]===null){b[Ee]=ce,oe=Ee;break}if(oe===-1)break}const se=A[oe];se&&se.connect(ce)}}const Y=new H,Z=new H;function G(O,j,ce){Y.setFromMatrixPosition(j.matrixWorld),Z.setFromMatrixPosition(ce.matrixWorld);const oe=Y.distanceTo(Z),se=j.projectionMatrix.elements,Ee=ce.projectionMatrix.elements,We=se[14]/(se[10]-1),He=se[14]/(se[10]+1),ie=(se[9]+1)/se[5],le=(se[9]-1)/se[5],ae=(se[8]-1)/se[0],ye=(Ee[8]+1)/Ee[0],N=We*ae,re=We*ye,xe=oe/(-ae+ye),Re=xe*-ae;if(j.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Re),O.translateZ(xe),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),se[10]===-1)O.projectionMatrix.copy(j.projectionMatrix),O.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const fe=We+xe,P=He+xe,w=N-Re,k=re+(oe-Re),te=ie*He/P*fe,ue=le*He/P*fe;O.projectionMatrix.makePerspective(w,k,te,ue,fe,P),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function B(O,j){j===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(j.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let j=O.near,ce=O.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),I.near=S.near=y.near=j,I.far=S.far=y.far=ce,(F!==I.near||L!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,L=I.far),I.layers.mask=O.layers.mask|6,y.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const oe=O.parent,se=I.cameras;B(I,oe);for(let Ee=0;Ee<se.length;Ee++)B(se[Ee],oe);se.length===2?G(I,y,S):I.projectionMatrix.copy(y.projectionMatrix),z(O,I,oe)};function z(O,j,ce){ce===null?O.matrix.copy(j.matrixWorld):(O.matrix.copy(ce.matrixWorld),O.matrix.invert(),O.matrix.multiply(j.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(j.projectionMatrix),O.projectionMatrixInverse.copy(j.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Vs*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(O){return m[O]};let ee=null;function ve(O,j){if(u=j.getViewerPose(l||o),g=j,u!==null){const ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let oe=!1;ce.length!==I.cameras.length&&(I.cameras.length=0,oe=!0);for(let He=0;He<ce.length;He++){const ie=ce[He];let le=null;if(f!==null)le=f.getViewport(ie);else{const ye=h.getViewSubImage(d,ie);le=ye.viewport,He===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let ae=R[He];ae===void 0&&(ae=new $t,ae.layers.enable(He),ae.viewport=new Mt,R[He]=ae),ae.matrix.fromArray(ie.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ie.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(le.x,le.y,le.width,le.height),He===0&&(I.matrix.copy(ae.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),oe===!0&&I.cameras.push(ae)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const He=h.getDepthInformation(ce[0]);He&&He.isValid&&He.texture&&p.init(He,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let He=0;He<ce.length;He++){const ie=ce[He].camera;if(ie){let le=m[ie];le||(le=new Cu,m[ie]=le);const ae=h.getCameraImage(ie);le.sourceTexture=ae}}}}for(let ce=0;ce<A.length;ce++){const oe=b[ce],se=A[ce];oe!==null&&se!==void 0&&se.update(oe,j,l||o)}ee&&ee(O,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const X=new zu;X.setAnimationLoop(ve),this.setAnimationLoop=function(O){ee=O},this.dispose=function(){}}}const _i=new an,g2=new st;function _2(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Mu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=e.get(m),v=M.envMap,x=M.envMapRotation;v&&(p.envMap.value=v,_i.copy(x),_i.x*=-1,_i.y*=-1,_i.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),p.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(_i)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function l(M,v){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",p));const A=v.program;n.updateUBOMapping(M,A);const b=e.render.frame;r[M.id]!==b&&(d(M),r[M.id]=b)}function u(M){const v=h();M.__bindingPointIndex=v;const x=i.createBuffer(),A=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,E=x.length;b<E;b++){const T=Array.isArray(x[b])?x[b]:[x[b]];for(let y=0,S=T.length;y<S;y++){const R=T[y];if(f(R,b,y,A)===!0){const I=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let L=0;for(let D=0;D<F.length;D++){const U=F[D],V=_(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+L,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,x,A){const b=M.value,E=v+"_"+x;if(A[E]===void 0)return typeof b=="number"||typeof b=="boolean"?A[E]=b:A[E]=b.clone(),!0;{const T=A[E];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return A[E]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(M){const v=M.uniforms;let x=0;const A=16;for(let E=0,T=v.length;E<T;E++){const y=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,R=y.length;S<R;S++){const I=y[S],F=Array.isArray(I.value)?I.value:[I.value];for(let L=0,D=F.length;L<D;L++){const U=F[L],V=_(U),Y=x%A,Z=Y%V.boundary,G=Y+Z;x+=Z,G!==0&&A-G<V.storage&&(x+=A-G),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=V.storage}}}const b=x%A;return b>0&&(x+=A-b),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}const x2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cn=null;function S2(){return Cn===null&&(Cn=new oc(x2,16,16,os,Fn),Cn.name="DFG_LUT",Cn.minFilter=It,Cn.magFilter=It,Cn.wrapS=Gn,Cn.wrapT=Gn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class M2{constructor(e={}){const{canvas:t=kh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const _=f,p=new Set([Qa,$a,Ja]),m=new Set([on,Un,ks,Bs,Za,ja]),M=new Uint32Array(4),v=new Int32Array(4);let x=null,A=null;const b=[],E=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let S=!1;this._outputColorSpace=zt;let R=0,I=0,F=null,L=-1,D=null;const U=new Mt,V=new Mt;let Y=null;const Z=new Ge(0);let G=0,B=t.width,z=t.height,ee=1,ve=null,X=null;const O=new Mt(0,0,B,z),j=new Mt(0,0,B,z);let ce=!1;const oe=new ac;let se=!1,Ee=!1;const We=new st,He=new H,ie=new Mt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function ye(){return F===null?ee:1}let N=n;function re(C,q){return t.getContext(C,q)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",ct,!1),N===null){const q="webgl2";if(N=re(q,C),N===null)throw re(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw at("WebGLRenderer: "+C.message),C}let xe,Re,fe,P,w,k,te,ue,ne,Fe,ge,he,Xe,_e,Ce,Ue,Se,we,Qe,W,Le,Me,be,me;function pe(){xe=new Sm(N),xe.init(),Me=new h2(N,xe),Re=new hm(N,xe,e,Me),fe=new l2(N,xe),Re.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),P=new Am(N),w=new Z0,k=new u2(N,xe,fe,w,Re,Me,P),te=new fm(y),ue=new xm(y),ne=new Ef(N),be=new lm(N,ne),Fe=new Mm(N,ne,P,be),ge=new wm(N,Fe,ne,P),Qe=new bm(N,Re,k),Ue=new dm(w),he=new Y0(y,te,ue,xe,Re,be,Ue),Xe=new _2(y,w),_e=new K0,Ce=new n2(xe),we=new cm(y,te,ue,fe,ge,g,c),Se=new a2(y,ge,Re),me=new v2(N,P,Re,fe),W=new um(N,xe,P),Le=new ym(N,xe,P),P.programs=he.programs,y.capabilities=Re,y.extensions=xe,y.properties=w,y.renderLists=_e,y.shadowMap=Se,y.state=fe,y.info=P}pe(),_!==on&&(T=new Em(_,t.width,t.height,s,r));const Te=new m2(y,N);this.xr=Te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=xe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=xe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(C){C!==void 0&&(ee=C,this.setSize(B,z,!1))},this.getSize=function(C){return C.set(B,z)},this.setSize=function(C,q,$=!0){if(Te.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,z=q,t.width=Math.floor(C*ee),t.height=Math.floor(q*ee),$===!0&&(t.style.width=C+"px",t.style.height=q+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(B*ee,z*ee).floor()},this.setDrawingBufferSize=function(C,q,$){B=C,z=q,ee=$,t.width=Math.floor(C*$),t.height=Math.floor(q*$),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(_===on){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(O)},this.setViewport=function(C,q,$,Q){C.isVector4?O.set(C.x,C.y,C.z,C.w):O.set(C,q,$,Q),fe.viewport(U.copy(O).multiplyScalar(ee).round())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,q,$,Q){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,q,$,Q),fe.scissor(V.copy(j).multiplyScalar(ee).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){fe.setScissorTest(ce=C)},this.setOpaqueSort=function(C){ve=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,$=!0){let Q=0;if(C){let K=!1;if(F!==null){const Pe=F.texture.format;K=p.has(Pe)}if(K){const Pe=F.texture.type,Oe=m.has(Pe),Ie=we.getClearColor(),Be=we.getClearAlpha(),Ve=Ie.r,je=Ie.g,qe=Ie.b;Oe?(M[0]=Ve,M[1]=je,M[2]=qe,M[3]=Be,N.clearBufferuiv(N.COLOR,0,M)):(v[0]=Ve,v[1]=je,v[2]=qe,v[3]=Be,N.clearBufferiv(N.COLOR,0,v))}else Q|=N.COLOR_BUFFER_BIT}q&&(Q|=N.DEPTH_BUFFER_BIT),$&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),we.dispose(),_e.dispose(),Ce.dispose(),w.dispose(),te.dispose(),ue.dispose(),ge.dispose(),be.dispose(),me.dispose(),he.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",li),Te.removeEventListener("sessionend",ui),J.stop()};function Ze(C){C.preventDefault(),Ec("WebGLRenderer: Context Lost."),S=!0}function mt(){Ec("WebGLRenderer: Context Restored."),S=!1;const C=P.autoReset,q=Se.enabled,$=Se.autoUpdate,Q=Se.needsUpdate,K=Se.type;pe(),P.autoReset=C,Se.enabled=q,Se.autoUpdate=$,Se.needsUpdate=Q,Se.type=K}function ct(C){at("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Gt(C){const q=C.target;q.removeEventListener("dispose",Gt),ze(q)}function ze(C){Js(C),w.remove(C)}function Js(C){const q=w.get(C).programs;q!==void 0&&(q.forEach(function($){he.releaseProgram($)}),C.isShaderMaterial&&he.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,$,Q,K,Pe){q===null&&(q=le);const Oe=K.isMesh&&K.matrixWorld.determinant()<0,Ie=cn(C,q,$,Q,K);fe.setMaterial(Q,Oe);let Be=$.index,Ve=1;if(Q.wireframe===!0){if(Be=Fe.getWireframeAttribute($),Be===void 0)return;Ve=2}const je=$.drawRange,qe=$.attributes.position;let it=je.start*Ve,gt=(je.start+je.count)*Ve;Pe!==null&&(it=Math.max(it,Pe.start*Ve),gt=Math.min(gt,(Pe.start+Pe.count)*Ve)),Be!==null?(it=Math.max(it,0),gt=Math.min(gt,Be.count)):qe!=null&&(it=Math.max(it,0),gt=Math.min(gt,qe.count));const bt=gt-it;if(bt<0||bt===1/0)return;be.setup(K,Q,Ie,$,Be);let wt,xt=W;if(Be!==null&&(wt=ne.get(Be),xt=Le,xt.setIndex(wt)),K.isMesh)Q.wireframe===!0?(fe.setLineWidth(Q.wireframeLinewidth*ye()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(K.isLine){let Ye=Q.linewidth;Ye===void 0&&(Ye=1),fe.setLineWidth(Ye*ye()),K.isLineSegments?xt.setMode(N.LINES):K.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else K.isPoints?xt.setMode(N.POINTS):K.isSprite&&xt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Hs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))xt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ye=K._multiDrawStarts,ft=K._multiDrawCounts,ut=K._multiDrawCount,tn=Be?ne.get(Be).bytesPerElement:1,Ii=w.get(Q).currentProgram.getUniforms();for(let nn=0;nn<ut;nn++)Ii.setValue(N,"_gl_DrawID",nn),xt.render(Ye[nn]/tn,ft[nn])}else if(K.isInstancedMesh)xt.renderInstances(it,bt,K.count);else if($.isInstancedBufferGeometry){const Ye=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ft=Math.min($.instanceCount,Ye);xt.renderInstances(it,bt,ft)}else xt.render(it,bt)};function hs(C,q,$){C.transparent===!0&&C.side===dn&&C.forceSinglePass===!1?(C.side=Yt,C.needsUpdate=!0,Ot(C,q,$),C.side=oi,C.needsUpdate=!0,Ot(C,q,$),C.side=dn):Ot(C,q,$)}this.compile=function(C,q,$=null){$===null&&($=C),A=Ce.get($),A.init(q),E.push(A),$.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),C!==$&&C.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights();const Q=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){const Ie=Pe[Oe];hs(Ie,$,K),Q.add(Ie)}else hs(Pe,$,K),Q.add(Pe)}),A=E.pop(),Q},this.compileAsync=function(C,q,$=null){const Q=this.compile(C,q,$);return new Promise(K=>{function Pe(){if(Q.forEach(function(Oe){w.get(Oe).currentProgram.isReady()&&Q.delete(Oe)}),Q.size===0){K(C);return}setTimeout(Pe,10)}xe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ni=null;function jr(C){Ni&&Ni(C)}function li(){J.stop()}function ui(){J.start()}const J=new zu;J.setAnimationLoop(jr),typeof self<"u"&&J.setContext(self),this.setAnimationLoop=function(C){Ni=C,Te.setAnimationLoop(C),C===null?J.stop():J.start()},Te.addEventListener("sessionstart",li),Te.addEventListener("sessionend",ui),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;const $=Te.enabled===!0&&Te.isPresenting===!0,Q=T!==null&&(F===null||$)&&T.begin(y,F);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(q),q=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,q,F),A=Ce.get(C,E.length),A.init(q),E.push(A),We.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),oe.setFromProjectionMatrix(We,Dn,q.reversedDepth),Ee=this.localClippingEnabled,se=Ue.init(this.clippingPlanes,Ee),x=_e.get(C,b.length),x.init(),b.push(x),Te.enabled===!0&&Te.isPresenting===!0){const Oe=y.xr.getDepthSensingMesh();Oe!==null&&Ae(Oe,q,-1/0,y.sortObjects)}Ae(C,q,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ve,X),ae=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ae&&we.addToRenderList(x,C),this.info.render.frame++,se===!0&&Ue.beginShadows();const K=A.state.shadowsArray;if(Se.render(K,C,q),se===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Q&&T.hasRenderPass())===!1){const Oe=x.opaque,Ie=x.transmissive;if(A.setupLights(),q.isArrayCamera){const Be=q.cameras;if(Ie.length>0)for(let Ve=0,je=Be.length;Ve<je;Ve++){const qe=Be[Ve];Ne(Oe,Ie,C,qe)}ae&&we.render(C);for(let Ve=0,je=Be.length;Ve<je;Ve++){const qe=Be[Ve];ke(x,C,qe,qe.viewport)}}else Ie.length>0&&Ne(Oe,Ie,C,q),ae&&we.render(C),ke(x,C,q)}F!==null&&I===0&&(k.updateMultisampleRenderTarget(F),k.updateRenderTargetMipmap(F)),Q&&T.end(y),C.isScene===!0&&C.onAfterRender(y,C,q),be.resetDefaultState(),L=-1,D=null,E.pop(),E.length>0?(A=E[E.length-1],se===!0&&Ue.setGlobalState(y.clippingPlanes,A.state.camera)):A=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function Ae(C,q,$,Q){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)A.pushLight(C),C.castShadow&&A.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||oe.intersectsSprite(C)){Q&&ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(We);const Oe=ge.update(C),Ie=C.material;Ie.visible&&x.push(C,Oe,Ie,$,ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||oe.intersectsObject(C))){const Oe=ge.update(C),Ie=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ie.copy(C.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ie.copy(Oe.boundingSphere.center)),ie.applyMatrix4(C.matrixWorld).applyMatrix4(We)),Array.isArray(Ie)){const Be=Oe.groups;for(let Ve=0,je=Be.length;Ve<je;Ve++){const qe=Be[Ve],it=Ie[qe.materialIndex];it&&it.visible&&x.push(C,Oe,it,$,ie.z,qe)}}else Ie.visible&&x.push(C,Oe,Ie,$,ie.z,null)}}const Pe=C.children;for(let Oe=0,Ie=Pe.length;Oe<Ie;Oe++)Ae(Pe[Oe],q,$,Q)}function ke(C,q,$,Q){const{opaque:K,transmissive:Pe,transparent:Oe}=C;A.setupLightsView($),se===!0&&Ue.setGlobalState(y.clippingPlanes,$),Q&&fe.viewport(U.copy(Q)),K.length>0&&ot(K,q,$),Pe.length>0&&ot(Pe,q,$),Oe.length>0&&ot(Oe,q,$),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ne(C,q,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Q.id]===void 0){const it=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Q.id]=new En(1,1,{generateMipmaps:!0,type:it?Fn:on,minFilter:Ai,samples:Re.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Pe=A.state.transmissionRenderTarget[Q.id],Oe=Q.viewport||U;Pe.setSize(Oe.z*y.transmissionResolutionScale,Oe.w*y.transmissionResolutionScale);const Ie=y.getRenderTarget(),Be=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(Pe),y.getClearColor(Z),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),ae&&we.render($);const je=y.toneMapping;y.toneMapping=In;const qe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),A.setupLightsView(Q),se===!0&&Ue.setGlobalState(y.clippingPlanes,Q),ot(C,$,Q),k.updateMultisampleRenderTarget(Pe),k.updateRenderTargetMipmap(Pe),xe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,bt=q.length;gt<bt;gt++){const wt=q[gt],{object:xt,geometry:Ye,material:ft,group:ut}=wt;if(ft.side===dn&&xt.layers.test(Q.layers)){const tn=ft.side;ft.side=Yt,ft.needsUpdate=!0,dt(xt,$,Q,Ye,ft,ut),ft.side=tn,ft.needsUpdate=!0,it=!0}}it===!0&&(k.updateMultisampleRenderTarget(Pe),k.updateRenderTargetMipmap(Pe))}y.setRenderTarget(Ie,Be,Ve),y.setClearColor(Z,G),qe!==void 0&&(Q.viewport=qe),y.toneMapping=je}function ot(C,q,$){const Q=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Pe=C.length;K<Pe;K++){const Oe=C[K],{object:Ie,geometry:Be,group:Ve}=Oe;let je=Oe.material;je.allowOverride===!0&&Q!==null&&(je=Q),Ie.layers.test($.layers)&&dt(Ie,q,$,Be,je,Ve)}}function dt(C,q,$,Q,K,Pe){C.onBeforeRender(y,q,$,Q,K,Pe),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(y,q,$,Q,C,Pe),K.transparent===!0&&K.side===dn&&K.forceSinglePass===!1?(K.side=Yt,K.needsUpdate=!0,y.renderBufferDirect($,q,Q,K,C,Pe),K.side=oi,K.needsUpdate=!0,y.renderBufferDirect($,q,Q,K,C,Pe),K.side=dn):y.renderBufferDirect($,q,Q,K,C,Pe),C.onAfterRender(y,q,$,Q,K,Pe)}function Ot(C,q,$){q.isScene!==!0&&(q=le);const Q=w.get(C),K=A.state.lights,Pe=A.state.shadowsArray,Oe=K.state.version,Ie=he.getParameters(C,K.state,Pe,q,$),Be=he.getProgramCacheKey(Ie);let Ve=Q.programs;Q.environment=C.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(C.isMeshStandardMaterial?ue:te).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",Gt),Ve=new Map,Q.programs=Ve);let je=Ve.get(Be);if(je!==void 0){if(Q.currentProgram===je&&Q.lightsStateVersion===Oe)return vt(C,Ie),je}else Ie.uniforms=he.getUniforms(C),C.onBeforeCompile(Ie,y),je=he.acquireProgram(Ie,Be),Ve.set(Be,je),Q.uniforms=Ie.uniforms;const qe=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=Ue.uniform),vt(C,Ie),Q.needsLights=$s(C),Q.lightsStateVersion=Oe,Q.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.lightProbe.value=K.state.probe,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.directionalShadowMap.value=K.state.directionalShadowMap,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotShadowMap.value=K.state.spotShadowMap,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMap.value=K.state.pointShadowMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),Q.currentProgram=je,Q.uniformsList=null,je}function en(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=Ir.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function vt(C,q){const $=w.get(C);$.outputColorSpace=q.outputColorSpace,$.batching=q.batching,$.batchingColor=q.batchingColor,$.instancing=q.instancing,$.instancingColor=q.instancingColor,$.instancingMorph=q.instancingMorph,$.skinning=q.skinning,$.morphTargets=q.morphTargets,$.morphNormals=q.morphNormals,$.morphColors=q.morphColors,$.morphTargetsCount=q.morphTargetsCount,$.numClippingPlanes=q.numClippingPlanes,$.numIntersection=q.numClipIntersection,$.vertexAlphas=q.vertexAlphas,$.vertexTangents=q.vertexTangents,$.toneMapping=q.toneMapping}function cn(C,q,$,Q,K){q.isScene!==!0&&(q=le),k.resetTextureUnits();const Pe=q.fog,Oe=Q.isMeshStandardMaterial?q.environment:null,Ie=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ei,Be=(Q.isMeshStandardMaterial?ue:te).get(Q.envMap||Oe),Ve=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,je=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qe=!!$.morphAttributes.position,it=!!$.morphAttributes.normal,gt=!!$.morphAttributes.color;let bt=In;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(bt=y.toneMapping);const wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xt=wt!==void 0?wt.length:0,Ye=w.get(Q),ft=A.state.lights;if(se===!0&&(Ee===!0||C!==D)){const Wt=C===D&&Q.id===L;Ue.setState(Q,C,Wt)}let ut=!1;Q.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==ft.state.version||Ye.outputColorSpace!==Ie||K.isBatchedMesh&&Ye.batching===!1||!K.isBatchedMesh&&Ye.batching===!0||K.isBatchedMesh&&Ye.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ye.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ye.instancing===!1||!K.isInstancedMesh&&Ye.instancing===!0||K.isSkinnedMesh&&Ye.skinning===!1||!K.isSkinnedMesh&&Ye.skinning===!0||K.isInstancedMesh&&Ye.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ye.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ye.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ye.instancingMorph===!1&&K.morphTexture!==null||Ye.envMap!==Be||Q.fog===!0&&Ye.fog!==Pe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ue.numPlanes||Ye.numIntersection!==Ue.numIntersection)||Ye.vertexAlphas!==Ve||Ye.vertexTangents!==je||Ye.morphTargets!==qe||Ye.morphNormals!==it||Ye.morphColors!==gt||Ye.toneMapping!==bt||Ye.morphTargetsCount!==xt)&&(ut=!0):(ut=!0,Ye.__version=Q.version);let tn=Ye.currentProgram;ut===!0&&(tn=Ot(Q,q,K));let Ii=!1,nn=!1,ds=!1;const St=tn.getUniforms(),jt=Ye.uniforms;if(fe.useProgram(tn.program)&&(Ii=!0,nn=!0,ds=!0),Q.id!==L&&(L=Q.id,nn=!0),Ii||D!==C){fe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(N,"projectionMatrix",C.projectionMatrix),St.setValue(N,"viewMatrix",C.matrixWorldInverse);const Kt=St.map.cameraPosition;Kt!==void 0&&Kt.setValue(N,He.setFromMatrixPosition(C.matrixWorld)),Re.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&St.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),D!==C&&(D=C,nn=!0,ds=!0)}if(Ye.needsLights&&(ft.state.directionalShadowMap.length>0&&St.setValue(N,"directionalShadowMap",ft.state.directionalShadowMap,k),ft.state.spotShadowMap.length>0&&St.setValue(N,"spotShadowMap",ft.state.spotShadowMap,k),ft.state.pointShadowMap.length>0&&St.setValue(N,"pointShadowMap",ft.state.pointShadowMap,k)),K.isSkinnedMesh){St.setOptional(N,K,"bindMatrix"),St.setOptional(N,K,"bindMatrixInverse");const Wt=K.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),St.setValue(N,"boneTexture",Wt.boneTexture,k))}K.isBatchedMesh&&(St.setOptional(N,K,"batchingTexture"),St.setValue(N,"batchingTexture",K._matricesTexture,k),St.setOptional(N,K,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",K._indirectTexture,k),St.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",K._colorsTexture,k));const ln=$.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Qe.update(K,$,tn),(nn||Ye.receiveShadow!==K.receiveShadow)&&(Ye.receiveShadow=K.receiveShadow,St.setValue(N,"receiveShadow",K.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(jt.envMap.value=Be,jt.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(jt.envMapIntensity.value=q.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=S2()),nn&&(St.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&Kn(jt,ds),Pe&&Q.fog===!0&&Xe.refreshFogUniforms(jt,Pe),Xe.refreshMaterialUniforms(jt,Q,ee,z,A.state.transmissionRenderTarget[C.id]),Ir.upload(N,en(Ye),jt,k)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ir.upload(N,en(Ye),jt,k),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&St.setValue(N,"center",K.center),St.setValue(N,"modelViewMatrix",K.modelViewMatrix),St.setValue(N,"normalMatrix",K.normalMatrix),St.setValue(N,"modelMatrix",K.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Wt=Q.uniformsGroups;for(let Kt=0,Kr=Wt.length;Kt<Kr;Kt++){const hi=Wt[Kt];me.update(hi,tn),me.bind(hi,tn)}}return tn}function Kn(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function $s(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,q,$){const Q=w.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),w.get(C.texture).__webglTexture=q,w.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){const $=w.get(C);$.__webglFramebuffer=q,$.__useDefaultFramebuffer=q===void 0};const gn=N.createFramebuffer();this.setRenderTarget=function(C,q=0,$=0){F=C,R=q,I=$;let Q=null,K=!1,Pe=!1;if(C){const Ie=w.get(C);if(Ie.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,Ie.__webglFramebuffer),U.copy(C.viewport),V.copy(C.scissor),Y=C.scissorTest,fe.viewport(U),fe.scissor(V),fe.setScissorTest(Y),L=-1;return}else if(Ie.__webglFramebuffer===void 0)k.setupRenderTarget(C);else if(Ie.__hasExternalTextures)k.rebindTextures(C,w.get(C.texture).__webglTexture,w.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const je=C.depthTexture;if(Ie.__boundDepthTexture!==je){if(je!==null&&w.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(C)}}const Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Pe=!0);const Ve=w.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[q])?Q=Ve[q][$]:Q=Ve[q],K=!0):C.samples>0&&k.useMultisampledRTT(C)===!1?Q=w.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?Q=Ve[$]:Q=Ve,U.copy(C.viewport),V.copy(C.scissor),Y=C.scissorTest}else U.copy(O).multiplyScalar(ee).floor(),V.copy(j).multiplyScalar(ee).floor(),Y=ce;if($!==0&&(Q=gn),fe.bindFramebuffer(N.FRAMEBUFFER,Q)&&fe.drawBuffers(C,Q),fe.viewport(U),fe.scissor(V),fe.setScissorTest(Y),K){const Ie=w.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ie.__webglTexture,$)}else if(Pe){const Ie=q;for(let Be=0;Be<C.textures.length;Be++){const Ve=w.get(C.textures[Be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Be,Ve.__webglTexture,$,Ie)}}else if(C!==null&&$!==0){const Ie=w.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ie.__webglTexture,$)}L=-1},this.readRenderTargetPixels=function(C,q,$,Q,K,Pe,Oe,Ie=0){if(!(C&&C.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=w.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){fe.bindFramebuffer(N.FRAMEBUFFER,Be);try{const Ve=C.textures[Ie],je=Ve.format,qe=Ve.type;if(!Re.textureFormatReadable(je)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(qe)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-Q&&$>=0&&$<=C.height-K&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ie),N.readPixels(q,$,Q,K,Me.convert(je),Me.convert(qe),Pe))}finally{const Ve=F!==null?w.get(F).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,q,$,Q,K,Pe,Oe,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=w.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be)if(q>=0&&q<=C.width-Q&&$>=0&&$<=C.height-K){fe.bindFramebuffer(N.FRAMEBUFFER,Be);const Ve=C.textures[Ie],je=Ve.format,qe=Ve.type;if(!Re.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.bufferData(N.PIXEL_PACK_BUFFER,Pe.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ie),N.readPixels(q,$,Q,K,Me.convert(je),Me.convert(qe),0);const gt=F!==null?w.get(F).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,gt);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bh(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Pe),N.deleteBuffer(it),N.deleteSync(bt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,$=0){const Q=Math.pow(2,-$),K=Math.floor(C.image.width*Q),Pe=Math.floor(C.image.height*Q),Oe=q!==null?q.x:0,Ie=q!==null?q.y:0;k.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Oe,Ie,K,Pe),fe.unbindTexture()};const Je=N.createFramebuffer(),_n=N.createFramebuffer();this.copyTextureToTexture=function(C,q,$=null,Q=null,K=0,Pe=null){Pe===null&&(K!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=K,K=0):Pe=0);let Oe,Ie,Be,Ve,je,qe,it,gt,bt;const wt=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if($!==null)Oe=$.max.x-$.min.x,Ie=$.max.y-$.min.y,Be=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,je=$.min.y,qe=$.isBox3?$.min.z:0;else{const ln=Math.pow(2,-K);Oe=Math.floor(wt.width*ln),Ie=Math.floor(wt.height*ln),C.isDataArrayTexture?Be=wt.depth:C.isData3DTexture?Be=Math.floor(wt.depth*ln):Be=1,Ve=0,je=0,qe=0}Q!==null?(it=Q.x,gt=Q.y,bt=Q.z):(it=0,gt=0,bt=0);const xt=Me.convert(q.format),Ye=Me.convert(q.type);let ft;q.isData3DTexture?(k.setTexture3D(q,0),ft=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(k.setTexture2DArray(q,0),ft=N.TEXTURE_2D_ARRAY):(k.setTexture2D(q,0),ft=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const ut=N.getParameter(N.UNPACK_ROW_LENGTH),tn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ii=N.getParameter(N.UNPACK_SKIP_PIXELS),nn=N.getParameter(N.UNPACK_SKIP_ROWS),ds=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);const St=C.isDataArrayTexture||C.isData3DTexture,jt=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){const ln=w.get(C),Wt=w.get(q),Kt=w.get(ln.__renderTarget),Kr=w.get(Wt.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Kt.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let hi=0;hi<Be;hi++)St&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,w.get(C).__webglTexture,K,qe+hi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,w.get(q).__webglTexture,Pe,bt+hi)),N.blitFramebuffer(Ve,je,Oe,Ie,it,gt,Oe,Ie,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||w.has(C)){const ln=w.get(C),Wt=w.get(q);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Je),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,_n);for(let Kt=0;Kt<Be;Kt++)St?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ln.__webglTexture,K,qe+Kt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ln.__webglTexture,K),jt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,Pe,bt+Kt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wt.__webglTexture,Pe),K!==0?N.blitFramebuffer(Ve,je,Oe,Ie,it,gt,Oe,Ie,N.COLOR_BUFFER_BIT,N.NEAREST):jt?N.copyTexSubImage3D(ft,Pe,it,gt,bt+Kt,Ve,je,Oe,Ie):N.copyTexSubImage2D(ft,Pe,it,gt,Ve,je,Oe,Ie);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else jt?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(ft,Pe,it,gt,bt,Oe,Ie,Be,xt,Ye,wt.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(ft,Pe,it,gt,bt,Oe,Ie,Be,xt,wt.data):N.texSubImage3D(ft,Pe,it,gt,bt,Oe,Ie,Be,xt,Ye,wt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Pe,it,gt,Oe,Ie,xt,Ye,wt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Pe,it,gt,wt.width,wt.height,xt,wt.data):N.texSubImage2D(N.TEXTURE_2D,Pe,it,gt,Oe,Ie,xt,Ye,wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ut),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ii),N.pixelStorei(N.UNPACK_SKIP_ROWS,nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ds),Pe===0&&q.generateMipmaps&&N.generateMipmap(ft),fe.unbindTexture()},this.initRenderTarget=function(C){w.get(C).__webglFramebuffer===void 0&&k.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?k.setTextureCube(C,0):C.isData3DTexture?k.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?k.setTexture2DArray(C,0):k.setTexture2D(C,0),fe.unbindTexture()},this.resetState=function(){R=0,I=0,F=null,fe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class Zr extends $e{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new $t;const n=this,s=t.color!==void 0?new Ge(t.color):new Ge(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||Zr.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Pn,h=new H,d=new H,f=new H,g=new st,_=new H(0,0,-1),p=new Mt,m=new H,M=new H,v=new Mt,x=new st,A=this.camera,b=new En(r,o,{samples:l,type:Fn}),E=new Zt({name:c.name!==void 0?c.name:"unspecified",uniforms:yu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=b.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=x,this.material=E,this.onBeforeRender=function(T,y,S){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(d,f),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(d),g.extractRotation(S.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),M.subVectors(d,_),M.reflect(h).negate(),M.add(d),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(h),A.lookAt(M),A.far=S.far,A.updateMatrixWorld(),A.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const I=A.projectionMatrix;v.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],p.multiplyScalar(2/p.dot(v)),I.elements[2]=p.x,I.elements[6]=p.y,I.elements[10]=p.z+1-a,I.elements[14]=p.w,n.visible=!1;const F=T.getRenderTarget(),L=T.xr.enabled,D=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(b),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(y,A),T.xr.enabled=L,T.shadowMap.autoUpdate=D,T.setRenderTarget(F);const U=S.viewport;U!==void 0&&T.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}Zr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function y2(i){i.traverse(a=>a.layers.enable(1));const e=new Zr(new Vt(120,120),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.001,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:new st},color:{value:new Ge}},vertexShader:`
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
        }`}});e.camera.layers.set(1);const t=e.material;t.transparent=!0,t.depthWrite=!1,e.rotation.x=-Math.PI/2,e.renderOrder=-2;const n=e.onBeforeRender.bind(e),s=new st,r=new st;let o=!0;return e.onBeforeRender=(...a)=>{const c=a[2];!o&&s.equals(c.matrixWorld)&&r.equals(c.projectionMatrix)||(n(...a),s.copy(c.matrixWorld),r.copy(c.projectionMatrix),o=!1)},{mirror:e,invalidate(){o=!0}}}const El=`varying float energy,seed,note,tilt;\r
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
`,Cl=`uniform float time,aspect,pixelRatio,layer,variants;\r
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
`,Ms=[[1668818,6600182],[166097,5227511],[38823,5099745],[31083,5093036],[3706428,8505220],[6856504,11457921],[11514923,14477173],[16498733,16773494],[16752640,16766287],[16088064,16758605],[15092249,16747109],[13840175,15037299],[12720219,15753874],[8069026,12216520],[5320104,9795021],[3162015,7964363]].map(i=>i.map(e=>new Ge(e)));function A2(i){const e={value:1},t={value:0},n={value:1},s={value:1},r={value:new st},o={value:0},a={value:0},c={value:Array.from({length:4},()=>new H(0,0,-10))};let l=0,u=0,h=1;function d(b,E,T){for(const y of f)y.fromLight.copy(y.lightHue.value),y.fromDark.copy(y.darkHue.value);if(u=(u+5)%Ms.length,h=T?1:0,T){g(0);return}c.value[l].set(b,E,a.value),l=(l+1)%c.value.length}const f=[0,12].map(b=>({offset:b,lightHue:{value:new Ge},darkHue:{value:new Ge},fromLight:new Ge,fromDark:new Ge}));function g(b){a.value+=b;const E=a.value/24+u;h=Math.min(1,h+b/1.6);const T=1-ht.smoothstep(h,0,1),y=ht.smoothstep(E%1,0,1);for(const{offset:S,lightHue:R,darkHue:I,fromLight:F,fromDark:L}of f){const D=(Math.floor(E)+S)%Ms.length,U=Ms[D],V=Ms[(D+1)%Ms.length];R.value.lerpColors(U[0],V[0],y).convertLinearToSRGB().lerp(F,T),I.value.lerpColors(U[1],V[1],y).convertLinearToSRGB().lerp(L,T)}}g(0);const _=new si,p=Math.random,m=74,M=new vf().load(new URL("/ipod/assets/music-notes-B852g1zj.png",import.meta.url).href,i,void 0,i);M.flipY=!1;const v=Math.floor(p()*m);for(let b=0;b<2;b++){const E=b===0?4800:3200,T=b===0?8:6,y=new Float32Array((E+T)*3),S=new Float32Array(E+T);for(let X=0;X<E+T;X++){y[X*3]=X<E?p():(X-E+.35*b)/T;const O=Math.floor(p()*18);y[X*3+1]=(O+.5+(p()-.5)*.65)/18,y[X*3+2]=p(),X>=E&&(S[X]=1+(v+(X-E)*17+b*9)%m)}const R=new Ct;R.setAttribute("position",new mn(y.subarray(0,E*3),3));const I=new Zt({transparent:!0,depthWrite:!1,uniforms:{time:t,aspect:n,viewportHeight:s,rotation:r,theme:o,noteAtlas:{value:M},variants:{value:m},pixelRatio:e,layer:{value:b},clock:a,impacts:c,lightHue:f[b].lightHue,darkHue:f[b].darkHue,bend:{value:new Mt(p()*6.28,p()*6.28,1.1+p()*.8,1.9+p()*.9)}},vertexShader:Cl,fragmentShader:El}),F=new Rd(R,I);F.frustumCulled=!1,F.renderOrder=-100+b,_.add(F);const L=new Vt(1,1,128,16).translate(.5,.5,0),D=new Zt({uniforms:I.uniforms,defines:{WATER_SURFACE:1},vertexShader:Cl,fragmentShader:El,side:dn,forceSinglePass:!0,transparent:!0,depthWrite:!1}),U=new $e(L,D);U.frustumCulled=!1,U.renderOrder=-102+b,_.add(U);const V=[],Y=[],Z=[],G=[];for(let X=0;X<T;X++){const O=E+X;for(const[ce,oe]of[[-1,-1],[1,-1],[1,1],[-1,1]])V.push(y[O*3],y[O*3+1],y[O*3+2]),Y.push(ce,oe),Z.push(S[O]);const j=X*4;G.push(j,j+1,j+2,j,j+2,j+3)}const B=new Ct;B.setAttribute("position",new rt(V,3)),B.setAttribute("corner",new rt(Y,2)),B.setAttribute("glyph",new rt(Z,1)),B.setIndex(G);const z=f[1-b],ee=new Zt({uniforms:{...I.uniforms,lightHue:z.lightHue,darkHue:z.darkHue},defines:{NOTE_QUAD:1},vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,transparent:!0,depthWrite:!1}),ve=new $e(B,ee);ve.frustumCulled=!1,ve.renderOrder=-90+b,_.add(ve)}const x=new Ge;function A(b){const{lightHue:E,darkHue:T}=f[b];return"#"+x.lerpColors(E.value,T.value,o.value).getHexString(Ei)}return{group:_,time:t,aspect:n,viewportHeight:s,pixelRatio:e,theme:o,rotation:r,advance:g,ripple:d,displayHue:A}}class b2{position;touched=!1;lastScroll=0;direction=0;velocity=0;lift(){this.touched=!1}reset(){this.position=void 0,this.direction=this.velocity=0,this.lift()}sample(e,t){const n=(Math.round(e*48/Math.PI)+120)%96,s=Math.round(t*1e3),r=s-this.lastScroll;if(!this.touched&&r>15e4&&this.reset(),this.touched=!0,this.position===void 0)return this.position=n,0;let o=n-this.position;if(o>48&&(o-=96),o<-48&&(o+=96),Math.abs(o)<4)return 0;const a=Math.sign(o),c=r>0?Math.floor(1e6*Math.abs(o)/r):0,l=Math.floor(c*360/96);this.velocity=Math.min(16777215,Math.floor((15*this.velocity+l)/16)),(a!==this.direction||r>25e4)&&(this.velocity=0),this.direction=a,this.position=n,this.lastScroll=s;const u=Math.floor(65536/270)*this.velocity>>>12,h=Math.imul(u,u),d=Math.imul(h,h)+32768>>>16;return a*Math.max(1,d)}}function w2(i,e,t,n){const{wheel:s,model:r}=t,o=new Bu,a=new st,c=new Zs,l=new de,u=new H,h=new Pn(new H(0,0,1),-s.z);function d(z,ee){return l.set((z.clientX-ee.left)/ee.width*2-1,1-(z.clientY-ee.top)/ee.height*2),o.setFromCamera(l,e),c.copy(o.ray).applyMatrix4(a),c.direction.z>=0||!c.intersectPlane(h,u)?!1:(u.y-=s.y,!0)}let f=null,g=!1,_=!1,p=null;const m=new b2,M=new de,v=new de;let x,A,b=!1;function E(){b=!0,Math.abs(v.x)>=Math.abs(v.y)?t.pressWheel(Math.sign(v.x),0):t.pressWheel(0,Math.sign(v.y))}function T(z){clearTimeout(A),t.releaseWheel(z),b=!1}let y=!1,S=!1;function R(){t.asleep||(x=window.setTimeout(()=>{y=!0,t.sleep()},1500))}let I=!1,F,L;function D(z){x=window.setTimeout(()=>{L=t.startScan(z),y=!!L},420)}function U(){clearTimeout(x),L?.(),L=void 0,y=!1}function V(){U(),t.setCenterPressed(!0);const z=t.centerHoldAction();return z?(x=window.setTimeout(()=>{y=!0,z()},650),!0):!1}i.addEventListener("keydown",z=>{if(z.key===" "){if(z.preventDefault(),z.stopImmediatePropagation(),z.repeat||S||I||F||f!==null)return;S=!0,t.pressWheel(0,-1),R();return}if(S){z.preventDefault(),z.stopImmediatePropagation();return}if((z.key==="ArrowLeft"||z.key==="ArrowRight")&&(t.canScan||F)){if(z.preventDefault(),z.stopImmediatePropagation(),z.repeat||F||I||f!==null)return;F=z.key;const ee=z.key==="ArrowRight"?1:-1;t.pressWheel(ee,0),D(ee);return}z.key!=="Enter"||F||(z.preventDefault(),!(z.repeat||I||f!==null)&&(V()?I=!0:t.select()))}),i.addEventListener("keyup",z=>{if(z.key===" "&&S){S=!1;const ee=y;U(),T(!1),ee||t.togglePlayback();return}if(z.key===F){const ee=y;F=void 0,U(),T(!1),ee||t.skip(z.key==="ArrowRight"?1:-1);return}z.key!=="Enter"||f!==null||(t.setCenterPressed(!1),I&&(I=!1,y||t.select(),U()))});function Y(){m.reset(),p=null,T(!0),t.setCenterPressed(!1),f=null,S=!1,F=void 0,I=!1,U()}i.addEventListener("blur",Y),window.addEventListener("blur",Y);function Z(){_=!0,t.setCenterPressed(!1),T(!0),U()}function G(z){const ee=Math.atan2(-u.y,u.x),ve=m.sample(ee,z.timeStamp),X=p===null?0:ee-p;if(p=ee,!_&&(ve||Math.hypot(z.clientX-M.x,z.clientY-M.y)>4)&&Z(),!_)return;const O=Math.atan2(Math.sin(X),Math.cos(X)),j=t.turnGameWheel(O,ve!==0);ve&&!j&&t.step(Math.sign(ve),Math.abs(ve))}i.addEventListener("pointerdown",z=>{if(f!==null||S||I||F){z.stopImmediatePropagation();return}if(g=!1,!!z.isPrimary&&(a.copy(r.matrixWorld).invert(),!(!d(z,i.getBoundingClientRect())||Math.hypot(u.x,u.y)>s.radius)&&(z.stopImmediatePropagation(),z.button===0)))if(n(),i.focus({preventScroll:!0}),f=z.pointerId,i.setPointerCapture(f),g=!0,M.set(z.clientX,z.clientY),v.set(u.x,u.y),_=!1,p=null,v.length()<s.centerRadius)V();else{if(G(z),_)return;A=window.setTimeout(E,65),t.canScan&&Math.abs(v.x)>Math.abs(v.y)?D(Math.sign(v.x)):v.y<-Math.abs(v.x)&&R()}},!0),i.addEventListener("pointermove",z=>{if(z.pointerId!==f)return;z.stopImmediatePropagation();const ee=z.getCoalescedEvents?.(),ve=i.getBoundingClientRect();a.copy(r.matrixWorld).invert();for(const X of ee?.length?ee:[z]){const O=d(X,ve)?Math.hypot(u.x,u.y):1/0;O>=s.centerRadius&&O<=s.radius?G(X):(m.lift(),p=null,!_&&Math.hypot(X.clientX-M.x,X.clientY-M.y)>4&&Z())}},!0),i.addEventListener("pointerup",z=>{if(z.pointerId!==f)return;z.stopImmediatePropagation(),f=null,m.lift(),t.setCenterPressed(!1);const ee=y;if(U(),ee||_||Math.hypot(z.clientX-M.x,z.clientY-M.y)>4){T(!0);return}v.length()>=s.centerRadius&&!b&&E(),T(!1),v.length()<s.centerRadius?t.select():v.y>Math.abs(v.x)?t.back():v.x<-Math.abs(v.y)?t.skip(-1):v.x>=Math.abs(v.y)?t.skip(1):t.togglePlayback()},!0);function B(z){z.pointerId===f&&Y()}i.addEventListener("lostpointercapture",B),i.addEventListener("pointercancel",B,!0),i.addEventListener("click",z=>{g&&(z.stopImmediatePropagation(),g=!1)},!0)}const Rl={type:"change"},mc={type:"start"},Xu={type:"end"},wr=new Zs,Pl=new Pn,T2=Math.cos(70*ht.DEG2RAD),Rt=new H,Jt=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Do=1e-6;class E2 extends wf{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Zn,this._lastTargetPosition=new H,this._quat=new Zn().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hr,this._sphericalDelta=new Hr,this._scale=1,this._panOffset=new H,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new H,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R2.bind(this),this._onPointerDown=C2.bind(this),this._onPointerUp=P2.bind(this),this._onContextMenu=O2.bind(this),this._onMouseWheel=N2.bind(this),this._onKeyDown=I2.bind(this),this._onTouchStart=U2.bind(this),this._onTouchMove=F2.bind(this),this._onMouseDown=L2.bind(this),this._onMouseMove=D2.bind(this),this._interceptControlDown=k2.bind(this),this._interceptControlUp=B2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rl),this.update(),this.state=_t.NONE}update(e=null){const t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Jt:n>Math.PI&&(n-=Jt),s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Rt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new H(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(wr.origin.copy(this.object.position),wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wr.direction))<T2?this.object.lookAt(this.target):(Pl.setFromNormalAndCoplanarPoint(this.object.up,this.target),wr.intersectPlane(Pl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Do||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Do||this._lastTargetPosition.distanceToSquared(this.target)>Do?(this.dispatchEvent(Rl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function C2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function R2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function P2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xu),this.state=_t.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_t.DOLLY;break;case ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}break;case ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(mc)}function D2(i){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function N2(i){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(i.preventDefault(),this.dispatchEvent(mc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Xu))}function I2(i){this.enabled!==!1&&this._handleKeyDown(i)}function U2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=_t.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_t.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(mc)}function F2(i){switch(this._trackPointer(i),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_t.NONE}}function O2(i){this.enabled!==!1&&i.preventDefault()}function k2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function B2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z2(i,e,t,n){const s=new de,r=new de,o=new Hr;let a=!1,c=0;function l(){a=!1,s.set(0,0)}i.addEventListener("start",()=>{l(),a=!0,r.set(i.getAzimuthalAngle(),i.getPolarAngle()),c=performance.now()}),i.addEventListener("change",()=>{if(!a)return;const h=i.getAzimuthalAngle(),d=i.getPolarAngle(),f=performance.now(),g=Math.max((f-c)/1e3,.004),_=-Math.expm1(-g/.035),p=h-r.x;s.x=ht.lerp(s.x,Math.atan2(Math.sin(p),Math.cos(p))/g,_),s.y=ht.lerp(s.y,(d-r.y)/g,_),r.set(h,d),c=f}),i.addEventListener("end",()=>{a=!1;const h=(performance.now()-c)/1e3;if(n.matches||h>=.12)return l();s.multiplyScalar(Math.exp(-h/.055)).clampLength(0,5)}),t.addEventListener("pointercancel",l,!0),window.addEventListener("blur",l);function u(h){if(a||s.lengthSq()===0)return;if(n.matches||s.length()<.08)return l();const d=.16,f=Math.exp(-h/d),g=d*(1-f);o.set(i.getDistance(),i.getPolarAngle()+s.y*g,i.getAzimuthalAngle()+s.x*g),o.phi=ht.clamp(o.phi,i.minPolarAngle,i.maxPolarAngle),o.makeSafe(),e.position.setFromSpherical(o).add(i.target),s.multiplyScalar(f),i.update()}return{stop:l,update:u}}function H2(i,e,t,n,s,r,o){const a=e.position.z,c=e.clone(),l=new E2(c,i);l.enableDamping=!1,l.minDistance=8,l.maxDistance=40,l.update();const u=z2(l,c,i,r),h=new H,d=new H,f=new st;l.addEventListener("change",()=>{t.quaternion.copy(c.quaternion).invert(),d.subVectors(l.target,h).applyQuaternion(t.quaternion),h.copy(l.target),e.position.x+=d.x,e.position.y+=d.y,e.position.z=l.getDistance();const E=f.makeRotationFromQuaternion(t.quaternion).elements;n.scale.set(Math.hypot(6.1*E[0],10.4*E[4],1.1*E[8])/6.1,Math.hypot(3*E[2],5*E[6],1.7*E[10])/1.7,1),t.updateMatrixWorld(!0),e.updateMatrixWorld(),o()});const g=new an(0,0,0,"YXZ"),_=new an(0,0,0,"YXZ"),p=new Zn,m=new Zn;let M=0,v=0;const x=new Hr;let A;document.getElementById("reset-view").onclick=()=>{if(A)return;u.stop();const E=performance.now(),T=l.getDistance(),y=l.getAzimuthalAngle(),S=l.getPolarAngle(),R=l.target.clone(),I=e.position.clone(),F=v;l.enabled=!1,A=L=>{const D=r.matches?1:ht.clamp((L-E)/750,0,1),U=1-ht.smootherstep(D,0,1);l.target.copy(R).multiplyScalar(U),x.set(ht.lerp(a,T,U),ht.lerp(Math.PI/2,S,U),y*U),c.position.setFromSpherical(x).add(l.target),l.update(),e.position.set(I.x*U,I.y*U,x.radius),h.copy(l.target),v=F*U,M=l.getAzimuthalAngle(),o(),D===1&&(l.enabled=!0,A=void 0)},A(E)};function b(E,T){A?A(E):u.update(T),g.setFromQuaternion(c.quaternion,"YXZ");const y=g.y-M;v+=Math.atan2(Math.sin(y),Math.cos(y)),M=g.y,_.set(g.x*.32,.6*Math.tanh(v*.55),g.z*.32,"YXZ"),p.setFromEuler(_).invert(),m.slerp(p,r.matches?1:1-Math.exp(-T/.44)),s.makeRotationFromQuaternion(m)}return{gestureCamera:c,update:b,stop:()=>{u.stop(),A=void 0,l.enabled=!0}}}const ys=new H;function hn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ys.copy(e),ys[n]=0,ys.normalize();const l=.5*o/(o+a),u=1-ys.angleTo(i)/c;return Math.sign(ys[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Vr extends ci{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new H,l=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new H,p=.5/o;for(let m=0,M=0;m<h.length;m+=3,M+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[M+0]=hn(_,l,"z","y",r,n),f[M+1]=1-hn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-hn(_,l,"z","y",r,n),f[M+1]=1-hn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-hn(_,l,"x","z",r,e),f[M+1]=hn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-hn(_,l,"x","z",r,e),f[M+1]=1-hn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-hn(_,l,"x","y",r,e),f[M+1]=1-hn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=hn(_,l,"x","y",r,e),f[M+1]=1-hn(_,l,"y","x",r,t);break}}static fromJSON(e){return new Vr(e.width,e.height,e.depth,e.segments,e.radius)}}const qu=2.36,Yu=.485,Zu=.092;function ju(i,e,t){const n=[];for(let s=0;s<4;s++){const r=(s===0||s===3?1:-1)*(i/2-t),o=(s<2?1:-1)*(e/2-t);for(let a=0;a<=12;a++){const c=(s+a/12)*Math.PI/2;n.push(new de(r+t*Math.cos(c),o+t*Math.sin(c)))}}return n}function V2(i,e,t,n){const s=n.map(c=>new de(i[3*c],i[3*c+2])),r=(s[0].y+s[2].y)/2,o=ju(qu,Yu,Zu),a=[...n];for(const c of o)c.y+=r,a.push(i.length/3),i.push(c.x,i[3*n[0]+1],c.y),e.push(0,-1,0);for(const c of pn.triangulateShape(s,[o]))t.push(...c.map(l=>a[l]))}function Ll(i,e,t=!1){const n=[],s=[],r=[];for(const[a,c,l,u]of i){const h=ju(a,c,l),d=h.flatMap((g,_)=>{const p=h[(_+1)%h.length];return!t||Math.abs(p.x-g.x)<1?[g]:Array.from({length:40},(m,M)=>g.clone().lerp(p,M/40))}),f=n.length/3;for(const g of d)if(n.push(g.x,g.y,u),t){const _=Math.max(0,-u-.035),p=(1-ht.smoothstep(Math.abs(g.x),.75,.94))*(1-ht.smoothstep(g.y,-.13,-.06))*ht.smoothstep(_,.02,.14),m=.09+.86*Math.exp(-7.8*_);r.push(m*(1-.66*p),.5)}if(f!==0)for(let g=0;g<d.length;g++){const _=f-d.length+g,p=f-d.length+(g+1)%d.length;s.push(_,p,_+d.length,p,p+d.length,_+d.length)}}const o=new Ct;return o.setAttribute("position",new rt(n,3)),t&&o.setAttribute("uv",new rt(r,2)),o.setIndex(s),o.computeVertexNormals(),new $e(o,e)}function G2(){const i=new si,e=new fn({color:15196633,roughness:.36});i.add(Ll([[qu,Yu,Zu,-.016],[2.358,.483,.091,.001],[2.346,.471,.087,.007],[2.324,.449,.08,.009],[2.253,.378,.058,.009],[2.229,.354,.05,.006],[2.214,.339,.044,.001],[2.202,.327,.04,-.008],[2.196,.321,.038,-.04]],e));const t=new Uint8Array(256*4);for(let A=0;A<256;A++)t.set([A,A,A,255],4*A);const n=new oc(t,256,1);n.magFilter=n.minFilter=It,n.needsUpdate=!0;const s=new fn({color:5460046,metalness:.65,roughness:.36}),r=s.clone();r.aoMap=n,i.add(Ll([[2.196,.321,.038,-.039],[2.187,.311,.034,-.048],[2.175,.302,.032,-.067],[2.172,.3,.031,-.1],[2.17,.297,.03,-.15],[2.17,.297,.03,-.21],[2.17,.297,.03,-.28],[2.17,.297,.03,-.375]],r,!0));const o=new fn({color:1447190,roughness:.78}),a=new $e(new ci(2.18,.305,.04),o);a.position.z=-.39,i.add(a);const c=30,l=.05,u=new Ws,h=.803,d=-.181,f=-.265,g=.0105;u.moveTo(-h,-.377),u.lineTo(h,-.377),u.lineTo(h,d-.012),u.quadraticCurveTo(h,d,h-.012,d);for(let A=c-1;A>=0;A--){const b=(A-(c-1)/2)*l;u.lineTo(b+g,d),u.lineTo(b+g,f),u.quadraticCurveTo(b,f-.012,b-g,f),u.lineTo(b-g,d)}u.lineTo(-h+.012,d),u.quadraticCurveTo(-h,d,-h,d-.012),u.closePath();const _=new fn({color:5657426,roughness:.66,envMapIntensity:.28}),p=new $e(new Br(u,{curveSegments:4,depth:.018,bevelThickness:.002,bevelSize:.002,bevelSegments:3}),_);p.rotation.x=Math.PI/2,p.position.y=-.053,i.add(p);const m=new $e(new Vr(1.615,.039,.207,4,.013),_);m.position.set(0,-.089,-.277),i.add(m);const M=new Eu(new Vr(.013,.007,.069,1,.0025),new fn({color:6840147,roughness:.48,metalness:.68,envMapIntensity:.38}),c);for(let A=0;A<c;A++)M.setMatrixAt(A,new st().makeTranslation((A-(c-1)/2)*l,-.067,-.233));i.add(M);const v=new Ws;v.moveTo(0,-.32),v.lineTo(.015,-.32),v.lineTo(.015,-.24),v.quadraticCurveTo(.022,-.21,.046,-.18),v.quadraticCurveTo(.064,-.153,.035,-.126),v.lineTo(.014,-.117),v.lineTo(.008,-.13),v.quadraticCurveTo(.055,-.15,.034,-.18),v.quadraticCurveTo(.006,-.213,0,-.24),v.closePath();const x=new Br(v,{depth:.033,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2});for(const A of[-1,1]){const b=new $e(x,s);b.rotation.x=Math.PI/2,b.scale.x=-A,b.position.set(A*1.077,.093,0),i.add(b)}return i.rotation.x=Math.PI/2,i}const wi={slotLength:13,slotWidth:3.5,capLength:10.8,capWidth:3.2,travel:2,depth:.55},yi=(-.32+.375)/2,Ls=-1.7,Ur=2.26,Gr=.24;function W2(i,e){const t=i.getAttribute("position"),n=Array.from(t.array),s=Array.from(i.getAttribute("normal").array),r=Array.from(i.index.array),[o,a,,,c,l]=r.splice(e,6),u=t.getY(o),h=[o,a,c,l].map(M=>new de(t.getX(M),-t.getZ(M))),d=[],f=[],g=[{inset:0,drop:0,slope:0},{inset:.065,drop:.02,slope:.5},{inset:.13,drop:.08,slope:1},{inset:.16,drop:.16,slope:Math.PI/2},{inset:.16,drop:wi.depth,slope:Math.PI/2}];for(const{inset:M,drop:v,slope:x}of g){const A=[],b=[],E=(wi.slotWidth/2-M)/10,T=(wi.slotLength-wi.slotWidth)/20;for(let y=0;y<2;y++)for(let S=0;S<=40;S++){const R=(y-.5+S/40)*Math.PI,I=Math.cos(R),F=Math.sin(R),L=Ls+(y===0?T:-T)+E*I,D=-.34750000000000003+E*F;A.push(n.length/3),n.push(L,u-v/10,-D),b.push(new de(L,D)),s.push(-I*Math.sin(x),Math.cos(x),F*Math.sin(x))}d.push(A),f.push(b)}const _=[],p=[];for(let M=0;M<96;M++){const v=2*Math.PI*M/96,x=Ur+Gr*Math.cos(v),A=yi+.32+Gr*Math.sin(v);_.push(new de(x,-A)),p.push(n.length/3),n.push(x,u,A),s.push(0,1,0)}const m=[o,a,c,l,...d[0],...p];for(const M of pn.triangulateShape(h,[f[0],_]))r.push(...M.map(v=>m[v]));for(let M=1;M<d.length;M++){const v=d[M-1],x=d[M];for(let A=0;A<v.length;A++){const b=(A+1)%v.length;r.push(v[A],v[b],x[A],v[b],x[b],x[A])}}i.setIndex(r),i.setAttribute("position",new rt(n,3)),i.setAttribute("normal",new rt(s,3))}function No(i){return Math.max(3,Math.ceil(Math.PI/(4*Math.acos(1-Math.min(1,2e-4/i)))))}function Fr(i,e,t,n,s,r,o=!1,a=s,c=s,l){const u=[],h=[],d=[],f=o?56:No(t+s),g=o?32:No(a),_=No(c),p=4*(f+1),m=i/2-s-t,M=e/2-s-t;function v(b,E,T){const y=Math.cos(b),S=Math.sin(b),R=o&&b<0?2/2.45:1,I=t+s-T*(1-y**R),F=E+T*Math.sign(S)*Math.abs(S)**R,L=y**(2-R),D=Math.sign(S)*Math.abs(S)**(2-R),U=Math.hypot(L,D);for(let V=0;V<4;V++){const Y=V===0||V===3?m:-m,Z=V<2?M:-M;for(let G=0;G<=f;G++){const B=(V+G/f)*Math.PI/2,z=Math.cos(B),ee=Math.sin(B);u.push(Y+I*z,Z+I*ee,F),h.push(L*z/U,L*ee/U,D/U)}}}for(let b=0;b<=g;b++)v((b/g-1)*Math.PI/2,0,a);for(let b=0;b<=_;b++)v(b/_*Math.PI/2,n,c);const x=u.length/3-p;for(let b=0;b<x;b+=p)for(let E=0;E<p;E++){const T=b+E,y=b+(E+1)%p;o&&b===g*p&&E===3*(f+1)-1?V2(u,h,d,[T,y,y+p,T+p]):d.push(T,y,T+p,y,y+p,T+p)}for(const[b,E,T]of[[0,-a,-1],[x,n+c,1]]){if(T>0&&l){const S=Array.from({length:p},(I,F)=>new de(u[3*(b+F)],u[3*(b+F)+1])),R=S.map((I,F)=>b+F);for(const I of l)R.push(u.length/3),u.push(I.x,I.y,E),h.push(0,0,1);for(const I of pn.triangulateShape(S,[l]))d.push(...I.map(F=>R[F]));continue}const y=u.length/3;u.push(0,0,E),h.push(0,0,T);for(let S=0;S<p;S++){const R=b+S,I=b+(S+1)%p;T>0?d.push(y,R,I):d.push(y,I,R)}}const A=new Ct;return A.setAttribute("position",new rt(u,3)),A.setAttribute("normal",new rt(h,3)),A.setIndex(d),o&&W2(A,6*(g*p+f)),new $e(A,r)}function yn(i,e=0,t=.35){return new fn({color:i,metalness:e,roughness:t})}function js(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");t(s);const r=new Ci(n);return r.colorSpace=zt,r.anisotropy=8,r}const gc=new Path2D("M17.1 0.2C17.4 2.6 15.1 5.6 12.4 5.5C12.1 3.2 14.7 0.5 17.1 0.2Z M21.1 8.0C18.1 9.8 18.1 14.2 21.7 15.8C21.0 18.0 18.9 22.4 16.8 22.6C15.3 22.8 14.4 21.6 12.6 21.6C10.9 21.6 9.9 22.8 8.3 22.6C5.9 22.3 2.5 16.9 2.4 12.6C2.2 8.4 4.7 5.6 7.9 5.5C9.9 5.4 11.1 6.7 12.5 6.7C13.9 6.7 15.3 5.2 17.3 5.4C18.8 5.4 20.1 6.2 21.1 8Z"),Ku=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 221 38" fill-rule="evenodd">
  <!-- Outlines traced from ITE EMC & Safety Marks, page 3, Monrad Monsen (2009).
       https://ewh.ieee.org/r5/denver/rockymountainemc/archive/2009/Dec_2009/RMCEMC_Standards_20091215.pdf -->
  <path id="fcc" d="M4.49 1.59C3.87 1.85 2.84 2.71 2.21 3.52 1.08 4.95 1.06 5.31 1.2 20.82L1.34 36.66 4.42 36.82 7.49 36.98 7.49 29.45 7.49 21.91 13.41 22.06 19.32 22.21 20.61 25.37C25.72 37.95 43.42 40.9 52.42 30.68 55.19 27.54 55.15 27.3 51.92 27.3 49.72 27.3 48.84 27.61 46.92 29.08 35.65 37.68 19.74 26.19 25.95 13.93 29.73 6.47 40.25 4.62 47.2 10.19 48.81 11.48 49.69 11.77 51.88 11.77 55.24 11.77 55.25 11.45 51.93 8.04 47.84 3.84 44.28 2.41 37.95 2.41 33.12 2.41 32.58 2.52 29.16 4.28 24.82 6.52 21.67 9.98 20.3 14.04L19.34 16.86 13.4 17.01 7.45 17.16 7.61 12.46 7.76 7.76 14.18 7.49 20.61 7.23 20.77 4.15 20.93 1.07 13.27 1.1C9.06 1.12 5.11 1.34 4.49 1.59M34.66 9.32C25.62 12.55 23.88 22.73 31.47 28.06 35.45 30.86 42.18 30.56 45.78 27.44 47.02 26.36 48.7 24.05 48.7 23.43 48.7 22.56 43.78 23.02 42.36 24.02 38.98 26.41 34.71 25.69 32.63 22.38 29.07 16.68 36.59 11.03 42.36 15.06 43.89 16.13 48.7 16.47 48.7 15.51 48.7 15.21 47.71 13.88 46.5 12.57 43.26 9.05 38.82 7.84 34.66 9.32"/>
  <path id="ce" d="M76.01 1.87C64.6 5.81 60.52 20.52 68.16 30.18 71.09 33.88 75.8 36.44 80.89 37.09L84.27 37.52 84.27 34.62 84.27 31.72 81.07 31.42C66.29 29.99 65.98 7.8 80.72 6.58L84.27 6.28 84.27 3.46 84.27 0.64 81.86 0.67C80.53 0.68 77.9 1.22 76.01 1.87M108.57 1.35C104.88 2.21 102.83 3.47 99.88 6.67 96.19 10.68 95.04 13.59 95.01 19 94.97 28.57 101.71 36.01 111.48 37.17L114.54 37.54 114.54 34.55 114.54 31.56 112.23 31.56C107.86 31.56 102.26 27.51 101.31 23.67L100.88 21.9 106.1 21.9 111.32 21.9 111.32 19 111.32 16.1 106.17 16.1C100.47 16.1 100.3 15.94 102.34 12.32 104.09 9.21 107.7 6.93 111.48 6.57L114.54 6.28 114.54 3.46C114.54 0.32 113.9 0.09 108.57 1.35"/>
  <path id="vcci" d="M131.84 2.5C128.39 2.88 127.65 3.12 127.21 3.97 125.74 6.79 125.9 32.55 127.39 34.19 129.53 36.56 168.3 36.82 170.74 34.49 171.79 33.49 172.37 25.91 172.2 15.18 172.01 2.44 172.45 3.22 164.92 2.44 158.77 1.8 137.73 1.84 131.84 2.5M136.48 3.82C131.39 4.06 129.31 4.34 129.03 4.8 127.82 6.75 127.37 30.05 128.51 32.16 129.39 33.8 131.34 33.96 150.54 33.96 167.05 33.95 168.53 33.88 169.3 33.11 170.06 32.35 170.16 30.93 170.3 18.78 170.45 5.44 170.44 5.29 169.44 4.75 167.35 3.63 150.25 3.15 136.48 3.82M139.6 7.15C131.34 7.56 131.5 7.44 131.36 13.54 131.13 23.65 131.47 28.68 132.44 29.69 133.8 31.09 164.45 31.17 165.85 29.78 167.5 28.13 167.89 11.13 166.33 8.72 165.75 7.82 165.08 7.66 160.78 7.39 152.24 6.87 146.58 6.81 139.6 7.15M135.62 8.87L133.4 9.07 133.09 12.02C132.71 15.56 132.96 27.82 133.42 28.27 134.87 29.72 163.31 29.58 164.77 28.12 165.22 27.68 165.44 25.09 165.56 18.79L165.73 10.06 164.61 9.45C163.5 8.83 140.95 8.38 135.62 8.87M149.87 12.74C146.92 14.52 145.8 19.11 147.51 22.33 149.07 25.26 153.61 27 156.15 25.64 157.86 24.72 156.74 23.78 154.27 24.07 147.9 24.83 146.02 15.48 152.23 13.91 153.3 13.64 154.51 13.62 155.17 13.86 156.39 14.32 157.18 13.64 156.75 12.51 156.4 11.59 151.49 11.75 149.87 12.74M137.61 18.76L137.61 24.22 138.98 24.22C140.22 24.22 140.64 23.74 143.26 19.32 146.1 14.52 146.6 13.3 145.72 13.3 144.95 13.3 143.78 13.87 143.78 14.24 143.78 14.92 139.86 21.38 139.45 21.38 139.22 21.38 139.03 19.56 139.03 17.34 139.03 14.07 138.9 13.3 138.32 13.3 137.73 13.3 137.61 14.22 137.61 18.76M159.58 13.64C159.15 13.79 158.98 15.32 158.98 19.04 158.98 23.91 159.04 24.22 159.93 24.22 160.82 24.22 160.88 23.91 160.88 19.03 160.88 13.88 160.72 13.23 159.58 13.64M150.94 16.93C149.71 18.5 149.71 19.21 150.94 20.95 151.7 22.02 152.29 22.32 153.59 22.32 155.65 22.32 155.54 21.43 153.37 20.46 151.15 19.46 151.49 17.49 153.95 17.03 155.65 16.72 155.38 15.67 153.59 15.67 152.36 15.67 151.67 16 150.94 16.93"/>
  <path id="ctick" d="M196.43 1.15C187.3 3.35 182.18 10.05 182.18 19.8 182.18 25.72 183.53 29.21 187.25 32.93 190.98 36.66 194.46 38 200.44 38 208.6 38 213.24 35.37 217.19 28.52 219.33 24.8 220.23 16.87 218.77 14.51 218.6 14.24 215.39 17.09 211.64 20.84 202.56 29.93 201.19 30.96 199.43 30.04 196.39 28.46 195.74 27.31 195.08 22.24 194.12 14.91 195.51 11.74 199.69 11.74L201.61 11.74 202 15.33C202.59 20.93 203.13 20.95 208.77 15.55 214.71 9.86 215.71 8.82 215.71 8.39 215.71 8.21 214.64 7.04 213.34 5.79 209.11 1.76 201.99-0.2 196.43 1.15"/>
</svg>
`,X2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 115.405 32.127">\r
  <!-- Steve Jobs, via https://commons.wikimedia.org/wiki/File:Steve_Jobs_signature.svg -->\r
  <path d="M1.083,21.714c3.581-2.6,7.1-5.293,10.52-8.1c1.794-1.473,3.783-2.999,5.189-4.868c2.44-3.243,1.304,1.738,0.855,3.121 c-0.392,1.207-0.931,2.358-1.563,3.457c-1.505,2.619-3.861,0.331-5.184-1.121c-0.653-0.717-1.71,0.348-1.061,1.061 c3.236,3.553,6.17,3.802,8.373-0.771c0.411-0.853,3.811-9.377,0.066-8.854c-1.528,0.214-2.325,1.848-3.267,2.883 c-1.52,1.671-3.338,3.101-5.079,4.529c-3.118,2.56-6.345,4.997-9.609,7.367C-0.448,20.981,0.299,22.283,1.083,21.714 L1.083,21.714z"/>\r
  <path d="M34.325,0.086c-3.309,1.644-6.099,4.23-8.26,7.193c-1.268,1.736-4.383,7.741-1.497,9.432 c3.147,1.844,13.155-6.106,11.57-9.438c-1.793-3.77-9.793,6.985-8.197,10.557c3.325,7.448,11.625-7.326,12.744-9.718 c0.405-0.867-0.772-1.587-1.295-0.758c-0.875,1.388-5.464,8.436-2.558,9.796c3.772,1.766,6.271-4.255,7.262-6.885 c0.304-0.808-0.965-1.308-1.371-0.578c-2.206,3.96,2.027,6.27,5.157,3.536c1.328-1.16,3.15-2.747,2.881-4.689 c-0.153-1.101-1.688-0.436-2.137-0.084c-0.991,0.776-7.61,7.429-4.212,8.534c3.96,1.288,8.636-5.643,10.605-8.206 c-0.432-0.253-0.863-0.505-1.295-0.758c-0.787,1.513-3.6,5.72-2.333,7.425c0.219,0.294,0.481,0.409,0.847,0.345 c1.644-0.294,2.851-2.355,3.911-3.477c1.404-1.484,2.392,0.462,3.896,1.148c4.396,2.006,7.931-4.104,9.641-7.017 c0.491-0.836-0.806-1.591-1.295-0.758c-1.625,2.769-4.58,8.313-8.505,6.003c-0.721-0.424-1.581-1.707-2.515-1.707 c-1.57,0-2.747,1.747-3.667,2.773c-2.387,2.666,0.693-2.785,1.314-3.979c0.459-0.883-0.72-1.506-1.295-0.758 c-0.854,1.111-1.775,2.167-2.71,3.21c-0.707,0.79-1.466,1.525-2.234,2.254c-0.257,0.243-3.767,2.461-3.641,1.776 c0.335-1.828,2.31-3.655,3.544-4.898c1.835-1.849-1.862,1.956-1.05,1.091c-0.508,0.395-1.015,0.788-1.522,1.183 c-2.008-0.513-2.705-1.243-2.092-2.19c-0.457-0.193-0.914-0.386-1.371-0.578c-0.328,0.871-0.728,1.7-1.145,2.531 c-0.62,1.238-4.406,3.866-3.55,1.079c0.577-1.88,1.687-3.707,2.732-5.365c-0.432-0.253-0.863-0.505-1.295-0.758 c-1.522,3.253-3.382,6.456-5.82,9.104c-0.553,0.6-4.986,4.088-4.255-0.784c0.201-1.337,0.949-2.581,1.619-3.729 c0.551-0.944,1.25-1.791,1.974-2.605c0.394-0.441,2.243-1.944,1.386-0.436c-1.058,1.863-3.002,3.444-4.676,4.723 c-2.249,1.716-5.183,3.079-4.252-1.311c1.006-4.749,5.503-8.842,9.717-10.936C35.949,0.95,35.188-0.343,34.325,0.086 L34.325,0.086z"/>\r
  <path d="M17.705,6.149c4.844,0.46,10.066,0.952,14.866-0.026c0.947-0.193,0.546-1.64-0.398-1.447 c-4.648,0.948-9.775,0.42-14.467-0.026C16.742,4.558,16.75,6.059,17.705,6.149L17.705,6.149z"/>\r
  <path d="M73.839,13.123c5.137,1.601,13.068-5.896,16.396-8.526c-0.393-0.303-0.785-0.605-1.178-0.909 c-2.965,4.024-5.973,8.018-9.006,11.989c-3.881,5.08-7.712,10.938-12.543,15.192c-0.728,0.641,0.338,1.697,1.061,1.061 c4.677-4.119,8.344-9.727,12.122-14.641c3.265-4.246,6.484-8.531,9.661-12.844C90.9,3.7,89.782,3.055,89.174,3.536 c-2.719,2.149-10.637,9.48-14.937,8.14C73.312,11.388,72.918,12.836,73.839,13.123L73.839,13.123z"/>\r
  <path d="M79.083,16.047c4.24-2.226,13.07-2.992,15.363-8.048c0.33-0.728-0.362-1.596-1.166-1.355 c-2.436,0.728-4.558,3.172-6.148,5.013c-2.701,3.128-1.733,7.558,2.788,4.679c2.242-1.428,3.884-4.233,5.197-6.472 c0.425-0.724-1.527-0.022-0.053,0.088c1.218,0.092,2.351-0.367,3.467-0.802c0.314-0.122,13.683-7.056,8.152-8.577 c-3.808-1.047-9.869,9.673-11.22,12.178c-1.656,3.071-1.266,7.479,2.846,4.199c0.989-0.79,9.202-9.808,4.883-10.704 c-0.347-0.071-0.651,0.048-0.847,0.345c-1.67,2.526-0.65,7.192,2.947,5.808c1.353-0.521,2.586-1.479,3.79-2.267 c1.241-0.813,5.406-3.459,3.909,0.065c-0.331,0.781-2.038,4.104-3.025,3.564c1.749,0.955,3.194,0.727,4.937,0.029 c0.887-0.355,0.5-1.807-0.398-1.447c-2.567,1.028-7.533-3.086-8.486,1.265c-0.478,2.181,2.471,2.936,3.933,2.329 c2.214-0.919,7.898-10.394,2.911-9.309c-1.693,0.368-3.09,1.28-4.537,2.207c-1.684,1.079-5.193,4.226-5.07,0.085 c0.105-3.545-1.487,1.916-2.311,3.142c-0.53,0.791-5.583,6.092-5.047,3.56c0.938-4.423,5.199-8.873,8.293-11.934 c0.264-0.261,2.646-1.719,1.65-0.61c-0.926,1.031-2.516,1.788-3.69,2.49c-1.163,0.695-5.667,3.901-7.067,2.852 c-0.322-0.241-0.846-0.06-1.026,0.269c-1.177,2.144-2.592,4.147-4.327,5.873c-2.763,1.215-3.564,1.003-2.408-0.636 c0.531-0.961,1.367-1.791,2.114-2.585c1.074-1.14,2.308-2.167,3.633-2.998c-0.211-0.655-0.499-0.646-0.865,0.026 c-0.697,0.575-1.428,1.104-2.191,1.587c-1.56,1.04-3.199,1.896-5.074,2.12c-2.245,0.268-4.637,1.64-6.612,2.677 C77.469,15.201,78.228,16.496,79.083,16.047L79.083,16.047z"/>\r
</svg>\r
`;function q2(i,e){const t=i.geometry.getAttribute("position"),n=[];for(let c=0;c<t.count;c++)n.push(.5-t.getX(c)/6.1,.5+t.getY(c)/10.4);i.geometry.setAttribute("uv",new rt(n,2));const s=Dl(!1),r=Dl(!0);function o(c){e.roughnessMap=c,e.metalnessMap=c,e.bumpMap=c,e.needsUpdate=!0}let a=!1;return o(s),c=>{a!==c&&(a=c,o(a?r:s))}}function Dl(i){const e=document.createElement("canvas");e.width=1220,e.height=2080;const t=e.getContext("2d",{willReadFrequently:!0});if(t.scale(2,2),i){const l=t.createImageData(e.width,e.height);for(let h=0;h<l.data.length;h+=4)l.data[h]=70,l.data[h+1]=0,l.data[h+2]=255,l.data[h+3]=255;t.putImageData(l,0,0);const u=new Ci(e);return u.colorSpace=An,u.anisotropy=8,u}t.fillStyle=t.strokeStyle="#fff",t.textAlign="center",t.save(),t.translate(253,358),t.scale(4.45,4.45),t.fill(gc),t.restore(),t.font="500 79px Arial",t.fillText("iPod",305,599,153),t.save(),t.translate(305,704),t.scale(1.65,1.65),t.translate(-115.405/2,-32.127/2),new DOMParser().parseFromString(X2,"image/svg+xml").querySelectorAll("path").forEach(l=>t.fill(new Path2D(l.getAttribute("d")))),t.restore(),t.lineWidth=3.2,t.beginPath(),t.roundRect(251,809,108,49,7),t.stroke(),t.font="bold 30px Arial",t.fillText("30GB",305,845),t.font="10px Arial",t.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451),t.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426);const s=new DOMParser().parseFromString(Ku,"image/svg+xml");t.save(),t.translate(305-221/2,930),s.querySelectorAll("path").forEach(l=>{t.fill(new Path2D(l.getAttribute("d")),"evenodd")}),t.restore();const r=t.getImageData(0,0,e.width,e.height),o=r.data,a=e.width*4;for(let l=0;l<o.length;l+=4){const u=l+3,h=o[u]/255;let d=0;if(h>0){const f=Math.min(o[u-8],o[u+8],o[u-2*a],o[u+2*a],o[u-a-4],o[u-a+4],o[u+a-4],o[u+a+4])/255;d=h*.4+f*.6}o[l]=255*(1-d),o[l+1]=12+43*h,o[l+2]=255-27*h}for(let l=3;l<o.length;l+=4)o[l]=255;t.putImageData(r,0,0);const c=new Ci(e);return c.colorSpace=An,c.anisotropy=8,c}function Ks(){const i=document.createElement("canvas");i.width=640,i.height=480;const e=i.getContext("2d");e.scale(2,2);const t=new Ci(i);return t.colorSpace=zt,t.anisotropy=8,{ctx:e,texture:t}}const Io=[..."0123456789"],Uo=5;function Y2(i){const{ctx:e,texture:t}=Ks(),n=[];let s="",r="0",o=!1,a=0,c=0;function l(){const m=Io.slice();for(s="";s.length<4;)s+=m.splice(Math.floor(Math.random()*m.length),1)[0];n.length=0,r="0",o=!1,a=c=0}function u(){return n.at(-1)?.score==="4A0B"}function h(m,M,v,x,A,b=!1){e.font=(b?"600 ":"")+x+'px "Source Sans 3", sans-serif',e.fillStyle=A,e.fillText(m,M,v)}function d(){const m="#273846",M="#566a7a";e.fillStyle="#f5f7f9",e.fillRect(0,0,320,240);const v=e.createLinearGradient(0,0,0,22);v.addColorStop(0,"#fbfdff"),v.addColorStop(1,"#adbcc9"),e.fillStyle=v,e.fillRect(0,0,320,22),e.textAlign="center",h(o?"Guess History":"1A2B",160,17,17,m,!0),e.textAlign="left",h("Guess",12,42,14,M,!0),e.textAlign="right",h("Result",306,42,14,M,!0);const x=n.slice(a,a+Uo);if(x.length||(e.textAlign="center",h("Guess four different digits.",160,97,17,m),h("A: right position   B: other position",160,120,15,M)),x.forEach((A,b)=>{const E=47+b*23;e.fillStyle=b%2?"#f4f6f9":"#e5ecf2",e.fillRect(0,E,320,23),e.textAlign="left",h(String(a+b+1),12,E+17,14,M),h(A.code.split("").join("  "),51,E+18,18,m,!0),e.textAlign="right",h(A.score,306,E+18,18,m,!0)}),e.textAlign="center",o)h(x.length?a+1+"–"+(a+x.length)+" of "+n.length:"No guesses yet",160,191,16,m),h("Turn to scroll · Center to return",160,222,15,M);else if(u())h("Code cracked in "+n.length+"!",160,191,20,m,!0),h("Center: new game · Play: history",160,222,15,M);else{for(let A=0;A<4;A++){const b=84+A*39,E=A===r.length-1;e.fillStyle=E?"#337ccc":"#e0e7ee",e.fillRect(b,168,35,36),h(r[A]??"–",b+17.5,194,23,E?"#fff":m,!0)}h((r.length===4?"Center: submit":"Center: next digit")+" · Play: history",160,228,15,M)}t.needsUpdate=!0,i()}function f(){a=Math.max(0,n.length-Uo)}function g(){o=!o,c=0,f(),d()}function _(m){c+=m;const M=Math.trunc(c/.2);if(M){if(c-=M*.2,o)a=Math.max(0,Math.min(Math.max(0,n.length-Uo),a+M));else if(!u()){const v=r.slice(0,-1),x=Io.filter(b=>!v.includes(b)),A=x.indexOf(r.slice(-1));r=v+x[((A+M)%x.length+x.length)%x.length]}d()}}function p(){if(o)return g();if(u())l();else if(r.length<4)r+=Io.find(m=>!r.includes(m));else{const m=[...r].filter((v,x)=>s[x]===v).length,M=[...r].filter(v=>s.includes(v)).length;n.push({code:r,score:m+"A"+(M-m)+"B"}),r="0",f()}d()}return l(),{texture:t,hint:"Turn to change a digit. Center confirms. Play/Pause opens guess history.",open(){c=0,d()},close(){o=!1,f()},move:_,press:p,pause:g,back(){if(o)g();else if(!u()&&r.length>1)r=r.slice(0,-1),d();else return!1;return!0}}}const Z2=[0,15,30,60,90,120],Fo=6e4;function j2(i,e,t=n=>n){const n=Number(Qt("sleepDeadline"));let s=Number.isFinite(n)&&n>0?n:0,r;function o(){clearTimeout(r),s&&(s=0,Ht("sleepDeadline","0"))}function a(){return Math.max(0,Math.ceil((s-Date.now())/Fo))}function c(){if(clearTimeout(r),!s)return;const u=a();u?r=window.setTimeout(c,s-Date.now()-(u-1)*Fo):(o(),i()),e()}const l={name:"Sleep Timer",value:()=>a()?a()+" "+t("Minutes"):t("Off"),children:Z2.map(u=>({name:u?u+" Minutes":"Off",action(){return s=u?Date.now()+u*Fo:0,Ht("sleepDeadline",String(s)),c(),"back"}}))};return document.addEventListener("visibilitychange",c),window.addEventListener("pageshow",c),{menu:l,remaining:a,update:c,cancel:o}}function K2(i,e,t,n){const s=js(640,64,()=>{}),r=s.image.getContext("2d"),o=new jn({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),a=i(new $e(new Vt(5.04,.504),o),0,e-1.48,t+.002);a.visible=!1;let c;function l(){clearTimeout(c),a.visible=!1,n()}return{hide:l,show(u){r.clearRect(0,0,640,64),r.font='600 32px "Source Sans 3", sans-serif';const h=Math.min(630,Math.ceil(r.measureText(u).width)+48),d=r.createLinearGradient(0,4,0,60);d.addColorStop(0,"#fff"),d.addColorStop(1,"#d5dee7"),r.fillStyle=d,r.strokeStyle="#788795",r.lineWidth=2,r.beginPath(),r.roundRect((640-h)/2,4,h,56,8),r.fill(),r.stroke(),r.fillStyle="#252b30",r.textAlign="center",r.textBaseline="middle",r.fillText(u,320,32),s.needsUpdate=!0,a.visible=!0,n(),clearTimeout(c),c=window.setTimeout(l,8e3)}}}async function Tr(i,e){const t=await new Promise((n,s)=>{const r=indexedDB.open("ipod.voiceMemos",1);r.onupgradeneeded=()=>r.result.createObjectStore("recordings"),r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)});try{return await new Promise((n,s)=>{const r=t.transaction("recordings",i),o=e(r.objectStore("recordings"));r.oncomplete=()=>n(o.result),r.onabort=()=>s(r.error)})}finally{t.close()}}function J2(i,e,t){const n={name:"Voice Memos",children:[],prepare:E},s=new Audio;let r=[],o,a,c=!1,l=!1,u=!1,h=0,d=0,f=0,g,_=Qt("memoQuality")==="Stereo"?"Stereo":"Mono",p="";const m=new Intl.DateTimeFormat("en-US",{month:"numeric",day:"numeric"}),M=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),v=new Map;function x(D){const U=v.get(D);if(U)return U;const V=m.format(D)+" "+M.format(D),Y={name:V},Z={initialIndex:()=>0,name:"Delete",heading:"Delete "+V+"?"};let G=!1;async function B(){if(!G){G=!0;try{await Tr("readwrite",z=>z.delete(D))}catch{G=!1,Z.heading="Could not delete. Retry?",b();return}g===D&&T(),r=r.filter(z=>z!==D),v.delete(D),b(),t(Y,Z)}}return Z.children=[{name:"Cancel",action:()=>"back"},A("Delete",()=>{B()})],Y.children=[A("Play",()=>{y(D)}),Z],v.set(D,Y),Y}function A(D,U,V){return{name:D,value:()=>V??"",action(){return U(),"stay"}}}function b(){if(c||l)n.children=[{name:c?"Waiting for microphone…":"Saving…"}];else if(a)n.children=[A("Retry Save",()=>{R()}),{name:p}];else if(o){const D=o.state==="paused";n.children=[A(D?"Resume":"Pause",S),A("Stop and Save",I)]}else n.children=[A("Record Now",()=>{F()}),A("Quality",()=>{_=_==="Mono"?"Stereo":"Mono",Ht("memoQuality",_),b()},_==="Stereo"?"High":"Low"),...r.map(x)],p&&n.children.splice(1,0,{name:p});u&&i()}async function E(){u=!0,b();try{r=(await Tr("readonly",D=>D.getAllKeys())).map(Number).reverse()}catch{p="Local storage unavailable"}b()}function T(){d++,g=void 0,s.pause();const D=s.getAttribute("src");D&&(s.removeAttribute("src"),s.load(),URL.revokeObjectURL(D))}async function y(D){if(g===D&&!s.paused){s.pause(),b();return}g!==D&&T();const U=++d;try{if(g!==D){const V=await Tr("readonly",Y=>Y.get(D));if(!u||U!==d)return;s.src=URL.createObjectURL(V),g=D}e(),await s.play()}catch{U===d&&(T(),p="Unable to play memo")}b()}s.onended=()=>{T(),b()};function S(D=n){if(D!==n){for(const[U,V]of v)V===D&&y(U);return}if(o?.state==="recording")o.pause();else if(o?.state==="paused")o.resume();else if(g!==void 0){y(g);return}b()}async function R(){if(!(!a||l)){l=!0,b();try{await Tr("readwrite",D=>D.add(a,f)),r=[f,...r],a=void 0,p=""}catch{p="Could not save locally"}finally{l=!1,b()}}}function I(){o&&o.state!=="inactive"&&o.stop()}async function F(){if(c||o||l||a)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){p="Microphone unavailable",b();return}T(),c=!0;const D=++h;b();let U;try{const V=_==="Stereo";if(U=await navigator.mediaDevices.getUserMedia({audio:{channelCount:{ideal:V?2:1},sampleRate:{ideal:V?44100:22050}}}),D!==h){U.getTracks().forEach(B=>B.stop());return}const Y=U,Z=new MediaRecorder(Y),G=[];Z.ondataavailable=B=>{B.data.size&&G.push(B.data)},Z.onstop=()=>{Y.getTracks().forEach(B=>B.stop()),o=void 0,G.length?(a=new Blob(G,{type:Z.mimeType||G[0].type}),R()):(p="No audio recorded",b())},e(),Z.start(),o=Z,f=Date.now(),p=""}catch(V){U?.getTracks().forEach(Y=>Y.stop()),D===h&&(p=V instanceof DOMException&&V.name==="NotAllowedError"?"Microphone access denied":"Microphone unavailable")}finally{D===h&&(c=!1,b())}}function L(){u=!1,h++,c=!1,I(),T()}return window.addEventListener("pagehide",L),{menu:n,toggle:S,close:L}}const $2=[`Dear Steve,

On a train today you might see someone talking to a phone in one language and a stranger hearing them in another. Things like that are becoming ordinary. I wish you were here to see it.`,"I asked an AI to help me build your iPod again. It wrote code in seconds. I spent much longer turning the little iPod over, trying to get the light on its steel back just right. I thought you’d understand.",`Thank you for making the iPod, Steve. You gave us the simple pleasure of picking a song, slipping it into a pocket, and watching the world go by. I wanted to give a little of that back to you.

Su`];function Q2(i,e){const t=i.getContext("2d"),n=48,s=new Uint16Array(n+1);let r,o,a=[],c,l=[0,0,0],u=0;function h(S,R){a.forEach((I,F)=>{S[F]!==l[F]&&I.gain.setTargetAtTime(S[F],I.context.currentTime,.012)}),c&&R!==u&&c.gain.setTargetAtTime(10**(R/20),c.context.currentTime,.012),l=S,u=R}const d=new Uint8Array(1024),f=new Float32Array(n),g=320,_=220;let p,m="",M="";const v=matchMedia("(prefers-reduced-motion: reduce)"),x=new Set;let A=0,b=-1/0;function E(S){const R=p===void 0?0:Math.max(0,S-p);if(p!==void 0&&R>=g+_){i.hidden=!0,p=void 0;return}if(A=requestAnimationFrame(E),!o||!t||S-b<(v.matches?200:32))return;b=S,p===void 0&&o.getByteFrequencyData(d);const I=(1-Math.min(1,R/g))**2,F=1-Math.max(0,R-g)/_,L=i.width/2,D=L/n,U=i.height*.8;t.clearRect(0,0,i.width,i.height);const V=e(0),Y=e(1);if(V!==m||Y!==M){const Z=t.createLinearGradient(0,0,i.width,0);Z.addColorStop(0,V),Z.addColorStop(1,Y),t.fillStyle=Z,m=V,M=Y}for(let Z=0;Z<n;Z++){if(p===void 0){let z=0;for(let ee=s[Z];ee<s[Z+1];ee++)z=Math.max(z,d[ee]);f[Z]=(z/255)**2*(U-3)}const G=2+f[Z]*I,B=F*Math.min(1,(n-Z)/6);for(const z of[L+Z*D,L-(Z+1)*D])t.globalAlpha=B,t.fillRect(z+1,U-G,D-2,G),t.globalAlpha=B*.2,t.fillRect(z+1,U+2,D-2,G*.19)}}function T(){if(cancelAnimationFrame(A),!o||document.hidden||!x.size&&(i.hidden||v.matches)){p=void 0,i.hidden=!0;return}x.size?(p=void 0,i.hidden=!1):p??=performance.now(),A=requestAnimationFrame(E)}document.addEventListener("visibilitychange",T);function y(S,R=!1){let I=!1;S.addEventListener("playing",()=>{x.add(S),T()});for(const F of["pause","waiting","ended","emptied","error"])S.addEventListener(F,()=>{x.delete(S),T()});return async function(){if(!(!t||!window.AudioContext))try{if(r??=new AudioContext,r.state!=="running"&&await r.resume(),I)return;if(!o){const D=r.createAnalyser();D.fftSize=d.length*2,D.smoothingTimeConstant=.78;for(let U=0;U<=n;U++){const V=40*350**(U/n);s[U]=Math.min(d.length,Math.max(U?s[U-1]+1:1,Math.round(V*D.fftSize/r.sampleRate)))}D.connect(r.destination),o=D}let L=r.createMediaElementSource(S);R&&(a=[160,1100,4500].map((D,U)=>{const V=r.createBiquadFilter();return V.type=["lowshelf","peaking","highshelf"][U],V.frequency.value=D,V.gain.value=l[U],L.connect(V),L=V,V}),c=r.createGain(),c.gain.value=10**(u/20),L.connect(c),L=c),L.connect(o),I=!0,T()}catch{T()}}}return{connect:y,configure:h}}const eg="modulepreload",tg=function(i){return"/ipod/"+i},Nl={},Ju=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(l){return Promise.all(l.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=o?.nonce||o?.getAttribute("nonce");s=c(t.map(l=>{if(l=tg(l),l in Nl)return;Nl[l]=!0;const u=l.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":eg,u||(d.as="script"),d.crossOrigin="",d.href=l,a&&d.setAttribute("nonce",a),document.head.appendChild(d),u)return new Promise((f,g)=>{d.addEventListener("load",f),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};function ng(i,e,t){const n=getComputedStyle(e),s=e.offsetTop,r=e.offsetWidth,o=e.firstElementChild.clientHeight;i.save(),i.fillStyle=getComputedStyle(e.closest(".ipod-lcd")).backgroundColor,i.fillRect(0,s,i.canvas.width,i.canvas.height-s),i.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,i.textBaseline="middle";for(const a of Array.from(e.children)){const c=a,l=c.offsetTop,u=c.classList.contains("selected");if(u){const _=i.createLinearGradient(0,l,0,l+o);_.addColorStop(0,"#6eb6f8"),_.addColorStop(1,"#2371ce"),i.fillStyle=_,i.fillRect(0,l,r,o)}i.fillStyle=u?"white":n.color;const h=l+o/2,d=c.querySelector(".lcd-setting-value"),f=c.querySelector(".lcd-menu-arrow"),g=d?d.offsetLeft:r-(f?38:14);i.save(),i.beginPath(),i.rect(14,l,Math.max(0,g-14),o),i.clip(),i.fillText(c.firstChild?.textContent??"",14,h),i.restore(),d&&i.fillText(d.textContent??"",d.offsetLeft,h),f&&(i.beginPath(),i.moveTo(r-28,h-8),i.lineTo(r-20,h),i.lineTo(r-28,h+8),i.lineWidth=4,i.strokeStyle=i.fillStyle,i.stroke())}if(!t.hidden){const a=i.canvas.width,c=i.createLinearGradient(r,0,a,0);c.addColorStop(0,"#b8c1ca"),c.addColorStop(.17,"#dbe2e8"),c.addColorStop(1,"#eaf0f4"),i.fillStyle=c,i.fillRect(r,s,a-r,t.offsetHeight);const l=t.firstElementChild,u=i.createLinearGradient(r,0,a,0);u.addColorStop(0,"#6388ae"),u.addColorStop(.09,"#77a3cf"),u.addColorStop(.24,"#b9d8ef"),u.addColorStop(.36,"#89b5df"),u.addColorStop(.6,"#7caddd"),u.addColorStop(1,"#94bfe9"),i.fillStyle=u,i.fillRect(r,s+l.offsetTop,a-r,l.offsetHeight)}i.restore()}function ig(i,e){const t=document.createElement("canvas");t.width=640,t.height=480,t.setAttribute("layoutsubtree",""),t.setAttribute("content","drawable"),i.setAttribute("drawable","");const n=document.createElement("div");n.className="lcd-source",n.setAttribute("aria-hidden","true"),n.append(t),document.body.append(n);const s=t.getContext("2d"),r=document.createElement("canvas");r.width=t.width,r.height=t.height;const o=r.getContext("2d"),a=r.cloneNode(),c=a.getContext("2d"),l=new Ci(r);l.colorSpace=zt,l.anisotropy=8;const u=matchMedia("(prefers-reduced-motion: reduce)");let h,d=0,f=!1;function g(){l.needsUpdate=!0,e()}function _(){const T=h;if(h=void 0,!T&&d&&!u.matches)return;if(cancelAnimationFrame(d),d=0,!T||u.matches||!f){o.drawImage(t,0,0),f=!0,g();return}c.drawImage(r,0,0);const y=performance.now(),{width:S,height:R}=r,I=i.querySelector("header").offsetHeight,F=R-I,L=T==="forward"?1:-1;function D(U){const V=u.matches?1:Math.min(1,(U-y)/180),Y=L*Math.round(S*V*(2-V));o.drawImage(t,0,0,S,I,0,0,S,I),o.drawImage(a,0,I,S,F,-Y,I,S,F),o.drawImage(t,0,I,S,F,L*S-Y,I,S,F),g(),d=V<1?requestAnimationFrame(D):0}D(y)}let p=!!(s.drawElementImage&&t.requestPaint),m=0,M=!1;const v=i.querySelector("header");let x="",A=-1;async function b(){if(!M){M=!0;try{const{default:T}=await Ju(async()=>{const{default:S}=await import("./html2canvas.esm-DXEQVQnt.js");return{default:S}},[]);let y;do{y=m;const S=await T(i,{scale:1,width:640,height:480,logging:!1,ignoreElements:R=>R.tagName==="CANVAS"||R.tagName==="MAIN"||R.id==="startup"});y===m&&(s.drawImage(S,0,0),x=v.outerHTML,_())}while(y!==m&&A!==m)}finally{M=!1}}}function E(T){T&&(h=T),m++,p?t.requestPaint():b()}if(p){let T=-1;t.append(i),t.addEventListener("paint",()=>{if(!(!p||T===m))try{s.drawElementImage(i,0,0,640,480),T=m,_()}catch{p=!1,n.append(i),E()}})}else n.append(i);return{texture:l,requestPaint:E,paintSelection(T,y){if(p||!f||h||x!==v.outerHTML){E();return}A=++m,ng(s,T,y),_()},get paintingSnapshot(){return M}}}const sg="data:audio/wav;base64,UklGRqQKAABXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YYAKAAAAAAAAAAAsACwAhgBZAAAAAABZAFkAAACn/wAAhgBZAPT+9P5ZAFkAp/9N/9T/hgCzACwAWQCzAIYAswDfAIYALAB6//T+Tf8AAAAA3wCSAQAA1P+GALMAZgFmAVkAev8sAN8ALAAsAIYAhgCGAAAAp/9ZAIYATf8h/wAATf96/1kATf+a/kH+uv3b/IH8mv6GACwAAACn/9T/swA5Ad8ALAAsAIH87vrU/3r/uv3U/ywAIf8U/qf/3wAAAN8AOQGGAHr/B/3B+hv7NP3H/pr++/t0+/T+swBmAewBOQHfADkBZgGzAL8B7AGzAJ8C+QLsAZIBZgEMAYYAvwGzAOwBjASSAdT/LADfAAwB3wAsAK78x/4MAfv7gfzH/kH+bv70/nr/jv30/gwBjv0U/tT/bv4U/hT+Qf6a/lkAZgGzAAwBkgFmAQAAbv5B/iH/WQAsADkBvwEh//T+swDfACwAIf/H/nr/DAHfAN8ARgJZAPT+OQFyAjkB5/37+2H9If/sAQUE3wCO/Xr/7AEMAW7+uv05AWYBWQDMAvkCOQH0/jT9FP4MAXICOQFyApIBbv5ZAFkAIf8AANT/mv4H/dT/AABN//kCswAU/m7+5/3n/fT+kgH0/gf9swBB/tv8AACGAHr/Qf4U/pr+bv7n/UH+If9u/sf+9P4U/uf99P6zAHr/x/4sAAAAswDfAE3/mv4h/9T/p//U/wwBJQMFBJIB1P/U/9T/1P/U/7MAhgAsALMAkgFGAhkCvwFGAp8CkgHn/dv8hgCSAZIB5QRsBVID7AFmAZIBev8AAOUEMgTfAAwBDAEMAQwBWQCn/6f/hgCGABT+lPrh+Qf9p/96/7r9bv4sAE3/x/6n/wAAAAC1+RDskeFK5mH9KBzZMX8xVRyO/evh2dXY3ALy2AqCHHsfXRJGAqL0tutD8Cf8ZQjXEaMUKg5h/YPuV+c36IL1bAXKEN0VUBHFBY/2nPA19jT9pQa9DyoOXwSU+uLy4vJU/DcPwCi6KyUKGOJuyWjFE9eP9u8aZTbkOfsip//Y4yzZ8t6j7dT/PRMuIPUe0Q0V9zfo/uYC8uwBJBFcGd0V3gfI91zyHPTo9k3/MgRmAQAALABmAYYALABfBPkC9P5mAX8DUgPZA1IDOQH0/o79Qf4sAJr+gfz0/nICEgXFBdkDAAAb+074m/cB+RT+fwOlBtIGfwOa/kj7+/s0/SH/nwLMAmYBWQDn/Sf8zvu6/fT+If/sAawDUgNGAiH/J/zO+xT+WQCSAX8D7AHfAFIDZgEU/o79x/5N/7r9bv7fAL8BcgLfAOf9NP1u/qf/1P8h/+f9jv2O/dv8jv2a/m7+Tf85AcwCOQFh/TT95/0H/W7+p/96/yH/FP66/a789P4ZAm7+uv1GAgwBmv70/mYBcgJB/if8FP66/dv8Qf70/tT/3wCGAE3/5/2a/kH+FP4ZAn8DDAHU/wAAswBN/0H+WQBN/479FP4h/xkCjAQlA9T/ev8ZAsf+NP2GAEH+Tf+sAyUDWQCa/tT/If8h/wwBmv6zAOUEzAKn/0H+p/8sACH/9P4sAOwBDAFN//T+If/U/ywA7AFSAwAAFP45AZIBLAAh/7r9bv4AAAwBev8U/t8ADAFN//T+If9mAZ8CkgFB/hT+hgAH/Sf8If8AACwAp/+n/6f/9P7b/Af91P+zADkB9P50+/v7mv4sAEH+p/8lAywATf8AAAAAswAsAE3/ev9yAlkAQf7sAQAATf8lA38DZgF6/wAA1P8AAIYAx/4MAX8DGQKGAAAAWQDU/9T/swBZACwALADU/3r/p/9N//T+x/4h/4YAAABN/wAAp/9N/3r/p/9N/03/Tf/H/oYA3wB6/98ARgI5AXr/If/fAOwBLAAh/1kAWQDU/1kAhgAsAHr/1P8MAd8A3wAsAKf/swAMAaf/mv56/7MALAAAALMAGQIlA+wBLABZADkB3wDU/7MAOQGzADkBLABN/98AvwEMAU3/If+zAFkA1P8AAG7+Yf30/jkBGQJZAPT+1P8sAKf/LAAAAKf/AADU/3r/1P8MAXICDAF6/wAAWQAsAFkAWQAsAAAAswCGACwA3wCGAIYADAGzACwALADfAKf/ev85Acf+uv0AAHr/x/5N/wAAev9B/nr/AAB6/4YAWQAAAIYAhgDU/3r/p/8sAIYAp/8AAHICJQO/AQAAp/9ZAHr/ev+zAFkALACGACwA1P/U/9T/Tf/U/4YAp//U/7MAhgCGAHr/5/3b/GH9Tf96/ywAkgE5AbMAhgBZAFkAWQCGAIYAswCGAAAALAAsACwAhgCGAIYA3wDMAjIEnwLfANT/If8h/03/1P8sAKf/p/9mASwAbv70/sf+mv7U/2YBzALsAdT/Tf96/5r+Qf7U/1kALABN/yH/3wAsAE3/DAGGAJr+9P4AAKf/x/66/SH/cgJmAaf/DAFmAYYAhgBZAIYALAB6/0H+x/6zAFkAIf+a/sf+p/8AACwALADH/iH/DAEsAE3/p/9N/8f+mv4h/5r+bv5N/8f+9P4h/0H+9P4sADkBev/0/jkBev9B/iwAp/8h/03/ev9N/3r/WQCn/03/1P9N/3r/p/+n/3r/p//U/3r/p/96/03/hgA5AQwBWQDU/3r/If9ZAGYBWQDU/wAA1P/U/9T/p/8AAIYAZgFGAmYB1P+zABkCOQEAAKf/ZgG/AfT+9P4sAPT+Tf/U//T+If8AAN8AOQEAAE3/ZgFmAXr/LACzAAAA9P56/zkB1P96/wAA9P7U/4YAp/8h/6f/hgDU/1kADAEsAN8AkgGzACwAWQCGAIYAhgBZAFkAswAAACH/p/+zADkBDAGGADkBDAGGADkBswDU/9T/1P+n/wAAWQCn/9T/LAD0/nr/WQBN/8f+Tf8sALMAAADH/nr/DAEAAHr/WQCzALMALAAMATkBAABZAAAAIf8AALMAswBZAFkAhgCGALMAWQB6/yH/p/8sAIYALADU/6f/p/9ZAKf/x/4AAIYALADU/9T/AAAAACwAp/96/wAAp//U/ywAAAB6/yH/1P8sANT/AAAsAFkAp/9N/yH/ev+n/8f+p/85AdT/ev8sACwALAAsACwAWQCGACwAAADU//T+x/5N/03/ev8AAIYAAAAh/3r/9P70/qf/p/+n/6f/LACGAAAAhgBZAE3/ev/U/6f/1P8sALMAWQAsAFkAAACn/9T/1P96/6f/AACGAIYAWQCzAIYALABZAFkAAACn/9T/WQCzAFkAAACn/3r/p/+n/6f/p//U/ywALAAsAFkA1P9N/6f/AADU/6f/p/8AAFkAAACn/9T/p/8AAFkAAACn/9T/LADU/wAAhgAAAKf/AADU/9T/AADU/6f/AAAAAKf/LAAsANT/AAAsACwAAAAsACwA1P/U/9T/1P/U/wAAAAAAAAAAAAAAANT/1P8sAAAA1P8sACwALAAAANT/AAAAAAAAAAAAAAAAAAAAANT/AAAsACwAAAAAAAAA1P8AAAAAAAAAAAAALAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";let qn,As,Oo,Il=0;function $u(i){return Oo??=fetch(sg).then(e=>{if(!e.ok)throw new Error(`Click-wheel sound returned HTTP ${e.status}`);return e.arrayBuffer()}).then(e=>i.decodeAudioData(e)).catch(e=>{throw Oo=void 0,e}),Oo}async function rg(){window.AudioContext&&(qn??=new AudioContext({latencyHint:"interactive"}),await $u(qn))}function og(){const i=qn;if(!i)return;const e=++Il,t=performance.now();Promise.all([$u(i),i.state==="running"?void 0:i.resume()]).then(([n])=>{if(e!==Il||performance.now()-t>150)return;As||(As=i.createGain(),As.gain.value=.5,As.connect(i.destination));const s=i.createBufferSource();s.buffer=n,s.connect(As),s.start()}).catch(()=>{})}function Ul(){window.AudioContext&&(qn??=new AudioContext({latencyHint:"interactive"}),qn.state!=="running"&&qn.resume().catch(()=>{}))}function ag(){if(!qn||qn.state!=="running")return;const i=qn;for(let e=0;e<6;e++){const t=i.currentTime+Math.floor(e/2)*.85+e%2*.21,n=i.createOscillator(),s=i.createGain();n.frequency.value=880,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.12,t+.01),s.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(s).connect(i.destination),n.onended=()=>{n.disconnect(),s.disconnect()},n.start(t),n.stop(t+.16)}}function Fl(i){const[e,t,n]=i.replace(",",".").split(":").map(Number);return e*3600+t*60+n}function cg(i){const e=[];for(const t of i.trim().replace(/\r/g,"").split(/\n[ \t]*\n/)){const n=t.match(/^(?:\d+\n)?(\d+:\d{2}:\d{2}[,.]\d{3}) --> (\d+:\d{2}:\d{2}[,.]\d{3})[^\n]*\n([\s\S]+)/);if(!n)continue;const s=Fl(n[1]),r=Fl(n[2]);r>s&&e.push({start:s,end:r,text:n[3].trim()})}return e.sort((t,n)=>t.start-n.start)}function lg(i,e){const t=document.createElement("section");t.className="lcd-lyrics";let n=[],s="",r,o,a=-1,c=0,l,u;function h(){clearTimeout(u),l=void 0}function d(){const f=i(),g=n.findIndex(m=>m.end>f),_=g>=0&&n[g].start<=f?g:-1,p=g<0?Math.max(0,n.length-1):g;return a===_&&c===p?!1:(a=_,c=p,!0)}return{panel:t,follow:h,sync:d,async open(f){if(h(),o===f&&n.length)return;r?.abort();const g=r=new AbortController;o=f,n=[],s="Loading lyrics…";try{const _=await fetch("/ipod/"+f,{signal:g.signal});if(!_.ok)throw new Error("Unavailable subtitles");const p=cg(await _.text());if(g.signal.aborted)return;n=p}catch{if(g.signal.aborted)return}s="Lyrics unavailable",d(),e()},turn(f){n.length&&(l=Math.max(0,Math.min(n.length-1,(l??c)+f)),clearTimeout(u),u=window.setTimeout(()=>{h(),e()},3e3),e())},render(){if(d(),t.replaceChildren(),!n.length){t.textContent=s;return}const f=Math.max(0,Math.min((l??c)-1,n.length-3));for(let g=f;g<Math.min(f+3,n.length);g++){const _=document.createElement("p");_.textContent=n[g].text,_.classList.toggle("current",g===a),t.append(_)}}}}const ug="/ipod/assets/shuffle-1766485-CcEcisVS.png",hg="/ipod/assets/repeat-8462984-Dvc8Fgxi.png";function Qu(i){const e=Number(Qt("rating."+i.file));return Number.isInteger(e)&&e>=0&&e<=5?e:0}function Ol(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function dg(i,e,t,n,s){const r=new Audio,o=e.connect(r,!0);r.preload="none",r.volume=t.playbackVolume;let a=[],c=[],l=t.shuffle;function u(O){if(O==="Songs")return Ol(c);if(O!=="Albums")return c.slice();const j=new Map;for(const ce of c){const oe=JSON.stringify([ce.artist,ce.album]);j.has(oe)||j.set(oe,[]),j.get(oe).push(ce)}return Ol([...j.values()]).flatMap(ce=>ce.sort((oe,se)=>oe.track-se.track))}function h(){const O=a[d];O&&t.shuffle!==l&&(a=u(t.shuffle),d=a.indexOf(O)),l=t.shuffle,r.volume=t.playbackVolume,r.playbackRate=O?.kind==="audiobook"?t.audiobookRate:1;const j=O?.gainDb;e.configure(t.eq,t.soundCheck&&typeof j=="number"&&Number.isFinite(j)?Math.max(-24,Math.min(12,j)):0)}let d=-1,f="",g=0,_="progress",p,m=-1;const M=document.createElement("section");M.className="lcd-playing",M.innerHTML=`<div class="lcd-counter"><span class="lcd-track-count"></span><span class="lcd-play-modes"><i class="lcd-repeat-mode" aria-label="Repeat"></i><i class="lcd-shuffle-mode" aria-label="Shuffle"></i></span></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-rating" role="img"></div>
    <div class="lcd-times"><span></span><span></span></div>`;const v=M.querySelector(".lcd-rating");for(let O=0;O<5;O++)v.append(document.createElement("span"));const x=lg(()=>r.currentTime,()=>{_==="lyrics"&&!M.hidden&&i()});M.append(x.panel);const A=M.querySelector("img");A.onload=i,A.onerror=()=>{_==="artwork"&&(_="rating"),i()};const b=M.querySelector(".lcd-track-count"),E=M.querySelector(".lcd-repeat-mode"),T=M.querySelector(".lcd-shuffle-mode");E.style.setProperty("--play-mode-icon",`url("${hg}")`),T.style.setProperty("--play-mode-icon",`url("${ug}")`);const[y,S,R]=Array.from(M.querySelectorAll(".lcd-credits > *")),I=M.querySelector(".lcd-level > div"),[F,L]=Array.from(M.querySelectorAll(".lcd-times span"));function D(O){return`${Math.floor(O/60)}:${String(O%60).padStart(2,"0")}`}function U(){clearTimeout(p),x.follow(),_="progress"}function V(O){_="volume",r.volume=t.adjustPlaybackVolume(O),clearTimeout(p),p=window.setTimeout(()=>{U(),M.hidden||i()},2e3),i()}function Y(){f="",o(),r.play().catch(O=>{O.name!=="AbortError"&&(f="Unable to play",i())})}let Z,G;function B(){if(G?.kind==="audiobook"){const O=r.ended?0:Z??r.currentTime;Ht("book."+G.file,String(O))}}function z(O){const j=O.chapters;if(!j?.length)return-1;const ce=j.findIndex(oe=>oe.start>(Z??r.currentTime));return ce<0?j.length-1:ce-1}let ee=0;function ve(){a[d]&&(B(),Ht("playback",JSON.stringify({file:a[d].file,seconds:r.ended&&G?.kind==="audiobook"?0:Z??r.currentTime,queue:a.map(O=>O.file),original:c.map(O=>O.file)})),ee=performance.now())}r.onloadedmetadata=()=>{Z!==void 0&&Number.isFinite(r.duration)&&(r.currentTime=Math.min(Z,r.duration),Z=void 0)},r.addEventListener("seeked",ve),window.addEventListener("pagehide",ve),document.addEventListener("visibilitychange",()=>{document.hidden&&ve()});function X(O,j,ce){const oe=_==="lyrics";B(),U(),d=O;const se=a[O];G=se;const Ee=se.kind==="audiobook"?Number(Qt("book."+se.file)):0;Z=ce??j??(Number.isFinite(Ee)&&Ee>0?Ee:void 0),g=Qu(se);const We="/ipod/";r.src=We+se.file,oe&&se.lyrics&&(_="lyrics",x.open(se.lyrics)),h(),A.getAttribute("src")!==We+se.cover&&(A.src=We+se.cover),S.textContent=se.artist,R.textContent=se.album,j===void 0?(Y(),ve()):(r.preload="metadata",r.load()),i()}return r.onplay=i,r.onpause=()=>{ve(),i()},r.ondurationchange=r.ontimeupdate=()=>{if(!r.paused&&performance.now()-ee>=5e3&&ve(),_==="lyrics"){!M.hidden&&x.sync()&&i();return}!M.hidden&&_!=="volume"&&(m!==Math.floor(r.currentTime)||M.dataset.duration!==String(r.duration))&&i()},r.onerror=()=>{f="Unable to play",i()},r.onended=()=>{!r.ended||!a[d]||(G?.kind==="audiobook"?ve():s(a[d]),t.repeat==="One"?X(d):d+1<a.length?X(d+1):t.repeat==="All"&&a.length?X(0):i())},{applySettings:h,restore(O){const j=Qt("playback");if(!(!j||d>=0))try{const ce=JSON.parse(j);if(!ce||!Number.isFinite(ce.seconds)||ce.seconds<0)return;const oe=new Map(O.map(We=>[We.file,We])),se=oe.get(ce.file);if(!se)return;const Ee=We=>Array.isArray(We)?We.flatMap(He=>oe.get(He)??[]):[];a=Ee(ce.queue),a.includes(se)||(a=[se]),c=Ee(ce.original),c.includes(se)||(c=a.slice()),X(a.indexOf(se),ce.seconds)}catch{}},panel:M,get volume(){return Math.min(r.volume,t.volumeLimit)},get active(){return d>=0},get paused(){return r.paused},render(){const O=a[d],j=z(O);y.textContent=O.chapters?.[j]?.title??O.title,S.textContent=j>=0?O.title:O.artist,b.textContent=f||(j>=0?`Chapter ${j+1} of ${O.chapters.length}`:`${d+1} of ${a.length}`),E.hidden=t.repeat==="Off",E.dataset.mode=t.repeat==="One"?"one":"all",E.setAttribute("aria-label",t.repeat==="One"?"Repeat one":"Repeat all"),T.hidden=t.shuffle==="Off",T.dataset.mode=t.shuffle==="Albums"?"albums":"songs",T.setAttribute("aria-label",t.shuffle==="Albums"?"Shuffle albums":"Shuffle songs");const ce=Number.isFinite(r.duration)?r.duration:0;m=Math.floor(r.currentTime),M.dataset.duration=String(r.duration),M.dataset.mode=_,_==="lyrics"&&x.render(),_==="rating"&&(Array.from(v.children).forEach((se,Ee)=>{se.textContent=Ee<g?"★":"·"}),v.setAttribute("aria-label",g+" of 5 stars")),F.textContent=D(m),L.textContent=ce?"−"+D(Math.ceil(Math.max(0,ce-r.currentTime))):"−–:––";const oe=_==="volume"?r.volume:ce?r.currentTime/ce:0;I.style.width=`${100*Math.min(1,oe)}%`},start(O,j,ce,oe){c=O.slice(),l=t.shuffle,a=u(ce?"Songs":l);const se=ce?0:a.indexOf(O[j]);!ce&&l!=="Off"&&(a=[...a.slice(se),...a.slice(0,se)]);const Ee=c;return X(ce||l!=="Off"?0:se,void 0,oe),We=>{c!==Ee||r.ended||r.error||(We?r.pause():r.paused&&Y())}},toggle(){d<0||(r.paused?Y():r.pause())},skip(O){const j=G?.chapters;if(G&&j?.length){const ce=z(G),oe=O<0&&(Z??r.currentTime)-j[ce].start>3?ce:Math.max(0,ce+O);if(oe<j.length){r.readyState===0?Z=j[oe].start:(Z=void 0,r.currentTime=j[oe].start),ve(),i();return}}O<0&&(r.currentTime>3||d===0)?r.currentTime=0:d+O>=0&&d+O<a.length&&X(d+O)},startScan(O){if(d<0||!Number.isFinite(r.duration))return;const j=r.src,ce=!r.paused,oe=performance.now();r.pause();function se(){if(r.src!==j)return;const We=performance.now()-oe>1800?3:1;r.currentTime=Math.max(0,Math.min(r.duration-.05,r.currentTime+We*O))}se();const Ee=window.setInterval(se,150);return()=>{clearInterval(Ee),ce&&r.src===j&&Y()}},nextDisplayMode(){clearTimeout(p);const O=a[d].lyrics;_==="rating"&&O?(_="lyrics",x.open(O)):_==="lyrics"||_==="rating"?U():_==="seek"?_=A.naturalWidth?"artwork":"rating":_=_==="artwork"?"rating":"seek",i()},resetBar:U,turn(O){if(_==="lyrics")return x.turn(O);if(_==="rating"){const j=Math.max(0,Math.min(5,g+O));j!==g&&(g=j,Ht("rating."+a[d].file,String(g)),n(),i())}else _==="seek"?(Number.isFinite(r.duration)&&(r.currentTime=Math.min(r.duration,Math.max(0,r.currentTime+O*5))),i()):V(O)}}}function fg(){const i=new Map;function e(t){const n=i.get(t);if(n)return n;let s={count:0,lastPlayed:0};try{const r=JSON.parse(Qt("plays."+t)??"null");r&&Number.isSafeInteger(r.count)&&r.count>0&&Number.isFinite(r.lastPlayed)&&(s={count:r.count,lastPlayed:r.lastPlayed})}catch{}return i.set(t,s),s}return{finish(t){const n={count:e(t.file).count+1,lastPlayed:Date.now()};i.set(t.file,n),Ht("plays."+t.file,JSON.stringify(n))},playlists(t){const n=t.filter(r=>e(r.file).count>0).sort((r,o)=>e(o.file).lastPlayed-e(r.file).lastPlayed),s=n.slice().sort((r,o)=>e(o.file).count-e(r.file).count);return{recent:n,most:s.slice(0,25)}}}}function pg(i){const e={name:"On-The-Go",songs:[],children:[]},t=[];let n=[];const s=c=>Array.isArray(c)?c.filter(l=>typeof l=="string"):[];try{const c=JSON.parse(Qt("onTheGo")??"[]");if(n=s(Array.isArray(c)?c:c?.draft),Array.isArray(c?.saved))for(const l of c.saved)t.push({menu:{name:`New Playlist ${t.length+1}`,songs:[]},files:s(l)})}catch{}const r=["Save Playlist","Clear Playlist"].map(c=>({name:c,initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:c,action(){if(!e.songs.length)return"back";if(c==="Save Playlist"){const l=e.songs.slice(),u={name:`New Playlist ${t.length+1}`,songs:l};t.push({menu:u,files:l.map(h=>h.file)}),i(u)}return e.songs=[],a(),"back"}}]}));function o(){const c=e.songs;e.children=c.length?[...c.map(l=>({name:l.title})),...r]:[]}function a(){n=e.songs.map(c=>c.file),Ht("onTheGo",JSON.stringify({draft:n,saved:t.map(c=>c.files)})),o()}return{menu:e,savedMenus:t.map(c=>c.menu),persist:a,restore(c){const l=new Map(c.map(h=>[h.file,h])),u=h=>h.flatMap(d=>l.get(d)??[]);e.songs=u(n);for(const h of t)h.menu.songs=u(h.files);o()}}}function mg(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.firstName=="string"&&typeof e.lastName=="string"&&!!(e.firstName+e.lastName).trim()&&Array.isArray(e.fields)&&e.fields.every(t=>t&&typeof t.label=="string"&&typeof t.value=="string")}function ko(i,e){return(e?[i.lastName,i.firstName]:[i.firstName,i.lastName]).filter(Boolean).join(e?", ":" ")}function gg(){const i={name:"Contacts",children:[]};let e=[];return{menu:i,async load(){const t=await fetch("/ipod/contacts/library.json");if(!t.ok||t.headers.get("content-type")?.includes("text/html"))return;const n=await t.json();if(!Array.isArray(n)||!n.every(mg))throw new Error("Invalid contacts catalog");e=n},update(t,n){i.children=e.slice().sort((s,r)=>ko(s,t).localeCompare(ko(r,t))).map(s=>({name:ko(s,n),contact:s}))}}}const Ds=4;function _g(i,e,t){for(const n of e.fields.slice(t,t+Ds)){const s=document.createElement("li");s.className="lcd-contact-field";const r=document.createElement("small");r.textContent=n.label;const o=document.createElement("span");o.textContent=n.value,s.append(r,o),i.append(s)}}function vg(i,e=t=>t){const t=["Movies","Music Videos","TV Shows","Video Podcasts"].map(p=>({name:p,children:[]})),n={name:"Videos",children:[...t]};async function s(){const p=await fetch("/ipod/videos/library.json");if(!p.ok||p.headers.get("content-type")?.includes("text/html"))return;const m=await p.json();if(Array.isArray(m))for(const M of t)M.children=m.filter(v=>v&&typeof v.title=="string"&&typeof v.file=="string"&&Array.isArray(v.categories)&&v.categories.includes(M.name)).map(v=>({name:v.title,video:v.file}))}const{ctx:r,texture:o}=Ks(),a=document.createElement("video");a.playsInline=!0,a.preload="none";let c=!1,l=!0,u=!1,h,d="";function f(){if(!c)return;if(r.fillStyle="#000",r.fillRect(0,0,320,240),a.readyState>=2&&a.videoWidth){const m=240/a.videoHeight,M=l?Math.min(320/a.videoWidth,m):m,v=a.videoWidth*M,x=a.videoHeight*M;r.drawImage(a,(320-v)/2,(240-x)/2,v,x)}const p=d?e(d):a.ended?e("Replay"):a.paused&&a.readyState>=2?e("Paused"):"";if(u&&!d&&Number.isFinite(a.duration)&&a.duration>0){const m=Math.floor(a.currentTime),M=Math.ceil(Math.max(0,a.duration-a.currentTime)),v=T=>`${Math.floor(T/60)}:${String(T%60).padStart(2,"0")}`,x=22,A=194,b=276,E=9;r.save(),r.beginPath(),r.roundRect(x,A,b,E,3),r.strokeStyle="rgba(255,255,255,.8)",r.lineWidth=1,r.fillStyle="rgba(0,0,0,.55)",r.fill(),r.stroke(),r.clip(),r.fillStyle="#f6f6f6",r.fillRect(x,A,b*Math.min(1,a.currentTime/a.duration),E),r.restore(),r.font="bold 13px sans-serif",r.fillStyle="#fff",r.save(),r.shadowColor="#222",r.shadowBlur=2,r.textAlign="left",r.fillText(v(m),x,222),r.textAlign="right",r.fillText("−"+v(M),x+b,222),r.restore()}else p&&(r.fillStyle="rgba(0,0,0,.72)",r.fillRect(0,212,320,28),r.fillStyle="#fff",r.textAlign="center",r.font="600 13px sans-serif",r.fillText(p,160,231));o.needsUpdate=!0,i()}function g(){h=void 0,f(),c&&!a.paused&&!a.ended&&a.requestVideoFrameCallback&&(h=a.requestVideoFrameCallback(g))}function _(){d="",a.play().catch(p=>{!c||p.name==="AbortError"||(d="Unable to play video",f())})}return a.onplaying=()=>{d="",h===void 0&&g()},a.ontimeupdate=()=>{"requestVideoFrameCallback"in a||f()},a.onloadeddata=a.onseeked=a.onpause=a.onended=f,a.onerror=()=>{d="Unable to load video",f()},{menu:n,texture:o,loadLibrary:s,open(p,m,M){c=!0,l=M,u=!1,a.src="/ipod/"+p,a.volume=m,_(),f()},toggle(){a.paused?_():a.pause()},get scrubbing(){return u},toggleScrubber(){u=!u,f()},seek(p){Number.isFinite(a.duration)&&(a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+p)))},setVolume(p){a.volume=p},close(){c=!1,h!==void 0&&a.cancelVideoFrameCallback(h),h=void 0,a.pause(),a.removeAttribute("src"),a.load()}}}const xg="/ipod/assets/breakdance-blue-Bsmvjc_L.webp",Sg="/ipod/assets/breakdance-handstand-CBN06EmE.webp",Mg="/ipod/assets/breakdance-profile-C1p5wprQ.webp",yg="/ipod/assets/breakdance-trio-DpGTCjrR.webp",Ag="/ipod/assets/campaign-pink-CEKyC_HX.webp",bg="/ipod/assets/campaign-purple-RODjmsAw.webp",wg="/ipod/assets/dance-blue-Ds4gfDfF.webp",Tg="/ipod/assets/dance-lime-CzjdZ8HW.webp",Eg="/ipod/assets/dance-magenta-DOeNnVAO.webp",Cg="/ipod/assets/dance-yellow-RH4hwqbl.webp",Rg="/ipod/assets/hip-hop-duet-Cvn7QuLk.webp",Pg="/ipod/assets/hip-hop-green-7xmP9EXA.webp",Lg="/ipod/assets/hip-hop-pink-8VpYNYbf.webp",Dg="/ipod/assets/portrait-fuchsia-CX_LhqIr.webp",Ng="/ipod/assets/portrait-headband-C6kimeS9.webp",Ig="/ipod/assets/portrait-mint-CT_gx3Z5.webp",Ug="/ipod/assets/portrait-scarlet-DKK-wY88.webp",Fg="/ipod/assets/portrait-sky-BphYGuXU.webp",Og="/ipod/assets/portrait-violet-zI_WgBBb.webp",kg="/ipod/assets/rock-green-CDS9XUw7.webp",Bg="/ipod/assets/rock-purple-cCXTPUTY.webp",zg="/ipod/assets/rock-yellow-3_dMfXfM.webp",Hg="/ipod/assets/saturday-blue-BOMiconG.webp",Vg="/ipod/assets/saturday-green-DHlVxpOD.webp",Gg="/ipod/assets/saturday-reach-beRkcB-g.webp",Wg="/ipod/assets/stereo-rock-duet-yw3cxo-B.webp",Xg="/ipod/assets/stereo-rock-gold-D57N45Eb.webp",qg="/ipod/assets/stereo-rock-jump-DJZm0RKF.webp",Yg="/ipod/assets/wired-green-C2svlXSB.webp",Zg="/ipod/assets/wired-orange-gQE8JwF6.webp",jg=["Off","Push Across","Push Down","Wipe Across","Wipe Down","Wipe From Center","Cube Across","Cube Down","Dissolve","Page Flip","Radial","Swirl"],Et=320,yt=240,kl=Uint16Array.from({length:256},(i,e)=>{const t=e/255;return Math.round(4095*(t<=.04045?t/12.92:((t+.055)/1.055)**2.4))}),Kg=Uint8ClampedArray.from({length:4096},(i,e)=>{const t=e/4095;return 255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055)});function Jg(i,e){const t=document.createElement("canvas");t.width=Et,t.height=yt;const n=t.getContext("2d",{willReadFrequently:!0});function s(c){return n.drawImage(c,0,0,Et,yt),n.getImageData(0,0,Et,yt).data}const r=s(i),o=s(e),a=new ImageData(Et,yt);return a.data.fill(255),(c,l)=>{for(let u=0;u<r.length;u+=4)for(let h=u;h<u+3;h++){const d=kl[r[h]];a.data[h]=Kg[Math.round(d+(kl[o[h]]-d)*l)]}c.putImageData(a,0,0)}}function Bl(i,e,t,n){const s=n?yt:Et,r=n?Et:yt,o=Math.sin(t),a=Math.cos(t);if(a<1e-4)return;const c=h=>{const d=(h-.5)*s,f=s/2,g=1/(1.6-.6*(a-d/f*o));return{pos:s/2+(d*a+f*o)*g,extent:r*g}};let l=c(0);const u=Math.ceil(s/2);for(let h=0;h<u;h++){const d=c((h+1)/u),f=d.pos-l.pos;if(f>0){const g=(r-l.extent)/2;n?i.drawImage(e,0,h*e.height/u,e.width,e.height/u,g,l.pos,l.extent,f+.6):i.drawImage(e,h*e.width/u,0,e.width/u,e.height,l.pos,g,f+.6,l.extent)}l=d}}function $g(i,e,t,n,s){const r=(o,a=0,c=0)=>i.drawImage(o,a,c,Et,yt);if(e.startsWith("Cube")){i.fillStyle="#08090a",i.fillRect(0,0,Et,yt);const o=s*Math.PI/2,a=e==="Cube Down",c=a?-1:1;Bl(i,t,-o*c,a),Bl(i,n,(Math.PI/2-o)*c,a);return}if(e.startsWith("Push")){const o=e==="Push Across"?Et:0,a=o?0:-yt;r(t,-o*s,-a*s),r(n,o*(1-s),a*(1-s));return}if(r(t),i.save(),e==="Page Flip"){r(n);const o=Et*(1-s),a=Math.sin(s*Math.PI)*54;if(o>0&&i.drawImage(t,0,0,t.width*o/Et,t.height,0,0,o,yt),a>.1){i.beginPath(),i.moveTo(o,0),i.quadraticCurveTo(o-a*.45,yt*.5,o-a,yt),i.quadraticCurveTo(o+a*.25,yt*.58,o,0),i.clip();const c=i.createLinearGradient(o-a,0,o+a*.1,0);c.addColorStop(0,"#697480"),c.addColorStop(.55,"#eff1f3"),c.addColorStop(1,"#a3abb3"),i.fillStyle=c,i.fillRect(o-a,0,a*1.2,yt)}}else{if(i.beginPath(),e==="Wipe Across")i.rect(0,0,Et*s,yt);else if(e==="Wipe Down")i.rect(0,0,Et,yt*s);else if(e==="Wipe From Center")i.rect(Et*(1-s)/2,yt*(1-s)/2,Et*s,yt*s);else{const o=Math.hypot(Et,yt)/2+2,a=-Math.PI/2,c=2*Math.PI*s,l=e==="Swirl"?Math.PI*1.5:0,u=l?64:1,h=(d,f)=>i.lineTo(Et/2+o*d*Math.cos(a+l*d+f),yt/2+o*d*Math.sin(a+l*d+f));i.moveTo(Et/2,yt/2);for(let d=1;d<=u;d++)h(d/u,0);i.arc(Et/2,yt/2,o,a+l,a+l+c);for(let d=u;d>=0;d--)h(d/u,c);i.closePath()}i.clip(),r(n)}i.restore()}function Qg(i){const e=document.createElement("canvas");e.width=Et,e.height=yt;const t=e.getContext("2d"),n=new Ci(e);n.colorSpace=zt,n.generateMipmaps=!1,n.minFilter=It;let s=0,r=0;function o(){s++,r&&(cancelAnimationFrame(r),r=0,i(null))}async function a(c,l,u,h){if(c==="Off"){o();return}const d=++s;try{await Promise.all([l.decode(),u.decode()])}catch{d===s&&o();return}if(d!==s)return;let f=l;if(r){const v=e.cloneNode();v.getContext("2d").drawImage(e,0,0),f=v,cancelAnimationFrame(r)}const g=c==="Dissolve"?Jg(f,u):void 0,_=g?950:550;let p=performance.now(),m=0;function M(v){m+=Math.min(80,Math.max(0,v-p)),p=v;const x=Math.min(1,m/_);if(x>=1){r=0,i(null);return}const A=x*x*(3-2*x);g?g(t,A):$g(t,c,h?u:f,h?f:u,h?1-A:A),n.needsUpdate=!0,i(n),r=requestAnimationFrame(M)}M(p)}return{play:a,stop:o}}const zl=[["saturday-blue","Saturday - Blue"],["breakdance-profile","Breakdance - Profile"],["portrait-scarlet","Portrait - Scarlet"],["dance-blue","Dance - Blue"],["breakdance-blue","Breakdance - Blue"],["stereo-rock-jump","Stereo Rock - Jump"],["breakdance-handstand","Breakdance - Handstand"],["dance-lime","Dance - Lime"],["portrait-violet","Portrait - Violet"],["campaign-purple","iPod Silhouettes · Purple"],["campaign-pink","iPod Silhouettes · Pink"],["wired-orange","iPod Silhouettes · Wired, October 2003"],["dance-yellow","Dance - Yellow"],["dance-magenta","Dance - Magenta"],["saturday-reach","Saturday - Reach"],["portrait-headband","Portrait - Headband"],["hip-hop-duet","Hip Hop - Duet"],["hip-hop-pink","Hip Hop - Pink"],["portrait-sky","Portrait - Sky"],["hip-hop-green","Hip Hop - Green"],["stereo-rock-duet","Stereo Rock - Duet"],["stereo-rock-gold","Stereo Rock - Gold"],["portrait-fuchsia","Portrait - Fuchsia"],["rock-yellow","Rock - Yellow"],["rock-purple","Rock - Purple"],["wired-green","iPod Silhouettes · Wired, November 2003"],["rock-green","Rock - Green"],["breakdance-trio","Breakdance - Trio"],["saturday-green","Saturday - Green"],["portrait-mint","Portrait - Mint"]];function e3(i,e,t,n,s){const r=zl.map(([,Z])=>({name:Z})),o={name:"Photo Library",children:r};function a(Z,G,B){const z="photos."+Z,ee=Qt(z);let ve=ee&&G.includes(ee)?ee:B;return{name:Z,value:()=>ve,initialIndex:()=>G.indexOf(ve),children:G.map(X=>({name:X,action(){return ve=X,Ht(z,X),"back"}}))}}const c=a("Time Per Slide",["Manual","2 Seconds","3 Seconds","5 Seconds","10 Seconds","20 Seconds"],"3 Seconds"),l=a("Repeat",["Off","On"],"Off"),u=a("Shuffle Photos",["Off","On"],"Off");Qt("photos.Transitions")==="Push"&&Ht("photos.Transitions","Push Across");const h=matchMedia("(prefers-reduced-motion: reduce)"),d=a("Transitions",jg,h.matches?"Off":"Dissolve"),f=Qg(t),g={name:"Slideshow Settings",children:[c,l,u,d]};let _,p;function m(Z){_=a("Music",["Off",...Z],"Off"),g.children=[c,_,l,u,d]}const M={name:"Photos",children:[o,g]},v={name:"Slideshow"};let x=[],A=0,b=!1,E;function T(){window.clearTimeout(E);const Z=parseInt(c.value());x.length&&!b&&Number.isFinite(Z)&&(E=window.setTimeout(()=>S(1),Z*1e3))}function y(Z){if(x=r.map((G,B)=>B),A=Z,u.value()==="On"){x.splice(Z,1);for(let G=x.length-1;G>0;G--){const B=Math.floor(Math.random()*(G+1));[x[G],x[B]]=[x[B],x[G]]}x.unshift(Z),A=0}b=!1,p=s(_.value()),T()}function S(Z){if(!x.length)return;const G=A+Z;if(G>=x.length&&l.value()!=="On"){I(),n();return}const B=x[A];A=l.value()==="On"?(G%x.length+x.length)%x.length:Math.max(0,G),e(),B!==x[A]&&V(B,x[A],Z<0),T()}function R(){b=!b,p?.(b),T()}function I(){f.stop(),window.clearTimeout(E),x=[],p?.(!0),p=void 0}const F=document.createElement("section");F.hidden=!0;const L=document.createElement("div");L.className="lcd-photo-grid";const D=document.createElement("div");D.className="lcd-photo-full",F.append(L,D);const U=[];function V(Z,G,B){const z=d.value(),ee=Qt("photos.Transitions")===z;f.play(h.matches&&!ee?"Off":z,U[Z],U[G],B)}function Y(Z,G){const B=Z===v?x[A]??-1:r.indexOf(Z);if(F.hidden=Z!==o&&B<0,B<0&&f.stop(),F.hidden)return"";if(!U.length)for(const[ee,ve]of zl){const X=document.createElement("div"),O=new Image;O.alt=ve,O.onload=()=>{F.hidden||i()},O.src=new URL(Object.assign({"../assets/photos/breakdance-blue.webp":xg,"../assets/photos/breakdance-handstand.webp":Sg,"../assets/photos/breakdance-profile.webp":Mg,"../assets/photos/breakdance-trio.webp":yg,"../assets/photos/campaign-pink.webp":Ag,"../assets/photos/campaign-purple.webp":bg,"../assets/photos/dance-blue.webp":wg,"../assets/photos/dance-lime.webp":Tg,"../assets/photos/dance-magenta.webp":Eg,"../assets/photos/dance-yellow.webp":Cg,"../assets/photos/hip-hop-duet.webp":Rg,"../assets/photos/hip-hop-green.webp":Pg,"../assets/photos/hip-hop-pink.webp":Lg,"../assets/photos/portrait-fuchsia.webp":Dg,"../assets/photos/portrait-headband.webp":Ng,"../assets/photos/portrait-mint.webp":Ig,"../assets/photos/portrait-scarlet.webp":Ug,"../assets/photos/portrait-sky.webp":Fg,"../assets/photos/portrait-violet.webp":Og,"../assets/photos/rock-green.webp":kg,"../assets/photos/rock-purple.webp":Bg,"../assets/photos/rock-yellow.webp":zg,"../assets/photos/saturday-blue.webp":Hg,"../assets/photos/saturday-green.webp":Vg,"../assets/photos/saturday-reach.webp":Gg,"../assets/photos/stereo-rock-duet.webp":Wg,"../assets/photos/stereo-rock-gold.webp":Xg,"../assets/photos/stereo-rock-jump.webp":qg,"../assets/photos/wired-green.webp":Yg,"../assets/photos/wired-orange.webp":Zg})[`../assets/photos/${ee}.webp`],import.meta.url).href,U.push(O),X.append(O),L.append(X)}if(L.hidden=B>=0,D.hidden=B<0,B>=0){if(D.dataset.index!==String(B)){const ee=U[B].cloneNode();ee.onload=()=>{!F.hidden&&!D.hidden&&i()},D.replaceChildren(ee),D.dataset.index=String(B)}}else{const ve=Math.floor(G/30)*30;U.forEach((X,O)=>{const j=X.parentElement;j.hidden=O<ve||O>=ve+30,j.classList.toggle("selected",O===G)})}const z=B>=0?B:G;return`${r[z].name}, ${z+1} of ${r.length}`}return{menu:M,library:o,entries:r,slideshow:v,setMusicChoices:m,transition:V,start:y,move:S,toggle:R,stop:I,panel:F,render:Y}}function Er(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function t3(i,e){const t=document.createElement("section");t.className="lcd-quiz";const n=document.createElement("div"),s=document.createElement("ol"),r=document.createElement("footer");t.append(n,s,r);const o=new Audio,a=e.connect(o);let c=[],l=[],u=[],h,d="closed",f="",g=0,_=0,p=0,m=0,M=0,v=12,x=100,A=0,b,E=0;function T(){return n.textContent=f,s.replaceChildren(...u.map((L,D)=>{const U=document.createElement("li");return U.textContent=L.title,U.classList.toggle("selected",D===m),U})),r.textContent=`Score: ${g}     ${_}/${p}`,[f,u[m]?.title,r.textContent].filter(Boolean).join(", ")}function y(L){d==="playing"&&(d="feedback",o.pause(),p++,L&&(_++,g+=x),f=L?`Correct! +${x}`:`Answer: ${h.title}`,i(),b=window.setTimeout(I,1500))}function S(){d="error",o.pause(),u=[],f="Clip unavailable. Press Center to try again.",i()}function R(){a();const L=E;o.play().catch(D=>{L===E&&D.name!=="AbortError"&&S()})}function I(){if(E++,c.length<2){d="empty",u=[],f="Add at least two songs to play.",i();return}l.length||(l=Er(c)),h=l.pop(),u=Er([h,...Er(c.filter(L=>L!==h)).slice(0,4)]),m=A=M=0,x=100,d="loading",f="Loading clip…",o.src="/ipod/"+h.file,R(),i()}o.onloadedmetadata=()=>{if(d==="loading"){if(!Number.isFinite(o.duration)||o.duration<=0){S();return}v=Math.min(12,o.duration),M=Math.random()*Math.max(0,o.duration-v),o.currentTime=M}},o.onplaying=()=>{d==="loading"&&(d="playing",f="Name that tune",i())},o.ontimeupdate=()=>{if(d!=="playing")return;const L=Math.max(0,(o.currentTime-M)/v);if(L>=1){y(!1);return}if(x=Math.max(1,Math.ceil(100*(1-L))),Math.floor(L*5)>A&&u.length>1){A++;const D=u[m];u.splice(u.indexOf(Er(u.filter(U=>U!==h))[0]),1),m=u.includes(D)?u.indexOf(D):Math.min(m,u.length-1),i()}},o.onended=()=>y(!1),o.onerror=()=>{(d==="loading"||d==="playing"||d==="paused")&&S()};function F(){d==="playing"?(d="paused",o.pause(),f="Paused",i()):d==="paused"&&(d="loading",f="Resuming…",R(),i())}return{panel:t,render:T,toggle:F,open(L,D){c=[...new Map(L.filter(U=>U.kind!=="audiobook").map(U=>[U.title.trim().toLocaleLowerCase(),U])).values()],l=[],g=_=p=0,o.volume=D,I()},updateLibrary(L,D){d==="empty"&&this.open(L,D)},turn(L){d==="playing"&&(m=Math.min(u.length-1,Math.max(0,m+L)),i())},select(){d==="playing"?y(u[m]===h):d==="paused"?F():d==="error"&&I()},close(){E++,d="closed",clearTimeout(b),o.pause(),o.removeAttribute("src"),o.load()}}}const Hl=2,bs=6,Vl=i=>i.suit>=2;function Gl(){const i=Array.from({length:13},()=>[]),e=i[0];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)e.push({rank:r,suit:s,up:!1});for(let s=e.length-1;s>0;s--){const r=Math.floor(Math.random()*(s+1));[e[s],e[r]]=[e[r],e[s]]}for(let s=0;s<7;s++)for(let r=s;r<7;r++){const o=e.pop();o.up=s===r,i[bs+r].push(o)}function t(s,r){const o=i[s.pile],a=o[s.index],c=i[r].at(-1);return!a?.up||r<Hl||r===s.pile||s.pile<bs&&s.index!==o.length-1?!1:r<bs?s.index===o.length-1&&(c?c.suit===a.suit&&c.rank+1===a.rank:a.rank===1):c?Vl(c)!==Vl(a)&&c.rank===a.rank+1:a.rank===13}function n(s){return i.flatMap((r,o)=>t(s,o)?[o]:[])}return{piles:i,destinations:n,draw(){if(!e.length){for(;i[1].length;){const s=i[1].pop();s.up=!1,e.push(s)}return}for(let s=0;s<3&&e.length;s++){const r=e.pop();r.up=!0,i[1].push(r)}},move(s,r){if(!t(s,r))return!1;i[r].push(...i[s.pile].splice(s.index));const o=i[s.pile].at(-1);return o&&s.pile>=bs&&(o.up=!0),!0},get won(){return i.slice(Hl,bs).every(s=>s.length===13)}}}const n3="/ipod/assets/solitaire-courts-DEMlu2Pa.png",Wl=["♣","♠","♥","♦"],i3=["","A","2","3","4","5","6","7","8","9","10","J","Q","K"],Rn=40,Mn=61,Xl=[[],[[0,0]],[[0,-1],[0,1]],[[0,-1],[0,0],[0,1]],[[-1,-1],[1,-1],[-1,1],[1,1]]];function s3(i){if(i<=4)return Xl[i];if(i===5)return[...Xl[4],[0,0]];const e=[-1,1].flatMap(t=>(i>=9?[-1,-.34,.34,1]:[-1,0,1]).map(n=>[t,n]));return(i===7||i===8||i===10)&&e.push([0,-.55]),(i===8||i===10)&&e.push([0,.55]),i===9&&e.push([0,0]),e}function r3(i){const{ctx:e,texture:t}=Ks(),n=new Image;n.src=n3;const s=e.createLinearGradient(0,24,320,240);s.addColorStop(0,"#56a149"),s.addColorStop(.55,"#398b41"),s.addColorStop(1,"#27773e");const r=e.createLinearGradient(0,0,0,24);r.addColorStop(0,"#f7f8fd"),r.addColorStop(1,"#b6c3da");const o=new Path2D("M9 23 Q8 20 6 17 L2 12 Q1 10 3 9 Q4 9 5 10 L9 14 L6 5 Q6 3 8 3 Q9 3 9.5 5 L12 11 L10.5 2.5 Q10.5 0.5 12 0.5 Q13.5 0.5 14 2.5 L15.5 10 L15.5 2 Q15.5 0 17 0 Q18.5 0 18.5 2 L18.5 11 L20 5 Q20.5 3.5 22 4 Q23 4.5 22.5 6.5 L21.5 15 Q21 19 18 23 Z");let a=Gl(),c=!1,l=!1,u=!1,h={pile:0,index:a.piles[0].length-1},d,f=0;function g(v,x,A){e.fillStyle="#294635",e.beginPath(),e.roundRect(x,A,Rn,Mn,3.5),e.fill();const b=e.createLinearGradient(x,A,x+Rn,A+Mn*.7);if(b.addColorStop(0,"#f5f7fc"),b.addColorStop(.42,"#f3f5fa"),b.addColorStop(.46,"#e6e9f0"),b.addColorStop(1,"#e2e5ec"),e.fillStyle=b,e.beginPath(),e.roundRect(x+.8,A+.4,Rn-1.6,Mn-1.6,2.8),e.fill(),!v.up){e.fillStyle="#3070c6",e.fillRect(x+4,A+3,Rn-8,Mn-7),e.save(),e.beginPath(),e.rect(x+4,A+3,Rn-8,Mn-7),e.clip(),e.strokeStyle="#92b5ec",e.lineWidth=.6;for(let E=0;E<Rn-8+Mn-7;E+=4)e.beginPath(),e.moveTo(x+4+Math.max(0,E-(Mn-7)),A+3+Math.min(E,Mn-7)),e.lineTo(x+4+Math.min(E,Rn-8),A+3+Math.max(0,E-(Rn-8))),e.stroke();e.restore(),e.fillStyle="#3977c6",e.fillRect(x+10,A+10,20,39),e.strokeStyle="#a0c1ed",e.strokeRect(x+9,A+9,22,41),e.fillStyle="#c5d9fb",e.beginPath(),e.moveTo(x+20,A+24),e.bezierCurveTo(x+8,A+18,x+12,A+39,x+19,A+38),e.bezierCurveTo(x+22,A+36,x+25,A+40,x+28,A+32),e.bezierCurveTo(x+24,A+31,x+24,A+27,x+28,A+25),e.quadraticCurveTo(x+25,A+20,x+20,A+24),e.fill(),e.beginPath(),e.ellipse(x+22,A+21,3,1.4,-.8,0,Math.PI*2),e.fill();return}if(e.fillStyle=v.suit>=2?"#be3634":"#192435",e.font="bold 11.5px Arial",e.textAlign="left",e.fillText(i3[v.rank]+Wl[v.suit],x+2,A+11),e.textAlign="center",v.rank>10)n.naturalWidth&&(e.drawImage(n,(v.rank-11)*72,0,72,88,x+2,A+14,36,44),e.strokeStyle="#bcc3ce",e.lineWidth=.5,e.strokeRect(x+1.75,A+13.75,36.5,44.5));else{e.font=(v.rank===1?"31":v.rank>=9?"14":"15")+"px Georgia, serif";for(const[E,T]of s3(Math.min(v.rank,10)))e.fillText(Wl[v.suit],x+20+E*10,A+40+T*17)}}const _=v=>v<2?4+v*46:v<6?4+(v+1)*45:4+(v-6)*45;function p(){return a.piles.flatMap((v,x)=>d||x<6||!v.length?[{pile:x,index:Math.max(0,v.length-1)}]:v.flatMap((A,b)=>A.up?[{pile:x,index:b}]:[]))}function m(){if(!c)return;e.fillStyle=s,e.fillRect(0,0,320,240),e.fillStyle=r,e.fillRect(0,0,320,24),e.fillStyle="#283549",e.font='600 17px "Source Sans 3", sans-serif',e.textAlign="center",e.fillText("Solitaire",160,18),e.fillStyle="#738193",e.fillRect(289,6,22,10),e.fillRect(311,9,2,4),e.fillStyle="#8ec461",e.fillRect(291,7,16,7);let v=_(h.pile)+10,x=40;a.piles.forEach((A,b)=>{const E=_(b),T=b<6?26:90,y=d?.pile===b?A.slice(0,d.index):A;if(!y.length){e.beginPath(),e.roundRect(E+.5,T+.5,Rn-1,Mn-1,2.5),e.fillStyle="rgba(14,65,33,.30)",e.fill();const D=e.createLinearGradient(E,T,E+Rn,T+Mn);D.addColorStop(0,"rgba(12,49,25,.55)"),D.addColorStop(.5,"rgba(33,90,46,.18)"),D.addColorStop(1,"rgba(176,223,153,.65)"),e.strokeStyle=D,e.lineWidth=1,e.stroke()}const S=b===1?Math.max(0,y.length-3):b<6?Math.max(0,y.length-1):0,R=y.map(D=>D.up?14:4),I=R.slice(0,-1).reduce((D,U)=>D+U,0),F=Math.min(1,(238-T-Mn)/Math.max(1,I));let L=T;for(let D=S;D<y.length;D++){const U=E+(b===1?(D-S)*19:0);g(y[D],U,L),h.pile===b&&(d||D===h.index)&&(v=U+8,x=L+(D===y.length-1?18:2)),b>=6&&(L+=R[D]*F)}h.pile===b&&!y.length&&(x=T+17)}),d&&g(a.piles[d.pile][d.index],140,178),e.save(),e.translate(v,x),e.fillStyle="#e7edfa",e.strokeStyle="#2d405b",e.lineWidth=.9,e.fill(o),e.stroke(o),e.restore(),(l||a.won)&&(e.fillStyle="#edf1f7",e.fillRect(90,90,140,64),e.textAlign="center",e.fillStyle="#233247",e.font="bold 14px Arial",e.fillText(a.won?"You won!":"Solitaire",160,109),e.font="13px Arial",e.fillText(a.won?"Center to deal again":u?"Resume  › New Deal":"› Resume    New Deal",160,136)),t.needsUpdate=!0,i()}n.onload=m;function M(){a=Gl(),h={pile:0,index:a.piles[0].length-1},d=void 0,l=u=!1,f=0}return{texture:t,hint:"Turn to select a card. Center picks up or places it. Play/Pause opens game options.",open(){c=!0,f=0,m()},close(){c=!1,l=!1},pause(){l=!l,u=!1,m()},move(v){f+=v;const x=Math.trunc(f/.2);if(!x)return;if(f-=x*.2,l){u=x>0,m();return}const A=p(),b=A.findIndex(E=>E.pile===h.pile&&(d||E.index===h.index));h=A[((Math.max(0,b)+x)%A.length+A.length)%A.length],m()},press(){if(a.won||l&&u){M(),m();return}if(l){l=!1,m();return}if(d){if(h.pile!==d.pile&&!a.move(d,h.pile))return;d=void 0,h.index=Math.max(0,a.piles[h.pile].length-1)}else if(h.pile===0)a.draw(),h.index=Math.max(0,a.piles[0].length-1);else{const v=a.destinations(h);if(!v.length)return;d={...h},h={pile:v[0],index:Math.max(0,a.piles[v[0]].length-1)}}m()}}}function o3(i,e){const{ctx:t,texture:n}=Ks(),s=t.createLinearGradient(0,20,0,240);s.addColorStop(0,"#4082e7"),s.addColorStop(.52,"#4082ee"),s.addColorStop(1,"#79a6ef");const r=t.createLinearGradient(0,0,0,25);r.addColorStop(0,"#d6d6ef"),r.addColorStop(1,"#a4acd4");const o=240,a=224,c=29;let l=[],u=[],h=[],d=[],f="closed",g=0,_=0,p=0,m=0,M=0,v=0,x=0;function A(G,B,z,ee,ve,X=1){t.strokeStyle=ve,t.lineWidth=X,t.beginPath(),t.moveTo(G,B),t.lineTo(z,ee),t.stroke()}function b(G,B,z,ee,ve){t.fillStyle=ve,t.beginPath(),t.ellipse(G,B,z,ee,0,0,2*Math.PI),t.fill()}function E(G,B,z){t.fillStyle=B,t.fill(G),z&&(t.lineWidth=.8,t.strokeStyle=z,t.stroke(G))}function T(G,B,z,ee,ve){const X=t.createLinearGradient(0,G,0,G+B);return X.addColorStop(0,z),X.addColorStop(.44,ee),X.addColorStop(1,ve),X}const y=new Path2D("M-22 -6 L-19 -6 L-16 -1 L-7 -2 Q-4 -6 1 -5 Q7 -5 12 -1 Q15 1 10 3 Q5 5 -4 3 L-8 1 L-18 0 Z"),S=new Path2D("M5 -4 Q9 -3 12 0 L6 1 Z"),R=new Path2D("M-8 0 C-8 -9 7 -11 8 0 Q6 -2 4 0 Q1 -2 0 1 Q-2 -2 -4 0 Q-6 -2 -8 0 Z"),I=new Path2D("M-26 0 V-10 Q-26 -14 -21 -16 H21 Q26 -14 26 -10 V0 Z"),F=new Path2D("M-13 0 V-15 C-13 -35 13 -35 13 -15 V0 Z");function L(){t.fillStyle=s,t.fillRect(0,25,320,215),t.fillStyle=r,t.fillRect(0,0,320,25),t.font='600 15px "Source Sans 3", sans-serif',t.fillStyle="#334857",t.textAlign="right",t.fillText(String(_),282,18),t.fillStyle="#747e99",t.fillRect(288,6,22,10),t.fillRect(310,9,2,4),t.fillStyle=T(7,8,"#8fbc6d","#a6d765","#73ab49"),t.fillRect(290,7,13,8),t.fillStyle="#3995bb",e()&&(t.beginPath(),t.moveTo(7,5),t.lineTo(16,10),t.lineTo(7,15),t.fill());for(const B of l){t.save(),t.translate(B.x,B.y),t.scale(Math.sign(B.vx),1),t.scale(1.22,1.15),A(-6,6,9,6,"#38465c"),A(-3,3,-3,6,"#344155"),A(5,3,5,6,"#344155"),E(y,T(-5,10,"#5f5962","#303141","#202536")),E(S,T(-4,6,"#ab7c78","#805857","#493e4a")),A(0,-5,0,-7,"#36394b",2);const z=16+2*Math.cos(p*26);A(-z,-7,z,-7,"#3d506c",.9),t.restore()}for(const B of u)!B.landed&&B.y>=B.opening&&(A(B.x-7,B.y-9,B.x-1,B.y+1,"#657597",.8),A(B.x+7,B.y-9,B.x+1,B.y+1,"#657597",.8),t.save(),t.translate(B.x,B.y-9),E(R,T(-7,8,"#eee7f4","#d7d4e4","#9b9fb9")),t.restore()),b(B.x,B.y,2,2,"#3a4946"),A(B.x,B.y+2,B.x,B.y+6,"#4d5943",3),A(B.x,B.y+5,B.x-2,B.y+9,"#36443e"),A(B.x,B.y+5,B.x+2,B.y+9,"#36443e");for(const B of h)b(B.x,B.y,3,4,"#334567"),b(B.x-.6,B.y-1.4,1.4,1.2,"#99a7c6");for(const B of d)t.fillStyle="#585643",t.fillRect(B.x-1,B.y-1,3,3);t.save(),t.translate(160,a),t.rotate(g),t.fillStyle="#5a6384",t.fillRect(-3.3,-c,6.6,c);const G=t.createLinearGradient(-2.5,0,2.5,0);G.addColorStop(0,"#858dab"),G.addColorStop(.4,"#d7dbeb"),G.addColorStop(1,"#828cad"),t.fillStyle=G,t.fillRect(-2.4,1-c,4.8,c-1),t.restore(),t.save(),t.translate(160,240),E(I,T(-16,16,"#aab1d0","#949cbd","#59617d"),"#66708e"),E(F,T(-30,30,"#b6bfde","#a5aece","#68708f"),"#626e93"),t.restore(),f!=="playing"&&(t.fillStyle="rgba(244,249,250,.94)",t.fillRect(67,94,186,46),t.textAlign="center",t.fillStyle="#243744",t.font='600 18px "Source Sans 3", sans-serif',t.fillText(f==="over"?"Game Over":f==="paused"?"Paused":"Parachute",160,115),t.font="13px sans-serif",t.fillText(f==="paused"?"Press Center to resume":"Press Center to start",160,133)),n.needsUpdate=!0,i()}function D(G){const B=l.find(ee=>Math.abs(ee.x-G.x)<12&&Math.abs(ee.y-G.y)<6);if(B){l.splice(l.indexOf(B),1),_+=2;for(let ee=0;ee<5;ee++)d.push({x:B.x,y:B.y,vx:B.vx*.5+(Math.random()-.5)*62,vy:-Math.random()*35});return!0}const z=u.find(ee=>!ee.landed&&Math.abs(ee.x-G.x)<(ee.y>=ee.opening?8:3)&&G.y>=ee.y-(ee.y>=ee.opening?17:2)&&G.y<=ee.y+9);return z?(u.splice(u.indexOf(z),1),_+=2,!0):!1}function U(G){if(p+=G,m-=G,M-=G,m<=0){const z=Math.random()<.5?1:-1;l.push({x:z>0?-22:342,y:39+Math.random()*32,vx:z*(48+Math.min(35,p*.25)),dropX:22+Math.random()*276,dropped:!1}),m=Math.max(.95,2.4-p*.008)+Math.random()*.65}for(const z of l)z.x+=z.vx*G,!z.dropped&&(z.x-z.dropX)*Math.sign(z.vx)>=0&&(u.push({x:z.x,y:z.y+6,opening:z.y+25+Math.random()*30,landed:!1}),z.dropped=!0);l=l.filter(z=>z.x>=-25&&z.x<=345);for(const z of u){if(z.landed)continue;z.y+=G*(z.y<z.opening?64:22);const ee=Math.abs(z.x-160);if(ee<13&&z.y+9>=o-29||ee<26&&z.y+9>=o-15){f="over";return}if(z.y+9>=o&&(z.y=o-9,z.landed=!0,u.filter(ve=>ve.landed).length>=5)){f="over";return}}h=h.filter(z=>(z.x+=z.vx*G,z.y+=z.vy*G,z.y>25&&z.x>=0&&z.x<=320&&!D(z)));const B=d;d=[];for(const z of B)z.x+=z.vx*G,z.y+=z.vy*G,z.vy+=90*G,z.y<o&&!D(z)&&d.push(z)}function V(G){let B=x?Math.min(.05,(G-x)/1e3):0;for(x=G;B>0&&f==="playing";){const z=Math.min(.008333333333333333,B);U(z),B-=z}L(),f==="playing"&&(v=requestAnimationFrame(V))}function Y(){f="playing",x=0,v=requestAnimationFrame(V)}function Z(){cancelAnimationFrame(v),f="ready",l=[],u=[],h=[],d=[],g=_=p=m=M=0,L()}return{texture:n,open:Z,close(){f="closed",cancelAnimationFrame(v)},move(G){(f==="playing"||f==="ready")&&(g=Math.max(-1.48,Math.min(1.48,g+G)),f==="ready"&&L())},press(){if(f==="over"&&Z(),f==="paused"||f==="ready"){Y();return}f!=="playing"||M>0||(M=.12,_=Math.max(0,_-1),h.push({x:160+Math.sin(g)*c,y:a-Math.cos(g)*c,vx:Math.sin(g)*225,vy:-Math.cos(g)*225}))},pause(){f==="paused"?Y():f==="playing"&&(cancelAnimationFrame(v),f="paused",L())}}}function a3(i,e){const{ctx:t,texture:n}=Ks(),s=4,r=27,o=230,a=9;let c=s,l=130,u=0,h=0,d=160,f=0,g=3,_=2,p=[],m=0,M=0,v=0,x=0,A="closed";const b=(Y,Z,G)=>Math.max(Z,Math.min(G,Y));function E(){p=Array(_*a).fill(!0),m=p.length}function T(){A="serve",M=1.05,c=s,l=130,d=160;const Y=Math.min(215,110+f*.8);u=Y*.82,h=Y*.57}function y(Y,Z,G){const B=t.createLinearGradient(0,Y,0,Y+Z);return G.forEach((z,ee)=>B.addColorStop(ee/(G.length-1),z)),B}function S(Y,Z,G){const B=t.createRadialGradient(Y-G*.35,Z-G*.45,0,Y,Z,G);B.addColorStop(0,"#fff"),B.addColorStop(.3,"#c7d8e2"),B.addColorStop(.63,"#647987"),B.addColorStop(1,"#263744"),t.fillStyle=B,t.beginPath(),t.arc(Y,Z,G,0,2*Math.PI),t.fill()}const R=[["#ffabac","#ed6b72","#ba404b"],["#ffbf87","#ed9960","#be693e"],["#fff4ac","#f1cd71","#b99743"],["#c6eeac","#8cc37d","#477b54"],["#94dbff","#469dde","#206aab"]];function I(){const Y=t.createLinearGradient(0,160,320,40);Y.addColorStop(0,"#76cde9"),Y.addColorStop(.55,"#65b6e7"),Y.addColorStop(1,"#659bd7"),t.fillStyle=Y,t.fillRect(0,0,320,240),t.fillStyle=y(0,20,["#fbfdff","#dce7ef","#b9c9d7"]),t.fillRect(0,0,320,20),t.fillStyle="#3c9ec9",e()?(t.beginPath(),t.moveTo(8,5),t.lineTo(16,10),t.lineTo(8,15),t.fill()):(t.fillRect(8,5,3,10),t.fillRect(13,5,3,10));for(let Z=0;Z<g;Z++)S(48+12*Z,10,4.5);t.fillStyle="#344252",t.font='600 16px "Source Sans 3", sans-serif',t.textAlign="right",t.fillText(String(f),284,16),t.fillStyle="#778993",t.fillRect(290,5,22,10),t.fillRect(312,8,2,4),t.fillStyle=y(6,8,["#cfeb9a","#6ab04d","#548a3f"]),t.fillRect(292,6,18,8),p.forEach((Z,G)=>{if(!Z)return;const B=Math.floor(G/a),z=3+G%a*35,ee=24+B*15,ve=R[B];t.fillStyle="#56829f",t.fillRect(z,ee+1,32,10),t.fillStyle=y(ee,9,ve),t.fillRect(z,ee,32,9)}),S(c,l,s),t.fillStyle=y(o,7,["#87949e","#384958","#1e2b35","#4d5963"]),t.fillRect(d-r,o,r*2,7),(A==="paused"||A==="over")&&(t.fillStyle="rgba(245,250,255,.9)",t.fillRect(85,99,150,40),t.fillStyle="#263849",t.textAlign="center",t.font='600 16px "Source Sans 3", sans-serif',t.fillText(A==="paused"?"Paused":"Game Over",160,118),t.font="12px sans-serif",t.fillText(A==="paused"?"Press Center to resume":"Press Center to play again",160,133)),n.needsUpdate=!0,i()}function F(Y){if(A==="serve"){M-=Y,M<=0&&(A="moving");return}if(A!=="moving")return;const Z=c,G=l;if(c+=u*Y,l+=h*Y,(c<s||c>320-s)&&(c=b(c,s,320-s),u=-u),l<20+s&&(l=20+s,h=Math.abs(h)),h>0&&G+s<=o&&l+s>=o&&Math.abs(c-d)<=r+s){const B=b((c-d)/r,-1,1)*1.12,z=Math.hypot(u,h);u=z*Math.sin(B),h=-z*Math.cos(B),l=o-s}if(l-s>240){g>0?(g--,T()):A="over";return}for(let B=0;B<p.length;B++){if(!p[B])continue;const z=3+B%a*35,ee=24+Math.floor(B/a)*15;if(c+s<=z||c-s>=z+32||l+s<=ee||l-s>=ee+9)continue;p[B]=!1,m--,f++,G+s<=ee||G-s>=ee+9?(h=-h,l=G):(u=-u,c=Z);const ve=Math.min(1.025,235/Math.hypot(u,h));u*=ve,h*=ve,m||(_=Math.min(R.length,_+1),E(),T());break}}function L(Y){let Z=x?Math.min(.05,(Y-x)/1e3):0;for(x=Y;Z>0;){const G=Math.min(Z,.008333333333333333);F(G),Z-=G}I(),(A==="serve"||A==="moving")&&(v=requestAnimationFrame(L))}function D(){cancelAnimationFrame(v),x=0,I(),v=requestAnimationFrame(L)}function U(){f=0,g=3,_=2,E(),T(),D()}let V="moving";return{texture:n,open:U,move(Y){(A==="serve"||A==="moving")&&(d=b(d+Y,r,320-r))},press(){if(A==="over"){U();return}if(A==="paused"){A=V,D();return}(A==="serve"||A==="moving")&&(V=A,A="paused",cancelAnimationFrame(v),I())},close(){A="closed",cancelAnimationFrame(v)}}}const vi=[..."abcdefghijklmnopqrstuvwxyz0123456789","←","DONE"],ql=i=>i.normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase();function c3(i=e=>e){const e={name:"Search",children:[]},t={name:"Search",children:[],prepare(){n="",s=0,d()}};let n="",s=0,r=[];const o=new Map,a=document.createElement("section");a.className="lcd-search",a.innerHTML='<div class="search-preview"></div><div class="search-controls"><div class="search-field"><span></span><i></i></div><div class="search-keys"></div></div>';const c=a.querySelector(".search-preview"),l=a.querySelector(".search-field span"),u=a.querySelector(".search-keys"),h=vi.map(f=>{const g=document.createElement("span");return f==="←"?(g.className="search-backspace",g.setAttribute("aria-label",i("Backspace"))):g.textContent=f,u.append(g),g});function d(){const f=ql(n).trim();e.children=f?r.filter(g=>g.text.includes(f)).map(g=>g.item):[],c.replaceChildren();for(const g of e.children.slice(0,6)){const _=document.createElement("div");_.textContent=g.name,c.append(_)}f&&!e.children.length&&(c.textContent=i("No results")),l.textContent=n}return{menu:t,results:e,panel:a,setLibrary(f,g,_){o.clear(),r=[...f.map(m=>{const M={name:m.title};return o.set(M,m),M}),...g,..._].map(m=>({text:ql(m.name),item:m})),d()},song(f){return f&&o.get(f)},matchedSongs(){return e.children.flatMap(f=>o.get(f)??[])},turn(f){s=Math.max(0,Math.min(vi.length-1,s+f))},edit(f){n=f?n+" ":n.slice(0,-1),d()},press(){const f=vi[s];return f==="DONE"?!!e.children.length:(n=f==="←"?n.slice(0,-1):n+f,d(),!1)},render(){return h.forEach((f,g)=>{f.classList.toggle("active",g===s),vi[g]==="DONE"&&(f.textContent=i("Done")),vi[g]==="←"&&f.setAttribute("aria-label",i("Backspace"))}),[n,vi[s]==="←"?"Backspace":vi[s]].filter(Boolean).join(", ")}}}const Yl={Africa:["Africa/Cairo","Africa/Johannesburg"],Americas:["America/Chicago","America/New_York","America/Los_Angeles","America/Toronto"],Asia:["Asia/Hong_Kong","Asia/Kolkata","Asia/Shanghai","Asia/Tokyo"],Europe:["Europe/Berlin","Europe/London","Europe/Paris"],Pacific:["Pacific/Auckland","Australia/Sydney"]},eh="America/Los_Angeles",ws=i=>i===eh?"San Jose":i.split("/")[1].replaceAll("_"," "),Zl="ipod.worldClocks";function Bo(){return{enabled:!1,hour:7,minute:0,sound:"Beep",lastDay:""}}function l3(i,e,t,n){const s=new Set(Object.values(Yl).flat());let r=[eh,"Australia/Sydney","Asia/Tokyo"].map(g=>({zone:g,alarm:Bo()}));try{const g=JSON.parse(localStorage.getItem(Zl)??"null");Array.isArray(g)&&(r=g.flatMap(_=>{const p=typeof _=="string"?_:_?.zone;if(!s.has(p))return[];const m=Bo(),M=_?.alarm;return M&&(m.enabled=M.enabled===!0,Number.isInteger(M.hour)&&M.hour>=0&&M.hour<24&&(m.hour=M.hour),Number.isInteger(M.minute)&&M.minute>=0&&M.minute<60&&(m.minute=M.minute),i.includes(M.sound)&&(m.sound=M.sound),typeof M.lastDay=="string"&&(m.lastDay=M.lastDay)),[{zone:p,alarm:m}]}))}catch{}const o={name:"Clock"};function a(){try{localStorage.setItem(Zl,JSON.stringify(r))}catch{}}function c(g){return a(),f(),g}function l(g){const _=v=>e()?String(v).padStart(2,"0"):String(v%12||12),p=v=>e()?"":v<12?" AM":" PM",m=v=>String(v).padStart(2,"0");function M(v,x,A,b){const E={name:v,value:()=>x()[A()],children:[],initialIndex:A,prepare(){E.children=x().map((T,y)=>({name:T,action(){const S=E.name!=="Sound"&&A()!==y;return b(y),S&&(g.lastDay=""),a(),S&&t(),"back"}}))}};return E}return{name:"Alarm Clock",children:[{name:"Alarm",value:()=>g.enabled?"On":"Off",action(){return g.enabled=!g.enabled,g.lastDay="",a(),t(),"stay"}},{name:"Time",value:()=>_(g.hour)+":"+m(g.minute)+p(g.hour),children:[M("Hour",()=>Array.from({length:24},(v,x)=>_(x)+p(x)),()=>g.hour,v=>g.hour=v),M("Minute",()=>Array.from({length:60},(v,x)=>m(x)),()=>g.minute,v=>g.minute=v)]},M("Sound",()=>i,()=>i.indexOf(g.sound),v=>g.sound=i[v])]}}const u=new Map;function h(g,_){for(const{zone:p,alarm:m}of r){if(!m.enabled)continue;let M=u.get(p);M||(M=new Intl.DateTimeFormat("en-US",{timeZone:p,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),u.set(p,M));const v=Object.fromEntries(M.formatToParts(g).map(A=>[A.type,A.value])),x=[v.year,v.month,v.day].join("-");Number(v.hour)!==m.hour||Number(v.minute)!==m.minute||m.lastDay===x||(m.lastDay=x,a(),_(ws(p),m.sound))}}function d(g,_){return{name:g,heading:"Region",children:Object.entries(Yl).map(([p,m])=>({name:p,heading:"City",children:[...m].sort((M,v)=>ws(M).localeCompare(ws(v))).map(M=>({name:ws(M),clockAction(){const v=_??r.length;_===void 0?r.push({zone:M,alarm:Bo()}):M!==r[v].zone&&(r[v].zone=M,r[v].alarm.lastDay="");const x=c(v);return t(),x}}))}))}}function f(){o.children=r.map(({zone:g,alarm:_},p)=>({name:ws(g),zone:g,alarmEnabled:()=>_.enabled,children:[l(_),n,d("Change City",p),{name:"Delete This Clock",clockAction(){return r.splice(p,1),c(Math.min(p,r.length))}}]})),o.children.push(d("New Clock"))}return f(),{clock:o,checkAlarms:h}}const jl=new Map;function Kl(i,e,t,n=!1){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","lcd-clock-face"),s.setAttribute("viewBox","0 0 100 100"),s.setAttribute("width","88"),s.setAttribute("height","88"),s.setAttribute("aria-hidden","true");const r=n?"#adb1b5":t?"#f3f4f5":"#333638",o=n?'<path d="M45.3 3.25 A47 47 0 0 1 54.7 3.25" fill="none" stroke-width="5.5"/>':'<path d="M50 2.5v5.5" fill="none" stroke-width="2.4"/>',a=Array.from({length:12},(c,l)=>`<g transform="rotate(${l*30} 50 50)">${o}</g>`).join("");return s.innerHTML=`
    ${n?"":`<circle cx="50" cy="50" r="49" fill="${t?"#22272d":"#f5f5f1"}" stroke="#989fa5"/>`}
    <g stroke="${r}">${a}</g>
    <g fill="${r}">
      <rect transform="rotate(${i} 50 50)" x="46.6" y="22.7" width="6.8" height="27.3" rx="3.4"/>
      <rect transform="rotate(${e} 50 50)" x="47.7" y="11.4" width="4.6" height="38.6" rx="2.3"/>
    </g>`,s}function u3(i,e,t,n=!1,s=o=>o,r="en"){const o=e.zone;if(!o){i.replaceChildren(Kl(46,314,!1,!0),e.name);return}const a=r+":"+o;let c=jl.get(a);c||(c=new Intl.DateTimeFormat(r,{timeZone:o,weekday:"long",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}),jl.set(a,c));const l=Object.fromEntries(c.formatToParts(t).map(_=>[_.type,_.value])),u=Number(l.hour)%12+(l.dayPeriod==="PM"?12:0),h=Number(l.minute);i.replaceChildren(Kl(u*30+h/2,h*6,u<6||u>=18));const d=document.createElement("span"),f=n?`${String(u).padStart(2,"0")}:${l.minute}`:`${l.hour}:${l.minute} ${l.dayPeriod}`;d.textContent=`${f}
${s(e.name)}`;const g=document.createElement("span");if(g.className="lcd-clock-date",g.textContent=`${l.weekday}
${l.month} ${l.day} ${l.year}`,i.append(d),e.alarmEnabled?.()){const _=document.createElementNS("http://www.w3.org/2000/svg","svg");_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("width","24"),_.setAttribute("height","24"),_.setAttribute("aria-label","Alarm on"),_.innerHTML='<path fill="currentColor" d="M10 3a2 2 0 014 0c3 .9 5 3.5 5 7v4l2 3v1H3v-1l2-3v-4c0-3.5 2-6.1 5-7zm-1 17h6a3 3 0 01-6 0z"/>',i.append(_)}i.append(g)}function Jl(i){const e=[];let t="";for(const n of i)for(const s of n.match(/.{1,95}(?:\s|$)|.{1,95}/gu)??[])t.length+s.length>128&&(e.push(t),t=""),t+=(t?`
`:"")+s.trim();return t&&e.push(t),e}function h3(i=()=>"en",e=t=>t){const t={name:"All",children:[]},n={name:"To Do",children:[]},s={name:"Alarms"},r={name:"Calendar",heading:"Calendars",children:[t,n,s]};let o=new Date,a=[],c,l=0,u="";const h={name:"",children:[]},d=v=>[v.getFullYear(),String(v.getMonth()+1).padStart(2,"0"),String(v.getDate()).padStart(2,"0")].join("-");function f(v){const x=d(v);return a.filter(A=>A.first<=x&&A.last>=x)}function g(){const v=o.toLocaleDateString(i(),{weekday:"short",month:"short",day:"numeric"});return h.name=v,h.children=f(o).map(x=>{const A=x.first===x.last?new Intl.DateTimeFormat(i(),{dateStyle:"full"}).format(o):x.first+" – "+x.last,b=[x.title,A,x.time,x.location,x.notes].filter(Boolean);return{name:x.title,pages:Jl(b)}}),h.notice=h.children.length?void 0:u||"No events",h}async function _(v,x,A){const b=++l;u="Loading events…",c??=fetch("/ipod/calendars/library.ics").then(async E=>{if((E.status===404||E.headers.get("content-type")?.includes("text/html"))&&(E=await fetch("/ipod/calendars/us-holidays.ics")),!E.ok)throw new Error("Calendar unavailable");return E.text()});try{const[E,T]=await Promise.all([c,Ju(()=>import("./calendar-events-Dq232g5e.js"),[])]);if(b!==l)return;const y=T.readCalendar(E,v,x);a=y.events,n.children=y.tasks.map(S=>({name:S.title,value:()=>S.completed?"Done":"",pages:Jl([S.title,S.dueLabel?e("Due")+" "+S.dueLabel:e("No due date"),S.completed?e("Completed"):"",S.notes].filter(Boolean))})),n.notice=n.children.length?void 0:"No tasks",u=""}catch{if(b!==l)return;c=void 0,a=[],u="Calendar unavailable",n.children=[],n.notice=u}g(),A()}const p=document.createElement("section");p.className="lcd-calendar";const m=[];for(const v of["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]){const x=document.createElement("span");x.dataset.weekday=v,x.textContent=e(v),m.push(x),p.append(x)}const M=Array.from({length:42},()=>{const v=document.createElement("div");return p.append(v),v});return{menu:r,month:t,todo:n,alarms:s,panel:p,prepareAgenda:g,load:_,open(v=new Date,x){const A=Object.fromEntries(new Intl.DateTimeFormat(i(),{timeZone:x,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(v).map(b=>[b.type,Number(b.value)]));o=new Date(A.year,A.month-1,A.day,12)},step(v){o.setDate(o.getDate()+v)},get dateLabel(){return new Intl.DateTimeFormat(i(),{dateStyle:"full"}).format(o)},render(){m.forEach(E=>{E.textContent=e(E.dataset.weekday)});const v=o.getFullYear(),x=o.getMonth(),A=new Date(v,x,1,12),b=new Date(v,x,1-(A.getDay()||7),12);for(const E of M){const T=b.getMonth()===x;E.classList.toggle("outside",!T),E.classList.toggle("chosen",T&&b.getDate()===o.getDate()),E.classList.toggle("has-events",f(b).length>0),E.textContent=String(b.getDate()),b.setDate(b.getDate()+1)}return new Intl.DateTimeFormat(i(),{month:"short",year:"numeric"}).format(o)}}}const th="ipod.stopwatch.sessions",nh=i=>String(i).padStart(2,"0");function ih(i){const e=Math.floor(i/1e3);return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(nh).join(":")}function Ji(i){return ih(i)+"."+String(Math.floor(i)%1e3).padStart(3,"0")}function d3(){try{const i=JSON.parse(localStorage.getItem(th)??"[]");if(Array.isArray(i))return i.filter(e=>e&&Number.isFinite(new Date(e.date).getTime())&&typeof e.date=="number"&&Array.isArray(e.laps)&&e.laps.length&&e.laps.every(t=>typeof t=="number"&&Number.isSafeInteger(t)&&t>=0))}catch{}return[]}function f3(i=t=>t,e=()=>"en"){const t={name:"Timer",heading:"Stopwatch",children:[]},n={name:"Stopwatch",children:[t]},s=d3(),r=new Map;function o(){r.clear(),n.children=[t,...s.map(b=>{const E=b.laps.reduce((y,S)=>y+S,0),T={name:"",children:[]};return T.prepare=()=>{const y={name:i("Delete Session")};r.set(y,b),T.name=new Date(b.date).toLocaleString(e(),{dateStyle:"short",timeStyle:"short"}),T.children=[{name:"Total",value:()=>Ji(E)},{name:"Shortest",value:()=>Ji(b.laps.reduce((S,R)=>Math.min(S,R)))},{name:"Longest",value:()=>Ji(b.laps.reduce((S,R)=>Math.max(S,R)))},{name:"Average",value:()=>Ji(E/b.laps.length)},...b.laps.map((S,R)=>({name:`${i("Lap")} ${R+1}`,value:()=>Ji(S)})),y]},T.prepare(),T})]}function a(){o();try{localStorage.setItem(th,JSON.stringify(s))}catch{}}o();const c=document.createElement("section");c.className="lcd-stopwatch",c.innerHTML='<div class="stopwatch-glass"><div class="stopwatch-total"><strong></strong><small></small></div><div class="stopwatch-laps"></div></div><div class="stopwatch-controls"><span></span><span></span></div>';const l=c.querySelector("strong"),u=c.querySelector("small"),h=c.querySelector(".stopwatch-laps"),d=Array.from(c.querySelectorAll(".stopwatch-controls span"));let f=0,g="ready",_=0,p=0,m=0,M=0,v=[];const x=()=>m+(g==="running"?Math.floor(performance.now()-p):0);function A(){m=M=f=0,v=[],g="ready"}return{menu:n,timer:t,panel:c,get running(){return g==="running"},step(b){const E=Math.max(0,Math.min(1,f+b));return E===f?!1:(f=E,!0)},remove(b){const E=r.get(b);return E?(s.splice(s.indexOf(E),1),a(),!0):!1},press(){const b=x();if(f===0)g==="running"?(m=b,g="paused"):(g==="ready"&&(_=Date.now()),p=performance.now(),g="running");else if(g==="running")v.push(b-M),M=b;else{if(g==="paused")return s.unshift({date:_,laps:[...v,b-M]}),a(),A(),!0;A()}return!1},render(){const b=x();l.textContent=ih(b),u.textContent="."+nh(Math.floor(b%1e3/10));const E=[...v.slice(-2),b-M].reverse();h.innerHTML=E.map((y,S)=>`<div><small>${i("Lap")} ${v.length+1-S}</small> ${Ji(y)}</div>`).join("");const T=g==="running"?["Pause","Lap"]:g==="paused"?["Resume","Done"]:["Start","Clear"];return d.forEach((y,S)=>{y.textContent=i(T[S]),y.classList.toggle("active",S===f)}),i("Stopwatch")+", "+i(T[f])}}}const $l={closed:"",new:"Enter New Code",old:"Enter Old Code",confirm:"Screen Lock",unlock:"Enter Code"},Ql="ipod.screenLock";function p3(i,e=t=>t){let t="",n=!1;try{const x=JSON.parse(localStorage.getItem(Ql)??"null");typeof x?.code=="string"&&/^\d{4}$/.test(x.code)&&(t=x.code,n=x.locked===!0)}catch{}function s(){try{localStorage.setItem(Ql,JSON.stringify({code:t,locked:n}))}catch{}}const r={name:t?"Change Combination":"Set Combination",children:[]},o={name:"Turn Screen Lock On",children:[]},a={name:"Screen Lock",children:[r,o]};let c=n?"unlock":"closed",l,u=[0,0,0,0],h=0,d=!1,f;function g(x){window.clearTimeout(f),f=void 0,c=x,u=x==="confirm"?t.split("").map(Number):[0,0,0,0],h=0,d=!1}const _=document.createElement("section");_.className="lcd-lock";const p=Array.from({length:100},(x,A)=>`<path transform="rotate(${A*3.6} 100 100)" d="M100 23v${A%10===0?14:7}"/>`).join("");_.innerHTML=`
    <div class="lock-digits"><b></b><b></b><b></b><b></b></div>
    <svg class="lock-dial" viewBox="0 0 200 200" width="264" height="264" aria-hidden="true">
      <defs><linearGradient id="lock-steel" x2=".35" y2="1"><stop stop-color="#f1f2f1"/><stop offset=".48" stop-color="#bdbebf"/><stop offset="1" stop-color="#7e8082"/></linearGradient></defs>
      <circle cx="100" cy="101" r="98" fill="url(#lock-steel)" stroke="#707274" stroke-width="2"/>
      <circle cx="100" cy="100" r="78" fill="#222325" stroke="#777"/>
      <g class="lock-ticks" stroke="#e9e8e6" stroke-width="1.6">${p}</g>
      <circle cx="100" cy="100" r="41" fill="url(#lock-steel)" stroke="#555" stroke-width="2"/>
      <circle cx="100" cy="100" r="33" fill="url(#lock-steel)" stroke="#666" stroke-width="2"/>
    </svg>
    <div class="lock-options"><span></span><span></span></div>`;const m=Array.from(_.querySelectorAll("b")),M=_.querySelector(".lock-options");M.children[0].textContent=e("Lock"),M.children[1].textContent=e("Cancel");const v=_.querySelector(".lock-ticks");return{menu:a,panel:_,requestCode(x,A){l={expected:x,done:A},g(x?"old":"new")},get active(){return c!=="closed"},open(x){if(x===r)g(t?"old":"new");else if(x===o)g(t?"confirm":"new");else return!1;return!0},turn(x){f===void 0&&(c==="confirm"?d=x>0:u[h]=((u[h]+x)%10+10)%10)},move(x){f===void 0&&c!=="confirm"&&(h=Math.max(0,Math.min(3,h+x)))},back(){n||(l=void 0,g("closed"))},select(){if(f!==void 0)return;if(c==="confirm"){d||(n=!0,s()),g(n?"unlock":"closed");return}if(h<3){h++;return}const x=u.join("");if(l&&(!l.expected||l.expected===x)){const{done:A}=l;l=void 0,g("closed"),A(x)}else if(!l&&c==="new")t=x,r.name="Change Combination",s(),g("closed");else if(l||x!==t){const A=c;f=window.setTimeout(()=>{g(A),i()},550)}else c==="old"?g("new"):(n=!1,s(),g("closed"))},render(){return M.children[0].textContent=e("Lock"),M.children[1].textContent=e("Cancel"),m.forEach((x,A)=>{x.textContent=String(u[A]),x.classList.toggle("active",c!=="confirm"&&h===A)}),_.classList.toggle("incorrect",f!==void 0),M.hidden=c!=="confirm",M.children[0].classList.toggle("active",!d),M.children[1].classList.toggle("active",d),v.setAttribute("transform",`rotate(${u[h]*36} 100 100)`),e($l[c])},get announcement(){return f!==void 0?e("Incorrect combination"):c==="confirm"?e(d?"Cancel":"Lock"):`${e($l[c])}, ${e("Digit")} ${h+1} ${e("of 4")}, ${u[h]}`}}}function m3(i,e,t){const n=["Year","Month","Day","Hour","Minute"],s=()=>Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:e(),year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(i()).map(r=>[r.type,Number(r.value)]));return{name:"Set Date & Time",children:n.map((r,o)=>{const a={name:r,value:()=>String(s()[r.toLowerCase()]),children:[]};return a.prepare=()=>{const c=s(),l=[1970,1,1,0,0][o],u=[2099,12,new Date(c.year,c.month,0).getDate(),23,59][o];a.children=Array.from({length:u-l+1},(h,d)=>{const f=d+l;return{name:String(f),action(){const g=s(),_={...g,[r.toLowerCase()]:f};_.day=Math.min(_.day,new Date(_.year,_.month,0).getDate());const p=m=>Date.UTC(m.year,m.month-1,m.day,m.hour,m.minute);return t(p(_)-p(g)),"back"}}}),a.initialIndex=()=>Math.min(u-l,Math.max(0,c[r.toLowerCase()]-l))},a})}}const xi={iPod:"iPod",Music:"Music",Photos:"Photos",Videos:"Videos",Extras:"Extras",Settings:"Settings","Shuffle Songs":"Shuffle Songs","Now Playing":"Now Playing",About:"About","Main Menu":"Main Menu",Shuffle:"Shuffle",Repeat:"Repeat","Volume Limit":"Volume Limit","Backlight Timer":"Backlight Timer",Brightness:"Brightness",Audiobooks:"Audiobooks",EQ:"EQ","Sound Check":"Sound Check",Clicker:"Clicker","Date & Time":"Date & Time",Contacts:"Contacts",Language:"Language",Legal:"Legal","Reset All Settings":"Reset All Settings",Off:"Off",On:"On",Songs:"Songs",Albums:"Albums",One:"One",All:"All","Always On":"Always On",Slower:"Slower",Normal:"Normal",Faster:"Faster",Cancel:"Cancel",Reset:"Reset","Reset Main Menu":"Reset Main Menu",Clock:"Clock",Games:"Games",Calendar:"Calendar",Calendars:"Calendars",Notes:"Notes",Stopwatch:"Stopwatch","Screen Lock":"Screen Lock",Artists:"Artists",Playlists:"Playlists",Genres:"Genres",Composers:"Composers",Sort:"Sort",Display:"Display",Time:"Time","Time in Title":"Time in Title","Set Time Zone":"Set Time Zone","Set Date & Time":"Set Date & Time",Year:"Year",Month:"Month",Day:"Day",Hour:"Hour",Minute:"Minute",Compilations:"Compilations","Photo Library":"Photo Library","Slideshow Settings":"Slideshow Settings","Time Per Slide":"Time Per Slide","Shuffle Photos":"Shuffle Photos",Transitions:"Transitions",Manual:"Manual","2 Seconds":"2 Seconds","3 Seconds":"3 Seconds","5 Seconds":"5 Seconds","10 Seconds":"10 Seconds","15 Seconds":"15 Seconds","20 Seconds":"20 Seconds","Push Across":"Push Across","Push Down":"Push Down",Dissolve:"Dissolve",Fade:"Fade",Wipe:"Wipe","Wipe Across":"Wipe Across","Wipe Down":"Wipe Down","Wipe From Center":"Wipe From Center","Cube Across":"Cube Across","Cube Down":"Cube Down","Page Flip":"Page Flip",Radial:"Radial",Swirl:"Swirl","To Do":"To Do",Alarms:"Alarms",Region:"Region",City:"City","Alarm Clock":"Alarm Clock",Alarm:"Alarm",Sound:"Sound","Change City":"Change City","Delete This Clock":"Delete This Clock","New Clock":"New Clock","Calendar unavailable":"Calendar unavailable","No events":"No events","No tasks":"No tasks","No due date":"No due date","Loading events…":"Loading events…",Done:"Done",Timer:"Timer",Start:"Start",Pause:"Pause",Resume:"Resume",Lap:"Lap",Clear:"Clear","Delete Session":"Delete Session",Total:"Total",Shortest:"Shortest",Longest:"Longest",Average:"Average","English Songs":"English Songs","Chinese Songs":"Chinese Songs","Top Rated":"Top Rated","Recently Played":"Recently Played","Top 25 Most Played":"Top 25 Most Played",Search:"Search","No results":"No results",Backspace:"Backspace","Video Settings":"Video Settings","Music Quiz":"Music Quiz",Solitaire:"Solitaire",Parachute:"Parachute",Brick:"Brick","1A2B":"1A2B",Slideshow:"Slideshow","Set Combination":"Set Combination","Remove Combination":"Remove Combination","Change Combination":"Change Combination","Turn Screen Lock On":"Turn Screen Lock On","Sleep Timer":"Sleep Timer",Minutes:"Minutes","Stop and Save":"Stop and Save","Retry Save":"Retry Save","Saving…":"Saving…","Waiting for microphone…":"Waiting for microphone…",Delete:"Delete","On-The-Go":"On-The-Go","Save Playlist":"Save Playlist","Clear Playlist":"Clear Playlist","First Last":"First Last","Last, First":"Last, First","12-hour":"12-hour","24-hour":"24-hour","San Jose":"San Jose",Sydney:"Sydney",Tokyo:"Tokyo","Alarm on":"Alarm on",Acoustic:"Acoustic","Bass Booster":"Bass Booster","Bass Reducer":"Bass Reducer",Classical:"Classical",Dance:"Dance",Deep:"Deep",Electronic:"Electronic",Flat:"Flat","Hip Hop":"Hip Hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Loudness",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Small Speakers","Spoken Word":"Spoken Word","Treble Booster":"Treble Booster","Treble Reducer":"Treble Reducer","Vocal Booster":"Vocal Booster",Widescreen:"Widescreen","Voice Memos":"Voice Memos","Delete?":"Delete?","New Playlist":"New Playlist",Africa:"Africa",Americas:"Americas",Asia:"Asia",Europe:"Europe",Pacific:"Pacific",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghai",Kolkata:"Kolkata",Berlin:"Berlin",London:"London",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 Minutes","5 Minutes":"5 Minutes","10 Minutes":"10 Minutes","15 Minutes":"15 Minutes","20 Minutes":"20 Minutes","30 Minutes":"30 Minutes","45 Minutes":"45 Minutes","60 Minutes":"60 Minutes","90 Minutes":"90 Minutes","120 Minutes":"120 Minutes",Lock:"Lock","Incorrect combination":"Incorrect combination",Digit:"digit","of 4":"of 4","Enter New Code":"Enter New Code","Enter Old Code":"Enter Old Code","Enter Code":"Enter Code",Due:"Due",Completed:"Completed",Sun:"Sun",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Movies:"Movies","Music Videos":"Music Videos","TV Shows":"TV Shows","Video Podcasts":"Video Podcasts","Record Now":"Record Now",Quality:"Quality",High:"High",Low:"Low",Mono:"Mono",Stereo:"Stereo",Play:"Play","Local storage unavailable":"Local storage unavailable","Could not delete. Retry?":"Could not delete. Retry?","Unable to play video":"Unable to play video","Unable to load video":"Unable to load video",Replay:"Replay",Paused:"Paused",English:"English",简体中文:"简体中文",Japanese:"Japanese",French:"French",German:"German",Spanish:"Spanish","Traditional Chinese":"Traditional Chinese",Korean:"Korean"},sh={iPod:"iPod",Music:"音乐",Photos:"照片",Videos:"视频",Extras:"附加功能",Settings:"设置","Shuffle Songs":"随机播放歌曲","Now Playing":"正在播放",About:"关于","Main Menu":"主菜单",Shuffle:"随机播放",Repeat:"重复播放","Volume Limit":"音量限制","Backlight Timer":"背光计时器",Brightness:"亮度",Audiobooks:"有声读物",EQ:"均衡器","Sound Check":"音量平衡",Clicker:"点按声","Date & Time":"日期与时间",Contacts:"通讯录",Language:"语言",Legal:"法律信息","Reset All Settings":"还原所有设置",Off:"关",On:"开",Songs:"歌曲",Albums:"专辑",One:"单曲",All:"全部","Always On":"始终开启",Slower:"较慢",Normal:"正常",Faster:"较快",Cancel:"取消",Reset:"还原","Reset Main Menu":"还原主菜单",Clock:"时钟",Games:"游戏",Calendar:"日历",Calendars:"日历",Notes:"备忘录",Stopwatch:"秒表","Screen Lock":"屏幕锁",Artists:"表演者",Playlists:"播放列表",Genres:"类型",Composers:"作曲者",Sort:"排序",Display:"显示",Time:"时间","Time in Title":"标题栏显示时间","Set Time Zone":"设置时区","Set Date & Time":"设置日期与时间",Year:"年",Month:"月",Day:"日",Hour:"小时",Minute:"分钟",Compilations:"合辑","Photo Library":"照片图库","Slideshow Settings":"幻灯片设置","Time Per Slide":"每张幻灯片时长","Shuffle Photos":"随机播放照片",Transitions:"转场效果",Manual:"手动","2 Seconds":"2 秒","3 Seconds":"3 秒","5 Seconds":"5 秒","10 Seconds":"10 秒","15 Seconds":"15 秒","20 Seconds":"20 秒","Push Across":"向左推入","Push Down":"向下推入",Dissolve:"溶解",Fade:"淡入淡出",Wipe:"擦除","Wipe Across":"横向擦除","Wipe Down":"纵向擦除","Wipe From Center":"中心向外擦除","Cube Across":"横向立方体","Cube Down":"纵向立方体","Page Flip":"翻页",Radial:"放射",Swirl:"旋转","To Do":"待办事项",Alarms:"闹钟",Region:"地区",City:"城市","Alarm Clock":"闹钟",Alarm:"闹钟",Sound:"声音","Change City":"更改城市","Delete This Clock":"删除此时钟","New Clock":"新建时钟","Calendar unavailable":"日历不可用","No events":"没有日程","No tasks":"没有待办事项","No due date":"无截止日期","Loading events…":"正在加载日程…",Done:"完成",Timer:"计时器",Start:"开始",Pause:"暂停",Resume:"继续",Lap:"计圈",Clear:"清除","Delete Session":"删除记录",Total:"总计",Shortest:"最短",Longest:"最长",Average:"平均","English Songs":"英文歌曲","Chinese Songs":"中文歌曲","Top Rated":"最高评分","Recently Played":"最近播放","Top 25 Most Played":"播放次数最多的 25 首",Search:"搜索","No results":"没有结果",Backspace:"删除","Video Settings":"视频设置","Music Quiz":"音乐问答",Solitaire:"纸牌",Parachute:"降落伞",Brick:"砖块","1A2B":"1A2B",Slideshow:"幻灯片","Set Combination":"设置密码","Remove Combination":"移除密码","Change Combination":"更改密码","Turn Screen Lock On":"开启屏幕锁","Sleep Timer":"睡眠定时器",Minutes:"分钟","Stop and Save":"停止并保存","Retry Save":"重试保存","Saving…":"正在保存…","Waiting for microphone…":"正在等待麦克风…",Delete:"删除","On-The-Go":"随选播放","Save Playlist":"保存播放列表","Clear Playlist":"清空播放列表","First Last":"名 姓","Last, First":"姓, 名","12-hour":"12 小时制","24-hour":"24 小时制","San Jose":"圣何塞",Sydney:"悉尼",Tokyo:"东京","Voice Memos":"语音备忘录","Delete?":"删除？","New Playlist":"新建播放列表",Africa:"非洲",Americas:"美洲",Asia:"亚洲",Europe:"欧洲",Pacific:"太平洋地区",Chicago:"芝加哥","New York":"纽约",Toronto:"多伦多","Hong Kong":"香港",Shanghai:"上海",Kolkata:"加尔各答",Berlin:"柏林",London:"伦敦",Paris:"巴黎",Auckland:"奥克兰","2 Minutes":"2 分钟","5 Minutes":"5 分钟","10 Minutes":"10 分钟","15 Minutes":"15 分钟","20 Minutes":"20 分钟","30 Minutes":"30 分钟","45 Minutes":"45 分钟","60 Minutes":"60 分钟","90 Minutes":"90 分钟","120 Minutes":"120 分钟",Lock:"锁定","Incorrect combination":"密码错误",Digit:"第","of 4":"位，共 4 位","Enter New Code":"输入新密码","Enter Old Code":"输入旧密码","Enter Code":"输入密码",Due:"截止",Completed:"已完成",Sun:"日",Mon:"一",Tue:"二",Wed:"三",Thu:"四",Fri:"五",Sat:"六",Movies:"电影","Music Videos":"音乐视频","TV Shows":"电视节目","Video Podcasts":"视频播客","Record Now":"开始录音",Quality:"音质",High:"高",Low:"低",Mono:"单声道",Stereo:"立体声",Play:"播放","Local storage unavailable":"本地存储不可用","Could not delete. Retry?":"无法删除。重试？","Unable to play video":"无法播放视频","Unable to load video":"无法加载视频",Replay:"重播",Paused:"已暂停","Alarm on":"闹钟已开启",English:"英语",简体中文:"简体中文",Japanese:"日语",French:"法语",German:"德语",Spanish:"西班牙语","Traditional Chinese":"繁体中文",Korean:"韩语",Acoustic:"原声","Bass Booster":"低音增强器","Bass Reducer":"低音减弱器",Classical:"古典",Dance:"舞曲",Deep:"深沉",Electronic:"电子",Flat:"平直","Hip Hop":"嘻哈",Jazz:"爵士",Latin:"拉丁",Loudness:"响度",Lounge:"休闲",Piano:"钢琴",Pop:"流行","R&B":"节奏布鲁斯",Rock:"摇滚","Small Speakers":"小型扬声器","Spoken Word":"语音","Treble Booster":"高音增强器","Treble Reducer":"高音减弱器","Vocal Booster":"人声增强器",Widescreen:"宽屏"},g3={iPod:"iPod","1A2B":"1A2B","San Jose":"サンノゼ",Sydney:"シドニー",Tokyo:"東京",Music:"ミュージック",Photos:"写真",Videos:"ビデオ",Extras:"エクストラ",Settings:"設定","Shuffle Songs":"曲をシャッフル","Now Playing":"再生中",About:"情報","Main Menu":"メインメニュー",Shuffle:"シャッフル",Repeat:"リピート","Volume Limit":"音量制限","Backlight Timer":"バックライトタイマー",Brightness:"明るさ",Audiobooks:"オーディオブック",EQ:"イコライザ","Sound Check":"音量を自動調整",Clicker:"クリック音","Date & Time":"日付と時刻",Contacts:"連絡先",Language:"言語",Legal:"法的情報","Reset All Settings":"すべての設定をリセット",Off:"オフ",On:"オン",Songs:"曲",Albums:"アルバム",One:"1 曲",All:"すべて","Always On":"常にオン",Slower:"遅く",Normal:"標準",Faster:"速く",Cancel:"キャンセル",Reset:"リセット","Reset Main Menu":"メインメニューをリセット",Clock:"時計",Games:"ゲーム",Calendar:"カレンダー",Calendars:"カレンダー",Notes:"メモ",Stopwatch:"ストップウォッチ","Screen Lock":"画面ロック",Artists:"アーティスト",Playlists:"プレイリスト",Genres:"ジャンル",Composers:"作曲者",Sort:"並べ替え",Display:"表示",Time:"時刻","Time in Title":"タイトルに時刻を表示","Set Time Zone":"タイムゾーンを設定","Set Date & Time":"日付と時刻を設定",Year:"年",Month:"月",Day:"日",Hour:"時",Minute:"分",Compilations:"コンピレーション","Photo Library":"フォトライブラリ","Slideshow Settings":"スライドショー設定","Time Per Slide":"スライド表示時間","Shuffle Photos":"写真をシャッフル",Transitions:"切り替え効果",Manual:"手動","2 Seconds":"2 秒","3 Seconds":"3 秒","5 Seconds":"5 秒","10 Seconds":"10 秒","15 Seconds":"15 秒","20 Seconds":"20 秒","Push Across":"左へスライド","Push Down":"下へスライド",Dissolve:"ディゾルブ",Fade:"フェード",Wipe:"ワイプ","Wipe Across":"横方向ワイプ","Wipe Down":"縦方向ワイプ","Wipe From Center":"中央からワイプ","Cube Across":"横方向キューブ","Cube Down":"縦方向キューブ","Page Flip":"ページめくり",Radial:"放射状",Swirl:"渦巻き","To Do":"To Do",Alarms:"アラーム",Region:"地域",City:"都市","Alarm Clock":"目覚まし",Alarm:"アラーム",Sound:"サウンド","Change City":"都市を変更","Delete This Clock":"この時計を削除","New Clock":"新しい時計","Calendar unavailable":"カレンダーを利用できません","No events":"予定はありません","No tasks":"タスクはありません","No due date":"期限なし","Loading events…":"予定を読み込み中…",Done:"完了",Timer:"タイマー",Start:"開始",Pause:"一時停止",Resume:"再開",Lap:"ラップ",Clear:"クリア","Delete Session":"記録を削除",Total:"合計",Shortest:"最短",Longest:"最長",Average:"平均","English Songs":"英語の曲","Chinese Songs":"中国語の曲","Top Rated":"高評価","Recently Played":"最近再生した曲","Top 25 Most Played":"再生回数トップ 25",Search:"検索","No results":"結果がありません",Backspace:"削除","Video Settings":"ビデオ設定","Music Quiz":"ミュージッククイズ",Solitaire:"ソリティア",Parachute:"パラシュート",Brick:"ブリック",Slideshow:"スライドショー","Set Combination":"パスコードを設定","Remove Combination":"パスコードを削除","Change Combination":"パスコードを変更","Turn Screen Lock On":"画面ロックをオン","Sleep Timer":"スリープタイマー",Minutes:"分","Stop and Save":"停止して保存","Retry Save":"保存を再試行","Saving…":"保存中…","Waiting for microphone…":"マイクを待機中…",Delete:"削除","On-The-Go":"On-The-Go","Save Playlist":"プレイリストを保存","Clear Playlist":"プレイリストを消去","First Last":"名 姓","Last, First":"姓, 名","12-hour":"12 時間表示","24-hour":"24 時間表示","Alarm on":"アラームオン",Acoustic:"アコースティック","Bass Booster":"低音ブースター","Bass Reducer":"低音を弱める",Classical:"クラシック",Dance:"ダンス",Deep:"ディープ",Electronic:"エレクトロニック",Flat:"フラット","Hip Hop":"ヒップホップ",Jazz:"ジャズ",Latin:"ラテン",Loudness:"ラウドネス",Lounge:"ラウンジ",Piano:"ピアノ",Pop:"ポップ","R&B":"R&B",Rock:"ロック","Small Speakers":"小型スピーカー","Spoken Word":"スポークンワード","Treble Booster":"高音ブースター","Treble Reducer":"高音を弱める","Vocal Booster":"ボーカルブースター",Widescreen:"ワイドスクリーン","Voice Memos":"ボイスメモ","Delete?":"削除しますか？","New Playlist":"新規プレイリスト",Africa:"アフリカ",Americas:"アメリカ",Asia:"アジア",Europe:"ヨーロッパ",Pacific:"太平洋",Chicago:"シカゴ","New York":"ニューヨーク",Toronto:"トロント","Hong Kong":"香港",Shanghai:"上海",Kolkata:"コルカタ",Berlin:"ベルリン",London:"ロンドン",Paris:"パリ",Auckland:"オークランド","2 Minutes":"2 分","5 Minutes":"5 分","10 Minutes":"10 分","15 Minutes":"15 分","20 Minutes":"20 分","30 Minutes":"30 分","45 Minutes":"45 分","60 Minutes":"60 分","90 Minutes":"90 分","120 Minutes":"120 分",Lock:"ロック","Incorrect combination":"パスコードが違います",Digit:"桁目","of 4":"/ 4","Enter New Code":"新しいパスコードを入力","Enter Old Code":"古いパスコードを入力","Enter Code":"パスコードを入力",Due:"期限",Completed:"完了",Sun:"日",Mon:"月",Tue:"火",Wed:"水",Thu:"木",Fri:"金",Sat:"土",Movies:"ムービー","Music Videos":"ミュージックビデオ","TV Shows":"テレビ番組","Video Podcasts":"ビデオポッドキャスト","Record Now":"録音を開始",Quality:"音質",High:"高音質",Low:"低音質",Mono:"モノラル",Stereo:"ステレオ",Play:"再生","Local storage unavailable":"ローカルストレージを利用できません","Could not delete. Retry?":"削除できませんでした。再試行しますか？","Unable to play video":"ビデオを再生できません","Unable to load video":"ビデオを読み込めません",Replay:"もう一度再生",Paused:"一時停止中",English:"英語",简体中文:"簡体字中国語",Japanese:"日本語",French:"フランス語",German:"ドイツ語",Spanish:"スペイン語","Traditional Chinese":"繁体字中国語",Korean:"韓国語"},_3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sydney",Tokyo:"Tokyo",Music:"Musique",Photos:"Photos",Videos:"Vidéos",Extras:"Extras",Settings:"Réglages","Shuffle Songs":"Morceaux aléatoires","Now Playing":"À l’écoute",About:"À propos","Main Menu":"Menu principal",Shuffle:"Aléatoire",Repeat:"Répéter","Volume Limit":"Limite du volume","Backlight Timer":"Rétroéclairage",Brightness:"Luminosité",Audiobooks:"Livres audio",EQ:"Égaliseur","Sound Check":"Vérification du son",Clicker:"Clic de la molette","Date & Time":"Date et heure",Contacts:"Contacts",Language:"Langue",Legal:"Mentions légales","Reset All Settings":"Réinitialiser les réglages",Off:"Désactivé",On:"Activé",Songs:"Morceaux",Albums:"Albums",One:"Un",All:"Tous","Always On":"Toujours activé",Slower:"Plus lent",Normal:"Normal",Faster:"Plus rapide",Cancel:"Annuler",Reset:"Réinitialiser","Reset Main Menu":"Réinitialiser le menu principal",Clock:"Horloge",Games:"Jeux",Calendar:"Calendrier",Calendars:"Calendriers",Notes:"Notes",Stopwatch:"Chronomètre","Screen Lock":"Verrouillage de l’écran",Artists:"Artistes",Playlists:"Listes de lecture",Genres:"Genres",Composers:"Compositeurs",Sort:"Trier",Display:"Affichage",Time:"Heure","Time in Title":"Heure dans le titre","Set Time Zone":"Fuseau horaire","Set Date & Time":"Régler la date et l’heure",Year:"Année",Month:"Mois",Day:"Jour",Hour:"Heure",Minute:"Minute",Compilations:"Compilations","Photo Library":"Photothèque","Slideshow Settings":"Réglages du diaporama","Time Per Slide":"Durée par diapositive","Shuffle Photos":"Photos aléatoires",Transitions:"Transitions",Manual:"Manuel","2 Seconds":"2 secondes","3 Seconds":"3 secondes","5 Seconds":"5 secondes","10 Seconds":"10 secondes","15 Seconds":"15 secondes","20 Seconds":"20 secondes","Push Across":"Glissement horizontal","Push Down":"Glissement vertical",Dissolve:"Fondu enchaîné",Fade:"Fondu",Wipe:"Balayage","Wipe Across":"Balayage horizontal","Wipe Down":"Balayage vertical","Wipe From Center":"Balayage depuis le centre","Cube Across":"Cube horizontal","Cube Down":"Cube vertical","Page Flip":"Page tournée",Radial:"Radial",Swirl:"Tourbillon","To Do":"À faire",Alarms:"Alarmes",Region:"Région",City:"Ville","Alarm Clock":"Réveil",Alarm:"Alarme",Sound:"Son","Change City":"Changer de ville","Delete This Clock":"Supprimer cette horloge","New Clock":"Nouvelle horloge","Calendar unavailable":"Calendrier indisponible","No events":"Aucun événement","No tasks":"Aucune tâche","No due date":"Aucune échéance","Loading events…":"Chargement des événements…",Done:"Terminé",Timer:"Minuteur",Start:"Démarrer",Pause:"Pause",Resume:"Reprendre",Lap:"Tour",Clear:"Effacer","Delete Session":"Supprimer la session",Total:"Total",Shortest:"Plus court",Longest:"Plus long",Average:"Moyenne","English Songs":"Morceaux anglais","Chinese Songs":"Morceaux chinois","Top Rated":"Mieux notés","Recently Played":"Récemment écoutés","Top 25 Most Played":"25 plus écoutés",Search:"Rechercher","No results":"Aucun résultat",Backspace:"Retour arrière","Video Settings":"Réglages vidéo","Music Quiz":"Quiz musical",Solitaire:"Solitaire",Parachute:"Parachute",Brick:"Briques",Slideshow:"Diaporama","Set Combination":"Définir le code","Remove Combination":"Supprimer le code","Change Combination":"Modifier le code","Turn Screen Lock On":"Activer le verrouillage","Sleep Timer":"Minuteur de veille",Minutes:"minutes","Stop and Save":"Arrêter et enregistrer","Retry Save":"Réessayer","Saving…":"Enregistrement…","Waiting for microphone…":"En attente du microphone…",Delete:"Supprimer","On-The-Go":"À la volée","Save Playlist":"Enregistrer la liste","Clear Playlist":"Effacer la liste","First Last":"Prénom Nom","Last, First":"Nom, Prénom","12-hour":"12 heures","24-hour":"24 heures","Alarm on":"Alarme activée",Acoustic:"Acoustique","Bass Booster":"Amplification des basses","Bass Reducer":"Réduction des basses",Classical:"Classique",Dance:"Dance",Deep:"Graves",Electronic:"Électronique",Flat:"Plat","Hip Hop":"Hip-hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Contour",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Petits haut-parleurs","Spoken Word":"Parole","Treble Booster":"Amplification des aigus","Treble Reducer":"Réduction des aigus","Vocal Booster":"Amplification des voix",Widescreen:"Écran large","Voice Memos":"Mémos vocaux","Delete?":"Supprimer ?","New Playlist":"Nouvelle liste",Africa:"Afrique",Americas:"Amériques",Asia:"Asie",Europe:"Europe",Pacific:"Pacifique",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghai",Kolkata:"Calcutta",Berlin:"Berlin",London:"Londres",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 minutes","5 Minutes":"5 minutes","10 Minutes":"10 minutes","15 Minutes":"15 minutes","20 Minutes":"20 minutes","30 Minutes":"30 minutes","45 Minutes":"45 minutes","60 Minutes":"60 minutes","90 Minutes":"90 minutes","120 Minutes":"120 minutes",Lock:"Verrouiller","Incorrect combination":"Code incorrect",Digit:"chiffre","of 4":"sur 4","Enter New Code":"Saisir le nouveau code","Enter Old Code":"Saisir l’ancien code","Enter Code":"Saisir le code",Due:"Échéance",Completed:"Terminé",Sun:"Dim",Mon:"Lun",Tue:"Mar",Wed:"Mer",Thu:"Jeu",Fri:"Ven",Sat:"Sam",Movies:"Films","Music Videos":"Clips musicaux","TV Shows":"Séries TV","Video Podcasts":"Podcasts vidéo","Record Now":"Enregistrer",Quality:"Qualité",High:"Haute",Low:"Basse",Mono:"Mono",Stereo:"Stéréo",Play:"Lire","Local storage unavailable":"Stockage local indisponible","Could not delete. Retry?":"Suppression impossible. Réessayer ?","Unable to play video":"Lecture vidéo impossible","Unable to load video":"Chargement vidéo impossible",Replay:"Relire",Paused:"En pause",English:"Anglais",简体中文:"Chinois simplifié",Japanese:"Japonais",French:"Français",German:"Allemand",Spanish:"Espagnol","Traditional Chinese":"Chinois traditionnel",Korean:"Coréen"},v3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sydney",Tokyo:"Tokio",Music:"Musik",Photos:"Fotos",Videos:"Videos",Extras:"Extras",Settings:"Einstellungen","Shuffle Songs":"Zufällige Wiedergabe","Now Playing":"Aktueller Titel",About:"Info","Main Menu":"Hauptmenü",Shuffle:"Zufall",Repeat:"Wiederholen","Volume Limit":"Lautstärkebegrenzung","Backlight Timer":"Beleuchtung",Brightness:"Helligkeit",Audiobooks:"Hörbücher",EQ:"Equalizer","Sound Check":"Lautstärke anpassen",Clicker:"Klickton","Date & Time":"Datum & Uhrzeit",Contacts:"Kontakte",Language:"Sprache",Legal:"Rechtliches","Reset All Settings":"Alle Einstellungen zurücksetzen",Off:"Aus",On:"Ein",Songs:"Titel",Albums:"Alben",One:"Einzeln",All:"Alle","Always On":"Immer ein",Slower:"Langsamer",Normal:"Normal",Faster:"Schneller",Cancel:"Abbrechen",Reset:"Zurücksetzen","Reset Main Menu":"Hauptmenü zurücksetzen",Clock:"Uhr",Games:"Spiele",Calendar:"Kalender",Calendars:"Kalender",Notes:"Notizen",Stopwatch:"Stoppuhr","Screen Lock":"Bildschirmsperre",Artists:"Interpreten",Playlists:"Wiedergabelisten",Genres:"Genres",Composers:"Komponisten",Sort:"Sortieren",Display:"Anzeige",Time:"Uhrzeit","Time in Title":"Uhrzeit im Titel","Set Time Zone":"Zeitzone einstellen","Set Date & Time":"Datum & Uhrzeit einstellen",Year:"Jahr",Month:"Monat",Day:"Tag",Hour:"Stunde",Minute:"Minute",Compilations:"Zusammenstellungen","Photo Library":"Fotomediathek","Slideshow Settings":"Diaschau-Einstellungen","Time Per Slide":"Anzeigedauer","Shuffle Photos":"Fotos zufällig",Transitions:"Übergänge",Manual:"Manuell","2 Seconds":"2 Sekunden","3 Seconds":"3 Sekunden","5 Seconds":"5 Sekunden","10 Seconds":"10 Sekunden","15 Seconds":"15 Sekunden","20 Seconds":"20 Sekunden","Push Across":"Seitlich schieben","Push Down":"Nach unten schieben",Dissolve:"Überblenden",Fade:"Ausblenden",Wipe:"Wischen","Wipe Across":"Seitlich wischen","Wipe Down":"Nach unten wischen","Wipe From Center":"Von der Mitte wischen","Cube Across":"Würfel seitlich","Cube Down":"Würfel nach unten","Page Flip":"Seitenwechsel",Radial:"Radial",Swirl:"Wirbel","To Do":"Aufgaben",Alarms:"Wecker",Region:"Region",City:"Stadt","Alarm Clock":"Wecker",Alarm:"Alarm",Sound:"Ton","Change City":"Stadt ändern","Delete This Clock":"Diese Uhr löschen","New Clock":"Neue Uhr","Calendar unavailable":"Kalender nicht verfügbar","No events":"Keine Termine","No tasks":"Keine Aufgaben","No due date":"Kein Fälligkeitsdatum","Loading events…":"Termine werden geladen…",Done:"Fertig",Timer:"Timer",Start:"Start",Pause:"Pause",Resume:"Fortsetzen",Lap:"Runde",Clear:"Löschen","Delete Session":"Sitzung löschen",Total:"Gesamt",Shortest:"Kürzeste",Longest:"Längste",Average:"Durchschnitt","English Songs":"Englische Titel","Chinese Songs":"Chinesische Titel","Top Rated":"Bestbewertet","Recently Played":"Zuletzt gespielt","Top 25 Most Played":"25 meistgespielte Titel",Search:"Suchen","No results":"Keine Ergebnisse",Backspace:"Löschen","Video Settings":"Videoeinstellungen","Music Quiz":"Musikquiz",Solitaire:"Solitär",Parachute:"Fallschirm",Brick:"Steine",Slideshow:"Diaschau","Set Combination":"Code festlegen","Remove Combination":"Code entfernen","Change Combination":"Code ändern","Turn Screen Lock On":"Bildschirmsperre aktivieren","Sleep Timer":"Timer",Minutes:"Minuten","Stop and Save":"Stoppen und sichern","Retry Save":"Erneut speichern","Saving…":"Wird gespeichert…","Waiting for microphone…":"Warte auf Mikrofon…",Delete:"Löschen","On-The-Go":"On-The-Go","Save Playlist":"Wiedergabeliste sichern","Clear Playlist":"Wiedergabeliste leeren","First Last":"Vorname Nachname","Last, First":"Nachname, Vorname","12-hour":"12-Stunden-Format","24-hour":"24-Stunden-Format","Alarm on":"Alarm aktiv",Acoustic:"Akustik","Bass Booster":"Bassverstärkung","Bass Reducer":"Bassreduzierung",Classical:"Klassik",Dance:"Dance",Deep:"Tief",Electronic:"Elektronik",Flat:"Linear","Hip Hop":"Hip-Hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Loudness",Lounge:"Lounge",Piano:"Klavier",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Kleine Lautsprecher","Spoken Word":"Sprache","Treble Booster":"Höhenverstärkung","Treble Reducer":"Höhenreduzierung","Vocal Booster":"Stimmenverstärkung",Widescreen:"Breitbild","Voice Memos":"Sprachmemos","Delete?":"Löschen?","New Playlist":"Neue Wiedergabeliste",Africa:"Afrika",Americas:"Amerika",Asia:"Asien",Europe:"Europa",Pacific:"Pazifik",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hongkong",Shanghai:"Shanghai",Kolkata:"Kalkutta",Berlin:"Berlin",London:"London",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 Minuten","5 Minutes":"5 Minuten","10 Minutes":"10 Minuten","15 Minutes":"15 Minuten","20 Minutes":"20 Minuten","30 Minutes":"30 Minuten","45 Minutes":"45 Minuten","60 Minutes":"60 Minuten","90 Minutes":"90 Minuten","120 Minutes":"120 Minuten",Lock:"Sperren","Incorrect combination":"Falscher Code",Digit:"Ziffer","of 4":"von 4","Enter New Code":"Neuen Code eingeben","Enter Old Code":"Alten Code eingeben","Enter Code":"Code eingeben",Due:"Fällig",Completed:"Erledigt",Sun:"So",Mon:"Mo",Tue:"Di",Wed:"Mi",Thu:"Do",Fri:"Fr",Sat:"Sa",Movies:"Filme","Music Videos":"Musikvideos","TV Shows":"Fernsehsendungen","Video Podcasts":"Video-Podcasts","Record Now":"Jetzt aufnehmen",Quality:"Qualität",High:"Hoch",Low:"Niedrig",Mono:"Mono",Stereo:"Stereo",Play:"Wiedergabe","Local storage unavailable":"Lokaler Speicher nicht verfügbar","Could not delete. Retry?":"Löschen fehlgeschlagen. Erneut versuchen?","Unable to play video":"Video kann nicht wiedergegeben werden","Unable to load video":"Video kann nicht geladen werden",Replay:"Erneut abspielen",Paused:"Angehalten",English:"Englisch",简体中文:"Vereinfachtes Chinesisch",Japanese:"Japanisch",French:"Französisch",German:"Deutsch",Spanish:"Spanisch","Traditional Chinese":"Traditionelles Chinesisch",Korean:"Koreanisch"},x3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sídney",Tokyo:"Tokio",Music:"Música",Photos:"Fotos",Videos:"Vídeos",Extras:"Extras",Settings:"Ajustes","Shuffle Songs":"Canciones aleatorias","Now Playing":"Reproduciendo",About:"Acerca de","Main Menu":"Menú principal",Shuffle:"Aleatorio",Repeat:"Repetir","Volume Limit":"Límite de volumen","Backlight Timer":"Temporizador de retroiluminación",Brightness:"Brillo",Audiobooks:"Audiolibros",EQ:"Ecualizador","Sound Check":"Ajuste de volumen",Clicker:"Clic de la rueda","Date & Time":"Fecha y hora",Contacts:"Contactos",Language:"Idioma",Legal:"Aviso legal","Reset All Settings":"Restablecer ajustes",Off:"Desactivado",On:"Activado",Songs:"Canciones",Albums:"Álbumes",One:"Una",All:"Todas","Always On":"Siempre activado",Slower:"Más lento",Normal:"Normal",Faster:"Más rápido",Cancel:"Cancelar",Reset:"Restablecer","Reset Main Menu":"Restablecer menú principal",Clock:"Reloj",Games:"Juegos",Calendar:"Calendario",Calendars:"Calendarios",Notes:"Notas",Stopwatch:"Cronómetro","Screen Lock":"Bloqueo de pantalla",Artists:"Artistas",Playlists:"Listas de reproducción",Genres:"Géneros",Composers:"Compositores",Sort:"Ordenar",Display:"Mostrar",Time:"Hora","Time in Title":"Hora en el título","Set Time Zone":"Zona horaria","Set Date & Time":"Ajustar fecha y hora",Year:"Año",Month:"Mes",Day:"Día",Hour:"Hora",Minute:"Minuto",Compilations:"Recopilaciones","Photo Library":"Fototeca","Slideshow Settings":"Ajustes de diapositivas","Time Per Slide":"Duración por diapositiva","Shuffle Photos":"Fotos aleatorias",Transitions:"Transiciones",Manual:"Manual","2 Seconds":"2 segundos","3 Seconds":"3 segundos","5 Seconds":"5 segundos","10 Seconds":"10 segundos","15 Seconds":"15 segundos","20 Seconds":"20 segundos","Push Across":"Desplazar lateralmente","Push Down":"Desplazar hacia abajo",Dissolve:"Disolver",Fade:"Fundido",Wipe:"Barrido","Wipe Across":"Barrido horizontal","Wipe Down":"Barrido vertical","Wipe From Center":"Barrido desde el centro","Cube Across":"Cubo horizontal","Cube Down":"Cubo vertical","Page Flip":"Pasar página",Radial:"Radial",Swirl:"Espiral","To Do":"Tareas",Alarms:"Alarmas",Region:"Región",City:"Ciudad","Alarm Clock":"Despertador",Alarm:"Alarma",Sound:"Sonido","Change City":"Cambiar ciudad","Delete This Clock":"Eliminar este reloj","New Clock":"Nuevo reloj","Calendar unavailable":"Calendario no disponible","No events":"No hay eventos","No tasks":"No hay tareas","No due date":"Sin fecha límite","Loading events…":"Cargando eventos…",Done:"Hecho",Timer:"Temporizador",Start:"Iniciar",Pause:"Pausa",Resume:"Reanudar",Lap:"Vuelta",Clear:"Borrar","Delete Session":"Eliminar sesión",Total:"Total",Shortest:"Más corto",Longest:"Más largo",Average:"Promedio","English Songs":"Canciones en inglés","Chinese Songs":"Canciones en chino","Top Rated":"Mejor valoradas","Recently Played":"Reproducidas recientemente","Top 25 Most Played":"25 más reproducidas",Search:"Buscar","No results":"Sin resultados",Backspace:"Borrar","Video Settings":"Ajustes de vídeo","Music Quiz":"Concurso musical",Solitaire:"Solitario",Parachute:"Paracaídas",Brick:"Ladrillos",Slideshow:"Diapositivas","Set Combination":"Definir código","Remove Combination":"Eliminar código","Change Combination":"Cambiar código","Turn Screen Lock On":"Activar bloqueo de pantalla","Sleep Timer":"Temporizador de reposo",Minutes:"minutos","Stop and Save":"Detener y guardar","Retry Save":"Reintentar guardado","Saving…":"Guardando…","Waiting for microphone…":"Esperando al micrófono…",Delete:"Eliminar","On-The-Go":"Sobre la marcha","Save Playlist":"Guardar lista","Clear Playlist":"Vaciar lista","First Last":"Nombre Apellido","Last, First":"Apellido, Nombre","12-hour":"12 horas","24-hour":"24 horas","Alarm on":"Alarma activada",Acoustic:"Acústica","Bass Booster":"Realce de graves","Bass Reducer":"Reducción de graves",Classical:"Clásica",Dance:"Dance",Deep:"Profundo",Electronic:"Electrónica",Flat:"Plano","Hip Hop":"Hip-hop",Jazz:"Jazz",Latin:"Latina",Loudness:"Sonoridad",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Altavoces pequeños","Spoken Word":"Voz hablada","Treble Booster":"Realce de agudos","Treble Reducer":"Reducción de agudos","Vocal Booster":"Realce vocal",Widescreen:"Pantalla panorámica","Voice Memos":"Notas de voz","Delete?":"¿Eliminar?","New Playlist":"Nueva lista",Africa:"África",Americas:"América",Asia:"Asia",Europe:"Europa",Pacific:"Pacífico",Chicago:"Chicago","New York":"Nueva York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghái",Kolkata:"Calcuta",Berlin:"Berlín",London:"Londres",Paris:"París",Auckland:"Auckland","2 Minutes":"2 minutos","5 Minutes":"5 minutos","10 Minutes":"10 minutos","15 Minutes":"15 minutos","20 Minutes":"20 minutos","30 Minutes":"30 minutos","45 Minutes":"45 minutos","60 Minutes":"60 minutos","90 Minutes":"90 minutos","120 Minutes":"120 minutos",Lock:"Bloquear","Incorrect combination":"Código incorrecto",Digit:"dígito","of 4":"de 4","Enter New Code":"Introduce el código nuevo","Enter Old Code":"Introduce el código anterior","Enter Code":"Introduce el código",Due:"Vence",Completed:"Completado",Sun:"Dom",Mon:"Lun",Tue:"Mar",Wed:"Mié",Thu:"Jue",Fri:"Vie",Sat:"Sáb",Movies:"Películas","Music Videos":"Vídeos musicales","TV Shows":"Programas de TV","Video Podcasts":"Videopodcasts","Record Now":"Grabar ahora",Quality:"Calidad",High:"Alta",Low:"Baja",Mono:"Mono",Stereo:"Estéreo",Play:"Reproducir","Local storage unavailable":"Almacenamiento local no disponible","Could not delete. Retry?":"No se pudo eliminar. ¿Reintentar?","Unable to play video":"No se puede reproducir el vídeo","Unable to load video":"No se puede cargar el vídeo",Replay:"Repetir",Paused:"En pausa",English:"Inglés",简体中文:"Chino simplificado",Japanese:"Japonés",French:"Francés",German:"Alemán",Spanish:"Español","Traditional Chinese":"Chino tradicional",Korean:"Coreano"},S3={简:"簡",体:"體",关:"關",设:"設",时:"時",间:"間",钟:"鐘",随:"隨",机:"機",声:"聲",点:"點",击:"擊",复:"複",选:"選",项:"項",单:"單",乐:"樂",艺:"藝",书:"書",页:"頁",转:"轉",换:"換",层:"層",动:"動",静:"靜",竖:"豎",场:"場",无:"無",为:"為",来:"來",连:"連",应:"應",后:"後",发:"發",录:"錄",线:"線",统:"統",组:"組",级:"級",头:"頭",条:"條",画:"畫",还:"還",原:"原",这:"這",个:"個",们:"們",里:"裡",与:"與",话:"話",语:"語",读:"讀",写:"寫",盘:"盤",视:"視",频:"頻",闭:"閉",开:"開",远:"遠",数:"數",据:"據",过:"過",滤:"濾",删:"刪",除:"除",确:"確",认:"認",误:"誤",终:"終",结:"結",续:"續",继:"繼",进:"進",习:"習",题:"題",现:"現",览:"覽",馆:"館",让:"讓",界:"界",变:"變",齐:"齊",国:"國",区:"區",东:"東",亚:"亞",洲:"洲",纽:"紐",约:"約",伦:"倫",敦:"敦",略:"略",化:"化",释:"釋",键:"鍵"},M3={Videos:"影片",Extras:"其他",Settings:"設定","Now Playing":"正在播放",About:"關於","Main Menu":"主選單",Shuffle:"隨機播放",Repeat:"重複播放","Volume Limit":"音量限制","Backlight Timer":"背光計時器",Audiobooks:"有聲書","Sound Check":"音量平衡",Clicker:"點按音","Date & Time":"日期與時間",Contacts:"通訊錄",Legal:"法律資訊","Reset All Settings":"重置所有設定",Off:"關",On:"開",One:"單曲","Always On":"永遠開啟",Slower:"較慢",Faster:"較快","Reset Main Menu":"重置主選單",Calendar:"行事曆",Calendars:"行事曆",Notes:"備忘錄",Stopwatch:"秒錶","Screen Lock":"螢幕鎖定",Artists:"演出者",Playlists:"播放清單",Genres:"類型",Composers:"作曲者","Time in Title":"標題顯示時間","Set Time Zone":"設定時區","Set Date & Time":"設定日期與時間",Compilations:"合輯","Photo Library":"照片資料庫","Slideshow Settings":"幻燈片設定","Time Per Slide":"每張幻燈片時間","Shuffle Photos":"隨機播放照片",Transitions:"轉場效果","Push Across":"向左推入","Push Down":"向下推入",Dissolve:"溶解",Fade:"淡化","Wipe Across":"橫向擦除","Wipe Down":"縱向擦除","Wipe From Center":"由中心擦除","Cube Across":"橫向立方體","Cube Down":"縱向立方體","Page Flip":"翻頁","To Do":"待辦事項",Alarms:"鬧鐘",Region:"區域",City:"城市","Alarm Clock":"鬧鐘",Alarm:"鬧鐘",Sound:"聲音","Change City":"更改城市","Delete This Clock":"刪除此時鐘","New Clock":"新增時鐘","Calendar unavailable":"無法使用行事曆","No events":"沒有行程","No tasks":"沒有待辦事項","No due date":"沒有截止日期","Loading events…":"正在載入行程…",Done:"完成",Timer:"計時器",Pause:"暫停",Resume:"繼續",Lap:"計圈",Clear:"清除","Delete Session":"刪除紀錄","English Songs":"英文歌曲","Chinese Songs":"中文歌曲","Top Rated":"最高評分","Recently Played":"最近播放",Search:"搜尋","No results":"沒有結果","Video Settings":"影片設定","Music Quiz":"音樂問答",Solitaire:"接龍",Parachute:"降落傘",Slideshow:"幻燈片","Set Combination":"設定密碼","Remove Combination":"移除密碼","Change Combination":"更改密碼","Turn Screen Lock On":"啟用螢幕鎖定","Sleep Timer":"睡眠計時器",Minutes:"分鐘","Stop and Save":"停止並儲存","Retry Save":"重試儲存","Saving…":"正在儲存…","Waiting for microphone…":"正在等待麥克風…",Delete:"刪除","Save Playlist":"儲存播放清單","Clear Playlist":"清除播放清單","Alarm on":"鬧鐘已開啟",Widescreen:"寬螢幕","Voice Memos":"語音備忘錄","New Playlist":"新增播放清單",Americas:"美洲",Asia:"亞洲",Europe:"歐洲",Pacific:"太平洋地區","New York":"紐約","Hong Kong":"香港",Shanghai:"上海",Kolkata:"加爾各答",London:"倫敦",Paris:"巴黎",Lock:"鎖定","Incorrect combination":"密碼錯誤","Enter New Code":"輸入新密碼","Enter Old Code":"輸入舊密碼","Enter Code":"輸入密碼",Due:"截止",Completed:"已完成",Movies:"電影","Music Videos":"音樂影片","TV Shows":"電視節目","Video Podcasts":"影片 Podcast","Record Now":"開始錄音",Quality:"音質","Local storage unavailable":"無法使用本機儲存空間","Could not delete. Retry?":"無法刪除。要重試嗎？","Unable to play video":"無法播放影片","Unable to load video":"無法載入影片",Replay:"重新播放",Paused:"已暫停",English:"英文",简体中文:"簡體中文",Japanese:"日文",French:"法文",German:"德文",Spanish:"西班牙文","Traditional Chinese":"繁體中文",Korean:"韓文"},y3=Object.fromEntries(Object.entries(sh).map(([i,e])=>[i,M3[i]??[...e].map(t=>S3[t]??t).join("")])),A3={iPod:"iPod","1A2B":"1A2B","San Jose":"산호세",Sydney:"시드니",Tokyo:"도쿄",Music:"음악",Photos:"사진",Videos:"비디오",Extras:"기타",Settings:"설정","Shuffle Songs":"곡 셔플","Now Playing":"재생 중",About:"정보","Main Menu":"메인 메뉴",Shuffle:"셔플",Repeat:"반복","Volume Limit":"음량 제한","Backlight Timer":"백라이트 타이머",Brightness:"밝기",Audiobooks:"오디오북",EQ:"이퀄라이저","Sound Check":"사운드 확인",Clicker:"클릭음","Date & Time":"날짜 및 시간",Contacts:"연락처",Language:"언어",Legal:"법률 정보","Reset All Settings":"모든 설정 재설정",Off:"끔",On:"켬",Songs:"곡",Albums:"앨범",One:"한 곡",All:"전체","Always On":"항상 켬",Slower:"느리게",Normal:"보통",Faster:"빠르게",Cancel:"취소",Reset:"재설정","Reset Main Menu":"메인 메뉴 재설정",Clock:"시계",Games:"게임",Calendar:"캘린더",Calendars:"캘린더",Notes:"메모",Stopwatch:"스톱워치","Screen Lock":"화면 잠금",Artists:"아티스트",Playlists:"플레이리스트",Genres:"장르",Composers:"작곡가",Sort:"정렬",Display:"표시",Time:"시간","Time in Title":"제목에 시간 표시","Set Time Zone":"시간대 설정","Set Date & Time":"날짜 및 시간 설정",Year:"년",Month:"월",Day:"일",Hour:"시",Minute:"분",Compilations:"컴필레이션","Photo Library":"사진 보관함","Slideshow Settings":"슬라이드쇼 설정","Time Per Slide":"슬라이드 시간","Shuffle Photos":"사진 셔플",Transitions:"전환 효과",Manual:"수동","2 Seconds":"2초","3 Seconds":"3초","5 Seconds":"5초","10 Seconds":"10초","15 Seconds":"15초","20 Seconds":"20초","Push Across":"가로 밀기","Push Down":"아래로 밀기",Dissolve:"디졸브",Fade:"페이드",Wipe:"와이프","Wipe Across":"가로 와이프","Wipe Down":"세로 와이프","Wipe From Center":"중앙에서 와이프","Cube Across":"가로 큐브","Cube Down":"세로 큐브","Page Flip":"페이지 넘기기",Radial:"방사형",Swirl:"소용돌이","To Do":"할 일",Alarms:"알람",Region:"지역",City:"도시","Alarm Clock":"알람 시계",Alarm:"알람",Sound:"소리","Change City":"도시 변경","Delete This Clock":"이 시계 삭제","New Clock":"새 시계","Calendar unavailable":"캘린더를 사용할 수 없음","No events":"일정 없음","No tasks":"할 일 없음","No due date":"기한 없음","Loading events…":"일정을 불러오는 중…",Done:"완료",Timer:"타이머",Start:"시작",Pause:"일시 정지",Resume:"계속",Lap:"랩",Clear:"지우기","Delete Session":"세션 삭제",Total:"합계",Shortest:"최단",Longest:"최장",Average:"평균","English Songs":"영어 노래","Chinese Songs":"중국어 노래","Top Rated":"최고 평점","Recently Played":"최근 재생","Top 25 Most Played":"많이 재생한 곡 25개",Search:"검색","No results":"결과 없음",Backspace:"지우기","Video Settings":"비디오 설정","Music Quiz":"뮤직 퀴즈",Solitaire:"솔리테어",Parachute:"낙하산",Brick:"벽돌깨기",Slideshow:"슬라이드쇼","Set Combination":"암호 설정","Remove Combination":"암호 제거","Change Combination":"암호 변경","Turn Screen Lock On":"화면 잠금 켜기","Sleep Timer":"취침 타이머",Minutes:"분","Stop and Save":"중지 및 저장","Retry Save":"저장 다시 시도","Saving…":"저장 중…","Waiting for microphone…":"마이크 대기 중…",Delete:"삭제","On-The-Go":"즉석 재생목록","Save Playlist":"플레이리스트 저장","Clear Playlist":"플레이리스트 비우기","First Last":"이름 성","Last, First":"성, 이름","12-hour":"12시간제","24-hour":"24시간제","Alarm on":"알람 켜짐",Acoustic:"어쿠스틱","Bass Booster":"저음 강화","Bass Reducer":"저음 감소",Classical:"클래식",Dance:"댄스",Deep:"딥",Electronic:"전자음악",Flat:"플랫","Hip Hop":"힙합",Jazz:"재즈",Latin:"라틴",Loudness:"라우드니스",Lounge:"라운지",Piano:"피아노",Pop:"팝","R&B":"R&B",Rock:"록","Small Speakers":"소형 스피커","Spoken Word":"음성","Treble Booster":"고음 강화","Treble Reducer":"고음 감소","Vocal Booster":"보컬 강화",Widescreen:"와이드스크린","Voice Memos":"음성 메모","Delete?":"삭제할까요?","New Playlist":"새 플레이리스트",Africa:"아프리카",Americas:"아메리카",Asia:"아시아",Europe:"유럽",Pacific:"태평양",Chicago:"시카고","New York":"뉴욕",Toronto:"토론토","Hong Kong":"홍콩",Shanghai:"상하이",Kolkata:"콜카타",Berlin:"베를린",London:"런던",Paris:"파리",Auckland:"오클랜드","2 Minutes":"2분","5 Minutes":"5분","10 Minutes":"10분","15 Minutes":"15분","20 Minutes":"20분","30 Minutes":"30분","45 Minutes":"45분","60 Minutes":"60분","90 Minutes":"90분","120 Minutes":"120분",Lock:"잠금","Incorrect combination":"암호가 올바르지 않음",Digit:"번째 숫자","of 4":"/ 4","Enter New Code":"새 암호 입력","Enter Old Code":"기존 암호 입력","Enter Code":"암호 입력",Due:"기한",Completed:"완료",Sun:"일",Mon:"월",Tue:"화",Wed:"수",Thu:"목",Fri:"금",Sat:"토",Movies:"영화","Music Videos":"뮤직 비디오","TV Shows":"TV 프로그램","Video Podcasts":"비디오 팟캐스트","Record Now":"지금 녹음",Quality:"품질",High:"높음",Low:"낮음",Mono:"모노",Stereo:"스테레오",Play:"재생","Local storage unavailable":"로컬 저장소를 사용할 수 없음","Could not delete. Retry?":"삭제할 수 없습니다. 다시 시도할까요?","Unable to play video":"비디오를 재생할 수 없음","Unable to load video":"비디오를 불러올 수 없음",Replay:"다시 재생",Paused:"일시 정지됨",English:"영어",简体中文:"중국어(간체)",Japanese:"일본어",French:"프랑스어",German:"독일어",Spanish:"스페인어","Traditional Chinese":"중국어(번체)",Korean:"한국어"},eu={en:xi,"zh-CN":sh,ja:{...xi,...g3},fr:{...xi,..._3},de:{...xi,...v3},es:{...xi,...x3},"zh-TW":{...xi,...y3},ko:{...xi,...A3}};function b3(i,e){const t=e.match(/^New Playlist (\d+)$/);return t?`${eu[i]["New Playlist"]} ${t[1]}`:eu[i][e]??e}const zo={English:"en",简体中文:"zh-CN",Japanese:"ja",French:"fr",German:"de",Spanish:"es","Traditional Chinese":"zh-TW",Korean:"ko"},Ho={Off:[0,0,0],Acoustic:[3,1,2],"Bass Booster":[5,0,0],"Bass Reducer":[-5,0,0],Classical:[2,-1,2],Dance:[4,1,3],Deep:[4,-1,-2],Electronic:[3,-2,3],Flat:[0,0,0],"Hip Hop":[4,0,1],Jazz:[2,1,2],Latin:[2,0,3],Loudness:[4,0,4],Lounge:[1,2,0],Piano:[0,2,2],Pop:[-1,3,1],"R&B":[3,2,0],Rock:[3,-1,3],"Small Speakers":[2,2,-1],"Spoken Word":[-3,4,-2],"Treble Booster":[0,0,5],"Treble Reducer":[0,0,-5],"Vocal Booster":[-1,4,1]};function w3(i,e,t){const n="settings.v1";let s={};try{const S=JSON.parse(Qt(n)??"{}");S&&typeof S=="object"&&!Array.isArray(S)&&(s=S)}catch{}function r(){Ht(n,JSON.stringify(s))}function o(S,R,I=R[0]){const F=()=>R.includes(s[S])?s[S]:I,L=D=>{s[S]=D,r()};return{get:F,set:L,cycle:()=>L(R[(R.indexOf(F())+1)%R.length])}}function a(S,R=["Off","On"],I=R[0],F=S){const L=o(F,R,I);return{name:S,value:L.get,action(){return L.cycle(),"stay"}}}function c(S,R,I=R[0],F="back"){const L=o(S,R,I);return{name:S,initialIndex:()=>R.indexOf(L.get()),children:R.map(D=>({name:D,value:()=>L.get()===D?"✓":"",action(){return L.set(D),F}}))}}const l=i.children.slice(),u=[...l,...l.filter(S=>["Music","Extras"].includes(S.name)).flatMap(S=>S.children??[])],h=u.filter(S=>S!==e).map(S=>a(S.name,["Off","On"],l.includes(S)?"On":"Off","menu."+S.name));function d(){i.children=u.filter(S=>S===e||(s["menu."+S.name]??(l.includes(S)?"On":"Off"))==="On")}for(const S of h){const R=S.action;S.action=()=>(R(),d(),"stay")}const f={name:"Main Menu",children:[...h,{name:"Reset Main Menu",action(){for(const S of Object.keys(s))S.startsWith("menu.")&&delete s[S];return d(),r(),"back"}}]};function g(S,R){return{name:S,children:[],level:()=>Math.max(0,Math.min(100,Number(s[S]??R)||0)),adjust(I){s[S]=String(Math.max(0,Math.min(100,this.level()+I*5))),r()}}}const _=g("Brightness",75),p=g("Volume Limit",100),m={name:"Set Combination",children:[]},M={name:"Volume Limit",children:[m,{name:"Done",action:()=>"back"}],prepare(){const S=[m];s.volumeCode&&S.push({name:"Remove Combination",action(){return delete s.volumeCode,r(),"back"}}),this.children=[...S,{name:"Done",action:()=>"back"}]}},v=Intl.DateTimeFormat().resolvedOptions().timeZone,x=[...new Set([v,"UTC","America/Los_Angeles","America/Chicago","America/New_York","Europe/London","Europe/Paris","Asia/Shanghai","Asia/Tokyo","Australia/Sydney"])],A=()=>x.includes(s["Set Time Zone"])?s["Set Time Zone"]:v,b=()=>Number(s.clockOffset)||0,E=()=>new Date(Date.now()+b()),T=m3(E,A,S=>{s.clockOffset=String(b()+S),r()}),y={name:"Reset All Settings",initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:"Reset",action(){return s=s.volumeCode?{volumeCode:s.volumeCode,"Volume Limit":String(p.level())}:{},d(),r(),"back"}}]};return e.children=[t,f,a("Shuffle",["Off","Songs","Albums"]),a("Repeat",["Off","One","All"]),p,c("Backlight Timer",["Off","2 Seconds","5 Seconds","10 Seconds","15 Seconds","20 Seconds","Always On"],"Always On"),_,c("Audiobooks",["Slower","Normal","Faster"],"Normal"),c("EQ",Object.keys(Ho),"Off","stay"),a("Compilations"),a("Sound Check"),a("Clicker",["Off","On"],"On"),{name:"Date & Time",children:[c("Set Time Zone",x,v),T,a("Time",["12-hour","24-hour"]),a("Time in Title")]},{name:"Contacts",children:[a("Sort",["First Last","Last, First"]),a("Display",["First Last","Last, First"])]},c("Language",Object.keys(zo)),{name:"Legal",notice:"iPod is a trademark of Apple Inc. This independent recreation is built with Three.js, licensed under the MIT License."},y],d(),{volume:p,calendarAlarm:a("Alarms",["Beep","Silent","Off"],"Beep","calendarAlarm"),widescreen:a("Widescreen",["Off","On"],"On"),get playbackVolume(){const S=Number(s.playbackVolume??.5);return Math.min(p.level()/100,Math.max(0,Number.isFinite(S)?S:.5))},adjustPlaybackVolume(S){const R=Math.max(0,Math.min(p.level()/100,this.playbackVolume+S/20));return s.playbackVolume=String(R),r(),R},volumeOptions:M,setVolumeCode:m,get volumeCode(){return s.volumeCode??""},saveVolumeCode(S){s.volumeCode=S,r()},get contactsSortLastFirst(){return s.Sort==="Last, First"},get contactsDisplayLastFirst(){return s.Display==="Last, First"},get compilations(){return s.Compilations==="On"},get shuffle(){return s.Shuffle??"Off"},get repeat(){return s.Repeat??"Off"},get volumeLimit(){return p.level()/100},get brightness(){return _.level()/100},get light(){return s["Backlight Timer"]??"Always On"},get clicker(){return s.Clicker!=="Off"},get eq(){return Ho[s.EQ]??Ho.Off},get soundCheck(){return s["Sound Check"]==="On"},get audiobookRate(){return s.Audiobooks==="Faster"?1.25:s.Audiobooks==="Slower"?.75:1},get titleClock(){return s["Time in Title"]==="On"},get hour24(){return s.Time==="24-hour"},get zone(){return A()},now:E,get locale(){return zo[s.Language]??"en"},label:S=>b3(zo[s.Language]??"en",S)}}const T3={title:"Alice's Adventures in Wonderland",artist:"Lewis Carroll",album:"Read by Kara Shallenberg",kind:"audiobook",track:1,file:"audiobooks/alice/alice.m4a",cover:"audiobooks/alice/cover.jpg",chapters:[{title:"Down the Rabbit-Hole",start:0},{title:"The Pool of Tears",start:796.009},{title:"A Caucus-Race and a Long Tale",start:1571.014},{title:"The Rabbit Sends in a Little Bill",start:2204.004},{title:"Advice from a Caterpillar",start:3140.01},{title:"Pig and Pepper",start:3971.018},{title:"A Mad Tea-Party",start:4958.021},{title:"The Queen's Croquet-Ground",start:5853.005},{title:"The Mock Turtle's Story",start:6770.009},{title:"The Lobster Quadrille",start:7681.005},{title:"Who Stole the Tarts?",start:8511.022},{title:"Alice's Evidence",start:9244.019}]};function E3(i){if(!i||typeof i!="object")return!1;const e=i;return["title","artist","album","file","cover"].every(t=>typeof e[t]=="string"&&e[t]!=="")&&typeof e.track=="number"&&Number.isInteger(e.track)&&e.track>0&&(e.chapters===void 0||Array.isArray(e.chapters)&&e.chapters.every((t,n,s)=>t&&typeof t.title=="string"&&Number.isFinite(t.start)&&(n===0?t.start===0:t.start>s[n-1].start)))}async function C3(){try{const i=await fetch("/ipod/music/library.json",{headers:{Accept:"application/json"}});if(i.status===404||i.headers.get("content-type")?.includes("text/html"))return[];if(!i.ok)throw new Error(`HTTP ${i.status}`);const e=await i.json();if(!Array.isArray(e)||!e.every(E3))throw new Error("Expected an array of song records");return e}catch(i){return console.warn("Unable to load music/library.json",i),[]}}const R3="/ipod/assets/jeantimex-avatar-CbcZb2X2.png";function Ts(i){return Array.from(new Set(i.map(e=>e.album)),e=>({name:e,songs:i.filter(t=>t.album===e).sort((t,n)=>t.track-n.track)}))}function Cr(i,e,t){const n=new Map;for(const s of i){const r=s[e],o=typeof r=="string"&&r.trim()||(e==="genre"?"Unknown Genre":e==="composer"?"Unknown Composer":"Unknown Artist");n.has(o)||n.set(o,[]),n.get(o).push(s)}return[...n].sort(([s],[r])=>s.localeCompare(r)).map(([s,r])=>({name:s,children:t(r)}))}function P3(i,e,t,n,s,r,o,a){let c=oe=>oe,l=()=>"en";const u=gg(),h=c3(oe=>c(oe)),d={name:"Artists",children:[]},f={name:"Albums",children:[]},g={name:"Songs",songs:[]},_={name:"Genres",children:[]},p={name:"Composers",children:[]},m={name:"Top Rated",songs:[],prepare(){const oe=g.songs.map(se=>({song:se,rating:Qu(se)}));this.songs=oe.filter(({rating:se})=>se>=4).sort((se,Ee)=>Ee.rating-se.rating).map(({song:se})=>se)}},M=pg(oe=>{R.push(oe),Z.push(oe.name),a(R.map(se=>se.name))}),v=M.menu,x={name:"English Songs",songs:[]},A={name:"Audiobooks",children:[]},b={name:"Compilations",children:[]},E={name:"Chinese Songs",songs:[]},T=fg(),y={name:"Recently Played",songs:[]},S={name:"Top 25 Most Played",songs:[]},R=[x,E,v,m,y,S,...M.savedMenus];function I(){const{recent:oe,most:se}=T.playlists(g.songs);y.songs=oe,S.songs=se}const F={name:"Music",children:[{name:"Playlists",children:R},d,f,g,_,p,A,h.menu]};function L(oe,se){Ht(oe,JSON.stringify(se.songs.map(Ee=>Ee.file)))}function D(){m.prepare(),L("playlist.topRated",m)}const U={name:"Shuffle Songs"},V={name:"Now Playing"},Y={name:"About"},Z=["Beep",...R.map(oe=>oe.name)],{clock:G,checkAlarms:B}=l3(Z,()=>O.hour24,o,r),z=h3(()=>l(),oe=>c(oe)),ee=f3(oe=>c(oe),()=>l()),ve={name:"Settings"},X={name:"iPod",children:[F,t,n,{name:"Extras",children:[G,{name:"Games",children:e},u.menu,z.menu,{name:"Notes",children:[{name:"A Letter to Steve",pages:$2}]},ee.menu,i,s]},ve,U,V]},O=w3(X,ve,Y);c=O.label,l=()=>O.locale,n.children.push({name:"Video Settings",children:[O.widescreen]}),Object.assign(z.alarms,O.calendarAlarm);const j=F.children;function ce(){u.update(O.contactsSortLastFirst,O.contactsDisplayLastFirst),F.children=O.compilations?[...j,b]:j}return ce(),{search:h,settings:O,contacts:u,applyMenuSettings:ce,rootMenu:X,nowPlaying:V,about:Y,clock:G,checkAlarms:B,playlists:R,calendar:z,stopwatch:ee,shuffleSongs:U,songMenu:g,onTheGo:v,persistOnTheGo:M.persist,topRated:m,updateTopRated:D,onSongFinished(oe){T.finish(oe),I()},setLibrary(oe){A.children=oe.filter(Ee=>Ee.kind==="audiobook").map(Ee=>({name:Ee.title,book:Ee,children:Ee.chapters?.length?[{name:"Resume",book:Ee},...Ee.chapters.map((We,He)=>({name:`${He+1}. ${We.title}`,book:Ee,chapterStart:We.start}))]:void 0}));const se=oe.filter(Ee=>Ee.kind!=="audiobook");M.restore(oe),b.children=Ts(se.filter(Ee=>Ee.compilation)),g.songs=se,I(),D(),x.songs=se.filter(Ee=>Ee.language==="en"),E.songs=se.filter(Ee=>Ee.language==="zh"),L("playlist.english",x),L("playlist.chinese",E),f.children=Ts(se),d.children=Cr(se,"artist",Ts),_.children=Cr(se,"genre",Ee=>Cr(Ee,"artist",Ts)),p.children=Cr(se,"composer",Ts),h.setLibrary(se,d.children,f.children)}}}function L3(i,e,t,n,s,r){const o=document.createElement("div");o.className="ipod-lcd";const a=document.createElement("header"),c=document.createElement("span"),l=document.createElement("i"),u=document.createElement("span");u.className="lcd-play-state",u.setAttribute("aria-hidden","true");const h=document.createElement("span");h.className="lcd-sleep-indicator",a.append(u,h,c,l);const d=document.createElement("ul");d.className="lcd-menu-list";const f=document.createElement("div");f.className="lcd-menu-body";const g=document.createElement("div");g.className="lcd-scroll-track",g.setAttribute("aria-hidden","true");const _=document.createElement("div");g.append(_),f.append(d,g),o.append(a,f);const p=ig(o,s),m=new ka({color:0,emissive:16777215,emissiveMap:p.texture,toneMapped:!1,ior:n.ior,roughness:n.roughness});i(new $e(new Vt(5.04,3.78),m),0,e,t);let M,v;function x(){M&&(clearTimeout(v),m.emissiveMap=p.texture,M.dispose(),M=void 0,ze(),s())}function A(){S||(M=js(320,240,J=>{J.fillStyle="#050505",J.fillRect(0,0,320,240),J.translate(160-12*2.8,120-11.4*2.8),J.scale(2.8,2.8);const Ae=J.createLinearGradient(0,0,0,23);Ae.addColorStop(0,"#eee"),Ae.addColorStop(1,"#aaa"),J.fillStyle=Ae,J.fill(gc)}),m.emissiveMap=M,ge.textContent="Starting iPod",s(),v=window.setTimeout(x,1200))}let b=J=>J;const E=vg(s,J=>b(J)),T=e3(()=>p.requestPaint(),()=>ze(),J=>{m.emissiveMap=J??p.texture,s()},()=>{k().menu===T.slideshow&&(w.pop(),ze("back"))},J=>{const Ae=He.find(ke=>ke.name===J);if(Ae?.prepare?.(),Ae?.songs?.length)return he.start(Ae.songs,0,!1);he.active&&!he.paused&&he.toggle()});function y(J){T.start(J),w.push({menu:T.slideshow,index:0,first:0}),Se(),ze("forward")}let S=!1,R=J=>J;const I=j2(W,()=>ze(),J=>R(J));let F=J=>J;const L=p3(()=>ze(),J=>F(J)),D={name:"Music Quiz",children:[]},U={name:"Solitaire",children:[]},V={name:"Parachute",children:[]},Y={name:"1A2B",children:[]},Z={name:"Brick",children:[]},G=Q2(document.querySelector("#music-spectrum"),r),B=t3(()=>ze(),G),z=J2(()=>ze(),()=>{he.active&&!he.paused&&he.toggle()},(J,Ae)=>{if(k().menu!==J&&k().menu!==Ae)return;const ke=w.findIndex(Ne=>Ne.menu===z.menu);ke>=0&&w.splice(ke+1),ze("back")});let ee=!1;const{search:ve,settings:X,contacts:O,applyMenuSettings:j,rootMenu:ce,nowPlaying:oe,about:se,clock:Ee,checkAlarms:We,playlists:He,calendar:ie,stopwatch:le,shuffleSongs:ae,songMenu:ye,setLibrary:N,onSongFinished:re,updateTopRated:xe,onTheGo:Re,persistOnTheGo:fe,topRated:P}=P3(L.menu,[Z,D,V,U,Y],T.menu,E.menu,z.menu,I.menu,()=>li(!0),T.setMusicChoices);F=X.label,b=X.label,R=X.label,T.setMusicChoices(He.map(J=>J.name));const w=[{menu:ce,index:0,first:0}],k=()=>w[w.length-1];function te(J){Se(),he.start([J.book],0,!1,J.chapterStart),ne(oe),ze("forward")}const ue=new WeakMap;function ne(J){if(!J.initialIndex&&(J.children||J.songs)){const ke=ue.get(J);if(ke){w.push(ke);return}}const Ae={menu:J,index:J.initialIndex?.()??0,first:0};!J.initialIndex&&(J.children||J.songs)&&ue.set(J,Ae),w.push(Ae)}let Fe;const ge=document.createElement("span");ge.className="lcd-announcement",ge.setAttribute("role","status"),document.body.append(ge);const he=dg(()=>ze(),G,X,xe,re),Xe=new Map,_e=()=>he.active&&!he.paused,Ce=new Map([[Y,()=>Y2(s)],[U,()=>r3(s)],[Z,()=>{const J=a3(s,_e);return{...J,move:Ae=>J.move(Ae*74),pause:J.press,hint:"Turn the wheel to move the paddle."}}],[V,()=>({...o3(s,_e),hint:"Turn the wheel to aim. Press Center to start or fire."})]]),Ue=()=>L.active?void 0:Xe.get(k().menu),Se=()=>{X.clicker&&og()};let we;const Qe=K2(i,e,t,s);function W(){S||(x(),S=!0,I.cancel(),clearTimeout(we),clearTimeout(Gt),clearTimeout(ct),clearInterval(Ze),Ze=void 0,he.active&&!he.paused&&he.toggle(),k().menu.video&&E.close(),Ue()?.close(),k().menu===D&&B.close(),ee=!1,w.some(J=>J.menu===z.menu)&&z.close(),T.stop(),Qe.hide(),L.back(),w.splice(1),k().index=k().first=0,m.emissiveMap=p.texture,m.emissiveIntensity=0,ge.textContent="iPod asleep",s())}function Le(){return S?(S=!1,be(),ze(),!0):!1}function Me(J){m.emissiveIntensity=(.25+X.brightness)*(J?1:.35),Js&&s()}function be(){x(),clearTimeout(we),Me(X.light!=="Off");const J=parseInt(X.light);Number.isFinite(J)&&(we=window.setTimeout(()=>Me(!1),J*1e3))}const me=document.createElement("section");me.className="lcd-about",me.innerHTML=`
    <div class="lcd-about-author">
      <img alt="jeantimex’s GitHub avatar" width="104" height="104">
      <div><h2>iPod 3D</h2><p>By jeantimex</p></div>
    </div>
    <p>A tribute to the 2005 iPod, modeled in code with Three.js. Spin the click wheel to browse your music and play a song.</p>
    <p class="lcd-about-release">Released <time datetime="2026-12-06">December 6, 2026</time><br>
      Built <time datetime="2026-12-08T17:26:47.547Z"></time></p>
  `;const pe=me.querySelector(".lcd-about-release time:last-child");pe.textContent=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit",timeZoneName:"short"}).format(new Date(pe.dateTime));const Te=me.querySelector("img");Te.onload=()=>{k().menu===se&&p.requestPaint()},Te.src=R3,o.append(he.panel,T.panel,me,ie.panel,le.panel,L.panel,ve.panel,B.panel);let Ze;function mt(){document.hidden||p.paintingSnapshot||(le.render(),p.requestPaint())}let ct,Gt;function ze(J,Ae=!1){if(S||M)return;const ke=k();ke.menu===P&&(J==="back"&&P.prepare(),ke.index=Math.min(ke.index,Math.max(0,P.songs.length-1))),ke.menu.children&&(ke.index=Math.min(ke.index,Math.max(0,ke.menu.children.length-1)));const{menu:Ne,index:ot}=ke,{name:dt}=Ne,Ot=I.remaining();if(h.hidden=L.active||!Ot||Ne!==Ee&&Ne!==oe,h.hidden||(h.textContent=String(Ot),h.setAttribute("aria-label","Sleep timer: "+Ot+" minutes remaining")),clearTimeout(Gt),Ne.video&&!L.active){ge.textContent=Ne.name;return}const en=Ue();if(en){ge.textContent=Ne.name+". "+en.hint;return}const vt=L.active?"":T.render(Ne,ot);if(L.active&&(T.panel.hidden=!0),L.panel.hidden=!L.active,B.panel.hidden=L.active||Ne!==D,ve.panel.hidden=L.active||Ne!==ve.menu,o.classList.toggle("lock-open",L.active),L.active){f.hidden=he.panel.hidden=me.hidden=ie.panel.hidden=le.panel.hidden=!0,c.textContent=L.render(),ge.textContent=L.announcement,p.requestPaint(J);return}if(c.textContent=X.label(Ne.heading??dt),X.titleClock&&Ne.children?.length){let Je=function(){c.textContent=X.now().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!X.hour24,timeZone:X.zone}),p.requestPaint(),Gt=window.setTimeout(Je,6e4-X.now().getTime()%6e4)};Gt=window.setTimeout(Je,1800)}const cn=Ne===Ee;d.classList.toggle("lcd-clocks",cn);const Kn=cn?4:9;window.clearTimeout(ct);const $s=X.now();if(cn&&(ct=window.setTimeout(ze,6e4-$s.getTime()%6e4)),u.dataset.state=he.active?he.paused?"paused":"playing":"idle",he.panel.hidden=!(Ne===oe&&he.active),me.hidden=Ne!==se,ie.panel.hidden=Ne!==ie.month,le.panel.hidden=Ne!==le.timer,f.hidden=!T.panel.hidden||!me.hidden||!he.panel.hidden||!ie.panel.hidden||!le.panel.hidden||!ve.panel.hidden||!B.panel.hidden,(le.panel.hidden||!le.running)&&(window.clearInterval(Ze),Ze=void 0),!le.panel.hidden){ge.textContent=le.render(),le.running&&Ze===void 0&&(Ze=window.setInterval(mt,66)),p.requestPaint(J);return}if(vt){ge.textContent=vt,p.requestPaint(J);return}if(!B.panel.hidden){ge.textContent=B.render(),p.requestPaint(J);return}if(!ve.panel.hidden){ge.textContent=ve.render(),p.requestPaint(J);return}if(!ie.panel.hidden){c.textContent=ie.render(),ge.textContent=ie.dateLabel,p.requestPaint(J);return}if(f.hidden){he.panel.hidden||he.render(),ge.textContent=(me.hidden?he.panel:me).textContent,p.requestPaint(J);return}if(d.replaceChildren(),Ne.contact){const Je=Ne.contact.fields;g.hidden=Je.length<=Ds,g.hidden||(_.style.height=100*Ds/Je.length+"%",_.style.top=100*ot/Je.length+"%"),_g(d,Ne.contact,ot),ge.textContent=[Ne.name,...Je.slice(ot,ot+Ds).map(_n=>_n.label+" "+_n.value)].join(", "),p.requestPaint(J);return}if(Ne.pages){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-letter",Je.textContent=Ne.pages[ot];const _n=document.createElement("li");_n.className="lcd-letter-page",_n.textContent=ot+1+" / "+Ne.pages.length,d.append(Je,_n),ge.textContent=Je.textContent+" "+_n.textContent,p.requestPaint(J);return}if(Ne.notice){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-legal",Je.textContent=X.label(Ne.notice),d.append(Je),ge.textContent=X.label(Ne.notice),p.requestPaint(J);return}if(Ne.level){g.hidden=!0;const Je=document.createElement("li");Je.className="lcd-setting-meter",Je.innerHTML='<div class="lcd-level"><div></div></div>',Je.querySelector(".lcd-level > div").style.width=Ne.level()+"%",d.append(Je),ge.textContent=Ne.name+" "+Ne.level()+"%",p.requestPaint(J);return}const gn=Ne.children?.map(Je=>Je.name)??Ne.songs?.map(Je=>Je.title)??[];ke.first=ht.clamp(ke.first,Math.max(0,ot-Kn+1),ot),g.hidden=gn.length<=Kn,g.hidden||(_.style.height=`${Kn/gn.length*100}%`,_.style.top=`${ke.first/gn.length*100}%`);for(let Je=ke.first;Je<Math.min(gn.length,ke.first+Kn);Je++){const _n=Ne.songs?gn[Je]:X.label(gn[Je]),C=document.createElement("li");C.textContent=_n;const q=Ne.children?.[Je]?.value?.();if(q){const $=document.createElement("span");$.className="lcd-setting-value",$.textContent=X.label(q),C.append($)}if(cn&&u3(C,Ne.children[Je],$s,X.hour24,X.label,X.locale),C.classList.toggle("selected",Je===ot&&!(Fe?.menu===Ne&&Fe.index===Je)),Ne.children?.[Je]===se||Ne.children?.[Je].notice||Ne.children?.[Je].pages||Ne.children?.[Je].contact||Ne.children?.[Je].children||Ne.children?.[Je].songs){const $=document.createElement("span");$.className="lcd-menu-arrow",$.setAttribute("aria-hidden","true"),C.append($),q&&C.classList.add("lcd-value-with-arrow")}d.append(C)}if(!gn.length){const Je=document.createElement("li");Je.textContent=Ne===P?"Rate songs 4 or 5 stars to add them.":dt==="Now Playing"||dt==="Shuffle Songs"?"No song selected":"No items",d.append(Je)}ge.textContent=[dt,gn[ot]].filter(Boolean).join(", "),Ae&&!cn&&gn.length?p.paintSelection(d,g):p.requestPaint(J)}let Js=!1;be(),Js=!0,I.update(),ze(),O.load().then(()=>{O.update(X.contactsSortLastFirst,X.contactsDisplayLastFirst),ze()}).catch(J=>console.warn("Unable to load contacts",J)),E.loadLibrary().then(()=>ze()).catch(J=>console.warn("Unable to load video library",J)),C3().then(J=>{const Ae=[...J,T3];N(Ae),he.restore(Ae),B.updateLibrary(ye.songs,he.volume),ze()}),window.addEventListener("pointerup",Ul,{once:!0}),window.addEventListener("keydown",Ul,{once:!0});let hs,Ni=X.now().getTime();function jr(J,Ae){Le()||be();const ke=J+" · "+X.label("Alarm");Qe.show(ke),ge.textContent=ke;const Ne=He.find(ot=>ot.name===Ae);Ne?.prepare?.(),Ne?.songs?.length?he.start(Ne.songs,0,!1):ag()}function li(J=!1){clearTimeout(hs);const Ae=X.now(),ke=Math.floor(Ae.getTime()/6e4),Ne=Math.floor(Ni/6e4),ot=!J&&ke>=Ne&&ke-Ne<=5?Math.min(Ne+1,ke):ke;Ni=Ae.getTime();for(let dt=ot;dt<=ke;dt++)We(new Date(dt*6e4),jr);hs=window.setTimeout(li,6e4-Ae.getTime()%6e4)}li(),document.addEventListener("visibilitychange",()=>li()),document.fonts.load('600 34px "Source Sans 3"').then(()=>p.requestPaint(),()=>{});function ui(J,Ae=1){be();const ke=k().menu;if(ke.contact&&!L.active){const vt=k(),cn=ht.clamp(vt.index+J,0,Math.max(0,ke.contact.fields.length-Ds));cn!==vt.index&&(vt.index=cn,Se(),ze());return}if(ke.video&&!L.active){if(Se(),E.scrubbing)return E.seek(J*2);E.setVolume(X.adjustPlaybackVolume(J)),he.applySettings();return}const Ne=Ue();if(Ne){Ne.move(J*16/74),Se();return}if(ke===T.slideshow&&!L.active)return Se(),T.move(J);const ot=T.entries.indexOf(ke);if(ot>=0&&!L.active){const vt=ht.clamp(ot+J,0,T.entries.length-1);vt!==ot&&(k().menu=T.entries[vt],w[w.length-2].index=vt,Se(),ze(),T.transition(ot,vt,J<0));return}if(ke===D&&!L.active){B.turn(J),Se();return}if(ke===ve.menu&&!L.active){ve.turn(J),Se(),ze();return}if(ke.adjust){ke.adjust(J),he.applySettings(),be(),Se(),ze();return}if(L.active){L.turn(J),Se(),ze();return}if(k().menu===le.timer){le.step(J)&&(Se(),ze());return}if(k().menu===ie.month){ie.step(J),Se(),ze();return}if(k().menu===oe&&he.active){he.turn(J),Se();return}const dt=k(),Ot=dt.menu.pages?.length??dt.menu.children?.length??dt.menu.songs?.length;if(!Ot)return;const en=ht.clamp(dt.index+J*Ae,0,Ot-1);en!==dt.index&&(dt.index=en,Se(),ze(void 0,!0))}return{sleep:W,wakeFromSleep:Le,showBootScreen:A,get asleep(){return S},step:ui,centerHoldAction(){const J=k(),{menu:Ae,index:ke}=J,Ne=Ae.songs?.[ke]??ve.song(Ae.children?.[ke]);if(!(L.active||!Ne))return()=>{if(L.active||k()!==J||J.index!==ke)return;const ot=Re.songs;if(Ae===Re)ot.splice(ke,1),J.index=Math.max(0,Math.min(ke,ot.length-1));else{ot.push(Ne);const dt=Fe={menu:Ae,index:ke};window.setTimeout(()=>{Fe===dt&&(Fe=void 0,ze())},240)}fe(),be(),Se(),ze(),ge.textContent=Ne.title+(Ae===Re?" removed from":" added to")+" On-The-Go"}},turnGameWheel(J,Ae){const ke=Ue();return ke?(be(),ke.move(J),Ae&&Se(),!0):!1},get canScan(){return!L.active&&k().menu===oe&&he.active},startScan(J){if(this.canScan)return be(),he.startScan(J)},togglePlayback(){if(be(),w.some(Ot=>Ot.menu===z.menu)&&!L.active)return z.toggle(k().menu);if(k().menu.video&&!L.active)return E.toggle();const J=Ue();if(J){J.pause();return}if(k().menu===D&&!L.active){B.toggle();return}if(L.active)return;const{menu:Ae,index:ke}=k(),Ne=Ae.children?.[ke];if(Ne?.book)return te(Ne);if(Ae===T.slideshow)return T.toggle();if(Ne===T.library)return y(0);if(Ae===T.library)return y(ke);const ot=T.entries.indexOf(Ae);if(ot>=0)return y(ot);if(Ne?.songs&&Ne.prepare?.(),Ae===Re&&!Ae.songs?.[ke])return;const dt=Ne?.songs??Ae.songs;if(dt){dt.length&&(Se(),he.start(dt,Ne?.songs?0:ke,!1),w.push({menu:oe,index:0,first:0}),ze("forward"));return}he.toggle()},skip(J){if(!L.active&&k().menu===T.slideshow)return T.move(J);if(k().menu.video&&!L.active)return be(),E.seek(J*10);if(!L.active&&(k().menu===T.library||T.entries.includes(k().menu))){ui(J);return}be();const Ae=Ue();if(Ae){Ae.move(J*16/74);return}if(k().menu===D&&!L.active){B.turn(J);return}if(k().menu===ve.menu&&!L.active){ve.edit(J>0),Se(),ze();return}if(L.active){L.move(J),ze();return}if(w.some(ke=>ke.menu===z.menu))return ui(J);he.active?he.skip(J):ui(J)},select(){if(be(),L.active){Se(),L.select(),ze(L.active?void 0:"back");return}if(k().menu===le.timer){Se(),le.press()?(w.pop(),ze("back")):ze();return}if(k().menu===oe&&he.active){he.nextDisplayMode();return}const J=k(),Ae=J.menu.children?.[J.index];if(Ae?.book&&!Ae.children)return te(Ae);if(J.menu===ie.month){w.push({menu:ie.prepareAgenda(),index:0,first:0}),Se(),ze("forward");return}if(J.menu===T.slideshow)return T.toggle();const ke=T.entries.indexOf(J.menu);if(ke>=0)return y(ke);if(J.menu.video)return E.toggleScrubber();if(Ae?.video){Se(),he.active&&!he.paused&&he.toggle(),w.push({menu:Ae,index:0,first:0}),m.emissiveMap=E.texture,E.open(Ae.video,he.volume,X.widescreen.value()==="On"),ze();return}const Ne=Ue();if(Ne){Ne.press();return}const ot=Ae&&Ce.get(Ae),dt=Ae&&(Xe.get(Ae)??ot?.());if(Ae&&dt){Xe.set(Ae,dt),Se(),w.push({menu:Ae,index:0,first:0}),m.emissiveMap=dt.texture,dt.open(),ze();return}if(J.menu===D){B.select();return}if(Ae===D){ee=he.active&&!he.paused,ee&&he.toggle(),w.push({menu:D,index:0,first:0}),B.open(ye.songs??[],he.volume),Se(),ze("forward");return}if(J.menu===ve.menu){Se();const vt=ve.press();vt&&w.push({menu:ve.results,index:0,first:0}),ze(vt?"forward":void 0);return}const Ot=ve.song(Ae);if(Ot){const vt=ve.matchedSongs();Se(),he.start(vt,vt.indexOf(Ot),!1),w.push({menu:oe,index:0,first:0}),ze("forward");return}if(Ae?.prepare?.(),Ae===X.volume&&X.volumeCode){L.requestCode(X.volumeCode,()=>{w.push({menu:X.volume,index:0,first:0})}),ze("forward");return}if(J.menu===X.volume){X.volumeOptions.prepare?.(),J.menu=X.volumeOptions,J.index=J.first=0,Se(),ze("forward");return}if(Ae===X.setVolumeCode){L.requestCode("",vt=>{X.saveVolumeCode(vt),w.pop()}),ze("forward");return}if(J.menu.level||Ae?.action){const vt=J.menu.level||Ae?.action?.()==="back";vt&&w.pop(),he.applySettings(),j(),be(),Se(),ze(vt?"back":void 0);return}if(L.open(Ae)){Se(),ze("forward");return}if(Ae&&le.remove(Ae)){w.pop(),k().index=k().first=0,Se(),ze("back");return}if(w.at(-2)?.menu===le.menu&&J.menu!==le.timer)return;const en=Ae===ae?ye.songs:J.menu.songs?.[J.index]?J.menu.songs:void 0;if(!(!en?.length&&!Ae)){if(Se(),Ae===ie.month&&ie.open(X.now(),X.zone),(Ae===ie.month||Ae===ie.todo)&&ie.load(X.zone,X.hour24,ze),Ae?.clockAction){const vt=Ae.clockAction(),cn=w.findIndex(Kn=>Kn.menu===Ee);w.splice(cn+1),k().index=vt,ze("back");return}en?.length&&he.start(en,Ae===ae?0:J.index,Ae===ae),ne(en?.length?oe:Ae),ze("forward")}},back(){if(be(),L.active){L.back(),ze(L.active?void 0:"back");return}if(Ue()?.back?.()){Se();return}if(w.length>1){k().menu===T.slideshow&&T.stop(),k().menu===z.menu&&z.close(),k().menu.video&&(E.close(),m.emissiveMap=p.texture);const J=Ue();J&&(J.close(),m.emissiveMap=p.texture),k().menu===D&&(B.close(),ee&&he.toggle(),ee=!1),k().menu===oe&&he.resetBar(),Se(),w.pop(),ze("back")}}}}function D3(i){const e=[[Gr,-.012],[Gr,-.003],[.235,.001],[.227,.003],[.195,.003],[.185,.001],[.178,-.007],[.175,-.019],[.175,-.061]],t=new zr(e.map(([T,y])=>new de(T,y)),128);i(new $e(t,yn(14014426,1,.15)),Ur,5.2,yi);const n=[[.175,-.061,9669502],[.175,-.115,6445906],[.176,-.24,3814704],[.176,-.48,2104860],[.176,-1.16,1184273],[.001,-1.17,789515]],s=new zr(n.map(([T,y])=>new de(T,y)),128),r=[];for(let T=0;T<s.getAttribute("position").count;T++){const y=new Ge(n[T%n.length][2]);r.push(y.r,y.g,y.b)}s.setAttribute("color",new rt(r,3)),i(new $e(s,new fn({vertexColors:!0,metalness:.12,roughness:.64})),Ur,5.2,yi);const o=new Ru([new H(.181,-.57,0),new H(.174,-.49,0),new H(.154,-.4,0),new H(.161,-.36,0),new H(.178,-.34,0)]),a=[],c=[];o.getPoints(20).forEach((T,y)=>{if(a.push(T.x,T.y,-.017,T.x,T.y,.017),y>0){const S=2*y;c.push(S-2,S-1,S,S,S-1,S+1)}});const l=new Ct;l.setAttribute("position",new rt(a,3)),l.setIndex(c),l.computeVertexNormals();const u=yn(7955270,.62,.38);u.side=dn,i(new $e(l,u),Ur,5.2,yi);function h(T,y,S,R){const I=js(512,256,R),F=new fn({map:I,transparent:!0,depthWrite:!1,roughness:.63,metalness:.18}),L=new $e(new Vt(y,S),F);L.rotation.x=-Math.PI/2,i(L,T,5.201,yi)}h(-.75,.49,.245,T=>{T.fillStyle="#8a8984",T.textAlign="center",T.font="500 163px Arial";const y=T.measureText("HOLD");T.fillText("HOLD",256,128+(y.actualBoundingBoxAscent-y.actualBoundingBoxDescent)/2)}),h(1.81,.25,.25,T=>{T.scale(2,1),T.strokeStyle=T.fillStyle="#81817c",T.lineWidth=13,T.lineCap="round",T.beginPath(),T.moveTo(37,154),T.lineTo(37,140),T.bezierCurveTo(37,86,77,47,128,47),T.bezierCurveTo(179,47,219,86,219,140),T.lineTo(219,154),T.stroke();for(const y of[56,176])T.beginPath(),T.roundRect(y,132,24,83,6),T.fill()});function d(T,y,S,R,I,F,L){const D=Fr(T/10,y/10,y/20-R-1e-4,S/10,R,I);return D.rotation.x=-Math.PI/2,i(D,F,L-S/10-R,yi)}const f=d(12.75,3.25,.2,.004,yn(4604992,0,.54),Ls,5.149),g=yn(12566979,1,.48),_=wi.travel/10,p=d(wi.capLength,wi.capWidth,.33,.022,g,Ls-_/2,5.225),m=yn(13582616,0,.4),M=d(4.4,3.15,.15,.006,m,Ls-.417,5.164);M.visible=!1;let v=!1,x=0;function A(){v=!v}function b(T,y){const S=v?1:0;if(x===S)return!1;const R=y?1:T/.16;return x+=ht.clamp(S-x,-R,R),p.position.x=Ls+(ht.smoothstep(x,0,1)-.5)*_,M.visible=x>0,!0}function E(T){const y=ht.smootherstep(ht.clamp(T-1,0,1),0,1);m.color.lerpColors(new Ge(13582616),new Ge(13111342),y)}return{holdParts:[p,f,M],toggleHold:A,updateHold:b,isLocked:()=>v,setU2Blend:E}}const N3=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 633 402">\r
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
`;function I3(){const i=new DOMParser().parseFromString(N3,"image/svg+xml"),e=Array.from(i.querySelectorAll("path"),s=>new Path2D(s.getAttribute("d"))),t=js(1220,2080,s=>{s.scale(2,2);function r(a){s.save(),s.translate(0,.8),s.fillStyle="#4e5357",s.strokeStyle=s.fillStyle,a(),s.restore(),s.save(),s.translate(0,-.2),s.fillStyle="#d9dcdd",s.strokeStyle=s.fillStyle,a(),s.restore()}r(()=>{s.save(),s.translate(65,38),s.scale(480/633,304/402);for(const a of e)s.fill(a);s.restore()}),r(()=>{s.save(),s.translate(253,358),s.scale(4.45,4.45),s.fill(gc),s.restore()}),s.textAlign="center",s.font="500 79px Arial",r(()=>s.fillText("iPod",305,599,153)),s.font="500 27px Arial",r(()=>s.fillText("Special Edition",305,645)),s.save(),s.fillStyle="#c9cccd",s.beginPath(),s.roundRect(278,672,54,42,7),s.fill(),s.fillStyle="#202326",s.font='300 31px "Helvetica Neue", Arial, sans-serif',s.fillText("U2",305,703),s.restore(),s.lineWidth=3.2,s.beginPath(),s.roundRect(251,809,108,49,7),r(()=>s.stroke()),s.font="bold 30px Arial",r(()=>s.fillText("30GB",305,845)),s.font="10px Arial",r(()=>s.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451)),r(()=>s.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426));const o=new DOMParser().parseFromString(Ku,"image/svg+xml");s.save(),s.translate(305-221/2,930),s.fillStyle="#d9dcdd";for(const a of Array.from(o.querySelectorAll("path")))s.fill(new Path2D(a.getAttribute("d")),"evenodd");s.restore()}),n=new jn({map:t,transparent:!0,depthWrite:!1,toneMapped:!1,side:dn});return new $e(new Vt(6.1,10.4),n)}const Rr={white:{face:16053231,wheel:12566973,center:16250609,wheelEdge:11054251,centerEdge:12172215},black:{face:592137,wheel:2368547,center:1250067,wheelEdge:1513239,centerEdge:2236961},u2:{face:592138,wheel:13111342,center:1381654,wheelEdge:7670043,centerEdge:2697514}};function U3(i,e){const t=Rr.white,n=new si;function s(re,xe,Re,fe){return re.position.set(xe,Re,fe),n.add(re),re}const r=yn(13752284,1,1);r.bumpScale=.006;const o=Fr(6.1,10.4,.32,.695,.225,r,!0,.275,.009),a=q2(o,r);s(o,0,0,-.32);const c=I3();c.rotation.y=Math.PI,c.position.z=-.67,c.visible=!1,n.add(c),s(Fr(6.09,10.39,.531,.008,.009,yn(7896189,.7,.28)),0,0,.39);const l=new ka({color:t.center,roughness:.24,clearcoat:1,clearcoatRoughness:.17}),u=new ka({color:t.face,metalness:0,ior:1.585,roughness:.085}),h=2.56,d=.404+.12+.074,f=new Ws,g=2.62,_=2.01,p=.09;f.moveTo(-g+p,-_),f.lineTo(g-p,-_),f.quadraticCurveTo(g,-_,g,-_+p),f.lineTo(g,_-p),f.quadraticCurveTo(g,_,g-p,_),f.lineTo(-g+p,_),f.quadraticCurveTo(-g,_,-g,_-p),f.lineTo(-g,-_+p),f.quadraticCurveTo(-g,-_,-g+p,-_);const m=f.getPoints(16).slice(0,-1).map(re=>new de(re.x,re.y+h));s(Fr(6.09,10.39,.466,.12,.074,u,!1,.009,.074,m),0,0,.404);const M=new Ua;M.moveTo(-2.52,-1.89),M.lineTo(-2.52,1.89),M.lineTo(2.52,1.89),M.lineTo(2.52,-1.89),M.closePath(),f.holes.push(M),s(new $e(new dc(f,16),yn(3159352,.14,.26)),0,h,d);const v=L3(s,h,d,u,i,e);function x(re,xe,Re,fe){const P=new $e(new cc(re,re,.014,128),fe);return P.rotation.x=Math.PI/2,s(P,0,xe,Re)}function A(re,xe,Re,fe){const P=new hc(re,re+xe,192,4),w=P.getAttribute("position"),k=[];for(let ue=0;ue<w.count;ue++){const ne=Math.hypot(w.getX(ue),w.getY(ue))-re,Fe=1-ht.clamp(ne/xe,0,1);k.push(.028,.032,.036,.12*Fe*Fe)}P.setAttribute("color",new rt(k,4));const te=new jn({vertexColors:!0,transparent:!0,depthWrite:!1});return s(new $e(P,te),0,Re,fe)}const b=-2.12,E=A(2.09,.045,b,.599),T=yn(t.wheelEdge,.14),y=yn(t.wheel,0,.56);x(2.1,b,.596,T);const S=x(2.074,b,.607,y),R=js(768,768,re=>{re.fillStyle="#000",re.fillRect(0,0,768,768),re.fillStyle="#fff",re.textAlign="center",re.font="bold 46px Arial",re.fillText("MENU",384,97);function xe(fe,P,w){re.beginPath(),re.moveTo(fe,P-14),re.lineTo(fe+w*20,P),re.lineTo(fe,P+14),re.fill()}const Re=1.12;for(const fe of[-1,1])re.save(),re.translate(384+306*fe,384),re.scale(fe*Re,Re),xe(-18,0,1),xe(2,0,1),re.fillRect(21,-14,5,28),re.restore();re.translate(384,694),re.scale(Re,Re),xe(-28,0,1),re.fillRect(1,-14,7,28),re.fillRect(14,-14,7,28)});R.colorSpace=An;const I=new jn({color:16777215,alphaMap:R,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),F=s(new $e(new Vt(4.12,4.12),I),0,b,.618),L=new si;L.position.set(0,b,.607),n.add(L),L.attach(S),L.attach(F);const D=new de,U=new de,V=E.geometry.getAttribute("color"),Y=E.geometry.getAttribute("position"),Z=new Float32Array(V.array);let G=!1,B=0;function z(re,xe){if(!G&&performance.now()>=B&&U.set(0,0),D.equals(U))return!1;const Re=xe?1:Math.min(1,re/(G?.04:.075));D.x+=ht.clamp(U.x-D.x,-Re,Re),D.y+=ht.clamp(U.y-D.y,-Re,Re),L.rotation.set(-D.y*.004,D.x*.004,0);for(let fe=0;fe<V.count;fe++){const P=(D.x*Y.getX(fe)+D.y*Y.getY(fe))/2.1;V.setW(fe,Z[4*fe+3]*(1+2*Math.max(0,P)))}return V.needsUpdate=!0,!0}A(.757,.038,b,.615);const ee=yn(t.centerEdge),ve=x(.763,b,.623,ee),X=x(.737,b,.635,l);let O=!1,j=0,ce=0;function oe(re,xe){const Re=O||performance.now()<ce?1:0;if(Re===j)return!1;const fe=xe?1:re/(Re?.045:.085);return j+=ht.clamp(Re-j,-fe,fe),X.position.z=.635-.019*j,ve.position.z=.623-.009*j,!0}const se={face:u,wheel:y,wheelEdge:T,center:l,centerEdge:ee},Ee=Object.keys(se).map(re=>({color:se[re].color,white:new Ge(Rr.white[re]),black:new Ge(Rr.black[re]),u2:new Ge(Rr.u2[re])}));function We(re){const xe=Math.min(1,re),Re=ht.smootherstep(xe,0,1);for(const{color:P,white:w,black:k,u2:te}of Ee)re<=1?P.lerpColors(w,k,Re):P.lerpColors(k,te,ht.smootherstep(re-1,0,1));r.color.lerpColors(new Ge(13752284),new Ge(592396),re<=1?0:ht.smootherstep(re-1,0,1)),r.roughness=1;const fe=re>=1.5;ye(re),c.visible=fe,a(fe)}const{holdParts:He,toggleHold:ie,updateHold:le,isLocked:ae,setU2Blend:ye}=D3(s),N=G2();return N.position.set(0,-5.2,yi),n.add(N),{model:n,setFinishBlend:We,showBootScreen:v.showBootScreen,holdParts:He,toggleHold:ie,updateHold:le,updateCenterPress:oe,updateWheelPress:z,pressWheel(re,xe){U.set(re,xe).normalize(),G=!0,B=performance.now()+65},releaseWheel(re=!1){G=!1,re&&(B=0)},setCenterPressed(re){O=re,re&&(ce=performance.now()+65)},wheel:{y:b,z:.614,radius:2.1,centerRadius:.763},get asleep(){return v.asleep},sleep(){ae()||v.sleep()},centerHoldAction(){const re=!ae()&&!v.asleep&&v.centerHoldAction();if(re)return()=>{!ae()&&!v.asleep&&re()}},select(){!ae()&&!v.wakeFromSleep()&&v.select()},togglePlayback(){!ae()&&!v.wakeFromSleep()&&v.togglePlayback()},get canScan(){return!ae()&&!v.asleep&&v.canScan},startScan(re){if(!ae()&&!v.asleep)return v.startScan(re)},skip(re){!ae()&&!v.wakeFromSleep()&&v.skip(re)},back(){!ae()&&!v.wakeFromSleep()&&v.back()},step(re,xe=1){!ae()&&!v.asleep&&v.step(re,xe)},turnGameWheel(re,xe){return!ae()&&!v.asleep&&v.turnGameWheel(re,xe)}}}class F3 extends Tu{constructor(){super(),this.name="RoomEnvironment";const e=new ci;e.deleteAttribute("uv");const t=new fn({side:Yt}),n=new fn,s=new Mf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Eu(e,n,6),a=new Pt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new $e(e,$i(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new $e(e,$i(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new $e(e,$i(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new $e(e,$i(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new $e(e,$i(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new $e(e,$i(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function $i(i){return new df({color:0,emissive:16777215,emissiveIntensity:i})}function O3(i,e){const t=new za(i),n=new F3,s=new $e(new Vt(9,13),new jn({color:2237993}));s.position.set(.8,-.9,-7),s.rotation.z=-.17,n.add(s);const r=new $e(new Vt(.8,13),new jn({color:new Ge(3.4,3.4,3.4)}));r.position.set(-4.15,0,-6.7),r.rotation.z=-.17,n.add(r);const o=new $e(new Vt(3.5,16),r.material);o.position.set(5.8,1,-2.4),o.lookAt(0,0,0),n.add(o),e.environment=t.fromScene(n,.01).texture,n.dispose(),t.dispose(),e.environmentIntensity=.84,e.add(new xf(16777215,11714767,1.25));const a=new Af(16776438,2.1);a.position.set(-7,12,8),e.add(a),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-6,right:6,top:6.5,bottom:-6.5,near:7,far:24}),a.shadow.camera.updateProjectionMatrix(),a.shadow.bias=-45e-6,a.shadow.normalBias=.001,a.shadow.intensity=.48}function k3(i,e,t){const n=new $e(new Vt(120,120),new Zt({transparent:!0,depthWrite:!1,uniforms:{theme:t},vertexShader:`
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
      }`}));n.rotation.x=-Math.PI/2,n.position.y=e,n.renderOrder=-1,i.add(n);const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d"),o=r.createRadialGradient(128,128,0,128,128,128);o.addColorStop(0,"rgba(45,55,66,.51)"),o.addColorStop(.4,"rgba(57,68,77,.29)"),o.addColorStop(1,"rgba(65,75,88,0)"),r.fillStyle=o,r.fillRect(0,0,256,256);const a=new $e(new Vt(10,4.3),new jn({map:new Ci(s),transparent:!0,depthWrite:!1,toneMapped:!1}));return a.rotation.x=-Math.PI/2,a.position.set(.35,e+.01,0),i.add(a),a}function B3(i,e,t,n){const s=!rh(),r=new M2({canvas:e,alpha:!0,antialias:!0});r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=Ns,r.toneMapping=qa,r.toneMappingExposure=1.05;const o=new Tu,a=new $t(32,1,.1,180);O3(r,o);let c=!1;rg().catch(X=>console.warn("Click-wheel audio unavailable during startup",X)).finally(()=>{c=!0,M=!0});let l=!1,u;const h=U3(()=>{l=!0,u?.invalidate(),M=!0},X=>p.displayHue(X));o.add(h.model),h.model.traverse(X=>{X instanceof $e&&X.material instanceof fn&&!X.material.transparent&&(X.castShadow=!0,X.receiveShadow=!0)});const d=-5.58;u=y2(h.model),u.mirror.position.y=d,o.add(u.mirror),o.traverse(X=>{X instanceof Xr&&X.layers.enable(1)});let f=!1,g=!1,_=!1;const p=A2(()=>{g=!0,y()});o.add(p.group);const m=k3(o,d,p.theme);a.position.set(0,0,24);let M=!0;const v=matchMedia("(prefers-reduced-motion: reduce)"),x=H2(e,a,h.model,m,p.rotation.value,v,()=>{r.shadowMap.needsUpdate=!0,u.invalidate(),M=!0});e.addEventListener("pointerdown",()=>{e.dataset.pointerFocus=""},!0);const A=()=>{delete e.dataset.pointerFocus};e.addEventListener("blur",A),e.addEventListener("keydown",A),w2(e,a,h,x.stop);const b=new Bu,E=new de;let T=!1;e.addEventListener("pointerdown",X=>{T=X.isPrimary&&X.button===0,E.set(X.clientX,X.clientY)}),e.addEventListener("pointermove",X=>{X.buttons&&E.distanceToSquared({x:X.clientX,y:X.clientY})>36&&(T=!1)}),e.addEventListener("pointercancel",()=>{T=!1}),e.addEventListener("click",X=>{if(!T||Math.hypot(X.clientX-E.x,X.clientY-E.y)>6)return;T=!1;const O=e.getBoundingClientRect(),j=new de(2*(X.clientX-O.left)/O.width-1,1-2*(X.clientY-O.top)/O.height);b.setFromCamera(j,a);const ce=b.intersectObjects(h.model.children.filter(oe=>oe.visible),!1)[0];ce||(p.ripple(j.x,j.y,v.matches),M=!0),ce&&h.holdParts.some(oe=>oe===ce.object)&&h.toggleHold()}),e.onkeydown=X=>{X.key==="ArrowDown"||X.key==="ArrowUp"?(X.preventDefault(),h.step(X.key==="ArrowDown"?1:-1)):X.key==="ArrowLeft"||X.key==="ArrowRight"?(X.preventDefault(),h.skip(X.key==="ArrowLeft"?-1:1)):(X.key==="Escape"||X.key==="Backspace")&&(X.preventDefault(),h.back())};function y(){document.hidden||(m.visible=a.position.y>d,r.render(o,a),_&&g&&l&&c&&!f&&(f=!0,s&&(h.showBootScreen(),Ht("launched","1")),n()))}const S=Array.from(document.querySelectorAll(".swatch[data-finish]")),R={white:0,black:1,u2:2};let I=R[Qt("finish")??"white"]??0,F=I;h.setFinishBlend(I);const L=document.getElementById("edition-year");L&&(L.textContent=I===2?"2006":"2005");for(const X of S)X.setAttribute("aria-pressed",String(R[X.dataset.finish??"white"]===I)),X.onclick=()=>{F=R[X.dataset.finish??"white"]??0,Ht("finish",X.dataset.finish??"white"),L&&(L.textContent=F===2?"2006":"2005");for(const O of S)O.setAttribute("aria-pressed",String(O===X))};const D=a.position.z,U=new ai().setFromObject(h.model),V=U.getSize(new H);new ResizeObserver(()=>{const X=i.clientWidth,O=i.clientHeight;if(!X||!O)return;const j=X/O,ce=ht.clamp(Math.min(X,O)*.045,12,40),oe=i.getBoundingClientRect(),se=document.getElementById("reset-view").getBoundingClientRect().top,Ee=O>=X,We=Ee?document.querySelector(".caption").getBoundingClientRect().bottom-oe.top:0,He=Ee?oe.bottom-se:0,le=Math.min(Math.max(1,X-2*ce)/V.x,Math.max(1,O-We-He-2*ce)/V.y)*.855,ae=D-U.max.z;p.viewportHeight.value=O,p.aspect.value=j,a.aspect=j,a.fov=ht.radToDeg(2*Math.atan(O/(2*le*ae))),a.updateProjectionMatrix();const{gestureCamera:ye}=x;ye.aspect=j,ye.fov=a.fov,ye.updateProjectionMatrix();const N=Math.min(devicePixelRatio,2),re=Math.min(N*1.25,Math.sqrt(3e6/(X*O)));p.pixelRatio.value=re,r.setDrawingBufferSize(X,O,re),_=!0,y()}).observe(i);const Z=.35,G=1e3/30;let B=0,z=0;r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;function ee(X){const O=Math.min((X-z)/1e3,.05);z=X;const j=h.updateCenterPress(O,v.matches),ce=h.updateWheelPress(O,v.matches);if((h.updateHold(O,v.matches)||j||ce)&&(u.invalidate(),r.shadowMap.needsUpdate=!0,M=!0),I!==F){const ie=v.matches?1:O/.55;I+=ht.clamp(F-I,-ie,ie),h.setFinishBlend(I),u.invalidate(),M=!0}x.update(X,O);const oe=t()?1:0,se=p.theme.value!==oe,Ee=M||se||r.shadowMap.needsUpdate,We=!v.matches&&X+.1>=B;v.matches||(p.time.value+=O*Z,p.advance(O));const He=v.matches?1:O/.8;p.theme.value+=ht.clamp(oe-p.theme.value,-He,He),(Ee||We)&&y(),We&&(B+=G,B<=X&&(B=X+G)),M=!1}function ve(){z=performance.now(),B=z,M=!0,r.setAnimationLoop(document.hidden?null:ee)}document.addEventListener("visibilitychange",ve),ve()}const tu=document.getElementById("stage"),z3=document.getElementById("scene"),Es=document.getElementById("startup");function nu(){Es.classList.contains("ready")||(document.querySelector("main").inert=!1,Es.classList.add("ready"),Es.addEventListener("animationend",i=>{i.target===Es&&Es.remove()}))}const Ga=document.getElementById("theme-switch"),_c=window.matchMedia("(prefers-color-scheme: dark)");let ii=Qt("theme-mode")==="manual"?"manual":"system",Nn=ii==="system"?_c.matches:Qt("theme")==="dark";function vc(){document.documentElement.dataset.theme=Nn?"dark":"light",Ga.setAttribute("aria-checked",String(Nn)),Ga.title=ii==="system"?`Following system appearance (${Nn?"dark":"light"}). Click to choose manually.`:"Manual appearance selected. Click to follow system appearance.",document.querySelector('meta[name="theme-color"]')?.setAttribute("content",Nn?"#172744":"#e3e9ef")}vc();Ga.onclick=()=>{ii==="system"?(ii="manual",Nn=!Nn):(ii="system",Nn=_c.matches),vc(),Ht("theme-mode",ii),ii==="manual"&&Ht("theme",Nn?"dark":"light")};_c.addEventListener("change",i=>{ii==="system"&&(Nn=i.matches,vc())});requestAnimationFrame(()=>requestAnimationFrame(()=>{try{B3(tu,z3,()=>Nn,nu)}catch(i){tu.textContent="3D display unavailable · WebGL 2 required",nu(),console.error(i)}}));
