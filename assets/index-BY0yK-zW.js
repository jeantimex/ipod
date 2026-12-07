(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function Ku(){try{for(let i=0;i<localStorage.length;i++)if(localStorage.key(i)?.startsWith("ipod."))return!0}catch{}return!1}function In(i){try{return localStorage.getItem("ipod."+i)}catch{return null}}function rn(i,e){try{localStorage.setItem("ipod."+i,e)}catch{}}const No="182",Ji={ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$u=0,ol=1,Qu=2,Pr=1,eh=2,Er=3,ri=0,Wt=1,Mn=2,Xn=0,Ki=1,ll=2,cl=3,ul=4,th=5,gi=100,nh=101,ih=102,rh=103,sh=104,ah=200,oh=201,lh=202,ch=203,Ia=204,Ua=205,uh=206,hh=207,dh=208,fh=209,ph=210,mh=211,gh=212,_h=213,vh=214,Na=0,Fa=1,Oa=2,Qi=3,Ba=4,ka=5,za=6,Ha=7,Fo=0,xh=1,Mh=2,Dn=0,Wc=1,Xc=2,qc=3,Oo=4,Yc=5,Zc=6,jc=7,Jc=300,Ai=301,er=302,Va=303,Ga=304,Os=306,Wa=1e3,Wn=1001,Xa=1002,Ut=1003,yh=1004,Yr=1005,It=1006,Ws=1007,xi=1008,nn=1009,Kc=1010,$c=1011,Nr=1012,Bo=1013,Un=1014,Sn=1015,Nn=1016,ko=1017,zo=1018,Fr=1020,Qc=35902,eu=35899,tu=1021,nu=1022,An=1023,Zn=1026,Mi=1027,Ho=1028,Vo=1029,tr=1030,Go=1031,Wo=1033,As=33776,bs=33777,Es=33778,ws=33779,qa=35840,Ya=35841,Za=35842,ja=35843,Ja=36196,Ka=37492,$a=37496,Qa=37488,eo=37489,to=37490,no=37491,io=37808,ro=37809,so=37810,ao=37811,oo=37812,lo=37813,co=37814,uo=37815,ho=37816,fo=37817,po=37818,mo=37819,go=37820,_o=37821,vo=36492,xo=36494,Mo=36495,yo=36283,So=36284,Ao=36285,bo=36286,Sh=3200,Xo=0,Ah=1,Pn="",kt="srgb",bi="srgb-linear",Ps="linear",dt="srgb",Pi=7680,hl=519,bh=512,Eh=513,wh=514,qo=515,Th=516,Ch=517,Yo=518,Rh=519,dl=35044,fl="300 es",Ln=2e3,Ls=2001;function iu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){const i=Or("canvas");return i.style.display="block",i}const pl={};function ml(...i){const e="THREE."+i.shift();console.log(e,...i)}function Je(...i){const e="THREE."+i.shift();console.warn(e,...i)}function st(...i){const e="THREE."+i.shift();console.error(e,...i)}function Br(...i){const e=i.join(" ");e in pl||(pl[e]=!0,Je(...i))}function Lh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const Lr=Math.PI/180,kr=180/Math.PI;function Ti(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Zo(i,e){return(i%e+e)%e}function Dh(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ih(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function Uh(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function Nh(i,e=1){return e-Math.abs(Zo(i,e*2)-e)}function Fh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Oh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kh(i,e){return i+Math.random()*(e-i)}function zh(i){return i*(.5-Math.random())}function Hh(i){i!==void 0&&(gl=i);let e=gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vh(i){return i*Lr}function Gh(i){return i*kr}function Wh(i){return(i&i-1)===0&&i!==0}function Xh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yh(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),d=a((e+n)/2),u=s((e-n)/2),h=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*d,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*d,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const mt={DEG2RAD:Lr,RAD2DEG:kr,generateUUID:Ti,clamp:$e,euclideanModulo:Zo,mapLinear:Dh,inverseLerp:Ih,lerp:Dr,damp:Uh,pingpong:Nh,smoothstep:Fh,smootherstep:Oh,randInt:Bh,randFloat:kh,randFloatSpread:zh,seededRandom:Hh,degToRad:Vh,radToDeg:Gh,isPowerOfTwo:Wh,ceilPowerOfTwo:Xh,floorPowerOfTwo:qh,setQuaternionFromProperEuler:Yh,normalize:Vt,denormalize:Zi};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jn{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],d=n[r+2],u=n[r+3],h=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o>=1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==h||c!==f||d!==g){let m=l*h+c*f+d*g+u*v;m<0&&(h=-h,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){const b=Math.acos(m),_=Math.sin(b);p=Math.sin(p*b)/_,o=Math.sin(o*b)/_,l=l*p+h*o,c=c*p+f*o,d=d*p+g*o,u=u*p+v*o}else{l=l*p+h*o,c=c*p+f*o,d=d*p+g*o,u=u*p+v*o;const b=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=b,c*=b,d*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],u=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+d*u+l*f-c*h,e[t+1]=l*g+d*h+c*u-o*f,e[t+2]=c*g+d*f+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),u=o(s/2),h=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-r*o,this._w=a*d-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,n=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),d=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-s*u,this.z=r+l*u+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xs.copy(this).projectOnVector(e),this.sub(Xs)}reflect(e){return this.sub(Xs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xs=new V,_l=new jn;class Qe{constructor(e,t,n,r,s,a,o,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],v=r[0],m=r[3],p=r[6],b=r[1],_=r[4],x=r[7],M=r[2],y=r[5],w=r[8];return s[0]=a*v+o*b+l*M,s[3]=a*m+o*_+l*y,s[6]=a*p+o*x+l*w,s[1]=c*v+d*b+u*M,s[4]=c*m+d*_+u*y,s[7]=c*p+d*x+u*w,s[2]=h*v+f*b+g*M,s[5]=h*m+f*_+g*y,s[8]=h*p+f*x+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*s*d+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*s,f=c*s-a*l,g=t*u+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(r*c-d*n)*v,e[2]=(o*n-r*a)*v,e[3]=h*v,e[4]=(d*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qs.makeScale(e,t)),this}rotate(e){return this.premultiply(qs.makeRotation(-e)),this}translate(e,t){return this.premultiply(qs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qs=new Qe,vl=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zh(){const i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=qn(r.r),r.g=qn(r.g),r.b=qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pn?Ps:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Br("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Br("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}const at=Zh();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class jh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=Or("canvas")),Li.width=e.width,Li.height=e.height;const r=Li.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jh=0;class jo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ys(r[a].image)):s.push(Ys(r[a]))}else s=Ys(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ys(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Kh=0;const Zs=new V;class Nt extends wi{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=Wn,r=Wn,s=It,a=xi,o=An,l=nn,c=Nt.DEFAULT_ANISOTROPY,d=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Ti(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zs).x}get height(){return this.source.getSize(Zs).y}get depth(){return this.source.getSize(Zs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Jc;Nt.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,n=0,r=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,x=(f+1)/2,M=(p+1)/2,y=(d+h)/4,w=(u+v)/4,R=(g+m)/4;return _>x&&_>M?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=y/n,s=w/n):x>M?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=y/r,s=R/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=w/s,r=R/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(h-d)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $h extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Nt(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new jo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends $h{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ru extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qh extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(s,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),jr.subVectors(this.max,cr),Di.subVectors(e.a,cr),Ii.subVectors(e.b,cr),Ui.subVectors(e.c,cr),Jn.subVectors(Ii,Di),Kn.subVectors(Ui,Ii),ui.subVectors(Di,Ui);let t=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-ui.z,ui.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,ui.z,0,-ui.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-ui.y,ui.x,0];return!js(t,Di,Ii,Ui,jr)||(t=[1,0,0,0,1,0,0,0,1],!js(t,Di,Ii,Ui,jr))?!1:(Jr.crossVectors(Jn,Kn),t=[Jr.x,Jr.y,Jr.z],js(t,Di,Ii,Ui,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new V,new V,new V,new V,new V,new V,new V,new V],mn=new V,Zr=new ai,Di=new V,Ii=new V,Ui=new V,Jn=new V,Kn=new V,ui=new V,cr=new V,jr=new V,Jr=new V,hi=new V;function js(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){hi.fromArray(i,s);const o=r.x*Math.abs(hi.x)+r.y*Math.abs(hi.y)+r.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),d=n.dot(hi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const ed=new ai,ur=new V,Js=new V;class rr{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ed.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);const t=ur.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ur,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Js.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Js)),this.expandByPoint(ur.copy(e.center).sub(Js))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const zn=new V,Ks=new V,Kr=new V,$n=new V,$s=new V,$r=new V,Qs=new V;class Xr{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ks.copy(e).add(t).multiplyScalar(.5),Kr.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(Ks);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Kr),o=$n.dot(this.direction),l=-$n.dot(Kr),c=$n.lengthSq(),d=Math.abs(1-a*a);let u,h,f,g;if(d>0)if(u=a*l-o,h=a*o-l,g=s*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ks).addScaledVector(Kr,h),f}intersectSphere(e,t){zn.subVectors(e.center,this.origin);const n=zn.dot(this.direction),r=zn.dot(zn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,r,s){$s.subVectors(t,e),$r.subVectors(n,e),Qs.crossVectors($s,$r);let a=this.direction.dot(Qs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,e);const l=o*this.direction.dot($r.crossVectors($n,$r));if(l<0)return null;const c=o*this.direction.dot($s.cross($n));if(c<0||l+c>a)return null;const d=-o*$n.dot(Qs);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,n,r,s,a,o,l,c,d,u,h,f,g,v,m){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,d,u,h,f,g,v,m)}set(e,t,n,r,s,a,o,l,c,d,u,h,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Ni.setFromMatrixColumn(e,0).length(),s=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=a*d,f=a*u,g=o*d,v=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,f=l*u,g=c*d,v=c*u;t[0]=h+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,f=l*u,g=c*d,v=c*u;t[0]=h-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,f=a*u,g=o*d,v=o*u;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*d,t[4]=v-h*u,t[8]=g*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*u+g,t[10]=h-v*u}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+v,t[5]=a*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(td,e,nd)}lookAt(e,t,n){const r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Qn.crossVectors(n,en),Qn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Qn.crossVectors(n,en)),Qn.normalize(),Qr.crossVectors(en,Qn),r[0]=Qn.x,r[4]=Qr.x,r[8]=en.x,r[1]=Qn.y,r[5]=Qr.y,r[9]=en.y,r[2]=Qn.z,r[6]=Qr.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],_=n[7],x=n[11],M=n[15],y=r[0],w=r[4],R=r[8],S=r[12],A=r[1],T=r[5],I=r[9],B=r[13],k=r[2],U=r[6],O=r[10],H=r[14],G=r[3],q=r[7],N=r[11],P=r[15];return s[0]=a*y+o*A+l*k+c*G,s[4]=a*w+o*T+l*U+c*q,s[8]=a*R+o*I+l*O+c*N,s[12]=a*S+o*B+l*H+c*P,s[1]=d*y+u*A+h*k+f*G,s[5]=d*w+u*T+h*U+f*q,s[9]=d*R+u*I+h*O+f*N,s[13]=d*S+u*B+h*H+f*P,s[2]=g*y+v*A+m*k+p*G,s[6]=g*w+v*T+m*U+p*q,s[10]=g*R+v*I+m*O+p*N,s[14]=g*S+v*B+m*H+p*P,s[3]=b*y+_*A+x*k+M*G,s[7]=b*w+_*T+x*U+M*q,s[11]=b*R+_*I+x*O+M*N,s[15]=b*S+_*B+x*H+M*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],b=l*f-c*h,_=o*f-c*u,x=o*h-l*u,M=a*f-c*d,y=a*h-l*d,w=a*u-o*d;return t*(v*b-m*_+p*x)-n*(g*b-m*M+p*y)+r*(g*_-v*M+p*w)-s*(g*x-v*y+m*w)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=u*m*c-v*h*c+v*l*f-o*m*f-u*l*p+o*h*p,_=g*h*c-d*m*c-g*l*f+a*m*f+d*l*p-a*h*p,x=d*v*c-g*u*c+g*o*f-a*v*f-d*o*p+a*u*p,M=g*u*l-d*v*l-g*o*h+a*v*h+d*o*m-a*u*m,y=t*b+n*_+r*x+s*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return e[0]=b*w,e[1]=(v*h*s-u*m*s-v*r*f+n*m*f+u*r*p-n*h*p)*w,e[2]=(o*m*s-v*l*s+v*r*c-n*m*c-o*r*p+n*l*p)*w,e[3]=(u*l*s-o*h*s-u*r*c+n*h*c+o*r*f-n*l*f)*w,e[4]=_*w,e[5]=(d*m*s-g*h*s+g*r*f-t*m*f-d*r*p+t*h*p)*w,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*w,e[7]=(a*h*s-d*l*s+d*r*c-t*h*c-a*r*f+t*l*f)*w,e[8]=x*w,e[9]=(g*u*s-d*v*s-g*n*f+t*v*f+d*n*p-t*u*p)*w,e[10]=(a*v*s-g*o*s+g*n*c-t*v*c-a*n*p+t*o*p)*w,e[11]=(d*o*s-a*u*s-d*n*c+t*u*c+a*n*f-t*o*f)*w,e[12]=M*w,e[13]=(d*v*r-g*u*r+g*n*h-t*v*h-d*n*m+t*u*m)*w,e[14]=(g*o*r-a*v*r-g*n*l+t*v*l+a*n*m-t*o*m)*w,e[15]=(a*u*r-d*o*r+d*n*l-t*u*l-a*n*h+t*o*h)*w,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,u=o+o,h=s*c,f=s*d,g=s*u,v=a*d,m=a*u,p=o*u,b=l*c,_=l*d,x=l*u,M=n.x,y=n.y,w=n.z;return r[0]=(1-(v+p))*M,r[1]=(f+x)*M,r[2]=(g-_)*M,r[3]=0,r[4]=(f-x)*y,r[5]=(1-(h+p))*y,r[6]=(m+b)*y,r[7]=0,r[8]=(g+_)*w,r[9]=(m-b)*w,r[10]=(1-(h+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;if(e.x=r[12],e.y=r[13],e.z=r[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let s=Ni.set(r[0],r[1],r[2]).length();const a=Ni.set(r[4],r[5],r[6]).length(),o=Ni.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),gn.copy(this);const c=1/s,d=1/a,u=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=d,gn.elements[5]*=d,gn.elements[6]*=d,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Ln,l=!1){const c=this.elements,d=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===Ln)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Ls)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Ln,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===Ln)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Ls)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new V,gn=new it,td=new V(0,0,0),nd=new V(1,1,1),Qn=new V,Qr=new V,en=new V,Ml=new it,yl=new jn;class sn{constructor(e=0,t=0,n=0,r=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yl.setFromEuler(this),this.setFromQuaternion(yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class Jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let id=0;const Sl=new V,Fi=new jn,Hn=new it,es=new V,hr=new V,rd=new V,sd=new jn,Al=new V(1,0,0),bl=new V(0,1,0),El=new V(0,0,1),wl={type:"added"},ad={type:"removed"},Oi={type:"childadded",child:null},ea={type:"childremoved",child:null};class Rt extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new V,t=new sn,n=new jn,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new Qe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Al,e)}rotateY(e){return this.rotateOnAxis(bl,e)}rotateZ(e){return this.rotateOnAxis(El,e)}translateOnAxis(e,t){return Sl.copy(e).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Al,e)}translateY(e){return this.translateOnAxis(bl,e)}translateZ(e){return this.translateOnAxis(El,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?es.copy(e):es.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(hr,es,this.up):Hn.lookAt(es,hr,this.up),this.quaternion.setFromRotationMatrix(Hn),r&&(Hn.extractRotation(r.matrixWorld),Fi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ad),ea.child=e,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Rt.DEFAULT_UP=new V(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new V,Vn=new V,ta=new V,Gn=new V,Bi=new V,ki=new V,Tl=new V,na=new V,ia=new V,ra=new V,sa=new xt,aa=new xt,oa=new xt;class yn{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_n.subVectors(e,t),r.cross(_n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){_n.subVectors(r,t),Vn.subVectors(n,t),ta.subVectors(e,t);const a=_n.dot(_n),o=_n.dot(Vn),l=_n.dot(ta),c=Vn.dot(Vn),d=Vn.dot(ta),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const h=1/u,f=(c*l-o*d)*h,g=(a*d-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return sa.setScalar(0),aa.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,s.x),a.addScaledVector(aa,s.y),a.addScaledVector(oa,s.z),a}static isFrontFacing(e,t,n,r){return _n.subVectors(n,t),Vn.subVectors(e,t),_n.cross(Vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),_n.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Bi.subVectors(r,n),ki.subVectors(s,n),na.subVectors(e,n);const l=Bi.dot(na),c=ki.dot(na);if(l<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);const d=Bi.dot(ia),u=ki.dot(ia);if(d>=0&&u<=d)return t.copy(r);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Bi,a);ra.subVectors(e,s);const f=Bi.dot(ra),g=ki.dot(ra);if(g>=0&&f<=g)return t.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ki,o);const m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return Tl.subVectors(s,r),o=(u-d)/(u-d+(f-g)),t.copy(r).addScaledVector(Tl,o);const p=1/(m+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ts={h:0,s:0,l:0};function la(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=at.workingColorSpace){if(e=Zo(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=la(a,s,e+1/3),this.g=la(a,s,e),this.b=la(a,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=kt){function n(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return at.workingToColorSpace(Ot.copy(this),e),Math.round($e(Ot.r*255,0,255))*65536+Math.round($e(Ot.g*255,0,255))*256+Math.round($e(Ot.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Ot.copy(this),t);const n=Ot.r,r=Ot.g,s=Ot.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=kt){at.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,r=Ot.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(ts);const n=Dr(ei.h,ts.h,t),r=Dr(ei.s,ts.s,t),s=Dr(ei.l,ts.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Xe;Xe.NAMES=su;let od=0;class Ci extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Ki,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Ua,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class si extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new V,ns=new ae;let ld=0;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix3(e),this.setXY(t,ns.x,ns.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}}class au extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ou extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let cd=0;const cn=new it,ca=new Rt,zi=new V,tn=new ai,dr=new ai,Dt=new V;class wt extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?ou:au)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return ca.lookAt(e),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(tn.min,dr.min),tn.expandByPoint(Dt),Dt.addVectors(tn.max,dr.max),tn.expandByPoint(Dt)):(tn.expandByPoint(dr.min),tn.expandByPoint(dr.max))}tn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Dt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Dt.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(e,c),Dt.add(zi)),r=Math.max(r,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new V,l[R]=new V;const c=new V,d=new V,u=new V,h=new ae,f=new ae,g=new ae,v=new V,m=new V;function p(R,S,A){c.fromBufferAttribute(n,R),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,A),h.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,A),d.sub(c),u.sub(c),f.sub(h),g.sub(h);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(T),o[R].add(v),o[S].add(v),o[A].add(v),l[R].add(m),l[S].add(m),l[A].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,S=b.length;R<S;++R){const A=b[R],T=A.start,I=A.count;for(let B=T,k=T+I;B<k;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const _=new V,x=new V,M=new V,y=new V;function w(R){M.fromBufferAttribute(r,R),y.copy(M);const S=o[R];_.copy(S),_.sub(M.multiplyScalar(M.dot(S))).normalize(),x.crossVectors(y,S);const T=x.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,T)}for(let R=0,S=b.length;R<S;++R){const A=b[R],T=A.start,I=A.count;for(let B=T,k=T+I;B<k;B+=3)w(e.getX(B+0)),w(e.getX(B+1)),w(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,d=new V,u=new V;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let p=0;p<d;p++)h[g++]=c[f++]}return new fn(h,d,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],u=s[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cl=new it,di=new Xr,is=new rr,Rl=new V,rs=new V,ss=new V,as=new V,ua=new V,os=new V,Pl=new V,ls=new V;class Ke extends Rt{constructor(e=new wt,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){os.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],u=s[l];d!==0&&(ua.fromBufferAttribute(u,e),a?os.addScaledVector(ua,d):os.addScaledVector(ua.sub(t),d))}t.add(os)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(s),di.copy(e.ray).recast(e.near),!(is.containsPoint(di.origin)===!1&&(di.intersectSphere(is,Rl)===null||di.origin.distanceToSquared(Rl)>(e.far-e.near)**2))&&(Cl.copy(s).invert(),di.copy(e.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,M=_;x<M;x+=3){const y=o.getX(x),w=o.getX(x+1),R=o.getX(x+2);r=cs(this,p,e,n,c,d,u,y,w,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);r=cs(this,a,e,n,c,d,u,b,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,M=_;x<M;x+=3){const y=x,w=x+1,R=x+2;r=cs(this,p,e,n,c,d,u,y,w,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=m,_=m+1,x=m+2;r=cs(this,a,e,n,c,d,u,b,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function ud(i,e,t,n,r,s,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ri,o),l===null)return null;ls.copy(o),ls.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ls);return c<t.near||c>t.far?null:{distance:c,point:ls.clone(),object:i}}function cs(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,rs),i.getVertexPosition(l,ss),i.getVertexPosition(c,as);const d=ud(i,e,t,n,rs,ss,as,Pl);if(d){const u=new V;yn.getBarycoord(Pl,rs,ss,as,u),r&&(d.uv=yn.getInterpolatedAttribute(r,o,l,c,u,new ae)),s&&(d.uv1=yn.getInterpolatedAttribute(s,o,l,c,u,new ae)),a&&(d.normal=yn.getInterpolatedAttribute(a,o,l,c,u,new V),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new V,materialIndex:0};yn.getNormal(rs,ss,as,h.normal),d.face=h,d.barycoord=u}return d}class oi extends wt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(u,2));function g(v,m,p,b,_,x,M,y,w,R,S){const A=x/w,T=M/R,I=x/2,B=M/2,k=y/2,U=w+1,O=R+1;let H=0,G=0;const q=new V;for(let N=0;N<O;N++){const P=N*T-B;for(let z=0;z<U;z++){const W=z*A-I;q[v]=W*b,q[m]=P*_,q[p]=k,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=y>0?1:-1,d.push(q.x,q.y,q.z),u.push(z/w),u.push(1-N/R),H+=1}}for(let N=0;N<R;N++)for(let P=0;P<w;P++){const z=h+P+U*N,W=h+P+U*(N+1),ce=h+(P+1)+U*(N+1),Se=h+(P+1)+U*N;l.push(z,W,Se),l.push(W,ce,Se),G+=6}o.addGroup(f,G,S),f+=G,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function nr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Gt(i){const e={};for(let t=0;t<i.length;t++){const n=nr(i[t]);for(const r in n)e[r]=n[r]}return e}function hd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const cu={clone:nr,merge:Gt};var dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class uu extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new V,Ll=new ae,Dl=new ae;class Kt extends uu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Ll,Dl),t.subVectors(Dl,Ll)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hi=-90,Vi=1;class pd extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kt(Hi,Vi,e,t);r.layers=this.layers,this.add(r);const s=new Kt(Hi,Vi,e,t);s.layers=this.layers,this.add(s);const a=new Kt(Hi,Vi,e,t);a.layers=this.layers,this.add(a);const o=new Kt(Hi,Vi,e,t);o.layers=this.layers,this.add(o);const l=new Kt(Hi,Vi,e,t);l.layers=this.layers,this.add(l);const c=new Kt(Hi,Vi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hu extends Nt{constructor(e=[],t=Ai,n,r,s,a,o,l,c,d){super(e,t,n,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class du extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oi(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Xn});s.uniforms.tEquirect.value=t;const a=new Ke(r,s),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=It),new pd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class ni extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const md={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class fu extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ko extends Nt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ut,d=Ut,u,h){super(null,a,o,l,c,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends fn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gi=new it,Ul=new it,us=[],Nl=new ai,gd=new it,fr=new Ke,pr=new rr;class pu extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,gd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),Nl.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Nl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),pr.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Gi),Ul.multiplyMatrices(n,Gi),fr.matrixWorld=Ul,fr.raycast(e,us);for(let a=0,o=us.length;a<o;a++){const l=us[a];l.instanceId=s,l.object=this,t.push(l)}us.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ko(new Float32Array(r*this.count),r,this.count,Ho,Sn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const da=new V,_d=new V,vd=new Qe;class Cn{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=da.subVectors(n,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(da),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vd.getNormalMatrix(e),r=this.coplanarPoint(da).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new rr,xd=new ae(.5,.5),hs=new V;class $o{constructor(e=new Cn,t=new Cn,n=new Cn,r=new Cn,s=new Cn,a=new Cn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],u=s[5],h=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],b=s[12],_=s[13],x=s[14],M=s[15];if(r[0].setComponents(c-a,f-d,p-g,M-b).normalize(),r[1].setComponents(c+a,f+d,p+g,M+b).normalize(),r[2].setComponents(c+o,f+u,p+v,M+_).normalize(),r[3].setComponents(c-o,f-u,p-v,M-_).normalize(),n)r[4].setComponents(l,h,m,x).normalize(),r[5].setComponents(c-l,f-h,p-m,M-x).normalize();else if(r[4].setComponents(c-l,f-h,p-m,M-x).normalize(),t===Ln)r[5].setComponents(c+l,f+h,p+m,M+x).normalize();else if(t===Ls)r[5].setComponents(l,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=xd.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(hs.x=r.normal.x>0?e.max.x:e.min.x,hs.y=r.normal.y>0?e.max.y:e.min.y,hs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Md extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fl=new it,Eo=new Xr,ds=new rr,fs=new V;class yd extends Rt{constructor(e=new wt,t=new Md){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(r),ds.radius+=s,e.ray.intersectsSphere(ds)===!1)return;Fl.copy(r).invert(),Eo.copy(e.ray).applyMatrix4(Fl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,v=f;g<v;g++){const m=c.getX(g);fs.fromBufferAttribute(u,m),Ol(fs,m,l,r,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=h,v=f;g<v;g++)fs.fromBufferAttribute(u,g),Ol(fs,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ol(i,e,t,n,r,s,a){const o=Eo.distanceSqToPoint(i);if(o<t){const l=new V;Eo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class sr extends Nt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zr extends Nt{constructor(e,t,n=Un,r,s,a,o=Ut,l=Ut,c,d=Zn,u=1){if(d!==Zn&&d!==Mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,r,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sd extends zr{constructor(e,t=Un,n=Ai,r,s,a=Ut,o=Ut,l,c=Zn){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mu extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qo extends wt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],u=[],h=[],f=[];let g=0;const v=[],m=n/2;let p=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(f,2));function b(){const x=new V,M=new V;let y=0;const w=(t-e)/n;for(let R=0;R<=s;R++){const S=[],A=R/s,T=A*(t-e)+e;for(let I=0;I<=r;I++){const B=I/r,k=B*l+o,U=Math.sin(k),O=Math.cos(k);M.x=T*U,M.y=-A*n+m,M.z=T*O,u.push(M.x,M.y,M.z),x.set(U,w,O).normalize(),h.push(x.x,x.y,x.z),f.push(B,1-A),S.push(g++)}v.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){const A=v[S][R],T=v[S+1][R],I=v[S+1][R+1],B=v[S][R+1];(e>0||S!==0)&&(d.push(A,T,B),y+=3),(t>0||S!==s-1)&&(d.push(T,I,B),y+=3)}c.addGroup(p,y,0),p+=y}function _(x){const M=g,y=new ae,w=new V;let R=0;const S=x===!0?e:t,A=x===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),g++;const T=g;for(let I=0;I<=r;I++){const k=I/r*l+o,U=Math.cos(k),O=Math.sin(k);w.x=S*O,w.y=m*A,w.z=S*U,u.push(w.x,w.y,w.z),h.push(0,A,0),y.x=U*.5+.5,y.y=O*.5*A+.5,f.push(y.x,y.y),g++}for(let I=0;I<r;I++){const B=M+I,k=T+I;x===!0?d.push(k,k+1,B):d.push(k+1,k,B),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const d=n[r],h=n[r+1]-d,f=(a-d)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ae:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new V,r=[],s=[],a=[],o=new V,l=new it;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new V)}s[0]=new V,a[0]=new V;let c=Number.MAX_VALUE;const d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos($e(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos($e(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class el extends Fn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ad extends el{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function tl(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,d,u){let h=(a-s)/c-(o-s)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+u)+(l-o)/u;h*=d,f*=d,r(a,o,h,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const ps=new V,fa=new tl,pa=new tl,ma=new tl;class gu extends Fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,d;this.closed||o>0?c=r[(o-1)%s]:(ps.subVectors(r[0],r[1]).add(r[0]),c=ps);const u=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?d=r[(o+2)%s]:(ps.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=ps),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fa.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,v,m),pa.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,v,m),ma.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),pa.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),ma.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(fa.calc(l),pa.calc(l),ma.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bl(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function bd(i,e){const t=1-i;return t*t*e}function Ed(i,e){return 2*(1-i)*i*e}function wd(i,e){return i*i*e}function Ir(i,e,t,n){return bd(i,e)+Ed(i,t)+wd(i,n)}function Td(i,e){const t=1-i;return t*t*t*e}function Cd(i,e){const t=1-i;return 3*t*t*i*e}function Rd(i,e){return 3*(1-i)*i*i*e}function Pd(i,e){return i*i*i*e}function Ur(i,e,t,n,r){return Td(i,e)+Cd(i,t)+Rd(i,n)+Pd(i,r)}class _u extends Fn{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ur(e,r.x,s.x,a.x,o.x),Ur(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ld extends Fn{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ur(e,r.x,s.x,a.x,o.x),Ur(e,r.y,s.y,a.y,o.y),Ur(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vu extends Fn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends Fn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends Fn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ir(e,r.x,s.x,a.x),Ir(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Id extends Fn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ir(e,r.x,s.x,a.x),Ir(e,r.y,s.y,a.y),Ir(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mu extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],d=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Bl(o,l.x,c.x,d.x,u.x),Bl(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ae().fromArray(r))}return this}}var wo=Object.freeze({__proto__:null,ArcCurve:Ad,CatmullRomCurve3:gu,CubicBezierCurve:_u,CubicBezierCurve3:Ld,EllipseCurve:el,LineCurve:vu,LineCurve3:Dd,QuadraticBezierCurve:xu,QuadraticBezierCurve3:Id,SplineCurve:Mu});class Ud extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new wo[r.type]().fromJSON(r))}return this}}class To extends Ud{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new vu(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new xu(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new _u(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Mu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new el(e,t,n,r,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Hr extends To{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new To().fromJSON(r))}return this}}function Nd(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=yu(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=zd(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let d=o,u=l;for(let h=t;h<r;h+=t){const f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>d&&(d=f),g>u&&(u=g)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return Vr(s,a,t,o,l,c,0),a}function yu(i,e,t,n,r){let s;if(r===Kd(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=kl(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=kl(a/n|0,i[a],i[a+1],s);return s&&ir(s,s.next)&&(Wr(s),s=s.next),s}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ir(t,t.next)||yt(t.prev,t,t.next)===0)){if(Wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Xd(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Od(i,n,r,s):Fd(i)){e.push(l.i,i.i,c.i),Wr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Bd(Ei(i),e),Vr(i,e,t,n,r,s,2)):a===2&&kd(i,e,t,n,r,s):Vr(Ei(i),e,t,n,r,s,1);break}}}function Fd(i){const e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(r,s,a),u=Math.min(o,l,c),h=Math.max(r,s,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&wr(r,o,s,l,a,c,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Od(i,e,t,n){const r=i.prev,s=i,a=i.next;if(yt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,d=r.y,u=s.y,h=a.y,f=Math.min(o,l,c),g=Math.min(d,u,h),v=Math.max(o,l,c),m=Math.max(d,u,h),p=Co(f,g,e,t,n),b=Co(v,m,e,t,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=b;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&wr(o,d,l,u,c,h,_.x,_.y)&&yt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&wr(o,d,l,u,c,h,x.x,x.y)&&yt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&wr(o,d,l,u,c,h,_.x,_.y)&&yt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&wr(o,d,l,u,c,h,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Bd(i,e){let t=i;do{const n=t.prev,r=t.next.next;!ir(n,r)&&Au(n,t,t.next,r)&&Gr(n,r)&&Gr(r,n)&&(e.push(n.i,t.i,r.i),Wr(t),Wr(t.next),t=i=r),t=t.next}while(t!==i);return Ei(t)}function kd(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zd(a,o)){let l=bu(a,o);a=Ei(a,a.next),l=Ei(l,l.next),Vr(a,e,t,n,r,s,0),Vr(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function zd(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=yu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Yd(c))}r.sort(Hd);for(let s=0;s<r.length;s++)t=Vd(r[s],t);return t}function Hd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Vd(i,e){const t=Gd(i,e);if(!t)return e;const n=bu(t,i);return Ei(n,n.next),Ei(t,t.next)}function Gd(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(ir(i,t))return t;do{if(ir(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Su(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);Gr(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Wd(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Wd(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function Xd(i,e,t,n){let r=i;do r.z===0&&(r.z=Co(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,qd(r)}function qd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Co(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Su(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function wr(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Su(i,e,t,n,r,s,a,o)}function Zd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jd(i,e)&&(Gr(i,e)&&Gr(e,i)&&Jd(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||ir(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ir(i,e){return i.x===e.x&&i.y===e.y}function Au(i,e,t,n){const r=gs(yt(i,e,t)),s=gs(yt(i,e,n)),a=gs(yt(t,n,i)),o=gs(yt(t,n,e));return!!(r!==s&&a!==o||r===0&&ms(i,t,e)||s===0&&ms(i,n,e)||a===0&&ms(t,i,n)||o===0&&ms(t,e,n))}function ms(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gs(i){return i>0?1:i<0?-1:0}function jd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Au(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gr(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function Jd(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bu(i,e){const t=Ro(i.i,i.x,i.y),n=Ro(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function kl(i,e,t,n){const r=Ro(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ro(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kd(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class $d{static triangulate(e,t,n=2){return Nd(e,t,n)}}class dn{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return dn.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];zl(e),Hl(n,e);let a=e.length;t.forEach(zl);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Hl(n,t[l]);const o=$d.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function zl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ds extends wt{constructor(e=new Hr([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new rt(r,3)),this.setAttribute("uv",new rt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Qd;let _,x=!1,M,y,w,R;if(p){_=p.getSpacedPoints(d),x=!0,h=!1;const re=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(d,re),y=new V,w=new V,R=new V}h||(m=0,f=0,g=0,v=0);const S=o.extractPoints(c);let A=S.shape;const T=S.holes;if(!dn.isClockWise(A)){A=A.reverse();for(let re=0,ue=T.length;re<ue;re++){const Z=T[re];dn.isClockWise(Z)&&(T[re]=Z.reverse())}}function B(re){const Z=10000000000000001e-36;let he=re[0];for(let D=1;D<=re.length;D++){const oe=D%re.length,ne=re[oe],Oe=ne.x-he.x,ve=ne.y-he.y,L=Oe*Oe+ve*ve,E=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(he.x),Math.abs(he.y)),F=Z*E*E;if(L<=F){re.splice(oe,1),D--;continue}he=ne}}B(A),T.forEach(B);const k=T.length,U=A;for(let re=0;re<k;re++){const ue=T[re];A=A.concat(ue)}function O(re,ue,Z){return ue||st("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ue,Z)}const H=A.length;function G(re,ue,Z){let he,D,oe;const ne=re.x-ue.x,Oe=re.y-ue.y,ve=Z.x-re.x,L=Z.y-re.y,E=ne*ne+Oe*Oe,F=ne*L-Oe*ve;if(Math.abs(F)>Number.EPSILON){const Q=Math.sqrt(E),le=Math.sqrt(ve*ve+L*L),te=ue.x-Oe/Q,Ie=ue.y+ne/Q,_e=Z.x-L/le,pe=Z.y+ve/le,ze=((_e-te)*L-(pe-Ie)*ve)/(ne*L-Oe*ve);he=te+ne*ze-re.x,D=Ie+Oe*ze-re.y;const de=he*he+D*D;if(de<=2)return new ae(he,D);oe=Math.sqrt(de/2)}else{let Q=!1;ne>Number.EPSILON?ve>Number.EPSILON&&(Q=!0):ne<-Number.EPSILON?ve<-Number.EPSILON&&(Q=!0):Math.sign(Oe)===Math.sign(L)&&(Q=!0),Q?(he=-Oe,D=ne,oe=Math.sqrt(E)):(he=ne,D=Oe,oe=Math.sqrt(E/2))}return new ae(he/oe,D/oe)}const q=[];for(let re=0,ue=U.length,Z=ue-1,he=re+1;re<ue;re++,Z++,he++)Z===ue&&(Z=0),he===ue&&(he=0),q[re]=G(U[re],U[Z],U[he]);const N=[];let P,z=q.concat();for(let re=0,ue=k;re<ue;re++){const Z=T[re];P=[];for(let he=0,D=Z.length,oe=D-1,ne=he+1;he<D;he++,oe++,ne++)oe===D&&(oe=0),ne===D&&(ne=0),P[he]=G(Z[he],Z[oe],Z[ne]);N.push(P),z=z.concat(P)}let W;if(m===0)W=dn.triangulateShape(U,T);else{const re=[],ue=[];for(let Z=0;Z<m;Z++){const he=Z/m,D=f*Math.cos(he*Math.PI/2),oe=g*Math.sin(he*Math.PI/2)+v;for(let ne=0,Oe=U.length;ne<Oe;ne++){const ve=O(U[ne],q[ne],oe);Ne(ve.x,ve.y,-D),he===0&&re.push(ve)}for(let ne=0,Oe=k;ne<Oe;ne++){const ve=T[ne];P=N[ne];const L=[];for(let E=0,F=ve.length;E<F;E++){const Q=O(ve[E],P[E],oe);Ne(Q.x,Q.y,-D),he===0&&L.push(Q)}he===0&&ue.push(L)}}W=dn.triangulateShape(re,ue)}const ce=W.length,Se=g+v;for(let re=0;re<H;re++){const ue=h?O(A[re],z[re],Se):A[re];x?(w.copy(M.normals[0]).multiplyScalar(ue.x),y.copy(M.binormals[0]).multiplyScalar(ue.y),R.copy(_[0]).add(w).add(y),Ne(R.x,R.y,R.z)):Ne(ue.x,ue.y,0)}for(let re=1;re<=d;re++)for(let ue=0;ue<H;ue++){const Z=h?O(A[ue],z[ue],Se):A[ue];x?(w.copy(M.normals[re]).multiplyScalar(Z.x),y.copy(M.binormals[re]).multiplyScalar(Z.y),R.copy(_[re]).add(w).add(y),Ne(R.x,R.y,R.z)):Ne(Z.x,Z.y,u/d*re)}for(let re=m-1;re>=0;re--){const ue=re/m,Z=f*Math.cos(ue*Math.PI/2),he=g*Math.sin(ue*Math.PI/2)+v;for(let D=0,oe=U.length;D<oe;D++){const ne=O(U[D],q[D],he);Ne(ne.x,ne.y,u+Z)}for(let D=0,oe=T.length;D<oe;D++){const ne=T[D];P=N[D];for(let Oe=0,ve=ne.length;Oe<ve;Oe++){const L=O(ne[Oe],P[Oe],he);x?Ne(L.x,L.y+_[d-1].y,_[d-1].x+Z):Ne(L.x,L.y,u+Z)}}}K(),ie();function K(){const re=r.length/3;if(h){let ue=0,Z=H*ue;for(let he=0;he<ce;he++){const D=W[he];we(D[2]+Z,D[1]+Z,D[0]+Z)}ue=d+m*2,Z=H*ue;for(let he=0;he<ce;he++){const D=W[he];we(D[0]+Z,D[1]+Z,D[2]+Z)}}else{for(let ue=0;ue<ce;ue++){const Z=W[ue];we(Z[2],Z[1],Z[0])}for(let ue=0;ue<ce;ue++){const Z=W[ue];we(Z[0]+H*d,Z[1]+H*d,Z[2]+H*d)}}n.addGroup(re,r.length/3-re,0)}function ie(){const re=r.length/3;let ue=0;be(U,ue),ue+=U.length;for(let Z=0,he=T.length;Z<he;Z++){const D=T[Z];be(D,ue),ue+=D.length}n.addGroup(re,r.length/3-re,1)}function be(re,ue){let Z=re.length;for(;--Z>=0;){const he=Z;let D=Z-1;D<0&&(D=re.length-1);for(let oe=0,ne=d+m*2;oe<ne;oe++){const Oe=H*oe,ve=H*(oe+1),L=ue+he+Oe,E=ue+D+Oe,F=ue+D+ve,Q=ue+he+ve;Be(L,E,F,Q)}}}function Ne(re,ue,Z){l.push(re),l.push(ue),l.push(Z)}function we(re,ue,Z){He(re),He(ue),He(Z);const he=r.length/3,D=b.generateTopUV(n,r,he-3,he-2,he-1);We(D[0]),We(D[1]),We(D[2])}function Be(re,ue,Z,he){He(re),He(ue),He(he),He(ue),He(Z),He(he);const D=r.length/3,oe=b.generateSideWallUV(n,r,D-6,D-3,D-2,D-1);We(oe[0]),We(oe[1]),We(oe[3]),We(oe[1]),We(oe[2]),We(oe[3])}function He(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function We(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ef(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new wo[r.type]().fromJSON(r)),new Ds(n,e.options)}}const Qd={generateTopUV:function(i,e,t,n,r){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],d=e[r*3+1];return[new ae(s,a),new ae(o,l),new ae(c,d)]},generateSideWallUV:function(i,e,t,n,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[r*3],f=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-u),new ae(h,1-g),new ae(v,1-p)]:[new ae(o,1-l),new ae(d,1-u),new ae(f,1-g),new ae(m,1-p)]}};function ef(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Is extends wt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=$e(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],d=1/t,u=new V,h=new ae,f=new V,g=new V,v=new V;let m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let b=0;b<=t;b++){const _=n+b*d*r,x=Math.sin(_),M=Math.cos(_);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*x,u.y=e[y].y,u.z=e[y].x*M,a.push(u.x,u.y,u.z),h.x=b/t,h.y=y/(e.length-1),o.push(h.x,h.y);const w=l[3*y+0]*x,R=l[3*y+1],S=l[3*y+0]*M;c.push(w,R,S)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){const x=_+b*e.length,M=x,y=x+e.length,w=x+e.length+1,R=x+1;s.push(M,y,R),s.push(w,R,y)}this.setIndex(s),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.points,e.segments,e.phiStart,e.phiLength)}}class qt extends wt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,u=e/o,h=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const b=p*h-a;for(let _=0;_<c;_++){const x=_*u-s;g.push(x,-b,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const _=b+c*p,x=b+c*(p+1),M=b+1+c*(p+1),y=b+1+c*p;f.push(_,x,y),f.push(x,M,y)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.width,e.height,e.widthSegments,e.heightSegments)}}class nl extends wt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/r,f=new V,g=new ae;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){const p=s+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}u+=h}for(let v=0;v<r;v++){const m=v*(n+1);for(let p=0;p<n;p++){const b=p+m,_=b,x=b+n+1,M=b+n+2,y=b+1;o.push(_,x,y),o.push(x,M,y)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class il extends wt{constructor(e=new Hr([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(s,3)),this.setAttribute("uv",new rt(a,2));function c(d){const u=r.length/3,h=d.extractPoints(t);let f=h.shape;const g=h.holes;dn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const b=g[m];dn.isClockWise(b)===!0&&(g[m]=b.reverse())}const v=dn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){const b=f[m];r.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=v.length;m<p;m++){const b=v[m],_=b[0]+u,x=b[1]+u,M=b[2]+u;n.push(_,x,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return tf(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];n.push(a)}return new il(n,e.curveSegments)}}function tf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class nf extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hn extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Po extends hn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class rf extends Ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sf extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class af extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ga={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class of{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const lf=new of;class rl{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}rl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wi=new WeakMap;class cf extends rl{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ga.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Wi.get(a);u===void 0&&(u=[],Wi.set(a,u)),u.push({onLoad:t,onError:r})}return a}const o=Or("img");function l(){d(),t&&t(this);const u=Wi.get(this)||[];for(let h=0;h<u.length;h++){const f=u[h];f.onLoad&&f.onLoad(this)}Wi.delete(this),s.manager.itemEnd(e)}function c(u){d(),r&&r(u),ga.remove(`image:${e}`);const h=Wi.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(u)}Wi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ga.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class uf extends rl{constructor(e){super(e)}load(e,t,n,r){const s=new Nt,a=new cf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Bs extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class hf extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const _a=new it,Vl=new V,Gl=new V;class Eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vl),Gl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gl),t.updateMatrixWorld(),_a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class df extends Eu{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}}class ff extends Bs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class sl extends uu{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pf extends Eu{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mf extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class gf extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Wl=new it;class wu{constructor(e,t,n=0,r=1/0){this.ray=new Xr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wl),this}intersectObject(e,t=!0,n=[]){return Lo(e,this,n,t),n.sort(Xl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Lo(e[r],this,n,t);return n.sort(Xl),n}}function Xl(i,e){return i.distance-e.distance}function Lo(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Lo(s[a],e,t,!0)}}class Us{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class _f extends wi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Je("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ql(i,e,t,n){const r=vf(n);switch(t){case tu:return i*e;case Ho:return i*e/r.components*r.byteLength;case Vo:return i*e/r.components*r.byteLength;case tr:return i*e*2/r.components*r.byteLength;case Go:return i*e*2/r.components*r.byteLength;case nu:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case Wo:return i*e*4/r.components*r.byteLength;case As:case bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Es:case ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:case ja:return Math.max(i,16)*Math.max(e,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(e,8)/2;case Ja:case Ka:case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vo:case xo:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vf(i){switch(i){case nn:case Kc:return{byteLength:1,components:1};case Nr:case $c:case Nn:return{byteLength:2,components:1};case ko:case zo:return{byteLength:2,components:4};case Un:case Bo:case Sn:return{byteLength:4,components:1};case Qc:case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:No}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=No);function Tu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function xf(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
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
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,vp=`uniform sampler2D dfgLUT;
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
}`,xp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,sm=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Cm=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,qm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Km=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Mf,alphahash_pars_fragment:yf,alphamap_fragment:Sf,alphamap_pars_fragment:Af,alphatest_fragment:bf,alphatest_pars_fragment:Ef,aomap_fragment:wf,aomap_pars_fragment:Tf,batching_pars_vertex:Cf,batching_vertex:Rf,begin_vertex:Pf,beginnormal_vertex:Lf,bsdfs:Df,iridescence_fragment:If,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:kf,color_pars_fragment:zf,color_pars_vertex:Hf,color_vertex:Vf,common:Gf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Zf,emissivemap_pars_fragment:jf,colorspace_fragment:Jf,colorspace_pars_fragment:Kf,envmap_fragment:$f,envmap_common_pars_fragment:Qf,envmap_pars_fragment:ep,envmap_pars_vertex:tp,envmap_physical_pars_fragment:dp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:rp,fog_fragment:sp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:up,lights_pars_begin:hp,lights_toon_fragment:fp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:_p,lights_physical_pars_fragment:vp,lights_fragment_begin:xp,lights_fragment_maps:Mp,lights_fragment_end:yp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Ep,map_fragment:wp,map_pars_fragment:Tp,map_particle_fragment:Cp,map_particle_pars_fragment:Rp,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Dp,morphcolor_vertex:Ip,morphnormal_vertex:Up,morphtarget_pars_vertex:Np,morphtarget_vertex:Fp,normal_fragment_begin:Op,normal_fragment_maps:Bp,normal_pars_fragment:kp,normal_pars_vertex:zp,normal_vertex:Hp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:qp,opaque_fragment:Yp,packing:Zp,premultiplied_alpha_fragment:jp,project_vertex:Jp,dithering_fragment:Kp,dithering_pars_fragment:$p,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:rm,skinbase_vertex:sm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:um,tonemapping_fragment:hm,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:_m,worldpos_vertex:vm,background_vert:xm,background_frag:Mm,backgroundCube_vert:ym,backgroundCube_frag:Sm,cube_vert:Am,cube_frag:bm,depth_vert:Em,depth_frag:wm,distance_vert:Tm,distance_frag:Cm,equirect_vert:Rm,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Dm,meshbasic_vert:Im,meshbasic_frag:Um,meshlambert_vert:Nm,meshlambert_frag:Fm,meshmatcap_vert:Om,meshmatcap_frag:Bm,meshnormal_vert:km,meshnormal_frag:zm,meshphong_vert:Hm,meshphong_frag:Vm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:qm,points_vert:Ym,points_frag:Zm,shadow_vert:jm,shadow_frag:Jm,sprite_vert:Km,sprite_frag:$m},Ce={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Rn={basic:{uniforms:Gt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Gt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Gt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Gt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Gt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Gt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Gt([Ce.points,Ce.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Gt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Gt([Ce.common,Ce.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Gt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Gt([Ce.sprite,Ce.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Gt([Ce.common,Ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Gt([Ce.lights,Ce.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Rn.physical={uniforms:Gt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const _s={r:0,b:0,g:0},pi=new sn,Qm=new it;function e0(i,e,t,n,r,s,a){const o=new Xe(0);let l=s===!0?0:1,c,d,u=null,h=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const M=g(_);M===null?p(o,l):M&&M.isColor&&(p(M,1),x=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Os)?(d===void 0&&(d=new Ke(new oi(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:nr(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(y,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),pi.copy(x.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(pi)),d.material.toneMapped=at.getTransfer(M.colorSpace)!==dt,(u!==M||h!==M.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ke(new qt(2,2),new Xt({name:"BackgroundMaterial",uniforms:nr(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=at.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(_s,lu(i)),n.buffers.color.setClear(_s.r,_s.g,_s.b,x,a)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m,dispose:b}}function t0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(A,T,I,B,k){let U=!1;const O=u(B,I,T);s!==O&&(s=O,c(s.object)),U=f(A,B,I,k),U&&g(A,B,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(A,T,I,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function d(A){return i.deleteVertexArray(A)}function u(A,T,I){const B=I.wireframe===!0;let k=n[A.id];k===void 0&&(k={},n[A.id]=k);let U=k[T.id];U===void 0&&(U={},k[T.id]=U);let O=U[B];return O===void 0&&(O=h(l()),U[B]=O),O}function h(A){const T=[],I=[],B=[];for(let k=0;k<t;k++)T[k]=0,I[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:B,object:A,attributes:{},index:null}}function f(A,T,I,B){const k=s.attributes,U=T.attributes;let O=0;const H=I.getAttributes();for(const G in H)if(H[G].location>=0){const N=k[G];let P=U[G];if(P===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(P=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(P=A.instanceColor)),N===void 0||N.attribute!==P||P&&N.data!==P.data)return!0;O++}return s.attributesNum!==O||s.index!==B}function g(A,T,I,B){const k={},U=T.attributes;let O=0;const H=I.getAttributes();for(const G in H)if(H[G].location>=0){let N=U[G];N===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(N=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(N=A.instanceColor));const P={};P.attribute=N,N&&N.data&&(P.data=N.data),k[G]=P,O++}s.attributes=k,s.attributesNum=O,s.index=B}function v(){const A=s.newAttributes;for(let T=0,I=A.length;T<I;T++)A[T]=0}function m(A){p(A,0)}function p(A,T){const I=s.newAttributes,B=s.enabledAttributes,k=s.attributeDivisors;I[A]=1,B[A]===0&&(i.enableVertexAttribArray(A),B[A]=1),k[A]!==T&&(i.vertexAttribDivisor(A,T),k[A]=T)}function b(){const A=s.newAttributes,T=s.enabledAttributes;for(let I=0,B=T.length;I<B;I++)T[I]!==A[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function _(A,T,I,B,k,U,O){O===!0?i.vertexAttribIPointer(A,T,I,k,U):i.vertexAttribPointer(A,T,I,B,k,U)}function x(A,T,I,B){v();const k=B.attributes,U=I.getAttributes(),O=T.defaultAttributeValues;for(const H in U){const G=U[H];if(G.location>=0){let q=k[H];if(q===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){const N=q.normalized,P=q.itemSize,z=e.get(q);if(z===void 0)continue;const W=z.buffer,ce=z.type,Se=z.bytesPerElement,K=ce===i.INT||ce===i.UNSIGNED_INT||q.gpuType===Bo;if(q.isInterleavedBufferAttribute){const ie=q.data,be=ie.stride,Ne=q.offset;if(ie.isInstancedInterleavedBuffer){for(let we=0;we<G.locationSize;we++)p(G.location+we,ie.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<G.locationSize;we++)m(G.location+we);i.bindBuffer(i.ARRAY_BUFFER,W);for(let we=0;we<G.locationSize;we++)_(G.location+we,P/G.locationSize,ce,N,be*Se,(Ne+P/G.locationSize*we)*Se,K)}else{if(q.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)p(G.location+ie,q.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<G.locationSize;ie++)m(G.location+ie);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ie=0;ie<G.locationSize;ie++)_(G.location+ie,P/G.locationSize,ce,N,P*Se,P/G.locationSize*ie*Se,K)}}else if(O!==void 0){const N=O[H];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(G.location,N);break;case 3:i.vertexAttrib3fv(G.location,N);break;case 4:i.vertexAttrib4fv(G.location,N);break;default:i.vertexAttrib1fv(G.location,N)}}}}b()}function M(){R();for(const A in n){const T=n[A];for(const I in T){const B=T[I];for(const k in B)d(B[k].object),delete B[k];delete T[I]}delete n[A]}}function y(A){if(n[A.id]===void 0)return;const T=n[A.id];for(const I in T){const B=T[I];for(const k in B)d(B[k].object),delete B[k];delete T[I]}delete n[A.id]}function w(A){for(const T in n){const I=n[T];if(I[A.id]===void 0)continue;const B=I[A.id];for(const k in B)d(B[k].object),delete B[k];delete I[A.id]}}function R(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function n0(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];t.update(f,n,1)}function l(c,d,u,h){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*h[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function i0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==An&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const R=w===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==nn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Sn&&!R)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Je("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,maxSamples:M,samples:y}}function r0(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Cn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||r;return r=h,n=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{const b=s?0:n,_=b*4;let x=p.clippingState||null;l.value=x,x=d(g,h,_,f);for(let M=0;M!==_;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function s0(i){let e=new WeakMap;function t(a,o){return o===Va?a.mapping=Ai:o===Ga&&(a.mapping=er),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Va||o===Ga)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new du(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ii=4,Yl=[.125,.215,.35,.446,.526,.582],_i=20,a0=256,mr=new sl,Zl=new Xe;let va=null,xa=0,Ma=0,ya=!1;const o0=new V;class Do{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=o0}=s;va=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(va,xa,Ma),this._renderer.xr.enabled=ya,e.scissorTest=!1,Xi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),va=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:Nn,format:An,colorSpace:bi,depthBuffer:!1},r=jl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=l0(s)),this._blurMaterial=u0(s,e,t),this._ggxMaterial=c0(s,e,t)}return r}_compileMaterial(e){const t=new Ke(new wt,e);this._renderer.compile(t,mr)}_sceneToCubeUV(e,t,n,r,s){const l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Zl),u.toneMapping=Dn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new oi,new si({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let p=!1;const b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(Zl),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[_],s.y,s.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[_]));const M=this._cubeSize;Xi(r,x*M,_>2?M:0,M,M),u.setRenderTarget(r),p&&u.render(v,l),u.render(e,l)}u.toneMapping=f,u.autoClear=h,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ai||e.mapping===er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Xi(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,mr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-d*d),h=0+c*1.25,f=u*h,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-ii?n-g+ii:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Xi(s,m,p,3*v,2*v),r.setRenderTarget(s),r.render(o,mr),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,Xi(e,m,p,3*v,2*v),r.setRenderTarget(e),r.render(o,mr)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&st("blur direction must be either latitudinal or longitudinal!");const d=3,u=this._lodMeshes[r];u.material=c;const h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*_i-1),v=s/g,m=isFinite(s)?1+Math.floor(d*v):_i;m>_i&&Je(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);const p=[];let b=0;for(let w=0;w<_i;++w){const R=w/v,S=Math.exp(-R*R/2);p.push(S),w===0?b+=S:w<m&&(b+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;const x=this._sizeLods[r],M=3*x*(r>_-ii?r-_+ii:0),y=4*(this._cubeSize-x);Xi(t,M,y,3*x,2*x),l.setRenderTarget(t),l.render(u,mr)}}function l0(i){const e=[],t=[],n=[];let r=i;const s=i-ii+1+Yl.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-ii?l=Yl[a-i+ii-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let y=0;y<f;y++){const w=y%3*2/3-1,R=y>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];b.set(S,v*g*y),_.set(h,m*g*y);const A=[y,y,y,y,y,y];x.set(A,p*g*y)}const M=new wt;M.setAttribute("position",new fn(b,v)),M.setAttribute("uv",new fn(_,m)),M.setAttribute("faceIndex",new fn(x,p)),n.push(new Ke(M,null)),r>ii&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function jl(i,e,t){const n=new bn(i,e,t);return n.texture.mapping=Os,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xi(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function c0(i,e,t){return new Xt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:a0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ks(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function u0(i,e,t){const n=new Float32Array(_i),r=new V(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ks(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Jl(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ks(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Kl(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ks(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ks(){return`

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
	`}function h0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Va||l===Ga,d=l===Ai||l===er;if(c||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Do(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new Do(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function d0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Br("WebGLRenderer: "+n+" extension not supported."),r}}}function f0(i,e,t,n){const r={},s=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let _=0,x=b.length;_<x;_+=3){const M=b[_+0],y=b[_+1],w=b[_+2];h.push(M,y,y,w,w,M)}}else if(g!==void 0){const b=g.array;v=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){const M=_+0,y=_+1,w=_+2;h.push(M,y,y,w,w,M)}}else return;const m=new(iu(h)?ou:au)(h,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function d(u){const h=s.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function p0(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*a),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,h*a,g),t.update(f,n,g))}function d(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(h,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function m0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function g0(i,e,t){const n=new WeakMap,r=new xt;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let S=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const y=new Float32Array(x*M*4*u),w=new ru(y,x,M,u);w.type=Sn,w.needsUpdate=!0;const R=_*4;for(let A=0;A<u;A++){const T=m[A],I=p[A],B=b[A],k=x*M*4*A;for(let U=0;U<T.count;U++){const O=U*R;f===!0&&(r.fromBufferAttribute(T,U),y[k+O+0]=r.x,y[k+O+1]=r.y,y[k+O+2]=r.z,y[k+O+3]=0),g===!0&&(r.fromBufferAttribute(I,U),y[k+O+4]=r.x,y[k+O+5]=r.y,y[k+O+6]=r.z,y[k+O+7]=0),v===!0&&(r.fromBufferAttribute(B,U),y[k+O+8]=r.x,y[k+O+9]=r.y,y[k+O+10]=r.z,y[k+O+11]=B.itemSize===4?r.w:1)}}h={count:u,texture:w,size:new ae(x,M)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function _0(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const v0={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Oo]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[jc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function x0(i,e,t,n,r){const s=new bn(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),a=new bn(e,t,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),o=new wt;o.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new rt([0,2,0,0,2,0],2));const l=new nf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ke(o,l),d=new sl(-1,1,1,-1,0,1);let u=null,h=null,f=!1,g,v=null,m=[],p=!1;this.setSize=function(b,_){s.setSize(b,_),a.setSize(b,_);for(let x=0;x<m.length;x++){const M=m[x];M.setSize&&M.setSize(b,_)}},this.setEffects=function(b){m=b,p=m.length>0&&m[0].isRenderPass===!0;const _=s.width,x=s.height;for(let M=0;M<m.length;M++){const y=m[M];y.setSize&&y.setSize(_,x)}},this.begin=function(b,_){if(f||b.toneMapping===Dn&&m.length===0)return!1;if(v=_,_!==null){const x=_.width,M=_.height;(s.width!==x||s.height!==M)&&this.setSize(x,M)}return p===!1&&b.setRenderTarget(s),g=b.toneMapping,b.toneMapping=Dn,!0},this.hasRenderPass=function(){return p},this.end=function(b,_){b.toneMapping=g,f=!0;let x=s,M=a;for(let y=0;y<m.length;y++){const w=m[y];if(w.enabled!==!1&&(w.render(b,M,x,_),w.needsSwap!==!1)){const R=x;x=M,M=R}}if(u!==b.outputColorSpace||h!==b.toneMapping){u=b.outputColorSpace,h=b.toneMapping,l.defines={},at.getTransfer(u)===dt&&(l.defines.SRGB_TRANSFER="");const y=v0[h];y&&(l.defines[y]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(c,d),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}const Cu=new Nt,Io=new zr(1,1),Ru=new ru,Pu=new Qh,Lu=new hu,$l=[],Ql=[],ec=new Float32Array(16),tc=new Float32Array(9),nc=new Float32Array(4);function ar(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=$l[r];if(s===void 0&&(s=new Float32Array(r),$l[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zs(i,e){let t=Ql[e];t===void 0&&(t=new Int32Array(e),Ql[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function S0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function A0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function b0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;nc.set(n),i.uniformMatrix2fv(this.addr,!1,nc),Lt(t,n)}}function E0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;tc.set(n),i.uniformMatrix3fv(this.addr,!1,tc),Lt(t,n)}}function w0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;ec.set(n),i.uniformMatrix4fv(this.addr,!1,ec),Lt(t,n)}}function T0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function R0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function P0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function L0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function N0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Io.compareFunction=t.isReversedDepthBuffer()?Yo:qo,s=Io):s=Cu,t.setTexture2D(e||s,r)}function F0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Pu,r)}function O0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Lu,r)}function B0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ru,r)}function k0(i){switch(i){case 5126:return M0;case 35664:return y0;case 35665:return S0;case 35666:return A0;case 35674:return b0;case 35675:return E0;case 35676:return w0;case 5124:case 35670:return T0;case 35667:case 35671:return C0;case 35668:case 35672:return R0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return D0;case 36295:return I0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}function z0(i,e){i.uniform1fv(this.addr,e)}function H0(i,e){const t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function V0(i,e){const t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function G0(i,e){const t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function W0(i,e){const t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X0(i,e){const t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q0(i,e){const t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y0(i,e){i.uniform1iv(this.addr,e)}function Z0(i,e){i.uniform2iv(this.addr,e)}function j0(i,e){i.uniform3iv(this.addr,e)}function J0(i,e){i.uniform4iv(this.addr,e)}function K0(i,e){i.uniform1uiv(this.addr,e)}function $0(i,e){i.uniform2uiv(this.addr,e)}function Q0(i,e){i.uniform3uiv(this.addr,e)}function eg(i,e){i.uniform4uiv(this.addr,e)}function tg(i,e,t){const n=this.cache,r=e.length,s=zs(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Io:a=Cu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function ng(i,e,t){const n=this.cache,r=e.length,s=zs(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Pu,s[a])}function ig(i,e,t){const n=this.cache,r=e.length,s=zs(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Lu,s[a])}function rg(i,e,t){const n=this.cache,r=e.length,s=zs(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ru,s[a])}function sg(i){switch(i){case 5126:return z0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return j0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return $0;case 36295:return Q0;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return rg}}class ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k0(t.type)}}class og{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}}class lg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function ic(i,e){i.seq.push(e),i.map[e.id]=e}function cg(i,e,t){const n=i.name,r=n.length;for(Sa.lastIndex=0;;){const s=Sa.exec(n),a=Sa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ic(t,c===void 0?new ag(o,i,e):new og(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new lg(o),ic(t,u)),t=u}}}class Ts{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);cg(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function rc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ug=37297;let hg=0;function dg(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const sc=new Qe;function fg(i){at._getMatrix(sc,at.workingColorSpace,i);const e=`mat3( ${sc.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ps:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ac(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(e),o)}else return s}function pg(i,e){const t=fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const mg={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Oo]:"ACESFilmic",[Zc]:"AgX",[jc]:"Neutral",[Yc]:"Custom"};function gg(i,e){const t=mg[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vs=new V;function _g(){at.getLuminanceCoefficients(vs);const i=vs.x.toFixed(4),e=vs.y.toFixed(4),t=vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function xg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Tr(i){return i!==""}function oc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(i){return i.replace(yg,Ag)}const Sg=new Map;function Ag(i,e){let t=tt[e];if(t===void 0){const n=Sg.get(e);if(n!==void 0)t=tt[n],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uo(t)}const bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(i){return i.replace(bg,Eg)}function Eg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function uc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const wg={[Pr]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Tg(i){return wg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cg={[Ai]:"ENVMAP_TYPE_CUBE",[er]:"ENVMAP_TYPE_CUBE",[Os]:"ENVMAP_TYPE_CUBE_UV"};function Rg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Cg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Pg={[er]:"ENVMAP_MODE_REFRACTION"};function Lg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Dg={[Fo]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function Ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ug(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ng(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Tg(t),c=Rg(t),d=Lg(t),u=Ig(t),h=Ug(t),f=vg(t),g=xg(s),v=r.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(m=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Dn?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,pg("linearToOutputTexel",t.outputColorSpace),_g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),a=Uo(a),a=oc(a,t),a=lc(a,t),o=Uo(o),o=oc(o,t),o=lc(o,t),a=cc(a),o=cc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=b+m+a,x=b+p+o,M=rc(r,r.VERTEX_SHADER,_),y=rc(r,r.FRAGMENT_SHADER,x);r.attachShader(v,M),r.attachShader(v,y),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(T){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(M)||"",k=r.getShaderInfoLog(y)||"",U=I.trim(),O=B.trim(),H=k.trim();let G=!0,q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,M,y);else{const N=ac(r,M,"vertex"),P=ac(r,y,"fragment");st("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+N+`
`+P)}else U!==""?Je("WebGLProgram: Program Info Log:",U):(O===""||H==="")&&(q=!1);q&&(T.diagnostics={runnable:G,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(M),r.deleteShader(y),R=new Ts(r,v),S=Mg(r,v)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(v,ug)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=y,this}let Fg=0;class Og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bg(e),t.set(e,n)),n}}class Bg{constructor(e){this.id=Fg++,this.code=e,this.usedTimes=0}}function kg(i,e,t,n,r,s,a){const o=new Jo,l=new Og,c=new Set,d=[],u=new Map,h=r.logarithmicDepthBuffer;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,A,T,I,B){const k=I.fog,U=B.geometry,O=S.isMeshStandardMaterial?I.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),G=H&&H.mapping===Os?H.image.height:null,q=g[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&Je("WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const N=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,P=N!==void 0?N.length:0;let z=0;U.morphAttributes.position!==void 0&&(z=1),U.morphAttributes.normal!==void 0&&(z=2),U.morphAttributes.color!==void 0&&(z=3);let W,ce,Se,K;if(q){const lt=Rn[q];W=lt.vertexShader,ce=lt.fragmentShader}else W=S.vertexShader,ce=S.fragmentShader,l.update(S),Se=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);const ie=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ne=B.isInstancedMesh===!0,we=B.isBatchedMesh===!0,Be=!!S.map,He=!!S.matcap,We=!!H,re=!!S.aoMap,ue=!!S.lightMap,Z=!!S.bumpMap,he=!!S.normalMap,D=!!S.displacementMap,oe=!!S.emissiveMap,ne=!!S.metalnessMap,Oe=!!S.roughnessMap,ve=S.anisotropy>0,L=S.clearcoat>0,E=S.dispersion>0,F=S.iridescence>0,Q=S.sheen>0,le=S.transmission>0,te=ve&&!!S.anisotropyMap,Ie=L&&!!S.clearcoatMap,_e=L&&!!S.clearcoatNormalMap,pe=L&&!!S.clearcoatRoughnessMap,ze=F&&!!S.iridescenceMap,de=F&&!!S.iridescenceThicknessMap,Ae=Q&&!!S.sheenColorMap,De=Q&&!!S.sheenRoughnessMap,Fe=!!S.specularMap,me=!!S.specularColorMap,qe=!!S.specularIntensityMap,X=le&&!!S.transmissionMap,Ee=le&&!!S.thicknessMap,xe=!!S.gradientMap,Pe=!!S.alphaMap,fe=S.alphaTest>0,J=!!S.alphaHash,ye=!!S.extensions;let je=Dn;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(je=i.toneMapping);const ut={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:W,fragmentShader:ce,defines:S.defines,customVertexShaderID:Se,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:we,batchingColor:we&&B._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&B.instanceColor!==null,instancingMorph:Ne&&B.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:bi,alphaToCoverage:!!S.alphaToCoverage,map:Be,matcap:He,envMap:We,envMapMode:We&&H.mapping,envMapCubeUVHeight:G,aoMap:re,lightMap:ue,bumpMap:Z,normalMap:he,displacementMap:D,emissiveMap:oe,normalMapObjectSpace:he&&S.normalMapType===Ah,normalMapTangentSpace:he&&S.normalMapType===Xo,metalnessMap:ne,roughnessMap:Oe,anisotropy:ve,anisotropyMap:te,clearcoat:L,clearcoatMap:Ie,clearcoatNormalMap:_e,clearcoatRoughnessMap:pe,dispersion:E,iridescence:F,iridescenceMap:ze,iridescenceThicknessMap:de,sheen:Q,sheenColorMap:Ae,sheenRoughnessMap:De,specularMap:Fe,specularColorMap:me,specularIntensityMap:qe,transmission:le,transmissionMap:X,thicknessMap:Ee,gradientMap:xe,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:Pe,alphaTest:fe,alphaHash:J,combine:S.combine,mapUv:Be&&v(S.map.channel),aoMapUv:re&&v(S.aoMap.channel),lightMapUv:ue&&v(S.lightMap.channel),bumpMapUv:Z&&v(S.bumpMap.channel),normalMapUv:he&&v(S.normalMap.channel),displacementMapUv:D&&v(S.displacementMap.channel),emissiveMapUv:oe&&v(S.emissiveMap.channel),metalnessMapUv:ne&&v(S.metalnessMap.channel),roughnessMapUv:Oe&&v(S.roughnessMap.channel),anisotropyMapUv:te&&v(S.anisotropyMap.channel),clearcoatMapUv:Ie&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(S.sheenRoughnessMap.channel),specularMapUv:Fe&&v(S.specularMap.channel),specularColorMapUv:me&&v(S.specularColorMap.channel),specularIntensityMapUv:qe&&v(S.specularIntensityMap.channel),transmissionMapUv:X&&v(S.transmissionMap.channel),thicknessMapUv:Ee&&v(S.thicknessMap.channel),alphaMapUv:Pe&&v(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(he||ve),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(Be||Pe),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:z,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&at.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&at.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===Wt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ye&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&S.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function p(S){const A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)A.push(T),A.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(b(A,S),_(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function b(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function _(S,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),S.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const A=g[S.type];let T;if(A){const I=Rn[A];T=cu.clone(I.uniforms)}else T=S.uniforms;return T}function M(S,A){let T=u.get(A);return T!==void 0?++T.usedTimes:(T=new Ng(i,A,S,s),d.push(T),u.set(A,T)),T}function y(S){if(--S.usedTimes===0){const A=d.indexOf(S);d[A]=d[d.length-1],d.pop(),u.delete(S.cacheKey),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:d,dispose:R}}function zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,h,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,h,f,g,v,m){const p=a(u,h,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,h,f,g,v,m){const p=a(u,h,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||Hg),n.length>1&&n.sort(h||hc),r.length>1&&r.sort(h||hc)}function d(){for(let u=e,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Vg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new dc,i.set(n,[a])):r>=s.length?(a=new dc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Xe};break;case"SpotLight":t={position:new V,direction:new V,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Wg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Xg=0;function qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yg(i){const e=new Gg,t=Wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);const r=new V,s=new it,a=new it;function o(c){let d=0,u=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,_=0,x=0,M=0,y=0,w=0;c.sort(qg);for(let S=0,A=c.length;S<A;S++){const T=c[S],I=T.color,B=T.intensity,k=T.distance;let U=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===tr?U=T.shadow.map.texture:U=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)d+=I.r*B,u+=I.g*B,h+=I.b*B;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],B);w++}else if(T.isDirectionalLight){const O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const H=T.shadow,G=t.get(T);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=T.shadow.matrix,b++}n.directional[f]=O,f++}else if(T.isSpotLight){const O=e.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(I).multiplyScalar(B),O.distance=k,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[v]=O;const H=T.shadow;if(T.map&&(n.spotLightMap[M]=T.map,M++,H.updateMatrices(T),T.castShadow&&y++),n.spotLightMatrix[v]=H.matrix,T.castShadow){const G=t.get(T);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=U,x++}v++}else if(T.isRectAreaLight){const O=e.get(T);O.color.copy(I).multiplyScalar(B),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=O,m++}else if(T.isPointLight){const O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){const H=T.shadow,G=t.get(T);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=O,g++}else if(T.isHemisphereLight){const O=e.get(T);O.skyColor.copy(T.color).multiplyScalar(B),O.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+M-y,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=w,n.version=Xg++)}function l(c,d){let u=0,h=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const _=c[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function fc(i){const e=new Yg(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Zg(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new fc(i),e.set(r,[o])):s>=a.length?(o=new fc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const jg=`void main() {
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
}`,Kg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],$g=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],pc=new it,gr=new V,Aa=new V;function Qg(i,e,t){let n=new $o;const r=new ae,s=new ae,a=new xt,o=new sf,l=new af,c={},d=t.maxTextureSize,u={[ri]:Wt,[Wt]:ri,[Mn]:Mn},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:jg,fragmentShader:Jg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new wt;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ke(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let p=this.type;this.render=function(y,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;y.type===eh&&(Je("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),y.type=Pr);const S=i.getRenderTarget(),A=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Xn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const B=p!==this.type;B&&w.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(U=>U.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,U=y.length;k<U;k++){const O=y[k],H=O.shadow;if(H===void 0){Je("WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const G=H.getFrameExtents();if(r.multiply(G),s.copy(H.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/G.x),r.x=s.x*G.x,H.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/G.y),r.y=s.y*G.y,H.mapSize.y=s.y)),H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Er){if(O.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new bn(r.x,r.y,{format:tr,type:Nn,minFilter:It,magFilter:It,generateMipmaps:!1}),H.map.texture.name=O.name+".shadowMap",H.map.depthTexture=new zr(r.x,r.y,Sn),H.map.depthTexture.name=O.name+".shadowMapDepth",H.map.depthTexture.format=Zn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut}else{O.isPointLight?(H.map=new du(r.x),H.map.depthTexture=new Sd(r.x,Un)):(H.map=new bn(r.x,r.y),H.map.depthTexture=new zr(r.x,r.y,Un)),H.map.depthTexture.name=O.name+".shadowMap",H.map.depthTexture.format=Zn;const N=i.state.buffers.depth.getReversed();this.type===Pr?(H.map.depthTexture.compareFunction=N?Yo:qo,H.map.depthTexture.minFilter=It,H.map.depthTexture.magFilter=It):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut)}H.camera.updateProjectionMatrix()}const q=H.map.isWebGLCubeRenderTarget?6:1;for(let N=0;N<q;N++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,N),i.clear();else{N===0&&(i.setRenderTarget(H.map),i.clear());const P=H.getViewport(N);a.set(s.x*P.x,s.y*P.y,s.x*P.z,s.y*P.w),I.viewport(a)}if(O.isPointLight){const P=H.camera,z=H.matrix,W=O.distance||P.far;W!==P.far&&(P.far=W,P.updateProjectionMatrix()),gr.setFromMatrixPosition(O.matrixWorld),P.position.copy(gr),Aa.copy(P.position),Aa.add(Kg[N]),P.up.copy($g[N]),P.lookAt(Aa),P.updateMatrixWorld(),z.makeTranslation(-gr.x,-gr.y,-gr.z),pc.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),H._frustum.setFromProjectionMatrix(pc,P.coordinateSystem,P.reversedDepth)}else H.updateMatrices(O);n=H.getFrustum(),x(w,R,H.camera,O,this.type)}H.isPointLightShadow!==!0&&this.type===Er&&b(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,A,T)};function b(y,w){const R=e.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new bn(r.x,r.y,{format:tr,type:Nn})),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(w,null,R,h,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(w,null,R,f,v,null)}function _(y,w,R,S){let A=null;const T=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)A=T;else if(A=R.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=A.uuid,B=w.uuid;let k=c[I];k===void 0&&(k={},c[I]=k);let U=k[B];U===void 0&&(U=A.clone(),k[B]=U,w.addEventListener("dispose",M)),A=U}if(A.visible=w.visible,A.wireframe=w.wireframe,S===Er?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:u[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,R.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const I=i.properties.get(A);I.light=R}return A}function x(y,w,R,S,A){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===Er)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);const B=e.update(y),k=y.material;if(Array.isArray(k)){const U=B.groups;for(let O=0,H=U.length;O<H;O++){const G=U[O],q=k[G.materialIndex];if(q&&q.visible){const N=_(y,q,S,A);y.onBeforeShadow(i,y,w,R,B,N,G),i.renderBufferDirect(R,null,B,N,y,G),y.onAfterShadow(i,y,w,R,B,N,G)}}}else if(k.visible){const U=_(y,k,S,A);y.onBeforeShadow(i,y,w,R,B,U,null),i.renderBufferDirect(R,null,B,U,y,null),y.onAfterShadow(i,y,w,R,B,U,null)}}const I=y.children;for(let B=0,k=I.length;B<k;B++)x(I[B],w,R,S,A)}function M(y){y.target.removeEventListener("dispose",M);for(const R in c){const S=c[R],A=y.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}const e_={[Na]:Fa,[Oa]:za,[Ba]:Ha,[Qi]:ka,[Fa]:Na,[za]:Oa,[Ha]:Ba,[ka]:Qi};function t_(i,e){function t(){let X=!1;const Ee=new xt;let xe=null;const Pe=new xt(0,0,0,0);return{setMask:function(fe){xe!==fe&&!X&&(i.colorMask(fe,fe,fe,fe),xe=fe)},setLocked:function(fe){X=fe},setClear:function(fe,J,ye,je,ut){ut===!0&&(fe*=je,J*=je,ye*=je),Ee.set(fe,J,ye,je),Pe.equals(Ee)===!1&&(i.clearColor(fe,J,ye,je),Pe.copy(Ee))},reset:function(){X=!1,xe=null,Pe.set(-1,0,0,0)}}}function n(){let X=!1,Ee=!1,xe=null,Pe=null,fe=null;return{setReversed:function(J){if(Ee!==J){const ye=e.get("EXT_clip_control");J?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),Ee=J;const je=fe;fe=null,this.setClear(je)}},getReversed:function(){return Ee},setTest:function(J){J?ie(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(J){xe!==J&&!X&&(i.depthMask(J),xe=J)},setFunc:function(J){if(Ee&&(J=e_[J]),Pe!==J){switch(J){case Na:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=J}},setLocked:function(J){X=J},setClear:function(J){fe!==J&&(Ee&&(J=1-J),i.clearDepth(J),fe=J)},reset:function(){X=!1,xe=null,Pe=null,fe=null,Ee=!1}}}function r(){let X=!1,Ee=null,xe=null,Pe=null,fe=null,J=null,ye=null,je=null,ut=null;return{setTest:function(lt){X||(lt?ie(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(lt){Ee!==lt&&!X&&(i.stencilMask(lt),Ee=lt)},setFunc:function(lt,zt,Yt){(xe!==lt||Pe!==zt||fe!==Yt)&&(i.stencilFunc(lt,zt,Yt),xe=lt,Pe=zt,fe=Yt)},setOp:function(lt,zt,Yt){(J!==lt||ye!==zt||je!==Yt)&&(i.stencilOp(lt,zt,Yt),J=lt,ye=zt,je=Yt)},setLocked:function(lt){X=lt},setClear:function(lt){ut!==lt&&(i.clearStencil(lt),ut=lt)},reset:function(){X=!1,Ee=null,xe=null,Pe=null,fe=null,J=null,ye=null,je=null,ut=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,_=null,x=null,M=null,y=null,w=new Xe(0,0,0),R=0,S=!1,A=null,T=null,I=null,B=null,k=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=H>=2);let q=null,N={};const P=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),W=new xt().fromArray(P),ce=new xt().fromArray(z);function Se(X,Ee,xe,Pe){const fe=new Uint8Array(4),J=i.createTexture();i.bindTexture(X,J),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<xe;ye++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(Ee+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return J}const K={};K[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Qi),Z(!1),he(ol),ie(i.CULL_FACE),re(Xn);function ie(X){d[X]!==!0&&(i.enable(X),d[X]=!0)}function be(X){d[X]!==!1&&(i.disable(X),d[X]=!1)}function Ne(X,Ee){return u[X]!==Ee?(i.bindFramebuffer(X,Ee),u[X]=Ee,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function we(X,Ee){let xe=f,Pe=!1;if(X){xe=h.get(Ee),xe===void 0&&(xe=[],h.set(Ee,xe));const fe=X.textures;if(xe.length!==fe.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ye=fe.length;J<ye;J++)xe[J]=i.COLOR_ATTACHMENT0+J;xe.length=fe.length,Pe=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(xe)}function Be(X){return g!==X?(i.useProgram(X),g=X,!0):!1}const He={[gi]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};He[rh]=i.MIN,He[sh]=i.MAX;const We={[ah]:i.ZERO,[oh]:i.ONE,[lh]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[dh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[fh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[_h]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function re(X,Ee,xe,Pe,fe,J,ye,je,ut,lt){if(X===Xn){v===!0&&(be(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),X!==th){if(X!==m||lt!==S){if((p!==gi||x!==gi)&&(i.blendEquation(i.FUNC_ADD),p=gi,x=gi),lt)switch(X){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.ONE,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",X);break}else switch(X){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cl:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",X);break}b=null,_=null,M=null,y=null,w.set(0,0,0),R=0,m=X,S=lt}return}fe=fe||Ee,J=J||xe,ye=ye||Pe,(Ee!==p||fe!==x)&&(i.blendEquationSeparate(He[Ee],He[fe]),p=Ee,x=fe),(xe!==b||Pe!==_||J!==M||ye!==y)&&(i.blendFuncSeparate(We[xe],We[Pe],We[J],We[ye]),b=xe,_=Pe,M=J,y=ye),(je.equals(w)===!1||ut!==R)&&(i.blendColor(je.r,je.g,je.b,ut),w.copy(je),R=ut),m=X,S=!1}function ue(X,Ee){X.side===Mn?be(i.CULL_FACE):ie(i.CULL_FACE);let xe=X.side===Wt;Ee&&(xe=!xe),Z(xe),X.blending===Ki&&X.transparent===!1?re(Xn):re(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),s.setMask(X.colorWrite);const Pe=X.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),oe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(X){A!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),A=X)}function he(X){X!==$u?(ie(i.CULL_FACE),X!==T&&(X===ol?i.cullFace(i.BACK):X===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),T=X}function D(X){X!==I&&(O&&i.lineWidth(X),I=X)}function oe(X,Ee,xe){X?(ie(i.POLYGON_OFFSET_FILL),(B!==Ee||k!==xe)&&(i.polygonOffset(Ee,xe),B=Ee,k=xe)):be(i.POLYGON_OFFSET_FILL)}function ne(X){X?ie(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Oe(X){X===void 0&&(X=i.TEXTURE0+U-1),q!==X&&(i.activeTexture(X),q=X)}function ve(X,Ee,xe){xe===void 0&&(q===null?xe=i.TEXTURE0+U-1:xe=q);let Pe=N[xe];Pe===void 0&&(Pe={type:void 0,texture:void 0},N[xe]=Pe),(Pe.type!==X||Pe.texture!==Ee)&&(q!==xe&&(i.activeTexture(xe),q=xe),i.bindTexture(X,Ee||K[X]),Pe.type=X,Pe.texture=Ee)}function L(){const X=N[q];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function Q(){try{i.texSubImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function le(){try{i.texSubImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function _e(){try{i.texStorage2D(...arguments)}catch(X){st("WebGLState:",X)}}function pe(){try{i.texStorage3D(...arguments)}catch(X){st("WebGLState:",X)}}function ze(){try{i.texImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function de(){try{i.texImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function Ae(X){W.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),W.copy(X))}function De(X){ce.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ce.copy(X))}function Fe(X,Ee){let xe=c.get(Ee);xe===void 0&&(xe=new WeakMap,c.set(Ee,xe));let Pe=xe.get(X);Pe===void 0&&(Pe=i.getUniformBlockIndex(Ee,X.name),xe.set(X,Pe))}function me(X,Ee){const Pe=c.get(Ee).get(X);l.get(Ee)!==Pe&&(i.uniformBlockBinding(Ee,Pe,X.__bindingPointIndex),l.set(Ee,Pe))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},q=null,N={},u={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,_=null,x=null,M=null,y=null,w=new Xe(0,0,0),R=0,S=!1,A=null,T=null,I=null,B=null,k=null,W.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ie,disable:be,bindFramebuffer:Ne,drawBuffers:we,useProgram:Be,setBlending:re,setMaterial:ue,setFlipSided:Z,setCullFace:he,setLineWidth:D,setPolygonOffset:oe,setScissorTest:ne,activeTexture:Oe,bindTexture:ve,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:F,texImage2D:ze,texImage3D:de,updateUBOMapping:Fe,uniformBlockBinding:me,texStorage2D:_e,texStorage3D:pe,texSubImage2D:Q,texSubImage3D:le,compressedTexSubImage2D:te,compressedTexSubImage3D:Ie,scissor:Ae,viewport:De,reset:qe}}function n_(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):Or("canvas")}function v(L,E,F){let Q=1;const le=ve(L);if((le.width>F||le.height>F)&&(Q=F/Math.max(le.width,le.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const te=Math.floor(Q*le.width),Ie=Math.floor(Q*le.height);u===void 0&&(u=g(te,Ie));const _e=E?g(te,Ie):u;return _e.width=te,_e.height=Ie,_e.getContext("2d").drawImage(L,0,0,te,Ie),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+te+"x"+Ie+")."),_e}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,E,F,Q,le=!1){if(L!==null){if(i[L]!==void 0)return i[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let te=E;if(E===i.RED&&(F===i.FLOAT&&(te=i.R32F),F===i.HALF_FLOAT&&(te=i.R16F),F===i.UNSIGNED_BYTE&&(te=i.R8)),E===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(te=i.R8UI),F===i.UNSIGNED_SHORT&&(te=i.R16UI),F===i.UNSIGNED_INT&&(te=i.R32UI),F===i.BYTE&&(te=i.R8I),F===i.SHORT&&(te=i.R16I),F===i.INT&&(te=i.R32I)),E===i.RG&&(F===i.FLOAT&&(te=i.RG32F),F===i.HALF_FLOAT&&(te=i.RG16F),F===i.UNSIGNED_BYTE&&(te=i.RG8)),E===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(te=i.RG8UI),F===i.UNSIGNED_SHORT&&(te=i.RG16UI),F===i.UNSIGNED_INT&&(te=i.RG32UI),F===i.BYTE&&(te=i.RG8I),F===i.SHORT&&(te=i.RG16I),F===i.INT&&(te=i.RG32I)),E===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(te=i.RGB8UI),F===i.UNSIGNED_SHORT&&(te=i.RGB16UI),F===i.UNSIGNED_INT&&(te=i.RGB32UI),F===i.BYTE&&(te=i.RGB8I),F===i.SHORT&&(te=i.RGB16I),F===i.INT&&(te=i.RGB32I)),E===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),F===i.UNSIGNED_INT&&(te=i.RGBA32UI),F===i.BYTE&&(te=i.RGBA8I),F===i.SHORT&&(te=i.RGBA16I),F===i.INT&&(te=i.RGBA32I)),E===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),E===i.RGBA){const Ie=le?Ps:at.getTransfer(Q);F===i.FLOAT&&(te=i.RGBA32F),F===i.HALF_FLOAT&&(te=i.RGBA16F),F===i.UNSIGNED_BYTE&&(te=Ie===dt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(L,E){let F;return L?E===null||E===Un||E===Fr?F=i.DEPTH24_STENCIL8:E===Sn?F=i.DEPTH32F_STENCIL8:E===Nr&&(F=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Un||E===Fr?F=i.DEPTH_COMPONENT24:E===Sn?F=i.DEPTH_COMPONENT32F:E===Nr&&(F=i.DEPTH_COMPONENT16),F}function M(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ut&&L.minFilter!==It?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function y(L){const E=L.target;E.removeEventListener("dispose",y),R(E),E.isVideoTexture&&d.delete(E)}function w(L){const E=L.target;E.removeEventListener("dispose",w),A(E)}function R(L){const E=n.get(L);if(E.__webglInit===void 0)return;const F=L.source,Q=h.get(F);if(Q){const le=Q[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(L),Object.keys(Q).length===0&&h.delete(F)}n.remove(L)}function S(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const F=L.source,Q=h.get(F);delete Q[E.__cacheKey],a.memory.textures--}function A(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let le=0;le<E.__webglFramebuffer[Q].length;le++)i.deleteFramebuffer(E.__webglFramebuffer[Q][le]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const F=L.textures;for(let Q=0,le=F.length;Q<le;Q++){const te=n.get(F[Q]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(F[Q])}n.remove(L)}let T=0;function I(){T=0}function B(){const L=T;return L>=r.maxTextures&&Je("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),T+=1,L}function k(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function U(L,E){const F=n.get(L);if(L.isVideoTexture&&ne(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&F.__version!==L.version){const Q=L.image;if(Q===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{K(F,L,E);return}}else L.isExternalTexture&&(F.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+E)}function O(L,E){const F=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){K(F,L,E);return}else L.isExternalTexture&&(F.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+E)}function H(L,E){const F=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){K(F,L,E);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+E)}function G(L,E){const F=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&F.__version!==L.version){ie(F,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+E)}const q={[Wa]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},N={[Ut]:i.NEAREST,[yh]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[Ws]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},P={[bh]:i.NEVER,[Rh]:i.ALWAYS,[Eh]:i.LESS,[qo]:i.LEQUAL,[wh]:i.EQUAL,[Yo]:i.GEQUAL,[Th]:i.GREATER,[Ch]:i.NOTEQUAL};function z(L,E){if(E.type===Sn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===It||E.magFilter===Ws||E.magFilter===Yr||E.magFilter===xi||E.minFilter===It||E.minFilter===Ws||E.minFilter===Yr||E.minFilter===xi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,q[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,q[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,q[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,N[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,N[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,P[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ut||E.minFilter!==Yr&&E.minFilter!==xi||E.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function W(L,E){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",y));const Q=E.source;let le=h.get(Q);le===void 0&&(le={},h.set(Q,le));const te=k(E);if(te!==L.__cacheKey){le[te]===void 0&&(le[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),le[te].usedTimes++;const Ie=le[L.__cacheKey];Ie!==void 0&&(le[L.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(E)),L.__cacheKey=te,L.__webglTexture=le[te].texture}return F}function ce(L,E,F){return Math.floor(Math.floor(L/F)/E)}function Se(L,E,F,Q){const te=L.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,F,Q,E.data);else{te.sort((de,Ae)=>de.start-Ae.start);let Ie=0;for(let de=1;de<te.length;de++){const Ae=te[Ie],De=te[de],Fe=Ae.start+Ae.count,me=ce(De.start,E.width,4),qe=ce(Ae.start,E.width,4);De.start<=Fe+1&&me===qe&&ce(De.start+De.count-1,E.width,4)===me?Ae.count=Math.max(Ae.count,De.start+De.count-Ae.start):(++Ie,te[Ie]=De)}te.length=Ie+1;const _e=i.getParameter(i.UNPACK_ROW_LENGTH),pe=i.getParameter(i.UNPACK_SKIP_PIXELS),ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let de=0,Ae=te.length;de<Ae;de++){const De=te[de],Fe=Math.floor(De.start/4),me=Math.ceil(De.count/4),qe=Fe%E.width,X=Math.floor(Fe/E.width),Ee=me,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,qe,X,Ee,xe,F,Q,E.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function K(L,E,F){let Q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=i.TEXTURE_3D);const le=W(L,E),te=E.source;t.bindTexture(Q,L.__webglTexture,i.TEXTURE0+F);const Ie=n.get(te);if(te.version!==Ie.__version||le===!0){t.activeTexture(i.TEXTURE0+F);const _e=at.getPrimaries(at.workingColorSpace),pe=E.colorSpace===Pn?null:at.getPrimaries(E.colorSpace),ze=E.colorSpace===Pn||_e===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let de=v(E.image,!1,r.maxTextureSize);de=Oe(E,de);const Ae=s.convert(E.format,E.colorSpace),De=s.convert(E.type);let Fe=_(E.internalFormat,Ae,De,E.colorSpace,E.isVideoTexture);z(Q,E);let me;const qe=E.mipmaps,X=E.isVideoTexture!==!0,Ee=Ie.__version===void 0||le===!0,xe=te.dataReady,Pe=M(E,de);if(E.isDepthTexture)Fe=x(E.format===Mi,E.type),Ee&&(X?t.texStorage2D(i.TEXTURE_2D,1,Fe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Fe,de.width,de.height,0,Ae,De,null));else if(E.isDataTexture)if(qe.length>0){X&&Ee&&t.texStorage2D(i.TEXTURE_2D,Pe,Fe,qe[0].width,qe[0].height);for(let fe=0,J=qe.length;fe<J;fe++)me=qe[fe],X?xe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,me.width,me.height,Ae,De,me.data):t.texImage2D(i.TEXTURE_2D,fe,Fe,me.width,me.height,0,Ae,De,me.data);E.generateMipmaps=!1}else X?(Ee&&t.texStorage2D(i.TEXTURE_2D,Pe,Fe,de.width,de.height),xe&&Se(E,de,Ae,De)):t.texImage2D(i.TEXTURE_2D,0,Fe,de.width,de.height,0,Ae,De,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Fe,qe[0].width,qe[0].height,de.depth);for(let fe=0,J=qe.length;fe<J;fe++)if(me=qe[fe],E.format!==An)if(Ae!==null)if(X){if(xe)if(E.layerUpdates.size>0){const ye=ql(me.width,me.height,E.format,E.type);for(const je of E.layerUpdates){const ut=me.data.subarray(je*ye/me.data.BYTES_PER_ELEMENT,(je+1)*ye/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,je,me.width,me.height,1,Ae,ut)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,me.width,me.height,de.depth,Ae,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Fe,me.width,me.height,de.depth,0,me.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,me.width,me.height,de.depth,Ae,De,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Fe,me.width,me.height,de.depth,0,Ae,De,me.data)}else{X&&Ee&&t.texStorage2D(i.TEXTURE_2D,Pe,Fe,qe[0].width,qe[0].height);for(let fe=0,J=qe.length;fe<J;fe++)me=qe[fe],E.format!==An?Ae!==null?X?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,me.width,me.height,Ae,me.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Fe,me.width,me.height,0,me.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?xe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,me.width,me.height,Ae,De,me.data):t.texImage2D(i.TEXTURE_2D,fe,Fe,me.width,me.height,0,Ae,De,me.data)}else if(E.isDataArrayTexture)if(X){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Fe,de.width,de.height,de.depth),xe)if(E.layerUpdates.size>0){const fe=ql(de.width,de.height,E.format,E.type);for(const J of E.layerUpdates){const ye=de.data.subarray(J*fe/de.data.BYTES_PER_ELEMENT,(J+1)*fe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,de.width,de.height,1,Ae,De,ye)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ae,De,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,de.width,de.height,de.depth,0,Ae,De,de.data);else if(E.isData3DTexture)X?(Ee&&t.texStorage3D(i.TEXTURE_3D,Pe,Fe,de.width,de.height,de.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ae,De,de.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,de.width,de.height,de.depth,0,Ae,De,de.data);else if(E.isFramebufferTexture){if(Ee)if(X)t.texStorage2D(i.TEXTURE_2D,Pe,Fe,de.width,de.height);else{let fe=de.width,J=de.height;for(let ye=0;ye<Pe;ye++)t.texImage2D(i.TEXTURE_2D,ye,Fe,fe,J,0,Ae,De,null),fe>>=1,J>>=1}}else if(qe.length>0){if(X&&Ee){const fe=ve(qe[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Fe,fe.width,fe.height)}for(let fe=0,J=qe.length;fe<J;fe++)me=qe[fe],X?xe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ae,De,me):t.texImage2D(i.TEXTURE_2D,fe,Fe,Ae,De,me);E.generateMipmaps=!1}else if(X){if(Ee){const fe=ve(de);t.texStorage2D(i.TEXTURE_2D,Pe,Fe,fe.width,fe.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,De,de)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Ae,De,de);m(E)&&p(Q),Ie.__version=te.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ie(L,E,F){if(E.image.length!==6)return;const Q=W(L,E),le=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+F);const te=n.get(le);if(le.version!==te.__version||Q===!0){t.activeTexture(i.TEXTURE0+F);const Ie=at.getPrimaries(at.workingColorSpace),_e=E.colorSpace===Pn?null:at.getPrimaries(E.colorSpace),pe=E.colorSpace===Pn||Ie===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const ze=E.isCompressedTexture||E.image[0].isCompressedTexture,de=E.image[0]&&E.image[0].isDataTexture,Ae=[];for(let J=0;J<6;J++)!ze&&!de?Ae[J]=v(E.image[J],!0,r.maxCubemapSize):Ae[J]=de?E.image[J].image:E.image[J],Ae[J]=Oe(E,Ae[J]);const De=Ae[0],Fe=s.convert(E.format,E.colorSpace),me=s.convert(E.type),qe=_(E.internalFormat,Fe,me,E.colorSpace),X=E.isVideoTexture!==!0,Ee=te.__version===void 0||Q===!0,xe=le.dataReady;let Pe=M(E,De);z(i.TEXTURE_CUBE_MAP,E);let fe;if(ze){X&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,qe,De.width,De.height);for(let J=0;J<6;J++){fe=Ae[J].mipmaps;for(let ye=0;ye<fe.length;ye++){const je=fe[ye];E.format!==An?Fe!==null?X?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,0,0,je.width,je.height,Fe,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,qe,je.width,je.height,0,je.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,0,0,je.width,je.height,Fe,me,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,qe,je.width,je.height,0,Fe,me,je.data)}}}else{if(fe=E.mipmaps,X&&Ee){fe.length>0&&Pe++;const J=ve(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,qe,J.width,J.height)}for(let J=0;J<6;J++)if(de){X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae[J].width,Ae[J].height,Fe,me,Ae[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Ae[J].width,Ae[J].height,0,Fe,me,Ae[J].data);for(let ye=0;ye<fe.length;ye++){const ut=fe[ye].image[J].image;X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,0,0,ut.width,ut.height,Fe,me,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,qe,ut.width,ut.height,0,Fe,me,ut.data)}}else{X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Fe,me,Ae[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Fe,me,Ae[J]);for(let ye=0;ye<fe.length;ye++){const je=fe[ye];X?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,0,0,Fe,me,je.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,qe,Fe,me,je.image[J])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),te.__version=le.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function be(L,E,F,Q,le,te){const Ie=s.convert(F.format,F.colorSpace),_e=s.convert(F.type),pe=_(F.internalFormat,Ie,_e,F.colorSpace),ze=n.get(E),de=n.get(F);if(de.__renderTarget=E,!ze.__hasExternalTextures){const Ae=Math.max(1,E.width>>te),De=Math.max(1,E.height>>te);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,te,pe,Ae,De,E.depth,0,Ie,_e,null):t.texImage2D(le,te,pe,Ae,De,0,Ie,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,le,de.__webglTexture,0,D(E)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,le,de.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(L,E,F){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const Q=E.depthTexture,le=Q&&Q.isDepthTexture?Q.type:null,te=x(E.stencilBuffer,le),Ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D(E),te,E.width,E.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,D(E),te,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,L)}else{const Q=E.textures;for(let le=0;le<Q.length;le++){const te=Q[le],Ie=s.convert(te.format,te.colorSpace),_e=s.convert(te.type),pe=_(te.internalFormat,Ie,_e,te.colorSpace);oe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D(E),pe,E.width,E.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,D(E),pe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,pe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(L,E,F){const Q=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(E.depthTexture);if(le.__renderTarget=E,(!le.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Q){if(le.__webglInit===void 0&&(le.__webglInit=!0,E.depthTexture.addEventListener("dispose",y)),le.__webglTexture===void 0){le.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),z(i.TEXTURE_CUBE_MAP,E.depthTexture);const ze=s.convert(E.depthTexture.format),de=s.convert(E.depthTexture.type);let Ae;E.depthTexture.format===Zn?Ae=i.DEPTH_COMPONENT24:E.depthTexture.format===Mi&&(Ae=i.DEPTH24_STENCIL8);for(let De=0;De<6;De++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,E.width,E.height,0,ze,de,null)}}else U(E.depthTexture,0);const te=le.__webglTexture,Ie=D(E),_e=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,pe=E.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Zn)oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,_e,te,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,pe,_e,te,0);else if(E.depthTexture.format===Mi)oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,_e,te,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,pe,_e,te,0);else throw new Error("Unknown depthTexture format")}function Be(L){const E=n.get(L),F=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const Q=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){const le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",le)};Q.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=Q}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(F)for(let Q=0;Q<6;Q++)we(E.__webglFramebuffer[Q],L,Q);else{const Q=L.texture.mipmaps;Q&&Q.length>0?we(E.__webglFramebuffer[0],L,0):we(E.__webglFramebuffer,L,0)}else if(F){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=i.createRenderbuffer(),Ne(E.__webglDepthbuffer[Q],L,!1);else{const le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,te)}}else{const Q=L.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ne(E.__webglDepthbuffer,L,!1);else{const le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(L,E,F){const Q=n.get(L);E!==void 0&&be(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Be(L)}function We(L){const E=L.texture,F=n.get(L),Q=n.get(E);L.addEventListener("dispose",w);const le=L.textures,te=L.isWebGLCubeRenderTarget===!0,Ie=le.length>1;if(Ie||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=E.version,a.memory.textures++),te){F.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer[_e]=[];for(let pe=0;pe<E.mipmaps.length;pe++)F.__webglFramebuffer[_e][pe]=i.createFramebuffer()}else F.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer=[];for(let _e=0;_e<E.mipmaps.length;_e++)F.__webglFramebuffer[_e]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let _e=0,pe=le.length;_e<pe;_e++){const ze=n.get(le[_e]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&oe(L)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let _e=0;_e<le.length;_e++){const pe=le[_e];F.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[_e]);const ze=s.convert(pe.format,pe.colorSpace),de=s.convert(pe.type),Ae=_(pe.internalFormat,ze,de,pe.colorSpace,L.isXRRenderTarget===!0),De=D(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Ae,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,F.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(F.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),z(i.TEXTURE_CUBE_MAP,E);for(let _e=0;_e<6;_e++)if(E.mipmaps&&E.mipmaps.length>0)for(let pe=0;pe<E.mipmaps.length;pe++)be(F.__webglFramebuffer[_e][pe],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pe);else be(F.__webglFramebuffer[_e],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let _e=0,pe=le.length;_e<pe;_e++){const ze=le[_e],de=n.get(ze);let Ae=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,de.__webglTexture),z(Ae,ze),be(F.__webglFramebuffer,L,ze,i.COLOR_ATTACHMENT0+_e,Ae,0),m(ze)&&p(Ae)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_e=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,Q.__webglTexture),z(_e,E),E.mipmaps&&E.mipmaps.length>0)for(let pe=0;pe<E.mipmaps.length;pe++)be(F.__webglFramebuffer[pe],L,E,i.COLOR_ATTACHMENT0,_e,pe);else be(F.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,_e,0);m(E)&&p(_e),t.unbindTexture()}L.depthBuffer&&Be(L)}function re(L){const E=L.textures;for(let F=0,Q=E.length;F<Q;F++){const le=E[F];if(m(le)){const te=b(L),Ie=n.get(le).__webglTexture;t.bindTexture(te,Ie),p(te),t.unbindTexture()}}}const ue=[],Z=[];function he(L){if(L.samples>0){if(oe(L)===!1){const E=L.textures,F=L.width,Q=L.height;let le=i.COLOR_BUFFER_BIT;const te=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(L),_e=E.length>1;if(_e)for(let ze=0;ze<E.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const pe=L.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ze=0;ze<E.length;ze++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ze]);const de=n.get(E[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,F,Q,0,0,F,Q,le,i.NEAREST),l===!0&&(ue.length=0,Z.length=0,ue.push(i.COLOR_ATTACHMENT0+ze),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ue.push(te),Z.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let ze=0;ze<E.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ze]);const de=n.get(E[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function D(L){return Math.min(r.maxSamples,L.samples)}function oe(L){const E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ne(L){const E=a.render.frame;d.get(L)!==E&&(d.set(L,E),L.update())}function Oe(L,E){const F=L.colorSpace,Q=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==bi&&F!==Pn&&(at.getTransfer(F)===dt?(Q!==An||le!==nn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",F)),E}function ve(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=G,this.rebindTextures=He,this.setupRenderTarget=We,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=be,this.useMultisampledRTT=oe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function i_(i,e){function t(n,r=Pn){let s;const a=at.getTransfer(r);if(n===nn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===$c)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===nu)return i.RGB;if(n===An)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===As||n===bs||n===Es||n===ws)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===As)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===As)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Es)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ws)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===ja)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===$a||n===Qa||n===eo||n===to||n===no)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ja||n===Ka)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$a)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return s.COMPRESSED_R11_EAC;if(n===eo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===to)return s.COMPRESSED_RG11_EAC;if(n===no)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===io||n===ro||n===so||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===_o)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===io)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===co)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===po)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===go)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_o)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===xo||n===Mo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===vo)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===So||n===Ao||n===bo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===So)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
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

}`;class a_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xt({vertexShader:r_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o_ extends wi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new a_,p={},b=t.getContextAttributes();let _=null,x=null;const M=[],y=[],w=new ae;let R=null;const S=new Kt;S.viewport=new xt;const A=new Kt;A.viewport=new xt;const T=[S,A],I=new gf;let B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=M[K];return ie===void 0&&(ie=new ha,M[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=M[K];return ie===void 0&&(ie=new ha,M[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=M[K];return ie===void 0&&(ie=new ha,M[K]=ie),ie.getHandSpace()};function U(K){const ie=y.indexOf(K.inputSource);if(ie===-1)return;const be=M[ie];be!==void 0&&(be.update(K.inputSource,K.frame,c||a),be.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",H);for(let K=0;K<M.length;K++){const ie=y[K];ie!==null&&(y[K]=null,M[K].disconnect(ie))}B=null,k=null,m.reset();for(const K in p)delete p[K];e.setRenderTarget(_),f=null,h=null,u=null,r=null,x=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ne=null,we=null;b.depth&&(we=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=b.stencil?Mi:Zn,Ne=b.stencil?Fr:Un);const Be={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(Be),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new bn(h.textureWidth,h.textureHeight,{format:An,type:nn,depthTexture:new zr(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const be={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new bn(f.framebufferWidth,f.framebufferHeight,{format:An,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Se.setContext(r),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(K){for(let ie=0;ie<K.removed.length;ie++){const be=K.removed[ie],Ne=y.indexOf(be);Ne>=0&&(y[Ne]=null,M[Ne].disconnect(be))}for(let ie=0;ie<K.added.length;ie++){const be=K.added[ie];let Ne=y.indexOf(be);if(Ne===-1){for(let Be=0;Be<M.length;Be++)if(Be>=y.length){y.push(be),Ne=Be;break}else if(y[Be]===null){y[Be]=be,Ne=Be;break}if(Ne===-1)break}const we=M[Ne];we&&we.connect(be)}}const G=new V,q=new V;function N(K,ie,be){G.setFromMatrixPosition(ie.matrixWorld),q.setFromMatrixPosition(be.matrixWorld);const Ne=G.distanceTo(q),we=ie.projectionMatrix.elements,Be=be.projectionMatrix.elements,He=we[14]/(we[10]-1),We=we[14]/(we[10]+1),re=(we[9]+1)/we[5],ue=(we[9]-1)/we[5],Z=(we[8]-1)/we[0],he=(Be[8]+1)/Be[0],D=He*Z,oe=He*he,ne=Ne/(-Z+he),Oe=ne*-Z;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Oe),K.translateZ(ne),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),we[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const ve=He+ne,L=We+ne,E=D-Oe,F=oe+(Ne-Oe),Q=re*We/L*ve,le=ue*We/L*ve;K.projectionMatrix.makePerspective(E,F,Q,le,ve,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function P(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ie=K.near,be=K.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(be=m.depthFar)),I.near=A.near=S.near=ie,I.far=A.far=S.far=be,(B!==I.near||k!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,k=I.far),I.layers.mask=K.layers.mask|6,S.layers.mask=I.layers.mask&3,A.layers.mask=I.layers.mask&5;const Ne=K.parent,we=I.cameras;P(I,Ne);for(let Be=0;Be<we.length;Be++)P(we[Be],Ne);we.length===2?N(I,S,A):I.projectionMatrix.copy(S.projectionMatrix),z(K,I,Ne)};function z(K,ie,be){be===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=kr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let W=null;function ce(K,ie){if(d=ie.getViewerPose(c||a),g=ie,d!==null){const be=d.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ne=!1;be.length!==I.cameras.length&&(I.cameras.length=0,Ne=!0);for(let We=0;We<be.length;We++){const re=be[We];let ue=null;if(f!==null)ue=f.getViewport(re);else{const he=u.getViewSubImage(h,re);ue=he.viewport,We===0&&(e.setRenderTargetTextures(x,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(x))}let Z=T[We];Z===void 0&&(Z=new Kt,Z.layers.enable(We),Z.viewport=new xt,T[We]=Z),Z.matrix.fromArray(re.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(re.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(ue.x,ue.y,ue.width,ue.height),We===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ne===!0&&I.cameras.push(Z)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const We=u.getDepthInformation(be[0]);We&&We.isValid&&We.texture&&m.init(We,r.renderState)}if(we&&we.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<be.length;We++){const re=be[We].camera;if(re){let ue=p[re];ue||(ue=new mu,p[re]=ue);const Z=u.getCameraImage(re);ue.sourceTexture=Z}}}}for(let be=0;be<M.length;be++){const Ne=y[be],we=M[be];Ne!==null&&we!==void 0&&we.update(Ne,ie,c||a)}W&&W(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Se=new Tu;Se.setAnimationLoop(ce),this.setAnimationLoop=function(K){W=K},this.dispose=function(){}}}const mi=new sn,l_=new it;function c_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,mi.copy(x),mi.x*=-1,mi.y*=-1,mi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(mi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function u_(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){const x=_.program;n.uniformBlockBinding(b,x)}function c(b,_){let x=r[b.id];x===void 0&&(g(b),x=d(b),r[b.id]=x,b.addEventListener("dispose",m));const M=_.program;n.updateUBOMapping(b,M);const y=e.render.frame;s[b.id]!==y&&(h(b),s[b.id]=y)}function d(b){const _=u();b.__bindingPointIndex=_;const x=i.createBuffer(),M=b.__size,y=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const _=r[b.id],x=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,w=x.length;y<w;y++){const R=Array.isArray(x[y])?x[y]:[x[y]];for(let S=0,A=R.length;S<A;S++){const T=R[S];if(f(T,y,S,M)===!0){const I=T.__offset,B=Array.isArray(T.value)?T.value:[T.value];let k=0;for(let U=0;U<B.length;U++){const O=B[U],H=v(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,I+k,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,_,x,M){const y=b.value,w=_+"_"+x;if(M[w]===void 0)return typeof y=="number"||typeof y=="boolean"?M[w]=y:M[w]=y.clone(),!0;{const R=M[w];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return M[w]=y,!0}else if(R.equals(y)===!1)return R.copy(y),!0}return!1}function g(b){const _=b.uniforms;let x=0;const M=16;for(let w=0,R=_.length;w<R;w++){const S=Array.isArray(_[w])?_[w]:[_[w]];for(let A=0,T=S.length;A<T;A++){const I=S[A],B=Array.isArray(I.value)?I.value:[I.value];for(let k=0,U=B.length;k<U;k++){const O=B[k],H=v(O),G=x%M,q=G%H.boundary,N=G+q;x+=q,N!==0&&M-N<H.storage&&(x+=M-N),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=H.storage}}}const y=x%M;return y>0&&(x+=M-y),b.__size=x,b.__cache={},this}function v(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Je("WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}const h_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wn=null;function d_(){return wn===null&&(wn=new Ko(h_,16,16,tr,Nn),wn.name="DFG_LUT",wn.minFilter=It,wn.magFilter=It,wn.wrapS=Wn,wn.wrapT=Wn,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}class f_{constructor(e={}){const{canvas:t=Ph(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=nn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=f,m=new Set([Wo,Go,Vo]),p=new Set([nn,Un,Nr,Fr,ko,zo]),b=new Uint32Array(4),_=new Int32Array(4);let x=null,M=null;const y=[],w=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let A=!1;this._outputColorSpace=kt;let T=0,I=0,B=null,k=-1,U=null;const O=new xt,H=new xt;let G=null;const q=new Xe(0);let N=0,P=t.width,z=t.height,W=1,ce=null,Se=null;const K=new xt(0,0,P,z),ie=new xt(0,0,P,z);let be=!1;const Ne=new $o;let we=!1,Be=!1;const He=new it,We=new V,re=new xt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function he(){return B===null?W:1}let D=n;function oe(C,Y){return t.getContext(C,Y)}try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${No}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",lt,!1),D===null){const Y="webgl2";if(D=oe(Y,C),D===null)throw oe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw st("WebGLRenderer: "+C.message),C}let ne,Oe,ve,L,E,F,Q,le,te,Ie,_e,pe,ze,de,Ae,De,Fe,me,qe,X,Ee,xe,Pe,fe;function J(){ne=new d0(D),ne.init(),xe=new i_(D,ne),Oe=new i0(D,ne,e,xe),ve=new t_(D,ne),Oe.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),L=new m0(D),E=new zg,F=new n_(D,ne,ve,E,Oe,xe,L),Q=new s0(S),le=new h0(S),te=new xf(D),Pe=new t0(D,te),Ie=new f0(D,te,L,Pe),_e=new _0(D,Ie,te,L),qe=new g0(D,Oe,F),De=new r0(E),pe=new kg(S,Q,le,ne,Oe,Pe,De),ze=new c_(S,E),de=new Vg,Ae=new Zg(ne),me=new e0(S,Q,le,ve,_e,g,l),Fe=new Qg(S,_e,Oe),fe=new u_(D,L,Oe,ve),X=new n0(D,ne,L),Ee=new p0(D,ne,L),L.programs=pe.programs,S.capabilities=Oe,S.extensions=ne,S.properties=E,S.renderLists=de,S.shadowMap=Fe,S.state=ve,S.info=L}J(),v!==nn&&(R=new x0(v,t.width,t.height,r,s));const ye=new o_(S,D);this.xr=ye,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(P,z,!1))},this.getSize=function(C){return C.set(P,z)},this.setSize=function(C,Y,ee=!0){if(ye.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}P=C,z=Y,t.width=Math.floor(C*W),t.height=Math.floor(Y*W),ee===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(P*W,z*W).floor()},this.setDrawingBufferSize=function(C,Y,ee){P=C,z=Y,W=ee,t.width=Math.floor(C*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(v===nn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,Y,ee,$){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,Y,ee,$),ve.viewport(O.copy(K).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,Y,ee,$){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,Y,ee,$),ve.scissor(H.copy(ie).multiplyScalar(W).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(C){ve.setScissorTest(be=C)},this.setOpaqueSort=function(C){ce=C},this.setTransparentSort=function(C){Se=C},this.getClearColor=function(C){return C.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,ee=!0){let $=0;if(C){let j=!1;if(B!==null){const Te=B.texture.format;j=m.has(Te)}if(j){const Te=B.texture.type,Le=p.has(Te),Re=me.getClearColor(),Ue=me.getClearAlpha(),ke=Re.r,Ze=Re.g,Ve=Re.b;Le?(b[0]=ke,b[1]=Ze,b[2]=Ve,b[3]=Ue,D.clearBufferuiv(D.COLOR,0,b)):(_[0]=ke,_[1]=Ze,_[2]=Ve,_[3]=Ue,D.clearBufferiv(D.COLOR,0,_))}else $|=D.COLOR_BUFFER_BIT}Y&&($|=D.DEPTH_BUFFER_BIT),ee&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),me.dispose(),de.dispose(),Ae.dispose(),E.dispose(),Q.dispose(),le.dispose(),_e.dispose(),Pe.dispose(),fe.dispose(),pe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",ct),ye.removeEventListener("sessionend",Mt),bt.stop()};function je(C){C.preventDefault(),ml("WebGLRenderer: Context Lost."),A=!0}function ut(){ml("WebGLRenderer: Context Restored."),A=!1;const C=L.autoReset,Y=Fe.enabled,ee=Fe.autoUpdate,$=Fe.needsUpdate,j=Fe.type;J(),L.autoReset=C,Fe.enabled=Y,Fe.autoUpdate=ee,Fe.needsUpdate=$,Fe.type=j}function lt(C){st("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function zt(C){const Y=C.target;Y.removeEventListener("dispose",zt),Yt(Y)}function Yt(C){se(C),E.remove(C)}function se(C){const Y=E.get(C).programs;Y!==void 0&&(Y.forEach(function(ee){pe.releaseProgram(ee)}),C.isShaderMaterial&&pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ee,$,j,Te){Y===null&&(Y=ue);const Le=j.isMesh&&j.matrixWorld.determinant()<0,Re=or(C,Y,ee,$,j);ve.setMaterial($,Le);let Ue=ee.index,ke=1;if($.wireframe===!0){if(Ue=Ie.getWireframeAttribute(ee),Ue===void 0)return;ke=2}const Ze=ee.drawRange,Ve=ee.attributes.position;let nt=Ze.start*ke,ft=(Ze.start+Ze.count)*ke;Te!==null&&(nt=Math.max(nt,Te.start*ke),ft=Math.min(ft,(Te.start+Te.count)*ke)),Ue!==null?(nt=Math.max(nt,0),ft=Math.min(ft,Ue.count)):Ve!=null&&(nt=Math.max(nt,0),ft=Math.min(ft,Ve.count));const St=ft-nt;if(St<0||St===1/0)return;Pe.setup(j,$,Re,ee,Ue);let At,_t=X;if(Ue!==null&&(At=te.get(Ue),_t=Ee,_t.setIndex(At)),j.isMesh)$.wireframe===!0?(ve.setLineWidth($.wireframeLinewidth*he()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(j.isLine){let Ge=$.linewidth;Ge===void 0&&(Ge=1),ve.setLineWidth(Ge*he()),j.isLineSegments?_t.setMode(D.LINES):j.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else j.isPoints?_t.setMode(D.POINTS):j.isSprite&&_t.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Br("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))_t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ge=j._multiDrawStarts,ht=j._multiDrawCounts,ot=j._multiDrawCount,$t=Ue?te.get(Ue).bytesPerElement:1,Ri=E.get($).currentProgram.getUniforms();for(let Qt=0;Qt<ot;Qt++)Ri.setValue(D,"_gl_DrawID",Qt),_t.render(Ge[Qt]/$t,ht[Qt])}else if(j.isInstancedMesh)_t.renderInstances(nt,St,j.count);else if(ee.isInstancedBufferGeometry){const Ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ht=Math.min(ee.instanceCount,Ge);_t.renderInstances(nt,St,ht)}else _t.render(nt,St)};function ge(C,Y,ee){C.transparent===!0&&C.side===Mn&&C.forceSinglePass===!1?(C.side=Wt,C.needsUpdate=!0,Ye(C,Y,ee),C.side=ri,C.needsUpdate=!0,Ye(C,Y,ee),C.side=Mn):Ye(C,Y,ee)}this.compile=function(C,Y,ee=null){ee===null&&(ee=C),M=Ae.get(ee),M.init(Y),w.push(M),ee.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),C!==ee&&C.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights();const $=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Te=j.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){const Re=Te[Le];ge(Re,ee,j),$.add(Re)}else ge(Te,ee,j),$.add(Te)}),M=w.pop(),$},this.compileAsync=function(C,Y,ee=null){const $=this.compile(C,Y,ee);return new Promise(j=>{function Te(){if($.forEach(function(Le){E.get(Le).currentProgram.isReady()&&$.delete(Le)}),$.size===0){j(C);return}setTimeout(Te,10)}ne.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Me=null;function et(C){Me&&Me(C)}function ct(){bt.stop()}function Mt(){bt.start()}const bt=new Tu;bt.setAnimationLoop(et),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(C){Me=C,ye.setAnimationLoop(C),C===null?bt.stop():bt.start()},ye.addEventListener("sessionstart",ct),ye.addEventListener("sessionend",Mt),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;const ee=ye.enabled===!0&&ye.isPresenting===!0,$=R!==null&&(B===null||ee)&&R.begin(S,B);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,Y,B),M=Ae.get(C,w.length),M.init(Y),w.push(M),He.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Ne.setFromProjectionMatrix(He,Ln,Y.reversedDepth),Be=this.localClippingEnabled,we=De.init(this.clippingPlanes,Be),x=de.get(C,y.length),x.init(),y.push(x),ye.enabled===!0&&ye.isPresenting===!0){const Le=S.xr.getDepthSensingMesh();Le!==null&&gt(Le,Y,-1/0,S.sortObjects)}gt(C,Y,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(ce,Se),Z=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Z&&me.addToRenderList(x,C),this.info.render.frame++,we===!0&&De.beginShadows();const j=M.state.shadowsArray;if(Fe.render(j,C,Y),we===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),($&&R.hasRenderPass())===!1){const Le=x.opaque,Re=x.transmissive;if(M.setupLights(),Y.isArrayCamera){const Ue=Y.cameras;if(Re.length>0)for(let ke=0,Ze=Ue.length;ke<Ze;ke++){const Ve=Ue[ke];On(Le,Re,C,Ve)}Z&&me.render(C);for(let ke=0,Ze=Ue.length;ke<Ze;ke++){const Ve=Ue[ke];an(x,C,Ve,Ve.viewport)}}else Re.length>0&&On(Le,Re,C,Y),Z&&me.render(C),an(x,C,Y)}B!==null&&I===0&&(F.updateMultisampleRenderTarget(B),F.updateRenderTargetMipmap(B)),$&&R.end(S),C.isScene===!0&&C.onAfterRender(S,C,Y),Pe.resetDefaultState(),k=-1,U=null,w.pop(),w.length>0?(M=w[w.length-1],we===!0&&De.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function gt(C,Y,ee,$){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ne.intersectsSprite(C)){$&&re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(He);const Le=_e.update(C),Re=C.material;Re.visible&&x.push(C,Le,Re,ee,re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ne.intersectsObject(C))){const Le=_e.update(C),Re=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),re.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),re.copy(Le.boundingSphere.center)),re.applyMatrix4(C.matrixWorld).applyMatrix4(He)),Array.isArray(Re)){const Ue=Le.groups;for(let ke=0,Ze=Ue.length;ke<Ze;ke++){const Ve=Ue[ke],nt=Re[Ve.materialIndex];nt&&nt.visible&&x.push(C,Le,nt,ee,re.z,Ve)}}else Re.visible&&x.push(C,Le,Re,ee,re.z,null)}}const Te=C.children;for(let Le=0,Re=Te.length;Le<Re;Le++)gt(Te[Le],Y,ee,$)}function an(C,Y,ee,$){const{opaque:j,transmissive:Te,transparent:Le}=C;M.setupLightsView(ee),we===!0&&De.setGlobalState(S.clippingPlanes,ee),$&&ve.viewport(O.copy($)),j.length>0&&li(j,Y,ee),Te.length>0&&li(Te,Y,ee),Le.length>0&&li(Le,Y,ee),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function On(C,Y,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){const nt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new bn(1,1,{generateMipmaps:!0,type:nt?Nn:nn,minFilter:xi,samples:Oe.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace})}const Te=M.state.transmissionRenderTarget[$.id],Le=$.viewport||O;Te.setSize(Le.z*S.transmissionResolutionScale,Le.w*S.transmissionResolutionScale);const Re=S.getRenderTarget(),Ue=S.getActiveCubeFace(),ke=S.getActiveMipmapLevel();S.setRenderTarget(Te),S.getClearColor(q),N=S.getClearAlpha(),N<1&&S.setClearColor(16777215,.5),S.clear(),Z&&me.render(ee);const Ze=S.toneMapping;S.toneMapping=Dn;const Ve=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),we===!0&&De.setGlobalState(S.clippingPlanes,$),li(C,ee,$),F.updateMultisampleRenderTarget(Te),F.updateRenderTargetMipmap(Te),ne.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let ft=0,St=Y.length;ft<St;ft++){const At=Y[ft],{object:_t,geometry:Ge,material:ht,group:ot}=At;if(ht.side===Mn&&_t.layers.test($.layers)){const $t=ht.side;ht.side=Wt,ht.needsUpdate=!0,pn(_t,ee,$,Ge,ht,ot),ht.side=$t,ht.needsUpdate=!0,nt=!0}}nt===!0&&(F.updateMultisampleRenderTarget(Te),F.updateRenderTargetMipmap(Te))}S.setRenderTarget(Re,Ue,ke),S.setClearColor(q,N),Ve!==void 0&&($.viewport=Ve),S.toneMapping=Ze}function li(C,Y,ee){const $=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,Te=C.length;j<Te;j++){const Le=C[j],{object:Re,geometry:Ue,group:ke}=Le;let Ze=Le.material;Ze.allowOverride===!0&&$!==null&&(Ze=$),Re.layers.test(ee.layers)&&pn(Re,Y,ee,Ue,Ze,ke)}}function pn(C,Y,ee,$,j,Te){C.onBeforeRender(S,Y,ee,$,j,Te),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(S,Y,ee,$,C,Te),j.transparent===!0&&j.side===Mn&&j.forceSinglePass===!1?(j.side=Wt,j.needsUpdate=!0,S.renderBufferDirect(ee,Y,$,j,C,Te),j.side=ri,j.needsUpdate=!0,S.renderBufferDirect(ee,Y,$,j,C,Te),j.side=Mn):S.renderBufferDirect(ee,Y,$,j,C,Te),C.onAfterRender(S,Y,ee,$,j,Te)}function Ye(C,Y,ee){Y.isScene!==!0&&(Y=ue);const $=E.get(C),j=M.state.lights,Te=M.state.shadowsArray,Le=j.state.version,Re=pe.getParameters(C,j.state,Te,Y,ee),Ue=pe.getProgramCacheKey(Re);let ke=$.programs;$.environment=C.isMeshStandardMaterial?Y.environment:null,$.fog=Y.fog,$.envMap=(C.isMeshStandardMaterial?le:Q).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,ke===void 0&&(C.addEventListener("dispose",zt),ke=new Map,$.programs=ke);let Ze=ke.get(Ue);if(Ze!==void 0){if($.currentProgram===Ze&&$.lightsStateVersion===Le)return En(C,Re),Ze}else Re.uniforms=pe.getUniforms(C),C.onBeforeCompile(Re,S),Ze=pe.acquireProgram(Re,Ue),ke.set(Ue,Ze),$.uniforms=Re.uniforms;const Ve=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=De.uniform),En(C,Re),$.needsLights=Yu(C),$.lightsStateVersion=Le,$.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.lightProbe.value=j.state.probe,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.directionalShadowMap.value=j.state.directionalShadowMap,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotShadowMap.value=j.state.spotShadowMap,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMap.value=j.state.pointShadowMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),$.currentProgram=Ze,$.uniformsList=null,Ze}function on(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Ts.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function En(C,Y){const ee=E.get(C);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function or(C,Y,ee,$,j){Y.isScene!==!0&&(Y=ue),F.resetTextureUnits();const Te=Y.fog,Le=$.isMeshStandardMaterial?Y.environment:null,Re=B===null?S.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:bi,Ue=($.isMeshStandardMaterial?le:Q).get($.envMap||Le),ke=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ze=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!ee.morphAttributes.position,nt=!!ee.morphAttributes.normal,ft=!!ee.morphAttributes.color;let St=Dn;$.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(St=S.toneMapping);const At=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,_t=At!==void 0?At.length:0,Ge=E.get($),ht=M.state.lights;if(we===!0&&(Be===!0||C!==U)){const Ht=C===U&&$.id===k;De.setState($,C,Ht)}let ot=!1;$.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==ht.state.version||Ge.outputColorSpace!==Re||j.isBatchedMesh&&Ge.batching===!1||!j.isBatchedMesh&&Ge.batching===!0||j.isBatchedMesh&&Ge.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ge.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ge.instancing===!1||!j.isInstancedMesh&&Ge.instancing===!0||j.isSkinnedMesh&&Ge.skinning===!1||!j.isSkinnedMesh&&Ge.skinning===!0||j.isInstancedMesh&&Ge.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ge.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ge.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ge.instancingMorph===!1&&j.morphTexture!==null||Ge.envMap!==Ue||$.fog===!0&&Ge.fog!==Te||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==De.numPlanes||Ge.numIntersection!==De.numIntersection)||Ge.vertexAlphas!==ke||Ge.vertexTangents!==Ze||Ge.morphTargets!==Ve||Ge.morphNormals!==nt||Ge.morphColors!==ft||Ge.toneMapping!==St||Ge.morphTargetsCount!==_t)&&(ot=!0):(ot=!0,Ge.__version=$.version);let $t=Ge.currentProgram;ot===!0&&($t=Ye($,Y,j));let Ri=!1,Qt=!1,lr=!1;const vt=$t.getUniforms(),Zt=Ge.uniforms;if(ve.useProgram($t.program)&&(Ri=!0,Qt=!0,lr=!0),$.id!==k&&(k=$.id,Qt=!0),Ri||U!==C){ve.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(D,"projectionMatrix",C.projectionMatrix),vt.setValue(D,"viewMatrix",C.matrixWorldInverse);const jt=vt.map.cameraPosition;jt!==void 0&&jt.setValue(D,We.setFromMatrixPosition(C.matrixWorld)),Oe.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),U!==C&&(U=C,Qt=!0,lr=!0)}if(Ge.needsLights&&(ht.state.directionalShadowMap.length>0&&vt.setValue(D,"directionalShadowMap",ht.state.directionalShadowMap,F),ht.state.spotShadowMap.length>0&&vt.setValue(D,"spotShadowMap",ht.state.spotShadowMap,F),ht.state.pointShadowMap.length>0&&vt.setValue(D,"pointShadowMap",ht.state.pointShadowMap,F)),j.isSkinnedMesh){vt.setOptional(D,j,"bindMatrix"),vt.setOptional(D,j,"bindMatrixInverse");const Ht=j.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),vt.setValue(D,"boneTexture",Ht.boneTexture,F))}j.isBatchedMesh&&(vt.setOptional(D,j,"batchingTexture"),vt.setValue(D,"batchingTexture",j._matricesTexture,F),vt.setOptional(D,j,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",j._indirectTexture,F),vt.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",j._colorsTexture,F));const ln=ee.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&qe.update(j,ee,$t),(Qt||Ge.receiveShadow!==j.receiveShadow)&&(Ge.receiveShadow=j.receiveShadow,vt.setValue(D,"receiveShadow",j.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Zt.envMap.value=Ue,Zt.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&Y.environment!==null&&(Zt.envMapIntensity.value=Y.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=d_()),Qt&&(vt.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ge.needsLights&&Bn(Zt,lr),Te&&$.fog===!0&&ze.refreshFogUniforms(Zt,Te),ze.refreshMaterialUniforms(Zt,$,W,z,M.state.transmissionRenderTarget[C.id]),Ts.upload(D,on(Ge),Zt,F)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ts.upload(D,on(Ge),Zt,F),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(D,"center",j.center),vt.setValue(D,"modelViewMatrix",j.modelViewMatrix),vt.setValue(D,"normalMatrix",j.normalMatrix),vt.setValue(D,"modelMatrix",j.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ht=$.uniformsGroups;for(let jt=0,Gs=Ht.length;jt<Gs;jt++){const ci=Ht[jt];fe.update(ci,$t),fe.bind(ci,$t)}}return $t}function Bn(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Yu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,Y,ee){const $=E.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),E.get(C.texture).__webglTexture=Y,E.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){const ee=E.get(C);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0};const Zu=D.createFramebuffer();this.setRenderTarget=function(C,Y=0,ee=0){B=C,T=Y,I=ee;let $=null,j=!1,Te=!1;if(C){const Re=E.get(C);if(Re.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(D.FRAMEBUFFER,Re.__webglFramebuffer),O.copy(C.viewport),H.copy(C.scissor),G=C.scissorTest,ve.viewport(O),ve.scissor(H),ve.setScissorTest(G),k=-1;return}else if(Re.__webglFramebuffer===void 0)F.setupRenderTarget(C);else if(Re.__hasExternalTextures)F.rebindTextures(C,E.get(C.texture).__webglTexture,E.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ze=C.depthTexture;if(Re.__boundDepthTexture!==Ze){if(Ze!==null&&E.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(C)}}const Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Te=!0);const ke=E.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ke[Y])?$=ke[Y][ee]:$=ke[Y],j=!0):C.samples>0&&F.useMultisampledRTT(C)===!1?$=E.get(C).__webglMultisampledFramebuffer:Array.isArray(ke)?$=ke[ee]:$=ke,O.copy(C.viewport),H.copy(C.scissor),G=C.scissorTest}else O.copy(K).multiplyScalar(W).floor(),H.copy(ie).multiplyScalar(W).floor(),G=be;if(ee!==0&&($=Zu),ve.bindFramebuffer(D.FRAMEBUFFER,$)&&ve.drawBuffers(C,$),ve.viewport(O),ve.scissor(H),ve.setScissorTest(G),j){const Re=E.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re.__webglTexture,ee)}else if(Te){const Re=Y;for(let Ue=0;Ue<C.textures.length;Ue++){const ke=E.get(C.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,ke.__webglTexture,ee,Re)}}else if(C!==null&&ee!==0){const Re=E.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,ee)}k=-1},this.readRenderTargetPixels=function(C,Y,ee,$,j,Te,Le,Re=0){if(!(C&&C.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=E.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ue=Ue[Le]),Ue){ve.bindFramebuffer(D.FRAMEBUFFER,Ue);try{const ke=C.textures[Re],Ze=ke.format,Ve=ke.type;if(!Oe.textureFormatReadable(Ze)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ve)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-$&&ee>=0&&ee<=C.height-j&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re),D.readPixels(Y,ee,$,j,xe.convert(Ze),xe.convert(Ve),Te))}finally{const ke=B!==null?E.get(B).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ee,$,j,Te,Le,Re=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=E.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ue=Ue[Le]),Ue)if(Y>=0&&Y<=C.width-$&&ee>=0&&ee<=C.height-j){ve.bindFramebuffer(D.FRAMEBUFFER,Ue);const ke=C.textures[Re],Ze=ke.format,Ve=ke.type;if(!Oe.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.bufferData(D.PIXEL_PACK_BUFFER,Te.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re),D.readPixels(Y,ee,$,j,xe.convert(Ze),xe.convert(Ve),0);const ft=B!==null?E.get(B).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,ft);const St=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lh(D,St,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Te),D.deleteBuffer(nt),D.deleteSync(St),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,ee=0){const $=Math.pow(2,-ee),j=Math.floor(C.image.width*$),Te=Math.floor(C.image.height*$),Le=Y!==null?Y.x:0,Re=Y!==null?Y.y:0;F.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,ee,0,0,Le,Re,j,Te),ve.unbindTexture()};const ju=D.createFramebuffer(),Ju=D.createFramebuffer();this.copyTextureToTexture=function(C,Y,ee=null,$=null,j=0,Te=null){Te===null&&(j!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=j,j=0):Te=0);let Le,Re,Ue,ke,Ze,Ve,nt,ft,St;const At=C.isCompressedTexture?C.mipmaps[Te]:C.image;if(ee!==null)Le=ee.max.x-ee.min.x,Re=ee.max.y-ee.min.y,Ue=ee.isBox3?ee.max.z-ee.min.z:1,ke=ee.min.x,Ze=ee.min.y,Ve=ee.isBox3?ee.min.z:0;else{const ln=Math.pow(2,-j);Le=Math.floor(At.width*ln),Re=Math.floor(At.height*ln),C.isDataArrayTexture?Ue=At.depth:C.isData3DTexture?Ue=Math.floor(At.depth*ln):Ue=1,ke=0,Ze=0,Ve=0}$!==null?(nt=$.x,ft=$.y,St=$.z):(nt=0,ft=0,St=0);const _t=xe.convert(Y.format),Ge=xe.convert(Y.type);let ht;Y.isData3DTexture?(F.setTexture3D(Y,0),ht=D.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(F.setTexture2DArray(Y,0),ht=D.TEXTURE_2D_ARRAY):(F.setTexture2D(Y,0),ht=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);const ot=D.getParameter(D.UNPACK_ROW_LENGTH),$t=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ri=D.getParameter(D.UNPACK_SKIP_PIXELS),Qt=D.getParameter(D.UNPACK_SKIP_ROWS),lr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,At.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,At.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve);const vt=C.isDataArrayTexture||C.isData3DTexture,Zt=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const ln=E.get(C),Ht=E.get(Y),jt=E.get(ln.__renderTarget),Gs=E.get(Ht.__renderTarget);ve.bindFramebuffer(D.READ_FRAMEBUFFER,jt.__webglFramebuffer),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gs.__webglFramebuffer);for(let ci=0;ci<Ue;ci++)vt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,E.get(C).__webglTexture,j,Ve+ci),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,E.get(Y).__webglTexture,Te,St+ci)),D.blitFramebuffer(ke,Ze,Le,Re,nt,ft,Le,Re,D.DEPTH_BUFFER_BIT,D.NEAREST);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||E.has(C)){const ln=E.get(C),Ht=E.get(Y);ve.bindFramebuffer(D.READ_FRAMEBUFFER,ju),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ju);for(let jt=0;jt<Ue;jt++)vt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ln.__webglTexture,j,Ve+jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ln.__webglTexture,j),Zt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,Te,St+jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ht.__webglTexture,Te),j!==0?D.blitFramebuffer(ke,Ze,Le,Re,nt,ft,Le,Re,D.COLOR_BUFFER_BIT,D.NEAREST):Zt?D.copyTexSubImage3D(ht,Te,nt,ft,St+jt,ke,Ze,Le,Re):D.copyTexSubImage2D(ht,Te,nt,ft,ke,Ze,Le,Re);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Zt?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(ht,Te,nt,ft,St,Le,Re,Ue,_t,Ge,At.data):Y.isCompressedArrayTexture?D.compressedTexSubImage3D(ht,Te,nt,ft,St,Le,Re,Ue,_t,At.data):D.texSubImage3D(ht,Te,nt,ft,St,Le,Re,Ue,_t,Ge,At):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Te,nt,ft,Le,Re,_t,Ge,At.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Te,nt,ft,At.width,At.height,_t,At.data):D.texSubImage2D(D.TEXTURE_2D,Te,nt,ft,Le,Re,_t,Ge,At);D.pixelStorei(D.UNPACK_ROW_LENGTH,ot),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$t),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ri),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,lr),Te===0&&Y.generateMipmaps&&D.generateMipmap(ht),ve.unbindTexture()},this.initRenderTarget=function(C){E.get(C).__webglFramebuffer===void 0&&F.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?F.setTextureCube(C,0):C.isData3DTexture?F.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?F.setTexture2DArray(C,0):F.setTexture2D(C,0),ve.unbindTexture()},this.resetState=function(){T=0,I=0,B=null,ve.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class Hs extends Ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;const n=this,r=t.color!==void 0?new Xe(t.color):new Xe(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Hs.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,d=new Cn,u=new V,h=new V,f=new V,g=new it,v=new V(0,0,-1),m=new xt,p=new V,b=new V,_=new xt,x=new it,M=this.camera,y=new bn(s,a,{samples:c,type:Nn}),w=new Xt({name:l.name!==void 0?l.name:"unspecified",uniforms:cu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=y.texture,w.uniforms.color.value=r,w.uniforms.textureMatrix.value=x,this.material=w,this.onBeforeRender=function(R,S,A){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(A.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(h,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(h),g.extractRotation(A.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),b.subVectors(h,v),b.reflect(u).negate(),b.add(h),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(u),M.lookAt(b),M.far=A.far,M.updateMatrixWorld(),M.projectionMatrix.copy(A.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(M.projectionMatrix),x.multiply(M.matrixWorldInverse),x.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(u,h),d.applyMatrix4(M.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const I=M.projectionMatrix;_.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],_.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],_.z=-1,_.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(_)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-o,I.elements[14]=m.w,n.visible=!1;const B=R.getRenderTarget(),k=R.xr.enabled,U=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(y),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,M),R.xr.enabled=k,R.shadowMap.autoUpdate=U,R.setRenderTarget(B);const O=A.viewport;O!==void 0&&R.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),n.material.dispose()}}}Hs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function p_(i){i.traverse(o=>o.layers.enable(1));const e=new Hs(new qt(120,120),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.001,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:new it},color:{value:new Xe}},vertexShader:`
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
        }`}});e.camera.layers.set(1);const t=e.material;t.transparent=!0,t.depthWrite=!1,e.rotation.x=-Math.PI/2,e.renderOrder=-2;const n=e.onBeforeRender.bind(e),r=new it,s=new it;let a=!0;return e.onBeforeRender=(...o)=>{const l=o[2];!a&&r.equals(l.matrixWorld)&&s.equals(l.projectionMatrix)||(n(...o),r.copy(l.matrixWorld),s.copy(l.projectionMatrix),a=!1)},{mirror:e,invalidate(){a=!0}}}const mc=`varying float energy,seed,note,tilt;\r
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
`,gc=`uniform float time,aspect,pixelRatio,layer,variants;\r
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
`,_r=[[1668818,6600182],[166097,5227511],[38823,5099745],[31083,5093036],[3706428,8505220],[6856504,11457921],[11514923,14477173],[16498733,16773494],[16752640,16766287],[16088064,16758605],[15092249,16747109],[13840175,15037299],[12720219,15753874],[8069026,12216520],[5320104,9795021],[3162015,7964363]].map(i=>i.map(e=>new Xe(e)));function m_(i){const e={value:1},t={value:0},n={value:1},r={value:1},s={value:new it},a={value:0},o={value:0},l={value:Array.from({length:4},()=>new V(0,0,-10))};let c=0,d=0,u=1;function h(y,w,R){for(const S of f)S.fromLight.copy(S.lightHue.value),S.fromDark.copy(S.darkHue.value);if(d=(d+5)%_r.length,u=R?1:0,R){g(0);return}l.value[c].set(y,w,o.value),c=(c+1)%l.value.length}const f=[0,12].map(y=>({offset:y,lightHue:{value:new Xe},darkHue:{value:new Xe},fromLight:new Xe,fromDark:new Xe}));function g(y){o.value+=y;const w=o.value/24+d;u=Math.min(1,u+y/1.6);const R=1-mt.smoothstep(u,0,1),S=mt.smoothstep(w%1,0,1);for(const{offset:A,lightHue:T,darkHue:I,fromLight:B,fromDark:k}of f){const U=(Math.floor(w)+A)%_r.length,O=_r[U],H=_r[(U+1)%_r.length];T.value.lerpColors(O[0],H[0],S).convertLinearToSRGB().lerp(B,R),I.value.lerpColors(O[1],H[1],S).convertLinearToSRGB().lerp(k,R)}}g(0);const v=new ni,m=Math.random,p=74,b=new uf().load(new URL("/ipod/assets/music-notes-B852g1zj.png",import.meta.url).href,i,void 0,i);b.flipY=!1;const _=Math.floor(m()*p);for(let y=0;y<2;y++){const w=y===0?4800:3200,R=y===0?8:6,S=new Float32Array((w+R)*3),A=new Float32Array(w+R);for(let Se=0;Se<w+R;Se++){S[Se*3]=Se<w?m():(Se-w+.35*y)/R;const K=Math.floor(m()*18);S[Se*3+1]=(K+.5+(m()-.5)*.65)/18,S[Se*3+2]=m(),Se>=w&&(A[Se]=1+(_+(Se-w)*17+y*9)%p)}const T=new wt;T.setAttribute("position",new fn(S.subarray(0,w*3),3));const I=new Xt({transparent:!0,depthWrite:!1,uniforms:{time:t,aspect:n,viewportHeight:r,rotation:s,theme:a,noteAtlas:{value:b},variants:{value:p},pixelRatio:e,layer:{value:y},clock:o,impacts:l,lightHue:f[y].lightHue,darkHue:f[y].darkHue,bend:{value:new xt(m()*6.28,m()*6.28,1.1+m()*.8,1.9+m()*.9)}},vertexShader:gc,fragmentShader:mc}),B=new yd(T,I);B.frustumCulled=!1,B.renderOrder=-100+y,v.add(B);const k=new qt(1,1,160,32).translate(.5,.5,0),U=new Xt({uniforms:I.uniforms,defines:{WATER_SURFACE:1},vertexShader:gc,fragmentShader:mc,side:Mn,forceSinglePass:!0,transparent:!0,depthWrite:!1}),O=new Ke(k,U);O.frustumCulled=!1,O.renderOrder=-102+y,v.add(O);const H=[],G=[],q=[],N=[];for(let Se=0;Se<R;Se++){const K=w+Se;for(const[be,Ne]of[[-1,-1],[1,-1],[1,1],[-1,1]])H.push(S[K*3],S[K*3+1],S[K*3+2]),G.push(be,Ne),q.push(A[K]);const ie=Se*4;N.push(ie,ie+1,ie+2,ie,ie+2,ie+3)}const P=new wt;P.setAttribute("position",new rt(H,3)),P.setAttribute("corner",new rt(G,2)),P.setAttribute("glyph",new rt(q,1)),P.setIndex(N);const z=f[1-y],W=new Xt({uniforms:{...I.uniforms,lightHue:z.lightHue,darkHue:z.darkHue},defines:{NOTE_QUAD:1},vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,transparent:!0,depthWrite:!1}),ce=new Ke(P,W);ce.frustumCulled=!1,ce.renderOrder=-90+y,v.add(ce)}const x=new Xe;function M(y){const{lightHue:w,darkHue:R}=f[y];return"#"+x.lerpColors(w.value,R.value,a.value).getHexString(bi)}return{group:v,time:t,aspect:n,viewportHeight:r,pixelRatio:e,theme:a,rotation:s,advance:g,ripple:h,displayHue:M}}function g_(i,e,t,n){const{wheel:r,model:s}=t,a=new wu,o=new it,l=new Xr,c=new ae,d=new V,u=new Cn(new V(0,0,1),-r.z);function h(P){const z=i.getBoundingClientRect();return c.set((P.clientX-z.left)/z.width*2-1,1-(P.clientY-z.top)/z.height*2),a.setFromCamera(c,e),l.copy(a.ray).applyMatrix4(o.copy(s.matrixWorld).invert()),l.direction.z>=0||!l.intersectPlane(u,d)?!1:(d.y-=r.y,!0)}let f=null,g=!1,v=!1,m=null,p=0;const b=new ae,_=new ae;let x,M,y=!1;function w(){y=!0,Math.abs(_.x)>=Math.abs(_.y)?t.pressWheel(Math.sign(_.x),0):t.pressWheel(0,Math.sign(_.y))}function R(P){clearTimeout(M),t.releaseWheel(P),y=!1}let S=!1,A=!1;function T(){t.asleep||(x=window.setTimeout(()=>{S=!0,t.sleep()},1500))}let I=!1,B,k;function U(P){x=window.setTimeout(()=>{k=t.startScan(P),S=!!k},420)}function O(){clearTimeout(x),k?.(),k=void 0,S=!1}function H(){O(),t.setCenterPressed(!0);const P=t.centerHoldAction();return P?(x=window.setTimeout(()=>{S=!0,P()},650),!0):!1}i.addEventListener("keydown",P=>{if(P.key===" "){if(P.preventDefault(),P.stopImmediatePropagation(),P.repeat||A||I||B||f!==null)return;A=!0,t.pressWheel(0,-1),T();return}if(A){P.preventDefault(),P.stopImmediatePropagation();return}if((P.key==="ArrowLeft"||P.key==="ArrowRight")&&(t.canScan||B)){if(P.preventDefault(),P.stopImmediatePropagation(),P.repeat||B||I||f!==null)return;B=P.key;const z=P.key==="ArrowRight"?1:-1;t.pressWheel(z,0),U(z);return}P.key!=="Enter"||B||(P.preventDefault(),!(P.repeat||I||f!==null)&&(H()?I=!0:t.select()))}),i.addEventListener("keyup",P=>{if(P.key===" "&&A){A=!1;const z=S;O(),R(!1),z||t.togglePlayback();return}if(P.key===B){const z=S;B=void 0,O(),R(!1),z||t.skip(P.key==="ArrowRight"?1:-1);return}P.key!=="Enter"||f!==null||(t.setCenterPressed(!1),I&&(I=!1,S||t.select(),O()))});function G(){R(!0),t.setCenterPressed(!1),f=null,A=!1,B=void 0,I=!1,O()}i.addEventListener("blur",G),window.addEventListener("blur",G);const q=Math.PI/6;i.addEventListener("pointerdown",P=>{if(f!==null||A||I||B){P.stopImmediatePropagation();return}g=!1,!(!P.isPrimary||!h(P)||Math.hypot(d.x,d.y)>r.radius)&&(P.stopImmediatePropagation(),P.button===0&&(n(),i.focus({preventScroll:!0}),f=P.pointerId,i.setPointerCapture(f),g=!0,b.set(P.clientX,P.clientY),_.set(d.x,d.y),m=_.length()>=r.centerRadius?Math.atan2(-d.y,d.x):null,_.length()<r.centerRadius?H():(M=window.setTimeout(w,65),t.canScan&&Math.abs(_.x)>Math.abs(_.y)?U(Math.sign(_.x)):_.y<-Math.abs(_.x)&&T()),v=!1,p=0))},!0),i.addEventListener("pointermove",P=>{if(P.pointerId!==f)return;if(P.stopImmediatePropagation(),Math.hypot(P.clientX-b.x,P.clientY-b.y)>4&&(t.setCenterPressed(!1),R(!0),v=!0,O()),!h(P)||Math.hypot(d.x,d.y)<r.centerRadius){m=null;return}const z=Math.atan2(-d.y,d.x);if(m!==null){const W=z-m,ce=Math.atan2(Math.sin(W),Math.cos(W));p*ce<0&&(p=0),p+=ce;const Se=Math.trunc(p/q);if(v){const K=t.turnGameWheel(ce,Se!==0);Se&&(K||t.step(Se),p-=Se*q)}}m=z},!0),i.addEventListener("pointerup",P=>{if(P.pointerId!==f)return;P.stopImmediatePropagation(),f=null,t.setCenterPressed(!1);const z=S;if(O(),z||v||Math.hypot(P.clientX-b.x,P.clientY-b.y)>4){R(!0);return}_.length()>=r.centerRadius&&!y&&w(),R(!1),_.length()<r.centerRadius?t.select():_.y>Math.abs(_.x)?t.back():_.x<-Math.abs(_.y)?t.skip(-1):_.x>=Math.abs(_.y)?t.skip(1):t.togglePlayback()},!0);function N(P){P.pointerId===f&&G()}i.addEventListener("lostpointercapture",N),i.addEventListener("pointercancel",N,!0),i.addEventListener("click",P=>{g&&(P.stopImmediatePropagation(),g=!1)},!0)}const _c={type:"change"},al={type:"start"},Du={type:"end"},xs=new Xr,vc=new Cn,__=Math.cos(70*mt.DEG2RAD),Tt=new V,Jt=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ba=1e-6;class v_ extends _f{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ji.ROTATE,MIDDLE:Ji.DOLLY,RIGHT:Ji.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new jn,this._lastTargetPosition=new V,this._quat=new jn().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Us,this._sphericalDelta=new Us,this._scale=1,this._panOffset=new V,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new V,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M_.bind(this),this._onPointerDown=x_.bind(this),this._onPointerUp=y_.bind(this),this._onContextMenu=C_.bind(this),this._onMouseWheel=b_.bind(this),this._onKeyDown=E_.bind(this),this._onTouchStart=w_.bind(this),this._onTouchMove=T_.bind(this),this._onMouseDown=S_.bind(this),this._onMouseMove=A_.bind(this),this._interceptControlDown=R_.bind(this),this._interceptControlUp=P_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_c),this.update(),this.state=pt.NONE}update(e=null){const t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Jt:n>Math.PI&&(n-=Jt),r<-Math.PI?r+=Jt:r>Math.PI&&(r-=Jt),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Tt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(xs.origin.copy(this.object.position),xs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xs.direction))<__?this.object.lookAt(this.target):(vc.setFromNormalAndCoplanarPoint(this.object.up,this.target),xs.intersectPlane(vc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ba||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ba||this._lastTargetPosition.distanceToSquared(this.target)>ba?(this.dispatchEvent(_c),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Tt.copy(r).sub(this.target);let s=Tt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function x_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function M_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function y_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Du),this.state=pt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function S_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pt.DOLLY;break;case Ji.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}break;case Ji.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(al)}function A_(i){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function b_(i){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(i.preventDefault(),this.dispatchEvent(al),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Du))}function E_(i){this.enabled!==!1&&this._handleKeyDown(i)}function w_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=pt.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pt.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(al)}function T_(i){switch(this._trackPointer(i),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pt.NONE}}function C_(i){this.enabled!==!1&&i.preventDefault()}function R_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function P_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function L_(i,e,t,n){const r=new ae,s=new ae,a=new Us;let o=!1,l=0;function c(){o=!1,r.set(0,0)}i.addEventListener("start",()=>{c(),o=!0,s.set(i.getAzimuthalAngle(),i.getPolarAngle()),l=performance.now()}),i.addEventListener("change",()=>{if(!o)return;const u=i.getAzimuthalAngle(),h=i.getPolarAngle(),f=performance.now(),g=Math.max((f-l)/1e3,.004),v=-Math.expm1(-g/.035),m=u-s.x;r.x=mt.lerp(r.x,Math.atan2(Math.sin(m),Math.cos(m))/g,v),r.y=mt.lerp(r.y,(h-s.y)/g,v),s.set(u,h),l=f}),i.addEventListener("end",()=>{o=!1;const u=(performance.now()-l)/1e3;if(n.matches||u>=.12)return c();r.multiplyScalar(Math.exp(-u/.055)).clampLength(0,5)}),t.addEventListener("pointercancel",c,!0),window.addEventListener("blur",c);function d(u){if(o||r.lengthSq()===0)return;if(n.matches||r.length()<.08)return c();const h=.16,f=Math.exp(-u/h),g=h*(1-f);a.set(i.getDistance(),i.getPolarAngle()+r.y*g,i.getAzimuthalAngle()+r.x*g),a.phi=mt.clamp(a.phi,i.minPolarAngle,i.maxPolarAngle),a.makeSafe(),e.position.setFromSpherical(a).add(i.target),r.multiplyScalar(f),i.update()}return{stop:c,update:d}}function D_(i,e,t,n,r,s,a){const o=e.position.z,l=e.clone(),c=new v_(l,i);c.enableDamping=!1,c.minDistance=8,c.maxDistance=40,c.update();const d=L_(c,l,i,s),u=new V,h=new V,f=new it;c.addEventListener("change",()=>{t.quaternion.copy(l.quaternion).invert(),h.subVectors(c.target,u).applyQuaternion(t.quaternion),u.copy(c.target),e.position.x+=h.x,e.position.y+=h.y,e.position.z=c.getDistance();const w=f.makeRotationFromQuaternion(t.quaternion).elements;n.scale.set(Math.hypot(6.1*w[0],10.4*w[4],1.1*w[8])/6.1,Math.hypot(3*w[2],5*w[6],1.7*w[10])/1.7,1),t.updateMatrixWorld(!0),e.updateMatrixWorld(),a()});const g=new sn(0,0,0,"YXZ"),v=new sn(0,0,0,"YXZ"),m=new jn,p=new jn;let b=0,_=0;const x=new Us;let M;document.getElementById("reset-view").onclick=()=>{if(M)return;d.stop();const w=performance.now(),R=c.getDistance(),S=c.getAzimuthalAngle(),A=c.getPolarAngle(),T=c.target.clone(),I=e.position.clone(),B=_;c.enabled=!1,M=k=>{const U=s.matches?1:mt.clamp((k-w)/750,0,1),O=1-mt.smootherstep(U,0,1);c.target.copy(T).multiplyScalar(O),x.set(mt.lerp(o,R,O),mt.lerp(Math.PI/2,A,O),S*O),l.position.setFromSpherical(x).add(c.target),c.update(),e.position.set(I.x*O,I.y*O,x.radius),u.copy(c.target),_=B*O,b=c.getAzimuthalAngle(),a(),U===1&&(c.enabled=!0,M=void 0)},M(w)};function y(w,R){M?M(w):d.update(R),g.setFromQuaternion(l.quaternion,"YXZ");const S=g.y-b;_+=Math.atan2(Math.sin(S),Math.cos(S)),b=g.y,v.set(g.x*.32,.6*Math.tanh(_*.55),g.z*.32,"YXZ"),m.setFromEuler(v).invert(),p.slerp(m,s.matches?1:1-Math.exp(-R/.44)),r.makeRotationFromQuaternion(p)}return{gestureCamera:l,update:y,stop:()=>{d.stop(),M=void 0,c.enabled=!0}}}const vr=new V;function un(i,e,t,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;vr.copy(e),vr[n]=0,vr.normalize();const c=.5*a/(a+o),d=1-vr.angleTo(i)/l;return Math.sign(vr[t])===1?d*c:o/(a+o)+c+c*(1-d)}class Ns extends oi{constructor(e=1,t=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new V,c=new V,d=new V(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new V,m=.5/a;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=d.x*Math.sign(l.x)+c.x*s,u[p+1]=d.y*Math.sign(l.y)+c.y*s,u[p+2]=d.z*Math.sign(l.z)+c.z*s,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[b+0]=un(v,c,"z","y",s,n),f[b+1]=1-un(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),f[b+0]=1-un(v,c,"z","y",s,n),f[b+1]=1-un(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),f[b+0]=1-un(v,c,"x","z",s,e),f[b+1]=un(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),f[b+0]=1-un(v,c,"x","z",s,e),f[b+1]=1-un(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),f[b+0]=1-un(v,c,"x","y",s,e),f[b+1]=1-un(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),f[b+0]=un(v,c,"x","y",s,e),f[b+1]=1-un(v,c,"y","x",s,t);break}}static fromJSON(e){return new Ns(e.width,e.height,e.depth,e.segments,e.radius)}}const Iu=2.36,Uu=.485,Nu=.092;function Fu(i,e,t){const n=[];for(let r=0;r<4;r++){const s=(r===0||r===3?1:-1)*(i/2-t),a=(r<2?1:-1)*(e/2-t);for(let o=0;o<=12;o++){const l=(r+o/12)*Math.PI/2;n.push(new ae(s+t*Math.cos(l),a+t*Math.sin(l)))}}return n}function I_(i,e,t,n){const r=n.map(l=>new ae(i[3*l],i[3*l+2])),s=(r[0].y+r[2].y)/2,a=Fu(Iu,Uu,Nu),o=[...n];for(const l of a)l.y+=s,o.push(i.length/3),i.push(l.x,i[3*n[0]+1],l.y),e.push(0,-1,0);for(const l of dn.triangulateShape(r,[a]))t.push(...l.map(c=>o[c]))}function xc(i,e,t=!1){const n=[],r=[],s=[];for(const[o,l,c,d]of i){const u=Fu(o,l,c),h=u.flatMap((g,v)=>{const m=u[(v+1)%u.length];return!t||Math.abs(m.x-g.x)<1?[g]:Array.from({length:40},(p,b)=>g.clone().lerp(m,b/40))}),f=n.length/3;for(const g of h)if(n.push(g.x,g.y,d),t){const v=Math.max(0,-d-.035),m=(1-mt.smoothstep(Math.abs(g.x),.75,.94))*(1-mt.smoothstep(g.y,-.13,-.06))*mt.smoothstep(v,.02,.14),p=.09+.86*Math.exp(-7.8*v);s.push(p*(1-.66*m),.5)}if(f!==0)for(let g=0;g<h.length;g++){const v=f-h.length+g,m=f-h.length+(g+1)%h.length;r.push(v,m,v+h.length,m,m+h.length,v+h.length)}}const a=new wt;return a.setAttribute("position",new rt(n,3)),t&&a.setAttribute("uv",new rt(s,2)),a.setIndex(r),a.computeVertexNormals(),new Ke(a,e)}function U_(){const i=new ni,e=new hn({color:15196633,roughness:.36});i.add(xc([[Iu,Uu,Nu,-.016],[2.358,.483,.091,.001],[2.346,.471,.087,.007],[2.324,.449,.08,.009],[2.253,.378,.058,.009],[2.229,.354,.05,.006],[2.214,.339,.044,.001],[2.202,.327,.04,-.008],[2.196,.321,.038,-.04]],e));const t=new Uint8Array(256*4);for(let M=0;M<256;M++)t.set([M,M,M,255],4*M);const n=new Ko(t,256,1);n.magFilter=n.minFilter=It,n.needsUpdate=!0;const r=new hn({color:5460046,metalness:.65,roughness:.36}),s=r.clone();s.aoMap=n,i.add(xc([[2.196,.321,.038,-.039],[2.187,.311,.034,-.048],[2.175,.302,.032,-.067],[2.172,.3,.031,-.1],[2.17,.297,.03,-.15],[2.17,.297,.03,-.21],[2.17,.297,.03,-.28],[2.17,.297,.03,-.375]],s,!0));const a=new hn({color:1447190,roughness:.78}),o=new Ke(new oi(2.18,.305,.04),a);o.position.z=-.39,i.add(o);const l=30,c=.05,d=new Hr,u=.803,h=-.181,f=-.265,g=.0105;d.moveTo(-u,-.377),d.lineTo(u,-.377),d.lineTo(u,h-.012),d.quadraticCurveTo(u,h,u-.012,h);for(let M=l-1;M>=0;M--){const y=(M-(l-1)/2)*c;d.lineTo(y+g,h),d.lineTo(y+g,f),d.quadraticCurveTo(y,f-.012,y-g,f),d.lineTo(y-g,h)}d.lineTo(-u+.012,h),d.quadraticCurveTo(-u,h,-u,h-.012),d.closePath();const v=new hn({color:5657426,roughness:.66,envMapIntensity:.28}),m=new Ke(new Ds(d,{depth:.018,bevelThickness:.002,bevelSize:.002,bevelSegments:3}),v);m.rotation.x=Math.PI/2,m.position.y=-.053,i.add(m);const p=new Ke(new Ns(1.615,.039,.207,4,.013),v);p.position.set(0,-.089,-.277),i.add(p);const b=new pu(new Ns(.013,.007,.069,1,.0025),new hn({color:6840147,roughness:.48,metalness:.68,envMapIntensity:.38}),l);for(let M=0;M<l;M++)b.setMatrixAt(M,new it().makeTranslation((M-(l-1)/2)*c,-.067,-.233));i.add(b);const _=new Hr;_.moveTo(0,-.32),_.lineTo(.015,-.32),_.lineTo(.015,-.24),_.quadraticCurveTo(.022,-.21,.046,-.18),_.quadraticCurveTo(.064,-.153,.035,-.126),_.lineTo(.014,-.117),_.lineTo(.008,-.13),_.quadraticCurveTo(.055,-.15,.034,-.18),_.quadraticCurveTo(.006,-.213,0,-.24),_.closePath();const x=new Ds(_,{depth:.033,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2});for(const M of[-1,1]){const y=new Ke(x,r);y.rotation.x=Math.PI/2,y.scale.x=-M,y.position.set(M*1.077,.093,0),i.add(y)}return i.rotation.x=Math.PI/2,i}const yi={slotLength:13,slotWidth:3.5,capLength:10.8,capWidth:3.2,travel:2,depth:.55},vi=(-.32+.375)/2,Cr=-1.7,Cs=2.26,Fs=.24;function N_(i,e){const t=i.getAttribute("position"),n=Array.from(t.array),r=Array.from(i.getAttribute("normal").array),s=Array.from(i.index.array),[a,o,,,l,c]=s.splice(e,6),d=t.getY(a),u=[a,o,l,c].map(b=>new ae(t.getX(b),-t.getZ(b))),h=[],f=[],g=[{inset:0,drop:0,slope:0},{inset:.065,drop:.02,slope:.5},{inset:.13,drop:.08,slope:1},{inset:.16,drop:.16,slope:Math.PI/2},{inset:.16,drop:yi.depth,slope:Math.PI/2}];for(const{inset:b,drop:_,slope:x}of g){const M=[],y=[],w=(yi.slotWidth/2-b)/10,R=(yi.slotLength-yi.slotWidth)/20;for(let S=0;S<2;S++)for(let A=0;A<=40;A++){const T=(S-.5+A/40)*Math.PI,I=Math.cos(T),B=Math.sin(T),k=Cr+(S===0?R:-R)+w*I,U=-.34750000000000003+w*B;M.push(n.length/3),n.push(k,d-_/10,-U),y.push(new ae(k,U)),r.push(-I*Math.sin(x),Math.cos(x),B*Math.sin(x))}h.push(M),f.push(y)}const v=[],m=[];for(let b=0;b<96;b++){const _=2*Math.PI*b/96,x=Cs+Fs*Math.cos(_),M=vi+.32+Fs*Math.sin(_);v.push(new ae(x,-M)),m.push(n.length/3),n.push(x,d,M),r.push(0,1,0)}const p=[a,o,l,c,...h[0],...m];for(const b of dn.triangulateShape(u,[f[0],v]))s.push(...b.map(_=>p[_]));for(let b=1;b<h.length;b++){const _=h[b-1],x=h[b];for(let M=0;M<_.length;M++){const y=(M+1)%_.length;s.push(_[M],_[y],x[M],_[y],x[y],x[M])}}i.setIndex(s),i.setAttribute("position",new rt(n,3)),i.setAttribute("normal",new rt(r,3))}function Mc(i){return Math.max(3,Math.ceil(Math.PI/(4*Math.acos(1-Math.min(1,2e-4/i)))))}function Rs(i,e,t,n,r,s,a=!1,o=r,l=r,c){const d=[],u=[],h=[],f=a?56:Mc(t+r),g=a?32:Mc(Math.max(o,l)),v=4*(f+1),m=i/2-r-t,p=e/2-r-t;function b(M,y,w){const R=Math.cos(M),S=Math.sin(M),A=a&&M<0?2/2.45:1,T=t+r-w*(1-R**A),I=y+w*Math.sign(S)*Math.abs(S)**A,B=R**(2-A),k=Math.sign(S)*Math.abs(S)**(2-A),U=Math.hypot(B,k);for(let O=0;O<4;O++){const H=O===0||O===3?m:-m,G=O<2?p:-p;for(let q=0;q<=f;q++){const N=(O+q/f)*Math.PI/2,P=Math.cos(N),z=Math.sin(N);d.push(H+T*P,G+T*z,I),u.push(B*P/U,B*z/U,k/U)}}}for(let M=0;M<=g;M++)b((M/g-1)*Math.PI/2,0,o);for(let M=0;M<=g;M++)b(M/g*Math.PI/2,n,l);const _=d.length/3-v;for(let M=0;M<_;M+=v)for(let y=0;y<v;y++){const w=M+y,R=M+(y+1)%v;a&&M===g*v&&y===3*(f+1)-1?I_(d,u,h,[w,R,R+v,w+v]):h.push(w,R,w+v,R,R+v,w+v)}for(const[M,y,w]of[[0,-o,-1],[_,n+l,1]]){if(w>0&&c){const S=Array.from({length:v},(T,I)=>new ae(d[3*(M+I)],d[3*(M+I)+1])),A=S.map((T,I)=>M+I);for(const T of c)A.push(d.length/3),d.push(T.x,T.y,y),u.push(0,0,1);for(const T of dn.triangulateShape(S,[c]))h.push(...T.map(I=>A[I]));continue}const R=d.length/3;d.push(0,0,y),u.push(0,0,w);for(let S=0;S<v;S++){const A=M+S,T=M+(S+1)%v;w>0?h.push(R,A,T):h.push(R,T,A)}}const x=new wt;return x.setAttribute("position",new rt(d,3)),x.setAttribute("normal",new rt(u,3)),x.setIndex(h),a&&N_(x,6*(g*v+f)),new Ke(x,s)}function xn(i,e=0,t=.35){return new hn({color:i,metalness:e,roughness:t})}function Vs(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const r=n.getContext("2d");t(r);const s=new sr(n);return s.colorSpace=kt,s.anisotropy=8,s}const Ou=new Path2D("M17.1 0.2C17.4 2.6 15.1 5.6 12.4 5.5C12.1 3.2 14.7 0.5 17.1 0.2Z M21.1 8.0C18.1 9.8 18.1 14.2 21.7 15.8C21.0 18.0 18.9 22.4 16.8 22.6C15.3 22.8 14.4 21.6 12.6 21.6C10.9 21.6 9.9 22.8 8.3 22.6C5.9 22.3 2.5 16.9 2.4 12.6C2.2 8.4 4.7 5.6 7.9 5.5C9.9 5.4 11.1 6.7 12.5 6.7C13.9 6.7 15.3 5.2 17.3 5.4C18.8 5.4 20.1 6.2 21.1 8Z"),F_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 221 38" fill-rule="evenodd">
  <!-- Outlines traced from ITE EMC & Safety Marks, page 3, Monrad Monsen (2009).
       https://ewh.ieee.org/r5/denver/rockymountainemc/archive/2009/Dec_2009/RMCEMC_Standards_20091215.pdf -->
  <path id="fcc" d="M4.49 1.59C3.87 1.85 2.84 2.71 2.21 3.52 1.08 4.95 1.06 5.31 1.2 20.82L1.34 36.66 4.42 36.82 7.49 36.98 7.49 29.45 7.49 21.91 13.41 22.06 19.32 22.21 20.61 25.37C25.72 37.95 43.42 40.9 52.42 30.68 55.19 27.54 55.15 27.3 51.92 27.3 49.72 27.3 48.84 27.61 46.92 29.08 35.65 37.68 19.74 26.19 25.95 13.93 29.73 6.47 40.25 4.62 47.2 10.19 48.81 11.48 49.69 11.77 51.88 11.77 55.24 11.77 55.25 11.45 51.93 8.04 47.84 3.84 44.28 2.41 37.95 2.41 33.12 2.41 32.58 2.52 29.16 4.28 24.82 6.52 21.67 9.98 20.3 14.04L19.34 16.86 13.4 17.01 7.45 17.16 7.61 12.46 7.76 7.76 14.18 7.49 20.61 7.23 20.77 4.15 20.93 1.07 13.27 1.1C9.06 1.12 5.11 1.34 4.49 1.59M34.66 9.32C25.62 12.55 23.88 22.73 31.47 28.06 35.45 30.86 42.18 30.56 45.78 27.44 47.02 26.36 48.7 24.05 48.7 23.43 48.7 22.56 43.78 23.02 42.36 24.02 38.98 26.41 34.71 25.69 32.63 22.38 29.07 16.68 36.59 11.03 42.36 15.06 43.89 16.13 48.7 16.47 48.7 15.51 48.7 15.21 47.71 13.88 46.5 12.57 43.26 9.05 38.82 7.84 34.66 9.32"/>
  <path id="ce" d="M76.01 1.87C64.6 5.81 60.52 20.52 68.16 30.18 71.09 33.88 75.8 36.44 80.89 37.09L84.27 37.52 84.27 34.62 84.27 31.72 81.07 31.42C66.29 29.99 65.98 7.8 80.72 6.58L84.27 6.28 84.27 3.46 84.27 0.64 81.86 0.67C80.53 0.68 77.9 1.22 76.01 1.87M108.57 1.35C104.88 2.21 102.83 3.47 99.88 6.67 96.19 10.68 95.04 13.59 95.01 19 94.97 28.57 101.71 36.01 111.48 37.17L114.54 37.54 114.54 34.55 114.54 31.56 112.23 31.56C107.86 31.56 102.26 27.51 101.31 23.67L100.88 21.9 106.1 21.9 111.32 21.9 111.32 19 111.32 16.1 106.17 16.1C100.47 16.1 100.3 15.94 102.34 12.32 104.09 9.21 107.7 6.93 111.48 6.57L114.54 6.28 114.54 3.46C114.54 0.32 113.9 0.09 108.57 1.35"/>
  <path id="vcci" d="M131.84 2.5C128.39 2.88 127.65 3.12 127.21 3.97 125.74 6.79 125.9 32.55 127.39 34.19 129.53 36.56 168.3 36.82 170.74 34.49 171.79 33.49 172.37 25.91 172.2 15.18 172.01 2.44 172.45 3.22 164.92 2.44 158.77 1.8 137.73 1.84 131.84 2.5M136.48 3.82C131.39 4.06 129.31 4.34 129.03 4.8 127.82 6.75 127.37 30.05 128.51 32.16 129.39 33.8 131.34 33.96 150.54 33.96 167.05 33.95 168.53 33.88 169.3 33.11 170.06 32.35 170.16 30.93 170.3 18.78 170.45 5.44 170.44 5.29 169.44 4.75 167.35 3.63 150.25 3.15 136.48 3.82M139.6 7.15C131.34 7.56 131.5 7.44 131.36 13.54 131.13 23.65 131.47 28.68 132.44 29.69 133.8 31.09 164.45 31.17 165.85 29.78 167.5 28.13 167.89 11.13 166.33 8.72 165.75 7.82 165.08 7.66 160.78 7.39 152.24 6.87 146.58 6.81 139.6 7.15M135.62 8.87L133.4 9.07 133.09 12.02C132.71 15.56 132.96 27.82 133.42 28.27 134.87 29.72 163.31 29.58 164.77 28.12 165.22 27.68 165.44 25.09 165.56 18.79L165.73 10.06 164.61 9.45C163.5 8.83 140.95 8.38 135.62 8.87M149.87 12.74C146.92 14.52 145.8 19.11 147.51 22.33 149.07 25.26 153.61 27 156.15 25.64 157.86 24.72 156.74 23.78 154.27 24.07 147.9 24.83 146.02 15.48 152.23 13.91 153.3 13.64 154.51 13.62 155.17 13.86 156.39 14.32 157.18 13.64 156.75 12.51 156.4 11.59 151.49 11.75 149.87 12.74M137.61 18.76L137.61 24.22 138.98 24.22C140.22 24.22 140.64 23.74 143.26 19.32 146.1 14.52 146.6 13.3 145.72 13.3 144.95 13.3 143.78 13.87 143.78 14.24 143.78 14.92 139.86 21.38 139.45 21.38 139.22 21.38 139.03 19.56 139.03 17.34 139.03 14.07 138.9 13.3 138.32 13.3 137.73 13.3 137.61 14.22 137.61 18.76M159.58 13.64C159.15 13.79 158.98 15.32 158.98 19.04 158.98 23.91 159.04 24.22 159.93 24.22 160.82 24.22 160.88 23.91 160.88 19.03 160.88 13.88 160.72 13.23 159.58 13.64M150.94 16.93C149.71 18.5 149.71 19.21 150.94 20.95 151.7 22.02 152.29 22.32 153.59 22.32 155.65 22.32 155.54 21.43 153.37 20.46 151.15 19.46 151.49 17.49 153.95 17.03 155.65 16.72 155.38 15.67 153.59 15.67 152.36 15.67 151.67 16 150.94 16.93"/>
  <path id="ctick" d="M196.43 1.15C187.3 3.35 182.18 10.05 182.18 19.8 182.18 25.72 183.53 29.21 187.25 32.93 190.98 36.66 194.46 38 200.44 38 208.6 38 213.24 35.37 217.19 28.52 219.33 24.8 220.23 16.87 218.77 14.51 218.6 14.24 215.39 17.09 211.64 20.84 202.56 29.93 201.19 30.96 199.43 30.04 196.39 28.46 195.74 27.31 195.08 22.24 194.12 14.91 195.51 11.74 199.69 11.74L201.61 11.74 202 15.33C202.59 20.93 203.13 20.95 208.77 15.55 214.71 9.86 215.71 8.82 215.71 8.39 215.71 8.21 214.64 7.04 213.34 5.79 209.11 1.76 201.99-0.2 196.43 1.15"/>
</svg>
`,O_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 115.405 32.127">\r
  <!-- Steve Jobs, via https://commons.wikimedia.org/wiki/File:Steve_Jobs_signature.svg -->\r
  <path d="M1.083,21.714c3.581-2.6,7.1-5.293,10.52-8.1c1.794-1.473,3.783-2.999,5.189-4.868c2.44-3.243,1.304,1.738,0.855,3.121 c-0.392,1.207-0.931,2.358-1.563,3.457c-1.505,2.619-3.861,0.331-5.184-1.121c-0.653-0.717-1.71,0.348-1.061,1.061 c3.236,3.553,6.17,3.802,8.373-0.771c0.411-0.853,3.811-9.377,0.066-8.854c-1.528,0.214-2.325,1.848-3.267,2.883 c-1.52,1.671-3.338,3.101-5.079,4.529c-3.118,2.56-6.345,4.997-9.609,7.367C-0.448,20.981,0.299,22.283,1.083,21.714 L1.083,21.714z"/>\r
  <path d="M34.325,0.086c-3.309,1.644-6.099,4.23-8.26,7.193c-1.268,1.736-4.383,7.741-1.497,9.432 c3.147,1.844,13.155-6.106,11.57-9.438c-1.793-3.77-9.793,6.985-8.197,10.557c3.325,7.448,11.625-7.326,12.744-9.718 c0.405-0.867-0.772-1.587-1.295-0.758c-0.875,1.388-5.464,8.436-2.558,9.796c3.772,1.766,6.271-4.255,7.262-6.885 c0.304-0.808-0.965-1.308-1.371-0.578c-2.206,3.96,2.027,6.27,5.157,3.536c1.328-1.16,3.15-2.747,2.881-4.689 c-0.153-1.101-1.688-0.436-2.137-0.084c-0.991,0.776-7.61,7.429-4.212,8.534c3.96,1.288,8.636-5.643,10.605-8.206 c-0.432-0.253-0.863-0.505-1.295-0.758c-0.787,1.513-3.6,5.72-2.333,7.425c0.219,0.294,0.481,0.409,0.847,0.345 c1.644-0.294,2.851-2.355,3.911-3.477c1.404-1.484,2.392,0.462,3.896,1.148c4.396,2.006,7.931-4.104,9.641-7.017 c0.491-0.836-0.806-1.591-1.295-0.758c-1.625,2.769-4.58,8.313-8.505,6.003c-0.721-0.424-1.581-1.707-2.515-1.707 c-1.57,0-2.747,1.747-3.667,2.773c-2.387,2.666,0.693-2.785,1.314-3.979c0.459-0.883-0.72-1.506-1.295-0.758 c-0.854,1.111-1.775,2.167-2.71,3.21c-0.707,0.79-1.466,1.525-2.234,2.254c-0.257,0.243-3.767,2.461-3.641,1.776 c0.335-1.828,2.31-3.655,3.544-4.898c1.835-1.849-1.862,1.956-1.05,1.091c-0.508,0.395-1.015,0.788-1.522,1.183 c-2.008-0.513-2.705-1.243-2.092-2.19c-0.457-0.193-0.914-0.386-1.371-0.578c-0.328,0.871-0.728,1.7-1.145,2.531 c-0.62,1.238-4.406,3.866-3.55,1.079c0.577-1.88,1.687-3.707,2.732-5.365c-0.432-0.253-0.863-0.505-1.295-0.758 c-1.522,3.253-3.382,6.456-5.82,9.104c-0.553,0.6-4.986,4.088-4.255-0.784c0.201-1.337,0.949-2.581,1.619-3.729 c0.551-0.944,1.25-1.791,1.974-2.605c0.394-0.441,2.243-1.944,1.386-0.436c-1.058,1.863-3.002,3.444-4.676,4.723 c-2.249,1.716-5.183,3.079-4.252-1.311c1.006-4.749,5.503-8.842,9.717-10.936C35.949,0.95,35.188-0.343,34.325,0.086 L34.325,0.086z"/>\r
  <path d="M17.705,6.149c4.844,0.46,10.066,0.952,14.866-0.026c0.947-0.193,0.546-1.64-0.398-1.447 c-4.648,0.948-9.775,0.42-14.467-0.026C16.742,4.558,16.75,6.059,17.705,6.149L17.705,6.149z"/>\r
  <path d="M73.839,13.123c5.137,1.601,13.068-5.896,16.396-8.526c-0.393-0.303-0.785-0.605-1.178-0.909 c-2.965,4.024-5.973,8.018-9.006,11.989c-3.881,5.08-7.712,10.938-12.543,15.192c-0.728,0.641,0.338,1.697,1.061,1.061 c4.677-4.119,8.344-9.727,12.122-14.641c3.265-4.246,6.484-8.531,9.661-12.844C90.9,3.7,89.782,3.055,89.174,3.536 c-2.719,2.149-10.637,9.48-14.937,8.14C73.312,11.388,72.918,12.836,73.839,13.123L73.839,13.123z"/>\r
  <path d="M79.083,16.047c4.24-2.226,13.07-2.992,15.363-8.048c0.33-0.728-0.362-1.596-1.166-1.355 c-2.436,0.728-4.558,3.172-6.148,5.013c-2.701,3.128-1.733,7.558,2.788,4.679c2.242-1.428,3.884-4.233,5.197-6.472 c0.425-0.724-1.527-0.022-0.053,0.088c1.218,0.092,2.351-0.367,3.467-0.802c0.314-0.122,13.683-7.056,8.152-8.577 c-3.808-1.047-9.869,9.673-11.22,12.178c-1.656,3.071-1.266,7.479,2.846,4.199c0.989-0.79,9.202-9.808,4.883-10.704 c-0.347-0.071-0.651,0.048-0.847,0.345c-1.67,2.526-0.65,7.192,2.947,5.808c1.353-0.521,2.586-1.479,3.79-2.267 c1.241-0.813,5.406-3.459,3.909,0.065c-0.331,0.781-2.038,4.104-3.025,3.564c1.749,0.955,3.194,0.727,4.937,0.029 c0.887-0.355,0.5-1.807-0.398-1.447c-2.567,1.028-7.533-3.086-8.486,1.265c-0.478,2.181,2.471,2.936,3.933,2.329 c2.214-0.919,7.898-10.394,2.911-9.309c-1.693,0.368-3.09,1.28-4.537,2.207c-1.684,1.079-5.193,4.226-5.07,0.085 c0.105-3.545-1.487,1.916-2.311,3.142c-0.53,0.791-5.583,6.092-5.047,3.56c0.938-4.423,5.199-8.873,8.293-11.934 c0.264-0.261,2.646-1.719,1.65-0.61c-0.926,1.031-2.516,1.788-3.69,2.49c-1.163,0.695-5.667,3.901-7.067,2.852 c-0.322-0.241-0.846-0.06-1.026,0.269c-1.177,2.144-2.592,4.147-4.327,5.873c-2.763,1.215-3.564,1.003-2.408-0.636 c0.531-0.961,1.367-1.791,2.114-2.585c1.074-1.14,2.308-2.167,3.633-2.998c-0.211-0.655-0.499-0.646-0.865,0.026 c-0.697,0.575-1.428,1.104-2.191,1.587c-1.56,1.04-3.199,1.896-5.074,2.12c-2.245,0.268-4.637,1.64-6.612,2.677 C77.469,15.201,78.228,16.496,79.083,16.047L79.083,16.047z"/>\r
</svg>\r
`;function B_(i,e){const t=document.createElement("canvas");t.width=1220,t.height=2080;const n=t.getContext("2d",{willReadFrequently:!0});n.scale(2,2),n.fillStyle=n.strokeStyle="#fff",n.save(),n.translate(253,358),n.scale(4.45,4.45),n.fill(Ou),n.restore(),n.textAlign="center",n.font="500 79px Arial",n.fillText("iPod",305,599,153),n.save(),n.translate(305,704),n.scale(1.65,1.65),n.translate(-115.405/2,-32.127/2),new DOMParser().parseFromString(O_,"image/svg+xml").querySelectorAll("path").forEach(h=>n.fill(new Path2D(h.getAttribute("d")))),n.restore(),n.lineWidth=3.2,n.beginPath(),n.roundRect(251,809,108,49,7),n.stroke(),n.font="bold 30px Arial",n.fillText("30GB",305,845),n.font="10px Arial",n.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451),n.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426);const s=new DOMParser().parseFromString(F_,"image/svg+xml");n.save(),n.translate(305-221/2,930),s.querySelectorAll("path").forEach(h=>{n.fill(new Path2D(h.getAttribute("d")),"evenodd")}),n.restore();const a=n.getImageData(0,0,t.width,t.height),o=a.data,l=t.width*4;for(let h=0;h<o.length;h+=4){const f=h+3,g=o[f]/255;let v=0;if(g>0){const m=Math.min(o[f-8],o[f+8],o[f-2*l],o[f+2*l],o[f-l-4],o[f-l+4],o[f+l-4],o[f+l+4])/255;v=g*.4+m*.6}o[h]=255*(1-v),o[h+1]=12+43*g,o[h+2]=255-27*g}for(let h=3;h<o.length;h+=4)o[h]=255;n.putImageData(a,0,0);const c=new sr(t);c.colorSpace=Pn,c.anisotropy=8;const d=i.geometry.getAttribute("position"),u=[];for(let h=0;h<d.count;h++)u.push(.5-d.getX(h)/6.1,.5+d.getY(h)/10.4);i.geometry.setAttribute("uv",new rt(u,2)),e.roughness=1,e.roughnessMap=c,e.metalnessMap=c,e.bumpMap=c,e.bumpScale=.006}function qr(){const i=document.createElement("canvas");i.width=640,i.height=480;const e=i.getContext("2d");e.scale(2,2);const t=new sr(i);return t.colorSpace=kt,t.anisotropy=8,{ctx:e,texture:t}}const Ea=[..."0123456789"],wa=5;function k_(i){const{ctx:e,texture:t}=qr(),n=[];let r="",s="0",a=!1,o=0,l=0;function c(){const p=Ea.slice();for(r="";r.length<4;)r+=p.splice(Math.floor(Math.random()*p.length),1)[0];n.length=0,s="0",a=!1,o=l=0}function d(){return n.at(-1)?.score==="4A0B"}function u(p,b,_,x,M,y=!1){e.font=(y?"600 ":"")+x+'px "Source Sans 3", sans-serif',e.fillStyle=M,e.fillText(p,b,_)}function h(){const p="#273846",b="#566a7a";e.fillStyle="#f5f7f9",e.fillRect(0,0,320,240);const _=e.createLinearGradient(0,0,0,22);_.addColorStop(0,"#fbfdff"),_.addColorStop(1,"#adbcc9"),e.fillStyle=_,e.fillRect(0,0,320,22),e.textAlign="center",u(a?"Guess History":"1A2B",160,17,17,p,!0),e.textAlign="left",u("Guess",12,42,14,b,!0),e.textAlign="right",u("Result",306,42,14,b,!0);const x=n.slice(o,o+wa);if(x.length||(e.textAlign="center",u("Guess four different digits.",160,97,17,p),u("A: right position   B: other position",160,120,15,b)),x.forEach((M,y)=>{const w=47+y*23;e.fillStyle=y%2?"#f4f6f9":"#e5ecf2",e.fillRect(0,w,320,23),e.textAlign="left",u(String(o+y+1),12,w+17,14,b),u(M.code.split("").join("  "),51,w+18,18,p,!0),e.textAlign="right",u(M.score,306,w+18,18,p,!0)}),e.textAlign="center",a)u(x.length?o+1+"–"+(o+x.length)+" of "+n.length:"No guesses yet",160,191,16,p),u("Turn to scroll · Center to return",160,222,15,b);else if(d())u("Code cracked in "+n.length+"!",160,191,20,p,!0),u("Center: new game · Play: history",160,222,15,b);else{for(let M=0;M<4;M++){const y=84+M*39,w=M===s.length-1;e.fillStyle=w?"#337ccc":"#e0e7ee",e.fillRect(y,168,35,36),u(s[M]??"–",y+17.5,194,23,w?"#fff":p,!0)}u((s.length===4?"Center: submit":"Center: next digit")+" · Play: history",160,228,15,b)}t.needsUpdate=!0,i()}function f(){o=Math.max(0,n.length-wa)}function g(){a=!a,l=0,f(),h()}function v(p){l+=p;const b=Math.trunc(l/.2);if(b){if(l-=b*.2,a)o=Math.max(0,Math.min(Math.max(0,n.length-wa),o+b));else if(!d()){const _=s.slice(0,-1),x=Ea.filter(y=>!_.includes(y)),M=x.indexOf(s.slice(-1));s=_+x[((M+b)%x.length+x.length)%x.length]}h()}}function m(){if(a)return g();if(d())c();else if(s.length<4)s+=Ea.find(p=>!s.includes(p));else{const p=[...s].filter((_,x)=>r[x]===_).length,b=[...s].filter(_=>r.includes(_)).length;n.push({code:s,score:p+"A"+(b-p)+"B"}),s="0",f()}h()}return c(),{texture:t,hint:"Turn to change a digit. Center confirms. Play/Pause opens guess history.",open(){l=0,h()},close(){a=!1,f()},move:v,press:m,pause:g,back(){if(a)g();else if(!d()&&s.length>1)s=s.slice(0,-1),h();else return!1;return!0}}}const z_=[0,15,30,60,90,120],Ta=6e4;function H_(i,e){const t=Number(In("sleepDeadline"));let n=Number.isFinite(t)&&t>0?t:0,r;function s(){clearTimeout(r),n&&(n=0,rn("sleepDeadline","0"))}function a(){return Math.max(0,Math.ceil((n-Date.now())/Ta))}function o(){if(clearTimeout(r),!n)return;const c=a();c?r=window.setTimeout(o,n-Date.now()-(c-1)*Ta):(s(),i()),e()}const l={name:"Sleep Timer",value:()=>a()?a()+" min":"Off",children:z_.map(c=>({name:c?c+" Minutes":"Off",action(){return n=c?Date.now()+c*Ta:0,rn("sleepDeadline",String(n)),o(),"back"}}))};return document.addEventListener("visibilitychange",o),window.addEventListener("pageshow",o),{menu:l,remaining:a,update:o,cancel:s}}function V_(i,e,t,n){const r=Vs(640,64,()=>{}),s=r.image.getContext("2d"),a=new si({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}),o=i(new Ke(new qt(5.04,.504),a),0,e-1.48,t+.002);o.visible=!1;let l;function c(){clearTimeout(l),o.visible=!1,n()}return{hide:c,show(d){s.clearRect(0,0,640,64),s.font='600 32px "Source Sans 3", sans-serif';const u=Math.min(630,Math.ceil(s.measureText(d).width)+48),h=s.createLinearGradient(0,4,0,60);h.addColorStop(0,"#fff"),h.addColorStop(1,"#d5dee7"),s.fillStyle=h,s.strokeStyle="#788795",s.lineWidth=2,s.beginPath(),s.roundRect((640-u)/2,4,u,56,8),s.fill(),s.stroke(),s.fillStyle="#252b30",s.textAlign="center",s.textBaseline="middle",s.fillText(d,320,32),r.needsUpdate=!0,o.visible=!0,n(),clearTimeout(l),l=window.setTimeout(c,8e3)}}}async function Ms(i,e){const t=await new Promise((n,r)=>{const s=indexedDB.open("ipod.voiceMemos",1);s.onupgradeneeded=()=>s.result.createObjectStore("recordings"),s.onsuccess=()=>n(s.result),s.onerror=()=>r(s.error)});try{return await new Promise((n,r)=>{const s=t.transaction("recordings",i),a=e(s.objectStore("recordings"));s.oncomplete=()=>n(a.result),s.onabort=()=>r(s.error)})}finally{t.close()}}function G_(i,e,t){const n={name:"Voice Memos",children:[],prepare:w},r=new Audio;let s=[],a,o,l=!1,c=!1,d=!1,u=0,h=0,f=0,g,v=In("memoQuality")==="Stereo"?"Stereo":"Mono",m="";const p=new Intl.DateTimeFormat("en-US",{month:"numeric",day:"numeric"}),b=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),_=new Map;function x(U){const O=_.get(U);if(O)return O;const H=p.format(U)+" "+b.format(U),G={name:H},q={initialIndex:()=>0,name:"Delete",heading:"Delete "+H+"?"};let N=!1;async function P(){if(!N){N=!0;try{await Ms("readwrite",z=>z.delete(U))}catch{N=!1,q.heading="Could not delete. Retry?",y();return}g===U&&R(),s=s.filter(z=>z!==U),_.delete(U),y(),t(G,q)}}return q.children=[{name:"Cancel",action:()=>"back"},M("Delete",()=>{P()})],G.children=[M("Play",()=>{S(U)}),q],_.set(U,G),G}function M(U,O,H){return{name:U,value:()=>H??"",action(){return O(),"stay"}}}function y(){if(l||c)n.children=[{name:l?"Waiting for microphone…":"Saving…"}];else if(o)n.children=[M("Retry Save",()=>{T()}),{name:m}];else if(a){const U=a.state==="paused";n.children=[M(U?"Resume":"Pause",A),M("Stop and Save",I)]}else n.children=[M("Record Now",()=>{B()}),M("Quality",()=>{v=v==="Mono"?"Stereo":"Mono",rn("memoQuality",v),y()},v==="Stereo"?"High":"Low"),...s.map(x)],m&&n.children.splice(1,0,{name:m});d&&i()}async function w(){d=!0,y();try{s=(await Ms("readonly",U=>U.getAllKeys())).map(Number).reverse()}catch{m="Local storage unavailable"}y()}function R(){h++,g=void 0,r.pause();const U=r.getAttribute("src");U&&(r.removeAttribute("src"),r.load(),URL.revokeObjectURL(U))}async function S(U){if(g===U&&!r.paused){r.pause(),y();return}g!==U&&R();const O=++h;try{if(g!==U){const H=await Ms("readonly",G=>G.get(U));if(!d||O!==h)return;r.src=URL.createObjectURL(H),g=U}e(),await r.play()}catch{O===h&&(R(),m="Unable to play memo")}y()}r.onended=()=>{R(),y()};function A(U=n){if(U!==n){for(const[O,H]of _)H===U&&S(O);return}if(a?.state==="recording")a.pause();else if(a?.state==="paused")a.resume();else if(g!==void 0){S(g);return}y()}async function T(){if(!(!o||c)){c=!0,y();try{await Ms("readwrite",U=>U.add(o,f)),s=[f,...s],o=void 0,m=""}catch{m="Could not save locally"}finally{c=!1,y()}}}function I(){a&&a.state!=="inactive"&&a.stop()}async function B(){if(l||a||c||o)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){m="Microphone unavailable",y();return}R(),l=!0;const U=++u;y();let O;try{const H=v==="Stereo";if(O=await navigator.mediaDevices.getUserMedia({audio:{channelCount:{ideal:H?2:1},sampleRate:{ideal:H?44100:22050}}}),U!==u){O.getTracks().forEach(P=>P.stop());return}const G=O,q=new MediaRecorder(G),N=[];q.ondataavailable=P=>{P.data.size&&N.push(P.data)},q.onstop=()=>{G.getTracks().forEach(P=>P.stop()),a=void 0,N.length?(o=new Blob(N,{type:q.mimeType||N[0].type}),T()):(m="No audio recorded",y())},e(),q.start(),a=q,f=Date.now(),m=""}catch(H){O?.getTracks().forEach(G=>G.stop()),U===u&&(m=H instanceof DOMException&&H.name==="NotAllowedError"?"Microphone access denied":"Microphone unavailable")}finally{U===u&&(l=!1,y())}}function k(){d=!1,u++,l=!1,I(),R()}return window.addEventListener("pagehide",k),{menu:n,toggle:A,close:k}}const W_=[`Dear Steve,

On a train today you might see someone talking to a phone in one language and a stranger hearing them in another. Things like that are becoming ordinary. I wish you were here to see it.`,"I asked an AI to help me build your iPod again. It wrote code in seconds. I spent much longer turning the little iPod over, trying to get the light on its steel back just right. I thought you’d understand.",`Thank you for making the iPod, Steve. You gave us the simple pleasure of picking a song, slipping it into a pocket, and watching the world go by. I wanted to give a little of that back to you.

Su`];function X_(i,e){const t=i.getContext("2d"),n=48,r=new Uint16Array(n+1);let s,a,o=[],l,c=[0,0,0],d=0;function u(A,T){o.forEach((I,B)=>{A[B]!==c[B]&&I.gain.setTargetAtTime(A[B],I.context.currentTime,.012)}),l&&T!==d&&l.gain.setTargetAtTime(10**(T/20),l.context.currentTime,.012),c=A,d=T}const h=new Uint8Array(1024),f=new Float32Array(n),g=320,v=220;let m,p="",b="";const _=matchMedia("(prefers-reduced-motion: reduce)"),x=new Set;let M=0,y=-1/0;function w(A){const T=m===void 0?0:Math.max(0,A-m);if(m!==void 0&&T>=g+v){i.hidden=!0,m=void 0;return}if(M=requestAnimationFrame(w),!a||!t||A-y<(_.matches?200:32))return;y=A,m===void 0&&a.getByteFrequencyData(h);const I=(1-Math.min(1,T/g))**2,B=1-Math.max(0,T-g)/v,k=i.width/2,U=k/n,O=i.height*.8;t.clearRect(0,0,i.width,i.height);const H=e(0),G=e(1);if(H!==p||G!==b){const q=t.createLinearGradient(0,0,i.width,0);q.addColorStop(0,H),q.addColorStop(1,G),t.fillStyle=q,p=H,b=G}for(let q=0;q<n;q++){if(m===void 0){let z=0;for(let W=r[q];W<r[q+1];W++)z=Math.max(z,h[W]);f[q]=(z/255)**2*(O-3)}const N=2+f[q]*I,P=B*Math.min(1,(n-q)/6);for(const z of[k+q*U,k-(q+1)*U])t.globalAlpha=P,t.fillRect(z+1,O-N,U-2,N),t.globalAlpha=P*.2,t.fillRect(z+1,O+2,U-2,N*.19)}}function R(){if(cancelAnimationFrame(M),!a||document.hidden||!x.size&&(i.hidden||_.matches)){m=void 0,i.hidden=!0;return}x.size?(m=void 0,i.hidden=!1):m??=performance.now(),M=requestAnimationFrame(w)}document.addEventListener("visibilitychange",R);function S(A,T=!1){let I=!1;A.addEventListener("playing",()=>{x.add(A),R()});for(const B of["pause","waiting","ended","emptied","error"])A.addEventListener(B,()=>{x.delete(A),R()});return async function(){if(!(!t||!window.AudioContext))try{if(s??=new AudioContext,s.state!=="running"&&await s.resume(),I)return;if(!a){const U=s.createAnalyser();U.fftSize=h.length*2,U.smoothingTimeConstant=.78;for(let O=0;O<=n;O++){const H=40*350**(O/n);r[O]=Math.min(h.length,Math.max(O?r[O-1]+1:1,Math.round(H*U.fftSize/s.sampleRate)))}U.connect(s.destination),a=U}let k=s.createMediaElementSource(A);T&&(o=[160,1100,4500].map((U,O)=>{const H=s.createBiquadFilter();return H.type=["lowshelf","peaking","highshelf"][O],H.frequency.value=U,H.gain.value=c[O],k.connect(H),k=H,H}),l=s.createGain(),l.gain.value=10**(d/20),k.connect(l),k=l),k.connect(a),I=!0,R()}catch{R()}}}return{connect:S,configure:u}}const q_="modulepreload",Y_=function(i){return"/ipod/"+i},yc={},Bu=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let l=function(c){return Promise.all(c.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=a?.nonce||a?.getAttribute("nonce");r=l(t.map(c=>{if(c=Y_(c),c in yc)return;yc[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const h=document.createElement("link");if(h.rel=d?"stylesheet":q_,d||(h.as="script"),h.crossOrigin="",h.href=c,o&&h.setAttribute("nonce",o),document.head.appendChild(h),d)return new Promise((f,g)=>{h.addEventListener("load",f),h.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};function Z_(i,e){const t=document.createElement("canvas");t.width=640,t.height=480,t.setAttribute("layoutsubtree",""),t.setAttribute("content","drawable"),i.setAttribute("drawable","");const n=document.createElement("div");n.className="lcd-source",n.setAttribute("aria-hidden","true"),n.append(t),document.body.append(n);const r=t.getContext("2d"),s=document.createElement("canvas");s.width=t.width,s.height=t.height;const a=s.getContext("2d"),o=s.cloneNode(),l=o.getContext("2d"),c=new sr(s);c.colorSpace=kt,c.anisotropy=8;const d=matchMedia("(prefers-reduced-motion: reduce)");let u,h=0,f=!1;function g(){c.needsUpdate=!0,e()}function v(){const M=u;if(u=void 0,!M&&h&&!d.matches)return;if(cancelAnimationFrame(h),h=0,!M||d.matches||!f){a.drawImage(t,0,0),f=!0,g();return}l.drawImage(s,0,0);const y=performance.now(),{width:w,height:R}=s,S=i.querySelector("header").offsetHeight,A=R-S,T=M==="forward"?1:-1;function I(B){const k=d.matches?1:Math.min(1,(B-y)/180),U=T*Math.round(w*k*(2-k));a.drawImage(t,0,0,w,S,0,0,w,S),a.drawImage(o,0,S,w,A,-U,S,w,A),a.drawImage(t,0,S,w,A,T*w-U,S,w,A),g(),h=k<1?requestAnimationFrame(I):0}I(y)}let m=!!(r.drawElementImage&&t.requestPaint),p=0,b=!1;async function _(){if(!b){b=!0;try{const{default:M}=await Bu(async()=>{const{default:w}=await import("./html2canvas.esm-DXEQVQnt.js");return{default:w}},[]);let y;do{y=p;const w=await M(i,{scale:1,width:640,height:480,logging:!1,ignoreElements:R=>R.tagName==="CANVAS"||R.tagName==="MAIN"||R.id==="startup"});y===p&&(r.drawImage(w,0,0),v())}while(y!==p)}finally{b=!1}}}function x(M){M&&(u=M),p++,m?t.requestPaint():_()}if(m){let M=-1;t.append(i),t.addEventListener("paint",()=>{if(!(!m||M===p))try{r.drawElementImage(i,0,0,640,480),M=p,v()}catch{m=!1,n.append(i),x()}})}else n.append(i);return{texture:c,requestPaint:x,get paintingSnapshot(){return b}}}const j_="data:audio/wav;base64,UklGRqQKAABXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YYAKAAAAAAAAAAAsACwAhgBZAAAAAABZAFkAAACn/wAAhgBZAPT+9P5ZAFkAp/9N/9T/hgCzACwAWQCzAIYAswDfAIYALAB6//T+Tf8AAAAA3wCSAQAA1P+GALMAZgFmAVkAev8sAN8ALAAsAIYAhgCGAAAAp/9ZAIYATf8h/wAATf96/1kATf+a/kH+uv3b/IH8mv6GACwAAACn/9T/swA5Ad8ALAAsAIH87vrU/3r/uv3U/ywAIf8U/qf/3wAAAN8AOQGGAHr/B/3B+hv7NP3H/pr++/t0+/T+swBmAewBOQHfADkBZgGzAL8B7AGzAJ8C+QLsAZIBZgEMAYYAvwGzAOwBjASSAdT/LADfAAwB3wAsAK78x/4MAfv7gfzH/kH+bv70/nr/jv30/gwBjv0U/tT/bv4U/hT+Qf6a/lkAZgGzAAwBkgFmAQAAbv5B/iH/WQAsADkBvwEh//T+swDfACwAIf/H/nr/DAHfAN8ARgJZAPT+OQFyAjkB5/37+2H9If/sAQUE3wCO/Xr/7AEMAW7+uv05AWYBWQDMAvkCOQH0/jT9FP4MAXICOQFyApIBbv5ZAFkAIf8AANT/mv4H/dT/AABN//kCswAU/m7+5/3n/fT+kgH0/gf9swBB/tv8AACGAHr/Qf4U/pr+bv7n/UH+If9u/sf+9P4U/uf99P6zAHr/x/4sAAAAswDfAE3/mv4h/9T/p//U/wwBJQMFBJIB1P/U/9T/1P/U/7MAhgAsALMAkgFGAhkCvwFGAp8CkgHn/dv8hgCSAZIB5QRsBVID7AFmAZIBev8AAOUEMgTfAAwBDAEMAQwBWQCn/6f/hgCGABT+lPrh+Qf9p/96/7r9bv4sAE3/x/6n/wAAAAC1+RDskeFK5mH9KBzZMX8xVRyO/evh2dXY3ALy2AqCHHsfXRJGAqL0tutD8Cf8ZQjXEaMUKg5h/YPuV+c36IL1bAXKEN0VUBHFBY/2nPA19jT9pQa9DyoOXwSU+uLy4vJU/DcPwCi6KyUKGOJuyWjFE9eP9u8aZTbkOfsip//Y4yzZ8t6j7dT/PRMuIPUe0Q0V9zfo/uYC8uwBJBFcGd0V3gfI91zyHPTo9k3/MgRmAQAALABmAYYALABfBPkC9P5mAX8DUgPZA1IDOQH0/o79Qf4sAJr+gfz0/nICEgXFBdkDAAAb+074m/cB+RT+fwOlBtIGfwOa/kj7+/s0/SH/nwLMAmYBWQDn/Sf8zvu6/fT+If/sAawDUgNGAiH/J/zO+xT+WQCSAX8D7AHfAFIDZgEU/o79x/5N/7r9bv7fAL8BcgLfAOf9NP1u/qf/1P8h/+f9jv2O/dv8jv2a/m7+Tf85AcwCOQFh/TT95/0H/W7+p/96/yH/FP66/a789P4ZAm7+uv1GAgwBmv70/mYBcgJB/if8FP66/dv8Qf70/tT/3wCGAE3/5/2a/kH+FP4ZAn8DDAHU/wAAswBN/0H+WQBN/479FP4h/xkCjAQlA9T/ev8ZAsf+NP2GAEH+Tf+sAyUDWQCa/tT/If8h/wwBmv6zAOUEzAKn/0H+p/8sACH/9P4sAOwBDAFN//T+If/U/ywA7AFSAwAAFP45AZIBLAAh/7r9bv4AAAwBev8U/t8ADAFN//T+If9mAZ8CkgFB/hT+hgAH/Sf8If8AACwAp/+n/6f/9P7b/Af91P+zADkB9P50+/v7mv4sAEH+p/8lAywATf8AAAAAswAsAE3/ev9yAlkAQf7sAQAATf8lA38DZgF6/wAA1P8AAIYAx/4MAX8DGQKGAAAAWQDU/9T/swBZACwALADU/3r/p/9N//T+x/4h/4YAAABN/wAAp/9N/3r/p/9N/03/Tf/H/oYA3wB6/98ARgI5AXr/If/fAOwBLAAh/1kAWQDU/1kAhgAsAHr/1P8MAd8A3wAsAKf/swAMAaf/mv56/7MALAAAALMAGQIlA+wBLABZADkB3wDU/7MAOQGzADkBLABN/98AvwEMAU3/If+zAFkA1P8AAG7+Yf30/jkBGQJZAPT+1P8sAKf/LAAAAKf/AADU/3r/1P8MAXICDAF6/wAAWQAsAFkAWQAsAAAAswCGACwA3wCGAIYADAGzACwALADfAKf/ev85Acf+uv0AAHr/x/5N/wAAev9B/nr/AAB6/4YAWQAAAIYAhgDU/3r/p/8sAIYAp/8AAHICJQO/AQAAp/9ZAHr/ev+zAFkALACGACwA1P/U/9T/Tf/U/4YAp//U/7MAhgCGAHr/5/3b/GH9Tf96/ywAkgE5AbMAhgBZAFkAWQCGAIYAswCGAAAALAAsACwAhgCGAIYA3wDMAjIEnwLfANT/If8h/03/1P8sAKf/p/9mASwAbv70/sf+mv7U/2YBzALsAdT/Tf96/5r+Qf7U/1kALABN/yH/3wAsAE3/DAGGAJr+9P4AAKf/x/66/SH/cgJmAaf/DAFmAYYAhgBZAIYALAB6/0H+x/6zAFkAIf+a/sf+p/8AACwALADH/iH/DAEsAE3/p/9N/8f+mv4h/5r+bv5N/8f+9P4h/0H+9P4sADkBev/0/jkBev9B/iwAp/8h/03/ev9N/3r/WQCn/03/1P9N/3r/p/+n/3r/p//U/3r/p/96/03/hgA5AQwBWQDU/3r/If9ZAGYBWQDU/wAA1P/U/9T/p/8AAIYAZgFGAmYB1P+zABkCOQEAAKf/ZgG/AfT+9P4sAPT+Tf/U//T+If8AAN8AOQEAAE3/ZgFmAXr/LACzAAAA9P56/zkB1P96/wAA9P7U/4YAp/8h/6f/hgDU/1kADAEsAN8AkgGzACwAWQCGAIYAhgBZAFkAswAAACH/p/+zADkBDAGGADkBDAGGADkBswDU/9T/1P+n/wAAWQCn/9T/LAD0/nr/WQBN/8f+Tf8sALMAAADH/nr/DAEAAHr/WQCzALMALAAMATkBAABZAAAAIf8AALMAswBZAFkAhgCGALMAWQB6/yH/p/8sAIYALADU/6f/p/9ZAKf/x/4AAIYALADU/9T/AAAAACwAp/96/wAAp//U/ywAAAB6/yH/1P8sANT/AAAsAFkAp/9N/yH/ev+n/8f+p/85AdT/ev8sACwALAAsACwAWQCGACwAAADU//T+x/5N/03/ev8AAIYAAAAh/3r/9P70/qf/p/+n/6f/LACGAAAAhgBZAE3/ev/U/6f/1P8sALMAWQAsAFkAAACn/9T/1P96/6f/AACGAIYAWQCzAIYALABZAFkAAACn/9T/WQCzAFkAAACn/3r/p/+n/6f/p//U/ywALAAsAFkA1P9N/6f/AADU/6f/p/8AAFkAAACn/9T/p/8AAFkAAACn/9T/LADU/wAAhgAAAKf/AADU/9T/AADU/6f/AAAAAKf/LAAsANT/AAAsACwAAAAsACwA1P/U/9T/1P/U/wAAAAAAAAAAAAAAANT/1P8sAAAA1P8sACwALAAAANT/AAAAAAAAAAAAAAAAAAAAANT/AAAsACwAAAAAAAAA1P8AAAAAAAAAAAAALAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";let Yn,xr,Ca,Sc=0;function ku(i){return Ca??=fetch(j_).then(e=>{if(!e.ok)throw new Error(`Click-wheel sound returned HTTP ${e.status}`);return e.arrayBuffer()}).then(e=>i.decodeAudioData(e)).catch(e=>{throw Ca=void 0,e}),Ca}async function J_(){window.AudioContext&&(Yn??=new AudioContext({latencyHint:"interactive"}),await ku(Yn))}function K_(){const i=Yn;if(!i)return;const e=++Sc,t=performance.now();Promise.all([ku(i),i.state==="running"?void 0:i.resume()]).then(([n])=>{if(e!==Sc||performance.now()-t>150)return;xr||(xr=i.createGain(),xr.gain.value=.5,xr.connect(i.destination));const r=i.createBufferSource();r.buffer=n,r.connect(xr),r.start()}).catch(()=>{})}function Ac(){window.AudioContext&&(Yn??=new AudioContext({latencyHint:"interactive"}),Yn.state!=="running"&&Yn.resume().catch(()=>{}))}function $_(){if(!Yn||Yn.state!=="running")return;const i=Yn;for(let e=0;e<6;e++){const t=i.currentTime+Math.floor(e/2)*.85+e%2*.21,n=i.createOscillator(),r=i.createGain();n.frequency.value=880,r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.12,t+.01),r.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(r).connect(i.destination),n.onended=()=>{n.disconnect(),r.disconnect()},n.start(t),n.stop(t+.16)}}function bc(i){const[e,t,n]=i.replace(",",".").split(":").map(Number);return e*3600+t*60+n}function Q_(i){const e=[];for(const t of i.trim().replace(/\r/g,"").split(/\n[ \t]*\n/)){const n=t.match(/^(?:\d+\n)?(\d+:\d{2}:\d{2}[,.]\d{3}) --> (\d+:\d{2}:\d{2}[,.]\d{3})[^\n]*\n([\s\S]+)/);if(!n)continue;const r=bc(n[1]),s=bc(n[2]);s>r&&e.push({start:r,end:s,text:n[3].trim()})}return e.sort((t,n)=>t.start-n.start)}function ev(i,e){const t=document.createElement("section");t.className="lcd-lyrics";let n=[],r="",s,a,o=-1,l=0,c,d;function u(){clearTimeout(d),c=void 0}function h(){const f=i(),g=n.findIndex(p=>p.end>f),v=g>=0&&n[g].start<=f?g:-1,m=g<0?Math.max(0,n.length-1):g;return o===v&&l===m?!1:(o=v,l=m,!0)}return{panel:t,follow:u,sync:h,async open(f){if(u(),a===f&&n.length)return;s?.abort();const g=s=new AbortController;a=f,n=[],r="Loading lyrics…";try{const v=await fetch("/ipod/"+f,{signal:g.signal});if(!v.ok)throw new Error("Unavailable subtitles");const m=Q_(await v.text());if(g.signal.aborted)return;n=m}catch{if(g.signal.aborted)return}r="Lyrics unavailable",h(),e()},turn(f){n.length&&(c=Math.max(0,Math.min(n.length-1,(c??l)+f)),clearTimeout(d),d=window.setTimeout(()=>{u(),e()},3e3),e())},render(){if(h(),t.replaceChildren(),!n.length){t.textContent=r;return}const f=Math.max(0,Math.min((c??l)-1,n.length-3));for(let g=f;g<Math.min(f+3,n.length);g++){const v=document.createElement("p");v.textContent=n[g].text,v.classList.toggle("current",g===o),t.append(v)}}}}function zu(i){const e=Number(In("rating."+i.file));return Number.isInteger(e)&&e>=0&&e<=5?e:0}function Ec(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function tv(i,e,t,n){const r=new Audio,s=e.connect(r,!0);r.preload="none",r.volume=t.playbackVolume;let a=[],o=[],l=t.shuffle;function c(N){if(N==="Songs")return Ec(o);if(N!=="Albums")return o.slice();const P=new Map;for(const z of o){const W=JSON.stringify([z.artist,z.album]);P.has(W)||P.set(W,[]),P.get(W).push(z)}return Ec([...P.values()]).flatMap(z=>z.sort((W,ce)=>W.track-ce.track))}function d(){const N=a[u];N&&t.shuffle!==l&&(a=c(t.shuffle),u=a.indexOf(N)),l=t.shuffle,r.volume=t.playbackVolume,r.playbackRate=N?.kind==="audiobook"?t.audiobookRate:1;const P=N?.gainDb;e.configure(t.eq,t.soundCheck&&typeof P=="number"&&Number.isFinite(P)?Math.max(-24,Math.min(12,P)):0)}let u=-1,h="",f=0,g="progress",v,m=-1;const p=document.createElement("section");p.className="lcd-playing",p.innerHTML=`<div class="lcd-counter"></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-rating" role="img"></div>
    <div class="lcd-times"><span></span><span></span></div>`;const b=p.querySelector(".lcd-rating");for(let N=0;N<5;N++)b.append(document.createElement("span"));const _=ev(()=>r.currentTime,()=>{g==="lyrics"&&!p.hidden&&i()});p.append(_.panel);const x=p.querySelector("img");x.onload=i,x.onerror=()=>{g==="artwork"&&(g="rating"),i()};const M=p.querySelector(".lcd-counter"),[y,w,R]=Array.from(p.querySelectorAll(".lcd-credits > *")),S=p.querySelector(".lcd-level > div"),[A,T]=Array.from(p.querySelectorAll(".lcd-times span"));function I(N){return`${Math.floor(N/60)}:${String(N%60).padStart(2,"0")}`}function B(){clearTimeout(v),_.follow(),g="progress"}function k(N){g="volume",r.volume=t.adjustPlaybackVolume(N),clearTimeout(v),v=window.setTimeout(()=>{B(),p.hidden||i()},2e3),i()}function U(){h="",s(),r.play().catch(N=>{N.name!=="AbortError"&&(h="Unable to play",i())})}let O,H=0;function G(){a[u]&&(rn("playback",JSON.stringify({file:a[u].file,seconds:O??r.currentTime,queue:a.map(N=>N.file),original:o.map(N=>N.file)})),H=performance.now())}r.onloadedmetadata=()=>{O!==void 0&&Number.isFinite(r.duration)&&(r.currentTime=Math.min(O,r.duration),O=void 0)},r.addEventListener("seeked",G),window.addEventListener("pagehide",G),document.addEventListener("visibilitychange",()=>{document.hidden&&G()});function q(N,P){const z=g==="lyrics";O=P,B(),u=N;const W=a[N];f=zu(W);const ce="/ipod/";r.src=ce+W.file,z&&W.lyrics&&(g="lyrics",_.open(W.lyrics)),d(),x.getAttribute("src")!==ce+W.cover&&(x.src=ce+W.cover),w.textContent=W.artist,R.textContent=W.album,P===void 0?(U(),G()):(r.preload="metadata",r.load()),i()}return r.onplay=i,r.onpause=()=>{G(),i()},r.ondurationchange=r.ontimeupdate=()=>{if(!r.paused&&performance.now()-H>=5e3&&G(),g==="lyrics"){!p.hidden&&_.sync()&&i();return}!p.hidden&&g!=="volume"&&(m!==Math.floor(r.currentTime)||p.dataset.duration!==String(r.duration))&&i()},r.onerror=()=>{h="Unable to play",i()},r.onended=()=>{t.repeat==="One"?q(u):u+1<a.length?q(u+1):t.repeat==="All"&&a.length?q(0):i()},{applySettings:d,restore(N){const P=In("playback");if(!(!P||u>=0))try{const z=JSON.parse(P);if(!z||!Number.isFinite(z.seconds)||z.seconds<0)return;const W=new Map(N.map(K=>[K.file,K])),ce=W.get(z.file);if(!ce)return;const Se=K=>Array.isArray(K)?K.flatMap(ie=>W.get(ie)??[]):[];a=Se(z.queue),a.includes(ce)||(a=[ce]),o=Se(z.original),o.includes(ce)||(o=a.slice()),q(a.indexOf(ce),z.seconds)}catch{}},panel:p,get volume(){return Math.min(r.volume,t.volumeLimit)},get active(){return u>=0},get paused(){return r.paused},render(){y.textContent=a[u].title,M.textContent=h||`${u+1} of ${a.length}`;const N=Number.isFinite(r.duration)?r.duration:0;m=Math.floor(r.currentTime),p.dataset.duration=String(r.duration),p.dataset.mode=g,g==="lyrics"&&_.render(),g==="rating"&&(Array.from(b.children).forEach((z,W)=>{z.textContent=W<f?"★":"·"}),b.setAttribute("aria-label",f+" of 5 stars")),A.textContent=I(m),T.textContent=N?"−"+I(Math.ceil(Math.max(0,N-r.currentTime))):"−–:––";const P=g==="volume"?r.volume:N?r.currentTime/N:0;S.style.width=`${100*Math.min(1,P)}%`},start(N,P,z){o=N.slice(),l=t.shuffle,a=c(z?"Songs":l);const W=z?0:a.indexOf(N[P]);!z&&l!=="Off"&&(a=[...a.slice(W),...a.slice(0,W)]);const ce=o;return q(z||l!=="Off"?0:W),Se=>{o!==ce||r.ended||r.error||(Se?r.pause():r.paused&&U())}},toggle(){u<0||(r.paused?U():r.pause())},skip(N){N<0&&(r.currentTime>3||u===0)?r.currentTime=0:u+N>=0&&u+N<a.length&&q(u+N)},startScan(N){if(u<0||!Number.isFinite(r.duration))return;const P=r.src,z=!r.paused,W=performance.now();r.pause();function ce(){if(r.src!==P)return;const K=performance.now()-W>1800?3:1;r.currentTime=Math.max(0,Math.min(r.duration-.05,r.currentTime+K*N))}ce();const Se=window.setInterval(ce,150);return()=>{clearInterval(Se),z&&r.src===P&&U()}},nextDisplayMode(){clearTimeout(v);const N=a[u].lyrics;g==="rating"&&N?(g="lyrics",_.open(N)):g==="lyrics"||g==="rating"?B():g==="seek"?g=x.naturalWidth?"artwork":"rating":g=g==="artwork"?"rating":"seek",i()},resetBar:B,turn(N){if(g==="lyrics")return _.turn(N);if(g==="rating"){const P=Math.max(0,Math.min(5,f+N));P!==f&&(f=P,rn("rating."+a[u].file,String(f)),n(),i())}else g==="seek"?(Number.isFinite(r.duration)&&(r.currentTime=Math.min(r.duration,Math.max(0,r.currentTime+N*5))),i()):k(N)}}}function nv(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.firstName=="string"&&typeof e.lastName=="string"&&!!(e.firstName+e.lastName).trim()&&Array.isArray(e.fields)&&e.fields.every(t=>t&&typeof t.label=="string"&&typeof t.value=="string")}function Ra(i,e){return(e?[i.lastName,i.firstName]:[i.firstName,i.lastName]).filter(Boolean).join(e?", ":" ")}function iv(){const i={name:"Contacts",children:[]};let e=[];return{menu:i,async load(){const t=await fetch("/ipod/contacts/library.json");if(!t.ok||t.headers.get("content-type")?.includes("text/html"))return;const n=await t.json();if(!Array.isArray(n)||!n.every(nv))throw new Error("Invalid contacts catalog");e=n},update(t,n){i.children=e.slice().sort((r,s)=>Ra(r,t).localeCompare(Ra(s,t))).map(r=>({name:Ra(r,n),contact:r}))}}}const Rr=4;function rv(i,e,t){for(const n of e.fields.slice(t,t+Rr)){const r=document.createElement("li");r.className="lcd-contact-field";const s=document.createElement("small");s.textContent=n.label;const a=document.createElement("span");a.textContent=n.value,r.append(s,a),i.append(r)}}function sv(i){const e=["Movies","Music Videos","TV Shows","Video Podcasts"].map(f=>({name:f,children:[]})),t={name:"Videos",children:e};async function n(){const f=await fetch("/ipod/videos/library.json");if(!f.ok||f.headers.get("content-type")?.includes("text/html"))return;const g=await f.json();if(Array.isArray(g))for(const v of e)v.children=g.filter(m=>m&&typeof m.title=="string"&&typeof m.file=="string"&&Array.isArray(m.categories)&&m.categories.includes(v.name)).map(m=>({name:m.title,video:m.file}))}const{ctx:r,texture:s}=qr(),a=document.createElement("video");a.playsInline=!0,a.preload="none";let o=!1,l,c="";function d(){if(!o)return;if(r.fillStyle="#000",r.fillRect(0,0,320,240),a.readyState>=2&&a.videoWidth){const g=Math.min(320/a.videoWidth,240/a.videoHeight),v=a.videoWidth*g,m=a.videoHeight*g;r.drawImage(a,(320-v)/2,(240-m)/2,v,m)}const f=c||(a.ended?"Replay":a.paused&&a.readyState>=2?"Paused":"");f&&(r.fillStyle="rgba(0,0,0,.72)",r.fillRect(0,212,320,28),r.fillStyle="#fff",r.textAlign="center",r.font="600 13px sans-serif",r.fillText(f,160,231)),s.needsUpdate=!0,i()}function u(){l=void 0,d(),o&&!a.paused&&!a.ended&&a.requestVideoFrameCallback&&(l=a.requestVideoFrameCallback(u))}function h(){c="",a.play().catch(f=>{!o||f.name==="AbortError"||(c="Unable to play video",d())})}return a.onplaying=()=>{c="",l===void 0&&u()},a.ontimeupdate=()=>{"requestVideoFrameCallback"in a||d()},a.onloadeddata=a.onseeked=a.onpause=a.onended=d,a.onerror=()=>{c="Unable to load video",d()},{menu:t,texture:s,loadLibrary:n,open(f,g){o=!0,a.src="/ipod/"+f,a.volume=g,h(),d()},toggle(){a.paused?h():a.pause()},seek(f){Number.isFinite(a.duration)&&(a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+f)))},setVolume(f){a.volume=f},close(){o=!1,l!==void 0&&a.cancelVideoFrameCallback(l),l=void 0,a.pause(),a.removeAttribute("src"),a.load()}}}const av="/ipod/assets/amber-fold-DRxBlxyi.webp",ov="/ipod/assets/cobalt-current-DupLLRh3.webp",lv="/ipod/assets/dune-frequency-Dm6wyg8l.webp",cv="/ipod/assets/lilac-echo-2lt81FlQ.webp",uv="/ipod/assets/liquid-chrome-30r6SkYR.webp",hv="/ipod/assets/night-orbit-DaOeyvT9.webp",dv="/ipod/assets/paper-sea-Dwa2e-Zy.webp",fv="/ipod/assets/particle-tide-CAHgE53U.webp",pv="/ipod/assets/solar-flare-GETj8nYZ.webp",mv="/ipod/assets/tidal-bloom-Dn8LJ8xJ.webp",gv=["Off","Push Across","Push Down","Wipe Across","Wipe Down","Wipe From Center","Cube Across","Cube Down","Dissolve","Page Flip","Radial","Swirl"],Bt=320,Ct=240;function wc(i,e,t,n){const r=n?Ct:Bt,s=n?Bt:Ct,a=Math.sin(t),o=Math.cos(t);if(o<1e-4)return;const l=u=>{const h=(u-.5)*r,f=r/2,g=1/(1.6-.6*(o-h/f*a));return{pos:r/2+(h*o+f*a)*g,extent:s*g}};let c=l(0);const d=Math.ceil(r/2);for(let u=0;u<d;u++){const h=l((u+1)/d),f=h.pos-c.pos;if(f>0){const g=(s-c.extent)/2;n?i.drawImage(e,0,u*e.height/d,e.width,e.height/d,g,c.pos,c.extent,f+.6):i.drawImage(e,u*e.width/d,0,e.width/d,e.height,c.pos,g,f+.6,c.extent)}c=h}}function _v(i,e,t,n,r){const s=(a,o=0,l=0)=>i.drawImage(a,o,l,Bt,Ct);if(e.startsWith("Cube")){i.fillStyle="#08090a",i.fillRect(0,0,Bt,Ct);const a=r*Math.PI/2,o=e==="Cube Down",l=o?-1:1;wc(i,t,-a*l,o),wc(i,n,(Math.PI/2-a)*l,o);return}if(e.startsWith("Push")){const a=e==="Push Across"?Bt:0,o=a?0:-Ct;s(t,-a*r,-o*r),s(n,a*(1-r),o*(1-r));return}if(s(t),i.save(),e==="Dissolve")i.globalAlpha=r,s(n);else if(e==="Page Flip"){s(n);const a=Bt*(1-r),o=Math.sin(r*Math.PI)*54;if(a>0&&i.drawImage(t,0,0,t.width*a/Bt,t.height,0,0,a,Ct),o>.1){i.beginPath(),i.moveTo(a,0),i.quadraticCurveTo(a-o*.45,Ct*.5,a-o,Ct),i.quadraticCurveTo(a+o*.25,Ct*.58,a,0),i.clip();const l=i.createLinearGradient(a-o,0,a+o*.1,0);l.addColorStop(0,"#697480"),l.addColorStop(.55,"#eff1f3"),l.addColorStop(1,"#a3abb3"),i.fillStyle=l,i.fillRect(a-o,0,o*1.2,Ct)}}else{if(i.beginPath(),e==="Wipe Across")i.rect(0,0,Bt*r,Ct);else if(e==="Wipe Down")i.rect(0,0,Bt,Ct*r);else if(e==="Wipe From Center")i.rect(Bt*(1-r)/2,Ct*(1-r)/2,Bt*r,Ct*r);else{const a=Math.hypot(Bt,Ct)/2+2,o=-Math.PI/2,l=2*Math.PI*r,c=e==="Swirl"?Math.PI*1.5:0,d=c?64:1,u=(h,f)=>i.lineTo(Bt/2+a*h*Math.cos(o+c*h+f),Ct/2+a*h*Math.sin(o+c*h+f));i.moveTo(Bt/2,Ct/2);for(let h=1;h<=d;h++)u(h/d,0);i.arc(Bt/2,Ct/2,a,o+c,o+c+l);for(let h=d;h>=0;h--)u(h/d,l);i.closePath()}i.clip(),s(n)}i.restore()}function vv(i){const e=document.createElement("canvas");e.width=Bt,e.height=Ct;const t=e.getContext("2d"),n=new sr(e);n.colorSpace=kt,n.generateMipmaps=!1,n.minFilter=It;const r=matchMedia("(prefers-reduced-motion: reduce)");let s=0;function a(){s&&(cancelAnimationFrame(s),s=0,i(null))}function o(l,c,d,u){if(l==="Off"||r.matches||!c?.naturalWidth||!d?.naturalWidth){a();return}let h=c;if(s){const v=e.cloneNode();v.getContext("2d").drawImage(e,0,0),h=v,cancelAnimationFrame(s)}const f=performance.now();function g(v){const m=Math.min(1,(v-f)/550);if(m>=1||r.matches){a();return}const p=m*m*(3-2*m);_v(t,l,u?d:h,u?h:d,u?1-p:p),n.needsUpdate=!0,i(n),s=requestAnimationFrame(g)}g(f)}return{play:o,stop:a}}const Tc=[["particle-tide","Particle Tide"],["cobalt-current","Cobalt Current"],["amber-fold","Amber Fold"],["paper-sea","Paper Sea"],["solar-flare","Solar Flare"],["lilac-echo","Lilac Echo"],["liquid-chrome","Liquid Chrome"],["tidal-bloom","Tidal Bloom"],["dune-frequency","Dune Frequency"],["night-orbit","Night Orbit"]];function xv(i,e,t,n,r){const s=Tc.map(([,H])=>({name:H})),a={name:"Photo Library",children:s};function o(H,G,q){const N="photos."+H,P=In(N);let z=P&&G.includes(P)?P:q;return{name:H,value:()=>z,initialIndex:()=>G.indexOf(z),children:G.map(W=>({name:W,action(){return z=W,rn(N,W),"back"}}))}}const l=o("Time Per Slide",["Manual","2 Seconds","3 Seconds","5 Seconds","10 Seconds","20 Seconds"],"3 Seconds"),c=o("Repeat",["Off","On"],"Off"),d=o("Shuffle Photos",["Off","On"],"Off");In("photos.Transitions")==="Push"&&rn("photos.Transitions","Push Across");const u=o("Transitions",gv,"Off"),h=vv(t),f={name:"Slideshow Settings",children:[l,c,d,u]};let g,v;function m(H){g=o("Music",["Off",...H],"Off"),f.children=[l,g,c,d,u]}const p={name:"Photos",children:[a,f]},b={name:"Slideshow"};let _=[],x=0,M=!1,y;function w(){window.clearTimeout(y);const H=parseInt(l.value());_.length&&!M&&Number.isFinite(H)&&(y=window.setTimeout(()=>S(1),H*1e3))}function R(H){if(_=s.map((G,q)=>q),x=H,d.value()==="On"){_.splice(H,1);for(let G=_.length-1;G>0;G--){const q=Math.floor(Math.random()*(G+1));[_[G],_[q]]=[_[q],_[G]]}_.unshift(H),x=0}M=!1,v=r(g.value()),w()}function S(H){if(!_.length)return;const G=x+H;if(G>=_.length&&c.value()!=="On"){T(),n();return}const q=_[x];x=c.value()==="On"?(G%_.length+_.length)%_.length:Math.max(0,G),e(),q!==_[x]&&h.play(u.value(),U[q],U[_[x]],H<0),w()}function A(){M=!M,v?.(M),w()}function T(){h.stop(),window.clearTimeout(y),_=[],v?.(!0),v=void 0}const I=document.createElement("section");I.hidden=!0;const B=document.createElement("div");B.className="lcd-photo-grid";const k=document.createElement("div");k.className="lcd-photo-full",I.append(B,k);const U=[];function O(H,G){const q=H===b?_[x]??-1:s.indexOf(H);if(I.hidden=H!==a&&q<0,I.hidden)return"";if(!U.length)for(const[P,z]of Tc){const W=document.createElement("div"),ce=new Image;ce.alt=z,ce.onload=()=>{I.hidden||i()},ce.src=new URL(Object.assign({"../assets/photos/amber-fold.webp":av,"../assets/photos/cobalt-current.webp":ov,"../assets/photos/dune-frequency.webp":lv,"../assets/photos/lilac-echo.webp":cv,"../assets/photos/liquid-chrome.webp":uv,"../assets/photos/night-orbit.webp":hv,"../assets/photos/paper-sea.webp":dv,"../assets/photos/particle-tide.webp":fv,"../assets/photos/solar-flare.webp":pv,"../assets/photos/tidal-bloom.webp":mv})[`../assets/photos/${P}.webp`],import.meta.url).href,U.push(ce),W.append(ce),B.append(W)}if(B.hidden=q>=0,k.hidden=q<0,q>=0){if(k.dataset.index!==String(q)){const P=U[q].cloneNode();P.onload=()=>{!I.hidden&&!k.hidden&&i()},k.replaceChildren(P),k.dataset.index=String(q)}}else Array.from(B.children).forEach((P,z)=>P.classList.toggle("selected",z===G));const N=q>=0?q:G;return`${s[N].name}, ${N+1} of ${s.length}`}return{menu:p,library:a,entries:s,slideshow:b,setMusicChoices:m,start:R,move:S,toggle:A,stop:T,panel:I,render:O}}function ys(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function Mv(i,e){const t=document.createElement("section");t.className="lcd-quiz";const n=document.createElement("div"),r=document.createElement("ol"),s=document.createElement("footer");t.append(n,r,s);const a=new Audio,o=e.connect(a);let l=[],c=[],d=[],u,h="closed",f="",g=0,v=0,m=0,p=0,b=0,_=12,x=100,M=0,y,w=0;function R(){return n.textContent=f,r.replaceChildren(...d.map((k,U)=>{const O=document.createElement("li");return O.textContent=k.title,O.classList.toggle("selected",U===p),O})),s.textContent=`Score: ${g}     ${v}/${m}`,[f,d[p]?.title,s.textContent].filter(Boolean).join(", ")}function S(k){h==="playing"&&(h="feedback",a.pause(),m++,k&&(v++,g+=x),f=k?`Correct! +${x}`:`Answer: ${u.title}`,i(),y=window.setTimeout(I,1500))}function A(){h="error",a.pause(),d=[],f="Clip unavailable. Press Center to try again.",i()}function T(){o();const k=w;a.play().catch(U=>{k===w&&U.name!=="AbortError"&&A()})}function I(){if(w++,l.length<2){h="empty",d=[],f="Add at least two songs to play.",i();return}c.length||(c=ys(l)),u=c.pop(),d=ys([u,...ys(l.filter(k=>k!==u)).slice(0,4)]),p=M=b=0,x=100,h="loading",f="Loading clip…",a.src="/ipod/"+u.file,T(),i()}a.onloadedmetadata=()=>{if(h==="loading"){if(!Number.isFinite(a.duration)||a.duration<=0){A();return}_=Math.min(12,a.duration),b=Math.random()*Math.max(0,a.duration-_),a.currentTime=b}},a.onplaying=()=>{h==="loading"&&(h="playing",f="Name that tune",i())},a.ontimeupdate=()=>{if(h!=="playing")return;const k=Math.max(0,(a.currentTime-b)/_);if(k>=1){S(!1);return}if(x=Math.max(1,Math.ceil(100*(1-k))),Math.floor(k*5)>M&&d.length>1){M++;const U=d[p];d.splice(d.indexOf(ys(d.filter(O=>O!==u))[0]),1),p=d.includes(U)?d.indexOf(U):Math.min(p,d.length-1),i()}},a.onended=()=>S(!1),a.onerror=()=>{(h==="loading"||h==="playing"||h==="paused")&&A()};function B(){h==="playing"?(h="paused",a.pause(),f="Paused",i()):h==="paused"&&(h="loading",f="Resuming…",T(),i())}return{panel:t,render:R,toggle:B,open(k,U){l=[...new Map(k.filter(O=>O.kind!=="audiobook").map(O=>[O.title.trim().toLocaleLowerCase(),O])).values()],c=[],g=v=m=0,a.volume=U,I()},updateLibrary(k,U){h==="empty"&&this.open(k,U)},turn(k){h==="playing"&&(p=Math.min(d.length-1,Math.max(0,p+k)),i())},select(){h==="playing"?S(d[p]===u):h==="paused"?B():h==="error"&&I()},close(){w++,h="closed",clearTimeout(y),a.pause(),a.removeAttribute("src"),a.load()}}}const Cc=2,Mr=6,Rc=i=>i.suit>=2;function Pc(){const i=Array.from({length:13},()=>[]),e=i[0];for(let r=0;r<4;r++)for(let s=1;s<=13;s++)e.push({rank:s,suit:r,up:!1});for(let r=e.length-1;r>0;r--){const s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}for(let r=0;r<7;r++)for(let s=r;s<7;s++){const a=e.pop();a.up=r===s,i[Mr+s].push(a)}function t(r,s){const a=i[r.pile],o=a[r.index],l=i[s].at(-1);return!o?.up||s<Cc||s===r.pile||r.pile<Mr&&r.index!==a.length-1?!1:s<Mr?r.index===a.length-1&&(l?l.suit===o.suit&&l.rank+1===o.rank:o.rank===1):l?Rc(l)!==Rc(o)&&l.rank===o.rank+1:o.rank===13}function n(r){return i.flatMap((s,a)=>t(r,a)?[a]:[])}return{piles:i,destinations:n,draw(){if(!e.length){for(;i[1].length;){const r=i[1].pop();r.up=!1,e.push(r)}return}for(let r=0;r<3&&e.length;r++){const s=e.pop();s.up=!0,i[1].push(s)}},move(r,s){if(!t(r,s))return!1;i[s].push(...i[r.pile].splice(r.index));const a=i[r.pile].at(-1);return a&&r.pile>=Mr&&(a.up=!0),!0},get won(){return i.slice(Cc,Mr).every(r=>r.length===13)}}}const yv="/ipod/assets/solitaire-courts-DEMlu2Pa.png",Lc=["♣","♠","♥","♦"],Sv=["","A","2","3","4","5","6","7","8","9","10","J","Q","K"],Tn=40,vn=61,Dc=[[],[[0,0]],[[0,-1],[0,1]],[[0,-1],[0,0],[0,1]],[[-1,-1],[1,-1],[-1,1],[1,1]]];function Av(i){if(i<=4)return Dc[i];if(i===5)return[...Dc[4],[0,0]];const e=[-1,1].flatMap(t=>(i>=9?[-1,-.34,.34,1]:[-1,0,1]).map(n=>[t,n]));return(i===7||i===8||i===10)&&e.push([0,-.55]),(i===8||i===10)&&e.push([0,.55]),i===9&&e.push([0,0]),e}function bv(i){const{ctx:e,texture:t}=qr(),n=new Image;n.src=yv;const r=e.createLinearGradient(0,24,320,240);r.addColorStop(0,"#56a149"),r.addColorStop(.55,"#398b41"),r.addColorStop(1,"#27773e");const s=e.createLinearGradient(0,0,0,24);s.addColorStop(0,"#f7f8fd"),s.addColorStop(1,"#b6c3da");const a=new Path2D("M9 23 Q8 20 6 17 L2 12 Q1 10 3 9 Q4 9 5 10 L9 14 L6 5 Q6 3 8 3 Q9 3 9.5 5 L12 11 L10.5 2.5 Q10.5 0.5 12 0.5 Q13.5 0.5 14 2.5 L15.5 10 L15.5 2 Q15.5 0 17 0 Q18.5 0 18.5 2 L18.5 11 L20 5 Q20.5 3.5 22 4 Q23 4.5 22.5 6.5 L21.5 15 Q21 19 18 23 Z");let o=Pc(),l=!1,c=!1,d=!1,u={pile:0,index:o.piles[0].length-1},h,f=0;function g(_,x,M){e.fillStyle="#294635",e.beginPath(),e.roundRect(x,M,Tn,vn,3.5),e.fill();const y=e.createLinearGradient(x,M,x+Tn,M+vn*.7);if(y.addColorStop(0,"#f5f7fc"),y.addColorStop(.42,"#f3f5fa"),y.addColorStop(.46,"#e6e9f0"),y.addColorStop(1,"#e2e5ec"),e.fillStyle=y,e.beginPath(),e.roundRect(x+.8,M+.4,Tn-1.6,vn-1.6,2.8),e.fill(),!_.up){e.fillStyle="#3070c6",e.fillRect(x+4,M+3,Tn-8,vn-7),e.save(),e.beginPath(),e.rect(x+4,M+3,Tn-8,vn-7),e.clip(),e.strokeStyle="#92b5ec",e.lineWidth=.6;for(let w=0;w<Tn-8+vn-7;w+=4)e.beginPath(),e.moveTo(x+4+Math.max(0,w-(vn-7)),M+3+Math.min(w,vn-7)),e.lineTo(x+4+Math.min(w,Tn-8),M+3+Math.max(0,w-(Tn-8))),e.stroke();e.restore(),e.fillStyle="#3977c6",e.fillRect(x+10,M+10,20,39),e.strokeStyle="#a0c1ed",e.strokeRect(x+9,M+9,22,41),e.fillStyle="#c5d9fb",e.beginPath(),e.moveTo(x+20,M+24),e.bezierCurveTo(x+8,M+18,x+12,M+39,x+19,M+38),e.bezierCurveTo(x+22,M+36,x+25,M+40,x+28,M+32),e.bezierCurveTo(x+24,M+31,x+24,M+27,x+28,M+25),e.quadraticCurveTo(x+25,M+20,x+20,M+24),e.fill(),e.beginPath(),e.ellipse(x+22,M+21,3,1.4,-.8,0,Math.PI*2),e.fill();return}if(e.fillStyle=_.suit>=2?"#be3634":"#192435",e.font="bold 11.5px Arial",e.textAlign="left",e.fillText(Sv[_.rank]+Lc[_.suit],x+2,M+11),e.textAlign="center",_.rank>10)n.naturalWidth&&(e.drawImage(n,(_.rank-11)*72,0,72,88,x+2,M+14,36,44),e.strokeStyle="#bcc3ce",e.lineWidth=.5,e.strokeRect(x+1.75,M+13.75,36.5,44.5));else{e.font=(_.rank===1?"31":_.rank>=9?"14":"15")+"px Georgia, serif";for(const[w,R]of Av(Math.min(_.rank,10)))e.fillText(Lc[_.suit],x+20+w*10,M+40+R*17)}}const v=_=>_<2?4+_*46:_<6?4+(_+1)*45:4+(_-6)*45;function m(){return o.piles.flatMap((_,x)=>h||x<6||!_.length?[{pile:x,index:Math.max(0,_.length-1)}]:_.flatMap((M,y)=>M.up?[{pile:x,index:y}]:[]))}function p(){if(!l)return;e.fillStyle=r,e.fillRect(0,0,320,240),e.fillStyle=s,e.fillRect(0,0,320,24),e.fillStyle="#283549",e.font='600 17px "Source Sans 3", sans-serif',e.textAlign="center",e.fillText("Solitaire",160,18),e.fillStyle="#738193",e.fillRect(289,6,22,10),e.fillRect(311,9,2,4),e.fillStyle="#8ec461",e.fillRect(291,7,16,7);let _=v(u.pile)+10,x=40;o.piles.forEach((M,y)=>{const w=v(y),R=y<6?26:90,S=h?.pile===y?M.slice(0,h.index):M;if(!S.length){e.beginPath(),e.roundRect(w+.5,R+.5,Tn-1,vn-1,2.5),e.fillStyle="rgba(14,65,33,.30)",e.fill();const U=e.createLinearGradient(w,R,w+Tn,R+vn);U.addColorStop(0,"rgba(12,49,25,.55)"),U.addColorStop(.5,"rgba(33,90,46,.18)"),U.addColorStop(1,"rgba(176,223,153,.65)"),e.strokeStyle=U,e.lineWidth=1,e.stroke()}const A=y===1?Math.max(0,S.length-3):y<6?Math.max(0,S.length-1):0,T=S.map(U=>U.up?14:4),I=T.slice(0,-1).reduce((U,O)=>U+O,0),B=Math.min(1,(238-R-vn)/Math.max(1,I));let k=R;for(let U=A;U<S.length;U++){const O=w+(y===1?(U-A)*19:0);g(S[U],O,k),u.pile===y&&(h||U===u.index)&&(_=O+8,x=k+(U===S.length-1?18:2)),y>=6&&(k+=T[U]*B)}u.pile===y&&!S.length&&(x=R+17)}),h&&g(o.piles[h.pile][h.index],140,178),e.save(),e.translate(_,x),e.fillStyle="#e7edfa",e.strokeStyle="#2d405b",e.lineWidth=.9,e.fill(a),e.stroke(a),e.restore(),(c||o.won)&&(e.fillStyle="#edf1f7",e.fillRect(90,90,140,64),e.textAlign="center",e.fillStyle="#233247",e.font="bold 14px Arial",e.fillText(o.won?"You won!":"Solitaire",160,109),e.font="13px Arial",e.fillText(o.won?"Center to deal again":d?"Resume  › New Deal":"› Resume    New Deal",160,136)),t.needsUpdate=!0,i()}n.onload=p;function b(){o=Pc(),u={pile:0,index:o.piles[0].length-1},h=void 0,c=d=!1,f=0}return{texture:t,hint:"Turn to select a card. Center picks up or places it. Play/Pause opens game options.",open(){l=!0,f=0,p()},close(){l=!1,c=!1},pause(){c=!c,d=!1,p()},move(_){f+=_;const x=Math.trunc(f/.2);if(!x)return;if(f-=x*.2,c){d=x>0,p();return}const M=m(),y=M.findIndex(w=>w.pile===u.pile&&(h||w.index===u.index));u=M[((Math.max(0,y)+x)%M.length+M.length)%M.length],p()},press(){if(o.won||c&&d){b(),p();return}if(c){c=!1,p();return}if(h){if(u.pile!==h.pile&&!o.move(h,u.pile))return;h=void 0,u.index=Math.max(0,o.piles[u.pile].length-1)}else if(u.pile===0)o.draw(),u.index=Math.max(0,o.piles[0].length-1);else{const _=o.destinations(u);if(!_.length)return;h={...u},u={pile:_[0],index:Math.max(0,o.piles[_[0]].length-1)}}p()}}}function Ev(i,e){const{ctx:t,texture:n}=qr(),r=t.createLinearGradient(0,20,0,240);r.addColorStop(0,"#4082e7"),r.addColorStop(.52,"#4082ee"),r.addColorStop(1,"#79a6ef");const s=t.createLinearGradient(0,0,0,25);s.addColorStop(0,"#d6d6ef"),s.addColorStop(1,"#a4acd4");const a=240,o=224,l=29;let c=[],d=[],u=[],h=[],f="closed",g=0,v=0,m=0,p=0,b=0,_=0,x=0;function M(N,P,z,W,ce,Se=1){t.strokeStyle=ce,t.lineWidth=Se,t.beginPath(),t.moveTo(N,P),t.lineTo(z,W),t.stroke()}function y(N,P,z,W,ce){t.fillStyle=ce,t.beginPath(),t.ellipse(N,P,z,W,0,0,2*Math.PI),t.fill()}function w(N,P,z){t.fillStyle=P,t.fill(N),z&&(t.lineWidth=.8,t.strokeStyle=z,t.stroke(N))}function R(N,P,z,W,ce){const Se=t.createLinearGradient(0,N,0,N+P);return Se.addColorStop(0,z),Se.addColorStop(.44,W),Se.addColorStop(1,ce),Se}const S=new Path2D("M-22 -6 L-19 -6 L-16 -1 L-7 -2 Q-4 -6 1 -5 Q7 -5 12 -1 Q15 1 10 3 Q5 5 -4 3 L-8 1 L-18 0 Z"),A=new Path2D("M5 -4 Q9 -3 12 0 L6 1 Z"),T=new Path2D("M-8 0 C-8 -9 7 -11 8 0 Q6 -2 4 0 Q1 -2 0 1 Q-2 -2 -4 0 Q-6 -2 -8 0 Z"),I=new Path2D("M-26 0 V-10 Q-26 -14 -21 -16 H21 Q26 -14 26 -10 V0 Z"),B=new Path2D("M-13 0 V-15 C-13 -35 13 -35 13 -15 V0 Z");function k(){t.fillStyle=r,t.fillRect(0,25,320,215),t.fillStyle=s,t.fillRect(0,0,320,25),t.font='600 15px "Source Sans 3", sans-serif',t.fillStyle="#334857",t.textAlign="right",t.fillText(String(v),282,18),t.fillStyle="#747e99",t.fillRect(288,6,22,10),t.fillRect(310,9,2,4),t.fillStyle=R(7,8,"#8fbc6d","#a6d765","#73ab49"),t.fillRect(290,7,13,8),t.fillStyle="#3995bb",e()&&(t.beginPath(),t.moveTo(7,5),t.lineTo(16,10),t.lineTo(7,15),t.fill());for(const P of c){t.save(),t.translate(P.x,P.y),t.scale(Math.sign(P.vx),1),t.scale(1.22,1.15),M(-6,6,9,6,"#38465c"),M(-3,3,-3,6,"#344155"),M(5,3,5,6,"#344155"),w(S,R(-5,10,"#5f5962","#303141","#202536")),w(A,R(-4,6,"#ab7c78","#805857","#493e4a")),M(0,-5,0,-7,"#36394b",2);const z=16+2*Math.cos(m*26);M(-z,-7,z,-7,"#3d506c",.9),t.restore()}for(const P of d)!P.landed&&P.y>=P.opening&&(M(P.x-7,P.y-9,P.x-1,P.y+1,"#657597",.8),M(P.x+7,P.y-9,P.x+1,P.y+1,"#657597",.8),t.save(),t.translate(P.x,P.y-9),w(T,R(-7,8,"#eee7f4","#d7d4e4","#9b9fb9")),t.restore()),y(P.x,P.y,2,2,"#3a4946"),M(P.x,P.y+2,P.x,P.y+6,"#4d5943",3),M(P.x,P.y+5,P.x-2,P.y+9,"#36443e"),M(P.x,P.y+5,P.x+2,P.y+9,"#36443e");for(const P of u)y(P.x,P.y,3,4,"#334567"),y(P.x-.6,P.y-1.4,1.4,1.2,"#99a7c6");for(const P of h)t.fillStyle="#585643",t.fillRect(P.x-1,P.y-1,3,3);t.save(),t.translate(160,o),t.rotate(g),t.fillStyle="#5a6384",t.fillRect(-3.3,-l,6.6,l);const N=t.createLinearGradient(-2.5,0,2.5,0);N.addColorStop(0,"#858dab"),N.addColorStop(.4,"#d7dbeb"),N.addColorStop(1,"#828cad"),t.fillStyle=N,t.fillRect(-2.4,1-l,4.8,l-1),t.restore(),t.save(),t.translate(160,240),w(I,R(-16,16,"#aab1d0","#949cbd","#59617d"),"#66708e"),w(B,R(-30,30,"#b6bfde","#a5aece","#68708f"),"#626e93"),t.restore(),f!=="playing"&&(t.fillStyle="rgba(244,249,250,.94)",t.fillRect(67,94,186,46),t.textAlign="center",t.fillStyle="#243744",t.font='600 18px "Source Sans 3", sans-serif',t.fillText(f==="over"?"Game Over":f==="paused"?"Paused":"Parachute",160,115),t.font="13px sans-serif",t.fillText(f==="paused"?"Press Center to resume":"Press Center to start",160,133)),n.needsUpdate=!0,i()}function U(N){const P=c.find(W=>Math.abs(W.x-N.x)<12&&Math.abs(W.y-N.y)<6);if(P){c.splice(c.indexOf(P),1),v+=2;for(let W=0;W<5;W++)h.push({x:P.x,y:P.y,vx:P.vx*.5+(Math.random()-.5)*62,vy:-Math.random()*35});return!0}const z=d.find(W=>!W.landed&&Math.abs(W.x-N.x)<(W.y>=W.opening?8:3)&&N.y>=W.y-(W.y>=W.opening?17:2)&&N.y<=W.y+9);return z?(d.splice(d.indexOf(z),1),v+=2,!0):!1}function O(N){if(m+=N,p-=N,b-=N,p<=0){const z=Math.random()<.5?1:-1;c.push({x:z>0?-22:342,y:39+Math.random()*32,vx:z*(48+Math.min(35,m*.25)),dropX:22+Math.random()*276,dropped:!1}),p=Math.max(.95,2.4-m*.008)+Math.random()*.65}for(const z of c)z.x+=z.vx*N,!z.dropped&&(z.x-z.dropX)*Math.sign(z.vx)>=0&&(d.push({x:z.x,y:z.y+6,opening:z.y+25+Math.random()*30,landed:!1}),z.dropped=!0);c=c.filter(z=>z.x>=-25&&z.x<=345);for(const z of d){if(z.landed)continue;z.y+=N*(z.y<z.opening?64:22);const W=Math.abs(z.x-160);if(W<13&&z.y+9>=a-29||W<26&&z.y+9>=a-15){f="over";return}if(z.y+9>=a&&(z.y=a-9,z.landed=!0,d.filter(ce=>ce.landed).length>=5)){f="over";return}}u=u.filter(z=>(z.x+=z.vx*N,z.y+=z.vy*N,z.y>25&&z.x>=0&&z.x<=320&&!U(z)));const P=h;h=[];for(const z of P)z.x+=z.vx*N,z.y+=z.vy*N,z.vy+=90*N,z.y<a&&!U(z)&&h.push(z)}function H(N){let P=x?Math.min(.05,(N-x)/1e3):0;for(x=N;P>0&&f==="playing";){const z=Math.min(.008333333333333333,P);O(z),P-=z}k(),f==="playing"&&(_=requestAnimationFrame(H))}function G(){f="playing",x=0,_=requestAnimationFrame(H)}function q(){cancelAnimationFrame(_),f="ready",c=[],d=[],u=[],h=[],g=v=m=p=b=0,k()}return{texture:n,open:q,close(){f="closed",cancelAnimationFrame(_)},move(N){(f==="playing"||f==="ready")&&(g=Math.max(-1.48,Math.min(1.48,g+N)),f==="ready"&&k())},press(){if(f==="over"&&q(),f==="paused"||f==="ready"){G();return}f!=="playing"||b>0||(b=.12,v=Math.max(0,v-1),u.push({x:160+Math.sin(g)*l,y:o-Math.cos(g)*l,vx:Math.sin(g)*225,vy:-Math.cos(g)*225}))},pause(){f==="paused"?G():f==="playing"&&(cancelAnimationFrame(_),f="paused",k())}}}function wv(i,e){const{ctx:t,texture:n}=qr(),r=4,s=27,a=230,o=9;let l=r,c=130,d=0,u=0,h=160,f=0,g=3,v=2,m=[],p=0,b=0,_=0,x=0,M="closed";const y=(G,q,N)=>Math.max(q,Math.min(N,G));function w(){m=Array(v*o).fill(!0),p=m.length}function R(){M="serve",b=1.05,l=r,c=130,h=160;const G=Math.min(215,110+f*.8);d=G*.82,u=G*.57}function S(G,q,N){const P=t.createLinearGradient(0,G,0,G+q);return N.forEach((z,W)=>P.addColorStop(W/(N.length-1),z)),P}function A(G,q,N){const P=t.createRadialGradient(G-N*.35,q-N*.45,0,G,q,N);P.addColorStop(0,"#fff"),P.addColorStop(.3,"#c7d8e2"),P.addColorStop(.63,"#647987"),P.addColorStop(1,"#263744"),t.fillStyle=P,t.beginPath(),t.arc(G,q,N,0,2*Math.PI),t.fill()}const T=[["#ffabac","#ed6b72","#ba404b"],["#ffbf87","#ed9960","#be693e"],["#fff4ac","#f1cd71","#b99743"],["#c6eeac","#8cc37d","#477b54"],["#94dbff","#469dde","#206aab"]];function I(){const G=t.createLinearGradient(0,160,320,40);G.addColorStop(0,"#76cde9"),G.addColorStop(.55,"#65b6e7"),G.addColorStop(1,"#659bd7"),t.fillStyle=G,t.fillRect(0,0,320,240),t.fillStyle=S(0,20,["#fbfdff","#dce7ef","#b9c9d7"]),t.fillRect(0,0,320,20),t.fillStyle="#3c9ec9",e()?(t.beginPath(),t.moveTo(8,5),t.lineTo(16,10),t.lineTo(8,15),t.fill()):(t.fillRect(8,5,3,10),t.fillRect(13,5,3,10));for(let q=0;q<g;q++)A(48+12*q,10,4.5);t.fillStyle="#344252",t.font='600 16px "Source Sans 3", sans-serif',t.textAlign="right",t.fillText(String(f),284,16),t.fillStyle="#778993",t.fillRect(290,5,22,10),t.fillRect(312,8,2,4),t.fillStyle=S(6,8,["#cfeb9a","#6ab04d","#548a3f"]),t.fillRect(292,6,18,8),m.forEach((q,N)=>{if(!q)return;const P=Math.floor(N/o),z=3+N%o*35,W=24+P*15,ce=T[P];t.fillStyle="#56829f",t.fillRect(z,W+1,32,10),t.fillStyle=S(W,9,ce),t.fillRect(z,W,32,9)}),A(l,c,r),t.fillStyle=S(a,7,["#87949e","#384958","#1e2b35","#4d5963"]),t.fillRect(h-s,a,s*2,7),(M==="paused"||M==="over")&&(t.fillStyle="rgba(245,250,255,.9)",t.fillRect(85,99,150,40),t.fillStyle="#263849",t.textAlign="center",t.font='600 16px "Source Sans 3", sans-serif',t.fillText(M==="paused"?"Paused":"Game Over",160,118),t.font="12px sans-serif",t.fillText(M==="paused"?"Press Center to resume":"Press Center to play again",160,133)),n.needsUpdate=!0,i()}function B(G){if(M==="serve"){b-=G,b<=0&&(M="moving");return}if(M!=="moving")return;const q=l,N=c;if(l+=d*G,c+=u*G,(l<r||l>320-r)&&(l=y(l,r,320-r),d=-d),c<20+r&&(c=20+r,u=Math.abs(u)),u>0&&N+r<=a&&c+r>=a&&Math.abs(l-h)<=s+r){const P=y((l-h)/s,-1,1)*1.12,z=Math.hypot(d,u);d=z*Math.sin(P),u=-z*Math.cos(P),c=a-r}if(c-r>240){g>0?(g--,R()):M="over";return}for(let P=0;P<m.length;P++){if(!m[P])continue;const z=3+P%o*35,W=24+Math.floor(P/o)*15;if(l+r<=z||l-r>=z+32||c+r<=W||c-r>=W+9)continue;m[P]=!1,p--,f++,N+r<=W||N-r>=W+9?(u=-u,c=N):(d=-d,l=q);const ce=Math.min(1.025,235/Math.hypot(d,u));d*=ce,u*=ce,p||(v=Math.min(T.length,v+1),w(),R());break}}function k(G){let q=x?Math.min(.05,(G-x)/1e3):0;for(x=G;q>0;){const N=Math.min(q,.008333333333333333);B(N),q-=N}I(),(M==="serve"||M==="moving")&&(_=requestAnimationFrame(k))}function U(){cancelAnimationFrame(_),x=0,I(),_=requestAnimationFrame(k)}function O(){f=0,g=3,v=2,w(),R(),U()}let H="moving";return{texture:n,open:O,move(G){(M==="serve"||M==="moving")&&(h=y(h+G,s,320-s))},press(){if(M==="over"){O();return}if(M==="paused"){M=H,U();return}(M==="serve"||M==="moving")&&(H=M,M="paused",cancelAnimationFrame(_),I())},close(){M="closed",cancelAnimationFrame(_)}}}const yr=[..."abcdefghijklmnopqrstuvwxyz0123456789","←","DONE"],Ic=i=>i.normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase();function Tv(){const i={name:"Search",children:[]},e={name:"Search",children:[],prepare(){t="",n=0,u()}};let t="",n=0,r=[];const s=new Map,a=document.createElement("section");a.className="lcd-search",a.innerHTML='<div class="search-preview"></div><div class="search-controls"><div class="search-field"><span></span><i></i></div><div class="search-keys"></div></div>';const o=a.querySelector(".search-preview"),l=a.querySelector(".search-field span"),c=a.querySelector(".search-keys"),d=yr.map(h=>{const f=document.createElement("span");return h==="←"?(f.className="search-backspace",f.setAttribute("aria-label","Backspace")):f.textContent=h,c.append(f),f});function u(){const h=Ic(t).trim();i.children=h?r.filter(f=>f.text.includes(h)).map(f=>f.item):[],o.replaceChildren();for(const f of i.children.slice(0,6)){const g=document.createElement("div");g.textContent=f.name,o.append(g)}h&&!i.children.length&&(o.textContent="No results"),l.textContent=t}return{menu:e,results:i,panel:a,setLibrary(h,f,g){s.clear(),r=[...h.map(m=>{const p={name:m.title};return s.set(p,m),p}),...f,...g].map(m=>({text:Ic(m.name),item:m})),u()},song(h){return h&&s.get(h)},matchedSongs(){return i.children.flatMap(h=>s.get(h)??[])},turn(h){n=Math.max(0,Math.min(yr.length-1,n+h))},edit(h){t=h?t+" ":t.slice(0,-1),u()},press(){const h=yr[n];return h==="DONE"?!!i.children.length:(t=h==="←"?t.slice(0,-1):t+h,u(),!1)},render(){return d.forEach((h,f)=>h.classList.toggle("active",f===n)),[t,yr[n]==="←"?"Backspace":yr[n]].filter(Boolean).join(", ")}}}const Uc={Africa:["Africa/Cairo","Africa/Johannesburg"],Americas:["America/Chicago","America/New_York","America/Los_Angeles","America/Toronto"],Asia:["Asia/Hong_Kong","Asia/Kolkata","Asia/Shanghai","Asia/Tokyo"],Europe:["Europe/Berlin","Europe/London","Europe/Paris"],Pacific:["Pacific/Auckland","Australia/Sydney"]},Hu="America/Los_Angeles",Sr=i=>i===Hu?"San Jose":i.split("/")[1].replaceAll("_"," "),Nc="ipod.worldClocks";function Pa(){return{enabled:!1,hour:7,minute:0,sound:"Beep",lastDay:""}}function Cv(i,e,t,n){const r=new Set(Object.values(Uc).flat());let s=[Hu,"Australia/Sydney","Asia/Tokyo"].map(v=>({zone:v,alarm:Pa()}));const a=["Beep",...i];try{const v=JSON.parse(localStorage.getItem(Nc)??"null");Array.isArray(v)&&(s=v.flatMap(m=>{const p=typeof m=="string"?m:m?.zone;if(!r.has(p))return[];const b=Pa(),_=m?.alarm;return _&&(b.enabled=_.enabled===!0,Number.isInteger(_.hour)&&_.hour>=0&&_.hour<24&&(b.hour=_.hour),Number.isInteger(_.minute)&&_.minute>=0&&_.minute<60&&(b.minute=_.minute),a.includes(_.sound)&&(b.sound=_.sound),typeof _.lastDay=="string"&&(b.lastDay=_.lastDay)),[{zone:p,alarm:b}]}))}catch{}const o={name:"Clock"};function l(){try{localStorage.setItem(Nc,JSON.stringify(s))}catch{}}function c(v){return l(),g(),v}function d(v){const m=x=>e()?String(x).padStart(2,"0"):String(x%12||12),p=x=>e()?"":x<12?" AM":" PM",b=x=>String(x).padStart(2,"0");function _(x,M,y,w){const R={name:x,value:()=>M()[y()],children:[],initialIndex:y,prepare(){R.children=M().map((S,A)=>({name:S,action(){const T=R.name!=="Sound"&&y()!==A;return w(A),T&&(v.lastDay=""),l(),T&&t(),"back"}}))}};return R}return{name:"Alarm Clock",children:[{name:"Alarm",value:()=>v.enabled?"On":"Off",action(){return v.enabled=!v.enabled,v.lastDay="",l(),t(),"stay"}},{name:"Time",value:()=>m(v.hour)+":"+b(v.minute)+p(v.hour),children:[_("Hour",()=>Array.from({length:24},(x,M)=>m(M)+p(M)),()=>v.hour,x=>v.hour=x),_("Minute",()=>Array.from({length:60},(x,M)=>b(M)),()=>v.minute,x=>v.minute=x)]},_("Sound",()=>a,()=>a.indexOf(v.sound),x=>v.sound=a[x])]}}const u=new Map;function h(v,m){for(const{zone:p,alarm:b}of s){if(!b.enabled)continue;let _=u.get(p);_||(_=new Intl.DateTimeFormat("en-US",{timeZone:p,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),u.set(p,_));const x=Object.fromEntries(_.formatToParts(v).map(y=>[y.type,y.value])),M=[x.year,x.month,x.day].join("-");Number(x.hour)!==b.hour||Number(x.minute)!==b.minute||b.lastDay===M||(b.lastDay=M,l(),m(Sr(p),b.sound))}}function f(v,m){return{name:v,heading:"Region",children:Object.entries(Uc).map(([p,b])=>({name:p,heading:"City",children:[...b].sort((_,x)=>Sr(_).localeCompare(Sr(x))).map(_=>({name:Sr(_),clockAction(){const x=m??s.length;m===void 0?s.push({zone:_,alarm:Pa()}):_!==s[x].zone&&(s[x].zone=_,s[x].alarm.lastDay="");const M=c(x);return t(),M}}))}))}}function g(){o.children=s.map(({zone:v,alarm:m},p)=>({name:Sr(v),zone:v,alarmEnabled:()=>m.enabled,children:[d(m),n,f("Change City",p),{name:"Delete This Clock",clockAction(){return s.splice(p,1),c(Math.min(p,s.length))}}]})),o.children.push(f("New Clock"))}return g(),{clock:o,checkAlarms:h}}const Fc=new Map;function Oc(i,e,t,n=!1){const r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("class","lcd-clock-face"),r.setAttribute("viewBox","0 0 100 100"),r.setAttribute("width","88"),r.setAttribute("height","88"),r.setAttribute("aria-hidden","true");const s=n?"#adb1b5":t?"#f3f4f5":"#333638",a=n?'<path d="M45.3 3.25 A47 47 0 0 1 54.7 3.25" fill="none" stroke-width="5.5"/>':'<path d="M50 2.5v5.5" fill="none" stroke-width="2.4"/>',o=Array.from({length:12},(l,c)=>`<g transform="rotate(${c*30} 50 50)">${a}</g>`).join("");return r.innerHTML=`
    ${n?"":`<circle cx="50" cy="50" r="49" fill="${t?"#22272d":"#f5f5f1"}" stroke="#989fa5"/>`}
    <g stroke="${s}">${o}</g>
    <g fill="${s}">
      <rect transform="rotate(${i} 50 50)" x="46.6" y="22.7" width="6.8" height="27.3" rx="3.4"/>
      <rect transform="rotate(${e} 50 50)" x="47.7" y="11.4" width="4.6" height="38.6" rx="2.3"/>
    </g>`,r}function Rv(i,e,t,n=!1){const r=e.zone;if(!r){i.replaceChildren(Oc(46,314,!1,!0),e.name);return}let s=Fc.get(r);s||(s=new Intl.DateTimeFormat("en-US",{timeZone:r,weekday:"long",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}),Fc.set(r,s));const a=Object.fromEntries(s.formatToParts(t).map(h=>[h.type,h.value])),o=Number(a.hour)%12+(a.dayPeriod==="PM"?12:0),l=Number(a.minute);i.replaceChildren(Oc(o*30+l/2,l*6,o<6||o>=18));const c=document.createElement("span"),d=n?`${String(o).padStart(2,"0")}:${a.minute}`:`${a.hour}:${a.minute} ${a.dayPeriod}`;c.textContent=`${d}
${e.name}`;const u=document.createElement("span");if(u.className="lcd-clock-date",u.textContent=`${a.weekday}
${a.month} ${a.day} ${a.year}`,i.append(c),e.alarmEnabled?.()){const h=document.createElementNS("http://www.w3.org/2000/svg","svg");h.setAttribute("viewBox","0 0 24 24"),h.setAttribute("width","24"),h.setAttribute("height","24"),h.setAttribute("aria-label","Alarm on"),h.innerHTML='<path fill="currentColor" d="M10 3a2 2 0 014 0c3 .9 5 3.5 5 7v4l2 3v1H3v-1l2-3v-4c0-3.5 2-6.1 5-7zm-1 17h6a3 3 0 01-6 0z"/>',i.append(h)}i.append(u)}const Pv=new Intl.DateTimeFormat("en-US",{month:"short",year:"numeric"}),Bc=new Intl.DateTimeFormat("en-US",{dateStyle:"full"});function kc(i){const e=[];let t="";for(const n of i)for(const r of n.match(/.{1,95}(?:\s|$)|.{1,95}/gu)??[])t.length+r.length>128&&(e.push(t),t=""),t+=(t?`
`:"")+r.trim();return t&&e.push(t),e}function Lv(){const i={name:"All",children:[]},e={name:"To Do",children:[]},t={name:"Alarms"},n={name:"Calendar",heading:"Calendars",children:[i,e,t]};let r=new Date,s=[],a,o=0,l="";const c={name:"",children:[]},d=m=>[m.getFullYear(),String(m.getMonth()+1).padStart(2,"0"),String(m.getDate()).padStart(2,"0")].join("-");function u(m){const p=d(m);return s.filter(b=>b.first<=p&&b.last>=p)}function h(){const m=r.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});return c.name=m,c.children=u(r).map(p=>{const b=p.first===p.last?Bc.format(r):p.first+" – "+p.last,_=[p.title,b,p.time,p.location,p.notes].filter(Boolean);return{name:p.title,pages:kc(_)}}),c.notice=c.children.length?void 0:l||"No events",c}async function f(m,p,b){const _=++o;l="Loading events…",a??=fetch("/ipod/calendars/library.ics").then(async x=>{if((x.status===404||x.headers.get("content-type")?.includes("text/html"))&&(x=await fetch("/ipod/calendars/us-holidays.ics")),!x.ok)throw new Error("Calendar unavailable");return x.text()});try{const[x,M]=await Promise.all([a,Bu(()=>import("./calendar-events-Dq232g5e.js"),[])]);if(_!==o)return;const y=M.readCalendar(x,m,p);s=y.events,e.children=y.tasks.map(w=>({name:w.title,value:()=>w.completed?"Done":"",pages:kc([w.title,w.dueLabel?"Due "+w.dueLabel:"No due date",w.completed?"Completed":"",w.notes].filter(Boolean))})),e.notice=e.children.length?void 0:"No tasks",l=""}catch{if(_!==o)return;a=void 0,s=[],l="Calendar unavailable",e.children=[],e.notice=l}h(),b()}const g=document.createElement("section");g.className="lcd-calendar";for(const m of["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]){const p=document.createElement("span");p.textContent=m,g.append(p)}const v=Array.from({length:42},()=>{const m=document.createElement("div");return g.append(m),m});return{menu:n,month:i,todo:e,alarms:t,panel:g,prepareAgenda:h,load:f,open(m=new Date,p){const b=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:p,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(m).map(_=>[_.type,Number(_.value)]));r=new Date(b.year,b.month-1,b.day,12)},step(m){r.setDate(r.getDate()+m)},get dateLabel(){return Bc.format(r)},render(){const m=r.getFullYear(),p=r.getMonth(),b=new Date(m,p,1,12),_=new Date(m,p,1-(b.getDay()||7),12);for(const x of v){const M=_.getMonth()===p;x.classList.toggle("outside",!M),x.classList.toggle("chosen",M&&_.getDate()===r.getDate()),x.classList.toggle("has-events",u(_).length>0),x.textContent=String(_.getDate()),_.setDate(_.getDate()+1)}return Pv.format(r)}}}const Vu="ipod.stopwatch.sessions",Gu=i=>String(i).padStart(2,"0");function Wu(i){const e=Math.floor(i/1e3);return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(Gu).join(":")}function qi(i){return Wu(i)+"."+String(Math.floor(i)%1e3).padStart(3,"0")}function Dv(){try{const i=JSON.parse(localStorage.getItem(Vu)??"[]");if(Array.isArray(i))return i.filter(e=>e&&Number.isFinite(new Date(e.date).getTime())&&typeof e.date=="number"&&Array.isArray(e.laps)&&e.laps.length&&e.laps.every(t=>typeof t=="number"&&Number.isSafeInteger(t)&&t>=0))}catch{}return[]}function Iv(){const i={name:"Timer",heading:"Stopwatch",children:[]},e={name:"Stopwatch",children:[i]},t=Dv(),n=new Map;function r(){n.clear(),e.children=[i,...t.map(x=>{const M=x.laps.reduce((w,R)=>w+R,0),y={name:"Delete Session"};return n.set(y,x),{name:new Date(x.date).toLocaleString("en-US",{dateStyle:"short",timeStyle:"short"}),children:[{name:"Total  "+qi(M)},{name:"Shortest  "+qi(x.laps.reduce((w,R)=>Math.min(w,R)))},{name:"Longest  "+qi(x.laps.reduce((w,R)=>Math.max(w,R)))},{name:"Average  "+qi(M/x.laps.length)},...x.laps.map((w,R)=>({name:`Lap ${R+1}  ${qi(w)}`})),y]}})]}function s(){r();try{localStorage.setItem(Vu,JSON.stringify(t))}catch{}}r();const a=document.createElement("section");a.className="lcd-stopwatch",a.innerHTML='<div class="stopwatch-glass"><div class="stopwatch-total"><strong></strong><small></small></div><div class="stopwatch-laps"></div></div><div class="stopwatch-controls"><span></span><span></span></div>';const o=a.querySelector("strong"),l=a.querySelector("small"),c=a.querySelector(".stopwatch-laps"),d=Array.from(a.querySelectorAll(".stopwatch-controls span"));let u=0,h="ready",f=0,g=0,v=0,m=0,p=[];const b=()=>v+(h==="running"?Math.floor(performance.now()-g):0);function _(){v=m=u=0,p=[],h="ready"}return{menu:e,timer:i,panel:a,get running(){return h==="running"},step(x){const M=Math.max(0,Math.min(1,u+x));return M===u?!1:(u=M,!0)},remove(x){const M=n.get(x);return M?(t.splice(t.indexOf(M),1),s(),!0):!1},press(){const x=b();if(u===0)h==="running"?(v=x,h="paused"):(h==="ready"&&(f=Date.now()),g=performance.now(),h="running");else if(h==="running")p.push(x-m),m=x;else{if(h==="paused")return t.unshift({date:f,laps:[...p,x-m]}),s(),_(),!0;_()}return!1},render(){const x=b();o.textContent=Wu(x),l.textContent="."+Gu(Math.floor(x%1e3/10));const M=[...p.slice(-2),x-m].reverse();c.innerHTML=M.map((w,R)=>`<div><small>Lap ${p.length+1-R}</small> ${qi(w)}</div>`).join("");const y=h==="running"?["Pause","Lap"]:h==="paused"?["Resume","Done"]:["Start","Clear"];return d.forEach((w,R)=>{w.textContent=y[R],w.classList.toggle("active",R===u)}),"Stopwatch, "+y[u]}}}const zc={closed:"",new:"Enter New Code",old:"Enter Old Code",confirm:"Screen Lock",unlock:"Enter Code"},Hc="ipod.screenLock";function Uv(i){let e="",t=!1;try{const _=JSON.parse(localStorage.getItem(Hc)??"null");typeof _?.code=="string"&&/^\d{4}$/.test(_.code)&&(e=_.code,t=_.locked===!0)}catch{}function n(){try{localStorage.setItem(Hc,JSON.stringify({code:e,locked:t}))}catch{}}const r={name:e?"Change Combination":"Set Combination",children:[]},s={name:"Turn Screen Lock On",children:[]},a={name:"Screen Lock",children:[r,s]};let o=t?"unlock":"closed",l,c=[0,0,0,0],d=0,u=!1,h;function f(_){window.clearTimeout(h),h=void 0,o=_,c=_==="confirm"?e.split("").map(Number):[0,0,0,0],d=0,u=!1}const g=document.createElement("section");g.className="lcd-lock";const v=Array.from({length:100},(_,x)=>`<path transform="rotate(${x*3.6} 100 100)" d="M100 23v${x%10===0?14:7}"/>`).join("");g.innerHTML=`
    <div class="lock-digits"><b></b><b></b><b></b><b></b></div>
    <svg class="lock-dial" viewBox="0 0 200 200" width="264" height="264" aria-hidden="true">
      <defs><linearGradient id="lock-steel" x2=".35" y2="1"><stop stop-color="#f1f2f1"/><stop offset=".48" stop-color="#bdbebf"/><stop offset="1" stop-color="#7e8082"/></linearGradient></defs>
      <circle cx="100" cy="101" r="98" fill="url(#lock-steel)" stroke="#707274" stroke-width="2"/>
      <circle cx="100" cy="100" r="78" fill="#222325" stroke="#777"/>
      <g class="lock-ticks" stroke="#e9e8e6" stroke-width="1.6">${v}</g>
      <circle cx="100" cy="100" r="41" fill="url(#lock-steel)" stroke="#555" stroke-width="2"/>
      <circle cx="100" cy="100" r="33" fill="url(#lock-steel)" stroke="#666" stroke-width="2"/>
    </svg>
    <div class="lock-options"><span>Lock</span><span>Cancel</span></div>`;const m=Array.from(g.querySelectorAll("b")),p=g.querySelector(".lock-options"),b=g.querySelector(".lock-ticks");return{menu:a,panel:g,requestCode(_,x){l={expected:_,done:x},f(_?"old":"new")},get active(){return o!=="closed"},open(_){if(_===r)f(e?"old":"new");else if(_===s)f(e?"confirm":"new");else return!1;return!0},turn(_){h===void 0&&(o==="confirm"?u=_>0:c[d]=((c[d]+_)%10+10)%10)},move(_){h===void 0&&o!=="confirm"&&(d=Math.max(0,Math.min(3,d+_)))},back(){t||(l=void 0,f("closed"))},select(){if(h!==void 0)return;if(o==="confirm"){u||(t=!0,n()),f(t?"unlock":"closed");return}if(d<3){d++;return}const _=c.join("");if(l&&(!l.expected||l.expected===_)){const{done:x}=l;l=void 0,f("closed"),x(_)}else if(!l&&o==="new")e=_,r.name="Change Combination",n(),f("closed");else if(l||_!==e){const x=o;h=window.setTimeout(()=>{f(x),i()},550)}else o==="old"?f("new"):(t=!1,n(),f("closed"))},render(){return m.forEach((_,x)=>{_.textContent=String(c[x]),_.classList.toggle("active",o!=="confirm"&&d===x)}),g.classList.toggle("incorrect",h!==void 0),p.hidden=o!=="confirm",p.children[0].classList.toggle("active",!u),p.children[1].classList.toggle("active",u),b.setAttribute("transform",`rotate(${c[d]*36} 100 100)`),zc[o]},get announcement(){return h!==void 0?"Incorrect combination":o==="confirm"?u?"Cancel":"Lock":`${zc[o]}, digit ${d+1} of 4, ${c[d]}`}}}const Nv="Music|Photos|Videos|Extras|Settings|Shuffle Songs|Now Playing|About|Main Menu|Shuffle|Repeat|Volume Limit|Backlight Timer|Brightness|Audiobooks|EQ|Sound Check|Clicker|Date & Time|Contacts|Language|Legal|Reset All Settings|Off|On|Songs|Albums|One|All|Always On|Slower|Normal|Faster|Cancel|Reset|Reset Main Menu|Clock|Games|Calendar|Notes|Stopwatch|Screen Lock|Artists|Playlists|Genres|Composers|Sort|Display|Time|Time in Title|Set Time Zone|Set Date & Time|Year|Month|Day|Hour|Minute|Compilations",Fv="音乐|照片|视频|附加功能|设置|随机播放歌曲|正在播放|关于|主菜单|随机播放|重复播放|音量限制|背光计时器|亮度|有声读物|均衡器|音量平衡|点按声|日期与时间|通讯录|语言|法律信息|还原所有设置|关|开|歌曲|专辑|单曲|全部|始终开启|较慢|正常|较快|取消|还原|还原主菜单|时钟|游戏|日历|备忘录|秒表|屏幕锁|表演者|播放列表|类型|作曲者|排序|显示|时间|标题栏显示时间|设置时区|设置日期与时间|年|月|日|小时|分钟|合辑",Ov=Fv.split("|"),Bv=new Map(Nv.split("|").map((i,e)=>[i,Ov[e]]));function kv(i,e,t){const n=["Year","Month","Day","Hour","Minute"],r=()=>Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:e(),year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(i()).map(s=>[s.type,Number(s.value)]));return{name:"Set Date & Time",children:n.map((s,a)=>{const o={name:s,value:()=>String(r()[s.toLowerCase()]),children:[]};return o.prepare=()=>{const l=r(),c=[1970,1,1,0,0][a],d=[2099,12,new Date(l.year,l.month,0).getDate(),23,59][a];o.children=Array.from({length:d-c+1},(u,h)=>{const f=h+c;return{name:String(f),action(){const g=r(),v={...g,[s.toLowerCase()]:f};v.day=Math.min(v.day,new Date(v.year,v.month,0).getDate());const m=p=>Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute);return t(m(v)-m(g)),"back"}}}),o.initialIndex=()=>Math.min(d-c,Math.max(0,l[s.toLowerCase()]-c))},o})}}const La={Off:[0,0,0],Acoustic:[3,1,2],"Bass Booster":[5,0,0],"Bass Reducer":[-5,0,0],Classical:[2,-1,2],Dance:[4,1,3],Deep:[4,-1,-2],Electronic:[3,-2,3],Flat:[0,0,0],"Hip Hop":[4,0,1],Jazz:[2,1,2],Latin:[2,0,3],Loudness:[4,0,4],Lounge:[1,2,0],Piano:[0,2,2],Pop:[-1,3,1],"R&B":[3,2,0],Rock:[3,-1,3],"Small Speakers":[2,2,-1],"Spoken Word":[-3,4,-2],"Treble Booster":[0,0,5],"Treble Reducer":[0,0,-5],"Vocal Booster":[-1,4,1]};function zv(i,e,t){const n="settings.v1";let r={};try{const A=JSON.parse(In(n)??"{}");A&&typeof A=="object"&&!Array.isArray(A)&&(r=A)}catch{}function s(){rn(n,JSON.stringify(r))}function a(A,T,I=T[0]){const B=()=>T.includes(r[A])?r[A]:I,k=U=>{r[A]=U,s()};return{get:B,set:k,cycle:()=>k(T[(T.indexOf(B())+1)%T.length])}}function o(A,T=["Off","On"],I=T[0],B=A){const k=a(B,T,I);return{name:A,value:k.get,action(){return k.cycle(),"stay"}}}function l(A,T,I=T[0],B="back"){const k=a(A,T,I);return{name:A,initialIndex:()=>T.indexOf(k.get()),children:T.map(U=>({name:U,value:()=>k.get()===U?"✓":"",action(){return k.set(U),B}}))}}const c=i.children.slice(),d=[...c,...c.filter(A=>["Music","Extras"].includes(A.name)).flatMap(A=>A.children??[])],u=d.filter(A=>A!==e).map(A=>o(A.name,["Off","On"],c.includes(A)?"On":"Off","menu."+A.name));function h(){i.children=d.filter(A=>A===e||(r["menu."+A.name]??(c.includes(A)?"On":"Off"))==="On")}for(const A of u){const T=A.action;A.action=()=>(T(),h(),"stay")}const f={name:"Main Menu",children:[...u,{name:"Reset Main Menu",action(){for(const A of Object.keys(r))A.startsWith("menu.")&&delete r[A];return h(),s(),"back"}}]};function g(A,T){return{name:A,children:[],level:()=>Math.max(0,Math.min(100,Number(r[A]??T)||0)),adjust(I){r[A]=String(Math.max(0,Math.min(100,this.level()+I*5))),s()}}}const v=g("Brightness",75),m=g("Volume Limit",100),p={name:"Set Combination",children:[]},b={name:"Volume Limit",children:[p,{name:"Done",action:()=>"back"}],prepare(){const A=[p];r.volumeCode&&A.push({name:"Remove Combination",action(){return delete r.volumeCode,s(),"back"}}),this.children=[...A,{name:"Done",action:()=>"back"}]}},_=Intl.DateTimeFormat().resolvedOptions().timeZone,x=[...new Set([_,"UTC","America/Los_Angeles","America/Chicago","America/New_York","Europe/London","Europe/Paris","Asia/Shanghai","Asia/Tokyo","Australia/Sydney"])],M=()=>x.includes(r["Set Time Zone"])?r["Set Time Zone"]:_,y=()=>Number(r.clockOffset)||0,w=()=>new Date(Date.now()+y()),R=kv(w,M,A=>{r.clockOffset=String(y()+A),s()}),S={name:"Reset All Settings",initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:"Reset",action(){return r=r.volumeCode?{volumeCode:r.volumeCode,"Volume Limit":String(m.level())}:{},h(),s(),"back"}}]};return e.children=[t,f,o("Shuffle",["Off","Songs","Albums"]),o("Repeat",["Off","One","All"]),m,l("Backlight Timer",["Off","2 Seconds","5 Seconds","10 Seconds","15 Seconds","20 Seconds","Always On"],"Always On"),v,l("Audiobooks",["Slower","Normal","Faster"],"Normal"),l("EQ",Object.keys(La),"Off","stay"),o("Compilations"),o("Sound Check"),o("Clicker",["Off","On"],"On"),{name:"Date & Time",children:[l("Set Time Zone",x,_),R,o("Time",["12-hour","24-hour"]),o("Time in Title")]},{name:"Contacts",children:[o("Sort",["First Last","Last, First"]),o("Display",["First Last","Last, First"])]},l("Language",["English","简体中文"]),{name:"Legal",notice:"iPod is a trademark of Apple Inc. This independent recreation is built with Three.js, licensed under the MIT License."},S],h(),{volume:m,calendarAlarm:o("Alarms",["Beep","Silent","Off"],"Beep","calendarAlarm"),get playbackVolume(){const A=Number(r.playbackVolume??.5);return Math.min(m.level()/100,Math.max(0,Number.isFinite(A)?A:.5))},adjustPlaybackVolume(A){const T=Math.max(0,Math.min(m.level()/100,this.playbackVolume+A/20));return r.playbackVolume=String(T),s(),T},volumeOptions:b,setVolumeCode:p,get volumeCode(){return r.volumeCode??""},saveVolumeCode(A){r.volumeCode=A,s()},get contactsSortLastFirst(){return r.Sort==="Last, First"},get contactsDisplayLastFirst(){return r.Display==="Last, First"},get compilations(){return r.Compilations==="On"},get shuffle(){return r.Shuffle??"Off"},get repeat(){return r.Repeat??"Off"},get volumeLimit(){return m.level()/100},get brightness(){return v.level()/100},get light(){return r["Backlight Timer"]??"Always On"},get clicker(){return r.Clicker!=="Off"},get eq(){return La[r.EQ]??La.Off},get soundCheck(){return r["Sound Check"]==="On"},get audiobookRate(){return r.Audiobooks==="Faster"?1.25:r.Audiobooks==="Slower"?.75:1},get titleClock(){return r["Time in Title"]==="On"},get hour24(){return r.Time==="24-hour"},get zone(){return M()},now:w,label:A=>r.Language==="简体中文"?Bv.get(A)??A:A}}function Hv(i){if(!i||typeof i!="object")return!1;const e=i;return["title","artist","album","file","cover"].every(t=>typeof e[t]=="string"&&e[t]!=="")&&typeof e.track=="number"&&Number.isInteger(e.track)&&e.track>0}async function Vv(){try{const i=await fetch("/ipod/music/library.json",{headers:{Accept:"application/json"}});if(i.status===404||i.headers.get("content-type")?.includes("text/html"))return[];if(!i.ok)throw new Error(`HTTP ${i.status}`);const e=await i.json();if(!Array.isArray(e)||!e.every(Hv))throw new Error("Expected an array of song records");return e}catch(i){return console.warn("Unable to load music/library.json",i),[]}}const Gv="/ipod/assets/jeantimex-avatar-CbcZb2X2.png";function Ar(i){return Array.from(new Set(i.map(e=>e.album)),e=>({name:e,songs:i.filter(t=>t.album===e).sort((t,n)=>t.track-n.track)}))}function Ss(i,e,t){const n=new Map;for(const r of i){const s=r[e],a=typeof s=="string"&&s.trim()||(e==="genre"?"Unknown Genre":e==="composer"?"Unknown Composer":"Unknown Artist");n.has(a)||n.set(a,[]),n.get(a).push(r)}return[...n].sort(([r],[s])=>r.localeCompare(s)).map(([r,s])=>({name:r,children:t(s)}))}function Wv(i,e,t,n,r,s,a){const o=iv(),l=Tv(),c={name:"Artists",children:[]},d={name:"Albums",children:[]},u={name:"Songs",songs:[]},h={name:"Genres",children:[]},f={name:"Composers",children:[]},g={name:"Top Rated",songs:[],prepare(){const N=u.songs.map(P=>({song:P,rating:zu(P)}));this.songs=N.filter(({rating:P})=>P>=4).sort((P,z)=>z.rating-P.rating).map(({song:P})=>P)}},v={name:"On-The-Go",songs:[]},m={name:"English Songs",songs:[]},p={name:"Audiobooks",songs:[]},b={name:"Compilations",children:[]},_={name:"Chinese Songs",songs:[]},x=[m,_,v,g],M={name:"Music",children:[{name:"Playlists",children:x},c,d,u,h,f,p,l.menu]};function y(N,P){rn(N,JSON.stringify(P.songs.map(z=>z.file)))}function w(){g.prepare(),y("playlist.topRated",g)}const R={name:"Shuffle Songs"},S={name:"Now Playing"},A={name:"About"},{clock:T,checkAlarms:I}=Cv(x.map(N=>N.name),()=>H.hour24,a,s),B=Lv(),k=Iv(),U={name:"Settings"},O={name:"iPod",children:[M,t,n,{name:"Extras",children:[T,{name:"Games",children:e},o.menu,B.menu,{name:"Notes",children:[{name:"A Letter to Steve",pages:W_}]},k.menu,i,r]},U,R,S]},H=zv(O,U,A);Object.assign(B.alarms,H.calendarAlarm);const G=M.children;function q(){o.update(H.contactsSortLastFirst,H.contactsDisplayLastFirst),M.children=H.compilations?[...G,b]:G}return q(),{search:l,settings:H,contacts:o,applyMenuSettings:q,rootMenu:O,nowPlaying:S,about:A,clock:T,checkAlarms:I,playlists:x,calendar:B,stopwatch:k,shuffleSongs:R,songMenu:u,onTheGo:v,topRated:g,updateTopRated:w,setLibrary(N){if(N.length){try{const P=JSON.parse(In("onTheGo")??"[]"),z=new Map(N.map(W=>[W.file,W]));Array.isArray(P)&&(v.songs=P.flatMap(W=>z.get(W)??[]))}catch{}p.songs=N.filter(P=>P.kind==="audiobook"),b.children=Ar(N.filter(P=>P.compilation)),u.songs=N,w(),m.songs=N.filter(P=>P.language==="en"),_.songs=N.filter(P=>P.language==="zh"),y("playlist.english",m),y("playlist.chinese",_),d.children=Ar(N),c.children=Ss(N,"artist",Ar),h.children=Ss(N,"genre",P=>Ss(P,"artist",Ar)),f.children=Ss(N,"composer",Ar),l.setLibrary(N,c.children,d.children)}}}}function Xv(i,e,t,n,r,s){const a=document.createElement("div");a.className="ipod-lcd";const o=document.createElement("header"),l=document.createElement("span"),c=document.createElement("i"),d=document.createElement("span");d.className="lcd-play-state",d.setAttribute("aria-hidden","true");const u=document.createElement("span");u.className="lcd-sleep-indicator",o.append(d,u,l,c);const h=document.createElement("ul"),f=document.createElement("div");f.className="lcd-menu-body";const g=document.createElement("div");g.className="lcd-scroll-track",g.setAttribute("aria-hidden","true");const v=document.createElement("div");g.append(v),f.append(h,g),a.append(o,f);const m=Z_(a,r),p=new Po({color:0,emissive:16777215,emissiveMap:m.texture,toneMapped:!1,ior:n.ior,roughness:n.roughness});i(new Ke(new qt(5.04,3.78),p),0,e,t);let b,_;function x(){b&&(clearTimeout(_),p.emissiveMap=m.texture,b.dispose(),b=void 0,J(),r())}function M(){S||(b=Vs(320,240,se=>{se.fillStyle="#050505",se.fillRect(0,0,320,240),se.translate(160-12*2.8,120-11.4*2.8),se.scale(2.8,2.8);const ge=se.createLinearGradient(0,0,0,23);ge.addColorStop(0,"#eee"),ge.addColorStop(1,"#aaa"),se.fillStyle=ge,se.fill(Ou)}),p.emissiveMap=b,E.textContent="Starting iPod",r(),_=window.setTimeout(x,1200))}const y=sv(r),w=xv(()=>m.requestPaint(),()=>J(),se=>{p.emissiveMap=se??m.texture,r()},()=>{ne().menu===w.slideshow&&(oe.pop(),J("back"))},se=>{const ge=we.find(Me=>Me.name===se);if(ge?.prepare?.(),ge?.songs?.length)return F.start(ge.songs,0,!1);F.active&&!F.paused&&F.toggle()});function R(se){w.start(se),oe.push({menu:w.slideshow,index:0,first:0}),pe(),J("forward")}let S=!1;const A=H_(Ae,()=>J()),T=Uv(()=>J()),I={name:"Music Quiz",children:[]},B={name:"Solitaire",children:[]},k={name:"Parachute",children:[]},U={name:"1A2B",children:[]},O={name:"Brick",children:[]},H=X_(document.querySelector("#music-spectrum"),s),G=Mv(()=>J(),H),q=G_(()=>J(),()=>{F.active&&!F.paused&&F.toggle()},(se,ge)=>{if(ne().menu!==se&&ne().menu!==ge)return;const Me=oe.findIndex(et=>et.menu===q.menu);Me>=0&&oe.splice(Me+1),J("back")});let N=!1;const{search:P,settings:z,contacts:W,applyMenuSettings:ce,rootMenu:Se,nowPlaying:K,about:ie,clock:be,checkAlarms:Ne,playlists:we,calendar:Be,stopwatch:He,shuffleSongs:We,songMenu:re,setLibrary:ue,updateTopRated:Z,onTheGo:he,topRated:D}=Wv(T.menu,[O,I,k,B,U],w.menu,y.menu,q.menu,A.menu,()=>zt(!0));w.setMusicChoices(we.map(se=>se.name));const oe=[{menu:Se,index:0,first:0}],ne=()=>oe[oe.length-1],Oe=new WeakMap;function ve(se){if(!se.initialIndex&&(se.children||se.songs)){const Me=Oe.get(se);if(Me){oe.push(Me);return}}const ge={menu:se,index:se.initialIndex?.()??0,first:0};!se.initialIndex&&(se.children||se.songs)&&Oe.set(se,ge),oe.push(ge)}let L;const E=document.createElement("span");E.className="lcd-announcement",E.setAttribute("role","status"),document.body.append(E);const F=tv(()=>J(),H,z,Z),Q=wv(r,()=>F.active&&!F.paused),le=Ev(r,()=>F.active&&!F.paused),te=k_(r),Ie=new Map([[U,te],[B,bv(r)],[O,{...Q,move:se=>Q.move(se*74),pause:Q.press,hint:"Turn the wheel to move the paddle."}],[k,{...le,hint:"Turn the wheel to aim. Press Center to start or fire."}]]),_e=()=>T.active?void 0:Ie.get(ne().menu),pe=()=>{z.clicker&&K_()};let ze;const de=V_(i,e,t,r);function Ae(){S||(x(),S=!0,A.cancel(),clearTimeout(ze),clearTimeout(fe),clearTimeout(Pe),clearInterval(Ee),Ee=void 0,F.active&&!F.paused&&F.toggle(),ne().menu.video&&y.close(),_e()?.close(),ne().menu===I&&G.close(),N=!1,oe.some(se=>se.menu===q.menu)&&q.close(),w.stop(),de.hide(),T.back(),oe.splice(1),ne().index=ne().first=0,p.emissiveMap=m.texture,p.emissiveIntensity=0,E.textContent="iPod asleep",r())}function De(){return S?(S=!1,me(),J(),!0):!1}function Fe(se){p.emissiveIntensity=(.25+z.brightness)*(se?1:.35),ye&&r()}function me(){x(),clearTimeout(ze),Fe(z.light!=="Off");const se=parseInt(z.light);Number.isFinite(se)&&(ze=window.setTimeout(()=>Fe(!1),se*1e3))}const qe=document.createElement("section");qe.className="lcd-about",qe.innerHTML=`
    <div class="lcd-about-author">
      <img alt="jeantimex’s GitHub avatar" width="104" height="104">
      <div><h2>iPod 3D</h2><p>By jeantimex</p></div>
    </div>
    <p>A tribute to the 2005 iPod, modeled in code with Three.js. Spin the click wheel to browse your music and play a song.</p>
    <p class="lcd-about-release">Released <time datetime="2026-12-06">December 6, 2026</time></p>
  `;const X=qe.querySelector("img");X.onload=()=>{ne().menu===ie&&m.requestPaint()},X.src=Gv,a.append(F.panel,w.panel,qe,Be.panel,He.panel,T.panel,P.panel,G.panel);let Ee;function xe(){document.hidden||m.paintingSnapshot||(He.render(),m.requestPaint())}let Pe,fe;function J(se){if(S||b)return;const ge=ne();ge.menu===D&&(se==="back"&&D.prepare(),ge.index=Math.min(ge.index,Math.max(0,D.songs.length-1))),ge.menu.children?.length&&(ge.index=Math.min(ge.index,ge.menu.children.length-1));const{menu:Me,index:et}=ge,{name:ct}=Me,Mt=A.remaining();if(u.hidden=T.active||!Mt||Me!==be&&Me!==K,u.hidden||(u.textContent=String(Mt),u.setAttribute("aria-label","Sleep timer: "+Mt+" minutes remaining")),clearTimeout(fe),Me.video&&!T.active){E.textContent=Me.name;return}const bt=_e();if(bt){E.textContent=Me.name+". "+bt.hint;return}const gt=T.active?"":w.render(Me,et);if(T.active&&(w.panel.hidden=!0),T.panel.hidden=!T.active,G.panel.hidden=T.active||Me!==I,P.panel.hidden=T.active||Me!==P.menu,a.classList.toggle("lock-open",T.active),T.active){f.hidden=F.panel.hidden=qe.hidden=Be.panel.hidden=He.panel.hidden=!0,l.textContent=T.render(),E.textContent=T.announcement,m.requestPaint(se);return}if(l.textContent=z.label(Me.heading??ct),z.titleClock&&Me.children?.length){let Ye=function(){l.textContent=z.now().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!z.hour24,timeZone:z.zone}),m.requestPaint(),fe=window.setTimeout(Ye,6e4-z.now().getTime()%6e4)};fe=window.setTimeout(Ye,1800)}const an=Me===be;h.classList.toggle("lcd-clocks",an);const On=an?4:9;window.clearTimeout(Pe);const li=z.now();if(an&&(Pe=window.setTimeout(J,6e4-li.getTime()%6e4)),d.dataset.state=F.active?F.paused?"paused":"playing":"idle",F.panel.hidden=!(Me===K&&F.active),qe.hidden=Me!==ie,Be.panel.hidden=Me!==Be.month,He.panel.hidden=Me!==He.timer,f.hidden=!w.panel.hidden||!qe.hidden||!F.panel.hidden||!Be.panel.hidden||!He.panel.hidden||!P.panel.hidden||!G.panel.hidden,(He.panel.hidden||!He.running)&&(window.clearInterval(Ee),Ee=void 0),!He.panel.hidden){E.textContent=He.render(),He.running&&Ee===void 0&&(Ee=window.setInterval(xe,66)),m.requestPaint(se);return}if(gt){E.textContent=gt,m.requestPaint(se);return}if(!G.panel.hidden){E.textContent=G.render(),m.requestPaint(se);return}if(!P.panel.hidden){E.textContent=P.render(),m.requestPaint(se);return}if(!Be.panel.hidden){l.textContent=Be.render(),E.textContent=Be.dateLabel,m.requestPaint(se);return}if(f.hidden){F.panel.hidden||F.render(),E.textContent=(qe.hidden?F.panel:qe).textContent,m.requestPaint(se);return}if(h.replaceChildren(),Me.contact){const Ye=Me.contact.fields;g.hidden=Ye.length<=Rr,g.hidden||(v.style.height=100*Rr/Ye.length+"%",v.style.top=100*et/Ye.length+"%"),rv(h,Me.contact,et),E.textContent=[Me.name,...Ye.slice(et,et+Rr).map(on=>on.label+" "+on.value)].join(", "),m.requestPaint(se);return}if(Me.pages){g.hidden=!0;const Ye=document.createElement("li");Ye.className="lcd-letter",Ye.textContent=Me.pages[et];const on=document.createElement("li");on.className="lcd-letter-page",on.textContent=et+1+" / "+Me.pages.length,h.append(Ye,on),E.textContent=Ye.textContent+" "+on.textContent,m.requestPaint(se);return}if(Me.notice){g.hidden=!0;const Ye=document.createElement("li");Ye.className="lcd-legal",Ye.textContent=Me.notice,h.append(Ye),E.textContent=Me.notice,m.requestPaint(se);return}if(Me.level){g.hidden=!0;const Ye=document.createElement("li");Ye.className="lcd-setting-meter",Ye.innerHTML='<div class="lcd-level"><div></div></div>',Ye.querySelector(".lcd-level > div").style.width=Me.level()+"%",h.append(Ye),E.textContent=Me.name+" "+Me.level()+"%",m.requestPaint(se);return}const pn=Me.songs?.map(Ye=>Ye.title)??Me.children?.map(Ye=>Ye.name)??[];ge.first=mt.clamp(ge.first,Math.max(0,et-On+1),et),g.hidden=pn.length<=On,g.hidden||(v.style.height=`${On/pn.length*100}%`,v.style.top=`${ge.first/pn.length*100}%`);for(let Ye=ge.first;Ye<Math.min(pn.length,ge.first+On);Ye++){const on=Me.songs?pn[Ye]:z.label(pn[Ye]),En=document.createElement("li");En.textContent=on;const or=Me.children?.[Ye]?.value?.();if(or){const Bn=document.createElement("span");Bn.className="lcd-setting-value",Bn.textContent=z.label(or),En.append(Bn)}if(an&&Rv(En,Me.children[Ye],li,z.hour24),En.classList.toggle("selected",Ye===et&&!(L?.menu===Me&&L.index===Ye)),Me.children?.[Ye]===ie||Me.children?.[Ye].notice||Me.children?.[Ye].pages||Me.children?.[Ye].contact||Me.children?.[Ye].children||Me.children?.[Ye].songs){const Bn=document.createElement("span");Bn.className="lcd-menu-arrow",Bn.setAttribute("aria-hidden","true"),En.append(Bn),or&&En.classList.add("lcd-value-with-arrow")}h.append(En)}if(!pn.length){const Ye=document.createElement("li");Ye.textContent=Me===D?"Rate songs 4 or 5 stars to add them.":ct==="Now Playing"||ct==="Shuffle Songs"?"No song selected":"No items",h.append(Ye)}E.textContent=[ct,pn[et]].filter(Boolean).join(", "),m.requestPaint(se)}let ye=!1;me(),ye=!0,A.update(),J(),W.load().then(()=>{W.update(z.contactsSortLastFirst,z.contactsDisplayLastFirst),J()}).catch(se=>console.warn("Unable to load contacts",se)),y.loadLibrary().then(()=>J()).catch(se=>console.warn("Unable to load video library",se)),Vv().then(se=>{ue(se),F.restore(se),G.updateLibrary(se,F.volume),J()}),window.addEventListener("pointerup",Ac,{once:!0}),window.addEventListener("keydown",Ac,{once:!0});let je,ut=z.now().getTime();function lt(se,ge){De()||me();const Me=se+" · Alarm";de.show(Me),E.textContent=Me;const et=we.find(ct=>ct.name===ge);et?.prepare?.(),et?.songs?.length?F.start(et.songs,0,!1):$_()}function zt(se=!1){clearTimeout(je);const ge=z.now(),Me=Math.floor(ge.getTime()/6e4),et=Math.floor(ut/6e4),ct=!se&&Me>=et&&Me-et<=5?Math.min(et+1,Me):Me;ut=ge.getTime();for(let Mt=ct;Mt<=Me;Mt++)Ne(new Date(Mt*6e4),lt);je=window.setTimeout(zt,6e4-ge.getTime()%6e4)}zt(),document.addEventListener("visibilitychange",()=>zt()),document.fonts.load('600 34px "Source Sans 3"').then(()=>m.requestPaint(),()=>{});function Yt(se){me();const ge=ne().menu;if(ge.contact&&!T.active){const gt=ne(),an=mt.clamp(gt.index+se,0,Math.max(0,ge.contact.fields.length-Rr));an!==gt.index&&(gt.index=an,pe(),J());return}if(ge.video&&!T.active){y.setVolume(z.adjustPlaybackVolume(se)),F.applySettings();return}const Me=_e();if(Me){Me.move(se*16/74),pe();return}if(ge===w.slideshow&&!T.active)return w.move(se);const et=w.entries.indexOf(ge);if(et>=0&&!T.active){const gt=mt.clamp(et+se,0,w.entries.length-1);gt!==et&&(ne().menu=w.entries[gt],oe[oe.length-2].index=gt,pe(),J());return}if(ge===I&&!T.active){G.turn(se),pe();return}if(ge===P.menu&&!T.active){P.turn(se),pe(),J();return}if(ge.adjust){ge.adjust(se),F.applySettings(),me(),pe(),J();return}if(T.active){T.turn(se),pe(),J();return}if(ne().menu===He.timer){He.step(se)&&(pe(),J());return}if(ne().menu===Be.month){Be.step(se),pe(),J();return}if(ne().menu===K&&F.active){F.turn(se);return}const ct=ne(),Mt=ct.menu.pages?.length??ct.menu.songs?.length??ct.menu.children?.length;if(!Mt)return;const bt=mt.clamp(ct.index+se,0,Mt-1);bt!==ct.index&&(ct.index=bt,pe(),J())}return{sleep:Ae,wakeFromSleep:De,showBootScreen:M,get asleep(){return S},step:Yt,centerHoldAction(){const se=ne(),{menu:ge,index:Me}=se,et=ge.songs?.[Me]??P.song(ge.children?.[Me]);if(!(T.active||!et))return()=>{if(T.active||ne()!==se||se.index!==Me)return;const ct=he.songs;if(ge===he)ct.splice(Me,1),se.index=Math.max(0,Math.min(Me,ct.length-1));else{ct.push(et);const Mt=L={menu:ge,index:Me};window.setTimeout(()=>{L===Mt&&(L=void 0,J())},240)}rn("onTheGo",JSON.stringify(ct.map(Mt=>Mt.file))),me(),pe(),J(),E.textContent=et.title+(ge===he?" removed from":" added to")+" On-The-Go"}},turnGameWheel(se,ge){const Me=_e();return Me?(me(),Me.move(se),ge&&pe(),!0):!1},get canScan(){return!T.active&&ne().menu===K&&F.active},startScan(se){if(this.canScan)return me(),F.startScan(se)},togglePlayback(){if(me(),oe.some(bt=>bt.menu===q.menu)&&!T.active)return q.toggle(ne().menu);if(ne().menu.video&&!T.active)return y.toggle();const se=_e();if(se){se.pause();return}if(ne().menu===I&&!T.active){G.toggle();return}if(T.active)return;const{menu:ge,index:Me}=ne(),et=ge.children?.[Me];if(ge===w.slideshow)return w.toggle();if(et===w.library)return R(0);if(ge===w.library)return R(Me);const ct=w.entries.indexOf(ge);if(ct>=0)return R(ct);et?.songs&&et.prepare?.();const Mt=et?.songs??ge.songs;if(Mt){Mt.length&&(pe(),F.start(Mt,et?.songs?0:Me,!1),oe.push({menu:K,index:0,first:0}),J("forward"));return}F.toggle()},skip(se){if(!T.active&&ne().menu===w.slideshow)return w.move(se);if(ne().menu.video&&!T.active)return me(),y.seek(se*10);if(!T.active&&(ne().menu===w.library||w.entries.includes(ne().menu))){Yt(se);return}me();const ge=_e();if(ge){ge.move(se*16/74);return}if(ne().menu===I&&!T.active){G.turn(se);return}if(ne().menu===P.menu&&!T.active){P.edit(se>0),pe(),J();return}if(T.active){T.move(se),J();return}if(oe.some(Me=>Me.menu===q.menu))return Yt(se);F.active?F.skip(se):Yt(se)},select(){if(me(),T.active){pe(),T.select(),J(T.active?void 0:"back");return}if(ne().menu===He.timer){pe(),He.press()?(oe.pop(),J("back")):J();return}if(ne().menu===K&&F.active){F.nextDisplayMode();return}const se=ne(),ge=se.menu.children?.[se.index];if(se.menu===Be.month){oe.push({menu:Be.prepareAgenda(),index:0,first:0}),pe(),J("forward");return}if(se.menu===w.slideshow)return w.toggle();const Me=w.entries.indexOf(se.menu);if(Me>=0)return R(Me);if(se.menu.video)return y.toggle();if(ge?.video){pe(),F.active&&!F.paused&&F.toggle(),oe.push({menu:ge,index:0,first:0}),p.emissiveMap=y.texture,y.open(ge.video,F.volume),J();return}const et=_e();if(et){et.press();return}const ct=ge&&Ie.get(ge);if(ge&&ct){pe(),oe.push({menu:ge,index:0,first:0}),p.emissiveMap=ct.texture,ct.open(),J();return}if(se.menu===I){G.select();return}if(ge===I){N=F.active&&!F.paused,N&&F.toggle(),oe.push({menu:I,index:0,first:0}),G.open(re.songs??[],F.volume),pe(),J("forward");return}if(se.menu===P.menu){pe();const gt=P.press();gt&&oe.push({menu:P.results,index:0,first:0}),J(gt?"forward":void 0);return}const Mt=P.song(ge);if(Mt){const gt=P.matchedSongs();pe(),F.start(gt,gt.indexOf(Mt),!1),oe.push({menu:K,index:0,first:0}),J("forward");return}if(ge?.prepare?.(),ge===z.volume&&z.volumeCode){T.requestCode(z.volumeCode,()=>{oe.push({menu:z.volume,index:0,first:0})}),J("forward");return}if(se.menu===z.volume){z.volumeOptions.prepare?.(),se.menu=z.volumeOptions,se.index=se.first=0,pe(),J("forward");return}if(ge===z.setVolumeCode){T.requestCode("",gt=>{z.saveVolumeCode(gt),oe.pop()}),J("forward");return}if(se.menu.level||ge?.action){const gt=se.menu.level||ge?.action?.()==="back";gt&&oe.pop(),F.applySettings(),ce(),me(),pe(),J(gt?"back":void 0);return}if(T.open(ge)){pe(),J("forward");return}if(ge&&He.remove(ge)){oe.pop(),ne().index=ne().first=0,pe(),J("back");return}if(oe.at(-2)?.menu===He.menu&&se.menu!==He.timer)return;const bt=ge===We?re.songs:se.menu.songs;if(!(!bt?.length&&!ge)){if(pe(),ge===Be.month&&Be.open(z.now(),z.zone),(ge===Be.month||ge===Be.todo)&&Be.load(z.zone,z.hour24,J),ge?.clockAction){const gt=ge.clockAction(),an=oe.findIndex(On=>On.menu===be);oe.splice(an+1),ne().index=gt,J("back");return}bt?.length&&F.start(bt,ge===We?0:se.index,ge===We),ve(bt?.length?K:ge),J("forward")}},back(){if(me(),T.active){T.back(),J(T.active?void 0:"back");return}if(ne().menu===U&&te.back()){pe();return}if(oe.length>1){ne().menu===w.slideshow&&w.stop(),ne().menu===q.menu&&q.close(),ne().menu.video&&(y.close(),p.emissiveMap=m.texture);const se=_e();se&&(se.close(),p.emissiveMap=m.texture),ne().menu===I&&(G.close(),N&&F.toggle(),N=!1),ne().menu===K&&F.resetBar(),pe(),oe.pop(),J("back")}}}}function qv(i){const e=[[Fs,-.012],[Fs,-.003],[.235,.001],[.227,.003],[.195,.003],[.185,.001],[.178,-.007],[.175,-.019],[.175,-.061]],t=new Is(e.map(([y,w])=>new ae(y,w)),128);i(new Ke(t,xn(14014426,1,.15)),Cs,5.2,vi);const n=[[.175,-.061,9669502],[.175,-.115,6445906],[.176,-.24,3814704],[.176,-.48,2104860],[.176,-1.16,1184273],[.001,-1.17,789515]],r=new Is(n.map(([y,w])=>new ae(y,w)),128),s=[];for(let y=0;y<r.getAttribute("position").count;y++){const w=new Xe(n[y%n.length][2]);s.push(w.r,w.g,w.b)}r.setAttribute("color",new rt(s,3)),i(new Ke(r,new hn({vertexColors:!0,metalness:.12,roughness:.64})),Cs,5.2,vi);const a=new gu([new V(.181,-.57,0),new V(.174,-.49,0),new V(.154,-.4,0),new V(.161,-.36,0),new V(.178,-.34,0)]),o=[],l=[];a.getPoints(20).forEach((y,w)=>{if(o.push(y.x,y.y,-.017,y.x,y.y,.017),w>0){const R=2*w;l.push(R-2,R-1,R,R,R-1,R+1)}});const c=new wt;c.setAttribute("position",new rt(o,3)),c.setIndex(l),c.computeVertexNormals();const d=xn(7955270,.62,.38);d.side=Mn,i(new Ke(c,d),Cs,5.2,vi);function u(y,w,R,S){const A=Vs(512,256,S),T=new hn({map:A,transparent:!0,depthWrite:!1,roughness:.63,metalness:.18}),I=new Ke(new qt(w,R),T);I.rotation.x=-Math.PI/2,i(I,y,5.201,vi)}u(-.75,.49,.245,y=>{y.fillStyle="#8a8984",y.textAlign="center",y.font="500 163px Arial";const w=y.measureText("HOLD");y.fillText("HOLD",256,128+(w.actualBoundingBoxAscent-w.actualBoundingBoxDescent)/2)}),u(1.81,.25,.25,y=>{y.scale(2,1),y.strokeStyle=y.fillStyle="#81817c",y.lineWidth=13,y.lineCap="round",y.beginPath(),y.moveTo(37,154),y.lineTo(37,140),y.bezierCurveTo(37,86,77,47,128,47),y.bezierCurveTo(179,47,219,86,219,140),y.lineTo(219,154),y.stroke();for(const w of[56,176])y.beginPath(),y.roundRect(w,132,24,83,6),y.fill()});function h(y,w,R,S,A,T,I){const B=Rs(y/10,w/10,w/20-S-1e-4,R/10,S,A);return B.rotation.x=-Math.PI/2,i(B,T,I-R/10-S,vi)}const f=h(12.75,3.25,.2,.004,xn(4604992,0,.54),Cr,5.149),g=xn(12566979,1,.48),v=yi.travel/10,m=h(yi.capLength,yi.capWidth,.33,.022,g,Cr-v/2,5.225),p=h(4.4,3.15,.15,.006,xn(13582616,0,.4),Cr-.417,5.164);p.visible=!1;let b=!1,_=0;function x(){b=!b}function M(y,w){const R=b?1:0;if(_===R)return!1;const S=w?1:y/.16;return _+=mt.clamp(R-_,-S,S),m.position.x=Cr+(mt.smoothstep(_,0,1)-.5)*v,p.visible=_>0,!0}return{holdParts:[m,f,p],toggleHold:x,updateHold:M,isLocked:()=>b}}const Da={white:{face:16053231,wheel:12566973,center:16250609,wheelEdge:11054251,centerEdge:12172215},black:{face:592137,wheel:2368547,center:1250067,wheelEdge:1513239,centerEdge:2236961}};function Yv(i,e){const t=Da.white,n=new ni;function r(Z,he,D,oe){return Z.position.set(he,D,oe),n.add(Z),Z}const s=xn(13752284,1,.115),a=Rs(6.1,10.4,.32,.695,.225,s,!0,.275,.009);B_(a,s),r(a,0,0,-.32),r(Rs(6.09,10.39,.531,.008,.009,xn(7896189,.7,.28)),0,0,.39);const o=new Po({color:t.center,roughness:.24,clearcoat:1,clearcoatRoughness:.17}),l=new Po({color:t.face,metalness:0,ior:1.585,roughness:.085}),c=2.56,d=.404+.12+.074,u=new Hr,h=2.62,f=2.01,g=.09;u.moveTo(-h+g,-f),u.lineTo(h-g,-f),u.quadraticCurveTo(h,-f,h,-f+g),u.lineTo(h,f-g),u.quadraticCurveTo(h,f,h-g,f),u.lineTo(-h+g,f),u.quadraticCurveTo(-h,f,-h,f-g),u.lineTo(-h,-f+g),u.quadraticCurveTo(-h,-f,-h+g,-f);const v=u.getPoints(16).slice(0,-1).map(Z=>new ae(Z.x,Z.y+c));r(Rs(6.09,10.39,.466,.12,.074,l,!1,.009,.074,v),0,0,.404);const m=new To;m.moveTo(-2.52,-1.89),m.lineTo(-2.52,1.89),m.lineTo(2.52,1.89),m.lineTo(2.52,-1.89),m.closePath(),u.holes.push(m),r(new Ke(new il(u,16),xn(3159352,.14,.26)),0,c,d);const p=Xv(r,c,d,l,i,e);function b(Z,he,D,oe){const ne=new Ke(new Qo(Z,Z,.014,128),oe);return ne.rotation.x=Math.PI/2,r(ne,0,he,D)}function _(Z,he,D,oe){const ne=new nl(Z,Z+he,192,4),Oe=ne.getAttribute("position"),ve=[];for(let E=0;E<Oe.count;E++){const F=Math.hypot(Oe.getX(E),Oe.getY(E))-Z,Q=1-mt.clamp(F/he,0,1);ve.push(.028,.032,.036,.12*Q*Q)}ne.setAttribute("color",new rt(ve,4));const L=new si({vertexColors:!0,transparent:!0,depthWrite:!1});return r(new Ke(ne,L),0,D,oe)}const x=-2.12,M=_(2.09,.045,x,.599),y=xn(t.wheelEdge,.14),w=xn(t.wheel,0,.56);b(2.1,x,.596,y);const R=b(2.074,x,.607,w),S=Vs(768,768,Z=>{Z.fillStyle="#000",Z.fillRect(0,0,768,768),Z.fillStyle="#fff",Z.textAlign="center",Z.font="bold 46px Arial",Z.fillText("MENU",384,97);function he(oe,ne,Oe){Z.beginPath(),Z.moveTo(oe,ne-14),Z.lineTo(oe+Oe*20,ne),Z.lineTo(oe,ne+14),Z.fill()}const D=1.12;for(const oe of[-1,1])Z.save(),Z.translate(384+306*oe,384),Z.scale(oe*D,D),he(-18,0,1),he(2,0,1),Z.fillRect(21,-14,5,28),Z.restore();Z.translate(384,694),Z.scale(D,D),he(-28,0,1),Z.fillRect(1,-14,7,28),Z.fillRect(14,-14,7,28)});S.colorSpace=Pn;const A=new si({color:16777215,alphaMap:S,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),T=r(new Ke(new qt(4.12,4.12),A),0,x,.618),I=new ni;I.position.set(0,x,.607),n.add(I),I.attach(R),I.attach(T);const B=new ae,k=new ae,U=M.geometry.getAttribute("color"),O=M.geometry.getAttribute("position"),H=new Float32Array(U.array);let G=!1,q=0;function N(Z,he){if(!G&&performance.now()>=q&&k.set(0,0),B.equals(k))return!1;const D=he?1:Math.min(1,Z/(G?.04:.075));B.x+=mt.clamp(k.x-B.x,-D,D),B.y+=mt.clamp(k.y-B.y,-D,D),I.rotation.set(-B.y*.004,B.x*.004,0);for(let oe=0;oe<U.count;oe++){const ne=(B.x*O.getX(oe)+B.y*O.getY(oe))/2.1;U.setW(oe,H[4*oe+3]*(1+2*Math.max(0,ne)))}return U.needsUpdate=!0,!0}_(.757,.038,x,.615);const P=xn(t.centerEdge),z=b(.763,x,.623,P),W=b(.737,x,.635,o);let ce=!1,Se=0,K=0;function ie(Z,he){const D=ce||performance.now()<K?1:0;if(D===Se)return!1;const oe=he?1:Z/(D?.045:.085);return Se+=mt.clamp(D-Se,-oe,oe),W.position.z=.635-.019*Se,z.position.z=.623-.009*Se,!0}const be={face:l,wheel:w,wheelEdge:y,center:o,centerEdge:P},Ne=Object.keys(be).map(Z=>({color:be[Z].color,white:new Xe(Da.white[Z]),black:new Xe(Da.black[Z])}));function we(Z){const he=mt.smootherstep(Z,0,1);for(const{color:D,white:oe,black:ne}of Ne)D.lerpColors(oe,ne,he)}const{holdParts:Be,toggleHold:He,updateHold:We,isLocked:re}=qv(r),ue=U_();return ue.position.set(0,-5.2,vi),n.add(ue),{model:n,setFinishBlend:we,showBootScreen:p.showBootScreen,holdParts:Be,toggleHold:He,updateHold:We,updateCenterPress:ie,updateWheelPress:N,pressWheel(Z,he){k.set(Z,he).normalize(),G=!0,q=performance.now()+65},releaseWheel(Z=!1){G=!1,Z&&(q=0)},setCenterPressed(Z){ce=Z,Z&&(K=performance.now()+65)},wheel:{y:x,z:.614,radius:2.1,centerRadius:.763},get asleep(){return p.asleep},sleep(){re()||p.sleep()},centerHoldAction(){const Z=!re()&&!p.asleep&&p.centerHoldAction();if(Z)return()=>{!re()&&!p.asleep&&Z()}},select(){!re()&&!p.wakeFromSleep()&&p.select()},togglePlayback(){!re()&&!p.wakeFromSleep()&&p.togglePlayback()},get canScan(){return!re()&&!p.asleep&&p.canScan},startScan(Z){if(!re()&&!p.asleep)return p.startScan(Z)},skip(Z){!re()&&!p.wakeFromSleep()&&p.skip(Z)},back(){!re()&&!p.wakeFromSleep()&&p.back()},step(Z){!re()&&!p.asleep&&p.step(Z)},turnGameWheel(Z,he){return!re()&&!p.asleep&&p.turnGameWheel(Z,he)}}}class Zv extends fu{constructor(){super(),this.name="RoomEnvironment";const e=new oi;e.deleteAttribute("uv");const t=new hn({side:Wt}),n=new hn,r=new ff(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Ke(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new pu(e,n,6),o=new Rt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new Ke(e,Yi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Ke(e,Yi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new Ke(e,Yi(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new Ke(e,Yi(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const h=new Ke(e,Yi(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const f=new Ke(e,Yi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Yi(i){return new rf({color:0,emissive:16777215,emissiveIntensity:i})}function jv(i,e){const t=new Do(i),n=new Zv,r=new Ke(new qt(9,13),new si({color:2237993}));r.position.set(.8,-.9,-7),r.rotation.z=-.17,n.add(r);const s=new Ke(new qt(.8,13),new si({color:new Xe(3.4,3.4,3.4)}));s.position.set(-4.15,0,-6.7),s.rotation.z=-.17,n.add(s);const a=new Ke(new qt(3.5,16),s.material);a.position.set(5.8,1,-2.4),a.lookAt(0,0,0),n.add(a),e.environment=t.fromScene(n,.01).texture,n.dispose(),t.dispose(),e.environmentIntensity=.84,e.add(new hf(16777215,11714767,1.25));const o=new mf(16776438,2.1);o.position.set(-7,12,8),e.add(o),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-6,right:6,top:6.5,bottom:-6.5,near:7,far:24}),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-45e-6,o.shadow.normalBias=.001,o.shadow.intensity=.48}function Jv(i,e,t){const n=new Ke(new qt(120,120),new Xt({transparent:!0,depthWrite:!1,uniforms:{theme:t},vertexShader:`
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
      }`}));n.rotation.x=-Math.PI/2,n.position.y=e,n.renderOrder=-1,i.add(n);const r=document.createElement("canvas");r.width=r.height=256;const s=r.getContext("2d"),a=s.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,"rgba(45,55,66,.51)"),a.addColorStop(.4,"rgba(57,68,77,.29)"),a.addColorStop(1,"rgba(65,75,88,0)"),s.fillStyle=a,s.fillRect(0,0,256,256);const o=new Ke(new qt(10,4.3),new si({map:new sr(r),transparent:!0,depthWrite:!1,toneMapped:!1}));return o.rotation.x=-Math.PI/2,o.position.set(.35,e+.01,0),i.add(o),o}function Kv(i,e,t,n){const r=!Ku(),s=new f_({canvas:e,alpha:!0,antialias:!0});s.setClearColor(0,0),s.shadowMap.enabled=!0,s.shadowMap.type=Pr,s.toneMapping=Oo,s.toneMappingExposure=1.05;const a=new fu,o=new Kt(32,1,.1,180);jv(s,a);let l=!1;J_().catch(W=>console.warn("Click-wheel audio unavailable during startup",W)).finally(()=>{l=!0,b=!0});let c=!1,d;const u=Yv(()=>{c=!0,d?.invalidate(),b=!0},W=>m.displayHue(W));a.add(u.model),u.model.traverse(W=>{W instanceof Ke&&W.material instanceof hn&&!W.material.transparent&&(W.castShadow=!0,W.receiveShadow=!0)});const h=-5.58;d=p_(u.model),d.mirror.position.y=h,a.add(d.mirror),a.traverse(W=>{W instanceof Bs&&W.layers.enable(1)});let f=!1,g=!1,v=!1;const m=m_(()=>{g=!0,S()});a.add(m.group);const p=Jv(a,h,m.theme);o.position.set(0,0,24);let b=!0;const _=matchMedia("(prefers-reduced-motion: reduce)"),x=D_(e,o,u.model,p,m.rotation.value,_,()=>{s.shadowMap.needsUpdate=!0,d.invalidate(),b=!0});e.addEventListener("pointerdown",()=>{e.dataset.pointerFocus=""},!0);const M=()=>{delete e.dataset.pointerFocus};e.addEventListener("blur",M),e.addEventListener("keydown",M),g_(e,o,u,x.stop);const y=new wu,w=new ae;let R=!1;e.addEventListener("pointerdown",W=>{R=W.isPrimary&&W.button===0,w.set(W.clientX,W.clientY)}),e.addEventListener("pointermove",W=>{W.buttons&&w.distanceToSquared({x:W.clientX,y:W.clientY})>36&&(R=!1)}),e.addEventListener("pointercancel",()=>{R=!1}),e.addEventListener("click",W=>{if(!R||Math.hypot(W.clientX-w.x,W.clientY-w.y)>6)return;R=!1;const ce=e.getBoundingClientRect(),Se=new ae(2*(W.clientX-ce.left)/ce.width-1,1-2*(W.clientY-ce.top)/ce.height);y.setFromCamera(Se,o);const K=y.intersectObjects(u.model.children.filter(ie=>ie.visible),!1)[0];K||(m.ripple(Se.x,Se.y,_.matches),b=!0),K&&u.holdParts.some(ie=>ie===K.object)&&u.toggleHold()}),e.onkeydown=W=>{W.key==="ArrowDown"||W.key==="ArrowUp"?(W.preventDefault(),u.step(W.key==="ArrowDown"?1:-1)):W.key==="ArrowLeft"||W.key==="ArrowRight"?(W.preventDefault(),u.skip(W.key==="ArrowLeft"?-1:1)):(W.key==="Escape"||W.key==="Backspace")&&(W.preventDefault(),u.back())};function S(){document.hidden||(p.visible=o.position.y>h,s.render(a,o),v&&g&&c&&l&&!f&&(f=!0,r&&(u.showBootScreen(),rn("launched","1")),n()))}const A=Array.from(document.querySelectorAll(".swatch[data-finish]"));let T=In("finish")==="black"?1:0,I=T;u.setFinishBlend(T);for(const W of A)W.setAttribute("aria-pressed",String(W.dataset.finish===(T?"black":"white"))),W.onclick=()=>{I=W.dataset.finish==="black"?1:0,rn("finish",I?"black":"white");for(const ce of A)ce.setAttribute("aria-pressed",String(ce===W))};const B=o.position.z,k=new ai().setFromObject(u.model),U=k.getSize(new V);new ResizeObserver(()=>{const W=i.clientWidth,ce=i.clientHeight;if(!W||!ce)return;const Se=W/ce,K=mt.clamp(Math.min(W,ce)*.045,12,40),ie=i.getBoundingClientRect(),be=document.getElementById("reset-view").getBoundingClientRect().top,Ne=ce>=W,we=Ne?document.querySelector(".caption").getBoundingClientRect().bottom-ie.top:0,Be=Ne?ie.bottom-be:0,We=Math.min(Math.max(1,W-2*K)/U.x,Math.max(1,ce-we-Be-2*K)/U.y)*.855,re=B-k.max.z;m.viewportHeight.value=ce,m.aspect.value=Se,o.aspect=Se,o.fov=mt.radToDeg(2*Math.atan(ce/(2*We*re))),o.updateProjectionMatrix();const{gestureCamera:ue}=x;ue.aspect=Se,ue.fov=o.fov,ue.updateProjectionMatrix();const Z=Math.min(devicePixelRatio,2),he=Math.max(Z,Math.min(Z*1.25,Math.sqrt(3e6/(W*ce))));m.pixelRatio.value=he,s.setDrawingBufferSize(W,ce,he),v=!0,S()}).observe(i);const H=.35,G=1e3/30;let q=0,N=0;s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;function P(W){const ce=Math.min((W-N)/1e3,.05);N=W;const Se=u.updateCenterPress(ce,_.matches),K=u.updateWheelPress(ce,_.matches);if((u.updateHold(ce,_.matches)||Se||K)&&(d.invalidate(),s.shadowMap.needsUpdate=!0,b=!0),T!==I){const He=_.matches?1:ce/.55;T+=mt.clamp(I-T,-He,He),u.setFinishBlend(T),d.invalidate(),b=!0}x.update(W,ce);const ie=t()?1:0,be=m.theme.value!==ie,Ne=b||be||s.shadowMap.needsUpdate,we=!_.matches&&W+.1>=q;_.matches||(m.time.value+=ce*H,m.advance(ce));const Be=_.matches?1:ce/.8;m.theme.value+=mt.clamp(ie-m.theme.value,-Be,Be),(Ne||we)&&S(),we&&(q+=G,q<=W&&(q=W+G)),b=!1}function z(){N=performance.now(),q=N,b=!0,s.setAnimationLoop(document.hidden?null:P)}document.addEventListener("visibilitychange",z),z()}const Vc=document.getElementById("stage"),$v=document.getElementById("scene"),br=document.getElementById("startup");function Gc(){br.classList.contains("ready")||(document.querySelector("main").inert=!1,br.classList.add("ready"),br.addEventListener("animationend",i=>{i.target===br&&br.remove()}))}const Xu=document.getElementById("theme-switch");let Si=In("theme")==="dark";function qu(){document.documentElement.dataset.theme=Si?"dark":"light",Xu.setAttribute("aria-checked",String(Si)),document.querySelector('meta[name="theme-color"]')?.setAttribute("content",Si?"#172744":"#e3e9ef")}qu();Xu.onclick=()=>{Si=!Si,qu(),rn("theme",Si?"dark":"light")};requestAnimationFrame(()=>requestAnimationFrame(()=>{try{Kv(Vc,$v,()=>Si,Gc)}catch(i){Vc.textContent="3D display unavailable · WebGL 2 required",Gc(),console.error(i)}}));
