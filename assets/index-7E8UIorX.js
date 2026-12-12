(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function ch(){try{for(let i=0;i<localStorage.length;i++)if(localStorage.key(i)?.startsWith("ipod."))return!0}catch{}return!1}function Kt(i){try{return localStorage.getItem("ipod."+i)}catch{return null}}function Vt(i,e){try{localStorage.setItem("ipod."+i,e)}catch{}}const Wa="182",Ji={ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lh=0,_c=1,uh=2,Ds=1,hh=2,Es=3,ii=0,Xt=1,un=2,Hn=0,$i=1,xc=2,Sc=3,yc=4,dh=5,gi=100,fh=101,ph=102,mh=103,gh=104,vh=200,_h=201,xh=202,Sh=203,Wo=204,Xo=205,yh=206,Mh=207,Ah=208,bh=209,wh=210,Th=211,Eh=212,Ch=213,Rh=214,qo=0,Yo=1,Zo=2,es=3,jo=4,Ko=5,Jo=6,$o=7,su=0,Ph=1,Lh=2,Pn=0,ru=1,ou=2,au=3,cu=4,lu=5,uu=6,Xa=7,hu=300,Mi=301,ts=302,Qo=303,ea=304,qr=306,kr=1e3,zn=1001,ta=1002,Ft=1003,Dh=1004,Qs=1005,Rt=1006,Qr=1007,Vn=1008,sn=1009,du=1010,fu=1011,Os=1012,qa=1013,Ln=1014,xn=1015,Dn=1016,Ya=1017,Za=1018,ks=1020,pu=35902,mu=35899,gu=1021,vu=1022,Sn=1023,Xn=1026,xi=1027,ja=1028,Ka=1029,ns=1030,Ja=1031,$a=1033,Pr=33776,Lr=33777,Dr=33778,Ir=33779,na=35840,ia=35841,sa=35842,ra=35843,oa=36196,aa=37492,ca=37496,la=37488,ua=37489,ha=37490,da=37491,fa=37808,pa=37809,ma=37810,ga=37811,va=37812,_a=37813,xa=37814,Sa=37815,ya=37816,Ma=37817,Aa=37818,ba=37819,wa=37820,Ta=37821,Ea=36492,Ca=36494,Ra=36495,Pa=36283,La=36284,Da=36285,Ia=36286,Ih=3200,_u=0,Nh=1,hn="",Ut="srgb",Ai="srgb-linear",Br="linear",pt="srgb",Di=7680,Mc=519,Uh=512,Fh=513,Oh=514,Qa=515,kh=516,Bh=517,ec=518,zh=519,Ac=35044,bc="300 es",En=2e3,zr=2001;function xu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){const i=Bs("canvas");return i.style.display="block",i}const wc={};function Tc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ke(...i){const e="THREE."+i.shift();console.warn(e,...i)}function ot(...i){const e="THREE."+i.shift();console.error(e,...i)}function zs(...i){const e=i.join(" ");e in wc||(wc[e]=!0,Ke(...i))}function Hh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const Is=Math.PI/180,Vs=180/Math.PI;function Ti(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function tc(i,e){return(i%e+e)%e}function Gh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wh(i,e,t){return i!==e?(t-i)/(e-i):0}function Ns(i,e,t){return(1-t)*i+t*e}function Xh(i,e,t,n){return Ns(i,e,1-Math.exp(-t*n))}function qh(i,e=1){return e-Math.abs(tc(i,e*2)-e)}function Yh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kh(i,e){return i+Math.random()*(e-i)}function Jh(i){return i*(.5-Math.random())}function $h(i){i!==void 0&&(Ec=i);let e=Ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qh(i){return i*Is}function ed(i){return i*Vs}function td(i){return(i&i-1)===0&&i!==0}function nd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const lt={DEG2RAD:Is,RAD2DEG:Vs,generateUUID:Ti,clamp:$e,euclideanModulo:tc,mapLinear:Gh,inverseLerp:Wh,lerp:Ns,damp:Xh,pingpong:qh,smoothstep:Yh,smootherstep:Zh,randInt:jh,randFloat:Kh,randFloatSpread:Jh,seededRandom:$h,degToRad:Qh,radToDeg:ed,isPowerOfTwo:td,ceilPowerOfTwo:nd,floorPowerOfTwo:id,setQuaternionFromProperEuler:sd,normalize:Gt,denormalize:ji};class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=c*f+l*d+u*g+h*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){const M=Math.acos(m),x=Math.sin(M);p=Math.sin(p*M)/x,a=Math.sin(a*M)/x,c=c*p+f*a,l=l*p+d*a,u=u*p+g*a,h=h*p+v*a}else{c=c*p+f*a,l=l*p+d*a,u=u*p+g*a,h=h*p+v*a;const M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,n=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new G,Cc=new qn;class Qe{constructor(e,t,n,s,r,o,a,c,l){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],x=s[4],_=s[7],y=s[2],A=s[5],T=s[8];return r[0]=o*v+a*M+c*y,r[3]=o*m+a*x+c*A,r[6]=o*p+a*_+c*T,r[1]=l*v+u*M+h*y,r[4]=l*m+u*x+h*A,r[7]=l*p+u*_+h*T,r[2]=f*v+d*M+g*y,r[5]=f*m+d*x+g*A,r[8]=f*p+d*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(to.makeScale(e,t)),this}rotate(e){return this.premultiply(to.makeRotation(-e)),this}translate(e,t){return this.premultiply(to.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const to=new Qe,Rc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){const i={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ai]:{primaries:e,whitePoint:n,transfer:Br,toXYZ:Rc,fromXYZ:Pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Rc,fromXYZ:Pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}const ct=rd();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class od{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=Bs("canvas")),Ii.width=e.width,Ii.height=e.height;const s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ad=0;class nc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(no(s[o].image)):r.push(no(s[o]))}else r=no(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function no(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?od.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let cd=0;const io=new G;class Ot extends wi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=zn,s=zn,r=Rt,o=Vn,a=Sn,c=sn,l=Ot.DEFAULT_ANISOTROPY,u=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ti(),this.name="",this.source=new nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=hu;Ot.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,n=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(d+1)/2,y=(p+1)/2,A=(u+f)/4,T=(h+v)/4,E=(g+m)/4;return x>_&&x>y?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=T/n):_>y?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=E/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=T/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ld extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Ot(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends ld{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Su extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ud extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),tr.subVectors(this.max,ds),Ni.subVectors(e.a,ds),Ui.subVectors(e.b,ds),Fi.subVectors(e.c,ds),Yn.subVectors(Ui,Ni),Zn.subVectors(Fi,Ui),ci.subVectors(Ni,Fi);let t=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-ci.z,ci.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,ci.z,0,-ci.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-ci.y,ci.x,0];return!so(t,Ni,Ui,Fi,tr)||(t=[1,0,0,0,1,0,0,0,1],!so(t,Ni,Ui,Fi,tr))?!1:(nr.crossVectors(Yn,Zn),t=[nr.x,nr.y,nr.z],so(t,Ni,Ui,Fi,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new G,new G,new G,new G,new G,new G,new G,new G],pn=new G,er=new si,Ni=new G,Ui=new G,Fi=new G,Yn=new G,Zn=new G,ci=new G,ds=new G,tr=new G,nr=new G,li=new G;function so(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){li.fromArray(i,r);const a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),c=e.dot(li),l=t.dot(li),u=n.dot(li);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const hd=new si,fs=new G,ro=new G;class rs{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):hd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(ro)),this.expandByPoint(fs.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Fn=new G,oo=new G,ir=new G,jn=new G,ao=new G,sr=new G,co=new G;class Ys{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oo.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(oo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ir),a=jn.dot(this.direction),c=-jn.dot(ir),l=jn.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(oo).addScaledVector(ir,f),d}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){ao.subVectors(t,e),sr.subVectors(n,e),co.crossVectors(ao,sr);let o=this.direction.dot(co),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);const c=a*this.direction.dot(sr.crossVectors(jn,sr));if(c<0)return null;const l=a*this.direction.dot(ao.cross(jn));if(l<0||c+l>o)return null;const u=-a*jn.dot(co);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,v,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,v,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),o=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dd,e,fd)}lookAt(e,t,n){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Kn.crossVectors(n,en),Kn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Kn.crossVectors(n,en)),Kn.normalize(),rr.crossVectors(en,Kn),s[0]=Kn.x,s[4]=rr.x,s[8]=en.x,s[1]=Kn.y,s[5]=rr.y,s[9]=en.y,s[2]=Kn.z,s[6]=rr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],x=n[7],_=n[11],y=n[15],A=s[0],T=s[4],E=s[8],S=s[12],b=s[1],C=s[5],L=s[9],U=s[13],F=s[2],P=s[6],N=s[10],V=s[14],Y=s[3],Z=s[7],H=s[11],B=s[15];return r[0]=o*A+a*b+c*F+l*Y,r[4]=o*T+a*C+c*P+l*Z,r[8]=o*E+a*L+c*N+l*H,r[12]=o*S+a*U+c*V+l*B,r[1]=u*A+h*b+f*F+d*Y,r[5]=u*T+h*C+f*P+d*Z,r[9]=u*E+h*L+f*N+d*H,r[13]=u*S+h*U+f*V+d*B,r[2]=g*A+v*b+m*F+p*Y,r[6]=g*T+v*C+m*P+p*Z,r[10]=g*E+v*L+m*N+p*H,r[14]=g*S+v*U+m*V+p*B,r[3]=M*A+x*b+_*F+y*Y,r[7]=M*T+x*C+_*P+y*Z,r[11]=M*E+x*L+_*N+y*H,r[15]=M*S+x*U+_*V+y*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],M=c*d-l*f,x=a*d-l*h,_=a*f-c*h,y=o*d-l*u,A=o*f-c*u,T=o*h-a*u;return t*(v*M-m*x+p*_)-n*(g*M-m*y+p*A)+s*(g*x-v*y+p*T)-r*(g*_-v*A+m*T)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,x=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,y=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,A=t*M+n*x+s*_+r*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=M*T,e[1]=(v*f*r-h*m*r-v*s*d+n*m*d+h*s*p-n*f*p)*T,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*T,e[4]=x*T,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=_*T,e[9]=(g*h*r-u*v*r-g*n*d+t*v*d+u*n*p-t*h*p)*T,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=y*T,e[13]=(u*v*s-g*h*s+g*n*f-t*v*f-u*n*m+t*h*m)*T,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*T,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,M=c*l,x=c*u,_=c*h,y=n.x,A=n.y,T=n.z;return s[0]=(1-(v+p))*y,s[1]=(d+_)*y,s[2]=(g-x)*y,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+x)*T,s[9]=(m-M)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let r=Oi.set(s[0],s[1],s[2]).length();const o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),mn.copy(this);const l=1/r,u=1/o,h=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,t.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=En,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===En)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===zr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=En,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===En)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===zr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Oi=new G,mn=new tt,dd=new G(0,0,0),fd=new G(1,1,1),Kn=new G,rr=new G,en=new G,Lc=new tt,Dc=new qn;class fn{constructor(e=0,t=0,n=0,s=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pd=0;const Ic=new G,ki=new qn,On=new tt,or=new G,ps=new G,md=new G,gd=new qn,Nc=new G(1,0,0),Uc=new G(0,1,0),Fc=new G(0,0,1),Oc={type:"added"},vd={type:"removed"},Bi={type:"childadded",child:null},lo={type:"childremoved",child:null};class Nt extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new G,t=new fn,n=new qn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Qe}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(Fc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(Fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?or.copy(e):or.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ps,or,this.up):On.lookAt(or,ps,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(On),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vd),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Nt.DEFAULT_UP=new G(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new G,kn=new G,uo=new G,Bn=new G,zi=new G,Vi=new G,kc=new G,ho=new G,fo=new G,po=new G,mo=new St,go=new St,vo=new St;class _n{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),kn.subVectors(n,t),uo.subVectors(e,t);const o=gn.dot(gn),a=gn.dot(kn),c=gn.dot(uo),l=kn.dot(kn),u=kn.dot(uo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return mo.setScalar(0),go.setScalar(0),vo.setScalar(0),mo.fromBufferAttribute(e,t),go.fromBufferAttribute(e,n),vo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(mo,r.x),o.addScaledVector(go,r.y),o.addScaledVector(vo,r.z),o}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),kn.subVectors(e,t),gn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),gn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;zi.subVectors(s,n),Vi.subVectors(r,n),ho.subVectors(e,n);const c=zi.dot(ho),l=Vi.dot(ho);if(c<=0&&l<=0)return t.copy(n);fo.subVectors(e,s);const u=zi.dot(fo),h=Vi.dot(fo);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(zi,o);po.subVectors(e,r);const d=zi.dot(po),g=Vi.dot(po);if(g>=0&&d<=g)return t.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Vi,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return kc.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(kc,a);const p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(zi,o).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function _o(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=tc(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_o(o,r,e+1/3),this.g=_o(o,r,e),this.b=_o(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ct.workingToColorSpace(zt.copy(this),e),Math.round($e(zt.r*255,0,255))*65536+Math.round($e(zt.g*255,0,255))*256+Math.round($e(zt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(zt.copy(this),t);const n=zt.r,s=zt.g,r=zt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Ut){ct.workingToColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,s=zt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(ar);const n=Ns(Jn.h,ar.h,t),s=Ns(Jn.s,ar.s,t),r=Ns(Jn.l,ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new qe;qe.NAMES=yu;let _d=0;class os extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=$i,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Zs extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new G,cr=new fe;let xd=0;class rn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ac&&(e.usage=this.usage),e}}class Mu extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Au extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Sd=0;const cn=new tt,xo=new Nt,Hi=new G,tn=new si,ms=new si,It=new G;class wt extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?Au:Mu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(tn.min,ms.min),tn.expandByPoint(It),It.addVectors(tn.max,ms.max),tn.expandByPoint(It)):(tn.expandByPoint(ms.min),tn.expandByPoint(ms.max))}tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)It.fromBufferAttribute(a,l),c&&(Hi.fromBufferAttribute(e,l),It.add(Hi)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new G,c[E]=new G;const l=new G,u=new G,h=new G,f=new fe,d=new fe,g=new fe,v=new G,m=new G;function p(E,S,b){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[E].add(v),a[S].add(v),a[b].add(v),c[E].add(m),c[S].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,S=M.length;E<S;++E){const b=M[E],C=b.start,L=b.count;for(let U=C,F=C+L;U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new G,_=new G,y=new G,A=new G;function T(E){y.fromBufferAttribute(s,E),A.copy(y);const S=a[E];x.copy(S),x.sub(y.multiplyScalar(y.dot(S))).normalize(),_.crossVectors(A,S);const C=_.dot(c[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,S=M.length;E<S;++E){const b=M[E],C=b.start,L=b.count;for(let U=C,F=C+L;U<F;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,u=new G,h=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new rn(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bc=new tt,ui=new Ys,lr=new rs,zc=new G,ur=new G,hr=new G,dr=new G,So=new G,fr=new G,Vc=new G,pr=new G;class rt extends Nt{constructor(e=new wt,t=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(So.fromBufferAttribute(h,e),o?fr.addScaledVector(So,u):fr.addScaledVector(So.sub(t),u))}t.add(fr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(lr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(lr,zc)===null||ui.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Bc.copy(r).invert(),ui.copy(e.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,y=x;_<y;_+=3){const A=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);s=mr(this,p,e,n,l,u,h,A,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=mr(this,o,e,n,l,u,h,M,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,y=x;_<y;_+=3){const A=_,T=_+1,E=_+2;s=mr(this,p,e,n,l,u,h,A,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,x=m+1,_=m+2;s=mr(this,o,e,n,l,u,h,M,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function yd(i,e,t,n,s,r,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ii,a),c===null)return null;pr.copy(a),pr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(pr);return l<t.near||l>t.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ur),i.getVertexPosition(c,hr),i.getVertexPosition(l,dr);const u=yd(i,e,t,n,ur,hr,dr,Vc);if(u){const h=new G;_n.getBarycoord(Vc,ur,hr,dr,h),s&&(u.uv=_n.getInterpolatedAttribute(s,a,c,l,h,new fe)),r&&(u.uv1=_n.getInterpolatedAttribute(r,a,c,l,h,new fe)),o&&(u.normal=_n.getInterpolatedAttribute(o,a,c,l,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new G,materialIndex:0};_n.getNormal(ur,hr,dr,f.normal),u.face=f,u.barycoord=h}return u}class Ei extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function g(v,m,p,M,x,_,y,A,T,E,S){const b=_/T,C=y/E,L=_/2,U=y/2,F=A/2,P=T+1,N=E+1;let V=0,Y=0;const Z=new G;for(let H=0;H<N;H++){const B=H*C-U;for(let O=0;O<P;O++){const Q=O*b-L;Z[v]=Q*M,Z[m]=B*x,Z[p]=F,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=A>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(O/T),h.push(1-H/E),V+=1}}for(let H=0;H<E;H++)for(let B=0;B<T;B++){const O=f+B+P*H,Q=f+B+P*(H+1),we=f+(B+1)+P*(H+1),ge=f+(B+1)+P*H;c.push(O,Q,ge),c.push(Q,we,ge),Y+=6}a.addGroup(d,Y,S),d+=Y,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function is(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=is(i[t]);for(const s in n)e[s]=n[s]}return e}function Md(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const wu={clone:is,merge:Wt};var Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Tu extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new G,Hc=new fe,Gc=new fe;class nn extends Tu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Hc,Gc),t.subVectors(Gc,Hc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gi=-90,Wi=1;class wd extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(Gi,Wi,e,t);s.layers=this.layers,this.add(s);const r=new nn(Gi,Wi,e,t);r.layers=this.layers,this.add(r);const o=new nn(Gi,Wi,e,t);o.layers=this.layers,this.add(o);const a=new nn(Gi,Wi,e,t);a.layers=this.layers,this.add(a);const c=new nn(Gi,Wi,e,t);c.layers=this.layers,this.add(c);const l=new nn(Gi,Wi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Eu extends Ot{constructor(e=[],t=Mi,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cu extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Hn});r.uniforms.tEquirect.value=t;const o=new rt(s,r),a=t.minFilter;return t.minFilter===Vn&&(t.minFilter=Rt),new wd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class ei extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Td={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ru extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class js extends Ot{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ft,u=Ft,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wc extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xi=new tt,Xc=new tt,gr=[],qc=new si,Ed=new tt,gs=new rt,vs=new rs;class Cd extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),qc.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(qc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),vs.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),Xc.multiplyMatrices(n,Xi),gs.matrixWorld=Xc,gs.raycast(e,gr);for(let o=0,a=gr.length;o<a;o++){const c=gr[o];c.instanceId=r,c.object=this,t.push(c)}gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,ja,xn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mo=new G,Rd=new G,Pd=new Qe;class wn{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Mo.subVectors(n,t).cross(Rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Pd.getNormalMatrix(e),s=this.coplanarPoint(Mo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new rs,Ld=new fe(.5,.5),vr=new G;class sc{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],x=r[13],_=r[14],y=r[15];if(s[0].setComponents(l-o,d-u,p-g,y-M).normalize(),s[1].setComponents(l+o,d+u,p+g,y+M).normalize(),s[2].setComponents(l+a,d+h,p+v,y+x).normalize(),s[3].setComponents(l-a,d-h,p-v,y-x).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,y-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,y-_).normalize(),t===En)s[5].setComponents(l+c,d+f,p+m,y+_).normalize();else if(t===zr)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){hi.center.set(0,0,0);const t=Ld.distanceTo(e.center);return hi.radius=.7071067811865476+t,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(vr.x=s.normal.x>0?e.max.x:e.min.x,vr.y=s.normal.y>0?e.max.y:e.min.y,vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dd extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yc=new tt,Na=new Ys,_r=new rs,xr=new G;class Id extends Nt{constructor(e=new wt,t=new Dd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;Yc.copy(s).invert(),Na.copy(e.ray).applyMatrix4(Yc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);xr.fromBufferAttribute(h,m),Zc(xr,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)xr.fromBufferAttribute(h,g),Zc(xr,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zc(i,e,t,n,s,r,o){const a=Na.distanceSqToPoint(i);if(a<t){const c=new G;Na.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ks extends Ot{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hs extends Ot{constructor(e,t,n=Ln,s,r,o,a=Ft,c=Ft,l,u=Xn,h=1){if(u!==Xn&&u!==xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Nd extends Hs{constructor(e,t=Ln,n=Mi,s,r,o=Ft,a=Ft,c,l=Xn){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Pu extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rc extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function M(){const _=new G,y=new G;let A=0;const T=(t-e)/n;for(let E=0;E<=r;E++){const S=[],b=E/r,C=b*(t-e)+e;for(let L=0;L<=s;L++){const U=L/s,F=U*c+a,P=Math.sin(F),N=Math.cos(F);y.x=C*P,y.y=-b*n+m,y.z=C*N,h.push(y.x,y.y,y.z),_.set(P,T,N).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-b),S.push(g++)}v.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){const b=v[S][E],C=v[S+1][E],L=v[S+1][E+1],U=v[S][E+1];(e>0||S!==0)&&(u.push(b,C,U),A+=3),(t>0||S!==r-1)&&(u.push(C,L,U),A+=3)}l.addGroup(p,A,0),p+=A}function x(_){const y=g,A=new fe,T=new G;let E=0;const S=_===!0?e:t,b=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const C=g;for(let L=0;L<=s;L++){const F=L/s*c+a,P=Math.cos(F),N=Math.sin(F);T.x=S*N,T.y=m*b,T.z=S*P,h.push(T.x,T.y,T.z),f.push(0,b,0),A.x=P*.5+.5,A.y=N*.5*b+.5,d.push(A.x,A.y),g++}for(let L=0;L<s;L++){const U=y+L,F=C+L;_===!0?u.push(F,F+1,U):u.push(F+1,F,U),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new fe:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new G,s=[],r=[],o=[],a=new G,c=new tt;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos($e(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class oc extends In{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new fe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ud extends oc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ac(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Sr=new G,Ao=new ac,bo=new ac,wo=new ac;class Lu extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),l=Sr);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ao.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),bo.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),wo.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),bo.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),wo.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ao.calc(c),bo.calc(c),wo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Fd(i,e){const t=1-i;return t*t*e}function Od(i,e){return 2*(1-i)*i*e}function kd(i,e){return i*i*e}function Us(i,e,t,n){return Fd(i,e)+Od(i,t)+kd(i,n)}function Bd(i,e){const t=1-i;return t*t*t*e}function zd(i,e){const t=1-i;return 3*t*t*i*e}function Vd(i,e){return 3*(1-i)*i*i*e}function Hd(i,e){return i*i*i*e}function Fs(i,e,t,n,s){return Bd(i,e)+zd(i,t)+Vd(i,n)+Hd(i,s)}class Du extends In{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gd extends In{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y),Fs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Iu extends In{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wd extends In{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nu extends In{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xd extends In{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y),Us(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uu extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(jc(a,c.x,l.x,u.x,h.x),jc(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new fe().fromArray(s))}return this}}var Ua=Object.freeze({__proto__:null,ArcCurve:Ud,CatmullRomCurve3:Lu,CubicBezierCurve:Du,CubicBezierCurve3:Gd,EllipseCurve:oc,LineCurve:Iu,LineCurve3:Wd,QuadraticBezierCurve:Nu,QuadraticBezierCurve3:Xd,SplineCurve:Uu});class qd extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ua[s.type]().fromJSON(s))}return this}}class Fa extends qd{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Iu(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Nu(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Du(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Uu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new oc(e,t,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gs extends Fa{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Fa().fromJSON(s))}return this}}function Yd(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Fu(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=$d(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let f=t;f<s;f+=t){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ws(r,o,t,a,c,l,0),o}function Fu(i,e,t,n,s){let r;if(s===uf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kc(o/n|0,i[o],i[o+1],r);return r&&ss(r,r.next)&&(qs(r),r=r.next),r}function bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ss(t,t.next)||Mt(t.prev,t,t.next)===0)){if(qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ws(i,e,t,n,s,r,o){if(!i)return;!o&&r&&sf(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?jd(i,n,s,r):Zd(i)){e.push(c.i,i.i,l.i),qs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Kd(bi(i),e),Ws(i,e,t,n,s,r,2)):o===2&&Jd(i,e,t,n,s,r):Ws(bi(i),e,t,n,s,r,1);break}}}function Zd(i){const e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Cs(s,a,r,c,o,l,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jd(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Mt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),v=Math.max(a,c,l),m=Math.max(u,h,f),p=Oa(d,g,e,t,n),M=Oa(v,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Cs(a,u,c,h,l,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Cs(a,u,c,h,l,f,_.x,_.y)&&Mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Cs(a,u,c,h,l,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Cs(a,u,c,h,l,f,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Kd(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ss(n,s)&&ku(n,t,t.next,s)&&Xs(n,s)&&Xs(s,n)&&(e.push(n.i,t.i,s.i),qs(t),qs(t.next),t=i=s),t=t.next}while(t!==i);return bi(t)}function Jd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&af(o,a)){let c=Bu(o,a);o=bi(o,o.next),c=bi(c,c.next),Ws(o,e,t,n,s,r,0),Ws(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $d(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Fu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(of(l))}s.sort(Qd);for(let r=0;r<s.length;r++)t=ef(s[r],t);return t}function Qd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ef(i,e){const t=tf(i,e);if(!t)return e;const n=Bu(t,i);return bi(n,n.next),bi(t,t.next)}function tf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(ss(i,t))return t;do{if(ss(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ou(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Xs(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&nf(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function nf(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function sf(i,e,t,n){let s=i;do s.z===0&&(s.z=Oa(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rf(s)}function rf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Oa(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function of(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ou(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Cs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ou(i,e,t,n,s,r,o,a)}function af(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cf(i,e)&&(Xs(i,e)&&Xs(e,i)&&lf(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||ss(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ss(i,e){return i.x===e.x&&i.y===e.y}function ku(i,e,t,n){const s=Mr(Mt(i,e,t)),r=Mr(Mt(i,e,n)),o=Mr(Mt(t,n,i)),a=Mr(Mt(t,n,e));return!!(s!==r&&o!==a||s===0&&yr(i,t,e)||r===0&&yr(i,n,e)||o===0&&yr(t,i,n)||a===0&&yr(t,e,n))}function yr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Mr(i){return i>0?1:i<0?-1:0}function cf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ku(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function lf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bu(i,e){const t=ka(i.i,i.x,i.y),n=ka(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kc(i,e,t,n){const s=ka(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ka(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class hf{static triangulate(e,t,n=2){return Yd(e,t,n)}}class dn{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return dn.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Jc(e),$c(n,e);let o=e.length;t.forEach(Jc);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,$c(n,t[c]);const a=hf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Jc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $c(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Vr extends wt{constructor(e=new Gs([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:df;let x,_=!1,y,A,T,E;if(p){x=p.getSpacedPoints(u),_=!0,f=!1;const K=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(u,K),A=new G,T=new G,E=new G}f||(m=0,d=0,g=0,v=0);const S=a.extractPoints(l);let b=S.shape;const C=S.holes;if(!dn.isClockWise(b)){b=b.reverse();for(let K=0,oe=C.length;K<oe;K++){const le=C[K];dn.isClockWise(le)&&(C[K]=le.reverse())}}function U(K){const le=10000000000000001e-36;let Se=K[0];for(let I=1;I<=K.length;I++){const Ee=I%K.length,be=K[Ee],ze=be.x-Se.x,Me=be.y-Se.y,D=ze*ze+Me*Me,w=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(Se.x),Math.abs(Se.y)),X=le*w*w;if(D<=X){K.splice(Ee,1),I--;continue}Se=be}}U(b),C.forEach(U);const F=C.length,P=b;for(let K=0;K<F;K++){const oe=C[K];b=b.concat(oe)}function N(K,oe,le){return oe||ot("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(oe,le)}const V=b.length;function Y(K,oe,le){let Se,I,Ee;const be=K.x-oe.x,ze=K.y-oe.y,Me=le.x-K.x,D=le.y-K.y,w=be*be+ze*ze,X=be*D-ze*Me;if(Math.abs(X)>Number.EPSILON){const se=Math.sqrt(w),ue=Math.sqrt(Me*Me+D*D),k=oe.x-ze/se,re=oe.y+be/se,_e=le.x-D/ue,Te=le.y+Me/ue,Be=((_e-k)*D-(Te-re)*Me)/(be*D-ze*Me);Se=k+be*Be-K.x,I=re+ze*Be-K.y;const pe=Se*Se+I*I;if(pe<=2)return new fe(Se,I);Ee=Math.sqrt(pe/2)}else{let se=!1;be>Number.EPSILON?Me>Number.EPSILON&&(se=!0):be<-Number.EPSILON?Me<-Number.EPSILON&&(se=!0):Math.sign(ze)===Math.sign(D)&&(se=!0),se?(Se=-ze,I=be,Ee=Math.sqrt(w)):(Se=be,I=ze,Ee=Math.sqrt(w/2))}return new fe(Se/Ee,I/Ee)}const Z=[];for(let K=0,oe=P.length,le=oe-1,Se=K+1;K<oe;K++,le++,Se++)le===oe&&(le=0),Se===oe&&(Se=0),Z[K]=Y(P[K],P[le],P[Se]);const H=[];let B,O=Z.concat();for(let K=0,oe=F;K<oe;K++){const le=C[K];B=[];for(let Se=0,I=le.length,Ee=I-1,be=Se+1;Se<I;Se++,Ee++,be++)Ee===I&&(Ee=0),be===I&&(be=0),B[Se]=Y(le[Se],le[Ee],le[be]);H.push(B),O=O.concat(B)}let Q;if(m===0)Q=dn.triangulateShape(P,C);else{const K=[],oe=[];for(let le=0;le<m;le++){const Se=le/m,I=d*Math.cos(Se*Math.PI/2),Ee=g*Math.sin(Se*Math.PI/2)+v;for(let be=0,ze=P.length;be<ze;be++){const Me=N(P[be],Z[be],Ee);W(Me.x,Me.y,-I),Se===0&&K.push(Me)}for(let be=0,ze=F;be<ze;be++){const Me=C[be];B=H[be];const D=[];for(let w=0,X=Me.length;w<X;w++){const se=N(Me[w],B[w],Ee);W(se.x,se.y,-I),Se===0&&D.push(se)}Se===0&&oe.push(D)}}Q=dn.triangulateShape(K,oe)}const we=Q.length,ge=g+v;for(let K=0;K<V;K++){const oe=f?N(b[K],O[K],ge):b[K];_?(T.copy(y.normals[0]).multiplyScalar(oe.x),A.copy(y.binormals[0]).multiplyScalar(oe.y),E.copy(x[0]).add(T).add(A),W(E.x,E.y,E.z)):W(oe.x,oe.y,0)}for(let K=1;K<=u;K++)for(let oe=0;oe<V;oe++){const le=f?N(b[oe],O[oe],ge):b[oe];_?(T.copy(y.normals[K]).multiplyScalar(le.x),A.copy(y.binormals[K]).multiplyScalar(le.y),E.copy(x[K]).add(T).add(A),W(E.x,E.y,E.z)):W(le.x,le.y,h/u*K)}for(let K=m-1;K>=0;K--){const oe=K/m,le=d*Math.cos(oe*Math.PI/2),Se=g*Math.sin(oe*Math.PI/2)+v;for(let I=0,Ee=P.length;I<Ee;I++){const be=N(P[I],Z[I],Se);W(be.x,be.y,h+le)}for(let I=0,Ee=C.length;I<Ee;I++){const be=C[I];B=H[I];for(let ze=0,Me=be.length;ze<Me;ze++){const D=N(be[ze],B[ze],Se);_?W(D.x,D.y+x[u-1].y,x[u-1].x+le):W(D.x,D.y,h+le)}}}z(),J();function z(){const K=s.length/3;if(f){let oe=0,le=V*oe;for(let Se=0;Se<we;Se++){const I=Q[Se];ee(I[2]+le,I[1]+le,I[0]+le)}oe=u+m*2,le=V*oe;for(let Se=0;Se<we;Se++){const I=Q[Se];ee(I[0]+le,I[1]+le,I[2]+le)}}else{for(let oe=0;oe<we;oe++){const le=Q[oe];ee(le[2],le[1],le[0])}for(let oe=0;oe<we;oe++){const le=Q[oe];ee(le[0]+V*u,le[1]+V*u,le[2]+V*u)}}n.addGroup(K,s.length/3-K,0)}function J(){const K=s.length/3;let oe=0;ce(P,oe),oe+=P.length;for(let le=0,Se=C.length;le<Se;le++){const I=C[le];ce(I,oe),oe+=I.length}n.addGroup(K,s.length/3-K,1)}function ce(K,oe){let le=K.length;for(;--le>=0;){const Se=le;let I=le-1;I<0&&(I=K.length-1);for(let Ee=0,be=u+m*2;Ee<be;Ee++){const ze=V*Ee,Me=V*(Ee+1),D=oe+Se+ze,w=oe+I+ze,X=oe+I+Me,se=oe+Se+Me;xe(D,w,X,se)}}}function W(K,oe,le){c.push(K),c.push(oe),c.push(le)}function ee(K,oe,le){ke(K),ke(oe),ke(le);const Se=s.length/3,I=M.generateTopUV(n,s,Se-3,Se-2,Se-1);De(I[0]),De(I[1]),De(I[2])}function xe(K,oe,le,Se){ke(K),ke(oe),ke(Se),ke(oe),ke(le),ke(Se);const I=s.length/3,Ee=M.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);De(Ee[0]),De(Ee[1]),De(Ee[3]),De(Ee[1]),De(Ee[2]),De(Ee[3])}function ke(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function De(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ff(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ua[s.type]().fromJSON(s)),new Vr(n,e.options)}}const df={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new fe(r,o),new fe(a,c),new fe(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new fe(o,1-c),new fe(l,1-h),new fe(f,1-g),new fe(v,1-p)]:[new fe(a,1-c),new fe(u,1-h),new fe(d,1-g),new fe(m,1-p)]}};function ff(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hr extends wt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new G,f=new fe,d=new G,g=new G,v=new G;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=t;M++){const x=n+M*u*s,_=Math.sin(x),y=Math.cos(x);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*_,h.y=e[A].y,h.z=e[A].x*y,o.push(h.x,h.y,h.z),f.x=M/t,f.y=A/(e.length-1),a.push(f.x,f.y);const T=c[3*A+0]*_,E=c[3*A+1],S=c[3*A+0]*y;l.push(T,E,S)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){const _=x+M*e.length,y=_,A=_+e.length,T=_+e.length+1,E=_+1;r.push(y,A,E),r.push(T,E,A)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.points,e.segments,e.phiStart,e.phiLength)}}class on extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const M=p*f-o;for(let x=0;x<l;x++){const _=x*h-r;g.push(_,-M,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const x=M+l*p,_=M+l*(p+1),y=M+1+l*(p+1),A=M+1+l*p;d.push(x,_,A),d.push(_,y,A)}this.setIndex(d),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.widthSegments,e.heightSegments)}}class cc extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=e;const f=(t-e)/s,d=new G,g=new fe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,x=M,_=M+n+1,y=M+n+2,A=M+1;a.push(x,_,A),a.push(_,y,A)}}this.setIndex(a),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class lc extends wt{constructor(e=new Gs([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(o,2));function l(u){const h=s.length/3,f=u.extractPoints(t);let d=f.shape;const g=f.holes;dn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];dn.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=dn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){const M=v[m],x=M[0]+h,_=M[1]+h,y=M[2]+h;n.push(x,_,y),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return pf(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new lc(n,e.curveSegments)}}function pf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class uc extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new G,f=new G,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){const A=y/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(A+_,1-x),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const x=u[p][M+1],_=u[p][M],y=u[p+1][M],A=u[p+1][M+1];(p!==0||o>0)&&d.push(x,_,A),(p!==n-1||c<Math.PI)&&d.push(_,y,A)}this.setIndex(d),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mf extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cn extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Si extends Cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class gf extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vf extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const To={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class _f{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const xf=new _f;class hc{constructor(e){this.manager=e!==void 0?e:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}hc.DEFAULT_MATERIAL_NAME="__DEFAULT";const qi=new WeakMap;class Sf extends hc{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=To.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=qi.get(o);h===void 0&&(h=[],qi.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=Bs("img");function c(){u(),t&&t(this);const h=qi.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}qi.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),To.remove(`image:${e}`);const f=qi.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(h)}qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),To.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class yf extends hc{constructor(e){super(e)}load(e,t,n,s){const r=new Ot,o=new Sf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class dc extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Mf extends dc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Eo=new tt,Qc=new G,el=new G;class Af{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qc),el.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(el),t.updateMatrixWorld(),Eo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class fc extends Tu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bf extends Af{constructor(){super(new fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wf extends dc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new bf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Tf extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const tl=new tt;class zu{constructor(e,t,n=0,s=1/0){this.ray=new Ys(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tl),this}intersectObject(e,t=!0,n=[]){return Ba(e,this,n,t),n.sort(nl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ba(e[s],this,n,t);return n.sort(nl),n}}function nl(i,e){return i.distance-e.distance}function Ba(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ba(r[o],e,t,!0)}}class Gr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ef extends wi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ke("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function il(i,e,t,n){const s=Cf(n);switch(t){case gu:return i*e;case ja:return i*e/s.components*s.byteLength;case Ka:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case vu:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case $a:return i*e*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ia:case ra:return Math.max(i,16)*Math.max(e,8)/4;case na:case sa:return Math.max(i,8)*Math.max(e,8)/2;case oa:case aa:case la:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ea:case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pa:case La:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case Ia:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cf(i){switch(i){case sn:case du:return{byteLength:1,components:1};case Os:case fu:case Dn:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case Ln:case qa:case xn:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);function Vu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rf(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Rp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,em=`#define STANDARD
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
}`,tm=`#define TOON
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
}`,nm=`#define TOON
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Pf,alphahash_pars_fragment:Lf,alphamap_fragment:Df,alphamap_pars_fragment:If,alphatest_fragment:Nf,alphatest_pars_fragment:Uf,aomap_fragment:Ff,aomap_pars_fragment:Of,batching_pars_vertex:kf,batching_vertex:Bf,begin_vertex:zf,beginnormal_vertex:Vf,bsdfs:Hf,iridescence_fragment:Gf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:Zf,color_fragment:jf,color_pars_fragment:Kf,color_pars_vertex:Jf,color_vertex:$f,common:Qf,cube_uv_reflection_fragment:ep,defaultnormal_vertex:tp,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:op,colorspace_pars_fragment:ap,envmap_fragment:cp,envmap_common_pars_fragment:lp,envmap_pars_fragment:up,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:dp,fog_vertex:fp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:_p,lights_lambert_fragment:xp,lights_lambert_pars_fragment:Sp,lights_pars_begin:yp,lights_toon_fragment:Ap,lights_toon_pars_fragment:bp,lights_phong_fragment:wp,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Cp,lights_fragment_begin:Rp,lights_fragment_maps:Pp,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Up,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:kp,map_particle_pars_fragment:Bp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Hp,morphcolor_vertex:Gp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:Zp,normal_pars_fragment:jp,normal_pars_vertex:Kp,normal_vertex:Jp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:o1,dithering_fragment:a1,dithering_pars_fragment:c1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:u1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:d1,shadowmap_vertex:f1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:v1,skinnormal_vertex:_1,specularmap_fragment:x1,specularmap_pars_fragment:S1,tonemapping_fragment:y1,tonemapping_pars_fragment:M1,transmission_fragment:A1,transmission_pars_fragment:b1,uv_pars_fragment:w1,uv_pars_vertex:T1,uv_vertex:E1,worldpos_vertex:C1,background_vert:R1,background_frag:P1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:I1,cube_frag:N1,depth_vert:U1,depth_frag:F1,distance_vert:O1,distance_frag:k1,equirect_vert:B1,equirect_frag:z1,linedashed_vert:V1,linedashed_frag:H1,meshbasic_vert:G1,meshbasic_frag:W1,meshlambert_vert:X1,meshlambert_frag:q1,meshmatcap_vert:Y1,meshmatcap_frag:Z1,meshnormal_vert:j1,meshnormal_frag:K1,meshphong_vert:J1,meshphong_frag:$1,meshphysical_vert:Q1,meshphysical_frag:em,meshtoon_vert:tm,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:om,sprite_vert:am,sprite_frag:cm},Fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Tn={basic:{uniforms:Wt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Wt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Wt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Wt([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Wt([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Wt([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Wt([Fe.points,Fe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Wt([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Wt([Fe.common,Fe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Wt([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Wt([Fe.sprite,Fe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Wt([Fe.common,Fe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Wt([Fe.lights,Fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Tn.physical={uniforms:Wt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Ar={r:0,b:0,g:0},di=new fn,lm=new tt;function um(i,e,t,n,s,r,o){const a=new qe(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const y=g(x);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===qr)?(u===void 0&&(u=new rt(new Ei(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:is(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),di.copy(_.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(di)),u.material.toneMapped=ct.getTransfer(y.colorSpace)!==pt,(h!==y||f!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new rt(new on(2,2),new kt({name:"BackgroundMaterial",uniforms:is(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(Ar,bu(i)),n.buffers.color.setClear(Ar.r,Ar.g,Ar.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m,dispose:M}}function hm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,C,L,U,F){let P=!1;const N=h(U,L,C);r!==N&&(r=N,l(r.object)),P=d(b,U,L,F),P&&g(b,U,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,_(b,C,L,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,L){const U=L.wireframe===!0;let F=n[b.id];F===void 0&&(F={},n[b.id]=F);let P=F[C.id];P===void 0&&(P={},F[C.id]=P);let N=P[U];return N===void 0&&(N=f(c()),P[U]=N),N}function f(b){const C=[],L=[],U=[];for(let F=0;F<t;F++)C[F]=0,L[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,C,L,U){const F=r.attributes,P=C.attributes;let N=0;const V=L.getAttributes();for(const Y in V)if(V[Y].location>=0){const H=F[Y];let B=P[Y];if(B===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),H===void 0||H.attribute!==B||B&&H.data!==B.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function g(b,C,L,U){const F={},P=C.attributes;let N=0;const V=L.getAttributes();for(const Y in V)if(V[Y].location>=0){let H=P[Y];H===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(H=b.instanceColor));const B={};B.attribute=H,H&&H.data&&(B.data=H.data),F[Y]=B,N++}r.attributes=F,r.attributesNum=N,r.index=U}function v(){const b=r.newAttributes;for(let C=0,L=b.length;C<L;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){const L=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;L[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),F[b]!==C&&(i.vertexAttribDivisor(b,C),F[b]=C)}function M(){const b=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==b[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function x(b,C,L,U,F,P,N){N===!0?i.vertexAttribIPointer(b,C,L,F,P):i.vertexAttribPointer(b,C,L,U,F,P)}function _(b,C,L,U){v();const F=U.attributes,P=L.getAttributes(),N=C.defaultAttributeValues;for(const V in P){const Y=P[V];if(Y.location>=0){let Z=F[V];if(Z===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){const H=Z.normalized,B=Z.itemSize,O=e.get(Z);if(O===void 0)continue;const Q=O.buffer,we=O.type,ge=O.bytesPerElement,z=we===i.INT||we===i.UNSIGNED_INT||Z.gpuType===qa;if(Z.isInterleavedBufferAttribute){const J=Z.data,ce=J.stride,W=Z.offset;if(J.isInstancedInterleavedBuffer){for(let ee=0;ee<Y.locationSize;ee++)p(Y.location+ee,J.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ee=0;ee<Y.locationSize;ee++)m(Y.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ee=0;ee<Y.locationSize;ee++)x(Y.location+ee,B/Y.locationSize,we,H,ce*ge,(W+B/Y.locationSize*ee)*ge,z)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<Y.locationSize;J++)p(Y.location+J,Z.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<Y.locationSize;J++)m(Y.location+J);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let J=0;J<Y.locationSize;J++)x(Y.location+J,B/Y.locationSize,we,H,B*ge,B/Y.locationSize*J*ge,z)}}else if(N!==void 0){const H=N[V];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(Y.location,H);break;case 3:i.vertexAttrib3fv(Y.location,H);break;case 4:i.vertexAttrib4fv(Y.location,H);break;default:i.vertexAttrib1fv(Y.location,H)}}}}M()}function y(){E();for(const b in n){const C=n[b];for(const L in C){const U=C[L];for(const F in U)u(U[F].object),delete U[F];delete C[L]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const L in C){const U=C[L];for(const F in U)u(U[F].object),delete U[F];delete C[L]}delete n[b.id]}function T(b){for(const C in n){const L=n[C];if(L[b.id]===void 0)continue;const U=L[b.id];for(const F in U)u(U[F].object),delete U[F];delete L[b.id]}}function E(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function dm(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==xn&&!E)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,maxSamples:y,samples:A}}function pm(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new wn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const M=r?0:n,x=M*4;let _=p.clippingState||null;c.value=_,_=u(g,f,x,d);for(let y=0;y!==x;++y)_[y]=t[y];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function mm(i){let e=new WeakMap;function t(o,a){return a===Qo?o.mapping=Mi:a===ea&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Qo||a===ea)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Cu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ti=4,sl=[.125,.215,.35,.446,.526,.582],vi=20,gm=256,_s=new fc,rl=new qe;let Co=null,Ro=0,Po=0,Lo=!1;const vm=new G;class za{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=vm}=r;Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Co,Ro,Po),this._renderer.xr.enabled=Lo,e.scissorTest=!1,Yi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Dn,format:Sn,colorSpace:Ai,depthBuffer:!1},s=ol(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_m(r)),this._blurMaterial=Sm(r,e,t),this._ggxMaterial=xm(r,e,t)}return s}_compileMaterial(e){const t=new rt(new wt,e);this._renderer.compile(t,_s)}_sceneToCubeUV(e,t,n,s,r){const c=new nn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(rl),h.toneMapping=Pn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new rt(new Ei,new Zs({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let p=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(rl),p=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));const y=this._cubeSize;Yi(s,_*y,x>2?y:0,y,y),h.setRenderTarget(s),p&&h.render(v,c),h.render(e,c)}h.toneMapping=d,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Mi||e.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Yi(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,_s)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),f=0+l*1.25,d=h*f,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-ti?n-g+ti:0),p=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=g-t,Yi(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(a,_s),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Yi(e,m,p,3*v,2*v),s.setRenderTarget(e),s.render(a,_s)}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ot("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=l;const f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vi-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):vi;m>vi&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let M=0;for(let T=0;T<vi;++T){const E=T/v,S=Math.exp(-E*E/2);p.push(S),T===0?M+=S:T<m&&(M+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const _=this._sizeLods[s],y=3*_*(s>x-ti?s-x+ti:0),A=4*(this._cubeSize-_);Yi(t,y,A,3*_,2*_),c.setRenderTarget(t),c.render(h,_s)}}function _m(i){const e=[],t=[],n=[];let s=i;const r=i-ti+1+sl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ti?c=sl[o-i+ti-1]:o===0&&(c=0),t.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let A=0;A<d;A++){const T=A%3*2/3-1,E=A>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];M.set(S,v*g*A),x.set(f,m*g*A);const b=[A,A,A,A,A,A];_.set(b,p*g*A)}const y=new wt;y.setAttribute("position",new rn(M,v)),y.setAttribute("uv",new rn(x,m)),y.setAttribute("faceIndex",new rn(_,p)),n.push(new rt(y,null)),s>ti&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ol(i,e,t){const n=new yn(i,e,t);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yi(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xm(i,e,t){return new kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:gm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Sm(i,e,t){const n=new Float32Array(vi),s=new G(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function al(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function cl(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Yr(){return`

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
	`}function ym(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Qo||c===ea,u=c===Mi||c===ts;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new za(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new za(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Mm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&zs("WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let x=0,_=M.length;x<_;x+=3){const y=M[x+0],A=M[x+1],T=M[x+2];f.push(y,A,A,T,T,y)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const y=x+0,A=x+1,T=x+2;f.push(y,A,A,T,T,y)}}else return;const m=new(xu(f)?Au:Mu)(f,1);m.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function bm(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tm(i,e,t){const n=new WeakMap,s=new St;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const A=new Float32Array(_*y*4*h),T=new Su(A,_,y,h);T.type=xn,T.needsUpdate=!0;const E=x*4;for(let b=0;b<h;b++){const C=m[b],L=p[b],U=M[b],F=_*y*4*b;for(let P=0;P<C.count;P++){const N=P*E;d===!0&&(s.fromBufferAttribute(C,P),A[F+N+0]=s.x,A[F+N+1]=s.y,A[F+N+2]=s.z,A[F+N+3]=0),g===!0&&(s.fromBufferAttribute(L,P),A[F+N+4]=s.x,A[F+N+5]=s.y,A[F+N+6]=s.z,A[F+N+7]=0),v===!0&&(s.fromBufferAttribute(U,P),A[F+N+8]=s.x,A[F+N+9]=s.y,A[F+N+10]=s.z,A[F+N+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:T,size:new fe(_,y)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Em(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Cm={[ru]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[cu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[Xa]:"NEUTRAL_TONE_MAPPING",[lu]:"CUSTOM_TONE_MAPPING"};function Rm(i,e,t,n,s){const r=new yn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new yn(e,t,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),a=new wt;a.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new nt([0,2,0,0,2,0],2));const c=new mf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new rt(a,c),u=new fc(-1,1,1,-1,0,1);let h=null,f=null,d=!1,g,v=null,m=[],p=!1;this.setSize=function(M,x){r.setSize(M,x),o.setSize(M,x);for(let _=0;_<m.length;_++){const y=m[_];y.setSize&&y.setSize(M,x)}},this.setEffects=function(M){m=M,p=m.length>0&&m[0].isRenderPass===!0;const x=r.width,_=r.height;for(let y=0;y<m.length;y++){const A=m[y];A.setSize&&A.setSize(x,_)}},this.begin=function(M,x){if(d||M.toneMapping===Pn&&m.length===0)return!1;if(v=x,x!==null){const _=x.width,y=x.height;(r.width!==_||r.height!==y)&&this.setSize(_,y)}return p===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=Pn,!0},this.hasRenderPass=function(){return p},this.end=function(M,x){M.toneMapping=g,d=!0;let _=r,y=o;for(let A=0;A<m.length;A++){const T=m[A];if(T.enabled!==!1&&(T.render(M,y,_,x),T.needsSwap!==!1)){const E=_;_=y,y=E}}if(h!==M.outputColorSpace||f!==M.toneMapping){h=M.outputColorSpace,f=M.toneMapping,c.defines={},ct.getTransfer(h)===pt&&(c.defines.SRGB_TRANSFER="");const A=Cm[f];A&&(c.defines[A]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(v),M.render(l,u),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),c.dispose()}}const Hu=new Ot,Va=new Hs(1,1),Gu=new Su,Wu=new ud,Xu=new Eu,ll=[],ul=[],hl=new Float32Array(16),dl=new Float32Array(9),fl=new Float32Array(4);function as(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ll[s];if(r===void 0&&(r=new Float32Array(s),ll[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zr(i,e){let t=ul[e];t===void 0&&(t=new Int32Array(e),ul[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function Nm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;fl.set(n),i.uniformMatrix2fv(this.addr,!1,fl),Dt(t,n)}}function Um(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;dl.set(n),i.uniformMatrix3fv(this.addr,!1,dl),Dt(t,n)}}function Fm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;hl.set(n),i.uniformMatrix4fv(this.addr,!1,hl),Dt(t,n)}}function Om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Vm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Xm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Va.compareFunction=t.isReversedDepthBuffer()?ec:Qa,r=Va):r=Hu,t.setTexture2D(e||r,s)}function qm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wu,s)}function Ym(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xu,s)}function Zm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gu,s)}function jm(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Im;case 35674:return Nm;case 35675:return Um;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return km;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return Vm;case 36294:return Hm;case 36295:return Gm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Zm}}function Km(i,e){i.uniform1fv(this.addr,e)}function Jm(i,e){const t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function $m(i,e){const t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function Qm(i,e){const t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function e0(i,e){const t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t0(i,e){const t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n0(i,e){const t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i0(i,e){i.uniform1iv(this.addr,e)}function s0(i,e){i.uniform2iv(this.addr,e)}function r0(i,e){i.uniform3iv(this.addr,e)}function o0(i,e){i.uniform4iv(this.addr,e)}function a0(i,e){i.uniform1uiv(this.addr,e)}function c0(i,e){i.uniform2uiv(this.addr,e)}function l0(i,e){i.uniform3uiv(this.addr,e)}function u0(i,e){i.uniform4uiv(this.addr,e)}function h0(i,e,t){const n=this.cache,s=e.length,r=Zr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Va:o=Hu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function d0(i,e,t){const n=this.cache,s=e.length,r=Zr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wu,r[o])}function f0(i,e,t){const n=this.cache,s=e.length,r=Zr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Xu,r[o])}function p0(i,e,t){const n=this.cache,s=e.length,r=Zr(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gu,r[o])}function m0(i){switch(i){case 5126:return Km;case 35664:return Jm;case 35665:return $m;case 35666:return Qm;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return a0;case 36294:return c0;case 36295:return l0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}class g0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jm(t.type)}}class v0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m0(t.type)}}class _0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function pl(i,e){i.seq.push(e),i.map[e.id]=e}function x0(i,e,t){const n=i.name,s=n.length;for(Do.lastIndex=0;;){const r=Do.exec(n),o=Do.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pl(t,l===void 0?new g0(a,i,e):new v0(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new _0(a),pl(t,h)),t=h}}}class Nr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);x0(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function ml(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const S0=37297;let y0=0;function M0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const gl=new Qe;function A0(i){ct._getMatrix(gl,ct.workingColorSpace,i);const e=`mat3( ${gl.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Br:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+M0(i.getShaderSource(e),a)}else return r}function b0(i,e){const t=A0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const w0={[ru]:"Linear",[ou]:"Reinhard",[au]:"Cineon",[cu]:"ACESFilmic",[uu]:"AgX",[Xa]:"Neutral",[lu]:"Custom"};function T0(i,e){const t=w0[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const br=new G;function E0(){ct.getLuminanceCoefficients(br);const i=br.x.toFixed(4),e=br.y.toFixed(4),t=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function R0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Rs(i){return i!==""}function _l(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(i){return i.replace(L0,I0)}const D0=new Map;function I0(i,e){let t=et[e];if(t===void 0){const n=D0.get(e);if(n!==void 0)t=et[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ha(t)}const N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sl(i){return i.replace(N0,U0)}function U0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const F0={[Ds]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function O0(i){return F0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const k0={[Mi]:"ENVMAP_TYPE_CUBE",[ts]:"ENVMAP_TYPE_CUBE",[qr]:"ENVMAP_TYPE_CUBE_UV"};function B0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":k0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const z0={[ts]:"ENVMAP_MODE_REFRACTION"};function V0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const H0={[su]:"ENVMAP_BLENDING_MULTIPLY",[Ph]:"ENVMAP_BLENDING_MIX",[Lh]:"ENVMAP_BLENDING_ADD"};function G0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H0[i.combine]||"ENVMAP_BLENDING_NONE"}function W0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function X0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=O0(t),l=B0(t),u=V0(t),h=G0(t),f=W0(t),d=C0(t),g=R0(r),v=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(m=[yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?et.tonemapping_pars_fragment:"",t.toneMapping!==Pn?T0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,b0("linearToOutputTexel",t.outputColorSpace),E0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),o=Ha(o),o=_l(o,t),o=xl(o,t),a=Ha(a),a=_l(a,t),a=xl(a,t),o=Sl(o),a=Sl(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,_=M+p+a,y=ml(s,s.VERTEX_SHADER,x),A=ml(s,s.FRAGMENT_SHADER,_);s.attachShader(v,y),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(A)||"",P=L.trim(),N=U.trim(),V=F.trim();let Y=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,A);else{const H=vl(s,y,"vertex"),B=vl(s,A,"fragment");ot("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+H+`
`+B)}else P!==""?Ke("WebGLProgram: Program Info Log:",P):(N===""||V==="")&&(Z=!1);Z&&(C.diagnostics={runnable:Y,programLog:P,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(y),s.deleteShader(A),E=new Nr(s,v),S=P0(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,S0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=A,this}let q0=0;class Y0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Z0(e),t.set(e,n)),n}}class Z0{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}}function j0(i,e,t,n,s,r,o){const a=new ic,c=new Y0,l=new Set,u=[],h=new Map,f=s.logarithmicDepthBuffer;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,C,L,U){const F=L.fog,P=U.geometry,N=S.isMeshStandardMaterial?L.environment:null,V=(S.isMeshStandardMaterial?t:e).get(S.envMap||N),Y=V&&V.mapping===qr?V.image.height:null,Z=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&Ke("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const H=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,B=H!==void 0?H.length:0;let O=0;P.morphAttributes.position!==void 0&&(O=1),P.morphAttributes.normal!==void 0&&(O=2),P.morphAttributes.color!==void 0&&(O=3);let Q,we,ge,z;if(Z){const ut=Tn[Z];Q=ut.vertexShader,we=ut.fragmentShader}else Q=S.vertexShader,we=S.fragmentShader,c.update(S),ge=c.getVertexShaderID(S),z=c.getFragmentShaderID(S);const J=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),W=U.isInstancedMesh===!0,ee=U.isBatchedMesh===!0,xe=!!S.map,ke=!!S.matcap,De=!!V,K=!!S.aoMap,oe=!!S.lightMap,le=!!S.bumpMap,Se=!!S.normalMap,I=!!S.displacementMap,Ee=!!S.emissiveMap,be=!!S.metalnessMap,ze=!!S.roughnessMap,Me=S.anisotropy>0,D=S.clearcoat>0,w=S.dispersion>0,X=S.iridescence>0,se=S.sheen>0,ue=S.transmission>0,k=Me&&!!S.anisotropyMap,re=D&&!!S.clearcoatMap,_e=D&&!!S.clearcoatNormalMap,Te=D&&!!S.clearcoatRoughnessMap,Be=X&&!!S.iridescenceMap,pe=X&&!!S.iridescenceThicknessMap,ve=se&&!!S.sheenColorMap,me=se&&!!S.sheenRoughnessMap,ye=!!S.specularMap,Ae=!!S.specularColorMap,Je=!!S.specularIntensityMap,q=ue&&!!S.transmissionMap,Ne=ue&&!!S.thicknessMap,Ce=!!S.gradientMap,Ie=!!S.alphaMap,ae=S.alphaTest>0,de=!!S.alphaHash,Pe=!!S.extensions;let je=Pn;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(je=i.toneMapping);const dt={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:we,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ee,batchingColor:ee&&U._colorsTexture!==null,instancing:W,instancingColor:W&&U.instanceColor!==null,instancingMorph:W&&U.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ai,alphaToCoverage:!!S.alphaToCoverage,map:xe,matcap:ke,envMap:De,envMapMode:De&&V.mapping,envMapCubeUVHeight:Y,aoMap:K,lightMap:oe,bumpMap:le,normalMap:Se,displacementMap:I,emissiveMap:Ee,normalMapObjectSpace:Se&&S.normalMapType===Nh,normalMapTangentSpace:Se&&S.normalMapType===_u,metalnessMap:be,roughnessMap:ze,anisotropy:Me,anisotropyMap:k,clearcoat:D,clearcoatMap:re,clearcoatNormalMap:_e,clearcoatRoughnessMap:Te,dispersion:w,iridescence:X,iridescenceMap:Be,iridescenceThicknessMap:pe,sheen:se,sheenColorMap:ve,sheenRoughnessMap:me,specularMap:ye,specularColorMap:Ae,specularIntensityMap:Je,transmission:ue,transmissionMap:q,thicknessMap:Ne,gradientMap:Ce,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ae,alphaHash:de,combine:S.combine,mapUv:xe&&v(S.map.channel),aoMapUv:K&&v(S.aoMap.channel),lightMapUv:oe&&v(S.lightMap.channel),bumpMapUv:le&&v(S.bumpMap.channel),normalMapUv:Se&&v(S.normalMap.channel),displacementMapUv:I&&v(S.displacementMap.channel),emissiveMapUv:Ee&&v(S.emissiveMap.channel),metalnessMapUv:be&&v(S.metalnessMap.channel),roughnessMapUv:ze&&v(S.roughnessMap.channel),anisotropyMapUv:k&&v(S.anisotropyMap.channel),clearcoatMapUv:re&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(S.sheenRoughnessMap.channel),specularMapUv:ye&&v(S.specularMap.channel),specularColorMapUv:Ae&&v(S.specularColorMap.channel),specularIntensityMapUv:Je&&v(S.specularIntensityMap.channel),transmissionMapUv:q&&v(S.transmissionMap.channel),thicknessMapUv:Ne&&v(S.thicknessMap.channel),alphaMapUv:Ie&&v(S.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Se||Me),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(xe||Ie),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:U.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:O,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:xe&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===un,flipSided:S.side===Xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&S.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(b,S),x(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=g[S.type];let C;if(b){const L=Tn[b];C=wu.clone(L.uniforms)}else C=S.uniforms;return C}function y(S,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new X0(i,b,S,r),u.push(C),h.set(b,C)),C}function A(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),h.delete(S.cacheKey),S.destroy()}}function T(S){c.remove(S)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:y,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:E}}function K0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function J0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ml(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Al(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||J0),n.length>1&&n.sort(f||Ml),s.length>1&&s.sort(f||Ml)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function $0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Al,i.set(n,[o])):s>=r.length?(o=new Al,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new qe};break;case"SpotLight":t={position:new G,direction:new G,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function e2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let t2=0;function n2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function i2(i){const e=new Q0,t=e2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);const s=new G,r=new tt,o=new tt;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,x=0,_=0,y=0,A=0,T=0;l.sort(n2);for(let S=0,b=l.length;S<b;S++){const C=l[S],L=C.color,U=C.intensity,F=C.distance;let P=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ns?P=C.shadow.map.texture:P=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=L.r*U,h+=L.g*U,f+=L.b*U;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],U);T++}else if(C.isDirectionalLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,Y=t.get(C);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=C.shadow.matrix,M++}n.directional[d]=N,d++}else if(C.isSpotLight){const N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(L).multiplyScalar(U),N.distance=F,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[v]=N;const V=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,V.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=V.matrix,C.castShadow){const Y=t.get(C);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=P,_++}v++}else if(C.isRectAreaLight){const N=e.get(C);N.color.copy(L).multiplyScalar(U),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const V=C.shadow,Y=t.get(C);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=N,g++}else if(C.isHemisphereLight){const N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(U),N.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==x||E.numSpotShadows!==_||E.numSpotMaps!==y||E.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=x,E.numSpotShadows=_,E.numSpotMaps=y,E.numLightProbes=T,n.version=t2++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function bl(i){const e=new i2(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function s2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new bl(i),e.set(s,[a])):r>=o.length?(a=new bl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const r2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o2=`uniform sampler2D shadow_pass;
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
}`,a2=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],c2=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],wl=new tt,xs=new G,Io=new G;function l2(i,e,t){let n=new sc;const s=new fe,r=new fe,o=new St,a=new gf,c=new vf,l={},u=t.maxTextureSize,h={[ii]:Xt,[Xt]:ii,[un]:un},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:r2,fragmentShader:o2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new wt;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(A,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;A.type===hh&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),A.type=Ds);const S=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Hn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==this.type;U&&T.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(P=>P.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,P=A.length;F<P;F++){const N=A[F],V=N.shadow;if(V===void 0){Ke("WebGLShadowMap:",N,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Y=V.getFrameExtents();if(s.multiply(Y),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,V.mapSize.y=r.y)),V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Es){if(N.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new yn(s.x,s.y,{format:ns,type:Dn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),V.map.texture.name=N.name+".shadowMap",V.map.depthTexture=new Hs(s.x,s.y,xn),V.map.depthTexture.name=N.name+".shadowMapDepth",V.map.depthTexture.format=Xn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ft,V.map.depthTexture.magFilter=Ft}else{N.isPointLight?(V.map=new Cu(s.x),V.map.depthTexture=new Nd(s.x,Ln)):(V.map=new yn(s.x,s.y),V.map.depthTexture=new Hs(s.x,s.y,Ln)),V.map.depthTexture.name=N.name+".shadowMap",V.map.depthTexture.format=Xn;const H=i.state.buffers.depth.getReversed();this.type===Ds?(V.map.depthTexture.compareFunction=H?ec:Qa,V.map.depthTexture.minFilter=Rt,V.map.depthTexture.magFilter=Rt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ft,V.map.depthTexture.magFilter=Ft)}V.camera.updateProjectionMatrix()}const Z=V.map.isWebGLCubeRenderTarget?6:1;for(let H=0;H<Z;H++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,H),i.clear();else{H===0&&(i.setRenderTarget(V.map),i.clear());const B=V.getViewport(H);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),L.viewport(o)}if(N.isPointLight){const B=V.camera,O=V.matrix,Q=N.distance||B.far;Q!==B.far&&(B.far=Q,B.updateProjectionMatrix()),xs.setFromMatrixPosition(N.matrixWorld),B.position.copy(xs),Io.copy(B.position),Io.add(a2[H]),B.up.copy(c2[H]),B.lookAt(Io),B.updateMatrixWorld(),O.makeTranslation(-xs.x,-xs.y,-xs.z),wl.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V._frustum.setFromProjectionMatrix(wl,B.coordinateSystem,B.reversedDepth)}else V.updateMatrices(N);n=V.getFrustum(),_(T,E,V.camera,N,this.type)}V.isPointLightShadow!==!0&&this.type===Es&&M(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,C)};function M(A,T){const E=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new yn(s.x,s.y,{format:ns,type:Dn})),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,E,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,E,d,v,null)}function x(A,T,E,S){let b=null;const C=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=b.uuid,U=T.uuid;let F=l[L];F===void 0&&(F={},l[L]=F);let P=F[U];P===void 0&&(P=b.clone(),F[U]=P,T.addEventListener("dispose",y)),b=P}if(b.visible=T.visible,b.wireframe=T.wireframe,S===Es?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=i.properties.get(b);L.light=E}return b}function _(A,T,E,S,b){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Es)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const U=e.update(A),F=A.material;if(Array.isArray(F)){const P=U.groups;for(let N=0,V=P.length;N<V;N++){const Y=P[N],Z=F[Y.materialIndex];if(Z&&Z.visible){const H=x(A,Z,S,b);A.onBeforeShadow(i,A,T,E,U,H,Y),i.renderBufferDirect(E,null,U,H,A,Y),A.onAfterShadow(i,A,T,E,U,H,Y)}}}else if(F.visible){const P=x(A,F,S,b);A.onBeforeShadow(i,A,T,E,U,P,null),i.renderBufferDirect(E,null,U,P,A,null),A.onAfterShadow(i,A,T,E,U,P,null)}}const L=A.children;for(let U=0,F=L.length;U<F;U++)_(L[U],T,E,S,b)}function y(A){A.target.removeEventListener("dispose",y);for(const E in l){const S=l[E],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const u2={[qo]:Yo,[Zo]:Jo,[jo]:$o,[es]:Ko,[Yo]:qo,[Jo]:Zo,[$o]:jo,[Ko]:es};function h2(i,e){function t(){let q=!1;const Ne=new St;let Ce=null;const Ie=new St(0,0,0,0);return{setMask:function(ae){Ce!==ae&&!q&&(i.colorMask(ae,ae,ae,ae),Ce=ae)},setLocked:function(ae){q=ae},setClear:function(ae,de,Pe,je,dt){dt===!0&&(ae*=je,de*=je,Pe*=je),Ne.set(ae,de,Pe,je),Ie.equals(Ne)===!1&&(i.clearColor(ae,de,Pe,je),Ie.copy(Ne))},reset:function(){q=!1,Ce=null,Ie.set(-1,0,0,0)}}}function n(){let q=!1,Ne=!1,Ce=null,Ie=null,ae=null;return{setReversed:function(de){if(Ne!==de){const Pe=e.get("EXT_clip_control");de?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),Ne=de;const je=ae;ae=null,this.setClear(je)}},getReversed:function(){return Ne},setTest:function(de){de?J(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(de){Ce!==de&&!q&&(i.depthMask(de),Ce=de)},setFunc:function(de){if(Ne&&(de=u2[de]),Ie!==de){switch(de){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=de}},setLocked:function(de){q=de},setClear:function(de){ae!==de&&(Ne&&(de=1-de),i.clearDepth(de),ae=de)},reset:function(){q=!1,Ce=null,Ie=null,ae=null,Ne=!1}}}function s(){let q=!1,Ne=null,Ce=null,Ie=null,ae=null,de=null,Pe=null,je=null,dt=null;return{setTest:function(ut){q||(ut?J(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(ut){Ne!==ut&&!q&&(i.stencilMask(ut),Ne=ut)},setFunc:function(ut,xt,Tt){(Ce!==ut||Ie!==xt||ae!==Tt)&&(i.stencilFunc(ut,xt,Tt),Ce=ut,Ie=xt,ae=Tt)},setOp:function(ut,xt,Tt){(de!==ut||Pe!==xt||je!==Tt)&&(i.stencilOp(ut,xt,Tt),de=ut,Pe=xt,je=Tt)},setLocked:function(ut){q=ut},setClear:function(ut){dt!==ut&&(i.clearStencil(ut),dt=ut)},reset:function(){q=!1,Ne=null,Ce=null,Ie=null,ae=null,de=null,Pe=null,je=null,dt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,x=null,_=null,y=null,A=null,T=new qe(0,0,0),E=0,S=!1,b=null,C=null,L=null,U=null,F=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,V=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),N=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),N=V>=2);let Z=null,H={};const B=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),Q=new St().fromArray(B),we=new St().fromArray(O);function ge(q,Ne,Ce,Ie){const ae=new Uint8Array(4),de=i.createTexture();i.bindTexture(q,de),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<Ce;Pe++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(Ne+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return de}const z={};z[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(es),le(!1),Se(_c),J(i.CULL_FACE),K(Hn);function J(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function ce(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function W(q,Ne){return h[q]!==Ne?(i.bindFramebuffer(q,Ne),h[q]=Ne,q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ne),q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function ee(q,Ne){let Ce=d,Ie=!1;if(q){Ce=f.get(Ne),Ce===void 0&&(Ce=[],f.set(Ne,Ce));const ae=q.textures;if(Ce.length!==ae.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Pe=ae.length;de<Pe;de++)Ce[de]=i.COLOR_ATTACHMENT0+de;Ce.length=ae.length,Ie=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Ce)}function xe(q){return g!==q?(i.useProgram(q),g=q,!0):!1}const ke={[gi]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};ke[mh]=i.MIN,ke[gh]=i.MAX;const De={[vh]:i.ZERO,[_h]:i.ONE,[xh]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[wh]:i.SRC_ALPHA_SATURATE,[Ah]:i.DST_COLOR,[yh]:i.DST_ALPHA,[Sh]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Th]:i.CONSTANT_COLOR,[Eh]:i.ONE_MINUS_CONSTANT_COLOR,[Ch]:i.CONSTANT_ALPHA,[Rh]:i.ONE_MINUS_CONSTANT_ALPHA};function K(q,Ne,Ce,Ie,ae,de,Pe,je,dt,ut){if(q===Hn){v===!0&&(ce(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),q!==dh){if(q!==m||ut!==S){if((p!==gi||_!==gi)&&(i.blendEquation(i.FUNC_ADD),p=gi,_=gi),ut)switch(q){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",q);break}else switch(q){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",q);break}M=null,x=null,y=null,A=null,T.set(0,0,0),E=0,m=q,S=ut}return}ae=ae||Ne,de=de||Ce,Pe=Pe||Ie,(Ne!==p||ae!==_)&&(i.blendEquationSeparate(ke[Ne],ke[ae]),p=Ne,_=ae),(Ce!==M||Ie!==x||de!==y||Pe!==A)&&(i.blendFuncSeparate(De[Ce],De[Ie],De[de],De[Pe]),M=Ce,x=Ie,y=de,A=Pe),(je.equals(T)===!1||dt!==E)&&(i.blendColor(je.r,je.g,je.b,dt),T.copy(je),E=dt),m=q,S=!1}function oe(q,Ne){q.side===un?ce(i.CULL_FACE):J(i.CULL_FACE);let Ce=q.side===Xt;Ne&&(Ce=!Ce),le(Ce),q.blending===$i&&q.transparent===!1?K(Hn):K(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const Ie=q.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ee(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(q){b!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),b=q)}function Se(q){q!==lh?(J(i.CULL_FACE),q!==C&&(q===_c?i.cullFace(i.BACK):q===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),C=q}function I(q){q!==L&&(N&&i.lineWidth(q),L=q)}function Ee(q,Ne,Ce){q?(J(i.POLYGON_OFFSET_FILL),(U!==Ne||F!==Ce)&&(i.polygonOffset(Ne,Ce),U=Ne,F=Ce)):ce(i.POLYGON_OFFSET_FILL)}function be(q){q?J(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function ze(q){q===void 0&&(q=i.TEXTURE0+P-1),Z!==q&&(i.activeTexture(q),Z=q)}function Me(q,Ne,Ce){Ce===void 0&&(Z===null?Ce=i.TEXTURE0+P-1:Ce=Z);let Ie=H[Ce];Ie===void 0&&(Ie={type:void 0,texture:void 0},H[Ce]=Ie),(Ie.type!==q||Ie.texture!==Ne)&&(Z!==Ce&&(i.activeTexture(Ce),Z=Ce),i.bindTexture(q,Ne||z[q]),Ie.type=q,Ie.texture=Ne)}function D(){const q=H[Z];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function se(){try{i.texSubImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function ue(){try{i.texSubImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function _e(){try{i.texStorage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function Te(){try{i.texStorage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function Be(){try{i.texImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function pe(){try{i.texImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function ve(q){Q.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),Q.copy(q))}function me(q){we.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),we.copy(q))}function ye(q,Ne){let Ce=l.get(Ne);Ce===void 0&&(Ce=new WeakMap,l.set(Ne,Ce));let Ie=Ce.get(q);Ie===void 0&&(Ie=i.getUniformBlockIndex(Ne,q.name),Ce.set(q,Ie))}function Ae(q,Ne){const Ie=l.get(Ne).get(q);c.get(Ne)!==Ie&&(i.uniformBlockBinding(Ne,Ie,q.__bindingPointIndex),c.set(Ne,Ie))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,H={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,x=null,_=null,y=null,A=null,T=new qe(0,0,0),E=0,S=!1,b=null,C=null,L=null,U=null,F=null,Q.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ce,bindFramebuffer:W,drawBuffers:ee,useProgram:xe,setBlending:K,setMaterial:oe,setFlipSided:le,setCullFace:Se,setLineWidth:I,setPolygonOffset:Ee,setScissorTest:be,activeTexture:ze,bindTexture:Me,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Be,texImage3D:pe,updateUBOMapping:ye,uniformBlockBinding:Ae,texStorage2D:_e,texStorage3D:Te,texSubImage2D:se,texSubImage3D:ue,compressedTexSubImage2D:k,compressedTexSubImage3D:re,scissor:ve,viewport:me,reset:Je}}function d2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return d?new OffscreenCanvas(D,w):Bs("canvas")}function v(D,w,X){let se=1;const ue=Me(D);if((ue.width>X||ue.height>X)&&(se=X/Math.max(ue.width,ue.height)),se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const k=Math.floor(se*ue.width),re=Math.floor(se*ue.height);h===void 0&&(h=g(k,re));const _e=w?g(k,re):h;return _e.width=k,_e.height=re,_e.getContext("2d").drawImage(D,0,0,k,re),Ke("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+k+"x"+re+")."),_e}else return"data"in D&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(D,w,X,se,ue=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let k=w;if(w===i.RED&&(X===i.FLOAT&&(k=i.R32F),X===i.HALF_FLOAT&&(k=i.R16F),X===i.UNSIGNED_BYTE&&(k=i.R8)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(k=i.R8UI),X===i.UNSIGNED_SHORT&&(k=i.R16UI),X===i.UNSIGNED_INT&&(k=i.R32UI),X===i.BYTE&&(k=i.R8I),X===i.SHORT&&(k=i.R16I),X===i.INT&&(k=i.R32I)),w===i.RG&&(X===i.FLOAT&&(k=i.RG32F),X===i.HALF_FLOAT&&(k=i.RG16F),X===i.UNSIGNED_BYTE&&(k=i.RG8)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(k=i.RG8UI),X===i.UNSIGNED_SHORT&&(k=i.RG16UI),X===i.UNSIGNED_INT&&(k=i.RG32UI),X===i.BYTE&&(k=i.RG8I),X===i.SHORT&&(k=i.RG16I),X===i.INT&&(k=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(k=i.RGB8UI),X===i.UNSIGNED_SHORT&&(k=i.RGB16UI),X===i.UNSIGNED_INT&&(k=i.RGB32UI),X===i.BYTE&&(k=i.RGB8I),X===i.SHORT&&(k=i.RGB16I),X===i.INT&&(k=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),X===i.UNSIGNED_INT&&(k=i.RGBA32UI),X===i.BYTE&&(k=i.RGBA8I),X===i.SHORT&&(k=i.RGBA16I),X===i.INT&&(k=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),w===i.RGBA){const re=ue?Br:ct.getTransfer(se);X===i.FLOAT&&(k=i.RGBA32F),X===i.HALF_FLOAT&&(k=i.RGBA16F),X===i.UNSIGNED_BYTE&&(k=re===pt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function _(D,w){let X;return D?w===null||w===Ln||w===ks?X=i.DEPTH24_STENCIL8:w===xn?X=i.DEPTH32F_STENCIL8:w===Os&&(X=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ln||w===ks?X=i.DEPTH_COMPONENT24:w===xn?X=i.DEPTH_COMPONENT32F:w===Os&&(X=i.DEPTH_COMPONENT16),X}function y(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ft&&D.minFilter!==Rt?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function A(D){const w=D.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&u.delete(w)}function T(D){const w=D.target;w.removeEventListener("dispose",T),b(w)}function E(D){const w=n.get(D);if(w.__webglInit===void 0)return;const X=D.source,se=f.get(X);if(se){const ue=se[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&S(D),Object.keys(se).length===0&&f.delete(X)}n.remove(D)}function S(D){const w=n.get(D);i.deleteTexture(w.__webglTexture);const X=D.source,se=f.get(X);delete se[w.__cacheKey],o.memory.textures--}function b(D){const w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let ue=0;ue<w.__webglFramebuffer[se].length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[se][ue]);else i.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)i.deleteFramebuffer(w.__webglFramebuffer[se]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=D.textures;for(let se=0,ue=X.length;se<ue;se++){const k=n.get(X[se]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(X[se])}n.remove(D)}let C=0;function L(){C=0}function U(){const D=C;return D>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function F(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function P(D,w){const X=n.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){const se=D.image;if(se===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{z(X,D,w);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function N(D,w){const X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){z(X,D,w);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function V(D,w){const X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){z(X,D,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function Y(D,w){const X=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&X.__version!==D.version){J(X,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}const Z={[kr]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},H={[Ft]:i.NEAREST,[Dh]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},B={[Uh]:i.NEVER,[zh]:i.ALWAYS,[Fh]:i.LESS,[Qa]:i.LEQUAL,[Oh]:i.EQUAL,[ec]:i.GEQUAL,[kh]:i.GREATER,[Bh]:i.NOTEQUAL};function O(D,w){if(w.type===xn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Rt||w.magFilter===Qr||w.magFilter===Qs||w.magFilter===Vn||w.minFilter===Rt||w.minFilter===Qr||w.minFilter===Qs||w.minFilter===Vn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Z[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Z[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Z[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,H[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,H[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,B[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ft||w.minFilter!==Qs&&w.minFilter!==Vn||w.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Q(D,w){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",A));const se=w.source;let ue=f.get(se);ue===void 0&&(ue={},f.set(se,ue));const k=F(w);if(k!==D.__cacheKey){ue[k]===void 0&&(ue[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ue[k].usedTimes++;const re=ue[D.__cacheKey];re!==void 0&&(ue[D.__cacheKey].usedTimes--,re.usedTimes===0&&S(w)),D.__cacheKey=k,D.__webglTexture=ue[k].texture}return X}function we(D,w,X){return Math.floor(Math.floor(D/X)/w)}function ge(D,w,X,se){const k=D.updateRanges;if(k.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,se,w.data);else{k.sort((pe,ve)=>pe.start-ve.start);let re=0;for(let pe=1;pe<k.length;pe++){const ve=k[re],me=k[pe],ye=ve.start+ve.count,Ae=we(me.start,w.width,4),Je=we(ve.start,w.width,4);me.start<=ye+1&&Ae===Je&&we(me.start+me.count-1,w.width,4)===Ae?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++re,k[re]=me)}k.length=re+1;const _e=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let pe=0,ve=k.length;pe<ve;pe++){const me=k[pe],ye=Math.floor(me.start/4),Ae=Math.ceil(me.count/4),Je=ye%w.width,q=Math.floor(ye/w.width),Ne=Ae,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,q),t.texSubImage2D(i.TEXTURE_2D,0,Je,q,Ne,Ce,X,se,w.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function z(D,w,X){let se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=i.TEXTURE_3D);const ue=Q(D,w),k=w.source;t.bindTexture(se,D.__webglTexture,i.TEXTURE0+X);const re=n.get(k);if(k.version!==re.__version||ue===!0){t.activeTexture(i.TEXTURE0+X);const _e=ct.getPrimaries(ct.workingColorSpace),Te=w.colorSpace===hn?null:ct.getPrimaries(w.colorSpace),Be=w.colorSpace===hn||_e===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let pe=v(w.image,!1,s.maxTextureSize);pe=ze(w,pe);const ve=r.convert(w.format,w.colorSpace),me=r.convert(w.type);let ye=x(w.internalFormat,ve,me,w.colorSpace,w.isVideoTexture);O(se,w);let Ae;const Je=w.mipmaps,q=w.isVideoTexture!==!0,Ne=re.__version===void 0||ue===!0,Ce=k.dataReady,Ie=y(w,pe);if(w.isDepthTexture)ye=_(w.format===xi,w.type),Ne&&(q?t.texStorage2D(i.TEXTURE_2D,1,ye,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ye,pe.width,pe.height,0,ve,me,null));else if(w.isDataTexture)if(Je.length>0){q&&Ne&&t.texStorage2D(i.TEXTURE_2D,Ie,ye,Je[0].width,Je[0].height);for(let ae=0,de=Je.length;ae<de;ae++)Ae=Je[ae],q?Ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ae.width,Ae.height,ve,me,Ae.data):t.texImage2D(i.TEXTURE_2D,ae,ye,Ae.width,Ae.height,0,ve,me,Ae.data);w.generateMipmaps=!1}else q?(Ne&&t.texStorage2D(i.TEXTURE_2D,Ie,ye,pe.width,pe.height),Ce&&ge(w,pe,ve,me)):t.texImage2D(i.TEXTURE_2D,0,ye,pe.width,pe.height,0,ve,me,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){q&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ye,Je[0].width,Je[0].height,pe.depth);for(let ae=0,de=Je.length;ae<de;ae++)if(Ae=Je[ae],w.format!==Sn)if(ve!==null)if(q){if(Ce)if(w.layerUpdates.size>0){const Pe=il(Ae.width,Ae.height,w.format,w.type);for(const je of w.layerUpdates){const dt=Ae.data.subarray(je*Pe/Ae.data.BYTES_PER_ELEMENT,(je+1)*Pe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,je,Ae.width,Ae.height,1,ve,dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ae.width,Ae.height,pe.depth,ve,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,ye,Ae.width,Ae.height,pe.depth,0,Ae.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ae.width,Ae.height,pe.depth,ve,me,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,ye,Ae.width,Ae.height,pe.depth,0,ve,me,Ae.data)}else{q&&Ne&&t.texStorage2D(i.TEXTURE_2D,Ie,ye,Je[0].width,Je[0].height);for(let ae=0,de=Je.length;ae<de;ae++)Ae=Je[ae],w.format!==Sn?ve!==null?q?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Ae.width,Ae.height,ve,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,ye,Ae.width,Ae.height,0,Ae.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ae.width,Ae.height,ve,me,Ae.data):t.texImage2D(i.TEXTURE_2D,ae,ye,Ae.width,Ae.height,0,ve,me,Ae.data)}else if(w.isDataArrayTexture)if(q){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ye,pe.width,pe.height,pe.depth),Ce)if(w.layerUpdates.size>0){const ae=il(pe.width,pe.height,w.format,w.type);for(const de of w.layerUpdates){const Pe=pe.data.subarray(de*ae/pe.data.BYTES_PER_ELEMENT,(de+1)*ae/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,pe.width,pe.height,1,ve,me,Pe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ve,me,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,pe.width,pe.height,pe.depth,0,ve,me,pe.data);else if(w.isData3DTexture)q?(Ne&&t.texStorage3D(i.TEXTURE_3D,Ie,ye,pe.width,pe.height,pe.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ve,me,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ye,pe.width,pe.height,pe.depth,0,ve,me,pe.data);else if(w.isFramebufferTexture){if(Ne)if(q)t.texStorage2D(i.TEXTURE_2D,Ie,ye,pe.width,pe.height);else{let ae=pe.width,de=pe.height;for(let Pe=0;Pe<Ie;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,ye,ae,de,0,ve,me,null),ae>>=1,de>>=1}}else if(Je.length>0){if(q&&Ne){const ae=Me(Je[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ye,ae.width,ae.height)}for(let ae=0,de=Je.length;ae<de;ae++)Ae=Je[ae],q?Ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ve,me,Ae):t.texImage2D(i.TEXTURE_2D,ae,ye,ve,me,Ae);w.generateMipmaps=!1}else if(q){if(Ne){const ae=Me(pe);t.texStorage2D(i.TEXTURE_2D,Ie,ye,ae.width,ae.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,me,pe)}else t.texImage2D(i.TEXTURE_2D,0,ye,ve,me,pe);m(w)&&p(se),re.__version=k.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function J(D,w,X){if(w.image.length!==6)return;const se=Q(D,w),ue=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+X);const k=n.get(ue);if(ue.version!==k.__version||se===!0){t.activeTexture(i.TEXTURE0+X);const re=ct.getPrimaries(ct.workingColorSpace),_e=w.colorSpace===hn?null:ct.getPrimaries(w.colorSpace),Te=w.colorSpace===hn||re===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Be=w.isCompressedTexture||w.image[0].isCompressedTexture,pe=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let de=0;de<6;de++)!Be&&!pe?ve[de]=v(w.image[de],!0,s.maxCubemapSize):ve[de]=pe?w.image[de].image:w.image[de],ve[de]=ze(w,ve[de]);const me=ve[0],ye=r.convert(w.format,w.colorSpace),Ae=r.convert(w.type),Je=x(w.internalFormat,ye,Ae,w.colorSpace),q=w.isVideoTexture!==!0,Ne=k.__version===void 0||se===!0,Ce=ue.dataReady;let Ie=y(w,me);O(i.TEXTURE_CUBE_MAP,w);let ae;if(Be){q&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Je,me.width,me.height);for(let de=0;de<6;de++){ae=ve[de].mipmaps;for(let Pe=0;Pe<ae.length;Pe++){const je=ae[Pe];w.format!==Sn?ye!==null?q?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,0,0,je.width,je.height,ye,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,Je,je.width,je.height,0,je.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,0,0,je.width,je.height,ye,Ae,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,Je,je.width,je.height,0,ye,Ae,je.data)}}}else{if(ae=w.mipmaps,q&&Ne){ae.length>0&&Ie++;const de=Me(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Je,de.width,de.height)}for(let de=0;de<6;de++)if(pe){q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ve[de].width,ve[de].height,ye,Ae,ve[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Je,ve[de].width,ve[de].height,0,ye,Ae,ve[de].data);for(let Pe=0;Pe<ae.length;Pe++){const dt=ae[Pe].image[de].image;q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,0,0,dt.width,dt.height,ye,Ae,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,Je,dt.width,dt.height,0,ye,Ae,dt.data)}}else{q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ye,Ae,ve[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Je,ye,Ae,ve[de]);for(let Pe=0;Pe<ae.length;Pe++){const je=ae[Pe];q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,0,0,ye,Ae,je.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,Je,ye,Ae,je.image[de])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),k.__version=ue.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ce(D,w,X,se,ue,k){const re=r.convert(X.format,X.colorSpace),_e=r.convert(X.type),Te=x(X.internalFormat,re,_e,X.colorSpace),Be=n.get(w),pe=n.get(X);if(pe.__renderTarget=w,!Be.__hasExternalTextures){const ve=Math.max(1,w.width>>k),me=Math.max(1,w.height>>k);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,k,Te,ve,me,w.depth,0,re,_e,null):t.texImage2D(ue,k,Te,ve,me,0,re,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ue,pe.__webglTexture,0,I(w)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ue,pe.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(D,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){const se=w.depthTexture,ue=se&&se.isDepthTexture?se.type:null,k=_(w.stencilBuffer,ue),re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(w),k,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(w),k,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,k,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,D)}else{const se=w.textures;for(let ue=0;ue<se.length;ue++){const k=se[ue],re=r.convert(k.format,k.colorSpace),_e=r.convert(k.type),Te=x(k.internalFormat,re,_e,k.colorSpace);Ee(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(w),Te,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(w),Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(D,w,X){const se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=n.get(w.depthTexture);if(ue.__renderTarget=w,(!ue.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),se){if(ue.__webglInit===void 0&&(ue.__webglInit=!0,w.depthTexture.addEventListener("dispose",A)),ue.__webglTexture===void 0){ue.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),O(i.TEXTURE_CUBE_MAP,w.depthTexture);const Be=r.convert(w.depthTexture.format),pe=r.convert(w.depthTexture.type);let ve;w.depthTexture.format===Xn?ve=i.DEPTH_COMPONENT24:w.depthTexture.format===xi&&(ve=i.DEPTH24_STENCIL8);for(let me=0;me<6;me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ve,w.width,w.height,0,Be,pe,null)}}else P(w.depthTexture,0);const k=ue.__webglTexture,re=I(w),_e=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Te=w.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xn)Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,_e,k,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Te,_e,k,0);else if(w.depthTexture.format===xi)Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,_e,k,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Te,_e,k,0);else throw new Error("Unknown depthTexture format")}function xe(D){const w=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const se=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){const ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",ue)};se.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=se}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let se=0;se<6;se++)ee(w.__webglFramebuffer[se],D,se);else{const se=D.texture.mipmaps;se&&se.length>0?ee(w.__webglFramebuffer[0],D,0):ee(w.__webglFramebuffer,D,0)}else if(X){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=i.createRenderbuffer(),W(w.__webglDepthbuffer[se],D,!1);else{const ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=w.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,k)}}else{const se=D.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),W(w.__webglDepthbuffer,D,!1);else{const ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,k)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(D,w,X){const se=n.get(D);w!==void 0&&ce(se.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&xe(D)}function De(D){const w=D.texture,X=n.get(D),se=n.get(w);D.addEventListener("dispose",T);const ue=D.textures,k=D.isWebGLCubeRenderTarget===!0,re=ue.length>1;if(re||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=w.version,o.memory.textures++),k){X.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[_e]=[];for(let Te=0;Te<w.mipmaps.length;Te++)X.__webglFramebuffer[_e][Te]=i.createFramebuffer()}else X.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)X.__webglFramebuffer[_e]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(re)for(let _e=0,Te=ue.length;_e<Te;_e++){const Be=n.get(ue[_e]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ee(D)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _e=0;_e<ue.length;_e++){const Te=ue[_e];X.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[_e]);const Be=r.convert(Te.format,Te.colorSpace),pe=r.convert(Te.type),ve=x(Te.internalFormat,Be,pe,Te.colorSpace,D.isXRRenderTarget===!0),me=I(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ve,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,X.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),W(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),O(i.TEXTURE_CUBE_MAP,w);for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)ce(X.__webglFramebuffer[_e][Te],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Te);else ce(X.__webglFramebuffer[_e],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let _e=0,Te=ue.length;_e<Te;_e++){const Be=ue[_e],pe=n.get(Be);let ve=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,pe.__webglTexture),O(ve,Be),ce(X.__webglFramebuffer,D,Be,i.COLOR_ATTACHMENT0+_e,ve,0),m(Be)&&p(ve)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_e=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,se.__webglTexture),O(_e,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)ce(X.__webglFramebuffer[Te],D,w,i.COLOR_ATTACHMENT0,_e,Te);else ce(X.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,_e,0);m(w)&&p(_e),t.unbindTexture()}D.depthBuffer&&xe(D)}function K(D){const w=D.textures;for(let X=0,se=w.length;X<se;X++){const ue=w[X];if(m(ue)){const k=M(D),re=n.get(ue).__webglTexture;t.bindTexture(k,re),p(k),t.unbindTexture()}}}const oe=[],le=[];function Se(D){if(D.samples>0){if(Ee(D)===!1){const w=D.textures,X=D.width,se=D.height;let ue=i.COLOR_BUFFER_BIT;const k=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(D),_e=w.length>1;if(_e)for(let Be=0;Be<w.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);const Te=D.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Be=0;Be<w.length;Be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[Be]);const pe=n.get(w[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,X,se,0,0,X,se,ue,i.NEAREST),c===!0&&(oe.length=0,le.length=0,oe.push(i.COLOR_ATTACHMENT0+Be),D.depthBuffer&&D.resolveDepthBuffer===!1&&(oe.push(k),le.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Be=0;Be<w.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,re.__webglColorRenderbuffer[Be]);const pe=n.get(w[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function I(D){return Math.min(s.maxSamples,D.samples)}function Ee(D){const w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function be(D){const w=o.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function ze(D,w){const X=D.colorSpace,se=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Ai&&X!==hn&&(ct.getTransfer(X)===pt?(se!==Sn||ue!==sn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",X)),w}function Me(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=P,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=Y,this.rebindTextures=ke,this.setupRenderTarget=De,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function f2(i,e){function t(n,s=hn){let r;const o=ct.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===fu)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===gu)return i.ALPHA;if(n===vu)return i.RGB;if(n===Sn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Dr||n===Ir)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===na||n===ia||n===sa||n===ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oa||n===aa||n===ca||n===la||n===ua||n===ha||n===da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oa||n===aa)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ca)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===la)return r.COMPRESSED_R11_EAC;if(n===ua)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===da)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fa||n===pa||n===ma||n===ga||n===va||n===_a||n===xa||n===Sa||n===ya||n===Ma||n===Aa||n===ba||n===wa||n===Ta)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ya)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Ca||n===Ra)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===La||n===Da||n===Ia)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const p2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m2=`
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

}`;class g2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Pu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kt({vertexShader:p2,fragmentShader:m2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v2 extends wi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new g2,p={},M=t.getContextAttributes();let x=null,_=null;const y=[],A=[],T=new fe;let E=null;const S=new nn;S.viewport=new St;const b=new nn;b.viewport=new St;const C=[S,b],L=new Tf;let U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let J=y[z];return J===void 0&&(J=new yo,y[z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(z){let J=y[z];return J===void 0&&(J=new yo,y[z]=J),J.getGripSpace()},this.getHand=function(z){let J=y[z];return J===void 0&&(J=new yo,y[z]=J),J.getHandSpace()};function P(z){const J=A.indexOf(z.inputSource);if(J===-1)return;const ce=y[J];ce!==void 0&&(ce.update(z.inputSource,z.frame,l||o),ce.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let z=0;z<y.length;z++){const J=A[z];J!==null&&(A[z]=null,y[z].disconnect(J))}U=null,F=null,m.reset();for(const z in p)delete p[z];e.setRenderTarget(x),d=null,f=null,h=null,s=null,_=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,W=null,ee=null;M.depth&&(ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?xi:Xn,W=M.stencil?ks:Ln);const xe={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new yn(f.textureWidth,f.textureHeight,{format:Sn,type:sn,depthTexture:new Hs(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new yn(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(z){for(let J=0;J<z.removed.length;J++){const ce=z.removed[J],W=A.indexOf(ce);W>=0&&(A[W]=null,y[W].disconnect(ce))}for(let J=0;J<z.added.length;J++){const ce=z.added[J];let W=A.indexOf(ce);if(W===-1){for(let xe=0;xe<y.length;xe++)if(xe>=A.length){A.push(ce),W=xe;break}else if(A[xe]===null){A[xe]=ce,W=xe;break}if(W===-1)break}const ee=y[W];ee&&ee.connect(ce)}}const Y=new G,Z=new G;function H(z,J,ce){Y.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(ce.matrixWorld);const W=Y.distanceTo(Z),ee=J.projectionMatrix.elements,xe=ce.projectionMatrix.elements,ke=ee[14]/(ee[10]-1),De=ee[14]/(ee[10]+1),K=(ee[9]+1)/ee[5],oe=(ee[9]-1)/ee[5],le=(ee[8]-1)/ee[0],Se=(xe[8]+1)/xe[0],I=ke*le,Ee=ke*Se,be=W/(-le+Se),ze=be*-le;if(J.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ze),z.translateZ(be),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ee[10]===-1)z.projectionMatrix.copy(J.projectionMatrix),z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Me=ke+be,D=De+be,w=I-ze,X=Ee+(W-ze),se=K*De/D*Me,ue=oe*De/D*Me;z.projectionMatrix.makePerspective(w,X,se,ue,Me,D),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function B(z,J){J===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(J.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let J=z.near,ce=z.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),L.near=b.near=S.near=J,L.far=b.far=S.far=ce,(U!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,F=L.far),L.layers.mask=z.layers.mask|6,S.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;const W=z.parent,ee=L.cameras;B(L,W);for(let xe=0;xe<ee.length;xe++)B(ee[xe],W);ee.length===2?H(L,S,b):L.projectionMatrix.copy(S.projectionMatrix),O(z,L,W)};function O(z,J,ce){ce===null?z.matrix.copy(J.matrixWorld):(z.matrix.copy(ce.matrixWorld),z.matrix.invert(),z.matrix.multiply(J.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(J.projectionMatrix),z.projectionMatrixInverse.copy(J.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Vs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(z){return p[z]};let Q=null;function we(z,J){if(u=J.getViewerPose(l||o),g=J,u!==null){const ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let W=!1;ce.length!==L.cameras.length&&(L.cameras.length=0,W=!0);for(let De=0;De<ce.length;De++){const K=ce[De];let oe=null;if(d!==null)oe=d.getViewport(K);else{const Se=h.getViewSubImage(f,K);oe=Se.viewport,De===0&&(e.setRenderTargetTextures(_,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(_))}let le=C[De];le===void 0&&(le=new nn,le.layers.enable(De),le.viewport=new St,C[De]=le),le.matrix.fromArray(K.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(K.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(oe.x,oe.y,oe.width,oe.height),De===0&&(L.matrix.copy(le.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),W===!0&&L.cameras.push(le)}const ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const De=h.getDepthInformation(ce[0]);De&&De.isValid&&De.texture&&m.init(De,s.renderState)}if(ee&&ee.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let De=0;De<ce.length;De++){const K=ce[De].camera;if(K){let oe=p[K];oe||(oe=new Pu,p[K]=oe);const le=h.getCameraImage(K);oe.sourceTexture=le}}}}for(let ce=0;ce<y.length;ce++){const W=A[ce],ee=y[ce];W!==null&&ee!==void 0&&ee.update(W,J,l||o)}Q&&Q(z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const ge=new Vu;ge.setAnimationLoop(we),this.setAnimationLoop=function(z){Q=z},this.dispose=function(){}}}const fi=new fn,_2=new tt;function x2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),x=M.envMap,_=M.envMapRotation;x&&(m.envMap.value=x,fi.copy(_),fi.x*=-1,fi.y*=-1,fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(_2.makeRotationFromEuler(fi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function l(M,x){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",m));const y=x.program;n.updateUBOMapping(M,y);const A=e.render.frame;r[M.id]!==A&&(f(M),r[M.id]=A)}function u(M){const x=h();M.__bindingPointIndex=x;const _=i.createBuffer(),y=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=s[M.id],_=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,T=_.length;A<T;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,b=E.length;S<b;S++){const C=E[S];if(d(C,A,S,y)===!0){const L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let P=0;P<U.length;P++){const N=U[P],V=v(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,L+F,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,x,_,y){const A=M.value,T=x+"_"+_;if(y[T]===void 0)return typeof A=="number"||typeof A=="boolean"?y[T]=A:y[T]=A.clone(),!0;{const E=y[T];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return y[T]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(M){const x=M.uniforms;let _=0;const y=16;for(let T=0,E=x.length;T<E;T++){const S=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,C=S.length;b<C;b++){const L=S[b],U=Array.isArray(L.value)?L.value:[L.value];for(let F=0,P=U.length;F<P;F++){const N=U[F],V=v(N),Y=_%y,Z=Y%V.boundary,H=Y+Z;_+=Z,H!==0&&y-H<V.storage&&(_+=y-H),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=V.storage}}}const A=_%y;return A>0&&(_+=y-A),M.__size=_,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}const y2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let An=null;function M2(){return An===null&&(An=new js(y2,16,16,ns,Dn),An.name="DFG_LUT",An.minFilter=Rt,An.magFilter=Rt,An.wrapS=zn,An.wrapT=zn,An.generateMipmaps=!1,An.needsUpdate=!0),An}class A2{constructor(e={}){const{canvas:t=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=d,m=new Set([$a,Ja,Ka]),p=new Set([sn,Ln,Os,ks,Ya,Za]),M=new Uint32Array(4),x=new Int32Array(4);let _=null,y=null;const A=[],T=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let b=!1;this._outputColorSpace=Ut;let C=0,L=0,U=null,F=-1,P=null;const N=new St,V=new St;let Y=null;const Z=new qe(0);let H=0,B=t.width,O=t.height,Q=1,we=null,ge=null;const z=new St(0,0,B,O),J=new St(0,0,B,O);let ce=!1;const W=new sc;let ee=!1,xe=!1;const ke=new tt,De=new G,K=new St,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Se(){return U===null?Q:1}let I=n;function Ee(R,j){return t.getContext(R,j)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",ut,!1),I===null){const j="webgl2";if(I=Ee(j,R),I===null)throw Ee(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw ot("WebGLRenderer: "+R.message),R}let be,ze,Me,D,w,X,se,ue,k,re,_e,Te,Be,pe,ve,me,ye,Ae,Je,q,Ne,Ce,Ie,ae;function de(){be=new Mm(I),be.init(),Ce=new f2(I,be),ze=new fm(I,be,e,Ce),Me=new h2(I,be),ze.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),D=new wm(I),w=new K0,X=new d2(I,be,Me,w,ze,Ce,D),se=new mm(S),ue=new ym(S),k=new Rf(I),Ie=new hm(I,k),re=new Am(I,k,D,Ie),_e=new Em(I,re,k,D),Je=new Tm(I,ze,X),me=new pm(w),Te=new j0(S,se,ue,be,ze,Ie,me),Be=new x2(S,w),pe=new $0,ve=new s2(be),Ae=new um(S,se,ue,Me,_e,g,c),ye=new l2(S,_e,ze),ae=new S2(I,D,ze,Me),q=new dm(I,be,D),Ne=new bm(I,be,D),D.programs=Te.programs,S.capabilities=ze,S.extensions=be,S.properties=w,S.renderLists=pe,S.shadowMap=ye,S.state=Me,S.info=D}de(),v!==sn&&(E=new Rm(v,t.width,t.height,s,r));const Pe=new v2(S,I);this.xr=Pe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(B,O,!1))},this.getSize=function(R){return R.set(B,O)},this.setSize=function(R,j,ie=!0){if(Pe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,O=j,t.width=Math.floor(R*Q),t.height=Math.floor(j*Q),ie===!0&&(t.style.width=R+"px",t.style.height=j+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(B*Q,O*Q).floor()},this.setDrawingBufferSize=function(R,j,ie){B=R,O=j,Q=ie,t.width=Math.floor(R*ie),t.height=Math.floor(j*ie),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(v===sn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,j,ie,ne){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,j,ie,ne),Me.viewport(N.copy(z).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,j,ie,ne){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,j,ie,ne),Me.scissor(V.copy(J).multiplyScalar(Q).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(R){Me.setScissorTest(ce=R)},this.setOpaqueSort=function(R){we=R},this.setTransparentSort=function(R){ge=R},this.getClearColor=function(R){return R.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,ie=!0){let ne=0;if(R){let $=!1;if(U!==null){const Le=U.texture.format;$=m.has(Le)}if($){const Le=U.texture.type,Ue=p.has(Le),he=Ae.getClearColor(),Oe=Ae.getClearAlpha(),He=he.r,Ye=he.g,Xe=he.b;Ue?(M[0]=He,M[1]=Ye,M[2]=Xe,M[3]=Oe,I.clearBufferuiv(I.COLOR,0,M)):(x[0]=He,x[1]=Ye,x[2]=Xe,x[3]=Oe,I.clearBufferiv(I.COLOR,0,x))}else ne|=I.COLOR_BUFFER_BIT}j&&(ne|=I.DEPTH_BUFFER_BIT),ie&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),Ae.dispose(),pe.dispose(),ve.dispose(),w.dispose(),se.dispose(),ue.dispose(),_e.dispose(),Ie.dispose(),ae.dispose(),Te.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Ci),Pe.removeEventListener("sessionend",ri),We.stop()};function je(R){R.preventDefault(),Tc("WebGLRenderer: Context Lost."),b=!0}function dt(){Tc("WebGLRenderer: Context Restored."),b=!1;const R=D.autoReset,j=ye.enabled,ie=ye.autoUpdate,ne=ye.needsUpdate,$=ye.type;de(),D.autoReset=R,ye.enabled=j,ye.autoUpdate=ie,ye.needsUpdate=ne,ye.type=$}function ut(R){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){const j=R.target;j.removeEventListener("dispose",xt),Tt(j)}function Tt(R){$s(R),w.remove(R)}function $s(R){const j=w.get(R).programs;j!==void 0&&(j.forEach(function(ie){Te.releaseProgram(ie)}),R.isShaderMaterial&&Te.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,ie,ne,$,Le){j===null&&(j=oe);const Ue=$.isMesh&&$.matrixWorld.determinant()<0,he=Ve(R,j,ie,ne,$);Me.setMaterial(ne,Ue);let Oe=ie.index,He=1;if(ne.wireframe===!0){if(Oe=re.getWireframeAttribute(ie),Oe===void 0)return;He=2}const Ye=ie.drawRange,Xe=ie.attributes.position;let it=Ye.start*He,mt=(Ye.start+Ye.count)*He;Le!==null&&(it=Math.max(it,Le.start*He),mt=Math.min(mt,(Le.start+Le.count)*He)),Oe!==null?(it=Math.max(it,0),mt=Math.min(mt,Oe.count)):Xe!=null&&(it=Math.max(it,0),mt=Math.min(mt,Xe.count));const At=mt-it;if(At<0||At===1/0)return;Ie.setup($,ne,he,ie,Oe);let bt,vt=q;if(Oe!==null&&(bt=k.get(Oe),vt=Ne,vt.setIndex(bt)),$.isMesh)ne.wireframe===!0?(Me.setLineWidth(ne.wireframeLinewidth*Se()),vt.setMode(I.LINES)):vt.setMode(I.TRIANGLES);else if($.isLine){let Ze=ne.linewidth;Ze===void 0&&(Ze=1),Me.setLineWidth(Ze*Se()),$.isLineSegments?vt.setMode(I.LINES):$.isLineLoop?vt.setMode(I.LINE_LOOP):vt.setMode(I.LINE_STRIP)}else $.isPoints?vt.setMode(I.POINTS):$.isSprite&&vt.setMode(I.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)zs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))vt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ze=$._multiDrawStarts,ft=$._multiDrawCounts,ht=$._multiDrawCount,$t=Oe?k.get(Oe).bytesPerElement:1,Li=w.get(ne).currentProgram.getUniforms();for(let Qt=0;Qt<ht;Qt++)Li.setValue(I,"_gl_DrawID",Qt),vt.render(Ze[Qt]/$t,ft[Qt])}else if($.isInstancedMesh)vt.renderInstances(it,At,$.count);else if(ie.isInstancedBufferGeometry){const Ze=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ft=Math.min(ie.instanceCount,Ze);vt.renderInstances(it,At,ft)}else vt.render(it,At)};function cs(R,j,ie){R.transparent===!0&&R.side===un&&R.forceSinglePass===!1?(R.side=Xt,R.needsUpdate=!0,Nn(R,j,ie),R.side=ii,R.needsUpdate=!0,Nn(R,j,ie),R.side=un):Nn(R,j,ie)}this.compile=function(R,j,ie=null){ie===null&&(ie=R),y=ve.get(ie),y.init(j),T.push(y),ie.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==ie&&R.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ne=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Le=$.material;if(Le)if(Array.isArray(Le))for(let Ue=0;Ue<Le.length;Ue++){const he=Le[Ue];cs(he,ie,$),ne.add(he)}else cs(Le,ie,$),ne.add(Le)}),y=T.pop(),ne},this.compileAsync=function(R,j,ie=null){const ne=this.compile(R,j,ie);return new Promise($=>{function Le(){if(ne.forEach(function(Ue){w.get(Ue).currentProgram.isReady()&&ne.delete(Ue)}),ne.size===0){$(R);return}setTimeout(Le,10)}be.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Mn=null;function Jr(R){Mn&&Mn(R)}function Ci(){We.stop()}function ri(){We.start()}const We=new Vu;We.setAnimationLoop(Jr),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(R){Mn=R,Pe.setAnimationLoop(R),R===null?We.stop():We.start()},Pe.addEventListener("sessionstart",Ci),Pe.addEventListener("sessionend",ri),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;const ie=Pe.enabled===!0&&Pe.isPresenting===!0,ne=E!==null&&(U===null||ie)&&E.begin(S,U);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(j),j=Pe.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,j,U),y=ve.get(R,T.length),y.init(j),T.push(y),ke.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W.setFromProjectionMatrix(ke,En,j.reversedDepth),xe=this.localClippingEnabled,ee=me.init(this.clippingPlanes,xe),_=pe.get(R,A.length),_.init(),A.push(_),Pe.enabled===!0&&Pe.isPresenting===!0){const Ue=S.xr.getDepthSensingMesh();Ue!==null&&Ri(Ue,j,-1/0,S.sortObjects)}Ri(R,j,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(we,ge),le=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,le&&Ae.addToRenderList(_,R),this.info.render.frame++,ee===!0&&me.beginShadows();const $=y.state.shadowsArray;if(ye.render($,R,j),ee===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ne&&E.hasRenderPass())===!1){const Ue=_.opaque,he=_.transmissive;if(y.setupLights(),j.isArrayCamera){const Oe=j.cameras;if(he.length>0)for(let He=0,Ye=Oe.length;He<Ye;He++){const Xe=Oe[He];us(Ue,he,R,Xe)}le&&Ae.render(R);for(let He=0,Ye=Oe.length;He<Ye;He++){const Xe=Oe[He];ls(_,R,Xe,Xe.viewport)}}else he.length>0&&us(Ue,he,R,j),le&&Ae.render(R),ls(_,R,j)}U!==null&&L===0&&(X.updateMultisampleRenderTarget(U),X.updateRenderTargetMipmap(U)),ne&&E.end(S),R.isScene===!0&&R.onAfterRender(S,R,j),Ie.resetDefaultState(),F=-1,P=null,T.pop(),T.length>0?(y=T[T.length-1],ee===!0&&me.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?_=A[A.length-1]:_=null};function Ri(R,j,ie,ne){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){ne&&K.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ke);const Ue=_e.update(R),he=R.material;he.visible&&_.push(R,Ue,he,ie,K.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){const Ue=_e.update(R),he=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),K.copy(R.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),K.copy(Ue.boundingSphere.center)),K.applyMatrix4(R.matrixWorld).applyMatrix4(ke)),Array.isArray(he)){const Oe=Ue.groups;for(let He=0,Ye=Oe.length;He<Ye;He++){const Xe=Oe[He],it=he[Xe.materialIndex];it&&it.visible&&_.push(R,Ue,it,ie,K.z,Xe)}}else he.visible&&_.push(R,Ue,he,ie,K.z,null)}}const Le=R.children;for(let Ue=0,he=Le.length;Ue<he;Ue++)Ri(Le[Ue],j,ie,ne)}function ls(R,j,ie,ne){const{opaque:$,transmissive:Le,transparent:Ue}=R;y.setupLightsView(ie),ee===!0&&me.setGlobalState(S.clippingPlanes,ie),ne&&Me.viewport(N.copy(ne)),$.length>0&&Pi($,j,ie),Le.length>0&&Pi(Le,j,ie),Ue.length>0&&Pi(Ue,j,ie),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function us(R,j,ie,ne){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ne.id]===void 0){const it=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ne.id]=new yn(1,1,{generateMipmaps:!0,type:it?Dn:sn,minFilter:Vn,samples:ze.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Le=y.state.transmissionRenderTarget[ne.id],Ue=ne.viewport||N;Le.setSize(Ue.z*S.transmissionResolutionScale,Ue.w*S.transmissionResolutionScale);const he=S.getRenderTarget(),Oe=S.getActiveCubeFace(),He=S.getActiveMipmapLevel();S.setRenderTarget(Le),S.getClearColor(Z),H=S.getClearAlpha(),H<1&&S.setClearColor(16777215,.5),S.clear(),le&&Ae.render(ie);const Ye=S.toneMapping;S.toneMapping=Pn;const Xe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),y.setupLightsView(ne),ee===!0&&me.setGlobalState(S.clippingPlanes,ne),Pi(R,ie,ne),X.updateMultisampleRenderTarget(Le),X.updateRenderTargetMipmap(Le),be.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,At=j.length;mt<At;mt++){const bt=j[mt],{object:vt,geometry:Ze,material:ft,group:ht}=bt;if(ft.side===un&&vt.layers.test(ne.layers)){const $t=ft.side;ft.side=Xt,ft.needsUpdate=!0,oi(vt,ie,ne,Ze,ft,ht),ft.side=$t,ft.needsUpdate=!0,it=!0}}it===!0&&(X.updateMultisampleRenderTarget(Le),X.updateRenderTargetMipmap(Le))}S.setRenderTarget(he,Oe,He),S.setClearColor(Z,H),Xe!==void 0&&(ne.viewport=Xe),S.toneMapping=Ye}function Pi(R,j,ie){const ne=j.isScene===!0?j.overrideMaterial:null;for(let $=0,Le=R.length;$<Le;$++){const Ue=R[$],{object:he,geometry:Oe,group:He}=Ue;let Ye=Ue.material;Ye.allowOverride===!0&&ne!==null&&(Ye=ne),he.layers.test(ie.layers)&&oi(he,j,ie,Oe,Ye,He)}}function oi(R,j,ie,ne,$,Le){R.onBeforeRender(S,j,ie,ne,$,Le),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(S,j,ie,ne,R,Le),$.transparent===!0&&$.side===un&&$.forceSinglePass===!1?($.side=Xt,$.needsUpdate=!0,S.renderBufferDirect(ie,j,ne,$,R,Le),$.side=ii,$.needsUpdate=!0,S.renderBufferDirect(ie,j,ne,$,R,Le),$.side=un):S.renderBufferDirect(ie,j,ne,$,R,Le),R.onAfterRender(S,j,ie,ne,$,Le)}function Nn(R,j,ie){j.isScene!==!0&&(j=oe);const ne=w.get(R),$=y.state.lights,Le=y.state.shadowsArray,Ue=$.state.version,he=Te.getParameters(R,$.state,Le,j,ie),Oe=Te.getProgramCacheKey(he);let He=ne.programs;ne.environment=R.isMeshStandardMaterial?j.environment:null,ne.fog=j.fog,ne.envMap=(R.isMeshStandardMaterial?ue:se).get(R.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,He===void 0&&(R.addEventListener("dispose",xt),He=new Map,ne.programs=He);let Ye=He.get(Oe);if(Ye!==void 0){if(ne.currentProgram===Ye&&ne.lightsStateVersion===Ue)return Re(R,he),Ye}else he.uniforms=Te.getUniforms(R),R.onBeforeCompile(he,S),Ye=Te.acquireProgram(he,Oe),He.set(Oe,Ye),ne.uniforms=he.uniforms;const Xe=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=me.uniform),Re(R,he),ne.needsLights=Ge(R),ne.lightsStateVersion=Ue,ne.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.lightProbe.value=$.state.probe,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.directionalShadowMap.value=$.state.directionalShadowMap,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotShadowMap.value=$.state.spotShadowMap,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMap.value=$.state.pointShadowMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),ne.currentProgram=Ye,ne.uniformsList=null,Ye}function te(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Nr.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Re(R,j){const ie=w.get(R);ie.outputColorSpace=j.outputColorSpace,ie.batching=j.batching,ie.batchingColor=j.batchingColor,ie.instancing=j.instancing,ie.instancingColor=j.instancingColor,ie.instancingMorph=j.instancingMorph,ie.skinning=j.skinning,ie.morphTargets=j.morphTargets,ie.morphNormals=j.morphNormals,ie.morphColors=j.morphColors,ie.morphTargetsCount=j.morphTargetsCount,ie.numClippingPlanes=j.numClippingPlanes,ie.numIntersection=j.numClipIntersection,ie.vertexAlphas=j.vertexAlphas,ie.vertexTangents=j.vertexTangents,ie.toneMapping=j.toneMapping}function Ve(R,j,ie,ne,$){j.isScene!==!0&&(j=oe),X.resetTextureUnits();const Le=j.fog,Ue=ne.isMeshStandardMaterial?j.environment:null,he=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ai,Oe=(ne.isMeshStandardMaterial?ue:se).get(ne.envMap||Ue),He=ne.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ye=!!ie.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Xe=!!ie.morphAttributes.position,it=!!ie.morphAttributes.normal,mt=!!ie.morphAttributes.color;let At=Pn;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(At=S.toneMapping);const bt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,vt=bt!==void 0?bt.length:0,Ze=w.get(ne),ft=y.state.lights;if(ee===!0&&(xe===!0||R!==P)){const Ht=R===P&&ne.id===F;me.setState(ne,R,Ht)}let ht=!1;ne.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==ft.state.version||Ze.outputColorSpace!==he||$.isBatchedMesh&&Ze.batching===!1||!$.isBatchedMesh&&Ze.batching===!0||$.isBatchedMesh&&Ze.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ze.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ze.instancing===!1||!$.isInstancedMesh&&Ze.instancing===!0||$.isSkinnedMesh&&Ze.skinning===!1||!$.isSkinnedMesh&&Ze.skinning===!0||$.isInstancedMesh&&Ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ze.instancingMorph===!1&&$.morphTexture!==null||Ze.envMap!==Oe||ne.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==me.numPlanes||Ze.numIntersection!==me.numIntersection)||Ze.vertexAlphas!==He||Ze.vertexTangents!==Ye||Ze.morphTargets!==Xe||Ze.morphNormals!==it||Ze.morphColors!==mt||Ze.toneMapping!==At||Ze.morphTargetsCount!==vt)&&(ht=!0):(ht=!0,Ze.__version=ne.version);let $t=Ze.currentProgram;ht===!0&&($t=Nn(ne,j,$));let Li=!1,Qt=!1,hs=!1;const _t=$t.getUniforms(),Yt=Ze.uniforms;if(Me.useProgram($t.program)&&(Li=!0,Qt=!0,hs=!0),ne.id!==F&&(F=ne.id,Qt=!0),Li||P!==R){Me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_t.setValue(I,"projectionMatrix",R.projectionMatrix),_t.setValue(I,"viewMatrix",R.matrixWorldInverse);const Zt=_t.map.cameraPosition;Zt!==void 0&&Zt.setValue(I,De.setFromMatrixPosition(R.matrixWorld)),ze.logarithmicDepthBuffer&&_t.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&_t.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),P!==R&&(P=R,Qt=!0,hs=!0)}if(Ze.needsLights&&(ft.state.directionalShadowMap.length>0&&_t.setValue(I,"directionalShadowMap",ft.state.directionalShadowMap,X),ft.state.spotShadowMap.length>0&&_t.setValue(I,"spotShadowMap",ft.state.spotShadowMap,X),ft.state.pointShadowMap.length>0&&_t.setValue(I,"pointShadowMap",ft.state.pointShadowMap,X)),$.isSkinnedMesh){_t.setOptional(I,$,"bindMatrix"),_t.setOptional(I,$,"bindMatrixInverse");const Ht=$.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),_t.setValue(I,"boneTexture",Ht.boneTexture,X))}$.isBatchedMesh&&(_t.setOptional(I,$,"batchingTexture"),_t.setValue(I,"batchingTexture",$._matricesTexture,X),_t.setOptional(I,$,"batchingIdTexture"),_t.setValue(I,"batchingIdTexture",$._indirectTexture,X),_t.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&_t.setValue(I,"batchingColorTexture",$._colorsTexture,X));const an=ie.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Je.update($,ie,$t),(Qt||Ze.receiveShadow!==$.receiveShadow)&&(Ze.receiveShadow=$.receiveShadow,_t.setValue(I,"receiveShadow",$.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Yt.envMap.value=Oe,Yt.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&j.environment!==null&&(Yt.envMapIntensity.value=j.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=M2()),Qt&&(_t.setValue(I,"toneMappingExposure",S.toneMappingExposure),Ze.needsLights&&at(Yt,hs),Le&&ne.fog===!0&&Be.refreshFogUniforms(Yt,Le),Be.refreshMaterialUniforms(Yt,ne,Q,O,y.state.transmissionRenderTarget[R.id]),Nr.upload(I,te(Ze),Yt,X)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Nr.upload(I,te(Ze),Yt,X),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&_t.setValue(I,"center",$.center),_t.setValue(I,"modelViewMatrix",$.modelViewMatrix),_t.setValue(I,"normalMatrix",$.normalMatrix),_t.setValue(I,"modelMatrix",$.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Ht=ne.uniformsGroups;for(let Zt=0,$r=Ht.length;Zt<$r;Zt++){const ai=Ht[Zt];ae.update(ai,$t),ae.bind(ai,$t)}}return $t}function at(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Ge(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,j,ie){const ne=w.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),w.get(R.texture).__webglTexture=j,w.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ie,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const ie=w.get(R);ie.__webglFramebuffer=j,ie.__useDefaultFramebuffer=j===void 0};const st=I.createFramebuffer();this.setRenderTarget=function(R,j=0,ie=0){U=R,C=j,L=ie;let ne=null,$=!1,Le=!1;if(R){const he=w.get(R);if(he.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(I.FRAMEBUFFER,he.__webglFramebuffer),N.copy(R.viewport),V.copy(R.scissor),Y=R.scissorTest,Me.viewport(N),Me.scissor(V),Me.setScissorTest(Y),F=-1;return}else if(he.__webglFramebuffer===void 0)X.setupRenderTarget(R);else if(he.__hasExternalTextures)X.rebindTextures(R,w.get(R.texture).__webglTexture,w.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ye=R.depthTexture;if(he.__boundDepthTexture!==Ye){if(Ye!==null&&w.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(R)}}const Oe=R.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);const He=w.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[j])?ne=He[j][ie]:ne=He[j],$=!0):R.samples>0&&X.useMultisampledRTT(R)===!1?ne=w.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?ne=He[ie]:ne=He,N.copy(R.viewport),V.copy(R.scissor),Y=R.scissorTest}else N.copy(z).multiplyScalar(Q).floor(),V.copy(J).multiplyScalar(Q).floor(),Y=ce;if(ie!==0&&(ne=st),Me.bindFramebuffer(I.FRAMEBUFFER,ne)&&Me.drawBuffers(R,ne),Me.viewport(N),Me.scissor(V),Me.setScissorTest(Y),$){const he=w.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+j,he.__webglTexture,ie)}else if(Le){const he=j;for(let Oe=0;Oe<R.textures.length;Oe++){const He=w.get(R.textures[Oe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Oe,He.__webglTexture,ie,he)}}else if(R!==null&&ie!==0){const he=w.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,he.__webglTexture,ie)}F=-1},this.readRenderTargetPixels=function(R,j,ie,ne,$,Le,Ue,he=0){if(!(R&&R.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=w.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){Me.bindFramebuffer(I.FRAMEBUFFER,Oe);try{const He=R.textures[he],Ye=He.format,Xe=He.type;if(!ze.textureFormatReadable(Ye)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Xe)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-ne&&ie>=0&&ie<=R.height-$&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+he),I.readPixels(j,ie,ne,$,Ce.convert(Ye),Ce.convert(Xe),Le))}finally{const He=U!==null?w.get(U).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,j,ie,ne,$,Le,Ue,he=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=w.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(j>=0&&j<=R.width-ne&&ie>=0&&ie<=R.height-$){Me.bindFramebuffer(I.FRAMEBUFFER,Oe);const He=R.textures[he],Ye=He.format,Xe=He.type;if(!ze.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.bufferData(I.PIXEL_PACK_BUFFER,Le.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+he),I.readPixels(j,ie,ne,$,Ce.convert(Ye),Ce.convert(Xe),0);const mt=U!==null?w.get(U).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,mt);const At=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hh(I,At,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Le),I.deleteBuffer(it),I.deleteSync(At),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,ie=0){const ne=Math.pow(2,-ie),$=Math.floor(R.image.width*ne),Le=Math.floor(R.image.height*ne),Ue=j!==null?j.x:0,he=j!==null?j.y:0;X.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,ie,0,0,Ue,he,$,Le),Me.unbindTexture()};const qt=I.createFramebuffer(),Jt=I.createFramebuffer();this.copyTextureToTexture=function(R,j,ie=null,ne=null,$=0,Le=null){Le===null&&($!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=$,$=0):Le=0);let Ue,he,Oe,He,Ye,Xe,it,mt,At;const bt=R.isCompressedTexture?R.mipmaps[Le]:R.image;if(ie!==null)Ue=ie.max.x-ie.min.x,he=ie.max.y-ie.min.y,Oe=ie.isBox3?ie.max.z-ie.min.z:1,He=ie.min.x,Ye=ie.min.y,Xe=ie.isBox3?ie.min.z:0;else{const an=Math.pow(2,-$);Ue=Math.floor(bt.width*an),he=Math.floor(bt.height*an),R.isDataArrayTexture?Oe=bt.depth:R.isData3DTexture?Oe=Math.floor(bt.depth*an):Oe=1,He=0,Ye=0,Xe=0}ne!==null?(it=ne.x,mt=ne.y,At=ne.z):(it=0,mt=0,At=0);const vt=Ce.convert(j.format),Ze=Ce.convert(j.type);let ft;j.isData3DTexture?(X.setTexture3D(j,0),ft=I.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(X.setTexture2DArray(j,0),ft=I.TEXTURE_2D_ARRAY):(X.setTexture2D(j,0),ft=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,j.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,j.unpackAlignment);const ht=I.getParameter(I.UNPACK_ROW_LENGTH),$t=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Li=I.getParameter(I.UNPACK_SKIP_PIXELS),Qt=I.getParameter(I.UNPACK_SKIP_ROWS),hs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,He),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe);const _t=R.isDataArrayTexture||R.isData3DTexture,Yt=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const an=w.get(R),Ht=w.get(j),Zt=w.get(an.__renderTarget),$r=w.get(Ht.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let ai=0;ai<Oe;ai++)_t&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,w.get(R).__webglTexture,$,Xe+ai),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,w.get(j).__webglTexture,Le,At+ai)),I.blitFramebuffer(He,Ye,Ue,he,it,mt,Ue,he,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||w.has(R)){const an=w.get(R),Ht=w.get(j);Me.bindFramebuffer(I.READ_FRAMEBUFFER,qt),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Jt);for(let Zt=0;Zt<Oe;Zt++)_t?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,$,Xe+Zt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,$),Yt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ht.__webglTexture,Le,At+Zt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ht.__webglTexture,Le),$!==0?I.blitFramebuffer(He,Ye,Ue,he,it,mt,Ue,he,I.COLOR_BUFFER_BIT,I.NEAREST):Yt?I.copyTexSubImage3D(ft,Le,it,mt,At+Zt,He,Ye,Ue,he):I.copyTexSubImage2D(ft,Le,it,mt,He,Ye,Ue,he);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Yt?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(ft,Le,it,mt,At,Ue,he,Oe,vt,Ze,bt.data):j.isCompressedArrayTexture?I.compressedTexSubImage3D(ft,Le,it,mt,At,Ue,he,Oe,vt,bt.data):I.texSubImage3D(ft,Le,it,mt,At,Ue,he,Oe,vt,Ze,bt):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Le,it,mt,Ue,he,vt,Ze,bt.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Le,it,mt,bt.width,bt.height,vt,bt.data):I.texSubImage2D(I.TEXTURE_2D,Le,it,mt,Ue,he,vt,Ze,bt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$t),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Li),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hs),Le===0&&j.generateMipmaps&&I.generateMipmap(ft),Me.unbindTexture()},this.initRenderTarget=function(R){w.get(R).__webglFramebuffer===void 0&&X.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?X.setTextureCube(R,0):R.isData3DTexture?X.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?X.setTexture2DArray(R,0):X.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){C=0,L=0,U=null,Me.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}class jr extends rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new nn;const n=this,s=t.color!==void 0?new qe(t.color):new qe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||jr.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new wn,h=new G,f=new G,d=new G,g=new tt,v=new G(0,0,-1),m=new St,p=new G,M=new G,x=new St,_=new tt,y=this.camera,A=new yn(r,o,{samples:l,type:Dn}),T=new kt({name:c.name!==void 0?c.name:"unspecified",uniforms:wu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=A.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(E,S,b){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),M.subVectors(f,v),M.reflect(h).negate(),M.add(f),y.position.copy(p),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(h),y.lookAt(M),y.far=b.far,y.updateMatrixWorld(),y.projectionMatrix.copy(b.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(y.projectionMatrix),_.multiply(y.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(y.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const L=y.projectionMatrix;x.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],x.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],x.z=-1,x.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(x)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-a,L.elements[14]=m.w,n.visible=!1;const U=E.getRenderTarget(),F=E.xr.enabled,P=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(A),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(S,y),E.xr.enabled=F,E.shadowMap.autoUpdate=P,E.setRenderTarget(U);const N=b.viewport;N!==void 0&&E.state.viewport(N),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}jr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function b2(i){i.traverse(a=>a.layers.enable(1));const e=new jr(new on(120,120),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.001,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:new tt},color:{value:new qe}},vertexShader:`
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
        }`}});e.camera.layers.set(1);const t=e.material;t.transparent=!0,t.depthWrite=!1,e.rotation.x=-Math.PI/2,e.renderOrder=-2;const n=e.onBeforeRender.bind(e),s=new tt,r=new tt;let o=!0;return e.onBeforeRender=(...a)=>{const c=a[2];!o&&s.equals(c.matrixWorld)&&r.equals(c.projectionMatrix)||(n(...a),s.copy(c.matrixWorld),r.copy(c.projectionMatrix),o=!1)},{mirror:e,invalidate(){o=!0}}}const Tl=`varying float energy,seed,note,tilt;\r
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
`,El=`uniform float time,aspect,pixelRatio,layer,variants;\r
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
`,Ss=[[1668818,6600182],[166097,5227511],[38823,5099745],[31083,5093036],[3706428,8505220],[6856504,11457921],[11514923,14477173],[16498733,16773494],[16752640,16766287],[16088064,16758605],[15092249,16747109],[13840175,15037299],[12720219,15753874],[8069026,12216520],[5320104,9795021],[3162015,7964363]].map(i=>i.map(e=>new qe(e)));function w2(i){const e={value:1},t={value:0},n={value:1},s={value:1},r={value:new tt},o={value:0},a={value:0},c={value:Array.from({length:4},()=>new G(0,0,-10))};let l=0,u=0,h=1;function f(A,T,E){for(const S of d)S.fromLight.copy(S.lightHue.value),S.fromDark.copy(S.darkHue.value);if(u=(u+5)%Ss.length,h=E?1:0,E){g(0);return}c.value[l].set(A,T,a.value),l=(l+1)%c.value.length}const d=[0,12].map(A=>({offset:A,lightHue:{value:new qe},darkHue:{value:new qe},fromLight:new qe,fromDark:new qe}));function g(A){a.value+=A;const T=a.value/24+u;h=Math.min(1,h+A/1.6);const E=1-lt.smoothstep(h,0,1),S=lt.smoothstep(T%1,0,1);for(const{offset:b,lightHue:C,darkHue:L,fromLight:U,fromDark:F}of d){const P=(Math.floor(T)+b)%Ss.length,N=Ss[P],V=Ss[(P+1)%Ss.length];C.value.lerpColors(N[0],V[0],S).convertLinearToSRGB().lerp(U,E),L.value.lerpColors(N[1],V[1],S).convertLinearToSRGB().lerp(F,E)}}g(0);const v=new ei,m=Math.random,p=74,M=new yf().load(new URL("/ipod/assets/music-notes-B852g1zj.png",import.meta.url).href,i,void 0,i);M.flipY=!1;const x=Math.floor(m()*p);for(let A=0;A<2;A++){const T=A===0?4800:3200,E=A===0?8:6,S=new Float32Array((T+E)*3),b=new Float32Array(T+E);for(let ge=0;ge<T+E;ge++){S[ge*3]=ge<T?m():(ge-T+.35*A)/E;const z=Math.floor(m()*18);S[ge*3+1]=(z+.5+(m()-.5)*.65)/18,S[ge*3+2]=m(),ge>=T&&(b[ge]=1+(x+(ge-T)*17+A*9)%p)}const C=new wt;C.setAttribute("position",new rn(S.subarray(0,T*3),3));const L=new kt({transparent:!0,depthWrite:!1,uniforms:{time:t,aspect:n,viewportHeight:s,rotation:r,theme:o,noteAtlas:{value:M},variants:{value:p},pixelRatio:e,layer:{value:A},clock:a,impacts:c,lightHue:d[A].lightHue,darkHue:d[A].darkHue,bend:{value:new St(m()*6.28,m()*6.28,1.1+m()*.8,1.9+m()*.9)}},vertexShader:El,fragmentShader:Tl}),U=new Id(C,L);U.frustumCulled=!1,U.renderOrder=-100+A,v.add(U);const F=new on(1,1,128,16).translate(.5,.5,0),P=new kt({uniforms:L.uniforms,defines:{WATER_SURFACE:1},vertexShader:El,fragmentShader:Tl,side:un,forceSinglePass:!0,transparent:!0,depthWrite:!1}),N=new rt(F,P);N.frustumCulled=!1,N.renderOrder=-102+A,v.add(N);const V=[],Y=[],Z=[],H=[];for(let ge=0;ge<E;ge++){const z=T+ge;for(const[ce,W]of[[-1,-1],[1,-1],[1,1],[-1,1]])V.push(S[z*3],S[z*3+1],S[z*3+2]),Y.push(ce,W),Z.push(b[z]);const J=ge*4;H.push(J,J+1,J+2,J,J+2,J+3)}const B=new wt;B.setAttribute("position",new nt(V,3)),B.setAttribute("corner",new nt(Y,2)),B.setAttribute("glyph",new nt(Z,1)),B.setIndex(H);const O=d[1-A],Q=new kt({uniforms:{...L.uniforms,lightHue:O.lightHue,darkHue:O.darkHue},defines:{NOTE_QUAD:1},vertexShader:L.vertexShader,fragmentShader:L.fragmentShader,transparent:!0,depthWrite:!1}),we=new rt(B,Q);we.frustumCulled=!1,we.renderOrder=-90+A,v.add(we)}const _=new qe;function y(A){const{lightHue:T,darkHue:E}=d[A];return"#"+_.lerpColors(T.value,E.value,o.value).getHexString(Ai)}return{group:v,time:t,aspect:n,viewportHeight:s,pixelRatio:e,theme:o,rotation:r,advance:g,ripple:f,displayHue:y}}class T2{position;touched=!1;lastScroll=0;direction=0;velocity=0;lift(){this.touched=!1}reset(){this.position=void 0,this.direction=this.velocity=0,this.lift()}sample(e,t){const n=(Math.round(e*48/Math.PI)+120)%96,s=Math.round(t*1e3),r=s-this.lastScroll;if(!this.touched&&r>15e4&&this.reset(),this.touched=!0,this.position===void 0)return this.position=n,0;let o=n-this.position;if(o>48&&(o-=96),o<-48&&(o+=96),Math.abs(o)<4)return 0;const a=Math.sign(o),c=r>0?Math.floor(1e6*Math.abs(o)/r):0,l=Math.floor(c*360/96);this.velocity=Math.min(16777215,Math.floor((15*this.velocity+l)/16)),(a!==this.direction||r>25e4)&&(this.velocity=0),this.direction=a,this.position=n,this.lastScroll=s;const u=Math.floor(65536/270)*this.velocity>>>12,h=Math.imul(u,u),f=Math.imul(h,h)+32768>>>16;return a*Math.max(1,f)}}function E2(i,e,t,n){const{wheel:s,model:r}=t,o=new zu,a=new tt,c=new Ys,l=new fe,u=new G,h=new wn(new G(0,0,1),-s.z);function f(O,Q){return l.set((O.clientX-Q.left)/Q.width*2-1,1-(O.clientY-Q.top)/Q.height*2),o.setFromCamera(l,e),c.copy(o.ray).applyMatrix4(a),c.direction.z>=0||!c.intersectPlane(h,u)?!1:(u.y-=s.y,!0)}let d=null,g=!1,v=!1,m=null;const p=new T2,M=new fe,x=new fe;let _,y,A=!1;function T(){A=!0,Math.abs(x.x)>=Math.abs(x.y)?t.pressWheel(Math.sign(x.x),0):t.pressWheel(0,Math.sign(x.y))}function E(O){clearTimeout(y),t.releaseWheel(O),A=!1}let S=!1,b=!1;function C(){t.asleep||(_=window.setTimeout(()=>{S=!0,t.sleep()},1500))}let L=!1,U,F;function P(O){_=window.setTimeout(()=>{F=t.startScan(O),S=!!F},420)}function N(){clearTimeout(_),F?.(),F=void 0,S=!1}function V(){N(),t.setCenterPressed(!0);const O=t.centerHoldAction();return O?(_=window.setTimeout(()=>{S=!0,O()},650),!0):!1}i.addEventListener("keydown",O=>{if(O.key===" "){if(O.preventDefault(),O.stopImmediatePropagation(),O.repeat||b||L||U||d!==null)return;b=!0,t.pressWheel(0,-1),C();return}if(b){O.preventDefault(),O.stopImmediatePropagation();return}if((O.key==="ArrowLeft"||O.key==="ArrowRight")&&(t.canScan||U)){if(O.preventDefault(),O.stopImmediatePropagation(),O.repeat||U||L||d!==null)return;U=O.key;const Q=O.key==="ArrowRight"?1:-1;t.pressWheel(Q,0),P(Q);return}O.key!=="Enter"||U||(O.preventDefault(),!(O.repeat||L||d!==null)&&(V()?L=!0:t.select()))}),i.addEventListener("keyup",O=>{if(O.key===" "&&b){b=!1;const Q=S;N(),E(!1),Q||t.togglePlayback();return}if(O.key===U){const Q=S;U=void 0,N(),E(!1),Q||t.skip(O.key==="ArrowRight"?1:-1);return}O.key!=="Enter"||d!==null||(t.setCenterPressed(!1),L&&(L=!1,S||t.select(),N()))});function Y(){p.reset(),m=null,E(!0),t.setCenterPressed(!1),d=null,b=!1,U=void 0,L=!1,N()}i.addEventListener("blur",Y),window.addEventListener("blur",Y);function Z(){v=!0,t.setCenterPressed(!1),E(!0),N()}function H(O){const Q=Math.atan2(-u.y,u.x),we=p.sample(Q,O.timeStamp),ge=m===null?0:Q-m;if(m=Q,!v&&(we||Math.hypot(O.clientX-M.x,O.clientY-M.y)>4)&&Z(),!v)return;const z=Math.atan2(Math.sin(ge),Math.cos(ge)),J=t.turnGameWheel(z,we!==0);we&&!J&&t.step(Math.sign(we),Math.abs(we))}i.addEventListener("pointerdown",O=>{if(d!==null||b||L||U){O.stopImmediatePropagation();return}if(g=!1,!!O.isPrimary&&(a.copy(r.matrixWorld).invert(),!(!f(O,i.getBoundingClientRect())||Math.hypot(u.x,u.y)>s.radius)&&(O.stopImmediatePropagation(),O.button===0)))if(n(),i.focus({preventScroll:!0}),d=O.pointerId,i.setPointerCapture(d),g=!0,M.set(O.clientX,O.clientY),x.set(u.x,u.y),v=!1,m=null,x.length()<s.centerRadius)V();else{if(H(O),v)return;y=window.setTimeout(T,65),t.canScan&&Math.abs(x.x)>Math.abs(x.y)?P(Math.sign(x.x)):x.y<-Math.abs(x.x)&&C()}},!0),i.addEventListener("pointermove",O=>{if(O.pointerId!==d)return;O.stopImmediatePropagation();const Q=O.getCoalescedEvents?.(),we=i.getBoundingClientRect();a.copy(r.matrixWorld).invert();for(const ge of Q?.length?Q:[O]){const z=f(ge,we)?Math.hypot(u.x,u.y):1/0;z>=s.centerRadius&&z<=s.radius?H(ge):(p.lift(),m=null,!v&&Math.hypot(ge.clientX-M.x,ge.clientY-M.y)>4&&Z())}},!0),i.addEventListener("pointerup",O=>{if(O.pointerId!==d)return;O.stopImmediatePropagation(),d=null,p.lift(),t.setCenterPressed(!1);const Q=S;if(N(),Q||v||Math.hypot(O.clientX-M.x,O.clientY-M.y)>4){E(!0);return}x.length()>=s.centerRadius&&!A&&T(),E(!1),x.length()<s.centerRadius?t.select():x.y>Math.abs(x.x)?t.back():x.x<-Math.abs(x.y)?t.skip(-1):x.x>=Math.abs(x.y)?t.skip(1):t.togglePlayback()},!0);function B(O){O.pointerId===d&&Y()}i.addEventListener("lostpointercapture",B),i.addEventListener("pointercancel",B,!0),i.addEventListener("click",O=>{g&&(O.stopImmediatePropagation(),g=!1)},!0)}const Cl={type:"change"},pc={type:"start"},qu={type:"end"},wr=new Ys,Rl=new wn,C2=Math.cos(70*lt.DEG2RAD),Pt=new G,jt=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},No=1e-6;class R2 extends Ef{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ji.ROTATE,MIDDLE:Ji.DOLLY,RIGHT:Ji.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new qn,this._lastTargetPosition=new G,this._quat=new qn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gr,this._sphericalDelta=new Gr,this._scale=1,this._panOffset=new G,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new G,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=L2.bind(this),this._onPointerDown=P2.bind(this),this._onPointerUp=D2.bind(this),this._onContextMenu=B2.bind(this),this._onMouseWheel=U2.bind(this),this._onKeyDown=F2.bind(this),this._onTouchStart=O2.bind(this),this._onTouchMove=k2.bind(this),this._onMouseDown=I2.bind(this),this._onMouseMove=N2.bind(this),this._interceptControlDown=z2.bind(this),this._interceptControlUp=V2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cl),this.update(),this.state=gt.NONE}update(e=null){const t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=jt:n>Math.PI&&(n-=jt),s<-Math.PI?s+=jt:s>Math.PI&&(s-=jt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Pt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(wr.origin.copy(this.object.position),wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wr.direction))<C2?this.object.lookAt(this.target):(Rl.setFromNormalAndCoplanarPoint(this.object.up,this.target),wr.intersectPlane(Rl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>No||8*(1-this._lastQuaternion.dot(this.object.quaternion))>No||this._lastTargetPosition.distanceToSquared(this.target)>No?(this.dispatchEvent(Cl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jt/60*this.autoRotateSpeed*e:jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pt.copy(s).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function P2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function L2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function D2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=gt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function I2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case Ji.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case Ji.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(pc)}function N2(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function U2(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(pc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qu))}function F2(i){this.enabled!==!1&&this._handleKeyDown(i)}function O2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(pc)}function k2(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function B2(i){this.enabled!==!1&&i.preventDefault()}function z2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function H2(i,e,t,n){const s=new fe,r=new fe,o=new Gr;let a=!1,c=0;function l(){a=!1,s.set(0,0)}i.addEventListener("start",()=>{l(),a=!0,r.set(i.getAzimuthalAngle(),i.getPolarAngle()),c=performance.now()}),i.addEventListener("change",()=>{if(!a)return;const h=i.getAzimuthalAngle(),f=i.getPolarAngle(),d=performance.now(),g=Math.max((d-c)/1e3,.004),v=-Math.expm1(-g/.035),m=h-r.x;s.x=lt.lerp(s.x,Math.atan2(Math.sin(m),Math.cos(m))/g,v),s.y=lt.lerp(s.y,(f-r.y)/g,v),r.set(h,f),c=d}),i.addEventListener("end",()=>{a=!1;const h=(performance.now()-c)/1e3;if(n.matches||h>=.12)return l();s.multiplyScalar(Math.exp(-h/.055)).clampLength(0,5)}),t.addEventListener("pointercancel",l,!0),window.addEventListener("blur",l);function u(h){if(a||s.lengthSq()===0)return;if(n.matches||s.length()<.08)return l();const f=.16,d=Math.exp(-h/f),g=f*(1-d);o.set(i.getDistance(),i.getPolarAngle()+s.y*g,i.getAzimuthalAngle()+s.x*g),o.phi=lt.clamp(o.phi,i.minPolarAngle,i.maxPolarAngle),o.makeSafe(),e.position.setFromSpherical(o).add(i.target),s.multiplyScalar(d),i.update()}return{stop:l,update:u}}function G2(i,e,t,n,s,r,o){const a=e.position.z,c=e.clone(),l=new R2(c,i);l.enableDamping=!1,l.minDistance=8,l.maxDistance=40,l.update();const u=H2(l,c,i,r),h=new G,f=new G,d=new tt;l.addEventListener("change",()=>{t.quaternion.copy(c.quaternion).invert(),f.subVectors(l.target,h).applyQuaternion(t.quaternion),h.copy(l.target),e.position.x+=f.x,e.position.y+=f.y,e.position.z=l.getDistance();const T=d.makeRotationFromQuaternion(t.quaternion).elements;n.scale.set(Math.hypot(6.1*T[0],10.4*T[4],1.1*T[8])/6.1,Math.hypot(3*T[2],5*T[6],1.7*T[10])/1.7,1),t.updateMatrixWorld(!0),e.updateMatrixWorld(),o()});const g=new fn(0,0,0,"YXZ"),v=new fn(0,0,0,"YXZ"),m=new qn,p=new qn;let M=0,x=0;const _=new Gr;let y;document.getElementById("reset-view").onclick=()=>{if(y)return;u.stop();const T=performance.now(),E=l.getDistance(),S=l.getAzimuthalAngle(),b=l.getPolarAngle(),C=l.target.clone(),L=e.position.clone(),U=x;l.enabled=!1,y=F=>{const P=r.matches?1:lt.clamp((F-T)/750,0,1),N=1-lt.smootherstep(P,0,1);l.target.copy(C).multiplyScalar(N),_.set(lt.lerp(a,E,N),lt.lerp(Math.PI/2,b,N),S*N),c.position.setFromSpherical(_).add(l.target),l.update(),e.position.set(L.x*N,L.y*N,_.radius),h.copy(l.target),x=U*N,M=l.getAzimuthalAngle(),o(),P===1&&(l.enabled=!0,y=void 0)},y(T)};function A(T,E){y?y(T):u.update(E),g.setFromQuaternion(c.quaternion,"YXZ");const S=g.y-M;x+=Math.atan2(Math.sin(S),Math.cos(S)),M=g.y,v.set(g.x*.32,.6*Math.tanh(x*.55),g.z*.32,"YXZ"),m.setFromEuler(v).invert(),p.slerp(m,r.matches?1:1-Math.exp(-E/.44)),s.makeRotationFromQuaternion(p)}return{gestureCamera:c,update:A,stop:()=>{u.stop(),y=void 0,l.enabled=!0}}}const ys=new G;function ln(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ys.copy(e),ys[n]=0,ys.normalize();const l=.5*o/(o+a),u=1-ys.angleTo(i)/c;return Math.sign(ys[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Wr extends Ei{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new G,l=new G,u=new G(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,v=new G,m=.5/o;for(let p=0,M=0;p<h.length;p+=3,M+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[M+0]=ln(v,l,"z","y",r,n),d[M+1]=1-ln(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[M+0]=1-ln(v,l,"z","y",r,n),d[M+1]=1-ln(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[M+0]=1-ln(v,l,"x","z",r,e),d[M+1]=ln(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[M+0]=1-ln(v,l,"x","z",r,e),d[M+1]=1-ln(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[M+0]=1-ln(v,l,"x","y",r,e),d[M+1]=1-ln(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[M+0]=ln(v,l,"x","y",r,e),d[M+1]=1-ln(v,l,"y","x",r,t);break}}static fromJSON(e){return new Wr(e.width,e.height,e.depth,e.segments,e.radius)}}const Yu=2.36,Zu=.485,ju=.092;function Ku(i,e,t){const n=[];for(let s=0;s<4;s++){const r=(s===0||s===3?1:-1)*(i/2-t),o=(s<2?1:-1)*(e/2-t);for(let a=0;a<=12;a++){const c=(s+a/12)*Math.PI/2;n.push(new fe(r+t*Math.cos(c),o+t*Math.sin(c)))}}return n}function W2(i,e,t,n){const s=n.map(c=>new fe(i[3*c],i[3*c+2])),r=(s[0].y+s[2].y)/2,o=Ku(Yu,Zu,ju),a=[...n];for(const c of o)c.y+=r,a.push(i.length/3),i.push(c.x,i[3*n[0]+1],c.y),e.push(0,-1,0);for(const c of dn.triangulateShape(s,[o]))t.push(...c.map(l=>a[l]))}function Pl(i,e,t=!1){const n=[],s=[],r=[];for(const[a,c,l,u]of i){const h=Ku(a,c,l),f=h.flatMap((g,v)=>{const m=h[(v+1)%h.length];return!t||Math.abs(m.x-g.x)<1?[g]:Array.from({length:40},(p,M)=>g.clone().lerp(m,M/40))}),d=n.length/3;for(const g of f)if(n.push(g.x,g.y,u),t){const v=Math.max(0,-u-.035),m=(1-lt.smoothstep(Math.abs(g.x),.75,.94))*(1-lt.smoothstep(g.y,-.13,-.06))*lt.smoothstep(v,.02,.14),p=.09+.86*Math.exp(-7.8*v);r.push(p*(1-.66*m),.5)}if(d!==0)for(let g=0;g<f.length;g++){const v=d-f.length+g,m=d-f.length+(g+1)%f.length;s.push(v,m,v+f.length,m,m+f.length,v+f.length)}}const o=new wt;return o.setAttribute("position",new nt(n,3)),t&&o.setAttribute("uv",new nt(r,2)),o.setIndex(s),o.computeVertexNormals(),new rt(o,e)}function X2(){const i=new ei,e=new qe(15196633),t=new qe(1315862),n=new Si({color:e,metalness:0,ior:1.54,roughness:.32});i.add(Pl([[Yu,Zu,ju,-.016],[2.358,.483,.091,.001],[2.346,.471,.087,.007],[2.324,.449,.08,.009],[2.253,.378,.058,.009],[2.229,.354,.05,.006],[2.214,.339,.044,.001],[2.202,.327,.04,-.008],[2.196,.321,.038,-.04]],n));const s=new Uint8Array(256*4);for(let E=0;E<256;E++)s.set([E,E,E,255],4*E);const r=new js(s,256,1);r.magFilter=r.minFilter=Rt,r.needsUpdate=!0;const o=new Cn({color:9079952,metalness:.94,roughness:.32}),a=o.clone();a.aoMap=r,i.add(Pl([[2.196,.321,.038,-.039],[2.187,.311,.034,-.048],[2.175,.302,.032,-.067],[2.172,.3,.031,-.1],[2.17,.297,.03,-.15],[2.17,.297,.03,-.21],[2.17,.297,.03,-.28],[2.17,.297,.03,-.375]],a,!0));const c=new Cn({color:1447190,roughness:.78}),l=new rt(new Ei(2.18,.305,.04),c);l.position.z=-.39,i.add(l);const u=30,h=.05,f=new Gs,d=.803,g=-.181,v=-.265,m=.0105;f.moveTo(-d,-.377),f.lineTo(d,-.377),f.lineTo(d,g-.012),f.quadraticCurveTo(d,g,d-.012,g);for(let E=u-1;E>=0;E--){const S=(E-(u-1)/2)*h;f.lineTo(S+m,g),f.lineTo(S+m,v),f.quadraticCurveTo(S,v-.012,S-m,v),f.lineTo(S-m,g)}f.lineTo(-d+.012,g),f.quadraticCurveTo(-d,g,-d,g-.012),f.closePath();const p=new Cn({color:5657426,roughness:.66,envMapIntensity:.28}),M=new rt(new Vr(f,{curveSegments:4,depth:.018,bevelThickness:.002,bevelSize:.002,bevelSegments:3}),p);M.rotation.x=Math.PI/2,M.position.y=-.053,i.add(M);const x=new rt(new Wr(1.615,.039,.207,4,.013),p);x.position.set(0,-.089,-.277),i.add(x);const _=new Cd(new Wr(.013,.007,.069,1,.0025),new Cn({color:12756588,roughness:.26,metalness:.95,envMapIntensity:.55}),u);for(let E=0;E<u;E++)_.setMatrixAt(E,new tt().makeTranslation((E-(u-1)/2)*h,-.067,-.233));i.add(_);const y=new Gs;y.moveTo(0,-.32),y.lineTo(.015,-.32),y.lineTo(.015,-.24),y.quadraticCurveTo(.022,-.21,.046,-.18),y.quadraticCurveTo(.064,-.153,.035,-.126),y.lineTo(.014,-.117),y.lineTo(.008,-.13),y.quadraticCurveTo(.055,-.15,.034,-.18),y.quadraticCurveTo(.006,-.213,0,-.24),y.closePath();const A=new Vr(y,{depth:.033,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2});for(const E of[-1,1]){const S=new rt(A,o);S.rotation.x=Math.PI/2,S.scale.x=-E,S.position.set(E*1.077,.093,0),i.add(S)}i.rotation.x=Math.PI/2;function T(E){n.color.lerpColors(e,t,lt.smootherstep(Math.min(1,E),0,1))}return{group:i,setFinishBlend:T}}const yi={slotLength:13,slotWidth:3.5,capLength:10.8,capWidth:3.2,travel:2,depth:.55},_i=(-.32+.375)/2,Ps=-1.7,Ur=2.26,Xr=.24;function q2(i,e){const t=i.getAttribute("position"),n=Array.from(t.array),s=Array.from(i.getAttribute("normal").array),r=Array.from(i.index.array),[o,a,,,c,l]=r.splice(e,6),u=t.getY(o),h=[o,a,c,l].map(M=>new fe(t.getX(M),-t.getZ(M))),f=[],d=[],g=[{inset:0,drop:0,slope:0},{inset:.065,drop:.02,slope:.5},{inset:.13,drop:.08,slope:1},{inset:.16,drop:.16,slope:Math.PI/2},{inset:.16,drop:yi.depth,slope:Math.PI/2}];for(const{inset:M,drop:x,slope:_}of g){const y=[],A=[],T=(yi.slotWidth/2-M)/10,E=(yi.slotLength-yi.slotWidth)/20;for(let S=0;S<2;S++)for(let b=0;b<=40;b++){const C=(S-.5+b/40)*Math.PI,L=Math.cos(C),U=Math.sin(C),F=Ps+(S===0?E:-E)+T*L,P=-.34750000000000003+T*U;y.push(n.length/3),n.push(F,u-x/10,-P),A.push(new fe(F,P)),s.push(-L*Math.sin(_),Math.cos(_),U*Math.sin(_))}f.push(y),d.push(A)}const v=[],m=[];for(let M=0;M<96;M++){const x=2*Math.PI*M/96,_=Ur+Xr*Math.cos(x),y=_i+.32+Xr*Math.sin(x);v.push(new fe(_,-y)),m.push(n.length/3),n.push(_,u,y),s.push(0,1,0)}const p=[o,a,c,l,...f[0],...m];for(const M of dn.triangulateShape(h,[d[0],v]))r.push(...M.map(x=>p[x]));for(let M=1;M<f.length;M++){const x=f[M-1],_=f[M];for(let y=0;y<x.length;y++){const A=(y+1)%x.length;r.push(x[y],x[A],_[y],x[A],_[A],_[y])}}i.setIndex(r),i.setAttribute("position",new nt(n,3)),i.setAttribute("normal",new nt(s,3))}function Uo(i){return Math.max(3,Math.ceil(Math.PI/(4*Math.acos(1-Math.min(1,2e-4/i)))))}function Fr(i,e,t,n,s,r,o=!1,a=s,c=s,l){const u=[],h=[],f=[],d=o?56:Uo(t+s),g=o?32:Uo(a),v=Uo(c),m=4*(d+1),p=i/2-s-t,M=e/2-s-t;function x(A,T,E){const S=Math.cos(A),b=Math.sin(A),C=o&&A<0?2/2.45:1,L=t+s-E*(1-S**C),U=T+E*Math.sign(b)*Math.abs(b)**C,F=S**(2-C),P=Math.sign(b)*Math.abs(b)**(2-C),N=Math.hypot(F,P);for(let V=0;V<4;V++){const Y=V===0||V===3?p:-p,Z=V<2?M:-M;for(let H=0;H<=d;H++){const B=(V+H/d)*Math.PI/2,O=Math.cos(B),Q=Math.sin(B);u.push(Y+L*O,Z+L*Q,U),h.push(F*O/N,F*Q/N,P/N)}}}for(let A=0;A<=g;A++)x((A/g-1)*Math.PI/2,0,a);for(let A=0;A<=v;A++)x(A/v*Math.PI/2,n,c);const _=u.length/3-m;for(let A=0;A<_;A+=m)for(let T=0;T<m;T++){const E=A+T,S=A+(T+1)%m;o&&A===g*m&&T===3*(d+1)-1?W2(u,h,f,[E,S,S+m,E+m]):f.push(E,S,E+m,S,S+m,E+m)}for(const[A,T,E]of[[0,-a,-1],[_,n+c,1]]){if(E>0&&l){const b=Array.from({length:m},(L,U)=>new fe(u[3*(A+U)],u[3*(A+U)+1])),C=b.map((L,U)=>A+U);for(const L of l)C.push(u.length/3),u.push(L.x,L.y,T),h.push(0,0,1);for(const L of dn.triangulateShape(b,[l]))f.push(...L.map(U=>C[U]));continue}const S=u.length/3;u.push(0,0,T),h.push(0,0,E);for(let b=0;b<m;b++){const C=A+b,L=A+(b+1)%m;E>0?f.push(S,C,L):f.push(S,L,C)}}const y=new wt;return y.setAttribute("position",new nt(u,3)),y.setAttribute("normal",new nt(h,3)),y.setIndex(f),o&&q2(y,6*(g*m+d)),new rt(y,r)}function ni(i,e=0,t=.35){return new Cn({color:i,metalness:e,roughness:t})}function Kr(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");t(s);const r=new Ks(n);return r.colorSpace=Ut,r.anisotropy=8,r}const mc=new Path2D("M17.1 0.2C17.4 2.6 15.1 5.6 12.4 5.5C12.1 3.2 14.7 0.5 17.1 0.2Z M21.1 8.0C18.1 9.8 18.1 14.2 21.7 15.8C21.0 18.0 18.9 22.4 16.8 22.6C15.3 22.8 14.4 21.6 12.6 21.6C10.9 21.6 9.9 22.8 8.3 22.6C5.9 22.3 2.5 16.9 2.4 12.6C2.2 8.4 4.7 5.6 7.9 5.5C9.9 5.4 11.1 6.7 12.5 6.7C13.9 6.7 15.3 5.2 17.3 5.4C18.8 5.4 20.1 6.2 21.1 8Z"),Ju=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 221 38" fill-rule="evenodd">
  <!-- Outlines traced from ITE EMC & Safety Marks, page 3, Monrad Monsen (2009).
       https://ewh.ieee.org/r5/denver/rockymountainemc/archive/2009/Dec_2009/RMCEMC_Standards_20091215.pdf -->
  <path id="fcc" d="M4.49 1.59C3.87 1.85 2.84 2.71 2.21 3.52 1.08 4.95 1.06 5.31 1.2 20.82L1.34 36.66 4.42 36.82 7.49 36.98 7.49 29.45 7.49 21.91 13.41 22.06 19.32 22.21 20.61 25.37C25.72 37.95 43.42 40.9 52.42 30.68 55.19 27.54 55.15 27.3 51.92 27.3 49.72 27.3 48.84 27.61 46.92 29.08 35.65 37.68 19.74 26.19 25.95 13.93 29.73 6.47 40.25 4.62 47.2 10.19 48.81 11.48 49.69 11.77 51.88 11.77 55.24 11.77 55.25 11.45 51.93 8.04 47.84 3.84 44.28 2.41 37.95 2.41 33.12 2.41 32.58 2.52 29.16 4.28 24.82 6.52 21.67 9.98 20.3 14.04L19.34 16.86 13.4 17.01 7.45 17.16 7.61 12.46 7.76 7.76 14.18 7.49 20.61 7.23 20.77 4.15 20.93 1.07 13.27 1.1C9.06 1.12 5.11 1.34 4.49 1.59M34.66 9.32C25.62 12.55 23.88 22.73 31.47 28.06 35.45 30.86 42.18 30.56 45.78 27.44 47.02 26.36 48.7 24.05 48.7 23.43 48.7 22.56 43.78 23.02 42.36 24.02 38.98 26.41 34.71 25.69 32.63 22.38 29.07 16.68 36.59 11.03 42.36 15.06 43.89 16.13 48.7 16.47 48.7 15.51 48.7 15.21 47.71 13.88 46.5 12.57 43.26 9.05 38.82 7.84 34.66 9.32"/>
  <path id="ce" d="M76.01 1.87C64.6 5.81 60.52 20.52 68.16 30.18 71.09 33.88 75.8 36.44 80.89 37.09L84.27 37.52 84.27 34.62 84.27 31.72 81.07 31.42C66.29 29.99 65.98 7.8 80.72 6.58L84.27 6.28 84.27 3.46 84.27 0.64 81.86 0.67C80.53 0.68 77.9 1.22 76.01 1.87M108.57 1.35C104.88 2.21 102.83 3.47 99.88 6.67 96.19 10.68 95.04 13.59 95.01 19 94.97 28.57 101.71 36.01 111.48 37.17L114.54 37.54 114.54 34.55 114.54 31.56 112.23 31.56C107.86 31.56 102.26 27.51 101.31 23.67L100.88 21.9 106.1 21.9 111.32 21.9 111.32 19 111.32 16.1 106.17 16.1C100.47 16.1 100.3 15.94 102.34 12.32 104.09 9.21 107.7 6.93 111.48 6.57L114.54 6.28 114.54 3.46C114.54 0.32 113.9 0.09 108.57 1.35"/>
  <path id="vcci" d="M131.84 2.5C128.39 2.88 127.65 3.12 127.21 3.97 125.74 6.79 125.9 32.55 127.39 34.19 129.53 36.56 168.3 36.82 170.74 34.49 171.79 33.49 172.37 25.91 172.2 15.18 172.01 2.44 172.45 3.22 164.92 2.44 158.77 1.8 137.73 1.84 131.84 2.5M136.48 3.82C131.39 4.06 129.31 4.34 129.03 4.8 127.82 6.75 127.37 30.05 128.51 32.16 129.39 33.8 131.34 33.96 150.54 33.96 167.05 33.95 168.53 33.88 169.3 33.11 170.06 32.35 170.16 30.93 170.3 18.78 170.45 5.44 170.44 5.29 169.44 4.75 167.35 3.63 150.25 3.15 136.48 3.82M139.6 7.15C131.34 7.56 131.5 7.44 131.36 13.54 131.13 23.65 131.47 28.68 132.44 29.69 133.8 31.09 164.45 31.17 165.85 29.78 167.5 28.13 167.89 11.13 166.33 8.72 165.75 7.82 165.08 7.66 160.78 7.39 152.24 6.87 146.58 6.81 139.6 7.15M135.62 8.87L133.4 9.07 133.09 12.02C132.71 15.56 132.96 27.82 133.42 28.27 134.87 29.72 163.31 29.58 164.77 28.12 165.22 27.68 165.44 25.09 165.56 18.79L165.73 10.06 164.61 9.45C163.5 8.83 140.95 8.38 135.62 8.87M149.87 12.74C146.92 14.52 145.8 19.11 147.51 22.33 149.07 25.26 153.61 27 156.15 25.64 157.86 24.72 156.74 23.78 154.27 24.07 147.9 24.83 146.02 15.48 152.23 13.91 153.3 13.64 154.51 13.62 155.17 13.86 156.39 14.32 157.18 13.64 156.75 12.51 156.4 11.59 151.49 11.75 149.87 12.74M137.61 18.76L137.61 24.22 138.98 24.22C140.22 24.22 140.64 23.74 143.26 19.32 146.1 14.52 146.6 13.3 145.72 13.3 144.95 13.3 143.78 13.87 143.78 14.24 143.78 14.92 139.86 21.38 139.45 21.38 139.22 21.38 139.03 19.56 139.03 17.34 139.03 14.07 138.9 13.3 138.32 13.3 137.73 13.3 137.61 14.22 137.61 18.76M159.58 13.64C159.15 13.79 158.98 15.32 158.98 19.04 158.98 23.91 159.04 24.22 159.93 24.22 160.82 24.22 160.88 23.91 160.88 19.03 160.88 13.88 160.72 13.23 159.58 13.64M150.94 16.93C149.71 18.5 149.71 19.21 150.94 20.95 151.7 22.02 152.29 22.32 153.59 22.32 155.65 22.32 155.54 21.43 153.37 20.46 151.15 19.46 151.49 17.49 153.95 17.03 155.65 16.72 155.38 15.67 153.59 15.67 152.36 15.67 151.67 16 150.94 16.93"/>
  <path id="ctick" d="M196.43 1.15C187.3 3.35 182.18 10.05 182.18 19.8 182.18 25.72 183.53 29.21 187.25 32.93 190.98 36.66 194.46 38 200.44 38 208.6 38 213.24 35.37 217.19 28.52 219.33 24.8 220.23 16.87 218.77 14.51 218.6 14.24 215.39 17.09 211.64 20.84 202.56 29.93 201.19 30.96 199.43 30.04 196.39 28.46 195.74 27.31 195.08 22.24 194.12 14.91 195.51 11.74 199.69 11.74L201.61 11.74 202 15.33C202.59 20.93 203.13 20.95 208.77 15.55 214.71 9.86 215.71 8.82 215.71 8.39 215.71 8.21 214.64 7.04 213.34 5.79 209.11 1.76 201.99-0.2 196.43 1.15"/>
</svg>
`,Y2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 115.405 32.127">\r
  <!-- Steve Jobs, via https://commons.wikimedia.org/wiki/File:Steve_Jobs_signature.svg -->\r
  <path d="M1.083,21.714c3.581-2.6,7.1-5.293,10.52-8.1c1.794-1.473,3.783-2.999,5.189-4.868c2.44-3.243,1.304,1.738,0.855,3.121 c-0.392,1.207-0.931,2.358-1.563,3.457c-1.505,2.619-3.861,0.331-5.184-1.121c-0.653-0.717-1.71,0.348-1.061,1.061 c3.236,3.553,6.17,3.802,8.373-0.771c0.411-0.853,3.811-9.377,0.066-8.854c-1.528,0.214-2.325,1.848-3.267,2.883 c-1.52,1.671-3.338,3.101-5.079,4.529c-3.118,2.56-6.345,4.997-9.609,7.367C-0.448,20.981,0.299,22.283,1.083,21.714 L1.083,21.714z"/>\r
  <path d="M34.325,0.086c-3.309,1.644-6.099,4.23-8.26,7.193c-1.268,1.736-4.383,7.741-1.497,9.432 c3.147,1.844,13.155-6.106,11.57-9.438c-1.793-3.77-9.793,6.985-8.197,10.557c3.325,7.448,11.625-7.326,12.744-9.718 c0.405-0.867-0.772-1.587-1.295-0.758c-0.875,1.388-5.464,8.436-2.558,9.796c3.772,1.766,6.271-4.255,7.262-6.885 c0.304-0.808-0.965-1.308-1.371-0.578c-2.206,3.96,2.027,6.27,5.157,3.536c1.328-1.16,3.15-2.747,2.881-4.689 c-0.153-1.101-1.688-0.436-2.137-0.084c-0.991,0.776-7.61,7.429-4.212,8.534c3.96,1.288,8.636-5.643,10.605-8.206 c-0.432-0.253-0.863-0.505-1.295-0.758c-0.787,1.513-3.6,5.72-2.333,7.425c0.219,0.294,0.481,0.409,0.847,0.345 c1.644-0.294,2.851-2.355,3.911-3.477c1.404-1.484,2.392,0.462,3.896,1.148c4.396,2.006,7.931-4.104,9.641-7.017 c0.491-0.836-0.806-1.591-1.295-0.758c-1.625,2.769-4.58,8.313-8.505,6.003c-0.721-0.424-1.581-1.707-2.515-1.707 c-1.57,0-2.747,1.747-3.667,2.773c-2.387,2.666,0.693-2.785,1.314-3.979c0.459-0.883-0.72-1.506-1.295-0.758 c-0.854,1.111-1.775,2.167-2.71,3.21c-0.707,0.79-1.466,1.525-2.234,2.254c-0.257,0.243-3.767,2.461-3.641,1.776 c0.335-1.828,2.31-3.655,3.544-4.898c1.835-1.849-1.862,1.956-1.05,1.091c-0.508,0.395-1.015,0.788-1.522,1.183 c-2.008-0.513-2.705-1.243-2.092-2.19c-0.457-0.193-0.914-0.386-1.371-0.578c-0.328,0.871-0.728,1.7-1.145,2.531 c-0.62,1.238-4.406,3.866-3.55,1.079c0.577-1.88,1.687-3.707,2.732-5.365c-0.432-0.253-0.863-0.505-1.295-0.758 c-1.522,3.253-3.382,6.456-5.82,9.104c-0.553,0.6-4.986,4.088-4.255-0.784c0.201-1.337,0.949-2.581,1.619-3.729 c0.551-0.944,1.25-1.791,1.974-2.605c0.394-0.441,2.243-1.944,1.386-0.436c-1.058,1.863-3.002,3.444-4.676,4.723 c-2.249,1.716-5.183,3.079-4.252-1.311c1.006-4.749,5.503-8.842,9.717-10.936C35.949,0.95,35.188-0.343,34.325,0.086 L34.325,0.086z"/>\r
  <path d="M17.705,6.149c4.844,0.46,10.066,0.952,14.866-0.026c0.947-0.193,0.546-1.64-0.398-1.447 c-4.648,0.948-9.775,0.42-14.467-0.026C16.742,4.558,16.75,6.059,17.705,6.149L17.705,6.149z"/>\r
  <path d="M73.839,13.123c5.137,1.601,13.068-5.896,16.396-8.526c-0.393-0.303-0.785-0.605-1.178-0.909 c-2.965,4.024-5.973,8.018-9.006,11.989c-3.881,5.08-7.712,10.938-12.543,15.192c-0.728,0.641,0.338,1.697,1.061,1.061 c4.677-4.119,8.344-9.727,12.122-14.641c3.265-4.246,6.484-8.531,9.661-12.844C90.9,3.7,89.782,3.055,89.174,3.536 c-2.719,2.149-10.637,9.48-14.937,8.14C73.312,11.388,72.918,12.836,73.839,13.123L73.839,13.123z"/>\r
  <path d="M79.083,16.047c4.24-2.226,13.07-2.992,15.363-8.048c0.33-0.728-0.362-1.596-1.166-1.355 c-2.436,0.728-4.558,3.172-6.148,5.013c-2.701,3.128-1.733,7.558,2.788,4.679c2.242-1.428,3.884-4.233,5.197-6.472 c0.425-0.724-1.527-0.022-0.053,0.088c1.218,0.092,2.351-0.367,3.467-0.802c0.314-0.122,13.683-7.056,8.152-8.577 c-3.808-1.047-9.869,9.673-11.22,12.178c-1.656,3.071-1.266,7.479,2.846,4.199c0.989-0.79,9.202-9.808,4.883-10.704 c-0.347-0.071-0.651,0.048-0.847,0.345c-1.67,2.526-0.65,7.192,2.947,5.808c1.353-0.521,2.586-1.479,3.79-2.267 c1.241-0.813,5.406-3.459,3.909,0.065c-0.331,0.781-2.038,4.104-3.025,3.564c1.749,0.955,3.194,0.727,4.937,0.029 c0.887-0.355,0.5-1.807-0.398-1.447c-2.567,1.028-7.533-3.086-8.486,1.265c-0.478,2.181,2.471,2.936,3.933,2.329 c2.214-0.919,7.898-10.394,2.911-9.309c-1.693,0.368-3.09,1.28-4.537,2.207c-1.684,1.079-5.193,4.226-5.07,0.085 c0.105-3.545-1.487,1.916-2.311,3.142c-0.53,0.791-5.583,6.092-5.047,3.56c0.938-4.423,5.199-8.873,8.293-11.934 c0.264-0.261,2.646-1.719,1.65-0.61c-0.926,1.031-2.516,1.788-3.69,2.49c-1.163,0.695-5.667,3.901-7.067,2.852 c-0.322-0.241-0.846-0.06-1.026,0.269c-1.177,2.144-2.592,4.147-4.327,5.873c-2.763,1.215-3.564,1.003-2.408-0.636 c0.531-0.961,1.367-1.791,2.114-2.585c1.074-1.14,2.308-2.167,3.633-2.998c-0.211-0.655-0.499-0.646-0.865,0.026 c-0.697,0.575-1.428,1.104-2.191,1.587c-1.56,1.04-3.199,1.896-5.074,2.12c-2.245,0.268-4.637,1.64-6.612,2.677 C77.469,15.201,78.228,16.496,79.083,16.047L79.083,16.047z"/>\r
</svg>\r
`,Z2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 633 402">\r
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
`;function j2(i){const e=new DOMParser().parseFromString(Z2,"image/svg+xml"),t=Array.from(e.querySelectorAll("path"),s=>new Path2D(s.getAttribute("d")));i.fillStyle=i.strokeStyle="#fff",i.textAlign="center",i.save(),i.translate(65,38),i.scale(480/633,304/402);for(const s of t)i.fill(s);i.restore(),i.save(),i.translate(253,358),i.scale(4.45,4.45),i.fill(mc),i.restore(),i.font="500 79px Arial",i.fillText("iPod",305,599,153),i.font="500 27px Arial",i.fillText("Special Edition",305,645),i.save(),i.beginPath(),i.roundRect(278,672,54,42,7),i.fill(),i.globalCompositeOperation="destination-out",i.font='300 31px "Helvetica Neue", Arial, sans-serif',i.fillText("U2",305,703),i.restore(),i.lineWidth=3.2,i.beginPath(),i.roundRect(251,809,108,49,7),i.stroke(),i.font="bold 30px Arial",i.fillText("30GB",305,845),i.font="10px Arial",i.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451),i.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426);const n=new DOMParser().parseFromString(Ju,"image/svg+xml");i.save(),i.translate(305-221/2,930);for(const s of Array.from(n.querySelectorAll("path")))i.fill(new Path2D(s.getAttribute("d")),"evenodd");i.restore()}const Or=4343114;function K2(i,e){const t=i.geometry.getAttribute("position"),n=[];for(let c=0;c<t.count;c++)n.push(.5-t.getX(c)/6.1,.5+t.getY(c)/10.4);i.geometry.setAttribute("uv",new nt(n,2));const s=Ll(!1),r=Ll(!0);function o({pbr:c,normal:l,tone:u}){e.roughnessMap=c,e.metalnessMap=c,e.normalMap=l,e.normalScale.set(1,1),e.map=u,e.needsUpdate=!0}let a=!1;return o(s),c=>{a!==c&&(a=c,o(a?r:s))}}function Ll(i){const n=document.createElement("canvas");n.width=1220,n.height=2080;const s=n.getContext("2d",{willReadFrequently:!0});if(s.scale(2,2),i)j2(s);else{s.fillStyle=s.strokeStyle="#fff",s.textAlign="center",s.save(),s.translate(253,358),s.scale(4.45,4.45),s.fill(mc),s.restore(),s.font="500 79px Arial",s.fillText("iPod",305,599,153),s.save(),s.translate(305,704),s.scale(1.65,1.65),s.translate(-115.405/2,-32.127/2),new DOMParser().parseFromString(Y2,"image/svg+xml").querySelectorAll("path").forEach(A=>s.fill(new Path2D(A.getAttribute("d")))),s.restore(),s.lineWidth=3.2,s.beginPath(),s.roundRect(251,809,108,49,7),s.stroke(),s.font="bold 30px Arial",s.fillText("30GB",305,845),s.font="10px Arial",s.fillText("Designed by Apple in California   Assembled in China   Model No.: A1136   EMC No.: 2065",305,903,451),s.fillText("Rated 5–30V ⎓ 1A Max.   TM and © 2005 Apple Computer, Inc. All rights reserved.",305,917,426);const y=new DOMParser().parseFromString(Ju,"image/svg+xml");s.save(),s.translate(305-221/2,930),y.querySelectorAll("path").forEach(A=>{s.fill(new Path2D(A.getAttribute("d")),"evenodd")}),s.restore()}const r=1220*2080,o=s.getImageData(0,0,1220,2080).data,a=new Float32Array(r);for(let _=0;_<r;_++)a[_]=o[_*4+3]/255;const c=new Float32Array(r);for(let _=1;_<2079;_++){const y=_*1220;for(let A=1;A<1219;A++){const T=y+A,E=a[T];E===0&&a[T-1]===0&&a[T+1]===0&&a[T-1220]===0&&a[T+1220]===0||(c[T]=(E*4+(a[T-1]+a[T+1]+a[T-1220]+a[T+1220])*2+a[T-1220-1]+a[T-1220+1]+a[T+1220-1]+a[T+1220+1])/16)}}const l=new Uint8Array(r*4),u=new Uint8Array(r*4),h=new Uint8Array(r*4),f=i?[Or>>16,Or>>8&255,Or&255]:[255,255,255],d=i?[216,220,223]:[194,197,201],g=i?19:15,v=i?112:122,m=i?212:184,p=i?.25:.14,M=i?.08:.06;for(let _=0;_<2080;_++){const y=_*1220,A=_>0?_-1:0,T=_<2079?_+1:2079;for(let E=0;E<1220;E++){const S=y+E,b=S*4,C=a[S];if(C===0){l[b]=f[0],l[b+1]=f[1],l[b+2]=f[2],l[b+3]=255,u[b]=255,u[b+1]=g,u[b+2]=255,u[b+3]=255,h[b]=128,h[b+1]=128,h[b+2]=255,h[b+3]=255;continue}let L=Math.imul(E^2654435761,2246822507)^Math.imul(_^3266489909,668265261);L=Math.imul(L^L>>>15,739982445);const U=((L>>>24)/255-.5)*2,F=((L>>>16&255)/255-.5)*2,P=((L>>>8&255)/255-.5)*2,N=U*4*C;l[b]=Math.max(0,Math.min(255,Math.round(f[0]+(d[0]-f[0])*C+N))),l[b+1]=Math.max(0,Math.min(255,Math.round(f[1]+(d[1]-f[1])*C+N))),l[b+2]=Math.max(0,Math.min(255,Math.round(f[2]+(d[2]-f[2])*C+N))),l[b+3]=255;const V=g+(v-g)*C+F*9*C;u[b]=255,u[b+1]=Math.max(0,Math.min(255,Math.round(V))),u[b+2]=Math.round(255-(255-m)*C),u[b+3]=255;const Y=E>0?E-1:0,Z=E<1219?E+1:1219,H=c[A*1220+Y],B=c[A*1220+E],O=c[A*1220+Z],Q=c[y+Y],we=c[y+Z],ge=c[T*1220+Y],z=c[T*1220+E],J=c[T*1220+Z],ce=(O+2*we+J-(H+2*Q+ge))*.25,W=(ge+2*z+J-(H+2*B+O))*.25;let ee=ce*p*C+F*M*C,xe=W*p*C+P*M*C,ke=1;const De=1/Math.hypot(ee,xe,ke);ee*=De,xe*=De,ke*=De,h[b]=Math.round((ee*.5+.5)*255),h[b+1]=Math.round((xe*.5+.5)*255),h[b+2]=Math.round((ke*.5+.5)*255),h[b+3]=255}}function x(_,y){const A=new js(_,1220,2080);return A.flipY=!0,A.colorSpace=y,A.generateMipmaps=!0,A.minFilter=Vn,A.magFilter=Rt,A.anisotropy=8,A.needsUpdate=!0,A}return{pbr:x(u,hn),normal:x(h,hn),tone:x(l,Ut)}}function Js(){const i=document.createElement("canvas");i.width=640,i.height=480;const e=i.getContext("2d");e.scale(2,2);const t=new Ks(i);return t.colorSpace=Ut,t.anisotropy=8,{ctx:e,texture:t}}const Fo=[..."0123456789"],Oo=5;function J2(i){const{ctx:e,texture:t}=Js(),n=[];let s="",r="0",o=!1,a=0,c=0;function l(){const p=Fo.slice();for(s="";s.length<4;)s+=p.splice(Math.floor(Math.random()*p.length),1)[0];n.length=0,r="0",o=!1,a=c=0}function u(){return n.at(-1)?.score==="4A0B"}function h(p,M,x,_,y,A=!1){e.font=(A?"600 ":"")+_+'px "Source Sans 3", sans-serif',e.fillStyle=y,e.fillText(p,M,x)}function f(){const p="#273846",M="#566a7a";e.fillStyle="#f5f7f9",e.fillRect(0,0,320,240);const x=e.createLinearGradient(0,0,0,22);x.addColorStop(0,"#fbfdff"),x.addColorStop(1,"#adbcc9"),e.fillStyle=x,e.fillRect(0,0,320,22),e.textAlign="center",h(o?"Guess History":"1A2B",160,17,17,p,!0),e.textAlign="left",h("Guess",12,42,14,M,!0),e.textAlign="right",h("Result",306,42,14,M,!0);const _=n.slice(a,a+Oo);if(_.length||(e.textAlign="center",h("Guess four different digits.",160,97,17,p),h("A: right position   B: other position",160,120,15,M)),_.forEach((y,A)=>{const T=47+A*23;e.fillStyle=A%2?"#f4f6f9":"#e5ecf2",e.fillRect(0,T,320,23),e.textAlign="left",h(String(a+A+1),12,T+17,14,M),h(y.code.split("").join("  "),51,T+18,18,p,!0),e.textAlign="right",h(y.score,306,T+18,18,p,!0)}),e.textAlign="center",o)h(_.length?a+1+"–"+(a+_.length)+" of "+n.length:"No guesses yet",160,191,16,p),h("Turn to scroll · Center to return",160,222,15,M);else if(u())h("Code cracked in "+n.length+"!",160,191,20,p,!0),h("Center: new game · Play: history",160,222,15,M);else{for(let y=0;y<4;y++){const A=84+y*39,T=y===r.length-1;e.fillStyle=T?"#337ccc":"#e0e7ee",e.fillRect(A,168,35,36),h(r[y]??"–",A+17.5,194,23,T?"#fff":p,!0)}h((r.length===4?"Center: submit":"Center: next digit")+" · Play: history",160,228,15,M)}t.needsUpdate=!0,i()}function d(){a=Math.max(0,n.length-Oo)}function g(){o=!o,c=0,d(),f()}function v(p){c+=p;const M=Math.trunc(c/.2);if(M){if(c-=M*.2,o)a=Math.max(0,Math.min(Math.max(0,n.length-Oo),a+M));else if(!u()){const x=r.slice(0,-1),_=Fo.filter(A=>!x.includes(A)),y=_.indexOf(r.slice(-1));r=x+_[((y+M)%_.length+_.length)%_.length]}f()}}function m(){if(o)return g();if(u())l();else if(r.length<4)r+=Fo.find(p=>!r.includes(p));else{const p=[...r].filter((x,_)=>s[_]===x).length,M=[...r].filter(x=>s.includes(x)).length;n.push({code:r,score:p+"A"+(M-p)+"B"}),r="0",d()}f()}return l(),{texture:t,hint:"Turn to change a digit. Center confirms. Play/Pause opens guess history.",open(){c=0,f()},close(){o=!1,d()},move:v,press:m,pause:g,back(){if(o)g();else if(!u()&&r.length>1)r=r.slice(0,-1),f();else return!1;return!0}}}const $2=[0,15,30,60,90,120],ko=6e4;function Q2(i,e,t=n=>n){const n=Number(Kt("sleepDeadline"));let s=Number.isFinite(n)&&n>0?n:0,r;function o(){clearTimeout(r),s&&(s=0,Vt("sleepDeadline","0"))}function a(){return Math.max(0,Math.ceil((s-Date.now())/ko))}function c(){if(clearTimeout(r),!s)return;const u=a();u?r=window.setTimeout(c,s-Date.now()-(u-1)*ko):(o(),i()),e()}const l={name:"Sleep Timer",value:()=>a()?a()+" "+t("Minutes"):t("Off"),children:$2.map(u=>({name:u?u+" Minutes":"Off",action(){return s=u?Date.now()+u*ko:0,Vt("sleepDeadline",String(s)),c(),"back"}}))};return document.addEventListener("visibilitychange",c),window.addEventListener("pageshow",c),{menu:l,remaining:a,update:c,cancel:o}}function eg(i,e,t,n){const s=Kr(640,64,()=>{}),r=s.image.getContext("2d"),o=new Zs({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),a=i(new rt(new on(5.04,.504),o),0,e-1.48,t+.002);a.visible=!1;let c;function l(){clearTimeout(c),a.visible=!1,n()}return{hide:l,show(u){r.clearRect(0,0,640,64),r.font='600 32px "Source Sans 3", sans-serif';const h=Math.min(630,Math.ceil(r.measureText(u).width)+48),f=r.createLinearGradient(0,4,0,60);f.addColorStop(0,"#fff"),f.addColorStop(1,"#d5dee7"),r.fillStyle=f,r.strokeStyle="#788795",r.lineWidth=2,r.beginPath(),r.roundRect((640-h)/2,4,h,56,8),r.fill(),r.stroke(),r.fillStyle="#252b30",r.textAlign="center",r.textBaseline="middle",r.fillText(u,320,32),s.needsUpdate=!0,a.visible=!0,n(),clearTimeout(c),c=window.setTimeout(l,8e3)}}}async function Tr(i,e){const t=await new Promise((n,s)=>{const r=indexedDB.open("ipod.voiceMemos",1);r.onupgradeneeded=()=>r.result.createObjectStore("recordings"),r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)});try{return await new Promise((n,s)=>{const r=t.transaction("recordings",i),o=e(r.objectStore("recordings"));r.oncomplete=()=>n(o.result),r.onabort=()=>s(r.error)})}finally{t.close()}}function tg(i,e,t){const n={name:"Voice Memos",children:[],prepare:T},s=new Audio;let r=[],o,a,c=!1,l=!1,u=!1,h=0,f=0,d=0,g,v=Kt("memoQuality")==="Stereo"?"Stereo":"Mono",m="";const p=new Intl.DateTimeFormat("en-US",{month:"numeric",day:"numeric"}),M=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),x=new Map;function _(P){const N=x.get(P);if(N)return N;const V=p.format(P)+" "+M.format(P),Y={name:V},Z={initialIndex:()=>0,name:"Delete",heading:"Delete "+V+"?"};let H=!1;async function B(){if(!H){H=!0;try{await Tr("readwrite",O=>O.delete(P))}catch{H=!1,Z.heading="Could not delete. Retry?",A();return}g===P&&E(),r=r.filter(O=>O!==P),x.delete(P),A(),t(Y,Z)}}return Z.children=[{name:"Cancel",action:()=>"back"},y("Delete",()=>{B()})],Y.children=[y("Play",()=>{S(P)}),Z],x.set(P,Y),Y}function y(P,N,V){return{name:P,value:()=>V??"",action(){return N(),"stay"}}}function A(){if(c||l)n.children=[{name:c?"Waiting for microphone…":"Saving…"}];else if(a)n.children=[y("Retry Save",()=>{C()}),{name:m}];else if(o){const P=o.state==="paused";n.children=[y(P?"Resume":"Pause",b),y("Stop and Save",L)]}else n.children=[y("Record Now",()=>{U()}),y("Quality",()=>{v=v==="Mono"?"Stereo":"Mono",Vt("memoQuality",v),A()},v==="Stereo"?"High":"Low"),...r.map(_)],m&&n.children.splice(1,0,{name:m});u&&i()}async function T(){u=!0,A();try{r=(await Tr("readonly",P=>P.getAllKeys())).map(Number).reverse()}catch{m="Local storage unavailable"}A()}function E(){f++,g=void 0,s.pause();const P=s.getAttribute("src");P&&(s.removeAttribute("src"),s.load(),URL.revokeObjectURL(P))}async function S(P){if(g===P&&!s.paused){s.pause(),A();return}g!==P&&E();const N=++f;try{if(g!==P){const V=await Tr("readonly",Y=>Y.get(P));if(!u||N!==f)return;s.src=URL.createObjectURL(V),g=P}e(),await s.play()}catch{N===f&&(E(),m="Unable to play memo")}A()}s.onended=()=>{E(),A()};function b(P=n){if(P!==n){for(const[N,V]of x)V===P&&S(N);return}if(o?.state==="recording")o.pause();else if(o?.state==="paused")o.resume();else if(g!==void 0){S(g);return}A()}async function C(){if(!(!a||l)){l=!0,A();try{await Tr("readwrite",P=>P.add(a,d)),r=[d,...r],a=void 0,m=""}catch{m="Could not save locally"}finally{l=!1,A()}}}function L(){o&&o.state!=="inactive"&&o.stop()}async function U(){if(c||o||l||a)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){m="Microphone unavailable",A();return}E(),c=!0;const P=++h;A();let N;try{const V=v==="Stereo";if(N=await navigator.mediaDevices.getUserMedia({audio:{channelCount:{ideal:V?2:1},sampleRate:{ideal:V?44100:22050}}}),P!==h){N.getTracks().forEach(B=>B.stop());return}const Y=N,Z=new MediaRecorder(Y),H=[];Z.ondataavailable=B=>{B.data.size&&H.push(B.data)},Z.onstop=()=>{Y.getTracks().forEach(B=>B.stop()),o=void 0,H.length?(a=new Blob(H,{type:Z.mimeType||H[0].type}),C()):(m="No audio recorded",A())},e(),Z.start(),o=Z,d=Date.now(),m=""}catch(V){N?.getTracks().forEach(Y=>Y.stop()),P===h&&(m=V instanceof DOMException&&V.name==="NotAllowedError"?"Microphone access denied":"Microphone unavailable")}finally{P===h&&(c=!1,A())}}function F(){u=!1,h++,c=!1,L(),E()}return window.addEventListener("pagehide",F),{menu:n,toggle:b,close:F}}const ng=[`Dear Steve,

On a train today you might see someone talking to a phone in one language and a stranger hearing them in another. Things like that are becoming ordinary. I wish you were here to see it.`,"I asked an AI to help me build your iPod again. It wrote code in seconds. I spent much longer turning the little iPod over, trying to get the light on its steel back just right. I thought you’d understand.",`Thank you for making the iPod, Steve. You gave us the simple pleasure of picking a song, slipping it into a pocket, and watching the world go by. I wanted to give a little of that back to you.

Su`];function ig(i,e){const t=i.getContext("2d"),n=48,s=new Uint16Array(n+1);let r,o,a=[],c,l=[0,0,0],u=0;function h(b,C){a.forEach((L,U)=>{b[U]!==l[U]&&L.gain.setTargetAtTime(b[U],L.context.currentTime,.012)}),c&&C!==u&&c.gain.setTargetAtTime(10**(C/20),c.context.currentTime,.012),l=b,u=C}const f=new Uint8Array(1024),d=new Float32Array(n),g=320,v=220;let m,p="",M="";const x=matchMedia("(prefers-reduced-motion: reduce)"),_=new Set;let y=0,A=-1/0;function T(b){const C=m===void 0?0:Math.max(0,b-m);if(m!==void 0&&C>=g+v){i.hidden=!0,m=void 0;return}if(y=requestAnimationFrame(T),!o||!t||b-A<(x.matches?200:32))return;A=b,m===void 0&&o.getByteFrequencyData(f);const L=(1-Math.min(1,C/g))**2,U=1-Math.max(0,C-g)/v,F=i.width/2,P=F/n,N=i.height*.8;t.clearRect(0,0,i.width,i.height);const V=e(0),Y=e(1);if(V!==p||Y!==M){const Z=t.createLinearGradient(0,0,i.width,0);Z.addColorStop(0,V),Z.addColorStop(1,Y),t.fillStyle=Z,p=V,M=Y}for(let Z=0;Z<n;Z++){if(m===void 0){let O=0;for(let Q=s[Z];Q<s[Z+1];Q++)O=Math.max(O,f[Q]);d[Z]=(O/255)**2*(N-3)}const H=2+d[Z]*L,B=U*Math.min(1,(n-Z)/6);for(const O of[F+Z*P,F-(Z+1)*P])t.globalAlpha=B,t.fillRect(O+1,N-H,P-2,H),t.globalAlpha=B*.2,t.fillRect(O+1,N+2,P-2,H*.19)}}function E(){if(cancelAnimationFrame(y),!o||document.hidden||!_.size&&(i.hidden||x.matches)){m=void 0,i.hidden=!0;return}_.size?(m=void 0,i.hidden=!1):m??=performance.now(),y=requestAnimationFrame(T)}document.addEventListener("visibilitychange",E);function S(b,C=!1){let L=!1;b.addEventListener("playing",()=>{_.add(b),E()});for(const U of["pause","waiting","ended","emptied","error"])b.addEventListener(U,()=>{_.delete(b),E()});return async function(){if(!(!t||!window.AudioContext))try{if(r??=new AudioContext,r.state!=="running"&&await r.resume(),L)return;if(!o){const P=r.createAnalyser();P.fftSize=f.length*2,P.smoothingTimeConstant=.78;for(let N=0;N<=n;N++){const V=40*350**(N/n);s[N]=Math.min(f.length,Math.max(N?s[N-1]+1:1,Math.round(V*P.fftSize/r.sampleRate)))}P.connect(r.destination),o=P}let F=r.createMediaElementSource(b);C&&(a=[160,1100,4500].map((P,N)=>{const V=r.createBiquadFilter();return V.type=["lowshelf","peaking","highshelf"][N],V.frequency.value=P,V.gain.value=l[N],F.connect(V),F=V,V}),c=r.createGain(),c.gain.value=10**(u/20),F.connect(c),F=c),F.connect(o),L=!0,E()}catch{E()}}}return{connect:S,configure:h}}const sg="modulepreload",rg=function(i){return"/ipod/"+i},Dl={},$u=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(l){return Promise.all(l.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=o?.nonce||o?.getAttribute("nonce");s=c(t.map(l=>{if(l=rg(l),l in Dl)return;Dl[l]=!0;const u=l.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":sg,u||(f.as="script"),f.crossOrigin="",f.href=l,a&&f.setAttribute("nonce",a),document.head.appendChild(f),u)return new Promise((d,g)=>{f.addEventListener("load",d),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};function og(i,e,t){const n=getComputedStyle(e),s=e.offsetTop,r=e.offsetWidth,o=e.firstElementChild.clientHeight;i.save(),i.fillStyle=getComputedStyle(e.closest(".ipod-lcd")).backgroundColor,i.fillRect(0,s,i.canvas.width,i.canvas.height-s),i.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,i.textBaseline="middle";for(const a of Array.from(e.children)){const c=a,l=c.offsetTop,u=c.classList.contains("selected");if(u){const v=i.createLinearGradient(0,l,0,l+o);v.addColorStop(0,"#6eb6f8"),v.addColorStop(1,"#2371ce"),i.fillStyle=v,i.fillRect(0,l,r,o)}i.fillStyle=u?"white":n.color;const h=l+o/2,f=c.querySelector(".lcd-setting-value"),d=c.querySelector(".lcd-menu-arrow"),g=f?f.offsetLeft:r-(d?38:14);i.save(),i.beginPath(),i.rect(14,l,Math.max(0,g-14),o),i.clip(),i.fillText(c.firstChild?.textContent??"",14,h),i.restore(),f&&i.fillText(f.textContent??"",f.offsetLeft,h),d&&(i.beginPath(),i.moveTo(r-28,h-8),i.lineTo(r-20,h),i.lineTo(r-28,h+8),i.lineWidth=4,i.strokeStyle=i.fillStyle,i.stroke())}if(!t.hidden){const a=i.canvas.width,c=i.createLinearGradient(r,0,a,0);c.addColorStop(0,"#b8c1ca"),c.addColorStop(.17,"#dbe2e8"),c.addColorStop(1,"#eaf0f4"),i.fillStyle=c,i.fillRect(r,s,a-r,t.offsetHeight);const l=t.firstElementChild,u=i.createLinearGradient(r,0,a,0);u.addColorStop(0,"#6388ae"),u.addColorStop(.09,"#77a3cf"),u.addColorStop(.24,"#b9d8ef"),u.addColorStop(.36,"#89b5df"),u.addColorStop(.6,"#7caddd"),u.addColorStop(1,"#94bfe9"),i.fillStyle=u,i.fillRect(r,s+l.offsetTop,a-r,l.offsetHeight)}i.restore()}function ag(i,e){const t=document.createElement("canvas");t.width=640,t.height=480,t.setAttribute("layoutsubtree",""),t.setAttribute("content","drawable"),i.setAttribute("drawable","");const n=document.createElement("div");n.className="lcd-source",n.setAttribute("aria-hidden","true"),n.append(t),document.body.append(n);const s=t.getContext("2d"),r=document.createElement("canvas");r.width=t.width,r.height=t.height;const o=r.getContext("2d"),a=r.cloneNode(),c=a.getContext("2d"),l=new Ks(r);l.colorSpace=Ut,l.anisotropy=8;const u=matchMedia("(prefers-reduced-motion: reduce)");let h,f=0,d=!1;function g(){l.needsUpdate=!0,e()}function v(){const E=h;if(h=void 0,!E&&f&&!u.matches)return;if(cancelAnimationFrame(f),f=0,!E||u.matches||!d){o.drawImage(t,0,0),d=!0,g();return}c.drawImage(r,0,0);const S=performance.now(),{width:b,height:C}=r,L=i.querySelector("header").offsetHeight,U=C-L,F=E==="forward"?1:-1;function P(N){const V=u.matches?1:Math.min(1,(N-S)/180),Y=F*Math.round(b*V*(2-V));o.drawImage(t,0,0,b,L,0,0,b,L),o.drawImage(a,0,L,b,U,-Y,L,b,U),o.drawImage(t,0,L,b,U,F*b-Y,L,b,U),g(),f=V<1?requestAnimationFrame(P):0}P(S)}let m=!!(s.drawElementImage&&t.requestPaint),p=0,M=!1;const x=i.querySelector("header");let _="",y=-1;async function A(){if(!M){M=!0;try{const{default:E}=await $u(async()=>{const{default:b}=await import("./html2canvas.esm-DXEQVQnt.js");return{default:b}},[]);let S;do{S=p;const b=await E(i,{useCORS:!0,scale:1,width:640,height:480,logging:!1,ignoreElements:C=>C.tagName==="CANVAS"||C.tagName==="MAIN"||C.id==="startup"});S===p&&(s.drawImage(b,0,0),_=x.outerHTML,v())}while(S!==p&&y!==p)}finally{M=!1}}}function T(E){E&&(h=E),p++,m?t.requestPaint():A()}if(m){let E=-1;t.append(i),t.addEventListener("paint",()=>{if(!(!m||E===p))try{s.drawElementImage(i,0,0,640,480),E=p,v()}catch{m=!1,n.append(i),T()}})}else n.append(i);return{texture:l,requestPaint:T,paintSelection(E,S){if(m||!d||h||_!==x.outerHTML){T();return}y=++p,og(s,E,S),v()},get paintingSnapshot(){return M}}}const cg="data:audio/wav;base64,UklGRqQKAABXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YYAKAAAAAAAAAAAsACwAhgBZAAAAAABZAFkAAACn/wAAhgBZAPT+9P5ZAFkAp/9N/9T/hgCzACwAWQCzAIYAswDfAIYALAB6//T+Tf8AAAAA3wCSAQAA1P+GALMAZgFmAVkAev8sAN8ALAAsAIYAhgCGAAAAp/9ZAIYATf8h/wAATf96/1kATf+a/kH+uv3b/IH8mv6GACwAAACn/9T/swA5Ad8ALAAsAIH87vrU/3r/uv3U/ywAIf8U/qf/3wAAAN8AOQGGAHr/B/3B+hv7NP3H/pr++/t0+/T+swBmAewBOQHfADkBZgGzAL8B7AGzAJ8C+QLsAZIBZgEMAYYAvwGzAOwBjASSAdT/LADfAAwB3wAsAK78x/4MAfv7gfzH/kH+bv70/nr/jv30/gwBjv0U/tT/bv4U/hT+Qf6a/lkAZgGzAAwBkgFmAQAAbv5B/iH/WQAsADkBvwEh//T+swDfACwAIf/H/nr/DAHfAN8ARgJZAPT+OQFyAjkB5/37+2H9If/sAQUE3wCO/Xr/7AEMAW7+uv05AWYBWQDMAvkCOQH0/jT9FP4MAXICOQFyApIBbv5ZAFkAIf8AANT/mv4H/dT/AABN//kCswAU/m7+5/3n/fT+kgH0/gf9swBB/tv8AACGAHr/Qf4U/pr+bv7n/UH+If9u/sf+9P4U/uf99P6zAHr/x/4sAAAAswDfAE3/mv4h/9T/p//U/wwBJQMFBJIB1P/U/9T/1P/U/7MAhgAsALMAkgFGAhkCvwFGAp8CkgHn/dv8hgCSAZIB5QRsBVID7AFmAZIBev8AAOUEMgTfAAwBDAEMAQwBWQCn/6f/hgCGABT+lPrh+Qf9p/96/7r9bv4sAE3/x/6n/wAAAAC1+RDskeFK5mH9KBzZMX8xVRyO/evh2dXY3ALy2AqCHHsfXRJGAqL0tutD8Cf8ZQjXEaMUKg5h/YPuV+c36IL1bAXKEN0VUBHFBY/2nPA19jT9pQa9DyoOXwSU+uLy4vJU/DcPwCi6KyUKGOJuyWjFE9eP9u8aZTbkOfsip//Y4yzZ8t6j7dT/PRMuIPUe0Q0V9zfo/uYC8uwBJBFcGd0V3gfI91zyHPTo9k3/MgRmAQAALABmAYYALABfBPkC9P5mAX8DUgPZA1IDOQH0/o79Qf4sAJr+gfz0/nICEgXFBdkDAAAb+074m/cB+RT+fwOlBtIGfwOa/kj7+/s0/SH/nwLMAmYBWQDn/Sf8zvu6/fT+If/sAawDUgNGAiH/J/zO+xT+WQCSAX8D7AHfAFIDZgEU/o79x/5N/7r9bv7fAL8BcgLfAOf9NP1u/qf/1P8h/+f9jv2O/dv8jv2a/m7+Tf85AcwCOQFh/TT95/0H/W7+p/96/yH/FP66/a789P4ZAm7+uv1GAgwBmv70/mYBcgJB/if8FP66/dv8Qf70/tT/3wCGAE3/5/2a/kH+FP4ZAn8DDAHU/wAAswBN/0H+WQBN/479FP4h/xkCjAQlA9T/ev8ZAsf+NP2GAEH+Tf+sAyUDWQCa/tT/If8h/wwBmv6zAOUEzAKn/0H+p/8sACH/9P4sAOwBDAFN//T+If/U/ywA7AFSAwAAFP45AZIBLAAh/7r9bv4AAAwBev8U/t8ADAFN//T+If9mAZ8CkgFB/hT+hgAH/Sf8If8AACwAp/+n/6f/9P7b/Af91P+zADkB9P50+/v7mv4sAEH+p/8lAywATf8AAAAAswAsAE3/ev9yAlkAQf7sAQAATf8lA38DZgF6/wAA1P8AAIYAx/4MAX8DGQKGAAAAWQDU/9T/swBZACwALADU/3r/p/9N//T+x/4h/4YAAABN/wAAp/9N/3r/p/9N/03/Tf/H/oYA3wB6/98ARgI5AXr/If/fAOwBLAAh/1kAWQDU/1kAhgAsAHr/1P8MAd8A3wAsAKf/swAMAaf/mv56/7MALAAAALMAGQIlA+wBLABZADkB3wDU/7MAOQGzADkBLABN/98AvwEMAU3/If+zAFkA1P8AAG7+Yf30/jkBGQJZAPT+1P8sAKf/LAAAAKf/AADU/3r/1P8MAXICDAF6/wAAWQAsAFkAWQAsAAAAswCGACwA3wCGAIYADAGzACwALADfAKf/ev85Acf+uv0AAHr/x/5N/wAAev9B/nr/AAB6/4YAWQAAAIYAhgDU/3r/p/8sAIYAp/8AAHICJQO/AQAAp/9ZAHr/ev+zAFkALACGACwA1P/U/9T/Tf/U/4YAp//U/7MAhgCGAHr/5/3b/GH9Tf96/ywAkgE5AbMAhgBZAFkAWQCGAIYAswCGAAAALAAsACwAhgCGAIYA3wDMAjIEnwLfANT/If8h/03/1P8sAKf/p/9mASwAbv70/sf+mv7U/2YBzALsAdT/Tf96/5r+Qf7U/1kALABN/yH/3wAsAE3/DAGGAJr+9P4AAKf/x/66/SH/cgJmAaf/DAFmAYYAhgBZAIYALAB6/0H+x/6zAFkAIf+a/sf+p/8AACwALADH/iH/DAEsAE3/p/9N/8f+mv4h/5r+bv5N/8f+9P4h/0H+9P4sADkBev/0/jkBev9B/iwAp/8h/03/ev9N/3r/WQCn/03/1P9N/3r/p/+n/3r/p//U/3r/p/96/03/hgA5AQwBWQDU/3r/If9ZAGYBWQDU/wAA1P/U/9T/p/8AAIYAZgFGAmYB1P+zABkCOQEAAKf/ZgG/AfT+9P4sAPT+Tf/U//T+If8AAN8AOQEAAE3/ZgFmAXr/LACzAAAA9P56/zkB1P96/wAA9P7U/4YAp/8h/6f/hgDU/1kADAEsAN8AkgGzACwAWQCGAIYAhgBZAFkAswAAACH/p/+zADkBDAGGADkBDAGGADkBswDU/9T/1P+n/wAAWQCn/9T/LAD0/nr/WQBN/8f+Tf8sALMAAADH/nr/DAEAAHr/WQCzALMALAAMATkBAABZAAAAIf8AALMAswBZAFkAhgCGALMAWQB6/yH/p/8sAIYALADU/6f/p/9ZAKf/x/4AAIYALADU/9T/AAAAACwAp/96/wAAp//U/ywAAAB6/yH/1P8sANT/AAAsAFkAp/9N/yH/ev+n/8f+p/85AdT/ev8sACwALAAsACwAWQCGACwAAADU//T+x/5N/03/ev8AAIYAAAAh/3r/9P70/qf/p/+n/6f/LACGAAAAhgBZAE3/ev/U/6f/1P8sALMAWQAsAFkAAACn/9T/1P96/6f/AACGAIYAWQCzAIYALABZAFkAAACn/9T/WQCzAFkAAACn/3r/p/+n/6f/p//U/ywALAAsAFkA1P9N/6f/AADU/6f/p/8AAFkAAACn/9T/p/8AAFkAAACn/9T/LADU/wAAhgAAAKf/AADU/9T/AADU/6f/AAAAAKf/LAAsANT/AAAsACwAAAAsACwA1P/U/9T/1P/U/wAAAAAAAAAAAAAAANT/1P8sAAAA1P8sACwALAAAANT/AAAAAAAAAAAAAAAAAAAAANT/AAAsACwAAAAAAAAA1P8AAAAAAAAAAAAALAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";let Wn,Ms,Bo,Il=0;function Qu(i){return Bo??=fetch(cg).then(e=>{if(!e.ok)throw new Error(`Click-wheel sound returned HTTP ${e.status}`);return e.arrayBuffer()}).then(e=>i.decodeAudioData(e)).catch(e=>{throw Bo=void 0,e}),Bo}async function lg(){window.AudioContext&&(Wn??=new AudioContext({latencyHint:"interactive"}),await Qu(Wn))}function ug(){const i=Wn;if(!i)return;const e=++Il,t=performance.now();Promise.all([Qu(i),i.state==="running"?void 0:i.resume()]).then(([n])=>{if(e!==Il||performance.now()-t>150)return;Ms||(Ms=i.createGain(),Ms.gain.value=.5,Ms.connect(i.destination));const s=i.createBufferSource();s.buffer=n,s.connect(Ms),s.start()}).catch(()=>{})}function Nl(){window.AudioContext&&(Wn??=new AudioContext({latencyHint:"interactive"}),Wn.state!=="running"&&Wn.resume().catch(()=>{}))}function hg(){if(!Wn||Wn.state!=="running")return;const i=Wn;for(let e=0;e<6;e++){const t=i.currentTime+Math.floor(e/2)*.85+e%2*.21,n=i.createOscillator(),s=i.createGain();n.frequency.value=880,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.12,t+.01),s.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(s).connect(i.destination),n.onended=()=>{n.disconnect(),s.disconnect()},n.start(t),n.stop(t+.16)}}function Ul(i){const[e,t,n]=i.replace(",",".").split(":").map(Number);return e*3600+t*60+n}function dg(i){const e=[];for(const t of i.trim().replace(/\r/g,"").split(/\n[ \t]*\n/)){const n=t.match(/^(?:\d+\n)?(\d+:\d{2}:\d{2}[,.]\d{3}) --> (\d+:\d{2}:\d{2}[,.]\d{3})[^\n]*\n([\s\S]+)/);if(!n)continue;const s=Ul(n[1]),r=Ul(n[2]);r>s&&e.push({start:s,end:r,text:n[3].trim()})}return e.sort((t,n)=>t.start-n.start)}function fg(i,e){const t=document.createElement("section");t.className="lcd-lyrics";let n=[],s="",r,o,a=-1,c=0,l,u;function h(){clearTimeout(u),l=void 0}function f(){const d=i(),g=n.findIndex(p=>p.end>d),v=g>=0&&n[g].start<=d?g:-1,m=g<0?Math.max(0,n.length-1):g;return a===v&&c===m?!1:(a=v,c=m,!0)}return{panel:t,follow:h,sync:f,async open(d){if(h(),o===d&&n.length)return;r?.abort();const g=r=new AbortController;o=d,n=[],s="Loading lyrics…";try{const v=await fetch("/ipod/"+d,{signal:g.signal});if(!v.ok)throw new Error("Unavailable subtitles");const m=dg(await v.text());if(g.signal.aborted)return;n=m}catch{if(g.signal.aborted)return}s="Lyrics unavailable",f(),e()},turn(d){n.length&&(l=Math.max(0,Math.min(n.length-1,(l??c)+d)),clearTimeout(u),u=window.setTimeout(()=>{h(),e()},3e3),e())},render(){if(f(),t.replaceChildren(),!n.length){t.textContent=s;return}const d=Math.max(0,Math.min((l??c)-1,n.length-3));for(let g=d;g<Math.min(d+3,n.length);g++){const v=document.createElement("p");v.textContent=n[g].text,v.classList.toggle("current",g===a),t.append(v)}}}}const pg="/ipod/assets/shuffle-1766485-CcEcisVS.png",mg="/ipod/assets/repeat-8462984-Dvc8Fgxi.png";function eh(i){const e=Number(Kt("rating."+i.file));return Number.isInteger(e)&&e>=0&&e<=5?e:0}function Fl(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function gg(i,e,t,n,s){const r=new Audio,o=e.connect(r,!0);r.preload="none",r.volume=t.playbackVolume;let a=[],c=[],l=t.shuffle;function u(z){if(z==="Songs")return Fl(c);if(z!=="Albums")return c.slice();const J=new Map;for(const ce of c){const W=JSON.stringify([ce.artist,ce.album]);J.has(W)||J.set(W,[]),J.get(W).push(ce)}return Fl([...J.values()]).flatMap(ce=>ce.sort((W,ee)=>W.track-ee.track))}function h(){const z=a[f];z&&t.shuffle!==l&&(a=u(t.shuffle),f=a.indexOf(z)),l=t.shuffle,r.volume=t.playbackVolume,r.playbackRate=z?.kind==="audiobook"?t.audiobookRate:1;const J=z?.gainDb;e.configure(t.eq,t.soundCheck&&typeof J=="number"&&Number.isFinite(J)?Math.max(-24,Math.min(12,J)):0)}let f=-1,d="",g=0,v="progress",m,p=-1;const M=document.createElement("section");M.className="lcd-playing",M.innerHTML=`<div class="lcd-counter"><span class="lcd-track-count"></span><span class="lcd-play-modes"><i class="lcd-repeat-mode" aria-label="Repeat"></i><i class="lcd-shuffle-mode" aria-label="Shuffle"></i></span></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-rating" role="img"></div>
    <div class="lcd-times"><span></span><span></span></div>`;const x=M.querySelector(".lcd-rating");for(let z=0;z<5;z++)x.append(document.createElement("span"));const _=fg(()=>r.currentTime,()=>{v==="lyrics"&&!M.hidden&&i()});M.append(_.panel);const y=M.querySelector("img");y.onload=i,y.onerror=()=>{v==="artwork"&&(v="rating"),i()};const A=M.querySelector(".lcd-track-count"),T=M.querySelector(".lcd-repeat-mode"),E=M.querySelector(".lcd-shuffle-mode");T.style.setProperty("--play-mode-icon",`url("${mg}")`),E.style.setProperty("--play-mode-icon",`url("${pg}")`);const[S,b,C]=Array.from(M.querySelectorAll(".lcd-credits > *")),L=M.querySelector(".lcd-level > div"),[U,F]=Array.from(M.querySelectorAll(".lcd-times span"));function P(z){return`${Math.floor(z/60)}:${String(z%60).padStart(2,"0")}`}function N(){clearTimeout(m),_.follow(),v="progress"}function V(z){v="volume",r.volume=t.adjustPlaybackVolume(z),clearTimeout(m),m=window.setTimeout(()=>{N(),M.hidden||i()},2e3),i()}function Y(){d="",o(),r.play().catch(z=>{z.name!=="AbortError"&&(d="Unable to play",i())})}let Z,H;function B(){if(H?.kind==="audiobook"){const z=r.ended?0:Z??r.currentTime;Vt("book."+H.file,String(z))}}function O(z){const J=z.chapters;if(!J?.length)return-1;const ce=J.findIndex(W=>W.start>(Z??r.currentTime));return ce<0?J.length-1:ce-1}let Q=0;function we(){a[f]&&(B(),Vt("playback",JSON.stringify({file:a[f].file,seconds:r.ended&&H?.kind==="audiobook"?0:Z??r.currentTime,queue:a.map(z=>z.file),original:c.map(z=>z.file)})),Q=performance.now())}r.onloadedmetadata=()=>{Z!==void 0&&Number.isFinite(r.duration)&&(r.currentTime=Math.min(Z,r.duration),Z=void 0)},r.addEventListener("seeked",we),window.addEventListener("pagehide",we),document.addEventListener("visibilitychange",()=>{document.hidden&&we()});function ge(z,J,ce){const W=v==="lyrics";B(),N(),f=z;const ee=a[z];H=ee;const xe=ee.kind==="audiobook"?Number(Kt("book."+ee.file)):0;Z=ce??J??(Number.isFinite(xe)&&xe>0?xe:void 0),g=eh(ee);const ke="/ipod/";r.src=ke+ee.file,W&&ee.lyrics&&(v="lyrics",_.open(ee.lyrics)),h(),y.getAttribute("src")!==ke+ee.cover&&(y.src=ke+ee.cover),b.textContent=ee.artist,C.textContent=ee.album,J===void 0?(Y(),we()):(r.preload="metadata",r.load()),i()}return r.onplay=i,r.onpause=()=>{we(),i()},r.ondurationchange=r.ontimeupdate=()=>{if(!r.paused&&performance.now()-Q>=5e3&&we(),v==="lyrics"){!M.hidden&&_.sync()&&i();return}!M.hidden&&v!=="volume"&&(p!==Math.floor(r.currentTime)||M.dataset.duration!==String(r.duration))&&i()},r.onerror=()=>{d="Unable to play",i()},r.onended=()=>{!r.ended||!a[f]||(H?.kind==="audiobook"?we():s(a[f]),t.repeat==="One"?ge(f):f+1<a.length?ge(f+1):t.repeat==="All"&&a.length?ge(0):i())},{applySettings:h,restore(z){const J=Kt("playback");if(!(!J||f>=0))try{const ce=JSON.parse(J);if(!ce||!Number.isFinite(ce.seconds)||ce.seconds<0)return;const W=new Map(z.map(ke=>[ke.file,ke])),ee=W.get(ce.file);if(!ee)return;const xe=ke=>Array.isArray(ke)?ke.flatMap(De=>W.get(De)??[]):[];a=xe(ce.queue),a.includes(ee)||(a=[ee]),c=xe(ce.original),c.includes(ee)||(c=a.slice()),ge(a.indexOf(ee),ce.seconds)}catch{}},panel:M,get volume(){return Math.min(r.volume,t.volumeLimit)},get active(){return f>=0},get paused(){return r.paused},clearRemote(){y.removeAttribute("src"),y.removeAttribute("crossorigin"),S.textContent=b.textContent=C.textContent=A.textContent=""},render(z){if(z){S.textContent=z.title,b.textContent=z.artist??"",C.textContent=z.album??"",A.textContent=z.counter,T.hidden=E.hidden=!0,z.cover&&y.getAttribute("src")!==z.cover&&(y.crossOrigin="anonymous",y.src=z.cover),z.cover||y.removeAttribute("src"),M.dataset.mode=z.seeking?"seek":z.volume!==void 0?"volume":"progress",U.textContent=P(Math.floor(z.time)),F.textContent="−"+P(Math.max(0,Math.ceil(z.duration-z.time))),L.style.width=100*(z.volume??(z.duration?Math.min(1,z.time/z.duration):0))+"%";return}const J=a[f],ce="/ipod/"+J.cover;y.getAttribute("src")!==ce&&(y.src=ce),C.textContent=J.album;const W=O(J);S.textContent=J.chapters?.[W]?.title??J.title,b.textContent=W>=0?J.title:J.artist,A.textContent=d||(W>=0?`Chapter ${W+1} of ${J.chapters.length}`:`${f+1} of ${a.length}`),T.hidden=t.repeat==="Off",T.dataset.mode=t.repeat==="One"?"one":"all",T.setAttribute("aria-label",t.repeat==="One"?"Repeat one":"Repeat all"),E.hidden=t.shuffle==="Off",E.dataset.mode=t.shuffle==="Albums"?"albums":"songs",E.setAttribute("aria-label",t.shuffle==="Albums"?"Shuffle albums":"Shuffle songs");const ee=Number.isFinite(r.duration)?r.duration:0;p=Math.floor(r.currentTime),M.dataset.duration=String(r.duration),M.dataset.mode=v,v==="lyrics"&&_.render(),v==="rating"&&(Array.from(x.children).forEach((ke,De)=>{ke.textContent=De<g?"★":"·"}),x.setAttribute("aria-label",g+" of 5 stars")),U.textContent=P(p),F.textContent=ee?"−"+P(Math.ceil(Math.max(0,ee-r.currentTime))):"−–:––";const xe=v==="volume"?r.volume:ee?r.currentTime/ee:0;L.style.width=`${100*Math.min(1,xe)}%`},start(z,J,ce,W){c=z.slice(),l=t.shuffle,a=u(ce?"Songs":l);const ee=ce?0:a.indexOf(z[J]);!ce&&l!=="Off"&&(a=[...a.slice(ee),...a.slice(0,ee)]);const xe=c;return ge(ce||l!=="Off"?0:ee,void 0,W),ke=>{c!==xe||r.ended||r.error||(ke?r.pause():r.paused&&Y())}},toggle(){f<0||(r.paused?Y():r.pause())},skip(z){const J=H?.chapters;if(H&&J?.length){const ce=O(H),W=z<0&&(Z??r.currentTime)-J[ce].start>3?ce:Math.max(0,ce+z);if(W<J.length){r.readyState===0?Z=J[W].start:(Z=void 0,r.currentTime=J[W].start),we(),i();return}}if(z<0&&(r.currentTime>3||f===0))Z=void 0,r.currentTime=0;else{let ce=f+z;if(t.repeat==="All"&&(ce=(ce+a.length)%a.length),ce<0||ce>=a.length)return;const W=r.paused;ge(ce,W?0:void 0),W&&we()}},startScan(z){if(f<0||!Number.isFinite(r.duration))return;const J=r.src,ce=!r.paused,W=performance.now();r.pause();function ee(){if(r.src!==J)return;const ke=performance.now()-W>1800?3:1;r.currentTime=Math.max(0,Math.min(r.duration-.05,r.currentTime+ke*z))}ee();const xe=window.setInterval(ee,150);return()=>{clearInterval(xe),ce&&r.src===J&&Y()}},nextDisplayMode(){clearTimeout(m);const z=a[f].lyrics;v==="rating"&&z?(v="lyrics",_.open(z)):v==="lyrics"||v==="rating"?N():v==="seek"?v=y.naturalWidth?"artwork":"rating":v=v==="artwork"?"rating":"seek",i()},resetBar:N,turn(z){if(v==="lyrics")return _.turn(z);if(v==="rating"){const J=Math.max(0,Math.min(5,g+z));J!==g&&(g=J,Vt("rating."+a[f].file,String(g)),n(),i())}else v==="seek"?(Number.isFinite(r.duration)&&(r.currentTime=Math.min(r.duration,Math.max(0,r.currentTime+z*5))),i()):V(z)}}}function vg(){const i=new Map;function e(t){const n=i.get(t);if(n)return n;let s={count:0,lastPlayed:0};try{const r=JSON.parse(Kt("plays."+t)??"null");r&&Number.isSafeInteger(r.count)&&r.count>0&&Number.isFinite(r.lastPlayed)&&(s={count:r.count,lastPlayed:r.lastPlayed})}catch{}return i.set(t,s),s}return{finish(t){const n={count:e(t.file).count+1,lastPlayed:Date.now()};i.set(t.file,n),Vt("plays."+t.file,JSON.stringify(n))},playlists(t){const n=t.filter(r=>e(r.file).count>0).sort((r,o)=>e(o.file).lastPlayed-e(r.file).lastPlayed),s=n.slice().sort((r,o)=>e(o.file).count-e(r.file).count);return{recent:n,most:s.slice(0,25)}}}}function _g(i){const e={name:"On-The-Go",songs:[],children:[]},t=[];let n=[];const s=c=>Array.isArray(c)?c.filter(l=>typeof l=="string"):[];try{const c=JSON.parse(Kt("onTheGo")??"[]");if(n=s(Array.isArray(c)?c:c?.draft),Array.isArray(c?.saved))for(const l of c.saved)t.push({menu:{name:`New Playlist ${t.length+1}`,songs:[]},files:s(l)})}catch{}const r=["Save Playlist","Clear Playlist"].map(c=>({name:c,initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:c,action(){if(!e.songs.length)return"back";if(c==="Save Playlist"){const l=e.songs.slice(),u={name:`New Playlist ${t.length+1}`,songs:l};t.push({menu:u,files:l.map(h=>h.file)}),i(u)}return e.songs=[],a(),"back"}}]}));function o(){const c=e.songs;e.children=c.length?[...c.map(l=>({name:l.title})),...r]:[]}function a(){n=e.songs.map(c=>c.file),Vt("onTheGo",JSON.stringify({draft:n,saved:t.map(c=>c.files)})),o()}return{menu:e,savedMenus:t.map(c=>c.menu),persist:a,restore(c){const l=new Map(c.map(h=>[h.file,h])),u=h=>h.flatMap(f=>l.get(f)??[]);e.songs=u(n);for(const h of t)h.menu.songs=u(h.files);o()}}}function xg(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.firstName=="string"&&typeof e.lastName=="string"&&!!(e.firstName+e.lastName).trim()&&Array.isArray(e.fields)&&e.fields.every(t=>t&&typeof t.label=="string"&&typeof t.value=="string")}function zo(i,e){return(e?[i.lastName,i.firstName]:[i.firstName,i.lastName]).filter(Boolean).join(e?", ":" ")}function Sg(){const i={name:"Contacts",children:[]};let e=[];return{menu:i,async load(){const t=await fetch("/ipod/contacts/library.json");if(!t.ok||t.headers.get("content-type")?.includes("text/html"))return;const n=await t.json();if(!Array.isArray(n)||!n.every(xg))throw new Error("Invalid contacts catalog");e=n},update(t,n){i.children=e.slice().sort((s,r)=>zo(s,t).localeCompare(zo(r,t))).map(s=>({name:zo(s,n),contact:s}))}}}const Ls=4;function yg(i,e,t){for(const n of e.fields.slice(t,t+Ls)){const s=document.createElement("li");s.className="lcd-contact-field";const r=document.createElement("small");r.textContent=n.label;const o=document.createElement("span");o.textContent=n.value,s.append(r,o),i.append(s)}}function th(i,e,t){if(!Number.isFinite(t)||t<=0||!Number.isFinite(e))return;i.save();const n=Math.floor(e),s=Math.ceil(Math.max(0,t-e)),r=u=>`${Math.floor(u/60)}:${String(u%60).padStart(2,"0")}`,o=22,a=194,c=276,l=9;i.save(),i.beginPath(),i.roundRect(o,a,c,l,3),i.strokeStyle="rgba(255,255,255,.8)",i.lineWidth=1,i.fillStyle="rgba(0,0,0,.55)",i.fill(),i.stroke(),i.clip(),i.fillStyle="#f6f6f6",i.fillRect(o,a,c*Math.min(1,e/t),l),i.restore(),i.font="bold 13px sans-serif",i.fillStyle="#fff",i.shadowColor="#222",i.shadowBlur=2,i.textAlign="left",i.fillText(r(n),o,222),i.textAlign="right",i.fillText("−"+r(s),o+c,222),i.restore()}function Mg(i,e=t=>t){const t=["Movies","Music Videos","TV Shows","Video Podcasts"].map(m=>({name:m,children:[]})),n={name:"Videos",children:[...t]};async function s(){const m=await fetch("/ipod/videos/library.json");if(!m.ok||m.headers.get("content-type")?.includes("text/html"))return;const p=await m.json();if(Array.isArray(p))for(const M of t)M.children=p.filter(x=>x&&typeof x.title=="string"&&typeof x.file=="string"&&Array.isArray(x.categories)&&x.categories.includes(M.name)).map(x=>({name:x.title,video:x.file}))}const{ctx:r,texture:o}=Js(),a=document.createElement("video");a.playsInline=!0,a.preload="none";let c=!1,l=!0,u=!1,h,f="";function d(){if(!c)return;if(r.fillStyle="#000",r.fillRect(0,0,320,240),a.readyState>=2&&a.videoWidth){const p=240/a.videoHeight,M=l?Math.min(320/a.videoWidth,p):p,x=a.videoWidth*M,_=a.videoHeight*M;r.drawImage(a,(320-x)/2,(240-_)/2,x,_)}const m=f?e(f):a.ended?e("Replay"):a.paused&&a.readyState>=2?e("Paused"):"";u&&!f&&Number.isFinite(a.duration)&&a.duration>0?th(r,a.currentTime,a.duration):m&&(r.fillStyle="rgba(0,0,0,.72)",r.fillRect(0,212,320,28),r.fillStyle="#fff",r.textAlign="center",r.font="600 13px sans-serif",r.fillText(m,160,231)),o.needsUpdate=!0,i()}function g(){h=void 0,d(),c&&!a.paused&&!a.ended&&a.requestVideoFrameCallback&&(h=a.requestVideoFrameCallback(g))}function v(){f="",a.play().catch(m=>{!c||m.name==="AbortError"||(f="Unable to play video",d())})}return a.onplaying=()=>{f="",h===void 0&&g()},a.ontimeupdate=()=>{"requestVideoFrameCallback"in a||d()},a.onloadeddata=a.onseeked=a.onpause=a.onended=d,a.onerror=()=>{f="Unable to load video",d()},{menu:n,texture:o,loadLibrary:s,open(m,p,M){c=!0,l=M,u=!1,a.src="/ipod/"+m,a.volume=p,v(),d()},toggle(){a.paused?v():a.pause()},get scrubbing(){return u},toggleScrubber(){u=!u,d()},seek(m){Number.isFinite(a.duration)&&(a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+m)))},setVolume(m){a.volume=m},close(){c=!1,h!==void 0&&a.cancelVideoFrameCallback(h),h=void 0,a.pause(),a.removeAttribute("src"),a.load()}}}const Ag="/ipod/assets/breakdance-blue-Bsmvjc_L.webp",bg="/ipod/assets/breakdance-handstand-CBN06EmE.webp",wg="/ipod/assets/breakdance-profile-C1p5wprQ.webp",Tg="/ipod/assets/breakdance-trio-DpGTCjrR.webp",Eg="/ipod/assets/campaign-pink-CEKyC_HX.webp",Cg="/ipod/assets/campaign-purple-RODjmsAw.webp",Rg="/ipod/assets/dance-blue-Ds4gfDfF.webp",Pg="/ipod/assets/dance-lime-CzjdZ8HW.webp",Lg="/ipod/assets/dance-magenta-DOeNnVAO.webp",Dg="/ipod/assets/dance-yellow-RH4hwqbl.webp",Ig="/ipod/assets/hip-hop-duet-Cvn7QuLk.webp",Ng="/ipod/assets/hip-hop-green-7xmP9EXA.webp",Ug="/ipod/assets/hip-hop-pink-8VpYNYbf.webp",Fg="/ipod/assets/portrait-fuchsia-CX_LhqIr.webp",Og="/ipod/assets/portrait-headband-C6kimeS9.webp",kg="/ipod/assets/portrait-mint-CT_gx3Z5.webp",Bg="/ipod/assets/portrait-scarlet-DKK-wY88.webp",zg="/ipod/assets/portrait-sky-BphYGuXU.webp",Vg="/ipod/assets/portrait-violet-zI_WgBBb.webp",Hg="/ipod/assets/rock-green-CDS9XUw7.webp",Gg="/ipod/assets/rock-purple-cCXTPUTY.webp",Wg="/ipod/assets/rock-yellow-3_dMfXfM.webp",Xg="/ipod/assets/saturday-blue-BOMiconG.webp",qg="/ipod/assets/saturday-green-DHlVxpOD.webp",Yg="/ipod/assets/saturday-reach-beRkcB-g.webp",Zg="/ipod/assets/stereo-rock-duet-yw3cxo-B.webp",jg="/ipod/assets/stereo-rock-gold-D57N45Eb.webp",Kg="/ipod/assets/stereo-rock-jump-DJZm0RKF.webp",Jg="/ipod/assets/wired-green-C2svlXSB.webp",$g="/ipod/assets/wired-orange-gQE8JwF6.webp",Qg=["Off","Push Across","Push Down","Wipe Across","Wipe Down","Wipe From Center","Cube Across","Cube Down","Dissolve","Page Flip","Radial","Swirl"],Ct=320,yt=240,Ol=Uint16Array.from({length:256},(i,e)=>{const t=e/255;return Math.round(4095*(t<=.04045?t/12.92:((t+.055)/1.055)**2.4))}),e3=Uint8ClampedArray.from({length:4096},(i,e)=>{const t=e/4095;return 255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055)});function t3(i,e){const t=document.createElement("canvas");t.width=Ct,t.height=yt;const n=t.getContext("2d",{willReadFrequently:!0});function s(c){return n.drawImage(c,0,0,Ct,yt),n.getImageData(0,0,Ct,yt).data}const r=s(i),o=s(e),a=new ImageData(Ct,yt);return a.data.fill(255),(c,l)=>{for(let u=0;u<r.length;u+=4)for(let h=u;h<u+3;h++){const f=Ol[r[h]];a.data[h]=e3[Math.round(f+(Ol[o[h]]-f)*l)]}c.putImageData(a,0,0)}}function kl(i,e,t,n){const s=n?yt:Ct,r=n?Ct:yt,o=Math.sin(t),a=Math.cos(t);if(a<1e-4)return;const c=h=>{const f=(h-.5)*s,d=s/2,g=1/(1.6-.6*(a-f/d*o));return{pos:s/2+(f*a+d*o)*g,extent:r*g}};let l=c(0);const u=Math.ceil(s/2);for(let h=0;h<u;h++){const f=c((h+1)/u),d=f.pos-l.pos;if(d>0){const g=(r-l.extent)/2;n?i.drawImage(e,0,h*e.height/u,e.width,e.height/u,g,l.pos,l.extent,d+.6):i.drawImage(e,h*e.width/u,0,e.width/u,e.height,l.pos,g,d+.6,l.extent)}l=f}}function n3(i,e,t,n,s){const r=(o,a=0,c=0)=>i.drawImage(o,a,c,Ct,yt);if(e.startsWith("Cube")){i.fillStyle="#08090a",i.fillRect(0,0,Ct,yt);const o=s*Math.PI/2,a=e==="Cube Down",c=a?-1:1;kl(i,t,-o*c,a),kl(i,n,(Math.PI/2-o)*c,a);return}if(e.startsWith("Push")){const o=e==="Push Across"?Ct:0,a=o?0:-yt;r(t,-o*s,-a*s),r(n,o*(1-s),a*(1-s));return}if(r(t),i.save(),e==="Page Flip"){r(n);const o=Ct*(1-s),a=Math.sin(s*Math.PI)*54;if(o>0&&i.drawImage(t,0,0,t.width*o/Ct,t.height,0,0,o,yt),a>.1){i.beginPath(),i.moveTo(o,0),i.quadraticCurveTo(o-a*.45,yt*.5,o-a,yt),i.quadraticCurveTo(o+a*.25,yt*.58,o,0),i.clip();const c=i.createLinearGradient(o-a,0,o+a*.1,0);c.addColorStop(0,"#697480"),c.addColorStop(.55,"#eff1f3"),c.addColorStop(1,"#a3abb3"),i.fillStyle=c,i.fillRect(o-a,0,a*1.2,yt)}}else{if(i.beginPath(),e==="Wipe Across")i.rect(0,0,Ct*s,yt);else if(e==="Wipe Down")i.rect(0,0,Ct,yt*s);else if(e==="Wipe From Center")i.rect(Ct*(1-s)/2,yt*(1-s)/2,Ct*s,yt*s);else{const o=Math.hypot(Ct,yt)/2+2,a=-Math.PI/2,c=2*Math.PI*s,l=e==="Swirl"?Math.PI*1.5:0,u=l?64:1,h=(f,d)=>i.lineTo(Ct/2+o*f*Math.cos(a+l*f+d),yt/2+o*f*Math.sin(a+l*f+d));i.moveTo(Ct/2,yt/2);for(let f=1;f<=u;f++)h(f/u,0);i.arc(Ct/2,yt/2,o,a+l,a+l+c);for(let f=u;f>=0;f--)h(f/u,c);i.closePath()}i.clip(),r(n)}i.restore()}function i3(i){const e=document.createElement("canvas");e.width=Ct,e.height=yt;const t=e.getContext("2d"),n=new Ks(e);n.colorSpace=Ut,n.generateMipmaps=!1,n.minFilter=Rt;let s=0,r=0;function o(){s++,r&&(cancelAnimationFrame(r),r=0,i(null))}async function a(c,l,u,h){if(c==="Off"){o();return}const f=++s;try{await Promise.all([l.decode(),u.decode()])}catch{f===s&&o();return}if(f!==s)return;let d=l;if(r){const x=e.cloneNode();x.getContext("2d").drawImage(e,0,0),d=x,cancelAnimationFrame(r)}const g=c==="Dissolve"?t3(d,u):void 0,v=g?950:550;let m=performance.now(),p=0;function M(x){p+=Math.min(80,Math.max(0,x-m)),m=x;const _=Math.min(1,p/v);if(_>=1){r=0,i(null);return}const y=_*_*(3-2*_);g?g(t,y):n3(t,c,h?u:d,h?d:u,h?1-y:y),n.needsUpdate=!0,i(n),r=requestAnimationFrame(M)}M(m)}return{play:a,stop:o}}const Bl=[["saturday-blue","Saturday - Blue"],["breakdance-profile","Breakdance - Profile"],["portrait-scarlet","Portrait - Scarlet"],["dance-blue","Dance - Blue"],["breakdance-blue","Breakdance - Blue"],["stereo-rock-jump","Stereo Rock - Jump"],["breakdance-handstand","Breakdance - Handstand"],["dance-lime","Dance - Lime"],["portrait-violet","Portrait - Violet"],["campaign-purple","iPod Silhouettes · Purple"],["campaign-pink","iPod Silhouettes · Pink"],["wired-orange","iPod Silhouettes · Wired, October 2003"],["dance-yellow","Dance - Yellow"],["dance-magenta","Dance - Magenta"],["saturday-reach","Saturday - Reach"],["portrait-headband","Portrait - Headband"],["hip-hop-duet","Hip Hop - Duet"],["hip-hop-pink","Hip Hop - Pink"],["portrait-sky","Portrait - Sky"],["hip-hop-green","Hip Hop - Green"],["stereo-rock-duet","Stereo Rock - Duet"],["stereo-rock-gold","Stereo Rock - Gold"],["portrait-fuchsia","Portrait - Fuchsia"],["rock-yellow","Rock - Yellow"],["rock-purple","Rock - Purple"],["wired-green","iPod Silhouettes · Wired, November 2003"],["rock-green","Rock - Green"],["breakdance-trio","Breakdance - Trio"],["saturday-green","Saturday - Green"],["portrait-mint","Portrait - Mint"]];function s3(i,e,t,n,s){const r=Bl.map(([,Z])=>({name:Z})),o={name:"Photo Library",children:r};function a(Z,H,B){const O="photos."+Z,Q=Kt(O);let we=Q&&H.includes(Q)?Q:B;return{name:Z,value:()=>we,initialIndex:()=>H.indexOf(we),children:H.map(ge=>({name:ge,action(){return we=ge,Vt(O,ge),"back"}}))}}const c=a("Time Per Slide",["Manual","2 Seconds","3 Seconds","5 Seconds","10 Seconds","20 Seconds"],"3 Seconds"),l=a("Repeat",["Off","On"],"Off"),u=a("Shuffle Photos",["Off","On"],"Off");Kt("photos.Transitions")==="Push"&&Vt("photos.Transitions","Push Across");const h=matchMedia("(prefers-reduced-motion: reduce)"),f=a("Transitions",Qg,h.matches?"Off":"Dissolve"),d=i3(t),g={name:"Slideshow Settings",children:[c,l,u,f]};let v,m;function p(Z){v=a("Music",["Off",...Z],"Off"),g.children=[c,v,l,u,f]}const M={name:"Photos",children:[o,g]},x={name:"Slideshow"};let _=[],y=0,A=!1,T;function E(){window.clearTimeout(T);const Z=parseInt(c.value());_.length&&!A&&Number.isFinite(Z)&&(T=window.setTimeout(()=>b(1),Z*1e3))}function S(Z){if(_=r.map((H,B)=>B),y=Z,u.value()==="On"){_.splice(Z,1);for(let H=_.length-1;H>0;H--){const B=Math.floor(Math.random()*(H+1));[_[H],_[B]]=[_[B],_[H]]}_.unshift(Z),y=0}A=!1,m=s(v.value()),E()}function b(Z){if(!_.length)return;const H=y+Z;if(H>=_.length&&l.value()!=="On"){L(),n();return}const B=_[y];y=l.value()==="On"?(H%_.length+_.length)%_.length:Math.max(0,H),e(),B!==_[y]&&V(B,_[y],Z<0),E()}function C(){A=!A,m?.(A),E()}function L(){d.stop(),window.clearTimeout(T),_=[],m?.(!0),m=void 0}const U=document.createElement("section");U.hidden=!0;const F=document.createElement("div");F.className="lcd-photo-grid";const P=document.createElement("div");P.className="lcd-photo-full",U.append(F,P);const N=[];function V(Z,H,B){const O=f.value(),Q=Kt("photos.Transitions")===O;d.play(h.matches&&!Q?"Off":O,N[Z],N[H],B)}function Y(Z,H){const B=Z===x?_[y]??-1:r.indexOf(Z);if(U.hidden=Z!==o&&B<0,B<0&&d.stop(),U.hidden)return"";if(!N.length)for(const[Q,we]of Bl){const ge=document.createElement("div"),z=new Image;z.alt=we,z.onload=()=>{U.hidden||i()},z.src=new URL(Object.assign({"../assets/photos/breakdance-blue.webp":Ag,"../assets/photos/breakdance-handstand.webp":bg,"../assets/photos/breakdance-profile.webp":wg,"../assets/photos/breakdance-trio.webp":Tg,"../assets/photos/campaign-pink.webp":Eg,"../assets/photos/campaign-purple.webp":Cg,"../assets/photos/dance-blue.webp":Rg,"../assets/photos/dance-lime.webp":Pg,"../assets/photos/dance-magenta.webp":Lg,"../assets/photos/dance-yellow.webp":Dg,"../assets/photos/hip-hop-duet.webp":Ig,"../assets/photos/hip-hop-green.webp":Ng,"../assets/photos/hip-hop-pink.webp":Ug,"../assets/photos/portrait-fuchsia.webp":Fg,"../assets/photos/portrait-headband.webp":Og,"../assets/photos/portrait-mint.webp":kg,"../assets/photos/portrait-scarlet.webp":Bg,"../assets/photos/portrait-sky.webp":zg,"../assets/photos/portrait-violet.webp":Vg,"../assets/photos/rock-green.webp":Hg,"../assets/photos/rock-purple.webp":Gg,"../assets/photos/rock-yellow.webp":Wg,"../assets/photos/saturday-blue.webp":Xg,"../assets/photos/saturday-green.webp":qg,"../assets/photos/saturday-reach.webp":Yg,"../assets/photos/stereo-rock-duet.webp":Zg,"../assets/photos/stereo-rock-gold.webp":jg,"../assets/photos/stereo-rock-jump.webp":Kg,"../assets/photos/wired-green.webp":Jg,"../assets/photos/wired-orange.webp":$g})[`../assets/photos/${Q}.webp`],import.meta.url).href,N.push(z),ge.append(z),F.append(ge)}if(F.hidden=B>=0,P.hidden=B<0,B>=0){if(P.dataset.index!==String(B)){const Q=N[B].cloneNode();Q.onload=()=>{!U.hidden&&!P.hidden&&i()},P.replaceChildren(Q),P.dataset.index=String(B)}}else{const we=Math.floor(H/30)*30;N.forEach((ge,z)=>{const J=ge.parentElement;J.hidden=z<we||z>=we+30,J.classList.toggle("selected",z===H)})}const O=B>=0?B:H;return`${r[O].name}, ${O+1} of ${r.length}`}return{menu:M,library:o,entries:r,slideshow:x,setMusicChoices:p,transition:V,start:S,move:b,toggle:C,stop:L,panel:U,render:Y}}function Er(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function r3(i,e){const t=document.createElement("section");t.className="lcd-quiz";const n=document.createElement("div"),s=document.createElement("ol"),r=document.createElement("footer");t.append(n,s,r);const o=new Audio,a=e.connect(o);let c=[],l=[],u=[],h,f="closed",d="",g=0,v=0,m=0,p=0,M=0,x=12,_=100,y=0,A,T=0;function E(){return n.textContent=d,s.replaceChildren(...u.map((F,P)=>{const N=document.createElement("li");return N.textContent=F.title,N.classList.toggle("selected",P===p),N})),r.textContent=`Score: ${g}     ${v}/${m}`,[d,u[p]?.title,r.textContent].filter(Boolean).join(", ")}function S(F){f==="playing"&&(f="feedback",o.pause(),m++,F&&(v++,g+=_),d=F?`Correct! +${_}`:`Answer: ${h.title}`,i(),A=window.setTimeout(L,1500))}function b(){f="error",o.pause(),u=[],d="Clip unavailable. Press Center to try again.",i()}function C(){a();const F=T;o.play().catch(P=>{F===T&&P.name!=="AbortError"&&b()})}function L(){if(T++,c.length<2){f="empty",u=[],d="Add at least two songs to play.",i();return}l.length||(l=Er(c)),h=l.pop(),u=Er([h,...Er(c.filter(F=>F!==h)).slice(0,4)]),p=y=M=0,_=100,f="loading",d="Loading clip…",o.src="/ipod/"+h.file,C(),i()}o.onloadedmetadata=()=>{if(f==="loading"){if(!Number.isFinite(o.duration)||o.duration<=0){b();return}x=Math.min(12,o.duration),M=Math.random()*Math.max(0,o.duration-x),o.currentTime=M}},o.onplaying=()=>{f==="loading"&&(f="playing",d="Name that tune",i())},o.ontimeupdate=()=>{if(f!=="playing")return;const F=Math.max(0,(o.currentTime-M)/x);if(F>=1){S(!1);return}if(_=Math.max(1,Math.ceil(100*(1-F))),Math.floor(F*5)>y&&u.length>1){y++;const P=u[p];u.splice(u.indexOf(Er(u.filter(N=>N!==h))[0]),1),p=u.includes(P)?u.indexOf(P):Math.min(p,u.length-1),i()}},o.onended=()=>S(!1),o.onerror=()=>{(f==="loading"||f==="playing"||f==="paused")&&b()};function U(){f==="playing"?(f="paused",o.pause(),d="Paused",i()):f==="paused"&&(f="loading",d="Resuming…",C(),i())}return{panel:t,render:E,toggle:U,open(F,P){c=[...new Map(F.filter(N=>N.kind!=="audiobook").map(N=>[N.title.trim().toLocaleLowerCase(),N])).values()],l=[],g=v=m=0,o.volume=P,L()},updateLibrary(F,P){f==="empty"&&this.open(F,P)},turn(F){f==="playing"&&(p=Math.min(u.length-1,Math.max(0,p+F)),i())},select(){f==="playing"?S(u[p]===h):f==="paused"?U():f==="error"&&L()},close(){T++,f="closed",clearTimeout(A),o.pause(),o.removeAttribute("src"),o.load()}}}const zl=2,As=6,Vl=i=>i.suit>=2;function Hl(){const i=Array.from({length:13},()=>[]),e=i[0];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)e.push({rank:r,suit:s,up:!1});for(let s=e.length-1;s>0;s--){const r=Math.floor(Math.random()*(s+1));[e[s],e[r]]=[e[r],e[s]]}for(let s=0;s<7;s++)for(let r=s;r<7;r++){const o=e.pop();o.up=s===r,i[As+r].push(o)}function t(s,r){const o=i[s.pile],a=o[s.index],c=i[r].at(-1);return!a?.up||r<zl||r===s.pile||s.pile<As&&s.index!==o.length-1?!1:r<As?s.index===o.length-1&&(c?c.suit===a.suit&&c.rank+1===a.rank:a.rank===1):c?Vl(c)!==Vl(a)&&c.rank===a.rank+1:a.rank===13}function n(s){return i.flatMap((r,o)=>t(s,o)?[o]:[])}return{piles:i,destinations:n,draw(){if(!e.length){for(;i[1].length;){const s=i[1].pop();s.up=!1,e.push(s)}return}for(let s=0;s<3&&e.length;s++){const r=e.pop();r.up=!0,i[1].push(r)}},move(s,r){if(!t(s,r))return!1;i[r].push(...i[s.pile].splice(s.index));const o=i[s.pile].at(-1);return o&&s.pile>=As&&(o.up=!0),!0},get won(){return i.slice(zl,As).every(s=>s.length===13)}}}const o3="/ipod/assets/solitaire-courts-DEMlu2Pa.png",Gl=["♣","♠","♥","♦"],a3=["","A","2","3","4","5","6","7","8","9","10","J","Q","K"],bn=40,vn=61,Wl=[[],[[0,0]],[[0,-1],[0,1]],[[0,-1],[0,0],[0,1]],[[-1,-1],[1,-1],[-1,1],[1,1]]];function c3(i){if(i<=4)return Wl[i];if(i===5)return[...Wl[4],[0,0]];const e=[-1,1].flatMap(t=>(i>=9?[-1,-.34,.34,1]:[-1,0,1]).map(n=>[t,n]));return(i===7||i===8||i===10)&&e.push([0,-.55]),(i===8||i===10)&&e.push([0,.55]),i===9&&e.push([0,0]),e}function l3(i){const{ctx:e,texture:t}=Js(),n=new Image;n.src=o3;const s=e.createLinearGradient(0,24,320,240);s.addColorStop(0,"#56a149"),s.addColorStop(.55,"#398b41"),s.addColorStop(1,"#27773e");const r=e.createLinearGradient(0,0,0,24);r.addColorStop(0,"#f7f8fd"),r.addColorStop(1,"#b6c3da");const o=new Path2D("M9 23 Q8 20 6 17 L2 12 Q1 10 3 9 Q4 9 5 10 L9 14 L6 5 Q6 3 8 3 Q9 3 9.5 5 L12 11 L10.5 2.5 Q10.5 0.5 12 0.5 Q13.5 0.5 14 2.5 L15.5 10 L15.5 2 Q15.5 0 17 0 Q18.5 0 18.5 2 L18.5 11 L20 5 Q20.5 3.5 22 4 Q23 4.5 22.5 6.5 L21.5 15 Q21 19 18 23 Z");let a=Hl(),c=!1,l=!1,u=!1,h={pile:0,index:a.piles[0].length-1},f,d=0;function g(x,_,y){e.fillStyle="#294635",e.beginPath(),e.roundRect(_,y,bn,vn,3.5),e.fill();const A=e.createLinearGradient(_,y,_+bn,y+vn*.7);if(A.addColorStop(0,"#f5f7fc"),A.addColorStop(.42,"#f3f5fa"),A.addColorStop(.46,"#e6e9f0"),A.addColorStop(1,"#e2e5ec"),e.fillStyle=A,e.beginPath(),e.roundRect(_+.8,y+.4,bn-1.6,vn-1.6,2.8),e.fill(),!x.up){e.fillStyle="#3070c6",e.fillRect(_+4,y+3,bn-8,vn-7),e.save(),e.beginPath(),e.rect(_+4,y+3,bn-8,vn-7),e.clip(),e.strokeStyle="#92b5ec",e.lineWidth=.6;for(let T=0;T<bn-8+vn-7;T+=4)e.beginPath(),e.moveTo(_+4+Math.max(0,T-(vn-7)),y+3+Math.min(T,vn-7)),e.lineTo(_+4+Math.min(T,bn-8),y+3+Math.max(0,T-(bn-8))),e.stroke();e.restore(),e.fillStyle="#3977c6",e.fillRect(_+10,y+10,20,39),e.strokeStyle="#a0c1ed",e.strokeRect(_+9,y+9,22,41),e.fillStyle="#c5d9fb",e.beginPath(),e.moveTo(_+20,y+24),e.bezierCurveTo(_+8,y+18,_+12,y+39,_+19,y+38),e.bezierCurveTo(_+22,y+36,_+25,y+40,_+28,y+32),e.bezierCurveTo(_+24,y+31,_+24,y+27,_+28,y+25),e.quadraticCurveTo(_+25,y+20,_+20,y+24),e.fill(),e.beginPath(),e.ellipse(_+22,y+21,3,1.4,-.8,0,Math.PI*2),e.fill();return}if(e.fillStyle=x.suit>=2?"#be3634":"#192435",e.font="bold 11.5px Arial",e.textAlign="left",e.fillText(a3[x.rank]+Gl[x.suit],_+2,y+11),e.textAlign="center",x.rank>10)n.naturalWidth&&(e.drawImage(n,(x.rank-11)*72,0,72,88,_+2,y+14,36,44),e.strokeStyle="#bcc3ce",e.lineWidth=.5,e.strokeRect(_+1.75,y+13.75,36.5,44.5));else{e.font=(x.rank===1?"31":x.rank>=9?"14":"15")+"px Georgia, serif";for(const[T,E]of c3(Math.min(x.rank,10)))e.fillText(Gl[x.suit],_+20+T*10,y+40+E*17)}}const v=x=>x<2?4+x*46:x<6?4+(x+1)*45:4+(x-6)*45;function m(){return a.piles.flatMap((x,_)=>f||_<6||!x.length?[{pile:_,index:Math.max(0,x.length-1)}]:x.flatMap((y,A)=>y.up?[{pile:_,index:A}]:[]))}function p(){if(!c)return;e.fillStyle=s,e.fillRect(0,0,320,240),e.fillStyle=r,e.fillRect(0,0,320,24),e.fillStyle="#283549",e.font='600 17px "Source Sans 3", sans-serif',e.textAlign="center",e.fillText("Solitaire",160,18),e.fillStyle="#738193",e.fillRect(289,6,22,10),e.fillRect(311,9,2,4),e.fillStyle="#8ec461",e.fillRect(291,7,16,7);let x=v(h.pile)+10,_=40;a.piles.forEach((y,A)=>{const T=v(A),E=A<6?26:90,S=f?.pile===A?y.slice(0,f.index):y;if(!S.length){e.beginPath(),e.roundRect(T+.5,E+.5,bn-1,vn-1,2.5),e.fillStyle="rgba(14,65,33,.30)",e.fill();const P=e.createLinearGradient(T,E,T+bn,E+vn);P.addColorStop(0,"rgba(12,49,25,.55)"),P.addColorStop(.5,"rgba(33,90,46,.18)"),P.addColorStop(1,"rgba(176,223,153,.65)"),e.strokeStyle=P,e.lineWidth=1,e.stroke()}const b=A===1?Math.max(0,S.length-3):A<6?Math.max(0,S.length-1):0,C=S.map(P=>P.up?14:4),L=C.slice(0,-1).reduce((P,N)=>P+N,0),U=Math.min(1,(238-E-vn)/Math.max(1,L));let F=E;for(let P=b;P<S.length;P++){const N=T+(A===1?(P-b)*19:0);g(S[P],N,F),h.pile===A&&(f||P===h.index)&&(x=N+8,_=F+(P===S.length-1?18:2)),A>=6&&(F+=C[P]*U)}h.pile===A&&!S.length&&(_=E+17)}),f&&g(a.piles[f.pile][f.index],140,178),e.save(),e.translate(x,_),e.fillStyle="#e7edfa",e.strokeStyle="#2d405b",e.lineWidth=.9,e.fill(o),e.stroke(o),e.restore(),(l||a.won)&&(e.fillStyle="#edf1f7",e.fillRect(90,90,140,64),e.textAlign="center",e.fillStyle="#233247",e.font="bold 14px Arial",e.fillText(a.won?"You won!":"Solitaire",160,109),e.font="13px Arial",e.fillText(a.won?"Center to deal again":u?"Resume  › New Deal":"› Resume    New Deal",160,136)),t.needsUpdate=!0,i()}n.onload=p;function M(){a=Hl(),h={pile:0,index:a.piles[0].length-1},f=void 0,l=u=!1,d=0}return{texture:t,hint:"Turn to select a card. Center picks up or places it. Play/Pause opens game options.",open(){c=!0,d=0,p()},close(){c=!1,l=!1},pause(){l=!l,u=!1,p()},move(x){d+=x;const _=Math.trunc(d/.2);if(!_)return;if(d-=_*.2,l){u=_>0,p();return}const y=m(),A=y.findIndex(T=>T.pile===h.pile&&(f||T.index===h.index));h=y[((Math.max(0,A)+_)%y.length+y.length)%y.length],p()},press(){if(a.won||l&&u){M(),p();return}if(l){l=!1,p();return}if(f){if(h.pile!==f.pile&&!a.move(f,h.pile))return;f=void 0,h.index=Math.max(0,a.piles[h.pile].length-1)}else if(h.pile===0)a.draw(),h.index=Math.max(0,a.piles[0].length-1);else{const x=a.destinations(h);if(!x.length)return;f={...h},h={pile:x[0],index:Math.max(0,a.piles[x[0]].length-1)}}p()}}}function u3(i,e){const{ctx:t,texture:n}=Js(),s=t.createLinearGradient(0,20,0,240);s.addColorStop(0,"#4082e7"),s.addColorStop(.52,"#4082ee"),s.addColorStop(1,"#79a6ef");const r=t.createLinearGradient(0,0,0,25);r.addColorStop(0,"#d6d6ef"),r.addColorStop(1,"#a4acd4");const o=240,a=224,c=29;let l=[],u=[],h=[],f=[],d="closed",g=0,v=0,m=0,p=0,M=0,x=0,_=0;function y(H,B,O,Q,we,ge=1){t.strokeStyle=we,t.lineWidth=ge,t.beginPath(),t.moveTo(H,B),t.lineTo(O,Q),t.stroke()}function A(H,B,O,Q,we){t.fillStyle=we,t.beginPath(),t.ellipse(H,B,O,Q,0,0,2*Math.PI),t.fill()}function T(H,B,O){t.fillStyle=B,t.fill(H),O&&(t.lineWidth=.8,t.strokeStyle=O,t.stroke(H))}function E(H,B,O,Q,we){const ge=t.createLinearGradient(0,H,0,H+B);return ge.addColorStop(0,O),ge.addColorStop(.44,Q),ge.addColorStop(1,we),ge}const S=new Path2D("M-22 -6 L-19 -6 L-16 -1 L-7 -2 Q-4 -6 1 -5 Q7 -5 12 -1 Q15 1 10 3 Q5 5 -4 3 L-8 1 L-18 0 Z"),b=new Path2D("M5 -4 Q9 -3 12 0 L6 1 Z"),C=new Path2D("M-8 0 C-8 -9 7 -11 8 0 Q6 -2 4 0 Q1 -2 0 1 Q-2 -2 -4 0 Q-6 -2 -8 0 Z"),L=new Path2D("M-26 0 V-10 Q-26 -14 -21 -16 H21 Q26 -14 26 -10 V0 Z"),U=new Path2D("M-13 0 V-15 C-13 -35 13 -35 13 -15 V0 Z");function F(){t.fillStyle=s,t.fillRect(0,25,320,215),t.fillStyle=r,t.fillRect(0,0,320,25),t.font='600 15px "Source Sans 3", sans-serif',t.fillStyle="#334857",t.textAlign="right",t.fillText(String(v),282,18),t.fillStyle="#747e99",t.fillRect(288,6,22,10),t.fillRect(310,9,2,4),t.fillStyle=E(7,8,"#8fbc6d","#a6d765","#73ab49"),t.fillRect(290,7,13,8),t.fillStyle="#3995bb",e()&&(t.beginPath(),t.moveTo(7,5),t.lineTo(16,10),t.lineTo(7,15),t.fill());for(const B of l){t.save(),t.translate(B.x,B.y),t.scale(Math.sign(B.vx),1),t.scale(1.22,1.15),y(-6,6,9,6,"#38465c"),y(-3,3,-3,6,"#344155"),y(5,3,5,6,"#344155"),T(S,E(-5,10,"#5f5962","#303141","#202536")),T(b,E(-4,6,"#ab7c78","#805857","#493e4a")),y(0,-5,0,-7,"#36394b",2);const O=16+2*Math.cos(m*26);y(-O,-7,O,-7,"#3d506c",.9),t.restore()}for(const B of u)!B.landed&&B.y>=B.opening&&(y(B.x-7,B.y-9,B.x-1,B.y+1,"#657597",.8),y(B.x+7,B.y-9,B.x+1,B.y+1,"#657597",.8),t.save(),t.translate(B.x,B.y-9),T(C,E(-7,8,"#eee7f4","#d7d4e4","#9b9fb9")),t.restore()),A(B.x,B.y,2,2,"#3a4946"),y(B.x,B.y+2,B.x,B.y+6,"#4d5943",3),y(B.x,B.y+5,B.x-2,B.y+9,"#36443e"),y(B.x,B.y+5,B.x+2,B.y+9,"#36443e");for(const B of h)A(B.x,B.y,3,4,"#334567"),A(B.x-.6,B.y-1.4,1.4,1.2,"#99a7c6");for(const B of f)t.fillStyle="#585643",t.fillRect(B.x-1,B.y-1,3,3);t.save(),t.translate(160,a),t.rotate(g),t.fillStyle="#5a6384",t.fillRect(-3.3,-c,6.6,c);const H=t.createLinearGradient(-2.5,0,2.5,0);H.addColorStop(0,"#858dab"),H.addColorStop(.4,"#d7dbeb"),H.addColorStop(1,"#828cad"),t.fillStyle=H,t.fillRect(-2.4,1-c,4.8,c-1),t.restore(),t.save(),t.translate(160,240),T(L,E(-16,16,"#aab1d0","#949cbd","#59617d"),"#66708e"),T(U,E(-30,30,"#b6bfde","#a5aece","#68708f"),"#626e93"),t.restore(),d!=="playing"&&(t.fillStyle="rgba(244,249,250,.94)",t.fillRect(67,94,186,46),t.textAlign="center",t.fillStyle="#243744",t.font='600 18px "Source Sans 3", sans-serif',t.fillText(d==="over"?"Game Over":d==="paused"?"Paused":"Parachute",160,115),t.font="13px sans-serif",t.fillText(d==="paused"?"Press Center to resume":"Press Center to start",160,133)),n.needsUpdate=!0,i()}function P(H){const B=l.find(Q=>Math.abs(Q.x-H.x)<12&&Math.abs(Q.y-H.y)<6);if(B){l.splice(l.indexOf(B),1),v+=2;for(let Q=0;Q<5;Q++)f.push({x:B.x,y:B.y,vx:B.vx*.5+(Math.random()-.5)*62,vy:-Math.random()*35});return!0}const O=u.find(Q=>!Q.landed&&Math.abs(Q.x-H.x)<(Q.y>=Q.opening?8:3)&&H.y>=Q.y-(Q.y>=Q.opening?17:2)&&H.y<=Q.y+9);return O?(u.splice(u.indexOf(O),1),v+=2,!0):!1}function N(H){if(m+=H,p-=H,M-=H,p<=0){const O=Math.random()<.5?1:-1;l.push({x:O>0?-22:342,y:39+Math.random()*32,vx:O*(48+Math.min(35,m*.25)),dropX:22+Math.random()*276,dropped:!1}),p=Math.max(.95,2.4-m*.008)+Math.random()*.65}for(const O of l)O.x+=O.vx*H,!O.dropped&&(O.x-O.dropX)*Math.sign(O.vx)>=0&&(u.push({x:O.x,y:O.y+6,opening:O.y+25+Math.random()*30,landed:!1}),O.dropped=!0);l=l.filter(O=>O.x>=-25&&O.x<=345);for(const O of u){if(O.landed)continue;O.y+=H*(O.y<O.opening?64:22);const Q=Math.abs(O.x-160);if(Q<13&&O.y+9>=o-29||Q<26&&O.y+9>=o-15){d="over";return}if(O.y+9>=o&&(O.y=o-9,O.landed=!0,u.filter(we=>we.landed).length>=5)){d="over";return}}h=h.filter(O=>(O.x+=O.vx*H,O.y+=O.vy*H,O.y>25&&O.x>=0&&O.x<=320&&!P(O)));const B=f;f=[];for(const O of B)O.x+=O.vx*H,O.y+=O.vy*H,O.vy+=90*H,O.y<o&&!P(O)&&f.push(O)}function V(H){let B=_?Math.min(.05,(H-_)/1e3):0;for(_=H;B>0&&d==="playing";){const O=Math.min(.008333333333333333,B);N(O),B-=O}F(),d==="playing"&&(x=requestAnimationFrame(V))}function Y(){d="playing",_=0,x=requestAnimationFrame(V)}function Z(){cancelAnimationFrame(x),d="ready",l=[],u=[],h=[],f=[],g=v=m=p=M=0,F()}return{texture:n,open:Z,close(){d="closed",cancelAnimationFrame(x)},move(H){(d==="playing"||d==="ready")&&(g=Math.max(-1.48,Math.min(1.48,g+H)),d==="ready"&&F())},press(){if(d==="over"&&Z(),d==="paused"||d==="ready"){Y();return}d!=="playing"||M>0||(M=.12,v=Math.max(0,v-1),h.push({x:160+Math.sin(g)*c,y:a-Math.cos(g)*c,vx:Math.sin(g)*225,vy:-Math.cos(g)*225}))},pause(){d==="paused"?Y():d==="playing"&&(cancelAnimationFrame(x),d="paused",F())}}}function h3(i,e){const{ctx:t,texture:n}=Js(),s=4,r=27,o=230,a=9;let c=s,l=130,u=0,h=0,f=160,d=0,g=3,v=2,m=[],p=0,M=0,x=0,_=0,y="closed";const A=(Y,Z,H)=>Math.max(Z,Math.min(H,Y));function T(){m=Array(v*a).fill(!0),p=m.length}function E(){y="serve",M=1.05,c=s,l=130,f=160;const Y=Math.min(215,110+d*.8);u=Y*.82,h=Y*.57}function S(Y,Z,H){const B=t.createLinearGradient(0,Y,0,Y+Z);return H.forEach((O,Q)=>B.addColorStop(Q/(H.length-1),O)),B}function b(Y,Z,H){const B=t.createRadialGradient(Y-H*.35,Z-H*.45,0,Y,Z,H);B.addColorStop(0,"#fff"),B.addColorStop(.3,"#c7d8e2"),B.addColorStop(.63,"#647987"),B.addColorStop(1,"#263744"),t.fillStyle=B,t.beginPath(),t.arc(Y,Z,H,0,2*Math.PI),t.fill()}const C=[["#ffabac","#ed6b72","#ba404b"],["#ffbf87","#ed9960","#be693e"],["#fff4ac","#f1cd71","#b99743"],["#c6eeac","#8cc37d","#477b54"],["#94dbff","#469dde","#206aab"]];function L(){const Y=t.createLinearGradient(0,160,320,40);Y.addColorStop(0,"#76cde9"),Y.addColorStop(.55,"#65b6e7"),Y.addColorStop(1,"#659bd7"),t.fillStyle=Y,t.fillRect(0,0,320,240),t.fillStyle=S(0,20,["#fbfdff","#dce7ef","#b9c9d7"]),t.fillRect(0,0,320,20),t.fillStyle="#3c9ec9",e()?(t.beginPath(),t.moveTo(8,5),t.lineTo(16,10),t.lineTo(8,15),t.fill()):(t.fillRect(8,5,3,10),t.fillRect(13,5,3,10));for(let Z=0;Z<g;Z++)b(48+12*Z,10,4.5);t.fillStyle="#344252",t.font='600 16px "Source Sans 3", sans-serif',t.textAlign="right",t.fillText(String(d),284,16),t.fillStyle="#778993",t.fillRect(290,5,22,10),t.fillRect(312,8,2,4),t.fillStyle=S(6,8,["#cfeb9a","#6ab04d","#548a3f"]),t.fillRect(292,6,18,8),m.forEach((Z,H)=>{if(!Z)return;const B=Math.floor(H/a),O=3+H%a*35,Q=24+B*15,we=C[B];t.fillStyle="#56829f",t.fillRect(O,Q+1,32,10),t.fillStyle=S(Q,9,we),t.fillRect(O,Q,32,9)}),b(c,l,s),t.fillStyle=S(o,7,["#87949e","#384958","#1e2b35","#4d5963"]),t.fillRect(f-r,o,r*2,7),(y==="paused"||y==="over")&&(t.fillStyle="rgba(245,250,255,.9)",t.fillRect(85,99,150,40),t.fillStyle="#263849",t.textAlign="center",t.font='600 16px "Source Sans 3", sans-serif',t.fillText(y==="paused"?"Paused":"Game Over",160,118),t.font="12px sans-serif",t.fillText(y==="paused"?"Press Center to resume":"Press Center to play again",160,133)),n.needsUpdate=!0,i()}function U(Y){if(y==="serve"){M-=Y,M<=0&&(y="moving");return}if(y!=="moving")return;const Z=c,H=l;if(c+=u*Y,l+=h*Y,(c<s||c>320-s)&&(c=A(c,s,320-s),u=-u),l<20+s&&(l=20+s,h=Math.abs(h)),h>0&&H+s<=o&&l+s>=o&&Math.abs(c-f)<=r+s){const B=A((c-f)/r,-1,1)*1.12,O=Math.hypot(u,h);u=O*Math.sin(B),h=-O*Math.cos(B),l=o-s}if(l-s>240){g>0?(g--,E()):y="over";return}for(let B=0;B<m.length;B++){if(!m[B])continue;const O=3+B%a*35,Q=24+Math.floor(B/a)*15;if(c+s<=O||c-s>=O+32||l+s<=Q||l-s>=Q+9)continue;m[B]=!1,p--,d++,H+s<=Q||H-s>=Q+9?(h=-h,l=H):(u=-u,c=Z);const we=Math.min(1.025,235/Math.hypot(u,h));u*=we,h*=we,p||(v=Math.min(C.length,v+1),T(),E());break}}function F(Y){let Z=_?Math.min(.05,(Y-_)/1e3):0;for(_=Y;Z>0;){const H=Math.min(Z,.008333333333333333);U(H),Z-=H}L(),(y==="serve"||y==="moving")&&(x=requestAnimationFrame(F))}function P(){cancelAnimationFrame(x),_=0,L(),x=requestAnimationFrame(F)}function N(){d=0,g=3,v=2,T(),E(),P()}let V="moving";return{texture:n,open:N,move(Y){(y==="serve"||y==="moving")&&(f=A(f+Y,r,320-r))},press(){if(y==="over"){N();return}if(y==="paused"){y=V,P();return}(y==="serve"||y==="moving")&&(V=y,y="paused",cancelAnimationFrame(x),L())},close(){y="closed",cancelAnimationFrame(x)}}}const pi=[..."abcdefghijklmnopqrstuvwxyz0123456789","←","DONE"],Xl=i=>i.normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase();function d3(i=e=>e){const e={name:"Search",children:[]},t={name:"Search",children:[],prepare(){n="",s=0,f()}};let n="",s=0,r=[];const o=new Map,a=document.createElement("section");a.className="lcd-search",a.innerHTML='<div class="search-preview"></div><div class="search-controls"><div class="search-field"><span></span><i></i></div><div class="search-keys"></div></div>';const c=a.querySelector(".search-preview"),l=a.querySelector(".search-field span"),u=a.querySelector(".search-keys"),h=pi.map(d=>{const g=document.createElement("span");return d==="←"?(g.className="search-backspace",g.setAttribute("aria-label",i("Backspace"))):g.textContent=d,u.append(g),g});function f(){const d=Xl(n).trim();e.children=d?r.filter(g=>g.text.includes(d)).map(g=>g.item):[],c.replaceChildren();for(const g of e.children.slice(0,6)){const v=document.createElement("div");v.textContent=g.name,c.append(v)}d&&!e.children.length&&(c.textContent=i("No results")),l.textContent=n}return{menu:t,results:e,panel:a,setLibrary(d,g,v){o.clear(),r=[...d.map(p=>{const M={name:p.title};return o.set(M,p),M}),...g,...v].map(p=>({text:Xl(p.name),item:p})),f()},song(d){return d&&o.get(d)},matchedSongs(){return e.children.flatMap(d=>o.get(d)??[])},turn(d){s=Math.max(0,Math.min(pi.length-1,s+d))},edit(d){n=d?n+" ":n.slice(0,-1),f()},press(){const d=pi[s];return d==="DONE"?!!e.children.length:(n=d==="←"?n.slice(0,-1):n+d,f(),!1)},render(){return h.forEach((d,g)=>{d.classList.toggle("active",g===s),pi[g]==="DONE"&&(d.textContent=i("Done")),pi[g]==="←"&&d.setAttribute("aria-label",i("Backspace"))}),[n,pi[s]==="←"?"Backspace":pi[s]].filter(Boolean).join(", ")}}}const ql={Africa:["Africa/Cairo","Africa/Johannesburg"],Americas:["America/Chicago","America/New_York","America/Los_Angeles","America/Toronto"],Asia:["Asia/Hong_Kong","Asia/Kolkata","Asia/Shanghai","Asia/Tokyo"],Europe:["Europe/Berlin","Europe/London","Europe/Paris"],Pacific:["Pacific/Auckland","Australia/Sydney"]},nh="America/Los_Angeles",bs=i=>i===nh?"San Jose":i.split("/")[1].replaceAll("_"," "),Yl="ipod.worldClocks";function Vo(){return{enabled:!1,hour:7,minute:0,sound:"Beep",lastDay:""}}function f3(i,e,t,n){const s=new Set(Object.values(ql).flat());let r=[nh,"Australia/Sydney","Asia/Tokyo"].map(g=>({zone:g,alarm:Vo()}));try{const g=JSON.parse(localStorage.getItem(Yl)??"null");Array.isArray(g)&&(r=g.flatMap(v=>{const m=typeof v=="string"?v:v?.zone;if(!s.has(m))return[];const p=Vo(),M=v?.alarm;return M&&(p.enabled=M.enabled===!0,Number.isInteger(M.hour)&&M.hour>=0&&M.hour<24&&(p.hour=M.hour),Number.isInteger(M.minute)&&M.minute>=0&&M.minute<60&&(p.minute=M.minute),i.includes(M.sound)&&(p.sound=M.sound),typeof M.lastDay=="string"&&(p.lastDay=M.lastDay)),[{zone:m,alarm:p}]}))}catch{}const o={name:"Clock"};function a(){try{localStorage.setItem(Yl,JSON.stringify(r))}catch{}}function c(g){return a(),d(),g}function l(g){const v=x=>e()?String(x).padStart(2,"0"):String(x%12||12),m=x=>e()?"":x<12?" AM":" PM",p=x=>String(x).padStart(2,"0");function M(x,_,y,A){const T={name:x,value:()=>_()[y()],children:[],initialIndex:y,prepare(){T.children=_().map((E,S)=>({name:E,action(){const b=T.name!=="Sound"&&y()!==S;return A(S),b&&(g.lastDay=""),a(),b&&t(),"back"}}))}};return T}return{name:"Alarm Clock",children:[{name:"Alarm",value:()=>g.enabled?"On":"Off",action(){return g.enabled=!g.enabled,g.lastDay="",a(),t(),"stay"}},{name:"Time",value:()=>v(g.hour)+":"+p(g.minute)+m(g.hour),children:[M("Hour",()=>Array.from({length:24},(x,_)=>v(_)+m(_)),()=>g.hour,x=>g.hour=x),M("Minute",()=>Array.from({length:60},(x,_)=>p(_)),()=>g.minute,x=>g.minute=x)]},M("Sound",()=>i,()=>i.indexOf(g.sound),x=>g.sound=i[x])]}}const u=new Map;function h(g,v){for(const{zone:m,alarm:p}of r){if(!p.enabled)continue;let M=u.get(m);M||(M=new Intl.DateTimeFormat("en-US",{timeZone:m,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),u.set(m,M));const x=Object.fromEntries(M.formatToParts(g).map(y=>[y.type,y.value])),_=[x.year,x.month,x.day].join("-");Number(x.hour)!==p.hour||Number(x.minute)!==p.minute||p.lastDay===_||(p.lastDay=_,a(),v(bs(m),p.sound))}}function f(g,v){return{name:g,heading:"Region",children:Object.entries(ql).map(([m,p])=>({name:m,heading:"City",children:[...p].sort((M,x)=>bs(M).localeCompare(bs(x))).map(M=>({name:bs(M),clockAction(){const x=v??r.length;v===void 0?r.push({zone:M,alarm:Vo()}):M!==r[x].zone&&(r[x].zone=M,r[x].alarm.lastDay="");const _=c(x);return t(),_}}))}))}}function d(){o.children=r.map(({zone:g,alarm:v},m)=>({name:bs(g),zone:g,alarmEnabled:()=>v.enabled,children:[l(v),n,f("Change City",m),{name:"Delete This Clock",clockAction(){return r.splice(m,1),c(Math.min(m,r.length))}}]})),o.children.push(f("New Clock"))}return d(),{clock:o,checkAlarms:h}}const Zl=new Map;function jl(i,e,t,n=!1){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","lcd-clock-face"),s.setAttribute("viewBox","0 0 100 100"),s.setAttribute("width","88"),s.setAttribute("height","88"),s.setAttribute("aria-hidden","true");const r=n?"#adb1b5":t?"#f3f4f5":"#333638",o=n?'<path d="M45.3 3.25 A47 47 0 0 1 54.7 3.25" fill="none" stroke-width="5.5"/>':'<path d="M50 2.5v5.5" fill="none" stroke-width="2.4"/>',a=Array.from({length:12},(c,l)=>`<g transform="rotate(${l*30} 50 50)">${o}</g>`).join("");return s.innerHTML=`
    ${n?"":`<circle cx="50" cy="50" r="49" fill="${t?"#22272d":"#f5f5f1"}" stroke="#989fa5"/>`}
    <g stroke="${r}">${a}</g>
    <g fill="${r}">
      <rect transform="rotate(${i} 50 50)" x="46.6" y="22.7" width="6.8" height="27.3" rx="3.4"/>
      <rect transform="rotate(${e} 50 50)" x="47.7" y="11.4" width="4.6" height="38.6" rx="2.3"/>
    </g>`,s}function p3(i,e,t,n=!1,s=o=>o,r="en"){const o=e.zone;if(!o){i.replaceChildren(jl(46,314,!1,!0),e.name);return}const a=r+":"+o;let c=Zl.get(a);c||(c=new Intl.DateTimeFormat(r,{timeZone:o,weekday:"long",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}),Zl.set(a,c));const l=Object.fromEntries(c.formatToParts(t).map(v=>[v.type,v.value])),u=Number(l.hour)%12+(l.dayPeriod==="PM"?12:0),h=Number(l.minute);i.replaceChildren(jl(u*30+h/2,h*6,u<6||u>=18));const f=document.createElement("span"),d=n?`${String(u).padStart(2,"0")}:${l.minute}`:`${l.hour}:${l.minute} ${l.dayPeriod}`;f.textContent=`${d}
${s(e.name)}`;const g=document.createElement("span");if(g.className="lcd-clock-date",g.textContent=`${l.weekday}
${l.month} ${l.day} ${l.year}`,i.append(f),e.alarmEnabled?.()){const v=document.createElementNS("http://www.w3.org/2000/svg","svg");v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("width","24"),v.setAttribute("height","24"),v.setAttribute("aria-label","Alarm on"),v.innerHTML='<path fill="currentColor" d="M10 3a2 2 0 014 0c3 .9 5 3.5 5 7v4l2 3v1H3v-1l2-3v-4c0-3.5 2-6.1 5-7zm-1 17h6a3 3 0 01-6 0z"/>',i.append(v)}i.append(g)}function Kl(i){const e=[];let t="";for(const n of i)for(const s of n.match(/.{1,95}(?:\s|$)|.{1,95}/gu)??[])t.length+s.length>128&&(e.push(t),t=""),t+=(t?`
`:"")+s.trim();return t&&e.push(t),e}function m3(i=()=>"en",e=t=>t){const t={name:"All",children:[]},n={name:"To Do",children:[]},s={name:"Alarms"},r={name:"Calendar",heading:"Calendars",children:[t,n,s]};let o=new Date,a=[],c,l=0,u="";const h={name:"",children:[]},f=x=>[x.getFullYear(),String(x.getMonth()+1).padStart(2,"0"),String(x.getDate()).padStart(2,"0")].join("-");function d(x){const _=f(x);return a.filter(y=>y.first<=_&&y.last>=_)}function g(){const x=o.toLocaleDateString(i(),{weekday:"short",month:"short",day:"numeric"});return h.name=x,h.children=d(o).map(_=>{const y=_.first===_.last?new Intl.DateTimeFormat(i(),{dateStyle:"full"}).format(o):_.first+" – "+_.last,A=[_.title,y,_.time,_.location,_.notes].filter(Boolean);return{name:_.title,pages:Kl(A)}}),h.notice=h.children.length?void 0:u||"No events",h}async function v(x,_,y){const A=++l;u="Loading events…",c??=fetch("/ipod/calendars/library.ics").then(async T=>{if((T.status===404||T.headers.get("content-type")?.includes("text/html"))&&(T=await fetch("/ipod/calendars/us-holidays.ics")),!T.ok)throw new Error("Calendar unavailable");return T.text()});try{const[T,E]=await Promise.all([c,$u(()=>import("./calendar-events-Dq232g5e.js"),[])]);if(A!==l)return;const S=E.readCalendar(T,x,_);a=S.events,n.children=S.tasks.map(b=>({name:b.title,value:()=>b.completed?"Done":"",pages:Kl([b.title,b.dueLabel?e("Due")+" "+b.dueLabel:e("No due date"),b.completed?e("Completed"):"",b.notes].filter(Boolean))})),n.notice=n.children.length?void 0:"No tasks",u=""}catch{if(A!==l)return;c=void 0,a=[],u="Calendar unavailable",n.children=[],n.notice=u}g(),y()}const m=document.createElement("section");m.className="lcd-calendar";const p=[];for(const x of["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]){const _=document.createElement("span");_.dataset.weekday=x,_.textContent=e(x),p.push(_),m.append(_)}const M=Array.from({length:42},()=>{const x=document.createElement("div");return m.append(x),x});return{menu:r,month:t,todo:n,alarms:s,panel:m,prepareAgenda:g,load:v,open(x=new Date,_){const y=Object.fromEntries(new Intl.DateTimeFormat(i(),{timeZone:_,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(x).map(A=>[A.type,Number(A.value)]));o=new Date(y.year,y.month-1,y.day,12)},step(x){o.setDate(o.getDate()+x)},get dateLabel(){return new Intl.DateTimeFormat(i(),{dateStyle:"full"}).format(o)},render(){p.forEach(T=>{T.textContent=e(T.dataset.weekday)});const x=o.getFullYear(),_=o.getMonth(),y=new Date(x,_,1,12),A=new Date(x,_,1-(y.getDay()||7),12);for(const T of M){const E=A.getMonth()===_;T.classList.toggle("outside",!E),T.classList.toggle("chosen",E&&A.getDate()===o.getDate()),T.classList.toggle("has-events",d(A).length>0),T.textContent=String(A.getDate()),A.setDate(A.getDate()+1)}return new Intl.DateTimeFormat(i(),{month:"short",year:"numeric"}).format(o)}}}const ih="ipod.stopwatch.sessions",sh=i=>String(i).padStart(2,"0");function rh(i){const e=Math.floor(i/1e3);return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(sh).join(":")}function Zi(i){return rh(i)+"."+String(Math.floor(i)%1e3).padStart(3,"0")}function g3(){try{const i=JSON.parse(localStorage.getItem(ih)??"[]");if(Array.isArray(i))return i.filter(e=>e&&Number.isFinite(new Date(e.date).getTime())&&typeof e.date=="number"&&Array.isArray(e.laps)&&e.laps.length&&e.laps.every(t=>typeof t=="number"&&Number.isSafeInteger(t)&&t>=0))}catch{}return[]}function v3(i=t=>t,e=()=>"en"){const t={name:"Timer",heading:"Stopwatch",children:[]},n={name:"Stopwatch",children:[t]},s=g3(),r=new Map;function o(){r.clear(),n.children=[t,...s.map(A=>{const T=A.laps.reduce((S,b)=>S+b,0),E={name:"",children:[]};return E.prepare=()=>{const S={name:i("Delete Session")};r.set(S,A),E.name=new Date(A.date).toLocaleString(e(),{dateStyle:"short",timeStyle:"short"}),E.children=[{name:"Total",value:()=>Zi(T)},{name:"Shortest",value:()=>Zi(A.laps.reduce((b,C)=>Math.min(b,C)))},{name:"Longest",value:()=>Zi(A.laps.reduce((b,C)=>Math.max(b,C)))},{name:"Average",value:()=>Zi(T/A.laps.length)},...A.laps.map((b,C)=>({name:`${i("Lap")} ${C+1}`,value:()=>Zi(b)})),S]},E.prepare(),E})]}function a(){o();try{localStorage.setItem(ih,JSON.stringify(s))}catch{}}o();const c=document.createElement("section");c.className="lcd-stopwatch",c.innerHTML='<div class="stopwatch-glass"><div class="stopwatch-total"><strong></strong><small></small></div><div class="stopwatch-laps"></div></div><div class="stopwatch-controls"><span></span><span></span></div>';const l=c.querySelector("strong"),u=c.querySelector("small"),h=c.querySelector(".stopwatch-laps"),f=Array.from(c.querySelectorAll(".stopwatch-controls span"));let d=0,g="ready",v=0,m=0,p=0,M=0,x=[];const _=()=>p+(g==="running"?Math.floor(performance.now()-m):0);function y(){p=M=d=0,x=[],g="ready"}return{menu:n,timer:t,panel:c,get running(){return g==="running"},step(A){const T=Math.max(0,Math.min(1,d+A));return T===d?!1:(d=T,!0)},remove(A){const T=r.get(A);return T?(s.splice(s.indexOf(T),1),a(),!0):!1},press(){const A=_();if(d===0)g==="running"?(p=A,g="paused"):(g==="ready"&&(v=Date.now()),m=performance.now(),g="running");else if(g==="running")x.push(A-M),M=A;else{if(g==="paused")return s.unshift({date:v,laps:[...x,A-M]}),a(),y(),!0;y()}return!1},render(){const A=_();l.textContent=rh(A),u.textContent="."+sh(Math.floor(A%1e3/10));const T=[...x.slice(-2),A-M].reverse();h.innerHTML=T.map((S,b)=>`<div><small>${i("Lap")} ${x.length+1-b}</small> ${Zi(S)}</div>`).join("");const E=g==="running"?["Pause","Lap"]:g==="paused"?["Resume","Done"]:["Start","Clear"];return f.forEach((S,b)=>{S.textContent=i(E[b]),S.classList.toggle("active",b===d)}),i("Stopwatch")+", "+i(E[d])}}}const Jl={closed:"",new:"Enter New Code",old:"Enter Old Code",confirm:"Screen Lock",unlock:"Enter Code"},$l="ipod.screenLock";function _3(i,e=t=>t){let t="",n=!1;try{const _=JSON.parse(localStorage.getItem($l)??"null");typeof _?.code=="string"&&/^\d{4}$/.test(_.code)&&(t=_.code,n=_.locked===!0)}catch{}function s(){try{localStorage.setItem($l,JSON.stringify({code:t,locked:n}))}catch{}}const r={name:t?"Change Combination":"Set Combination",children:[]},o={name:"Turn Screen Lock On",children:[]},a={name:"Screen Lock",children:[r,o]};let c=n?"unlock":"closed",l,u=[0,0,0,0],h=0,f=!1,d;function g(_){window.clearTimeout(d),d=void 0,c=_,u=_==="confirm"?t.split("").map(Number):[0,0,0,0],h=0,f=!1}const v=document.createElement("section");v.className="lcd-lock";const m=Array.from({length:100},(_,y)=>`<path transform="rotate(${y*3.6} 100 100)" d="M100 23v${y%10===0?14:7}"/>`).join("");v.innerHTML=`
    <div class="lock-digits"><b></b><b></b><b></b><b></b></div>
    <svg class="lock-dial" viewBox="0 0 200 200" width="264" height="264" aria-hidden="true">
      <defs><linearGradient id="lock-steel" x2=".35" y2="1"><stop stop-color="#f1f2f1"/><stop offset=".48" stop-color="#bdbebf"/><stop offset="1" stop-color="#7e8082"/></linearGradient></defs>
      <circle cx="100" cy="101" r="98" fill="url(#lock-steel)" stroke="#707274" stroke-width="2"/>
      <circle cx="100" cy="100" r="78" fill="#222325" stroke="#777"/>
      <g class="lock-ticks" stroke="#e9e8e6" stroke-width="1.6">${m}</g>
      <circle cx="100" cy="100" r="41" fill="url(#lock-steel)" stroke="#555" stroke-width="2"/>
      <circle cx="100" cy="100" r="33" fill="url(#lock-steel)" stroke="#666" stroke-width="2"/>
    </svg>
    <div class="lock-options"><span></span><span></span></div>`;const p=Array.from(v.querySelectorAll("b")),M=v.querySelector(".lock-options");M.children[0].textContent=e("Lock"),M.children[1].textContent=e("Cancel");const x=v.querySelector(".lock-ticks");return{menu:a,panel:v,requestCode(_,y){l={expected:_,done:y},g(_?"old":"new")},get active(){return c!=="closed"},open(_){if(_===r)g(t?"old":"new");else if(_===o)g(t?"confirm":"new");else return!1;return!0},turn(_){d===void 0&&(c==="confirm"?f=_>0:u[h]=((u[h]+_)%10+10)%10)},move(_){d===void 0&&c!=="confirm"&&(h=Math.max(0,Math.min(3,h+_)))},back(){n||(l=void 0,g("closed"))},select(){if(d!==void 0)return;if(c==="confirm"){f||(n=!0,s()),g(n?"unlock":"closed");return}if(h<3){h++;return}const _=u.join("");if(l&&(!l.expected||l.expected===_)){const{done:y}=l;l=void 0,g("closed"),y(_)}else if(!l&&c==="new")t=_,r.name="Change Combination",s(),g("closed");else if(l||_!==t){const y=c;d=window.setTimeout(()=>{g(y),i()},550)}else c==="old"?g("new"):(n=!1,s(),g("closed"))},render(){return M.children[0].textContent=e("Lock"),M.children[1].textContent=e("Cancel"),p.forEach((_,y)=>{_.textContent=String(u[y]),_.classList.toggle("active",c!=="confirm"&&h===y)}),v.classList.toggle("incorrect",d!==void 0),M.hidden=c!=="confirm",M.children[0].classList.toggle("active",!f),M.children[1].classList.toggle("active",f),x.setAttribute("transform",`rotate(${u[h]*36} 100 100)`),e(Jl[c])},get announcement(){return d!==void 0?e("Incorrect combination"):c==="confirm"?e(f?"Cancel":"Lock"):`${e(Jl[c])}, ${e("Digit")} ${h+1} ${e("of 4")}, ${u[h]}`}}}function x3(i,e,t){const n=["Year","Month","Day","Hour","Minute"],s=()=>Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:e(),year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(i()).map(r=>[r.type,Number(r.value)]));return{name:"Set Date & Time",children:n.map((r,o)=>{const a={name:r,value:()=>String(s()[r.toLowerCase()]),children:[]};return a.prepare=()=>{const c=s(),l=[1970,1,1,0,0][o],u=[2099,12,new Date(c.year,c.month,0).getDate(),23,59][o];a.children=Array.from({length:u-l+1},(h,f)=>{const d=f+l;return{name:String(d),action(){const g=s(),v={...g,[r.toLowerCase()]:d};v.day=Math.min(v.day,new Date(v.year,v.month,0).getDate());const m=p=>Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute);return t(m(v)-m(g)),"back"}}}),a.initialIndex=()=>Math.min(u-l,Math.max(0,c[r.toLowerCase()]-l))},a})}}const mi={iPod:"iPod",Music:"Music",Photos:"Photos",Videos:"Videos",Extras:"Extras",Settings:"Settings","Shuffle Songs":"Shuffle Songs","Now Playing":"Now Playing",About:"About","Main Menu":"Main Menu",Shuffle:"Shuffle",Repeat:"Repeat","Volume Limit":"Volume Limit","Backlight Timer":"Backlight Timer",Brightness:"Brightness",Audiobooks:"Audiobooks",EQ:"EQ","Sound Check":"Sound Check",Clicker:"Clicker","Date & Time":"Date & Time",Contacts:"Contacts",Language:"Language",Legal:"Legal","Reset All Settings":"Reset All Settings",Off:"Off",On:"On",Songs:"Songs",Albums:"Albums",One:"One",All:"All","Always On":"Always On",Slower:"Slower",Normal:"Normal",Faster:"Faster",Cancel:"Cancel",Reset:"Reset","Reset Main Menu":"Reset Main Menu",Clock:"Clock",Games:"Games",Calendar:"Calendar",Calendars:"Calendars",Notes:"Notes",Stopwatch:"Stopwatch","Screen Lock":"Screen Lock",Artists:"Artists",Playlists:"Playlists",Genres:"Genres",Composers:"Composers",Sort:"Sort",Display:"Display",Time:"Time","Time in Title":"Time in Title","Set Time Zone":"Set Time Zone","Set Date & Time":"Set Date & Time",Year:"Year",Month:"Month",Day:"Day",Hour:"Hour",Minute:"Minute",Compilations:"Compilations","Photo Library":"Photo Library","Slideshow Settings":"Slideshow Settings","Time Per Slide":"Time Per Slide","Shuffle Photos":"Shuffle Photos",Transitions:"Transitions",Manual:"Manual","2 Seconds":"2 Seconds","3 Seconds":"3 Seconds","5 Seconds":"5 Seconds","10 Seconds":"10 Seconds","15 Seconds":"15 Seconds","20 Seconds":"20 Seconds","Push Across":"Push Across","Push Down":"Push Down",Dissolve:"Dissolve",Fade:"Fade",Wipe:"Wipe","Wipe Across":"Wipe Across","Wipe Down":"Wipe Down","Wipe From Center":"Wipe From Center","Cube Across":"Cube Across","Cube Down":"Cube Down","Page Flip":"Page Flip",Radial:"Radial",Swirl:"Swirl","To Do":"To Do",Alarms:"Alarms",Region:"Region",City:"City","Alarm Clock":"Alarm Clock",Alarm:"Alarm",Sound:"Sound","Change City":"Change City","Delete This Clock":"Delete This Clock","New Clock":"New Clock","Calendar unavailable":"Calendar unavailable","No events":"No events","No tasks":"No tasks","No due date":"No due date","Loading events…":"Loading events…",Done:"Done",Timer:"Timer",Start:"Start",Pause:"Pause",Resume:"Resume",Lap:"Lap",Clear:"Clear","Delete Session":"Delete Session",Total:"Total",Shortest:"Shortest",Longest:"Longest",Average:"Average","English Songs":"English Songs","Chinese Songs":"Chinese Songs","Top Rated":"Top Rated","Recently Played":"Recently Played","Top 25 Most Played":"Top 25 Most Played",Search:"Search","No results":"No results",Backspace:"Backspace","Video Settings":"Video Settings","Music Quiz":"Music Quiz",Solitaire:"Solitaire",Parachute:"Parachute",Brick:"Brick","1A2B":"1A2B",Slideshow:"Slideshow","Set Combination":"Set Combination","Remove Combination":"Remove Combination","Change Combination":"Change Combination","Turn Screen Lock On":"Turn Screen Lock On","Sleep Timer":"Sleep Timer",Minutes:"Minutes","Stop and Save":"Stop and Save","Retry Save":"Retry Save","Saving…":"Saving…","Waiting for microphone…":"Waiting for microphone…",Delete:"Delete","On-The-Go":"On-The-Go","Save Playlist":"Save Playlist","Clear Playlist":"Clear Playlist","First Last":"First Last","Last, First":"Last, First","12-hour":"12-hour","24-hour":"24-hour","San Jose":"San Jose",Sydney:"Sydney",Tokyo:"Tokyo","Alarm on":"Alarm on",Acoustic:"Acoustic","Bass Booster":"Bass Booster","Bass Reducer":"Bass Reducer",Classical:"Classical",Dance:"Dance",Deep:"Deep",Electronic:"Electronic",Flat:"Flat","Hip Hop":"Hip Hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Loudness",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Small Speakers","Spoken Word":"Spoken Word","Treble Booster":"Treble Booster","Treble Reducer":"Treble Reducer","Vocal Booster":"Vocal Booster",Widescreen:"Widescreen","Voice Memos":"Voice Memos","Delete?":"Delete?","New Playlist":"New Playlist",Africa:"Africa",Americas:"Americas",Asia:"Asia",Europe:"Europe",Pacific:"Pacific",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghai",Kolkata:"Kolkata",Berlin:"Berlin",London:"London",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 Minutes","5 Minutes":"5 Minutes","10 Minutes":"10 Minutes","15 Minutes":"15 Minutes","20 Minutes":"20 Minutes","30 Minutes":"30 Minutes","45 Minutes":"45 Minutes","60 Minutes":"60 Minutes","90 Minutes":"90 Minutes","120 Minutes":"120 Minutes",Lock:"Lock","Incorrect combination":"Incorrect combination",Digit:"digit","of 4":"of 4","Enter New Code":"Enter New Code","Enter Old Code":"Enter Old Code","Enter Code":"Enter Code",Due:"Due",Completed:"Completed",Sun:"Sun",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Movies:"Movies","Music Videos":"Music Videos","TV Shows":"TV Shows","Video Podcasts":"Video Podcasts","Record Now":"Record Now",Quality:"Quality",High:"High",Low:"Low",Mono:"Mono",Stereo:"Stereo",Play:"Play","Local storage unavailable":"Local storage unavailable","Could not delete. Retry?":"Could not delete. Retry?","Unable to play video":"Unable to play video","Unable to load video":"Unable to load video",Replay:"Replay",Paused:"Paused",English:"English",简体中文:"简体中文",Japanese:"Japanese",French:"French",German:"German",Spanish:"Spanish","Traditional Chinese":"Traditional Chinese",Korean:"Korean"},oh={iPod:"iPod",Music:"音乐",Photos:"照片",Videos:"视频",Extras:"附加功能",Settings:"设置","Shuffle Songs":"随机播放歌曲","Now Playing":"正在播放",About:"关于","Main Menu":"主菜单",Shuffle:"随机播放",Repeat:"重复播放","Volume Limit":"音量限制","Backlight Timer":"背光计时器",Brightness:"亮度",Audiobooks:"有声读物",EQ:"均衡器","Sound Check":"音量平衡",Clicker:"点按声","Date & Time":"日期与时间",Contacts:"通讯录",Language:"语言",Legal:"法律信息","Reset All Settings":"还原所有设置",Off:"关",On:"开",Songs:"歌曲",Albums:"专辑",One:"单曲",All:"全部","Always On":"始终开启",Slower:"较慢",Normal:"正常",Faster:"较快",Cancel:"取消",Reset:"还原","Reset Main Menu":"还原主菜单",Clock:"时钟",Games:"游戏",Calendar:"日历",Calendars:"日历",Notes:"备忘录",Stopwatch:"秒表","Screen Lock":"屏幕锁",Artists:"表演者",Playlists:"播放列表",Genres:"类型",Composers:"作曲者",Sort:"排序",Display:"显示",Time:"时间","Time in Title":"标题栏显示时间","Set Time Zone":"设置时区","Set Date & Time":"设置日期与时间",Year:"年",Month:"月",Day:"日",Hour:"小时",Minute:"分钟",Compilations:"合辑","Photo Library":"照片图库","Slideshow Settings":"幻灯片设置","Time Per Slide":"每张幻灯片时长","Shuffle Photos":"随机播放照片",Transitions:"转场效果",Manual:"手动","2 Seconds":"2 秒","3 Seconds":"3 秒","5 Seconds":"5 秒","10 Seconds":"10 秒","15 Seconds":"15 秒","20 Seconds":"20 秒","Push Across":"向左推入","Push Down":"向下推入",Dissolve:"溶解",Fade:"淡入淡出",Wipe:"擦除","Wipe Across":"横向擦除","Wipe Down":"纵向擦除","Wipe From Center":"中心向外擦除","Cube Across":"横向立方体","Cube Down":"纵向立方体","Page Flip":"翻页",Radial:"放射",Swirl:"旋转","To Do":"待办事项",Alarms:"闹钟",Region:"地区",City:"城市","Alarm Clock":"闹钟",Alarm:"闹钟",Sound:"声音","Change City":"更改城市","Delete This Clock":"删除此时钟","New Clock":"新建时钟","Calendar unavailable":"日历不可用","No events":"没有日程","No tasks":"没有待办事项","No due date":"无截止日期","Loading events…":"正在加载日程…",Done:"完成",Timer:"计时器",Start:"开始",Pause:"暂停",Resume:"继续",Lap:"计圈",Clear:"清除","Delete Session":"删除记录",Total:"总计",Shortest:"最短",Longest:"最长",Average:"平均","English Songs":"英文歌曲","Chinese Songs":"中文歌曲","Top Rated":"最高评分","Recently Played":"最近播放","Top 25 Most Played":"播放次数最多的 25 首",Search:"搜索","No results":"没有结果",Backspace:"删除","Video Settings":"视频设置","Music Quiz":"音乐问答",Solitaire:"纸牌",Parachute:"降落伞",Brick:"砖块","1A2B":"1A2B",Slideshow:"幻灯片","Set Combination":"设置密码","Remove Combination":"移除密码","Change Combination":"更改密码","Turn Screen Lock On":"开启屏幕锁","Sleep Timer":"睡眠定时器",Minutes:"分钟","Stop and Save":"停止并保存","Retry Save":"重试保存","Saving…":"正在保存…","Waiting for microphone…":"正在等待麦克风…",Delete:"删除","On-The-Go":"随选播放","Save Playlist":"保存播放列表","Clear Playlist":"清空播放列表","First Last":"名 姓","Last, First":"姓, 名","12-hour":"12 小时制","24-hour":"24 小时制","San Jose":"圣何塞",Sydney:"悉尼",Tokyo:"东京","Voice Memos":"语音备忘录","Delete?":"删除？","New Playlist":"新建播放列表",Africa:"非洲",Americas:"美洲",Asia:"亚洲",Europe:"欧洲",Pacific:"太平洋地区",Chicago:"芝加哥","New York":"纽约",Toronto:"多伦多","Hong Kong":"香港",Shanghai:"上海",Kolkata:"加尔各答",Berlin:"柏林",London:"伦敦",Paris:"巴黎",Auckland:"奥克兰","2 Minutes":"2 分钟","5 Minutes":"5 分钟","10 Minutes":"10 分钟","15 Minutes":"15 分钟","20 Minutes":"20 分钟","30 Minutes":"30 分钟","45 Minutes":"45 分钟","60 Minutes":"60 分钟","90 Minutes":"90 分钟","120 Minutes":"120 分钟",Lock:"锁定","Incorrect combination":"密码错误",Digit:"第","of 4":"位，共 4 位","Enter New Code":"输入新密码","Enter Old Code":"输入旧密码","Enter Code":"输入密码",Due:"截止",Completed:"已完成",Sun:"日",Mon:"一",Tue:"二",Wed:"三",Thu:"四",Fri:"五",Sat:"六",Movies:"电影","Music Videos":"音乐视频","TV Shows":"电视节目","Video Podcasts":"视频播客","Record Now":"开始录音",Quality:"音质",High:"高",Low:"低",Mono:"单声道",Stereo:"立体声",Play:"播放","Local storage unavailable":"本地存储不可用","Could not delete. Retry?":"无法删除。重试？","Unable to play video":"无法播放视频","Unable to load video":"无法加载视频",Replay:"重播",Paused:"已暂停","Alarm on":"闹钟已开启",English:"英语",简体中文:"简体中文",Japanese:"日语",French:"法语",German:"德语",Spanish:"西班牙语","Traditional Chinese":"繁体中文",Korean:"韩语",Acoustic:"原声","Bass Booster":"低音增强器","Bass Reducer":"低音减弱器",Classical:"古典",Dance:"舞曲",Deep:"深沉",Electronic:"电子",Flat:"平直","Hip Hop":"嘻哈",Jazz:"爵士",Latin:"拉丁",Loudness:"响度",Lounge:"休闲",Piano:"钢琴",Pop:"流行","R&B":"节奏布鲁斯",Rock:"摇滚","Small Speakers":"小型扬声器","Spoken Word":"语音","Treble Booster":"高音增强器","Treble Reducer":"高音减弱器","Vocal Booster":"人声增强器",Widescreen:"宽屏"},S3={iPod:"iPod","1A2B":"1A2B","San Jose":"サンノゼ",Sydney:"シドニー",Tokyo:"東京",Music:"ミュージック",Photos:"写真",Videos:"ビデオ",Extras:"エクストラ",Settings:"設定","Shuffle Songs":"曲をシャッフル","Now Playing":"再生中",About:"情報","Main Menu":"メインメニュー",Shuffle:"シャッフル",Repeat:"リピート","Volume Limit":"音量制限","Backlight Timer":"バックライトタイマー",Brightness:"明るさ",Audiobooks:"オーディオブック",EQ:"イコライザ","Sound Check":"音量を自動調整",Clicker:"クリック音","Date & Time":"日付と時刻",Contacts:"連絡先",Language:"言語",Legal:"法的情報","Reset All Settings":"すべての設定をリセット",Off:"オフ",On:"オン",Songs:"曲",Albums:"アルバム",One:"1 曲",All:"すべて","Always On":"常にオン",Slower:"遅く",Normal:"標準",Faster:"速く",Cancel:"キャンセル",Reset:"リセット","Reset Main Menu":"メインメニューをリセット",Clock:"時計",Games:"ゲーム",Calendar:"カレンダー",Calendars:"カレンダー",Notes:"メモ",Stopwatch:"ストップウォッチ","Screen Lock":"画面ロック",Artists:"アーティスト",Playlists:"プレイリスト",Genres:"ジャンル",Composers:"作曲者",Sort:"並べ替え",Display:"表示",Time:"時刻","Time in Title":"タイトルに時刻を表示","Set Time Zone":"タイムゾーンを設定","Set Date & Time":"日付と時刻を設定",Year:"年",Month:"月",Day:"日",Hour:"時",Minute:"分",Compilations:"コンピレーション","Photo Library":"フォトライブラリ","Slideshow Settings":"スライドショー設定","Time Per Slide":"スライド表示時間","Shuffle Photos":"写真をシャッフル",Transitions:"切り替え効果",Manual:"手動","2 Seconds":"2 秒","3 Seconds":"3 秒","5 Seconds":"5 秒","10 Seconds":"10 秒","15 Seconds":"15 秒","20 Seconds":"20 秒","Push Across":"左へスライド","Push Down":"下へスライド",Dissolve:"ディゾルブ",Fade:"フェード",Wipe:"ワイプ","Wipe Across":"横方向ワイプ","Wipe Down":"縦方向ワイプ","Wipe From Center":"中央からワイプ","Cube Across":"横方向キューブ","Cube Down":"縦方向キューブ","Page Flip":"ページめくり",Radial:"放射状",Swirl:"渦巻き","To Do":"To Do",Alarms:"アラーム",Region:"地域",City:"都市","Alarm Clock":"目覚まし",Alarm:"アラーム",Sound:"サウンド","Change City":"都市を変更","Delete This Clock":"この時計を削除","New Clock":"新しい時計","Calendar unavailable":"カレンダーを利用できません","No events":"予定はありません","No tasks":"タスクはありません","No due date":"期限なし","Loading events…":"予定を読み込み中…",Done:"完了",Timer:"タイマー",Start:"開始",Pause:"一時停止",Resume:"再開",Lap:"ラップ",Clear:"クリア","Delete Session":"記録を削除",Total:"合計",Shortest:"最短",Longest:"最長",Average:"平均","English Songs":"英語の曲","Chinese Songs":"中国語の曲","Top Rated":"高評価","Recently Played":"最近再生した曲","Top 25 Most Played":"再生回数トップ 25",Search:"検索","No results":"結果がありません",Backspace:"削除","Video Settings":"ビデオ設定","Music Quiz":"ミュージッククイズ",Solitaire:"ソリティア",Parachute:"パラシュート",Brick:"ブリック",Slideshow:"スライドショー","Set Combination":"パスコードを設定","Remove Combination":"パスコードを削除","Change Combination":"パスコードを変更","Turn Screen Lock On":"画面ロックをオン","Sleep Timer":"スリープタイマー",Minutes:"分","Stop and Save":"停止して保存","Retry Save":"保存を再試行","Saving…":"保存中…","Waiting for microphone…":"マイクを待機中…",Delete:"削除","On-The-Go":"On-The-Go","Save Playlist":"プレイリストを保存","Clear Playlist":"プレイリストを消去","First Last":"名 姓","Last, First":"姓, 名","12-hour":"12 時間表示","24-hour":"24 時間表示","Alarm on":"アラームオン",Acoustic:"アコースティック","Bass Booster":"低音ブースター","Bass Reducer":"低音を弱める",Classical:"クラシック",Dance:"ダンス",Deep:"ディープ",Electronic:"エレクトロニック",Flat:"フラット","Hip Hop":"ヒップホップ",Jazz:"ジャズ",Latin:"ラテン",Loudness:"ラウドネス",Lounge:"ラウンジ",Piano:"ピアノ",Pop:"ポップ","R&B":"R&B",Rock:"ロック","Small Speakers":"小型スピーカー","Spoken Word":"スポークンワード","Treble Booster":"高音ブースター","Treble Reducer":"高音を弱める","Vocal Booster":"ボーカルブースター",Widescreen:"ワイドスクリーン","Voice Memos":"ボイスメモ","Delete?":"削除しますか？","New Playlist":"新規プレイリスト",Africa:"アフリカ",Americas:"アメリカ",Asia:"アジア",Europe:"ヨーロッパ",Pacific:"太平洋",Chicago:"シカゴ","New York":"ニューヨーク",Toronto:"トロント","Hong Kong":"香港",Shanghai:"上海",Kolkata:"コルカタ",Berlin:"ベルリン",London:"ロンドン",Paris:"パリ",Auckland:"オークランド","2 Minutes":"2 分","5 Minutes":"5 分","10 Minutes":"10 分","15 Minutes":"15 分","20 Minutes":"20 分","30 Minutes":"30 分","45 Minutes":"45 分","60 Minutes":"60 分","90 Minutes":"90 分","120 Minutes":"120 分",Lock:"ロック","Incorrect combination":"パスコードが違います",Digit:"桁目","of 4":"/ 4","Enter New Code":"新しいパスコードを入力","Enter Old Code":"古いパスコードを入力","Enter Code":"パスコードを入力",Due:"期限",Completed:"完了",Sun:"日",Mon:"月",Tue:"火",Wed:"水",Thu:"木",Fri:"金",Sat:"土",Movies:"ムービー","Music Videos":"ミュージックビデオ","TV Shows":"テレビ番組","Video Podcasts":"ビデオポッドキャスト","Record Now":"録音を開始",Quality:"音質",High:"高音質",Low:"低音質",Mono:"モノラル",Stereo:"ステレオ",Play:"再生","Local storage unavailable":"ローカルストレージを利用できません","Could not delete. Retry?":"削除できませんでした。再試行しますか？","Unable to play video":"ビデオを再生できません","Unable to load video":"ビデオを読み込めません",Replay:"もう一度再生",Paused:"一時停止中",English:"英語",简体中文:"簡体字中国語",Japanese:"日本語",French:"フランス語",German:"ドイツ語",Spanish:"スペイン語","Traditional Chinese":"繁体字中国語",Korean:"韓国語"},y3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sydney",Tokyo:"Tokyo",Music:"Musique",Photos:"Photos",Videos:"Vidéos",Extras:"Extras",Settings:"Réglages","Shuffle Songs":"Morceaux aléatoires","Now Playing":"À l’écoute",About:"À propos","Main Menu":"Menu principal",Shuffle:"Aléatoire",Repeat:"Répéter","Volume Limit":"Limite du volume","Backlight Timer":"Rétroéclairage",Brightness:"Luminosité",Audiobooks:"Livres audio",EQ:"Égaliseur","Sound Check":"Vérification du son",Clicker:"Clic de la molette","Date & Time":"Date et heure",Contacts:"Contacts",Language:"Langue",Legal:"Mentions légales","Reset All Settings":"Réinitialiser les réglages",Off:"Désactivé",On:"Activé",Songs:"Morceaux",Albums:"Albums",One:"Un",All:"Tous","Always On":"Toujours activé",Slower:"Plus lent",Normal:"Normal",Faster:"Plus rapide",Cancel:"Annuler",Reset:"Réinitialiser","Reset Main Menu":"Réinitialiser le menu principal",Clock:"Horloge",Games:"Jeux",Calendar:"Calendrier",Calendars:"Calendriers",Notes:"Notes",Stopwatch:"Chronomètre","Screen Lock":"Verrouillage de l’écran",Artists:"Artistes",Playlists:"Listes de lecture",Genres:"Genres",Composers:"Compositeurs",Sort:"Trier",Display:"Affichage",Time:"Heure","Time in Title":"Heure dans le titre","Set Time Zone":"Fuseau horaire","Set Date & Time":"Régler la date et l’heure",Year:"Année",Month:"Mois",Day:"Jour",Hour:"Heure",Minute:"Minute",Compilations:"Compilations","Photo Library":"Photothèque","Slideshow Settings":"Réglages du diaporama","Time Per Slide":"Durée par diapositive","Shuffle Photos":"Photos aléatoires",Transitions:"Transitions",Manual:"Manuel","2 Seconds":"2 secondes","3 Seconds":"3 secondes","5 Seconds":"5 secondes","10 Seconds":"10 secondes","15 Seconds":"15 secondes","20 Seconds":"20 secondes","Push Across":"Glissement horizontal","Push Down":"Glissement vertical",Dissolve:"Fondu enchaîné",Fade:"Fondu",Wipe:"Balayage","Wipe Across":"Balayage horizontal","Wipe Down":"Balayage vertical","Wipe From Center":"Balayage depuis le centre","Cube Across":"Cube horizontal","Cube Down":"Cube vertical","Page Flip":"Page tournée",Radial:"Radial",Swirl:"Tourbillon","To Do":"À faire",Alarms:"Alarmes",Region:"Région",City:"Ville","Alarm Clock":"Réveil",Alarm:"Alarme",Sound:"Son","Change City":"Changer de ville","Delete This Clock":"Supprimer cette horloge","New Clock":"Nouvelle horloge","Calendar unavailable":"Calendrier indisponible","No events":"Aucun événement","No tasks":"Aucune tâche","No due date":"Aucune échéance","Loading events…":"Chargement des événements…",Done:"Terminé",Timer:"Minuteur",Start:"Démarrer",Pause:"Pause",Resume:"Reprendre",Lap:"Tour",Clear:"Effacer","Delete Session":"Supprimer la session",Total:"Total",Shortest:"Plus court",Longest:"Plus long",Average:"Moyenne","English Songs":"Morceaux anglais","Chinese Songs":"Morceaux chinois","Top Rated":"Mieux notés","Recently Played":"Récemment écoutés","Top 25 Most Played":"25 plus écoutés",Search:"Rechercher","No results":"Aucun résultat",Backspace:"Retour arrière","Video Settings":"Réglages vidéo","Music Quiz":"Quiz musical",Solitaire:"Solitaire",Parachute:"Parachute",Brick:"Briques",Slideshow:"Diaporama","Set Combination":"Définir le code","Remove Combination":"Supprimer le code","Change Combination":"Modifier le code","Turn Screen Lock On":"Activer le verrouillage","Sleep Timer":"Minuteur de veille",Minutes:"minutes","Stop and Save":"Arrêter et enregistrer","Retry Save":"Réessayer","Saving…":"Enregistrement…","Waiting for microphone…":"En attente du microphone…",Delete:"Supprimer","On-The-Go":"À la volée","Save Playlist":"Enregistrer la liste","Clear Playlist":"Effacer la liste","First Last":"Prénom Nom","Last, First":"Nom, Prénom","12-hour":"12 heures","24-hour":"24 heures","Alarm on":"Alarme activée",Acoustic:"Acoustique","Bass Booster":"Amplification des basses","Bass Reducer":"Réduction des basses",Classical:"Classique",Dance:"Dance",Deep:"Graves",Electronic:"Électronique",Flat:"Plat","Hip Hop":"Hip-hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Contour",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Petits haut-parleurs","Spoken Word":"Parole","Treble Booster":"Amplification des aigus","Treble Reducer":"Réduction des aigus","Vocal Booster":"Amplification des voix",Widescreen:"Écran large","Voice Memos":"Mémos vocaux","Delete?":"Supprimer ?","New Playlist":"Nouvelle liste",Africa:"Afrique",Americas:"Amériques",Asia:"Asie",Europe:"Europe",Pacific:"Pacifique",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghai",Kolkata:"Calcutta",Berlin:"Berlin",London:"Londres",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 minutes","5 Minutes":"5 minutes","10 Minutes":"10 minutes","15 Minutes":"15 minutes","20 Minutes":"20 minutes","30 Minutes":"30 minutes","45 Minutes":"45 minutes","60 Minutes":"60 minutes","90 Minutes":"90 minutes","120 Minutes":"120 minutes",Lock:"Verrouiller","Incorrect combination":"Code incorrect",Digit:"chiffre","of 4":"sur 4","Enter New Code":"Saisir le nouveau code","Enter Old Code":"Saisir l’ancien code","Enter Code":"Saisir le code",Due:"Échéance",Completed:"Terminé",Sun:"Dim",Mon:"Lun",Tue:"Mar",Wed:"Mer",Thu:"Jeu",Fri:"Ven",Sat:"Sam",Movies:"Films","Music Videos":"Clips musicaux","TV Shows":"Séries TV","Video Podcasts":"Podcasts vidéo","Record Now":"Enregistrer",Quality:"Qualité",High:"Haute",Low:"Basse",Mono:"Mono",Stereo:"Stéréo",Play:"Lire","Local storage unavailable":"Stockage local indisponible","Could not delete. Retry?":"Suppression impossible. Réessayer ?","Unable to play video":"Lecture vidéo impossible","Unable to load video":"Chargement vidéo impossible",Replay:"Relire",Paused:"En pause",English:"Anglais",简体中文:"Chinois simplifié",Japanese:"Japonais",French:"Français",German:"Allemand",Spanish:"Espagnol","Traditional Chinese":"Chinois traditionnel",Korean:"Coréen"},M3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sydney",Tokyo:"Tokio",Music:"Musik",Photos:"Fotos",Videos:"Videos",Extras:"Extras",Settings:"Einstellungen","Shuffle Songs":"Zufällige Wiedergabe","Now Playing":"Aktueller Titel",About:"Info","Main Menu":"Hauptmenü",Shuffle:"Zufall",Repeat:"Wiederholen","Volume Limit":"Lautstärkebegrenzung","Backlight Timer":"Beleuchtung",Brightness:"Helligkeit",Audiobooks:"Hörbücher",EQ:"Equalizer","Sound Check":"Lautstärke anpassen",Clicker:"Klickton","Date & Time":"Datum & Uhrzeit",Contacts:"Kontakte",Language:"Sprache",Legal:"Rechtliches","Reset All Settings":"Alle Einstellungen zurücksetzen",Off:"Aus",On:"Ein",Songs:"Titel",Albums:"Alben",One:"Einzeln",All:"Alle","Always On":"Immer ein",Slower:"Langsamer",Normal:"Normal",Faster:"Schneller",Cancel:"Abbrechen",Reset:"Zurücksetzen","Reset Main Menu":"Hauptmenü zurücksetzen",Clock:"Uhr",Games:"Spiele",Calendar:"Kalender",Calendars:"Kalender",Notes:"Notizen",Stopwatch:"Stoppuhr","Screen Lock":"Bildschirmsperre",Artists:"Interpreten",Playlists:"Wiedergabelisten",Genres:"Genres",Composers:"Komponisten",Sort:"Sortieren",Display:"Anzeige",Time:"Uhrzeit","Time in Title":"Uhrzeit im Titel","Set Time Zone":"Zeitzone einstellen","Set Date & Time":"Datum & Uhrzeit einstellen",Year:"Jahr",Month:"Monat",Day:"Tag",Hour:"Stunde",Minute:"Minute",Compilations:"Zusammenstellungen","Photo Library":"Fotomediathek","Slideshow Settings":"Diaschau-Einstellungen","Time Per Slide":"Anzeigedauer","Shuffle Photos":"Fotos zufällig",Transitions:"Übergänge",Manual:"Manuell","2 Seconds":"2 Sekunden","3 Seconds":"3 Sekunden","5 Seconds":"5 Sekunden","10 Seconds":"10 Sekunden","15 Seconds":"15 Sekunden","20 Seconds":"20 Sekunden","Push Across":"Seitlich schieben","Push Down":"Nach unten schieben",Dissolve:"Überblenden",Fade:"Ausblenden",Wipe:"Wischen","Wipe Across":"Seitlich wischen","Wipe Down":"Nach unten wischen","Wipe From Center":"Von der Mitte wischen","Cube Across":"Würfel seitlich","Cube Down":"Würfel nach unten","Page Flip":"Seitenwechsel",Radial:"Radial",Swirl:"Wirbel","To Do":"Aufgaben",Alarms:"Wecker",Region:"Region",City:"Stadt","Alarm Clock":"Wecker",Alarm:"Alarm",Sound:"Ton","Change City":"Stadt ändern","Delete This Clock":"Diese Uhr löschen","New Clock":"Neue Uhr","Calendar unavailable":"Kalender nicht verfügbar","No events":"Keine Termine","No tasks":"Keine Aufgaben","No due date":"Kein Fälligkeitsdatum","Loading events…":"Termine werden geladen…",Done:"Fertig",Timer:"Timer",Start:"Start",Pause:"Pause",Resume:"Fortsetzen",Lap:"Runde",Clear:"Löschen","Delete Session":"Sitzung löschen",Total:"Gesamt",Shortest:"Kürzeste",Longest:"Längste",Average:"Durchschnitt","English Songs":"Englische Titel","Chinese Songs":"Chinesische Titel","Top Rated":"Bestbewertet","Recently Played":"Zuletzt gespielt","Top 25 Most Played":"25 meistgespielte Titel",Search:"Suchen","No results":"Keine Ergebnisse",Backspace:"Löschen","Video Settings":"Videoeinstellungen","Music Quiz":"Musikquiz",Solitaire:"Solitär",Parachute:"Fallschirm",Brick:"Steine",Slideshow:"Diaschau","Set Combination":"Code festlegen","Remove Combination":"Code entfernen","Change Combination":"Code ändern","Turn Screen Lock On":"Bildschirmsperre aktivieren","Sleep Timer":"Timer",Minutes:"Minuten","Stop and Save":"Stoppen und sichern","Retry Save":"Erneut speichern","Saving…":"Wird gespeichert…","Waiting for microphone…":"Warte auf Mikrofon…",Delete:"Löschen","On-The-Go":"On-The-Go","Save Playlist":"Wiedergabeliste sichern","Clear Playlist":"Wiedergabeliste leeren","First Last":"Vorname Nachname","Last, First":"Nachname, Vorname","12-hour":"12-Stunden-Format","24-hour":"24-Stunden-Format","Alarm on":"Alarm aktiv",Acoustic:"Akustik","Bass Booster":"Bassverstärkung","Bass Reducer":"Bassreduzierung",Classical:"Klassik",Dance:"Dance",Deep:"Tief",Electronic:"Elektronik",Flat:"Linear","Hip Hop":"Hip-Hop",Jazz:"Jazz",Latin:"Latin",Loudness:"Loudness",Lounge:"Lounge",Piano:"Klavier",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Kleine Lautsprecher","Spoken Word":"Sprache","Treble Booster":"Höhenverstärkung","Treble Reducer":"Höhenreduzierung","Vocal Booster":"Stimmenverstärkung",Widescreen:"Breitbild","Voice Memos":"Sprachmemos","Delete?":"Löschen?","New Playlist":"Neue Wiedergabeliste",Africa:"Afrika",Americas:"Amerika",Asia:"Asien",Europe:"Europa",Pacific:"Pazifik",Chicago:"Chicago","New York":"New York",Toronto:"Toronto","Hong Kong":"Hongkong",Shanghai:"Shanghai",Kolkata:"Kalkutta",Berlin:"Berlin",London:"London",Paris:"Paris",Auckland:"Auckland","2 Minutes":"2 Minuten","5 Minutes":"5 Minuten","10 Minutes":"10 Minuten","15 Minutes":"15 Minuten","20 Minutes":"20 Minuten","30 Minutes":"30 Minuten","45 Minutes":"45 Minuten","60 Minutes":"60 Minuten","90 Minutes":"90 Minuten","120 Minutes":"120 Minuten",Lock:"Sperren","Incorrect combination":"Falscher Code",Digit:"Ziffer","of 4":"von 4","Enter New Code":"Neuen Code eingeben","Enter Old Code":"Alten Code eingeben","Enter Code":"Code eingeben",Due:"Fällig",Completed:"Erledigt",Sun:"So",Mon:"Mo",Tue:"Di",Wed:"Mi",Thu:"Do",Fri:"Fr",Sat:"Sa",Movies:"Filme","Music Videos":"Musikvideos","TV Shows":"Fernsehsendungen","Video Podcasts":"Video-Podcasts","Record Now":"Jetzt aufnehmen",Quality:"Qualität",High:"Hoch",Low:"Niedrig",Mono:"Mono",Stereo:"Stereo",Play:"Wiedergabe","Local storage unavailable":"Lokaler Speicher nicht verfügbar","Could not delete. Retry?":"Löschen fehlgeschlagen. Erneut versuchen?","Unable to play video":"Video kann nicht wiedergegeben werden","Unable to load video":"Video kann nicht geladen werden",Replay:"Erneut abspielen",Paused:"Angehalten",English:"Englisch",简体中文:"Vereinfachtes Chinesisch",Japanese:"Japanisch",French:"Französisch",German:"Deutsch",Spanish:"Spanisch","Traditional Chinese":"Traditionelles Chinesisch",Korean:"Koreanisch"},A3={iPod:"iPod","1A2B":"1A2B","San Jose":"San José",Sydney:"Sídney",Tokyo:"Tokio",Music:"Música",Photos:"Fotos",Videos:"Vídeos",Extras:"Extras",Settings:"Ajustes","Shuffle Songs":"Canciones aleatorias","Now Playing":"Reproduciendo",About:"Acerca de","Main Menu":"Menú principal",Shuffle:"Aleatorio",Repeat:"Repetir","Volume Limit":"Límite de volumen","Backlight Timer":"Temporizador de retroiluminación",Brightness:"Brillo",Audiobooks:"Audiolibros",EQ:"Ecualizador","Sound Check":"Ajuste de volumen",Clicker:"Clic de la rueda","Date & Time":"Fecha y hora",Contacts:"Contactos",Language:"Idioma",Legal:"Aviso legal","Reset All Settings":"Restablecer ajustes",Off:"Desactivado",On:"Activado",Songs:"Canciones",Albums:"Álbumes",One:"Una",All:"Todas","Always On":"Siempre activado",Slower:"Más lento",Normal:"Normal",Faster:"Más rápido",Cancel:"Cancelar",Reset:"Restablecer","Reset Main Menu":"Restablecer menú principal",Clock:"Reloj",Games:"Juegos",Calendar:"Calendario",Calendars:"Calendarios",Notes:"Notas",Stopwatch:"Cronómetro","Screen Lock":"Bloqueo de pantalla",Artists:"Artistas",Playlists:"Listas de reproducción",Genres:"Géneros",Composers:"Compositores",Sort:"Ordenar",Display:"Mostrar",Time:"Hora","Time in Title":"Hora en el título","Set Time Zone":"Zona horaria","Set Date & Time":"Ajustar fecha y hora",Year:"Año",Month:"Mes",Day:"Día",Hour:"Hora",Minute:"Minuto",Compilations:"Recopilaciones","Photo Library":"Fototeca","Slideshow Settings":"Ajustes de diapositivas","Time Per Slide":"Duración por diapositiva","Shuffle Photos":"Fotos aleatorias",Transitions:"Transiciones",Manual:"Manual","2 Seconds":"2 segundos","3 Seconds":"3 segundos","5 Seconds":"5 segundos","10 Seconds":"10 segundos","15 Seconds":"15 segundos","20 Seconds":"20 segundos","Push Across":"Desplazar lateralmente","Push Down":"Desplazar hacia abajo",Dissolve:"Disolver",Fade:"Fundido",Wipe:"Barrido","Wipe Across":"Barrido horizontal","Wipe Down":"Barrido vertical","Wipe From Center":"Barrido desde el centro","Cube Across":"Cubo horizontal","Cube Down":"Cubo vertical","Page Flip":"Pasar página",Radial:"Radial",Swirl:"Espiral","To Do":"Tareas",Alarms:"Alarmas",Region:"Región",City:"Ciudad","Alarm Clock":"Despertador",Alarm:"Alarma",Sound:"Sonido","Change City":"Cambiar ciudad","Delete This Clock":"Eliminar este reloj","New Clock":"Nuevo reloj","Calendar unavailable":"Calendario no disponible","No events":"No hay eventos","No tasks":"No hay tareas","No due date":"Sin fecha límite","Loading events…":"Cargando eventos…",Done:"Hecho",Timer:"Temporizador",Start:"Iniciar",Pause:"Pausa",Resume:"Reanudar",Lap:"Vuelta",Clear:"Borrar","Delete Session":"Eliminar sesión",Total:"Total",Shortest:"Más corto",Longest:"Más largo",Average:"Promedio","English Songs":"Canciones en inglés","Chinese Songs":"Canciones en chino","Top Rated":"Mejor valoradas","Recently Played":"Reproducidas recientemente","Top 25 Most Played":"25 más reproducidas",Search:"Buscar","No results":"Sin resultados",Backspace:"Borrar","Video Settings":"Ajustes de vídeo","Music Quiz":"Concurso musical",Solitaire:"Solitario",Parachute:"Paracaídas",Brick:"Ladrillos",Slideshow:"Diapositivas","Set Combination":"Definir código","Remove Combination":"Eliminar código","Change Combination":"Cambiar código","Turn Screen Lock On":"Activar bloqueo de pantalla","Sleep Timer":"Temporizador de reposo",Minutes:"minutos","Stop and Save":"Detener y guardar","Retry Save":"Reintentar guardado","Saving…":"Guardando…","Waiting for microphone…":"Esperando al micrófono…",Delete:"Eliminar","On-The-Go":"Sobre la marcha","Save Playlist":"Guardar lista","Clear Playlist":"Vaciar lista","First Last":"Nombre Apellido","Last, First":"Apellido, Nombre","12-hour":"12 horas","24-hour":"24 horas","Alarm on":"Alarma activada",Acoustic:"Acústica","Bass Booster":"Realce de graves","Bass Reducer":"Reducción de graves",Classical:"Clásica",Dance:"Dance",Deep:"Profundo",Electronic:"Electrónica",Flat:"Plano","Hip Hop":"Hip-hop",Jazz:"Jazz",Latin:"Latina",Loudness:"Sonoridad",Lounge:"Lounge",Piano:"Piano",Pop:"Pop","R&B":"R&B",Rock:"Rock","Small Speakers":"Altavoces pequeños","Spoken Word":"Voz hablada","Treble Booster":"Realce de agudos","Treble Reducer":"Reducción de agudos","Vocal Booster":"Realce vocal",Widescreen:"Pantalla panorámica","Voice Memos":"Notas de voz","Delete?":"¿Eliminar?","New Playlist":"Nueva lista",Africa:"África",Americas:"América",Asia:"Asia",Europe:"Europa",Pacific:"Pacífico",Chicago:"Chicago","New York":"Nueva York",Toronto:"Toronto","Hong Kong":"Hong Kong",Shanghai:"Shanghái",Kolkata:"Calcuta",Berlin:"Berlín",London:"Londres",Paris:"París",Auckland:"Auckland","2 Minutes":"2 minutos","5 Minutes":"5 minutos","10 Minutes":"10 minutos","15 Minutes":"15 minutos","20 Minutes":"20 minutos","30 Minutes":"30 minutos","45 Minutes":"45 minutos","60 Minutes":"60 minutos","90 Minutes":"90 minutos","120 Minutes":"120 minutos",Lock:"Bloquear","Incorrect combination":"Código incorrecto",Digit:"dígito","of 4":"de 4","Enter New Code":"Introduce el código nuevo","Enter Old Code":"Introduce el código anterior","Enter Code":"Introduce el código",Due:"Vence",Completed:"Completado",Sun:"Dom",Mon:"Lun",Tue:"Mar",Wed:"Mié",Thu:"Jue",Fri:"Vie",Sat:"Sáb",Movies:"Películas","Music Videos":"Vídeos musicales","TV Shows":"Programas de TV","Video Podcasts":"Videopodcasts","Record Now":"Grabar ahora",Quality:"Calidad",High:"Alta",Low:"Baja",Mono:"Mono",Stereo:"Estéreo",Play:"Reproducir","Local storage unavailable":"Almacenamiento local no disponible","Could not delete. Retry?":"No se pudo eliminar. ¿Reintentar?","Unable to play video":"No se puede reproducir el vídeo","Unable to load video":"No se puede cargar el vídeo",Replay:"Repetir",Paused:"En pausa",English:"Inglés",简体中文:"Chino simplificado",Japanese:"Japonés",French:"Francés",German:"Alemán",Spanish:"Español","Traditional Chinese":"Chino tradicional",Korean:"Coreano"},b3={简:"簡",体:"體",关:"關",设:"設",时:"時",间:"間",钟:"鐘",随:"隨",机:"機",声:"聲",点:"點",击:"擊",复:"複",选:"選",项:"項",单:"單",乐:"樂",艺:"藝",书:"書",页:"頁",转:"轉",换:"換",层:"層",动:"動",静:"靜",竖:"豎",场:"場",无:"無",为:"為",来:"來",连:"連",应:"應",后:"後",发:"發",录:"錄",线:"線",统:"統",组:"組",级:"級",头:"頭",条:"條",画:"畫",还:"還",原:"原",这:"這",个:"個",们:"們",里:"裡",与:"與",话:"話",语:"語",读:"讀",写:"寫",盘:"盤",视:"視",频:"頻",闭:"閉",开:"開",远:"遠",数:"數",据:"據",过:"過",滤:"濾",删:"刪",除:"除",确:"確",认:"認",误:"誤",终:"終",结:"結",续:"續",继:"繼",进:"進",习:"習",题:"題",现:"現",览:"覽",馆:"館",让:"讓",界:"界",变:"變",齐:"齊",国:"國",区:"區",东:"東",亚:"亞",洲:"洲",纽:"紐",约:"約",伦:"倫",敦:"敦",略:"略",化:"化",释:"釋",键:"鍵"},w3={Videos:"影片",Extras:"其他",Settings:"設定","Now Playing":"正在播放",About:"關於","Main Menu":"主選單",Shuffle:"隨機播放",Repeat:"重複播放","Volume Limit":"音量限制","Backlight Timer":"背光計時器",Audiobooks:"有聲書","Sound Check":"音量平衡",Clicker:"點按音","Date & Time":"日期與時間",Contacts:"通訊錄",Legal:"法律資訊","Reset All Settings":"重置所有設定",Off:"關",On:"開",One:"單曲","Always On":"永遠開啟",Slower:"較慢",Faster:"較快","Reset Main Menu":"重置主選單",Calendar:"行事曆",Calendars:"行事曆",Notes:"備忘錄",Stopwatch:"秒錶","Screen Lock":"螢幕鎖定",Artists:"演出者",Playlists:"播放清單",Genres:"類型",Composers:"作曲者","Time in Title":"標題顯示時間","Set Time Zone":"設定時區","Set Date & Time":"設定日期與時間",Compilations:"合輯","Photo Library":"照片資料庫","Slideshow Settings":"幻燈片設定","Time Per Slide":"每張幻燈片時間","Shuffle Photos":"隨機播放照片",Transitions:"轉場效果","Push Across":"向左推入","Push Down":"向下推入",Dissolve:"溶解",Fade:"淡化","Wipe Across":"橫向擦除","Wipe Down":"縱向擦除","Wipe From Center":"由中心擦除","Cube Across":"橫向立方體","Cube Down":"縱向立方體","Page Flip":"翻頁","To Do":"待辦事項",Alarms:"鬧鐘",Region:"區域",City:"城市","Alarm Clock":"鬧鐘",Alarm:"鬧鐘",Sound:"聲音","Change City":"更改城市","Delete This Clock":"刪除此時鐘","New Clock":"新增時鐘","Calendar unavailable":"無法使用行事曆","No events":"沒有行程","No tasks":"沒有待辦事項","No due date":"沒有截止日期","Loading events…":"正在載入行程…",Done:"完成",Timer:"計時器",Pause:"暫停",Resume:"繼續",Lap:"計圈",Clear:"清除","Delete Session":"刪除紀錄","English Songs":"英文歌曲","Chinese Songs":"中文歌曲","Top Rated":"最高評分","Recently Played":"最近播放",Search:"搜尋","No results":"沒有結果","Video Settings":"影片設定","Music Quiz":"音樂問答",Solitaire:"接龍",Parachute:"降落傘",Slideshow:"幻燈片","Set Combination":"設定密碼","Remove Combination":"移除密碼","Change Combination":"更改密碼","Turn Screen Lock On":"啟用螢幕鎖定","Sleep Timer":"睡眠計時器",Minutes:"分鐘","Stop and Save":"停止並儲存","Retry Save":"重試儲存","Saving…":"正在儲存…","Waiting for microphone…":"正在等待麥克風…",Delete:"刪除","Save Playlist":"儲存播放清單","Clear Playlist":"清除播放清單","Alarm on":"鬧鐘已開啟",Widescreen:"寬螢幕","Voice Memos":"語音備忘錄","New Playlist":"新增播放清單",Americas:"美洲",Asia:"亞洲",Europe:"歐洲",Pacific:"太平洋地區","New York":"紐約","Hong Kong":"香港",Shanghai:"上海",Kolkata:"加爾各答",London:"倫敦",Paris:"巴黎",Lock:"鎖定","Incorrect combination":"密碼錯誤","Enter New Code":"輸入新密碼","Enter Old Code":"輸入舊密碼","Enter Code":"輸入密碼",Due:"截止",Completed:"已完成",Movies:"電影","Music Videos":"音樂影片","TV Shows":"電視節目","Video Podcasts":"影片 Podcast","Record Now":"開始錄音",Quality:"音質","Local storage unavailable":"無法使用本機儲存空間","Could not delete. Retry?":"無法刪除。要重試嗎？","Unable to play video":"無法播放影片","Unable to load video":"無法載入影片",Replay:"重新播放",Paused:"已暫停",English:"英文",简体中文:"簡體中文",Japanese:"日文",French:"法文",German:"德文",Spanish:"西班牙文","Traditional Chinese":"繁體中文",Korean:"韓文"},T3=Object.fromEntries(Object.entries(oh).map(([i,e])=>[i,w3[i]??[...e].map(t=>b3[t]??t).join("")])),E3={iPod:"iPod","1A2B":"1A2B","San Jose":"산호세",Sydney:"시드니",Tokyo:"도쿄",Music:"음악",Photos:"사진",Videos:"비디오",Extras:"기타",Settings:"설정","Shuffle Songs":"곡 셔플","Now Playing":"재생 중",About:"정보","Main Menu":"메인 메뉴",Shuffle:"셔플",Repeat:"반복","Volume Limit":"음량 제한","Backlight Timer":"백라이트 타이머",Brightness:"밝기",Audiobooks:"오디오북",EQ:"이퀄라이저","Sound Check":"사운드 확인",Clicker:"클릭음","Date & Time":"날짜 및 시간",Contacts:"연락처",Language:"언어",Legal:"법률 정보","Reset All Settings":"모든 설정 재설정",Off:"끔",On:"켬",Songs:"곡",Albums:"앨범",One:"한 곡",All:"전체","Always On":"항상 켬",Slower:"느리게",Normal:"보통",Faster:"빠르게",Cancel:"취소",Reset:"재설정","Reset Main Menu":"메인 메뉴 재설정",Clock:"시계",Games:"게임",Calendar:"캘린더",Calendars:"캘린더",Notes:"메모",Stopwatch:"스톱워치","Screen Lock":"화면 잠금",Artists:"아티스트",Playlists:"플레이리스트",Genres:"장르",Composers:"작곡가",Sort:"정렬",Display:"표시",Time:"시간","Time in Title":"제목에 시간 표시","Set Time Zone":"시간대 설정","Set Date & Time":"날짜 및 시간 설정",Year:"년",Month:"월",Day:"일",Hour:"시",Minute:"분",Compilations:"컴필레이션","Photo Library":"사진 보관함","Slideshow Settings":"슬라이드쇼 설정","Time Per Slide":"슬라이드 시간","Shuffle Photos":"사진 셔플",Transitions:"전환 효과",Manual:"수동","2 Seconds":"2초","3 Seconds":"3초","5 Seconds":"5초","10 Seconds":"10초","15 Seconds":"15초","20 Seconds":"20초","Push Across":"가로 밀기","Push Down":"아래로 밀기",Dissolve:"디졸브",Fade:"페이드",Wipe:"와이프","Wipe Across":"가로 와이프","Wipe Down":"세로 와이프","Wipe From Center":"중앙에서 와이프","Cube Across":"가로 큐브","Cube Down":"세로 큐브","Page Flip":"페이지 넘기기",Radial:"방사형",Swirl:"소용돌이","To Do":"할 일",Alarms:"알람",Region:"지역",City:"도시","Alarm Clock":"알람 시계",Alarm:"알람",Sound:"소리","Change City":"도시 변경","Delete This Clock":"이 시계 삭제","New Clock":"새 시계","Calendar unavailable":"캘린더를 사용할 수 없음","No events":"일정 없음","No tasks":"할 일 없음","No due date":"기한 없음","Loading events…":"일정을 불러오는 중…",Done:"완료",Timer:"타이머",Start:"시작",Pause:"일시 정지",Resume:"계속",Lap:"랩",Clear:"지우기","Delete Session":"세션 삭제",Total:"합계",Shortest:"최단",Longest:"최장",Average:"평균","English Songs":"영어 노래","Chinese Songs":"중국어 노래","Top Rated":"최고 평점","Recently Played":"최근 재생","Top 25 Most Played":"많이 재생한 곡 25개",Search:"검색","No results":"결과 없음",Backspace:"지우기","Video Settings":"비디오 설정","Music Quiz":"뮤직 퀴즈",Solitaire:"솔리테어",Parachute:"낙하산",Brick:"벽돌깨기",Slideshow:"슬라이드쇼","Set Combination":"암호 설정","Remove Combination":"암호 제거","Change Combination":"암호 변경","Turn Screen Lock On":"화면 잠금 켜기","Sleep Timer":"취침 타이머",Minutes:"분","Stop and Save":"중지 및 저장","Retry Save":"저장 다시 시도","Saving…":"저장 중…","Waiting for microphone…":"마이크 대기 중…",Delete:"삭제","On-The-Go":"즉석 재생목록","Save Playlist":"플레이리스트 저장","Clear Playlist":"플레이리스트 비우기","First Last":"이름 성","Last, First":"성, 이름","12-hour":"12시간제","24-hour":"24시간제","Alarm on":"알람 켜짐",Acoustic:"어쿠스틱","Bass Booster":"저음 강화","Bass Reducer":"저음 감소",Classical:"클래식",Dance:"댄스",Deep:"딥",Electronic:"전자음악",Flat:"플랫","Hip Hop":"힙합",Jazz:"재즈",Latin:"라틴",Loudness:"라우드니스",Lounge:"라운지",Piano:"피아노",Pop:"팝","R&B":"R&B",Rock:"록","Small Speakers":"소형 스피커","Spoken Word":"음성","Treble Booster":"고음 강화","Treble Reducer":"고음 감소","Vocal Booster":"보컬 강화",Widescreen:"와이드스크린","Voice Memos":"음성 메모","Delete?":"삭제할까요?","New Playlist":"새 플레이리스트",Africa:"아프리카",Americas:"아메리카",Asia:"아시아",Europe:"유럽",Pacific:"태평양",Chicago:"시카고","New York":"뉴욕",Toronto:"토론토","Hong Kong":"홍콩",Shanghai:"상하이",Kolkata:"콜카타",Berlin:"베를린",London:"런던",Paris:"파리",Auckland:"오클랜드","2 Minutes":"2분","5 Minutes":"5분","10 Minutes":"10분","15 Minutes":"15분","20 Minutes":"20분","30 Minutes":"30분","45 Minutes":"45분","60 Minutes":"60분","90 Minutes":"90분","120 Minutes":"120분",Lock:"잠금","Incorrect combination":"암호가 올바르지 않음",Digit:"번째 숫자","of 4":"/ 4","Enter New Code":"새 암호 입력","Enter Old Code":"기존 암호 입력","Enter Code":"암호 입력",Due:"기한",Completed:"완료",Sun:"일",Mon:"월",Tue:"화",Wed:"수",Thu:"목",Fri:"금",Sat:"토",Movies:"영화","Music Videos":"뮤직 비디오","TV Shows":"TV 프로그램","Video Podcasts":"비디오 팟캐스트","Record Now":"지금 녹음",Quality:"품질",High:"높음",Low:"낮음",Mono:"모노",Stereo:"스테레오",Play:"재생","Local storage unavailable":"로컬 저장소를 사용할 수 없음","Could not delete. Retry?":"삭제할 수 없습니다. 다시 시도할까요?","Unable to play video":"비디오를 재생할 수 없음","Unable to load video":"비디오를 불러올 수 없음",Replay:"다시 재생",Paused:"일시 정지됨",English:"영어",简体中文:"중국어(간체)",Japanese:"일본어",French:"프랑스어",German:"독일어",Spanish:"스페인어","Traditional Chinese":"중국어(번체)",Korean:"한국어"},Ql={en:mi,"zh-CN":oh,ja:{...mi,...S3},fr:{...mi,...y3},de:{...mi,...M3},es:{...mi,...A3},"zh-TW":{...mi,...T3},ko:{...mi,...E3}};function C3(i,e){const t=e.match(/^New Playlist (\d+)$/);return t?`${Ql[i]["New Playlist"]} ${t[1]}`:Ql[i][e]??e}const Ho={English:"en",简体中文:"zh-CN",Japanese:"ja",French:"fr",German:"de",Spanish:"es","Traditional Chinese":"zh-TW",Korean:"ko"},Go={Off:[0,0,0],Acoustic:[3,1,2],"Bass Booster":[5,0,0],"Bass Reducer":[-5,0,0],Classical:[2,-1,2],Dance:[4,1,3],Deep:[4,-1,-2],Electronic:[3,-2,3],Flat:[0,0,0],"Hip Hop":[4,0,1],Jazz:[2,1,2],Latin:[2,0,3],Loudness:[4,0,4],Lounge:[1,2,0],Piano:[0,2,2],Pop:[-1,3,1],"R&B":[3,2,0],Rock:[3,-1,3],"Small Speakers":[2,2,-1],"Spoken Word":[-3,4,-2],"Treble Booster":[0,0,5],"Treble Reducer":[0,0,-5],"Vocal Booster":[-1,4,1]};function R3(i,e,t){const n="settings.v1";let s={};try{const C=JSON.parse(Kt(n)??"{}");C&&typeof C=="object"&&!Array.isArray(C)&&(s=C)}catch{}function r(){Vt(n,JSON.stringify(s))}function o(C,L,U=L[0]){const F=()=>L.includes(s[C])?s[C]:U,P=N=>{s[C]=N,r()};return{get:F,set:P,cycle:()=>P(L[(L.indexOf(F())+1)%L.length])}}function a(C,L=["Off","On"],U=L[0],F=C){const P=o(F,L,U);return{name:C,value:P.get,action(){return P.cycle(),"stay"}}}function c(C,L,U=L[0],F="back"){const P=o(C,L,U);return{name:C,initialIndex:()=>L.indexOf(P.get()),children:L.map(N=>({name:N,value:()=>P.get()===N?"✓":"",action(){return P.set(N),F}}))}}const l=i.children.slice(),u=[...l,...l.filter(C=>["Music","Extras"].includes(C.name)).flatMap(C=>C.children??[])],h=u.filter(C=>C!==e).map(C=>a(C.name,["Off","On"],l.includes(C)?"On":"Off","menu."+C.name));let f=new Map;function d(){i.children=u.filter(C=>C===e||(s["menu."+C.name]??(l.includes(C)?"On":"Off"))==="On").flatMap(C=>f.has(C)?f.get(C)??[]:C)}for(const C of h){const L=C.action;C.action=()=>(L(),d(),"stay")}const g={name:"Main Menu",children:[...h,{name:"Reset Main Menu",action(){for(const C of Object.keys(s))C.startsWith("menu.")&&delete s[C];return d(),r(),"back"}}]};function v(C,L){return{name:C,children:[],level:()=>Math.max(0,Math.min(100,Number(s[C]??L)||0)),adjust(U){s[C]=String(Math.max(0,Math.min(100,this.level()+U*5))),r()}}}const m=v("Brightness",75),p=v("Volume Limit",100),M={name:"Set Combination",children:[]},x={name:"Volume Limit",children:[M,{name:"Done",action:()=>"back"}],prepare(){const C=[M];s.volumeCode&&C.push({name:"Remove Combination",action(){return delete s.volumeCode,r(),"back"}}),this.children=[...C,{name:"Done",action:()=>"back"}]}},_=Intl.DateTimeFormat().resolvedOptions().timeZone,y=[...new Set([_,"UTC","America/Los_Angeles","America/Chicago","America/New_York","Europe/London","Europe/Paris","Asia/Shanghai","Asia/Tokyo","Australia/Sydney"])],A=()=>y.includes(s["Set Time Zone"])?s["Set Time Zone"]:_,T=()=>Number(s.clockOffset)||0,E=()=>new Date(Date.now()+T()),S=x3(E,A,C=>{s.clockOffset=String(T()+C),r()}),b={name:"Reset All Settings",initialIndex:()=>0,children:[{name:"Cancel",action:()=>"back"},{name:"Reset",action(){return s=s.volumeCode?{volumeCode:s.volumeCode,"Volume Limit":String(p.level())}:{},d(),r(),"back"}}]};return e.children=[t,g,a("Shuffle",["Off","Songs","Albums"]),a("Repeat",["Off","One","All"]),p,c("Backlight Timer",["Off","2 Seconds","5 Seconds","10 Seconds","15 Seconds","20 Seconds","Always On"],"Always On"),m,c("Audiobooks",["Slower","Normal","Faster"],"Normal"),c("EQ",Object.keys(Go),"Off","stay"),a("Compilations"),a("Sound Check"),a("Clicker",["Off","On"],"On"),{name:"Date & Time",children:[c("Set Time Zone",y,_),S,a("Time",["12-hour","24-hour"]),a("Time in Title")]},{name:"Contacts",children:[a("Sort",["First Last","Last, First"]),a("Display",["First Last","Last, First"])]},c("Language",Object.keys(Ho)),{name:"Legal",notice:"iPod is a trademark of Apple Inc. This independent recreation is built with Three.js, licensed under the MIT License."},b],d(),{replaceShortcuts(C){f=C,d()},volume:p,calendarAlarm:a("Alarms",["Beep","Silent","Off"],"Beep","calendarAlarm"),widescreen:a("Widescreen",["Off","On"],"On"),get playbackVolume(){const C=Number(s.playbackVolume??.5);return Math.min(p.level()/100,Math.max(0,Number.isFinite(C)?C:.5))},adjustPlaybackVolume(C){const L=Math.max(0,Math.min(p.level()/100,this.playbackVolume+C/20));return s.playbackVolume=String(L),r(),L},volumeOptions:x,setVolumeCode:M,get volumeCode(){return s.volumeCode??""},saveVolumeCode(C){s.volumeCode=C,r()},get contactsSortLastFirst(){return s.Sort==="Last, First"},get contactsDisplayLastFirst(){return s.Display==="Last, First"},get compilations(){return s.Compilations==="On"},get shuffle(){return s.Shuffle??"Off"},get repeat(){return s.Repeat??"Off"},get volumeLimit(){return p.level()/100},get brightness(){return m.level()/100},get light(){return s["Backlight Timer"]??"Always On"},get clicker(){return s.Clicker!=="Off"},get eq(){return Go[s.EQ]??Go.Off},get soundCheck(){return s["Sound Check"]==="On"},get audiobookRate(){return s.Audiobooks==="Faster"?1.25:s.Audiobooks==="Slower"?.75:1},get titleClock(){return s["Time in Title"]==="On"},get hour24(){return s.Time==="24-hour"},get zone(){return A()},now:E,get locale(){return Ho[s.Language]??"en"},label:C=>C3(Ho[s.Language]??"en",C)}}function P3(i,e){const t=new Set,n=e.startsWith("albums/")&&e.endsWith("/tracks"),s=r=>r.normalize("NFC").trim().replace(/\s+/g," ").toLowerCase();return i.filter(({id:r,type:o,attributes:a,relationships:c})=>{if(!a?.name)return!1;if(e.startsWith("playlists/"))return!0;const l=[o+":"+r];if(e==="music-videos"||n||e==="songs"){const{name:h,artistName:f,durationInMillis:d,playParams:g,trackNumber:v,discNumber:m,albumName:p}=a,M=o.includes("video")?"video":"song",x=g?.catalogId||c?.catalog?.data?.[0]?.id;if(x&&l.push(M+":catalog:"+x),f?.trim()&&(e!=="songs"||p)){const _=[M,s(h),s(f),e==="songs"?s(p):""];d?l.push(JSON.stringify([..._,d])):n&&v&&l.push(JSON.stringify([..._,m??1,v]))}}const u=l.some(h=>t.has(h));for(const h of l)t.add(h);return!u})}const ah=location.origin==="https://jeantimex.github.io"&&location.pathname.startsWith("/ipod/"),eu=ah&&"eyJhbGciOiJFUzI1NiIsImtpZCI6IkY5NkozMlBUNDYifQ.eyJpc3MiOiJESkVaM0hISDZQIiwiaWF0IjoxNzk3MTA2MzU4LCJleHAiOjE4MDQ4ODIzNTgsIm9yaWdpbiI6WyJodHRwczovL2plYW50aW1leC5naXRodWIuaW8iXX0.GWcenq8PTeDvrm9-MbitFCFYQdZh5-7IC7SQ_ZFFTLYTLfj0iPO7_TFJihNlZdKBw6pBhYTrOVaEm7HJxzBelQ";function L3(){const i=()=>window.MusicKit;return new Promise((e,t)=>{if(i())return e(i());const n=document.createElement("script");n.src="https://js-cdn.music.apple.com/musickit/v3/musickit.js",n.onload=()=>i()?e(i()):t(),n.onerror=t,document.head.append(n)})}async function D3(){const i=window,e=i.MusicKit?.getHlsJsCdnConfig?.().hls;if(!e||typeof i.Hls=="function"||!window.MediaSource)return;if(new URL(e).origin!=="https://js-cdn.music.apple.com")throw new Error("Unexpected HLS origin");const t=Array.from(document.scripts).find(s=>s.src===e),n=t??document.createElement("script");await new Promise((s,r)=>{const o=window.setTimeout(a,15e3);function a(){clearTimeout(o),n.removeEventListener("load",a),n.removeEventListener("error",a),typeof i.Hls=="function"?s():(t||n.remove(),r(new Error("Apple video player unavailable")))}n.addEventListener("load",a),n.addEventListener("error",a),t||(n.src=e,document.head.append(n))})}function I3(i,e,t,n,s){const r=(W,ee)=>i.locale.startsWith("zh")?ee:W,o={name:"Apple Music",children:[]},a=document.createElement("div");a.className="apple-video",a.setAttribute("aria-hidden","true");const c=document.createElement("div");c.id="apple-music-video-container";const l=document.createElement("canvas");l.width=640,l.height=480;const u=l.getContext("2d");u.scale(2,2),a.append(c,l);let h=!1;a.addEventListener("seeked",f,!0),a.addEventListener("loadedmetadata",f,!0),a.addEventListener("loadeddata",f,!0),a.addEventListener("playing",f,!0),a.addEventListener("pause",f,!0),a.addEventListener("emptied",f,!0);function f(W){W.target instanceof HTMLVideoElement&&(W.target.playsInline=!0,(W.type==="loadeddata"||W.type==="playing")&&(h=!1),e())}let d,g=!1,v="",m="",p=0,M=0,x,_,y=[],A=0,T="",E=!1,S,b=-1;const C=new WeakMap,L="/v1/me/library/",U={name:"Music",children:[]},F={name:"Videos",children:[]};let P={name:"Shuffle Songs"};function N(){o.children=[{name:v||(g?r("Sign Out","退出登录"):r("Sign In","登录")),action(){return v||Z(),"stay"}}],m&&o.children.push({name:m,notice:m}),g&&!v&&o.children.push({name:r("Refresh Library","刷新资料库"),action(){return p++,ce(),t(),"stay"}})}o.prepare=N;function V(){const W=!!d?.isAuthorized;W!==g&&(g=W,p++,M++,m="",y=[],_=void 0,x=void 0,E=!1,clearTimeout(S),S=void 0,g?ce():(U.children=F.children=[],P={name:"Shuffle Songs"},d?.stop().catch(()=>{})),N(),t())}async function Y(){v=r("Connecting…","正在连接…"),N();try{d=await(await L3()).configure({developerToken:eu,app:{name:"iPod Studio",build:"1.0"}}),d.videoContainerElement=c,d.addEventListener("authorizationStatusDidChange",V),d.addEventListener("playbackStateDidChange",O),d.addEventListener("nowPlayingItemDidChange",O),d.addEventListener("mediaPlaybackError",Q),d.addEventListener("playbackTimeDidChange",()=>{const ee=Math.floor(d.currentPlaybackTime);ee!==b&&y.length&&s().name==="Now Playing"&&(b=ee,e())}),V()}catch{m=r("Connection failed. Retry.","连接失败，请重试。")}finally{v="",N(),e()}}async function Z(){if(!d)return Y();v=r("Please wait…","请稍候…"),m="",N();try{g?await d.unauthorize():await d.authorize(),V()}catch{V(),m=r("Authorization failed. Retry.","授权未完成，请重试。")}finally{v="",N(),e()}}function H(){return y[A]?.type.includes("video")}function B(){const W=H()&&a.querySelector("video");return W&&W.readyState>=2?!W.paused:!!d?.isPlaying}function O(){if(!y.length||!d)return;const W=d.nowPlayingItemIndex;_===y&&y[W]&&(A=W),d.isPlaying&&(T=""),e()}function Q(){y.length&&(T=r("Unable to play","无法播放"),e())}function we(){const W=++M;d&&y.length&&(x=d.pause().catch(()=>{W===M&&Q()}))}async function ge(){if(!d||!y.length)return;if(B())return we();if(T||_!==y)return z(y,A);H()&&s().name!=="Now Playing"&&n();const W=++M;x&&await x,W===M&&await d.play().catch(()=>{W===M&&Q()})}async function z(W,ee){if(!g||!d||!W.length)return;const xe=++M;y=W,A=ee,h=!!H(),E=!1,clearTimeout(S),S=void 0,T&&(_=void 0),T="",n();try{if(W.some(ke=>ke.type.includes("video"))&&await D3(),x&&await x,xe!==M)return;if(d.volume=i.playbackVolume,_===W&&typeof d.changeToMediaAtIndex=="function"){await d.changeToMediaAtIndex(ee),xe===M&&O();return}if(_=void 0,await d.setQueue({items:W,startWith:ee}),xe!==M)return;_=W,await d.play(),xe===M&&O()}catch{xe===M&&Q()}}function J(W,ee,xe="tracks"){const ke={name:W,children:[]};let De=!1;const K=async()=>{if(De||!g)return;De=!0;const oe=p;ke.children=[{name:r("Loading…","正在载入…"),action:()=>"stay"}];const le=[];try{let Se=L+ee;const I=new Set;for(;Se;){if(!Se.startsWith(L)||I.has(Se))throw new Error("Unexpected library URL");I.add(Se);const be=await d.api.music(Se);if(oe!==p)return;if(xe==="shuffle"&&s()!==ke){De=!1;return}le.push(...be.data.data),Se=be.data.next}const Ee=P3(le,ee);if(xe==="shuffle"&&Ee.length){for(let be=Ee.length-1;be>0;be--){const ze=Math.floor(Math.random()*(be+1));[Ee[be],Ee[ze]]=[Ee[ze],Ee[be]]}ke.children=[],De=!1,z(Ee,0);return}ke.children=Ee.map((be,ze)=>{const Me=be.attributes.name;if(xe!=="tracks"){const w=xe==="artists"?"albums":"tracks";return J(Me,xe+"/"+encodeURIComponent(be.id)+"/"+w,xe==="artists"?"albums":"tracks")}const D={name:Me};return C.set(D,()=>{z(Ee,ze)}),D})}catch{if(oe!==p)return;ke.children=[{name:r("Library unavailable. Retry","资料库不可用，重试"),action(){return De=!1,K(),"stay"}}]}e()};return ke.prepare=()=>{K()},ke}function ce(){U.children=[J("Playlists","playlists","playlists"),J("Artists","artists","artists"),J("Albums","albums","albums"),J("Songs","songs")],F.children=[J("Music Videos","music-videos")],P=J("Shuffle Songs","songs","shuffle")}return eu?Y():(o.prepare=()=>{o.children=[{name:r("Sign In","登录"),notice:ah?r("Apple Music needs a developer token. Your local library is available.","请先配置 Apple Music 开发者令牌。当前可使用本地资料库。"):r("Apple Music is enabled only on jeantimex.github.io/ipod/.","Apple Music 仅在 jeantimex.github.io/ipod/ 启用。")}]},o.prepare()),{video:a,get playingVideo(){return!!H()},updateVideo(W){const ee=W&&!!H();if(a.classList.toggle("on-screen",ee),!ee)return;c.style.opacity=h||T?"0":"1",l.hidden=!T&&(h||!E&&!S);const xe=c.querySelector("video");if(T){u.clearRect(0,0,320,240),u.fillStyle="white",u.font="bold 14px sans-serif",u.textAlign="center",u.fillText(r("Unable to play video","无法播放视频"),160,116),u.font="13px sans-serif",u.fillText(r("Press Play to retry","按播放键重试"),160,138);return}l.hidden||!d||!xe||(u.clearRect(0,0,320,240),E?th(u,d.currentPlaybackTime??xe.currentTime,d.currentPlaybackDuration||xe.duration):(u.fillStyle="rgba(0,0,0,.65)",u.fillRect(0,210,320,30),u.fillStyle="white",u.font="bold 13px sans-serif",u.textAlign="center",u.fillText(r("Volume","音量")+" "+Math.round(d.volume*100)+"%",160,230)))},account:o,music:U,videos:F,get shuffle(){return P},get signedIn(){return g},get active(){return y.length>0},get paused(){return!B()},play(W){const ee=W&&C.get(W);return ee?.(),!!ee},pause:we,toggle:ge,skip(W){if(!d||!y.length||_!==y||W>0&&A>=y.length-1)return;const ee=!B(),xe=M;(W<0?d.currentPlaybackTime>3||A===0?d.seekToTime(0):d.skipToPreviousItem():d.skipToNextItem()).then(()=>{xe===M&&ee&&B()&&we()}).catch(()=>{xe===M&&Q()})},setVolume(){d&&(d.volume=i.playbackVolume)},nextDisplayMode(){clearTimeout(S),S=void 0,E=!E,e()},resetBar(){E=!1,clearTimeout(S),S=void 0},turn(W){d&&(E?d.seekToTime(Math.max(0,Math.min(d.currentPlaybackDuration,d.currentPlaybackTime+W*(H()?2:5)))).then(()=>e()).catch(Q):(d.volume=i.adjustPlaybackVolume(W),clearTimeout(S),S=window.setTimeout(()=>{S=void 0,e()},1800)),e())},get display(){const W=y[A]?.attributes;if(!(!W||!d))return{title:W.name,artist:W.artistName,album:W.albumName,cover:W.artwork?.url.replace("{w}","240").replace("{h}","240"),counter:T||A+1+" / "+y.length+"  Apple Music",time:d.currentPlaybackTime||0,duration:d.currentPlaybackDuration||(W.durationInMillis??0)/1e3,seeking:E,volume:S&&!E?d.volume:void 0}}}}const N3={title:"Alice's Adventures in Wonderland",artist:"Lewis Carroll",album:"Read by Kara Shallenberg",kind:"audiobook",track:1,file:"audiobooks/alice/alice.m4a",cover:"audiobooks/alice/cover.jpg",chapters:[{title:"Down the Rabbit-Hole",start:0},{title:"The Pool of Tears",start:796.009},{title:"A Caucus-Race and a Long Tale",start:1571.014},{title:"The Rabbit Sends in a Little Bill",start:2204.004},{title:"Advice from a Caterpillar",start:3140.01},{title:"Pig and Pepper",start:3971.018},{title:"A Mad Tea-Party",start:4958.021},{title:"The Queen's Croquet-Ground",start:5853.005},{title:"The Mock Turtle's Story",start:6770.009},{title:"The Lobster Quadrille",start:7681.005},{title:"Who Stole the Tarts?",start:8511.022},{title:"Alice's Evidence",start:9244.019}]};function U3(i){if(!i||typeof i!="object")return!1;const e=i;return["title","artist","album","file","cover"].every(t=>typeof e[t]=="string"&&e[t]!=="")&&typeof e.track=="number"&&Number.isInteger(e.track)&&e.track>0&&(e.chapters===void 0||Array.isArray(e.chapters)&&e.chapters.every((t,n,s)=>t&&typeof t.title=="string"&&Number.isFinite(t.start)&&(n===0?t.start===0:t.start>s[n-1].start)))}async function F3(){try{const i=await fetch("/ipod/music/library.json",{headers:{Accept:"application/json"}});if(i.status===404||i.headers.get("content-type")?.includes("text/html"))return[];if(!i.ok)throw new Error(`HTTP ${i.status}`);const e=await i.json();if(!Array.isArray(e)||!e.every(U3))throw new Error("Expected an array of song records");return Array.from(new Map(e.map(t=>[t.file,t])).values())}catch(i){return console.warn("Unable to load music/library.json",i),[]}}const O3="/ipod/assets/jeantimex-avatar-CbcZb2X2.png";function ws(i){return Array.from(new Set(i.map(e=>e.album)),e=>({name:e,songs:i.filter(t=>t.album===e).sort((t,n)=>t.track-n.track)}))}function Cr(i,e,t){const n=new Map;for(const s of i){const r=s[e],o=typeof r=="string"&&r.trim()||(e==="genre"?"Unknown Genre":e==="composer"?"Unknown Composer":"Unknown Artist");n.has(o)||n.set(o,[]),n.get(o).push(s)}return[...n].sort(([s],[r])=>s.localeCompare(r)).map(([s,r])=>({name:s,children:t(r)}))}function k3(i,e,t,n,s,r,o,a){let c=W=>W,l=()=>"en";const u=Sg(),h=d3(W=>c(W)),f={name:"Artists",children:[]},d={name:"Albums",children:[]},g={name:"Songs",songs:[]},v={name:"Genres",children:[]},m={name:"Composers",children:[]},p={name:"Top Rated",songs:[],prepare(){const W=g.songs.map(ee=>({song:ee,rating:eh(ee)}));this.songs=W.filter(({rating:ee})=>ee>=4).sort((ee,xe)=>xe.rating-ee.rating).map(({song:ee})=>ee)}},M=_g(W=>{C.push(W),Z.push(W.name),a(C.map(ee=>ee.name))}),x=M.menu,_={name:"English Songs",songs:[]},y={name:"Audiobooks",children:[]},A={name:"Compilations",children:[]},T={name:"Chinese Songs",songs:[]},E=vg(),S={name:"Recently Played",songs:[]},b={name:"Top 25 Most Played",songs:[]},C=[_,T,x,p,S,b,...M.savedMenus];function L(){const{recent:W,most:ee}=E.playlists(g.songs);S.songs=W,b.songs=ee}const U={name:"Music",children:[{name:"Playlists",children:C},f,d,g,v,m,y,h.menu]};function F(W,ee){Vt(W,JSON.stringify(ee.songs.map(xe=>xe.file)))}function P(){p.prepare(),F("playlist.topRated",p)}const N={name:"Shuffle Songs"},V={name:"Now Playing"},Y={name:"About"},Z=["Beep",...C.map(W=>W.name)],{clock:H,checkAlarms:B}=f3(Z,()=>z.hour24,o,r),O=m3(()=>l(),W=>c(W)),Q=v3(W=>c(W),()=>l()),we={name:"Settings"},ge={name:"iPod",children:[U,t,n,{name:"Extras",children:[H,{name:"Games",children:e},u.menu,O.menu,{name:"Notes",children:[{name:"A Letter to Steve",pages:ng}]},Q.menu,i,s]},we,N,V]},z=R3(ge,we,Y);c=z.label,l=()=>z.locale,n.children.push({name:"Video Settings",children:[z.widescreen]}),Object.assign(O.alarms,z.calendarAlarm);const J=U.children;function ce(){u.update(z.contactsSortLastFirst,z.contactsDisplayLastFirst),U.children=z.compilations?[...J,A]:J}return ce(),{search:h,settingsMenu:we,music:U,musicEntries:J,settings:z,contacts:u,applyMenuSettings:ce,rootMenu:ge,nowPlaying:V,about:Y,clock:H,checkAlarms:B,playlists:C,calendar:O,stopwatch:Q,shuffleSongs:N,songMenu:g,onTheGo:x,persistOnTheGo:M.persist,topRated:p,updateTopRated:P,onSongFinished(W){E.finish(W),L()},setLibrary(W){y.children=W.filter(xe=>xe.kind==="audiobook").map(xe=>({name:xe.title,book:xe,children:xe.chapters?.length?[{name:"Resume",book:xe},...xe.chapters.map((ke,De)=>({name:`${De+1}. ${ke.title}`,book:xe,chapterStart:ke.start}))]:void 0}));const ee=W.filter(xe=>xe.kind!=="audiobook");M.restore(W),A.children=ws(ee.filter(xe=>xe.compilation)),g.songs=ee,L(),P(),_.songs=ee.filter(xe=>xe.language==="en"),T.songs=ee.filter(xe=>xe.language==="zh"),F("playlist.english",_),F("playlist.chinese",T),d.children=ws(ee),f.children=Cr(ee,"artist",ws),v.children=Cr(ee,"genre",xe=>Cr(xe,"artist",ws)),m.children=Cr(ee,"composer",ws),h.setLibrary(ee,f.children,d.children)}}}function B3(i,e,t,n,s,r){const o=document.createElement("div");o.className="ipod-lcd";const a=document.createElement("header"),c=document.createElement("span"),l=document.createElement("i"),u=document.createElement("span");u.className="lcd-play-state",u.setAttribute("aria-hidden","true");const h=document.createElement("span");h.className="lcd-sleep-indicator",a.append(u,h,c,l);const f=document.createElement("ul");f.className="lcd-menu-list";const d=document.createElement("div");d.className="lcd-menu-body";const g=document.createElement("div");g.className="lcd-scroll-track",g.setAttribute("aria-hidden","true");const v=document.createElement("div");g.append(v),d.append(f,g),o.append(a,d);const m=ag(o,s),p=new Si({color:329224,emissive:16777215,emissiveMap:m.texture,toneMapped:!1,ior:n.ior,roughness:.12,clearcoat:n.clearcoat,clearcoatRoughness:n.clearcoatRoughness}),M=new rt(new on(5.04,3.78),p);i(M,0,e,t);let x,_;function y(){x&&(clearTimeout(_),p.emissiveMap=m.texture,x.dispose(),x=void 0,We(),s())}function A(){C||(x=Kr(320,240,te=>{te.fillStyle="#050505",te.fillRect(0,0,320,240),te.translate(160-12*2.8,120-11.4*2.8),te.scale(2.8,2.8);const Re=te.createLinearGradient(0,0,0,23);Re.addColorStop(0,"#eee"),Re.addColorStop(1,"#aaa"),te.fillStyle=Re,te.fill(mc)}),p.emissiveMap=x,ve.textContent="Starting iPod",s(),_=window.setTimeout(y,1200))}let T=te=>te;const E=Mg(s,te=>T(te)),S=s3(()=>m.requestPaint(),()=>We(),te=>{p.emissiveMap=te??m.texture,s()},()=>{re().menu===S.slideshow&&(k.pop(),We("back"))},te=>{if(ye.signedIn)return;const Re=Se.find(Ve=>Ve.name===te);if(Re?.prepare?.(),Re?.songs?.length)return me.start(Re.songs,0,!1);me.active&&!me.paused&&me.toggle()});function b(te){S.start(te),k.push({menu:S.slideshow,index:0,first:0}),ae(),We("forward")}let C=!1,L=te=>te;const U=Q2(je,()=>We(),te=>L(te));let F=te=>te;const P=_3(()=>We(),te=>F(te)),N={name:"Music Quiz",children:[]},V={name:"Solitaire",children:[]},Y={name:"Parachute",children:[]},Z={name:"1A2B",children:[]},H={name:"Brick",children:[]},B=ig(document.querySelector("#music-spectrum"),r),O=r3(()=>We(),B),Q=tg(()=>We(),()=>{if(ye.signedIn)return ye.pause();me.active&&!me.paused&&me.toggle()},(te,Re)=>{if(re().menu!==te&&re().menu!==Re)return;const Ve=k.findIndex(at=>at.menu===Q.menu);Ve>=0&&k.splice(Ve+1),We("back")});let we=!1;const{search:ge,settingsMenu:z,music:J,musicEntries:ce,settings:W,contacts:ee,applyMenuSettings:xe,rootMenu:ke,nowPlaying:De,about:K,clock:oe,checkAlarms:le,playlists:Se,calendar:I,stopwatch:Ee,shuffleSongs:be,songMenu:ze,setLibrary:Me,onSongFinished:D,updateTopRated:w,onTheGo:X,persistOnTheGo:se,topRated:ue}=k3(P.menu,[H,N,Y,V,Z],S.menu,E.menu,Q.menu,U.menu,()=>oi(!0),S.setMusicChoices);F=W.label,T=W.label,L=W.label,S.setMusicChoices(Se.map(te=>te.name));const k=[{menu:ke,index:0,first:0}],re=()=>k[k.length-1];function _e(te){ae(),me.start([te.book],0,!1,te.chapterStart),Be(De),We("forward")}const Te=new WeakMap;function Be(te){if(!te.initialIndex&&(te.children||te.songs)){const Ve=Te.get(te);if(Ve){k.push(Ve);return}}const Re={menu:te,index:te.initialIndex?.()??0,first:0};!te.initialIndex&&(te.children||te.songs)&&Te.set(te,Re),k.push(Re)}let pe;const ve=document.createElement("span");ve.className="lcd-announcement",ve.setAttribute("role","status"),document.body.append(ve);const me=gg(()=>We(),B,W,w,D),ye=I3(W,We,Je,()=>{re().menu===ye.shuffle&&k.pop(),re().menu!==De&&Be(De),We("forward")},()=>re().menu);z.children.splice(1,0,ye.account);function Ae(){return ye.signedIn?ye:me}function Je(){me.active&&!me.paused&&me.toggle(),me.resetBar(),me.applySettings(),ye.signedIn||me.clearRemote();const te=new Map;if(ye.signedIn){te.set(J,ye.music),te.set(E.menu,ye.videos),te.set(be,ye.shuffle);for(const Re of ce)te.set(Re,ye.music.children.find(Ve=>Ve.name===Re.name))}W.replaceShortcuts(te),re().menu!==ye.account&&(re().menu.video&&(E.close(),p.emissiveMap=m.texture),k.splice(1),re().index=re().first=0),We()}const q=new Map,Ne=()=>Ae().active&&!Ae().paused,Ce=new Map([[Z,()=>J2(s)],[V,()=>l3(s)],[H,()=>{const te=h3(s,Ne);return{...te,move:Re=>te.move(Re*74),pause:te.press,hint:"Turn the wheel to move the paddle."}}],[Y,()=>({...u3(s,Ne),hint:"Turn the wheel to aim. Press Center to start or fire."})]]),Ie=()=>P.active?void 0:q.get(re().menu),ae=()=>{W.clicker&&ug()};let de;const Pe=eg(i,e,t,s);function je(){C||(y(),C=!0,U.cancel(),clearTimeout(de),clearTimeout(ri),clearTimeout(Ci),clearInterval(Mn),Mn=void 0,me.active&&!me.paused&&me.toggle(),ye.pause(),ye.video.classList.remove("on-screen"),re().menu.video&&E.close(),Ie()?.close(),re().menu===N&&O.close(),we=!1,k.some(te=>te.menu===Q.menu)&&Q.close(),S.stop(),Pe.hide(),P.back(),k.splice(1),re().index=re().first=0,p.emissiveMap=m.texture,p.emissiveIntensity=0,ve.textContent="iPod asleep",s())}function dt(){return C?(C=!1,xt(),We(),!0):!1}function ut(te){p.emissiveIntensity=(.25+W.brightness)*(te?1:.35),Ri&&s()}function xt(){y(),clearTimeout(de),ut(W.light!=="Off");const te=parseInt(W.light);Number.isFinite(te)&&(de=window.setTimeout(()=>ut(!1),te*1e3))}const Tt=document.createElement("section");Tt.className="lcd-about",Tt.innerHTML=`
    <div class="lcd-about-author">
      <img alt="jeantimex’s GitHub avatar" width="104" height="104">
      <div><h2>iPod 3D</h2><p>By jeantimex</p></div>
    </div>
    <p>A tribute to the 2005 iPod, modeled in code with Three.js. Spin the click wheel to browse your music and play a song.</p>
    <p class="lcd-about-release">Released <time datetime="2026-12-06">December 6, 2026</time><br>
      Built <time datetime="2026-12-12T21:51:25.930Z"></time></p>
  `;const $s=Tt.querySelector(".lcd-about-release time:last-child");$s.textContent=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit",timeZoneName:"short"}).format(new Date($s.dateTime));const cs=Tt.querySelector("img");cs.onload=()=>{re().menu===K&&m.requestPaint()},cs.src=O3,o.append(me.panel,S.panel,Tt,I.panel,Ee.panel,P.panel,ge.panel,O.panel);let Mn;function Jr(){document.hidden||m.paintingSnapshot||(Ee.render(),m.requestPaint())}let Ci,ri;function We(te,Re=!1){if(C||x)return;const Ve=re(),at=Ve.menu===De&&ye.playingVideo&&!P.active;ye.updateVideo(at),Ve.menu===ue&&(te==="back"&&ue.prepare(),Ve.index=Math.min(Ve.index,Math.max(0,ue.songs.length-1))),Ve.menu.children&&(Ve.index=Math.min(Ve.index,Math.max(0,Ve.menu.children.length-1)));const{menu:Ge,index:st}=Ve,{name:qt}=Ge,Jt=U.remaining();if(h.hidden=P.active||!Jt||Ge!==oe&&Ge!==De,h.hidden||(h.textContent=String(Jt),h.setAttribute("aria-label","Sleep timer: "+Jt+" minutes remaining")),clearTimeout(ri),at){me.panel.hidden=!0,ve.textContent=ye.display?.title??"Music Videos",s();return}if(Ge.video&&!P.active){ve.textContent=Ge.name;return}const R=Ie();if(R){ve.textContent=Ge.name+". "+R.hint;return}const j=P.active?"":S.render(Ge,st);if(P.active&&(S.panel.hidden=!0),P.panel.hidden=!P.active,O.panel.hidden=P.active||Ge!==N,ge.panel.hidden=P.active||Ge!==ge.menu,o.classList.toggle("lock-open",P.active),P.active){d.hidden=me.panel.hidden=Tt.hidden=I.panel.hidden=Ee.panel.hidden=!0,c.textContent=P.render(),ve.textContent=P.announcement,m.requestPaint(te);return}if(c.textContent=W.label(Ge.heading??qt),W.titleClock&&Ge.children?.length){let he=function(){c.textContent=W.now().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!W.hour24,timeZone:W.zone}),m.requestPaint(),ri=window.setTimeout(he,6e4-W.now().getTime()%6e4)};ri=window.setTimeout(he,1800)}const ie=Ge===oe;f.classList.toggle("lcd-clocks",ie);const ne=ie?4:9;window.clearTimeout(Ci);const $=W.now();ie&&(Ci=window.setTimeout(We,6e4-$.getTime()%6e4));const Le=Ae();if(u.dataset.state=Le.active?Le.paused?"paused":"playing":"idle",me.panel.hidden=!(Ge===De&&Le.active),Tt.hidden=Ge!==K,I.panel.hidden=Ge!==I.month,Ee.panel.hidden=Ge!==Ee.timer,d.hidden=!S.panel.hidden||!Tt.hidden||!me.panel.hidden||!I.panel.hidden||!Ee.panel.hidden||!ge.panel.hidden||!O.panel.hidden,(Ee.panel.hidden||!Ee.running)&&(window.clearInterval(Mn),Mn=void 0),!Ee.panel.hidden){ve.textContent=Ee.render(),Ee.running&&Mn===void 0&&(Mn=window.setInterval(Jr,66)),m.requestPaint(te);return}if(j){ve.textContent=j,m.requestPaint(te);return}if(!O.panel.hidden){ve.textContent=O.render(),m.requestPaint(te);return}if(!ge.panel.hidden){ve.textContent=ge.render(),m.requestPaint(te);return}if(!I.panel.hidden){c.textContent=I.render(),ve.textContent=I.dateLabel,m.requestPaint(te);return}if(d.hidden){me.panel.hidden||me.render(ye.display),ve.textContent=(Tt.hidden?me.panel:Tt).textContent,m.requestPaint(te);return}if(f.replaceChildren(),Ge.contact){const he=Ge.contact.fields;g.hidden=he.length<=Ls,g.hidden||(v.style.height=100*Ls/he.length+"%",v.style.top=100*st/he.length+"%"),yg(f,Ge.contact,st),ve.textContent=[Ge.name,...he.slice(st,st+Ls).map(Oe=>Oe.label+" "+Oe.value)].join(", "),m.requestPaint(te);return}if(Ge.pages){g.hidden=!0;const he=document.createElement("li");he.className="lcd-letter",he.textContent=Ge.pages[st];const Oe=document.createElement("li");Oe.className="lcd-letter-page",Oe.textContent=st+1+" / "+Ge.pages.length,f.append(he,Oe),ve.textContent=he.textContent+" "+Oe.textContent,m.requestPaint(te);return}if(Ge.notice){g.hidden=!0;const he=document.createElement("li");he.className="lcd-legal",he.textContent=W.label(Ge.notice),f.append(he),ve.textContent=W.label(Ge.notice),m.requestPaint(te);return}if(Ge.level){g.hidden=!0;const he=document.createElement("li");he.className="lcd-setting-meter",he.innerHTML='<div class="lcd-level"><div></div></div>',he.querySelector(".lcd-level > div").style.width=Ge.level()+"%",f.append(he),ve.textContent=Ge.name+" "+Ge.level()+"%",m.requestPaint(te);return}const Ue=Ge.children?.map(he=>he.name)??Ge.songs?.map(he=>he.title)??[];Ve.first=lt.clamp(Ve.first,Math.max(0,st-ne+1),st),g.hidden=Ue.length<=ne,g.hidden||(v.style.height=`${ne/Ue.length*100}%`,v.style.top=`${Ve.first/Ue.length*100}%`);for(let he=Ve.first;he<Math.min(Ue.length,Ve.first+ne);he++){const Oe=Ge.songs?Ue[he]:W.label(Ue[he]),He=document.createElement("li");He.textContent=Oe;const Ye=Ge.children?.[he]?.value?.();if(Ye){const Xe=document.createElement("span");Xe.className="lcd-setting-value",Xe.textContent=W.label(Ye),He.append(Xe)}if(ie&&p3(He,Ge.children[he],$,W.hour24,W.label,W.locale),He.classList.toggle("selected",he===st&&!(pe?.menu===Ge&&pe.index===he)),Ge.children?.[he]===K||Ge.children?.[he].notice||Ge.children?.[he].pages||Ge.children?.[he].contact||Ge.children?.[he].children||Ge.children?.[he].songs){const Xe=document.createElement("span");Xe.className="lcd-menu-arrow",Xe.setAttribute("aria-hidden","true"),He.append(Xe),Ye&&He.classList.add("lcd-value-with-arrow")}f.append(He)}if(!Ue.length){const he=document.createElement("li");he.textContent=Ge===ue?"Rate songs 4 or 5 stars to add them.":qt==="Now Playing"||qt==="Shuffle Songs"?"No song selected":"No items",f.append(he)}ve.textContent=[qt,Ue[st]].filter(Boolean).join(", "),Re&&!ie&&Ue.length?m.paintSelection(f,g):m.requestPaint(te)}let Ri=!1;xt(),Ri=!0,U.update(),We(),ee.load().then(()=>{ee.update(W.contactsSortLastFirst,W.contactsDisplayLastFirst),We()}).catch(te=>console.warn("Unable to load contacts",te)),E.loadLibrary().then(()=>We()).catch(te=>console.warn("Unable to load video library",te)),F3().then(te=>{const Re=[...te,N3];Me(Re),me.restore(Re),O.updateLibrary(ze.songs,me.volume),We()}),window.addEventListener("pointerup",Nl,{once:!0}),window.addEventListener("keydown",Nl,{once:!0});let ls,us=W.now().getTime();function Pi(te,Re){dt()||xt();const Ve=te+" · "+W.label("Alarm");Pe.show(Ve),ve.textContent=Ve;const at=Se.find(Ge=>Ge.name===Re);at?.prepare?.(),!ye.signedIn&&at?.songs?.length?me.start(at.songs,0,!1):hg()}function oi(te=!1){clearTimeout(ls);const Re=W.now(),Ve=Math.floor(Re.getTime()/6e4),at=Math.floor(us/6e4),Ge=!te&&Ve>=at&&Ve-at<=5?Math.min(at+1,Ve):Ve;us=Re.getTime();for(let st=Ge;st<=Ve;st++)le(new Date(st*6e4),Pi);ls=window.setTimeout(oi,6e4-Re.getTime()%6e4)}oi(),document.addEventListener("visibilitychange",()=>oi()),document.fonts.load('600 34px "Source Sans 3"').then(()=>m.requestPaint(),()=>{});function Nn(te,Re=1){xt();const Ve=re().menu;if(Ve.contact&&!P.active){const R=re(),j=lt.clamp(R.index+te,0,Math.max(0,Ve.contact.fields.length-Ls));j!==R.index&&(R.index=j,ae(),We());return}if(Ve.video&&!P.active){if(ae(),E.scrubbing)return E.seek(te*2);E.setVolume(W.adjustPlaybackVolume(te)),me.applySettings();return}const at=Ie();if(at){at.move(te*16/74),ae();return}if(Ve===S.slideshow&&!P.active)return ae(),S.move(te);const Ge=S.entries.indexOf(Ve);if(Ge>=0&&!P.active){const R=lt.clamp(Ge+te,0,S.entries.length-1);R!==Ge&&(re().menu=S.entries[R],k[k.length-2].index=R,ae(),We(),S.transition(Ge,R,te<0));return}if(Ve===N&&!P.active){O.turn(te),ae();return}if(Ve===ge.menu&&!P.active){ge.turn(te),ae(),We();return}if(Ve.adjust){Ve.adjust(te),me.applySettings(),ye.setVolume(),xt(),ae(),We();return}if(P.active){P.turn(te),ae(),We();return}if(re().menu===Ee.timer){Ee.step(te)&&(ae(),We());return}if(re().menu===I.month){I.step(te),ae(),We();return}if(re().menu===De&&Ae().active){Ae().turn(te),ae();return}const st=re(),qt=st.menu.pages?.length??st.menu.children?.length??st.menu.songs?.length;if(!qt)return;const Jt=lt.clamp(st.index+te*Re,0,qt-1);Jt!==st.index&&(st.index=Jt,ae(),We(void 0,!0))}return{screen:M,videoLayer:ye.video,sleep:je,wakeFromSleep:dt,showBootScreen:A,get asleep(){return C},step:Nn,centerHoldAction(){const te=re(),{menu:Re,index:Ve}=te,at=Re.songs?.[Ve]??ge.song(Re.children?.[Ve]);if(!(P.active||!at))return()=>{if(P.active||re()!==te||te.index!==Ve)return;const Ge=X.songs;if(Re===X)Ge.splice(Ve,1),te.index=Math.max(0,Math.min(Ve,Ge.length-1));else{Ge.push(at);const st=pe={menu:Re,index:Ve};window.setTimeout(()=>{pe===st&&(pe=void 0,We())},240)}se(),xt(),ae(),We(),ve.textContent=at.title+(Re===X?" removed from":" added to")+" On-The-Go"}},turnGameWheel(te,Re){const Ve=Ie();return Ve?(xt(),Ve.move(te),Re&&ae(),!0):!1},get canScan(){return!ye.signedIn&&!P.active&&re().menu===De&&me.active},startScan(te){if(this.canScan)return xt(),me.startScan(te)},togglePlayback(){if(xt(),k.some(qt=>qt.menu===Q.menu)&&!P.active)return Q.toggle(re().menu);if(re().menu.video&&!P.active)return E.toggle();const te=Ie();if(te){te.pause();return}if(re().menu===N&&!P.active){O.toggle();return}if(P.active)return;const{menu:Re,index:Ve}=re(),at=Re.children?.[Ve];if(Re===S.slideshow)return S.toggle();if(at===S.library)return b(0);if(Re===S.library)return b(Ve);const Ge=S.entries.indexOf(Re);if(Ge>=0)return b(Ge);if(Ae().active)return Ae().toggle();if(at?.book)return _e(at);if(ye.signedIn){ye.play(at);return}if(at?.songs&&at.prepare?.(),Re===X&&!Re.songs?.[Ve])return;const st=at?.songs??Re.songs;if(st){st.length&&(ae(),me.start(st,at?.songs?0:Ve,!1),k.push({menu:De,index:0,first:0}),We("forward"));return}},skip(te){if(!P.active&&re().menu===S.slideshow)return S.move(te);if(re().menu.video&&!P.active)return xt(),E.seek(te*10);if(!P.active&&(re().menu===S.library||S.entries.includes(re().menu))){Nn(te);return}xt();const Re=Ie();if(Re){Re.move(te*16/74);return}if(re().menu===N&&!P.active){O.turn(te);return}if(re().menu===ge.menu&&!P.active){ge.edit(te>0),ae(),We();return}if(P.active){P.move(te),We();return}if(k.some(Ve=>Ve.menu===Q.menu))return Nn(te);Ae().active?Ae().skip(te):Nn(te)},select(){if(xt(),P.active){ae(),P.select(),We(P.active?void 0:"back");return}if(re().menu===Ee.timer){ae(),Ee.press()?(k.pop(),We("back")):We();return}if(re().menu===De&&Ae().active){Ae().nextDisplayMode();return}const te=re(),Re=te.menu.children?.[te.index];if(ye.signedIn&&ye.play(Re))return;if(Re?.book&&!Re.children)return _e(Re);if(te.menu===I.month){k.push({menu:I.prepareAgenda(),index:0,first:0}),ae(),We("forward");return}if(te.menu===S.slideshow)return S.toggle();const Ve=S.entries.indexOf(te.menu);if(Ve>=0)return b(Ve);if(te.menu.video)return E.toggleScrubber();if(Re?.video){ae(),me.active&&!me.paused&&me.toggle(),k.push({menu:Re,index:0,first:0}),p.emissiveMap=E.texture,E.open(Re.video,me.volume,W.widescreen.value()==="On"),We();return}const at=Ie();if(at){at.press();return}const Ge=Re&&Ce.get(Re),st=Re&&(q.get(Re)??Ge?.());if(Re&&st){q.set(Re,st),ae(),k.push({menu:Re,index:0,first:0}),p.emissiveMap=st.texture,st.open(),We();return}if(te.menu===N){O.select();return}if(Re===N){we=Ne(),we&&Ae().toggle(),k.push({menu:N,index:0,first:0}),O.open(ze.songs??[],me.volume),ae(),We("forward");return}if(te.menu===ge.menu){ae();const R=ge.press();R&&k.push({menu:ge.results,index:0,first:0}),We(R?"forward":void 0);return}const qt=ge.song(Re);if(qt){const R=ge.matchedSongs();ae(),me.start(R,R.indexOf(qt),!1),k.push({menu:De,index:0,first:0}),We("forward");return}if(Re?.prepare?.(),Re===W.volume&&W.volumeCode){P.requestCode(W.volumeCode,()=>{k.push({menu:W.volume,index:0,first:0})}),We("forward");return}if(te.menu===W.volume){W.volumeOptions.prepare?.(),te.menu=W.volumeOptions,te.index=te.first=0,ae(),We("forward");return}if(Re===W.setVolumeCode){P.requestCode("",R=>{W.saveVolumeCode(R),k.pop()}),We("forward");return}if(te.menu.level||Re?.action){const R=te.menu.level||Re?.action?.()==="back";R&&k.pop(),me.applySettings(),ye.setVolume(),xe(),xt(),ae(),We(R?"back":void 0);return}if(P.open(Re)){ae(),We("forward");return}if(Re&&Ee.remove(Re)){k.pop(),re().index=re().first=0,ae(),We("back");return}if(k.at(-2)?.menu===Ee.menu&&te.menu!==Ee.timer)return;const Jt=Re===be?ze.songs:te.menu.songs?.[te.index]?te.menu.songs:void 0;if(!(!Jt?.length&&!Re)){if(ae(),Re===I.month&&I.open(W.now(),W.zone),(Re===I.month||Re===I.todo)&&I.load(W.zone,W.hour24,We),Re?.clockAction){const R=Re.clockAction(),j=k.findIndex(ie=>ie.menu===oe);k.splice(j+1),re().index=R,We("back");return}Jt?.length&&me.start(Jt,Re===be?0:te.index,Re===be),Be(Jt?.length?De:Re),We("forward")}},back(){if(xt(),P.active){P.back(),We(P.active?void 0:"back");return}if(Ie()?.back?.()){ae();return}if(k.length>1){re().menu===S.slideshow&&S.stop(),re().menu===Q.menu&&Q.close(),re().menu.video&&(E.close(),p.emissiveMap=m.texture);const te=Ie();te&&(te.close(),p.emissiveMap=m.texture),re().menu===N&&(O.close(),we&&Ae().toggle(),we=!1),re().menu===De&&(ye.playingVideo&&ye.pause(),Ae().resetBar()),ae(),k.pop(),We("back")}}}}function z3(i){const e=[[Xr,-.012],[Xr,-.003],[.235,.001],[.227,.003],[.195,.003],[.185,.001],[.178,-.007],[.175,-.019],[.175,-.061]],t=new Hr(e.map(([L,U])=>new fe(L,U)),128);i(new rt(t,ni(14211806,1,.13)),Ur,5.2,_i);const n=[[.175,-.061,9669502],[.175,-.115,6445906],[.176,-.24,3814704],[.176,-.48,2104860],[.176,-1.16,1184273],[.001,-1.17,789515]],s=new Hr(n.map(([L,U])=>new fe(L,U)),128),r=[];for(let L=0;L<s.getAttribute("position").count;L++){const U=new qe(n[L%n.length][2]);r.push(U.r,U.g,U.b)}s.setAttribute("color",new nt(r,3)),i(new rt(s,new Cn({vertexColors:!0,metalness:.12,roughness:.64})),Ur,5.2,_i);const o=new Lu([new G(.181,-.57,0),new G(.174,-.49,0),new G(.154,-.4,0),new G(.161,-.36,0),new G(.178,-.34,0)]),a=[],c=[];o.getPoints(20).forEach((L,U)=>{if(a.push(L.x,L.y,-.017,L.x,L.y,.017),U>0){const F=2*U;c.push(F-2,F-1,F,F,F-1,F+1)}});const l=new wt;l.setAttribute("position",new nt(a,3)),l.setIndex(c),l.computeVertexNormals();const u=ni(12755042,.94,.28);u.side=un,i(new rt(l,u),Ur,5.2,_i);function h(L,U,F,P){const N=Kr(512,256,P),V=new Cn({map:N,transparent:!0,depthWrite:!1,roughness:.58,metalness:.38}),Y=new rt(new on(U,F),V);Y.rotation.x=-Math.PI/2,i(Y,L,5.201,_i)}h(-.75,.49,.245,L=>{L.fillStyle="#8a8984",L.textAlign="center",L.font="500 163px Arial";const U=L.measureText("HOLD");L.fillText("HOLD",256,128+(U.actualBoundingBoxAscent-U.actualBoundingBoxDescent)/2)}),h(1.81,.25,.25,L=>{L.scale(2,1),L.strokeStyle=L.fillStyle="#81817c",L.lineWidth=13,L.lineCap="round",L.beginPath(),L.moveTo(37,154),L.lineTo(37,140),L.bezierCurveTo(37,86,77,47,128,47),L.bezierCurveTo(179,47,219,86,219,140),L.lineTo(219,154),L.stroke();for(const U of[56,176])L.beginPath(),L.roundRect(U,132,24,83,6),L.fill()});function f(L,U,F,P,N,V,Y){const Z=Fr(L/10,U/10,U/20-P-1e-4,F/10,P,N);return Z.rotation.x=-Math.PI/2,i(Z,V,Y-F/10-P,_i)}const d=f(12.75,3.25,.2,.004,ni(4604992,0,.54),Ps,5.149),g=new qe(13159117),v=new qe(3553599),m=ni(g,.96,.34),p=yi.travel/10,M=f(yi.capLength,yi.capWidth,.33,.022,m,Ps-p/2,5.225),x=new qe(13582616),_=new qe(13111342),y=new Si({color:x,metalness:0,ior:1.52,roughness:.34}),A=f(4.4,3.15,.15,.006,y,Ps-.417,5.164);A.visible=!1;let T=!1,E=0;function S(){T=!T}function b(L,U){const F=T?1:0;if(E===F)return!1;const P=U?1:L/.16;return E+=lt.clamp(F-E,-P,P),M.position.x=Ps+(lt.smoothstep(E,0,1)-.5)*p,A.visible=E>0,!0}function C(L){const U=lt.smootherstep(lt.clamp(L-1,0,1),0,1);y.color.lerpColors(x,_,U),m.color.lerpColors(g,v,U)}return{holdParts:[M,d,A],toggleHold:S,updateHold:b,isLocked:()=>T,setU2Blend:C}}const Rr={white:{face:15856628,wheel:12764097,center:16185076,wheelEdge:11054251,centerEdge:12172215},black:{face:592137,wheel:3092270,center:723723,wheelEdge:1842204,centerEdge:2236961},u2:{face:592138,wheel:13111342,center:723724,wheelEdge:7670043,centerEdge:2697514}},tu=14738406;function V3(){const e=new Uint8Array(262144);let t=5351363;for(let s=0;s<256*256;s++){t=Math.imul(t,1664525)+1013904223>>>0;const r=(t>>>24)/255,o=Math.round(118+r*20),a=Math.round(115+r*15),c=s*4;e[c]=o,e[c+1]=a,e[c+2]=0,e[c+3]=255}const n=new js(e,256,256);return n.wrapS=n.wrapT=kr,n.repeat.set(3,3),n.colorSpace=hn,n.generateMipmaps=!0,n.minFilter=Vn,n.magFilter=Rt,n.needsUpdate=!0,n}function H3(i,e,t){const n=Rr.white,s=new ei;function r(k,re,_e,Te){return k.position.set(re,_e,Te),s.add(k),k}const o=ni(tu,1,1);o.envMap=t,o.envMapRotation.set(.12,.035,-.32),o.envMapIntensity=1.22;const a=Fr(6.1,10.4,.32,.695,.225,o,!0,.275,.009),c=K2(a,o);r(a,0,0,-.32),r(Fr(6.09,10.39,.531,.008,.009,ni(5593178,.7,.28)),0,0,.39);const l=new Si({color:n.center,metalness:0,ior:1.585,roughness:.28,clearcoat:.35,clearcoatRoughness:.22}),u=new Si({color:n.face,metalness:0,ior:1.585,roughness:.14,vertexColors:!0,clearcoat:1,clearcoatRoughness:.03}),h=2.56,f=.404+.12+.074,d=new Gs,g=2.62,v=2.01,m=.09;d.moveTo(-g+m,-v),d.lineTo(g-m,-v),d.quadraticCurveTo(g,-v,g,-v+m),d.lineTo(g,v-m),d.quadraticCurveTo(g,v,g-m,v),d.lineTo(-g+m,v),d.quadraticCurveTo(-g,v,-g,v-m),d.lineTo(-g,-v+m),d.quadraticCurveTo(-g,-v,-g+m,-v);const p=d.getPoints(16).slice(0,-1).map(k=>new fe(k.x,k.y+h)),M=Fr(6.09,10.39,.466,.12,.074,u,!1,.009,.074,p),x=M.geometry.getAttribute("normal"),_=new Float32Array(x.count*3);for(let k=0;k<x.count;k++){const re=1-Math.max(0,x.getZ(k));_.set([1-.39*re,1-.35*re,1-.32*re],k*3)}M.geometry.setAttribute("color",new rn(_,3)),r(M,0,0,.404);const y=new Fa;y.moveTo(-2.52,-1.89),y.lineTo(-2.52,1.89),y.lineTo(2.52,1.89),y.lineTo(2.52,-1.89),y.closePath(),d.holes.push(y);const A=new Si({color:592396,metalness:0,ior:u.ior,roughness:.14,clearcoat:u.clearcoat,clearcoatRoughness:u.clearcoatRoughness});r(new rt(new lc(d,16),A),0,h,f);const T=B3(r,h,f,u,i,e);function E(k,re,_e,Te){const Be=new rt(new rc(k,k,.014,128),Te);return Be.rotation.x=Math.PI/2,r(Be,0,re,_e)}function S(k,re,_e,Te){const Be=new cc(k,k+re,192,4),pe=Be.getAttribute("position"),ve=[];for(let ye=0;ye<pe.count;ye++){const Ae=Math.hypot(pe.getX(ye),pe.getY(ye))-k,Je=1-lt.clamp(Ae/re,0,1);ve.push(.028,.032,.036,.12*Je*Je)}Be.setAttribute("color",new nt(ve,4));const me=new Zs({vertexColors:!0,transparent:!0,depthWrite:!1});return r(new rt(Be,me),0,_e,Te)}const b=-2.12,C=S(2.09,.045,b,.599),L=V3(),U=ni(n.wheelEdge,0,.34),F=new Si({color:n.wheel,metalness:0,ior:1.54,roughness:1,roughnessMap:L,bumpMap:L,bumpScale:.0012});E(2.1,b,.596,U);const P=E(2.074,b,.607,F),N=Kr(768,768,k=>{k.fillStyle="#000",k.fillRect(0,0,768,768),k.fillStyle="#fff",k.textAlign="center",k.font="bold 46px Arial",k.fillText("MENU",384,97);function re(Te,Be,pe){k.beginPath(),k.moveTo(Te,Be-14),k.lineTo(Te+pe*20,Be),k.lineTo(Te,Be+14),k.fill()}const _e=1.12;for(const Te of[-1,1])k.save(),k.translate(384+306*Te,384),k.scale(Te*_e,_e),re(-18,0,1),re(2,0,1),k.fillRect(21,-14,5,28),k.restore();k.translate(384,694),k.scale(_e,_e),re(-28,0,1),k.fillRect(1,-14,7,28),k.fillRect(14,-14,7,28)});N.colorSpace=hn;const V=new Cn({color:16053750,roughness:.52,metalness:0,alphaMap:N,transparent:!0,depthWrite:!1,fog:!1}),Y=r(new rt(new on(4.12,4.12),V),0,b,.618),Z=new ei;Z.position.set(0,b,.607),s.add(Z),Z.attach(P),Z.attach(Y);const H=new fe,B=new fe,O=C.geometry.getAttribute("color"),Q=C.geometry.getAttribute("position"),we=new Float32Array(O.array);let ge=!1,z=0;function J(k,re){if(!ge&&performance.now()>=z&&B.set(0,0),H.equals(B))return!1;const _e=re?1:Math.min(1,k/(ge?.04:.075));H.x+=lt.clamp(B.x-H.x,-_e,_e),H.y+=lt.clamp(B.y-H.y,-_e,_e),Z.rotation.set(-H.y*.004,H.x*.004,0);for(let Te=0;Te<O.count;Te++){const Be=(H.x*Q.getX(Te)+H.y*Q.getY(Te))/2.1;O.setW(Te,we[4*Te+3]*(1+2*Math.max(0,Be)))}return O.needsUpdate=!0,!0}S(.757,.038,b,.615);const ce=ni(n.centerEdge),W=E(.763,b,.623,ce),ee=E(.737,b,.635,l);let xe=!1,ke=0,De=0;function K(k,re){const _e=xe||performance.now()<De?1:0;if(_e===ke)return!1;const Te=re?1:k/(_e?.045:.085);return ke+=lt.clamp(_e-ke,-Te,Te),ee.position.z=.635-.019*ke,W.position.z=.623-.009*ke,!0}const oe={face:u,wheel:F,wheelEdge:U,center:l,centerEdge:ce},le=Object.keys(oe).map(k=>({color:oe[k].color,white:new qe(Rr.white[k]),black:new qe(Rr.black[k]),u2:new qe(Rr.u2[k])})),Se=new qe(tu),I=new qe(Or),Ee=new qe(16777215);function be(k){const re=Math.min(1,k),_e=lt.smootherstep(re,0,1);for(const{color:Be,white:pe,black:ve,u2:me}of le)k<=1?Be.lerpColors(pe,ve,_e):Be.lerpColors(ve,me,lt.smootherstep(k-1,0,1));const Te=k>=1.5;Te?o.color.copy(Ee):o.color.lerpColors(Se,I,k<=1?0:lt.smootherstep(k,1,1.5)),o.roughness=1,X(k),ue(k),c(Te)}const{holdParts:ze,toggleHold:Me,updateHold:D,isLocked:w,setU2Blend:X}=z3(r),{group:se,setFinishBlend:ue}=X2();return se.position.set(0,-5.2,_i),s.add(se),{model:s,screen:T.screen,videoLayer:T.videoLayer,setFinishBlend:be,showBootScreen:T.showBootScreen,holdParts:ze,toggleHold:Me,updateHold:D,updateCenterPress:K,updateWheelPress:J,pressWheel(k,re){B.set(k,re).normalize(),ge=!0,z=performance.now()+65},releaseWheel(k=!1){ge=!1,k&&(z=0)},setCenterPressed(k){xe=k,k&&(De=performance.now()+65)},wheel:{y:b,z:.614,radius:2.1,centerRadius:.763},get asleep(){return T.asleep},sleep(){w()||T.sleep()},centerHoldAction(){const k=!w()&&!T.asleep&&T.centerHoldAction();if(k)return()=>{!w()&&!T.asleep&&k()}},select(){!w()&&!T.wakeFromSleep()&&T.select()},togglePlayback(){!w()&&!T.wakeFromSleep()&&T.togglePlayback()},get canScan(){return!w()&&!T.asleep&&T.canScan},startScan(k){if(!w()&&!T.asleep)return T.startScan(k)},skip(k){!w()&&!T.wakeFromSleep()&&T.skip(k)},back(){!w()&&!T.wakeFromSleep()&&T.back()},step(k,re=1){!w()&&!T.asleep&&T.step(k,re)},turnGameWheel(k,re){return!w()&&!T.asleep&&T.turnGameWheel(k,re)}}}function G3(){const i=new Ru;i.add(new rt(new uc(60,64,32),new kt({side:Xt,depthWrite:!1,vertexShader:`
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
        }`})));function e(t,n,s,r,o,a=0){const c=new rt(new on(t,n),new kt({transparent:!0,depthWrite:!1,side:un,uniforms:{radiance:{value:s},feather:{value:r},size:{value:new fe(t,n)}},vertexShader:`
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
        }`}));c.position.set(...o),c.lookAt(0,0,0),c.rotateZ(a),i.add(c)}return e(30,26,2.7,6,[-4,32,4]),e(14,28,4.2,5,[-27,6,13]),e(5,30,3.4,1.5,[27,2,5]),e(3,30,2.8,1,[-13,0,-28]),e(3.2,44,2.1,.9,[-4.6,1.5,36],-.42),e(5,30,.03,1,[15,0,-30]),e(4,30,.03,1,[-30,0,-10]),i}function W3(i,e){const t=new za(i);e.environment=t.fromScene(G3(),0,.1,200,{size:512}).texture,t.dispose(),e.environmentIntensity=1,e.add(new Mf(16777215,12634320,1));const n=new wf(16776696,1.15);n.position.set(-7,12,8),e.add(n),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-6,right:6,top:6.5,bottom:-6.5,near:7,far:24}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-45e-6,n.shadow.normalBias=.001,n.shadow.intensity=.48}function X3(i,e,t){const n=new rt(new on(120,120),new kt({transparent:!0,depthWrite:!1,uniforms:{theme:t},vertexShader:`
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
      }`}));n.rotation.x=-Math.PI/2,n.position.y=e,n.renderOrder=-1,i.add(n);const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d"),o=r.createRadialGradient(128,128,0,128,128,128);o.addColorStop(0,"rgba(45,55,66,.51)"),o.addColorStop(.4,"rgba(57,68,77,.29)"),o.addColorStop(1,"rgba(65,75,88,0)"),r.fillStyle=o,r.fillRect(0,0,256,256);const a=new rt(new on(10,4.3),new Zs({map:new Ks(s),transparent:!0,depthWrite:!1,toneMapped:!1}));return a.rotation.x=-Math.PI/2,a.position.set(.35,e+.01,0),i.add(a),a}function q3(i,e,t,n){const s=!ch(),r=new A2({canvas:e,alpha:!0,antialias:!0});r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=Ds,r.toneMapping=Xa,r.toneMappingExposure=1;const o=new Ru,a=new nn(32,1,.1,180);W3(r,o);let c=!1;lg().catch(K=>console.warn("Click-wheel audio unavailable during startup",K)).finally(()=>{c=!0,C=!0});let l=!1,u;const h=H3(()=>{l=!0,u?.invalidate(),C=!0},K=>S.displayHue(K),o.environment);o.add(h.model);const{screen:f,videoLayer:d}=h;i.append(d);const{width:g,height:v}=f.geometry.parameters,m=new tt().makeScale(g/640,-v/480,1);m.setPosition(-g/2,v/2,0);const p=new tt,M=new tt,x=new G;function _(){if(!d.classList.contains("on-screen"))return;const K=f.worldToLocal(x.copy(a.position)).z<=0;d.style.visibility=K?"hidden":"visible",!K&&(M.copy(p).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse).multiply(f.matrixWorld).multiply(m),d.style.transform="matrix3d("+M.elements.join(",")+")")}h.model.traverse(K=>{K instanceof rt&&K.material instanceof Cn&&!K.material.transparent&&(K.castShadow=!0,K.receiveShadow=!0)});const y=-5.58;u=b2(h.model),u.mirror.position.y=y,o.add(u.mirror),o.traverse(K=>{K instanceof dc&&K.layers.enable(1)});let A=!1,T=!1,E=!1;const S=w2(()=>{T=!0,Y()});o.add(S.group);const b=X3(o,y,S.theme);a.position.set(0,0,24);let C=!0;const L=matchMedia("(prefers-reduced-motion: reduce)"),U=G2(e,a,h.model,b,S.rotation.value,L,()=>{r.shadowMap.needsUpdate=!0,u.invalidate(),C=!0});e.addEventListener("pointerdown",()=>{e.dataset.pointerFocus=""},!0);const F=()=>{delete e.dataset.pointerFocus};e.addEventListener("blur",F),e.addEventListener("keydown",F),E2(e,a,h,U.stop);const P=new zu,N=new fe;let V=!1;e.addEventListener("pointerdown",K=>{V=K.isPrimary&&K.button===0,N.set(K.clientX,K.clientY)}),e.addEventListener("pointermove",K=>{K.buttons&&N.distanceToSquared({x:K.clientX,y:K.clientY})>36&&(V=!1)}),e.addEventListener("pointercancel",()=>{V=!1}),e.addEventListener("click",K=>{if(!V||Math.hypot(K.clientX-N.x,K.clientY-N.y)>6)return;V=!1;const oe=e.getBoundingClientRect(),le=new fe(2*(K.clientX-oe.left)/oe.width-1,1-2*(K.clientY-oe.top)/oe.height);P.setFromCamera(le,a);const Se=P.intersectObjects(h.model.children.filter(I=>I.visible),!1)[0];Se||(S.ripple(le.x,le.y,L.matches),C=!0),Se&&h.holdParts.some(I=>I===Se.object)&&h.toggleHold()}),e.onkeydown=K=>{K.key==="ArrowDown"||K.key==="ArrowUp"?(K.preventDefault(),h.step(K.key==="ArrowDown"?1:-1)):K.key==="ArrowLeft"||K.key==="ArrowRight"?(K.preventDefault(),h.skip(K.key==="ArrowLeft"?-1:1)):(K.key==="Escape"||K.key==="Backspace")&&(K.preventDefault(),h.back())};function Y(){document.hidden||(b.visible=a.position.y>y,r.render(o,a),_(),E&&T&&l&&c&&!A&&(A=!0,s&&(h.showBootScreen(),Vt("launched","1")),n()))}const Z=Array.from(document.querySelectorAll(".swatch[data-finish]")),H={white:0,black:1,u2:2};let B=H[Kt("finish")??"white"]??0,O=B;h.setFinishBlend(B);const Q=document.getElementById("edition-year");Q&&(Q.textContent=B===2?"2006":"2005");for(const K of Z)K.setAttribute("aria-pressed",String(H[K.dataset.finish??"white"]===B)),K.onclick=()=>{O=H[K.dataset.finish??"white"]??0,Vt("finish",K.dataset.finish??"white"),Q&&(Q.textContent=O===2?"2006":"2005");for(const oe of Z)oe.setAttribute("aria-pressed",String(oe===K))};const we=a.position.z,ge=new si().setFromObject(h.model),z=ge.getSize(new G);new ResizeObserver(()=>{const K=i.clientWidth,oe=i.clientHeight;if(!K||!oe)return;p.makeScale(K/2,-oe/2,1).setPosition(K/2,oe/2,0);const le=K/oe,Se=lt.clamp(Math.min(K,oe)*.045,12,40),I=i.getBoundingClientRect(),Ee=document.getElementById("reset-view").getBoundingClientRect().top,be=oe>=K,ze=be?document.querySelector(".caption").getBoundingClientRect().bottom-I.top:0,Me=be?I.bottom-Ee:0,w=Math.min(Math.max(1,K-2*Se)/z.x,Math.max(1,oe-ze-Me-2*Se)/z.y)*.855,X=we-ge.max.z;S.viewportHeight.value=oe,S.aspect.value=le,a.aspect=le,a.fov=lt.radToDeg(2*Math.atan(oe/(2*w*X))),a.updateProjectionMatrix();const{gestureCamera:se}=U;se.aspect=le,se.fov=a.fov,se.updateProjectionMatrix();const ue=Math.min(devicePixelRatio,2),k=Math.min(ue*1.25,Math.sqrt(3e6/(K*oe)));S.pixelRatio.value=k,r.setDrawingBufferSize(K,oe,k),E=!0,Y()}).observe(i);const ce=.35,W=1e3/30;let ee=0,xe=0;r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;function ke(K){const oe=Math.min((K-xe)/1e3,.05);xe=K;const le=h.updateCenterPress(oe,L.matches),Se=h.updateWheelPress(oe,L.matches);if((h.updateHold(oe,L.matches)||le||Se)&&(u.invalidate(),r.shadowMap.needsUpdate=!0,C=!0),B!==O){const D=L.matches?1:oe/.55;B+=lt.clamp(O-B,-D,D),h.setFinishBlend(B),u.invalidate(),C=!0}U.update(K,oe);const I=t()?1:0,Ee=S.theme.value!==I,be=C||Ee||r.shadowMap.needsUpdate,ze=!L.matches&&K+.1>=ee;L.matches||(S.time.value+=oe*ce,S.advance(oe));const Me=L.matches?1:oe/.8;S.theme.value+=lt.clamp(I-S.theme.value,-Me,Me),(be||ze)&&Y(),ze&&(ee+=W,ee<=K&&(ee=K+W)),C=!1}function De(){xe=performance.now(),ee=xe,C=!0,r.setAnimationLoop(document.hidden?null:ke)}document.addEventListener("visibilitychange",De),De()}const nu=document.getElementById("stage"),Y3=document.getElementById("scene"),Ts=document.getElementById("startup");function iu(){Ts.classList.contains("ready")||(document.querySelector("main").inert=!1,Ts.classList.add("ready"),Ts.addEventListener("animationend",i=>{i.target===Ts&&Ts.remove()}))}const Ga=document.getElementById("theme-switch"),gc=window.matchMedia("(prefers-color-scheme: dark)");let Qn=Kt("theme-mode")==="manual"?"manual":"system",Rn=Qn==="system"?gc.matches:Kt("theme")==="dark";function vc(){document.documentElement.dataset.theme=Rn?"dark":"light",Ga.setAttribute("aria-checked",String(Rn)),Ga.title=Qn==="system"?`Following system appearance (${Rn?"dark":"light"}). Click to choose manually.`:"Manual appearance selected. Click to follow system appearance.",document.querySelector('meta[name="theme-color"]')?.setAttribute("content",Rn?"#172744":"#e3e9ef")}vc();Ga.onclick=()=>{Qn==="system"?(Qn="manual",Rn=!Rn):(Qn="system",Rn=gc.matches),vc(),Vt("theme-mode",Qn),Qn==="manual"&&Vt("theme",Rn?"dark":"light")};gc.addEventListener("change",i=>{Qn==="system"&&(Rn=i.matches,vc())});requestAnimationFrame(()=>requestAnimationFrame(()=>{try{q3(nu,Y3,()=>Rn,iu)}catch(i){nu.textContent="3D display unavailable · WebGL 2 required",iu(),console.error(i)}}));
