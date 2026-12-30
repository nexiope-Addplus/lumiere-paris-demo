(()=>{var eb=Object.defineProperty;var tb=(r,e,t)=>e in r?eb(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Re=(r,e,t)=>tb(r,typeof e!="symbol"?e+"":e,t);var Mx=0,am=1,bx=2;var ea=1,wx=2,pl=3,Sr=0,Nn=1,bi=2,ta=0,ml=1,lm=2,cm=3,um=4,Hc=5;var ts=100,Tx=101,Ax=102,Ex=103,Rx=104,Cx=200,gl=201,Px=202,Ix=203,hm=204,fm=205,Lx=206,Dx=207,Nx=208,Ox=209,Ux=210,Fx=211,Bx=212,kx=213,zx=214,Uh=0,Fh=1,Bh=2,$a=3,kh=4,zh=5,Vh=6,Gh=7,gf=0,Vx=1,Gx=2,ns=0,dm=1,pm=2,mm=3,gm=4,_m=5,xm=6,vm=7,Zp="attached",Hx="detached",ym=300,Us=301,_o=302,na=303,Wc=304,Ui=1e3,_r=1001,uo=1002,Et=1003,_l=1004;var Xc=1005;var Pn=1006,_f=1007;var is=1008;var $t=1009,Sm=1010,Mm=1011,xl=1012,xf=1013,ir=1014,wi=1015,Kn=1016,vf=1017,yf=1018,ia=1020,bm=35902,wm=35899,Tm=1021,Am=1022,Ti=1023,$r=1026,rs=1027,Sf=1028,Mf=1029,xo=1030,bf=1031;var wf=1033,qc=33776,Yc=33777,Kc=33778,Zc=33779,Tf=35840,Af=35841,Ef=35842,Rf=35843,Cf=36196,Pf=37492,If=37496,Lf=37488,Df=37489,$c=37490,Nf=37491,Of=37808,Uf=37809,Ff=37810,Bf=37811,kf=37812,zf=37813,Vf=37814,Gf=37815,Hf=37816,Wf=37817,Xf=37818,qf=37819,Yf=37820,Kf=37821,Zf=36492,$f=36494,Jf=36495,jf=36283,Qf=36284,Jc=36285,ed=36286;var Yo=2300,Ko=2301,Nh=2302,$p=2303,Jp=2400,jp=2401,Qp=2402,Wx=2500;var Em=0,jc=1,vl=2,Xx=3200;var Qc=0,qx=1,Fs="",Vt="srgb",vi="srgb-linear",vc="linear",At="srgb";var Oh=7680;var Yx=519,Kx=512,Zx=513,$x=514,Rm=515,Jx=516,jx=517,Cm=518,Pm=519,Im=35044;var Lm="300 es",xr=2e3,Ja=2001;function nb(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var ib={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ib.Float16Array=Float16Array);function rb(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ja(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Qx(){let r=ja("canvas");return r.style.display="block",r}var C_={},Qa=null;function yc(...r){let e="THREE."+r.shift();Qa?Qa("log",e,...r):console.log(e,...r)}function ev(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ke(...r){r=ev(r);let e="THREE."+r.shift();if(Qa)Qa("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function We(...r){r=ev(r);let e="THREE."+r.shift();if(Qa)Qa("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function vr(...r){let e=r.join(" ");e in C_||(C_[e]=!0,ke(...r))}function tv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var nv={[Uh]:Uh,[Bh]:Vh,[kh]:kh,[$a]:zh,[Fh]:Fh,[Vh]:Bh,[Gh]:Gh,[zh]:$a},Jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],P_=1234567,mc=Math.PI/180,Zo=180/Math.PI;function ss(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]+"-"+ri[e&255]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[t&63|128]+ri[t>>8&255]+"-"+ri[t>>16&255]+ri[t>>24&255]+ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]).toLowerCase()}function tt(r,e,t){return Math.max(e,Math.min(t,r))}function Dm(r,e){return(r%e+e)%e}function sb(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function ob(r,e,t){return r!==e?(t-r)/(e-r):0}function gc(r,e,t){return(1-t)*r+t*e}function ab(r,e,t,n){return gc(r,e,1-Math.exp(-t*n))}function lb(r,e=1){return e-Math.abs(Dm(r,e*2)-e)}function cb(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function ub(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function hb(r,e){return r+Math.floor(Math.random()*(e-r+1))}function fb(r,e){return r+Math.random()*(e-r)}function db(r){return r*(.5-Math.random())}function pb(r){r!==void 0&&(P_=r);let e=P_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mb(r){return r*mc}function gb(r){return r*Zo}function _b(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function xb(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function eu(r){return Math.pow(2,Math.floor(Math.log2(r)))}function vb(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*d,l*h,a*c);break;case"YZY":r.set(l*h,a*u,l*d,a*c);break;case"ZXZ":r.set(l*d,l*h,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*u,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function td(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nm(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Om(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var yl={DEG2RAD:mc,RAD2DEG:Zo,generateUUID:ss,clamp:tt,euclideanModulo:Dm,mapLinear:sb,inverseLerp:ob,lerp:gc,damp:ab,pingpong:lb,smoothstep:cb,smootherstep:ub,randInt:hb,randFloat:fb,randFloatSpread:db,seededRandom:pb,degToRad:mb,radToDeg:gb,isPowerOfTwo:_b,ceilPowerOfTwo:xb,floorPowerOfTwo:eu,setQuaternionFromProperEuler:vb,normalize:Om,denormalize:Nm},Vm=class Vm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vm.prototype.isVector2=!0;var Ae=Vm,Qi=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],p=s[o+2],_=s[o+3];if(d!==_||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*_;m<0&&(h=-h,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,a=Math.sin(a*v)/w,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gm=class Gm{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(I_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(I_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yp.copy(this).projectOnVector(e),this.sub(yp)}reflect(e){return this.sub(yp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gm.prototype.isVector3=!0;var F=Gm,yp=new F,I_=new Qi,Hm=class Hm{constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],v=i[1],w=i[4],y=i[7],b=i[2],S=i[5],x=i[8];return s[0]=o*_+a*v+l*b,s[3]=o*m+a*w+l*S,s[6]=o*g+a*y+l*x,s[1]=c*_+u*v+d*b,s[4]=c*m+u*w+d*S,s[7]=c*g+u*y+d*x,s[2]=h*_+f*v+p*b,s[5]=h*m+f*w+p*S,s[8]=h*g+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sp.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sp.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hm.prototype.isMatrix3=!0;var $e=Hm,Sp=new $e,L_=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),D_=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yb(){let r={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(i.r=Za(i.r),i.g=Za(i.g),i.b=Za(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fs?vc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[vi]:{primaries:e,whitePoint:n,transfer:vc,toXYZ:L_,fromXYZ:D_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:L_,fromXYZ:D_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),r}var st=yb();function Ts(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Za(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Oa,Hh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Oa===void 0&&(Oa=ja("canvas")),Oa.width=e.width,Oa.height=e.height;let i=Oa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Oa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ts(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sb=0,el=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Mp(i[o].image)):s.push(Mp(i[o]))}else s=Mp(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Mp(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Hh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Mb=0,bp=new F,In=class r extends Jr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=_r,i=_r,s=Pn,o=is,a=Ti,l=$t,c=r.DEFAULT_ANISOTROPY,u=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=ss(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bp).x}get height(){return this.source.getSize(bp).y}get depth(){return this.source.getSize(bp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ym)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=ym;In.DEFAULT_ANISOTROPY=1;var Wm=class Wm{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,b=(g+1)/2,S=(u+h)/4,x=(d+_)/4,M=(p+m)/4;return w>y&&w>b?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=S/n,s=x/n):y>b?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=S/i,s=M/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=x/s,i=M/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wm.prototype.isVector4=!0;var gt=Wm,Wh=class extends Jr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new In({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new el(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Wh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Et,this.minFilter=Et,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xh=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Et,this.minFilter=Et,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mf=class mf{constructor(e,t,n,i,s,o,a,l,c,u,d,h,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,d,h,f,p,_,m)}set(e,t,n,i,s,o,a,l,c,u,d,h,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mf().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ua.setFromMatrixColumn(e,0).length(),s=1/Ua.setFromMatrixColumn(e,1).length(),o=1/Ua.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bb,e,wb)}lookAt(e,t,n){let i=this.elements;return Ji.subVectors(e,t),Ji.lengthSq()===0&&(Ji.z=1),Ji.normalize(),so.crossVectors(n,Ji),so.lengthSq()===0&&(Math.abs(n.z)===1?Ji.x+=1e-4:Ji.z+=1e-4,Ji.normalize(),so.crossVectors(n,Ji)),so.normalize(),rh.crossVectors(Ji,so),i[0]=so.x,i[4]=rh.x,i[8]=Ji.x,i[1]=so.y,i[5]=rh.y,i[9]=Ji.y,i[2]=so.z,i[6]=rh.z,i[10]=Ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],w=n[7],y=n[11],b=n[15],S=i[0],x=i[4],M=i[8],P=i[12],E=i[1],D=i[5],O=i[9],N=i[13],z=i[2],H=i[6],Y=i[10],I=i[14],V=i[3],B=i[7],C=i[11],oe=i[15];return s[0]=o*S+a*E+l*z+c*V,s[4]=o*x+a*D+l*H+c*B,s[8]=o*M+a*O+l*Y+c*C,s[12]=o*P+a*N+l*I+c*oe,s[1]=u*S+d*E+h*z+f*V,s[5]=u*x+d*D+h*H+f*B,s[9]=u*M+d*O+h*Y+f*C,s[13]=u*P+d*N+h*I+f*oe,s[2]=p*S+_*E+m*z+g*V,s[6]=p*x+_*D+m*H+g*B,s[10]=p*M+_*O+m*Y+g*C,s[14]=p*P+_*N+m*I+g*oe,s[3]=v*S+w*E+y*z+b*V,s[7]=v*x+w*D+y*H+b*B,s[11]=v*M+w*O+y*Y+b*C,s[15]=v*P+w*N+y*I+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*f-c*h,w=a*f-c*d,y=a*h-l*d,b=o*f-c*u,S=o*h-l*u,x=o*d-a*u;return t*(_*v-m*w+g*y)-n*(p*v-m*b+g*S)+i*(p*w-_*b+g*x)-s*(p*y-_*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-n*o,w=t*l-i*o,y=t*c-s*o,b=n*l-i*a,S=n*c-s*a,x=i*c-s*l,M=u*_-d*p,P=u*m-h*p,E=u*g-f*p,D=d*m-h*_,O=d*g-f*_,N=h*g-f*m,z=v*N-w*O+y*D+b*E-S*P+x*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return e[0]=(a*N-l*O+c*D)*H,e[1]=(i*O-n*N-s*D)*H,e[2]=(_*x-m*S+g*b)*H,e[3]=(h*S-d*x-f*b)*H,e[4]=(l*E-o*N-c*P)*H,e[5]=(t*N-i*E+s*P)*H,e[6]=(m*y-p*x-g*w)*H,e[7]=(u*x-h*y+f*w)*H,e[8]=(o*O-a*E+c*M)*H,e[9]=(n*E-t*O-s*M)*H,e[10]=(p*S-_*y+g*v)*H,e[11]=(d*y-u*S-f*v)*H,e[12]=(a*P-o*D-l*M)*H,e[13]=(t*D-n*P+i*M)*H,e[14]=(_*w-p*b-m*v)*H,e[15]=(u*b-d*w+h*v)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,_=o*u,m=o*d,g=a*d,v=l*c,w=l*u,y=l*d,b=n.x,S=n.y,x=n.z;return i[0]=(1-(_+g))*b,i[1]=(f+y)*b,i[2]=(p-w)*b,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(h+g))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+w)*x,i[9]=(m-v)*x,i[10]=(1-(h+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Ua.set(i[0],i[1],i[2]).length(),a=Ua.set(i[4],i[5],i[6]).length(),l=Ua.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Or.copy(this);let c=1/o,u=1/a,d=1/l;return Or.elements[0]*=c,Or.elements[1]*=c,Or.elements[2]*=c,Or.elements[4]*=u,Or.elements[5]*=u,Or.elements[6]*=u,Or.elements[8]*=d,Or.elements[9]*=d,Or.elements[10]*=d,t.setFromRotationMatrix(Or),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=xr,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===xr)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ja)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=xr,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===xr)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===Ja)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mf.prototype.isMatrix4=!0;var Ze=mf,Ua=new F,Or=new Ze,bb=new F(0,0,0),wb=new F(1,1,1),so=new F,rh=new F,Ji=new F,N_=new Ze,O_=new Qi,jr=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return N_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(N_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return O_.setFromEuler(this),this.setFromQuaternion(O_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jr.DEFAULT_ORDER="XYZ";var Sc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tb=0,U_=new F,Fa=new Qi,vs=new Ze,sh=new F,sc=new F,Ab=new F,Eb=new Qi,F_=new F(1,0,0),B_=new F(0,1,0),k_=new F(0,0,1),z_={type:"added"},Rb={type:"removed"},Ba={type:"childadded",child:null},wp={type:"childremoved",child:null},Tp=!0,Ap=!0,Xt=class r extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new F,t=new jr,n=new Qi,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new $e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Tp,this.matrixWorldAutoUpdate=Ap,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fa.setFromAxisAngle(e,t),this.quaternion.multiply(Fa),this}rotateOnWorldAxis(e,t){return Fa.setFromAxisAngle(e,t),this.quaternion.premultiply(Fa),this}rotateX(e){return this.rotateOnAxis(F_,e)}rotateY(e){return this.rotateOnAxis(B_,e)}rotateZ(e){return this.rotateOnAxis(k_,e)}translateOnAxis(e,t){return U_.copy(e).applyQuaternion(this.quaternion),this.position.add(U_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(F_,e)}translateY(e){return this.translateOnAxis(B_,e)}translateZ(e){return this.translateOnAxis(k_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sh.copy(e):sh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(sc,sh,this.up):vs.lookAt(sh,sc,this.up),this.quaternion.setFromRotationMatrix(vs),i&&(vs.extractRotation(i.matrixWorld),Fa.setFromRotationMatrix(vs),this.quaternion.premultiply(Fa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(z_),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rb),wp.child=e,this.dispatchEvent(wp),wp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(z_),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,e,Ab),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,Eb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ap}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ap=e}};Xt.DEFAULT_UP=new F(0,1,0);var xi=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cb={type:"move"},tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cb)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},iv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Ep(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Dm(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ep(o,s,e+1/3),this.g=Ep(o,s,e),this.b=Ep(o,s,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=iv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=Za(e.r),this.g=Za(e.g),this.b=Za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return st.workingToColorSpace(si.copy(this),e),Math.round(tt(si.r*255,0,255))*65536+Math.round(tt(si.g*255,0,255))*256+Math.round(tt(si.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(si.copy(this),t);let n=si.r,i=si.g,s=si.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Vt){st.workingToColorSpace(si.copy(this),e);let t=si.r,n=si.g,i=si.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Go),Ur.s===0&&(Ur.h=Go.h),Go.s===0&&(Go.h=Ur.h);let n=gc(Ur.h,Go.h,t),i=gc(Ur.s,Go.s,t),s=gc(Ur.l,Go.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Oe;Oe.NAMES=iv;var Mc=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xn=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jr,this.environmentIntensity=1,this.environmentRotation=new jr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fr=new F,ys=new F,Rp=new F,Ss=new F,ka=new F,za=new F,V_=new F,Cp=new F,Pp=new F,Ip=new F,Lp=new gt,Dp=new gt,Np=new gt,bc=class r{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fr.subVectors(e,t),i.cross(Fr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fr.subVectors(i,t),ys.subVectors(n,t),Rp.subVectors(e,t);let o=Fr.dot(Fr),a=Fr.dot(ys),l=Fr.dot(Rp),c=ys.dot(ys),u=ys.dot(Rp),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Lp.setScalar(0),Dp.setScalar(0),Np.setScalar(0),Lp.fromBufferAttribute(e,t),Dp.fromBufferAttribute(e,n),Np.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Lp,s.x),o.addScaledVector(Dp,s.y),o.addScaledVector(Np,s.z),o}static isFrontFacing(e,t,n,i){return Fr.subVectors(n,t),ys.subVectors(e,t),Fr.cross(ys).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fr.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Fr.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;ka.subVectors(i,n),za.subVectors(s,n),Cp.subVectors(e,n);let l=ka.dot(Cp),c=za.dot(Cp);if(l<=0&&c<=0)return t.copy(n);Pp.subVectors(e,i);let u=ka.dot(Pp),d=za.dot(Pp);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ka,o);Ip.subVectors(e,s);let f=ka.dot(Ip),p=za.dot(Ip);if(p>=0&&f<=p)return t.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(za,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return V_.subVectors(s,i),a=(d-u)/(d-u+(f-p)),t.copy(i).addScaledVector(V_,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(ka,o).addScaledVector(za,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},er=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Br.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Br.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Br.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Br):Br.fromBufferAttribute(s,o),Br.applyMatrix4(e.matrixWorld),this.expandByPoint(Br);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oh.copy(n.boundingBox)),oh.applyMatrix4(e.matrixWorld),this.union(oh)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Br),Br.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oc),ah.subVectors(this.max,oc),Va.subVectors(e.a,oc),Ga.subVectors(e.b,oc),Ha.subVectors(e.c,oc),!Op(Pb,Va,Ga,Ha,ah)))return!1;oo.subVectors(Ga,Va),ao.subVectors(Ha,Ga),Ho.subVectors(Va,Ha);let t=[0,-oo.z,oo.y,0,-ao.z,ao.y,0,-Ho.z,Ho.y,oo.z,0,-oo.x,ao.z,0,-ao.x,Ho.z,0,-Ho.x,-oo.y,oo.x,0,-ao.y,ao.x,0,-Ho.y,Ho.x,0];return Op(t,Va,Ga,Ha,ah)?(lh.crossVectors(oo,ao),t=[lh.x,lh.y,lh.z],Op(t,Va,Ga,Ha,ah)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Br).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Br).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new F,new F,new F,new F,new F,new F,new F,new F],Br=new F,oh=new er,Va=new F,Ga=new F,Ha=new F,oo=new F,ao=new F,Ho=new F,oc=new F,ah=new F,lh=new F,Wo=new F,Pb=[1,0,0,0,1,0,0,0,1];function Op(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Wo.fromArray(r,s);let a=i.x*Math.abs(Wo.x)+i.y*Math.abs(Wo.y)+i.z*Math.abs(Wo.z),l=e.dot(Wo),c=t.dot(Wo),u=n.dot(Wo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var bn=new F,ch=new Ae,Ib=0,_n=class extends Jr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ib++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Im,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?td(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ch.fromBufferAttribute(this,t),ch.applyMatrix3(e),this.setXY(t,ch.x,ch.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Om(e,this.array)}};var nl=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var il=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vn=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lb=new er,ac=new F,Up=new F,qn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lb.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ac.subVectors(e,this.center);let t=ac.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ac,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Up.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ac.copy(e.center).add(Up)),this.expandByPoint(ac.copy(e.center).sub(Up))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Db=0,gr=new Ze,Fp=new Xt,Wa=new F,ji=new er,lc=new er,Yr=new F,uh=new F,hh=new F,Dn=class r extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nb(e)?il:nl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gr.makeRotationFromQuaternion(e),this.applyMatrix4(gr),this}rotateX(e){return gr.makeRotationX(e),this.applyMatrix4(gr),this}rotateY(e){return gr.makeRotationY(e),this.applyMatrix4(gr),this}rotateZ(e){return gr.makeRotationZ(e),this.applyMatrix4(gr),this}translate(e,t,n){return gr.makeTranslation(e,t,n),this.applyMatrix4(gr),this}scale(e,t,n){return gr.makeScale(e,t,n),this.applyMatrix4(gr),this}lookAt(e){return Fp.lookAt(e),Fp.updateMatrix(),this.applyMatrix4(Fp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wa).negate(),this.translate(Wa.x,Wa.y,Wa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ji.setFromBufferAttribute(s),this.morphTargetsRelative?(uh.addVectors(this.boundingBox.min,ji.min),hh.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(uh),this.boundingBox.expandByPoint(hh)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ji.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];lc.setFromBufferAttribute(a),this.morphTargetsRelative?(uh.addVectors(ji.min,lc.min),hh.addVectors(ji.max,lc.max),ji.expandByPoint(uh),ji.expandByPoint(hh)):(ji.expandByPoint(lc.min),ji.expandByPoint(lc.max))}ji.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Yr.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Yr));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yr.fromBufferAttribute(a,c),l&&(Wa.fromBufferAttribute(e,c),Yr.add(Wa)),i=Math.max(i,n.distanceToSquared(Yr))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new F,l[P]=new F;let u=new F,d=new F,h=new F,f=new Ae,p=new Ae,_=new Ae,m=new F,g=new F;function v(P,E,D){c[P]=c[E]=c[D]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,D),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,E),_.fromBufferAttribute(s,D),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(O),a[P].add(m),a[E].add(m),a[D].add(m),l[P].add(g),l[E].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,E=w.length;P<E;++P){let D=w[P],O=D.start,N=D.count;for(let z=O,H=Math.min(e.count,O+N);z<H;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new F,b=new F,S=new F,x=new F;function M(P){S.fromBufferAttribute(i,P),x.copy(S);let E=a[P];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),b.crossVectors(x,E);let O=b.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,O)}for(let P=0,E=n.count;P<E;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new F,s=new F,o=new F,a=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yr.fromBufferAttribute(e,t),Yr.normalize(),e.setXYZ(t,Yr.x,Yr.y,Yr.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new _n(h,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Im,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=G_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=G_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function G_(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ss()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var _i=new F,sl=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?td(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix4(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyNormalMatrix(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.transformDirection(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){yc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new _n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Om(e,this.data.array)}},Bp=new F,Nb=new F,Ob=new $e,kr=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bp.subVectors(n,t).cross(Nb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Bp),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ob.getNormalMatrix(e),i=this.coplanarPoint(Bp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ub=0,yi=class extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=ml,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hm,this.blendDst=fm,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oh,this.stencilZFail=Oh,this.stencilZPass=Oh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bs=new F,kp=new F,fh=new F,dh=new F,$o=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){kp.copy(e).add(t).multiplyScalar(.5),fh.copy(t).sub(e).normalize(),dh.copy(this.origin).sub(kp);let s=e.distanceTo(t)*.5,o=-this.direction.dot(fh),a=dh.dot(this.direction),l=-dh.dot(fh),c=dh.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(kp).addScaledVector(fh,h),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),i=bs.dot(bs)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,w=n.z-o.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(u),x,M,P,E,D,O,N,z,H,Y,I,V;if(y>=b&&y>=S?(P=l,O=d,H=p,V=g,l>=0?(x=c,M=u,E=h,D=f,N=_,z=m,Y=v,I=w):(x=u,M=c,E=f,D=h,N=m,z=_,Y=w,I=v)):b>=S?(P=c,O=h,H=_,V=v,c>=0?(x=u,M=l,E=f,D=d,N=m,z=p,Y=w,I=g):(x=l,M=u,E=d,D=f,N=p,z=m,Y=g,I=w)):(P=u,O=f,H=m,V=w,u>=0?(x=l,M=c,E=d,D=h,N=p,z=_,Y=g,I=v):(x=c,M=l,E=h,D=d,N=_,z=p,Y=v,I=g)),P===0)return null;let B=x/P,C=M/P,oe=1/P,fe=E-B*O,Ve=D-C*O,Z=N-B*H,de=z-C*H,ge=Y-B*V,Se=I-C*V,le=ge*de-Se*Z,De=fe*Se-Ve*ge,Ct=Z*Ve-de*fe;if(i){if(le<0||De<0||Ct<0)return null}else if((le<0||De<0||Ct<0)&&(le>0||De>0||Ct>0))return null;let Ce=le+De+Ct;if(Ce===0)return null;let Je=oe*(le*O+De*H+Ct*V);return(Ce>0?Je<0:Je>0)?null:this.at(Je/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Si=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},H_=new Ze,Xo=new $o,ph=new qn,W_=new F,mh=new F,gh=new F,_h=new F,X_=new F,q_=new F,Y_=new F,xh=new Ae,vh=new Ae,yh=new Ae,zp=new gt,Sh=new gt,K_=new F,Mh=new F,ht=class extends Xt{constructor(e=new Dn,t=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Sh.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(zp.fromBufferAttribute(o[c],t),a?Sh.addScaledVector(zp,d):Sh.addScaledVector(zp.sub(n),d))}n.add(Sh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ph.copy(n.boundingSphere),ph.applyMatrix4(s),Xo.copy(e.ray).recast(e.near),!(ph.containsPoint(Xo.origin)===!1&&(Xo.intersectSphere(ph,W_)===null||Xo.origin.distanceToSquared(W_)>(e.far-e.near)**2))&&(H_.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(H_),!(n.boundingBox!==null&&Xo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xo)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=w;y<b;y+=3){let S=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);i=bh(this,g,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);i=bh(this,o,e,n,c,u,d,v,w,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=w;y<b;y+=3){let S=y,x=y+1,M=y+2;i=bh(this,g,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,w=m+1,y=m+2;i=bh(this,o,e,n,c,u,d,v,w,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Fb(r,e,t,n,i,s,o,a){let l;if(e.side===Nn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Sr,a),l===null)return null;Mh.copy(a),Mh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Mh);return c<t.near||c>t.far?null:{distance:c,point:Mh.clone(),object:r}}function bh(r,e,t,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,mh),r.getVertexAttribute("position",l,gh),r.getVertexAttribute("position",c,_h);let u=Fb(r,e,t,n,mh,gh,_h,K_);if(u){let d=new F;bc.getBarycoord(K_,mh,gh,_h,d),i&&(r.getVertexAttribute("uv",a,xh),r.getVertexAttribute("uv",l,vh),r.getVertexAttribute("uv",c,yh),u.uv=new Ae().addScaledVector(xh,d.x).addScaledVector(vh,d.y).addScaledVector(yh,d.z)),s&&(r.getVertexAttribute("uv1",a,xh),r.getVertexAttribute("uv1",l,vh),r.getVertexAttribute("uv1",c,yh),u.uv1=new Ae().addScaledVector(xh,d.x).addScaledVector(vh,d.y).addScaledVector(yh,d.z)),o&&(r.getVertexAttribute("normal",a,X_),r.getVertexAttribute("normal",l,q_),r.getVertexAttribute("normal",c,Y_),u.normal=new F().addScaledVector(X_,d.x).addScaledVector(q_,d.y).addScaledVector(Y_,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new F,materialIndex:0};bc.getNormal(mh,gh,_h,h.normal),u.face=h,u.barycoord=d}return u}var cc=new gt,Z_=new gt,$_=new gt,J_=new gt,uc=new gt,wh=new F,Vp=new qn,j_=new Ze,Gp=new $o,wc=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zp,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new er),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wh),this.boundingBox.expandByPoint(wh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wh),this.boundingSphere.expandByPoint(wh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vp.copy(this.boundingSphere),Vp.applyMatrix4(i),e.ray.intersectsSphere(Vp)!==!1&&(j_.copy(i).invert(),Gp.copy(e.ray).applyMatrix4(j_),!(this.boundingBox!==null&&Gp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gp)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(uc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,uc),n.x=uc.x,n.y=uc.y,n.z=uc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hx?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Z_.fromBufferAttribute(i.attributes.skinIndex,e),$_.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(cc.copy(t),t.set(0,0,0,0)):(cc.set(t.x,t.y,t.z,1),t.set(0,0,0)),cc.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=$_.getComponent(s);if(o!==0){let a=Z_.getComponent(s);J_.copy(cc).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(J_,o)}}return t.isVector4&&(t.w=cc.w),t.applyMatrix4(this.bindMatrixInverse)}},ol=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},As=class extends In{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Et,u=Et,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Q_=new Ze,Bb=new Ze,Tc=class r{constructor(e=[],t=[]){this.uuid=ss(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Bb;Q_.multiplyMatrices(a,t[s]),Q_.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new As(t,e,e,Ti,wi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(ke("Skeleton: No bone found with UUID:",s),o=new ol),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},tr=class extends _n{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xa=new Ze,ex=new Ze,Th=[],tx=new er,kb=new Ze,hc=new ht,fc=new qn,Jo=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xa),tx.copy(e.boundingBox).applyMatrix4(Xa),this.boundingBox.union(tx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xa),fc.copy(e.boundingSphere).applyMatrix4(Xa),this.boundingSphere.union(fc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(hc.geometry=this.geometry,hc.material=this.material,hc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(n),e.ray.intersectsSphere(fc)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xa),ex.multiplyMatrices(n,Xa),hc.matrixWorld=ex,hc.raycast(e,Th);for(let o=0,a=Th.length;o<a;o++){let l=Th[o];l.instanceId=s,l.object=this,t.push(l)}Th.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(i*this.count),i,this.count,Sf,wi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qo=new qn,zb=new Ae(.5,.5),Ah=new F,fo=class{constructor(e=new kr,t=new kr,n=new kr,i=new kr,s=new kr,o=new kr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xr,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],v=s[12],w=s[13],y=s[14],b=s[15];if(i[0].setComponents(c-o,f-u,g-p,b-v).normalize(),i[1].setComponents(c+o,f+u,g+p,b+v).normalize(),i[2].setComponents(c+a,f+d,g+_,b+w).normalize(),i[3].setComponents(c-a,f-d,g-_,b-w).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,f-h,g-m,b-y).normalize();else if(i[4].setComponents(c-l,f-h,g-m,b-y).normalize(),t===xr)i[5].setComponents(c+l,f+h,g+m,b+y).normalize();else if(t===Ja)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qo)}intersectsSprite(e){qo.center.set(0,0,0);let t=zb.distanceTo(e.center);return qo.radius=.7071067811865476+t,qo.applyMatrix4(e.matrixWorld),this.intersectsSphere(qo)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ah.x=i.normal.x>0?e.max.x:e.min.x,Ah.y=i.normal.y>0?e.max.y:e.min.y,Ah.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ah)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nx=new Ze,qh=class r{constructor(){this.coordinateSystem=xr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];nx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new fo),n[i].setFromProjectionMatrix(nx,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new fo),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var al=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yh=new F,Kh=new F,ix=new Ze,dc=new $o,Eh=new qn,Hp=new F,rx=new F,jo=class extends Xt{constructor(e=new Dn,t=new al){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Yh.fromBufferAttribute(t,i-1),Kh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yh.distanceTo(Kh);e.setAttribute("lineDistance",new Vn(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eh.copy(n.boundingSphere),Eh.applyMatrix4(i),Eh.radius+=s,e.ray.intersectsSphere(Eh)===!1)return;ix.copy(i).invert(),dc.copy(e.ray).applyMatrix4(ix);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=u.getX(_),v=u.getX(_+1),w=Rh(this,e,dc,l,g,v,_);w&&t.push(w)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(f),g=Rh(this,e,dc,l,_,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=Rh(this,e,dc,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Rh(this,e,dc,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Rh(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Yh.fromBufferAttribute(a,i),Kh.fromBufferAttribute(a,s),t.distanceSqToSegment(Yh,Kh,Hp,rx)>n)return;Hp.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Hp);if(!(c<e.near||c>e.far))return{distance:c,point:rx.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var sx=new F,ox=new F,Ac=class extends jo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)sx.fromBufferAttribute(t,i),ox.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sx.distanceTo(ox);e.setAttribute("lineDistance",new Vn(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ec=class extends jo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ll=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ax=new Ze,em=new $o,Ch=new qn,Ph=new F,Rc=class extends Xt{constructor(e=new Dn,t=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ch.copy(n.boundingSphere),Ch.applyMatrix4(i),Ch.radius+=s,e.ray.intersectsSphere(Ch)===!1)return;ax.copy(i).invert(),em.copy(e.ray).applyMatrix4(ax);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,_=f;p<_;p++){let m=c.getX(p);Ph.fromBufferAttribute(d,m),lx(Ph,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,_=f;p<_;p++)Ph.fromBufferAttribute(d,p),lx(Ph,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function lx(r,e,t,n,i,s,o){let a=em.distanceSqToPoint(r);if(a<t){let l=new F;em.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Cc=class extends In{constructor(e=[],t=Us,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qo=class extends In{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zr=class extends In{constructor(e,t,n=ir,i,s,o,a=Et,l=Et,c,u=$r,d=1){if(u!==$r&&u!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pc=class extends zr{constructor(e,t=ir,n=Us,i,s,o=Et,a=Et,l,c=$r){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ic=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},po=class r extends Dn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Vn(c,3)),this.setAttribute("normal",new Vn(u,3)),this.setAttribute("uv",new Vn(d,2));function p(_,m,g,v,w,y,b,S,x,M,P){let E=y/x,D=b/M,O=y/2,N=b/2,z=S/2,H=x+1,Y=M+1,I=0,V=0,B=new F;for(let C=0;C<Y;C++){let oe=C*D-N;for(let fe=0;fe<H;fe++){let Ve=fe*E-O;B[_]=Ve*v,B[m]=oe*w,B[g]=z,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[g]=S>0?1:-1,u.push(B.x,B.y,B.z),d.push(fe/x),d.push(1-C/M),I+=1}}for(let C=0;C<M;C++)for(let oe=0;oe<x;oe++){let fe=h+oe+H*C,Ve=h+oe+H*(C+1),Z=h+(oe+1)+H*(C+1),de=h+(oe+1)+H*C;l.push(fe,Ve,de),l.push(Ve,Z,de),V+=6}a.addGroup(f,V,P),f+=V,h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var nr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new Ae:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],s=[],o=[],a=new F,l=new Ze;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(tt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lc=class extends nr{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zh=class extends Lc{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Um(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var cx=new F,ux=new F,Wp=new Um,Xp=new Um,qp=new Um,$h=class extends nr{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(ux.subVectors(i[0],i[1]).add(i[0]),c=ux);let d=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(cx.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=cx),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Wp.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,_,m),Xp.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,_,m),qp.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Wp.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Xp.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),qp.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Wp.calc(l),Xp.calc(l),qp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hx(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function Vb(r,e){let t=1-r;return t*t*e}function Gb(r,e){return 2*(1-r)*r*e}function Hb(r,e){return r*r*e}function _c(r,e,t,n){return Vb(r,e)+Gb(r,t)+Hb(r,n)}function Wb(r,e){let t=1-r;return t*t*t*e}function Xb(r,e){let t=1-r;return 3*t*t*r*e}function qb(r,e){return 3*(1-r)*r*r*e}function Yb(r,e){return r*r*r*e}function xc(r,e,t,n,i){return Wb(r,e)+Xb(r,t)+qb(r,n)+Yb(r,i)}var Jh=class extends nr{constructor(e=new Ae,t=new Ae,n=new Ae,i=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ae){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xc(e,i.x,s.x,o.x,a.x),xc(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jh=class extends nr{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xc(e,i.x,s.x,o.x,a.x),xc(e,i.y,s.y,o.y,a.y),xc(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qh=class extends nr{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends nr{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ef=class extends nr{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(_c(e,i.x,s.x,o.x),_c(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tf=class extends nr{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(_c(e,i.x,s.x,o.x),_c(e,i.y,s.y,o.y),_c(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nf=class extends nr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(hx(a,l.x,c.x,u.x,d.x),hx(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ae().fromArray(i))}return this}},fx=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:$h,CubicBezierCurve:Jh,CubicBezierCurve3:jh,EllipseCurve:Lc,LineCurve:Qh,LineCurve3:cl,QuadraticBezierCurve:ef,QuadraticBezierCurve3:tf,SplineCurve:nf}),Dc=class extends nr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fx[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new fx[i.type]().fromJSON(i))}return this.cacheLengths=null,this}};var oi=class r extends Dn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let w=0;w<c;w++){let y=w*d-s;p.push(y,-v,0),_.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let w=v+c*g,y=v+c*(g+1),b=v+1+c*(g+1),S=v+1+c*g;f.push(w,y,S),f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Vn(p,3)),this.setAttribute("normal",new Vn(_,3)),this.setAttribute("uv",new Vn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nc=class r extends Dn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new F,h=new F,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],w=g/n,y=o+w*a,b=e*Math.cos(y),S=Math.sqrt(e*e-b*b),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let P=M/t,E=i+P*s;d.x=-S*Math.cos(E),d.y=b,d.z=S*Math.sin(E),p.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(P+x,1-w),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let w=u[g][v+1],y=u[g][v],b=u[g+1][v],S=u[g+1][v+1];(g!==0||o>0)&&f.push(w,y,S),(g!==n-1||l<Math.PI)&&f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Vn(p,3)),this.setAttribute("normal",new Vn(_,3)),this.setAttribute("uv",new Vn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ra(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(dx(i))i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(dx(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ai(r){let e={};for(let t=0;t<r.length;t++){let n=ra(r[t]);for(let i in n)e[i]=n[i]}return e}function dx(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Kb(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Fm(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var rv={clone:ra,merge:ai},Zb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zb,this.fragmentShader=$b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=Kb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rf=class extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yr=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mi=class extends yr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oc=class extends yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=gf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sf=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},of=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function co(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function pc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Jb(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function px(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function jb(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Qr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},af=class extends Qr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jp,endingEnd:Jp}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case jp:s=e,a=2*t-n;break;case Qp:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jp:o=e,l=2*n-t;break;case Qp:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,w=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let b=0;b!==a;++b)s[b]=g*o[u+b]+v*o[c+b]+w*o[l+b]+y*o[d+b];return s}},lf=class extends Qr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},cf=class extends Qr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},uf=class extends Qr{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(i-t),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*h+p*2,v=d[g],w=d[g+1],y=e*h+p*2,b=u[y],S=u[y+1],x=e1(n,t,v,b,i);s[p]=sv(x,_,w,S,m)}return s}};function sv(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Qb(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function e1(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=sv(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Qb(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Fi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),pc(e.settings)&&(n.settings={inTangents:co(e.settings.inTangents,Array),outTangents:co(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case Nh:t=this.InterpolantFactoryMethodSmooth;break;case $p:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Nh;case this.InterpolantFactoryMethodBezier:return $p}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;pc(this.settings)&&(mx(this.settings.inTangents,e),mx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;pc(this.settings)&&(gx(this.settings.inTangents,e),gx(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&rb(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Nh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[h+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,pc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function mx(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function gx(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Ko;var Es=class extends Fi{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Yo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};Uc.prototype.ValueTypeName="color";var Rs=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};Rs.prototype.ValueTypeName="number";var hf=class extends Qr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Qi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Cs=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}};Cs.prototype.ValueTypeName="quaternion";Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Fi{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Yo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};mo.prototype.ValueTypeName="vector";var Fc=class{constructor(e="",t=-1,n=[],i=Wx){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ss(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(n1(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Fi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=Jb(l);l=px(l,1,u),c=px(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Rs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function t1(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rs;case"vector":case"vector2":case"vector3":case"vector4":return mo;case"color":return Uc;case"quaternion":return Cs;case"bool":case"boolean":return Es;case"string":return Ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function n1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t1(r.type);if(r.times===void 0){let n=[],i=[];jb(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),pc(r.settings)&&(t.settings={inTangents:co(r.settings.inTangents,Float32Array),outTangents:co(r.settings.outTangents,Float32Array)}),t}var Zr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(_x(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!_x(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function _x(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ff=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ov=new ff,es=class{constructor(e){this.manager=e!==void 0?e:ov,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};es.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws={},tm=class extends Error{constructor(e,t){super(e),this.response=t}},ul=class extends es{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Zr.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ws[e]!==void 0){ws[e].push({onLoad:t,onProgress:n,onError:i});return}ws[e]=[],ws[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ws[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,_=0,m=new ReadableStream({start(g){v();function v(){d.read().then(({done:w,value:y})=>{if(w)g.close();else{_+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let S=0,x=u.length;S<x;S++){let M=u[S];M.onProgress&&M.onProgress(b)}g.enqueue(y),v()}},w=>{g.error(w)})}}});return new Response(m)}else throw new tm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Zr.add(`file:${e}`,c);let u=ws[e];delete ws[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ws[e];if(u===void 0)throw this.manager.itemError(e),c;delete ws[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qa=new WeakMap,df=class extends es{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Zr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=qa.get(o);d===void 0&&(d=[],qa.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=ja("img");function l(){u(),t&&t(this);let d=qa.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}qa.delete(this),s.manager.itemEnd(e)}function c(d){u(),i&&i(d),Zr.remove(`image:${e}`);let h=qa.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}qa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zr.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Is=class extends es{constructor(e){super(e)}load(e,t,n,i){let s=new In,o=new df(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},go=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Bc=class extends go{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yp=new Ze,xx=new F,vx=new F,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xx.setFromMatrixPosition(e.matrixWorld),t.position.copy(xx),vx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Yp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yp,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Ja||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Yp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ih=new F,Lh=new Qi,Kr=new F,kc=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=xr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ih,Lh,Kr),Kr.x===1&&Kr.y===1&&Kr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ih,Lh,Kr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ih,Lh,Kr),Kr.x===1&&Kr.y===1&&Kr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ih,Lh,Kr.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},lo=new F,yx=new Ae,Sx=new Ae,gn=class extends kc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lo.x,lo.y).multiplyScalar(-e/lo.z),lo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lo.x,lo.y).multiplyScalar(-e/lo.z)}getViewSize(e,t){return this.getViewBounds(e,yx,Sx),t.subVectors(Sx,yx)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nm=class extends hl{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zc=class extends go{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new nm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},im=class extends hl{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends go{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new im}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends kc{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rm=class extends hl{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new rm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Vc=class extends go{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},fl=class extends Dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Kp=new WeakMap,Gc=class extends es{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Zr.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Kp.has(o)===!0?(i&&i(Kp.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zr.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Kp.set(l,c),Zr.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Zr.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ya=-90,Ka=1,dl=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(Ya,Ka,e,t);i.layers=this.layers,this.add(i);let s=new gn(Ya,Ka,e,t);s.layers=this.layers,this.add(s);let o=new gn(Ya,Ka,e,t);o.layers=this.layers,this.add(o);let a=new gn(Ya,Ka,e,t);a.layers=this.layers,this.add(a);let l=new gn(Ya,Ka,e,t);l.layers=this.layers,this.add(l);let c=new gn(Ya,Ka,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===xr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pf=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bm="\\[\\]\\.:\\/",i1=new RegExp("["+Bm+"]","g"),km="[^"+Bm+"]",r1="[^"+Bm.replace("\\.","")+"]",s1=/((?:WC+[\/:])*)/.source.replace("WC",km),o1=/(WCOD+)?/.source.replace("WCOD",r1),a1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",km),l1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",km),c1=new RegExp("^"+s1+o1+a1+l1+"$"),u1=["material","materials","bones","map"],Dh=["__proto__","constructor","prototype"],sm=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i1,"")}static parseTrackName(e){let t=c1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);u1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dh.includes(n)||Dh.includes(t.objectIndex)||Dh.includes(i)||Dh.includes(s)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=sm;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lP=new Float32Array(1);var Xm=class Xm{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Xm.prototype.isMatrix2=!0;var om=Xm;function zm(r,e,t,n){let i=h1(n);switch(t){case Tm:return r*e;case Sf:return r*e/i.components*i.byteLength;case Mf:return r*e/i.components*i.byteLength;case xo:return r*e*2/i.components*i.byteLength;case bf:return r*e*2/i.components*i.byteLength;case Am:return r*e*3/i.components*i.byteLength;case Ti:return r*e*4/i.components*i.byteLength;case wf:return r*e*4/i.components*i.byteLength;case qc:case Yc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Kc:case Zc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Af:case Rf:return Math.max(r,16)*Math.max(e,8)/4;case Tf:case Ef:return Math.max(r,8)*Math.max(e,8)/2;case Cf:case Pf:case Lf:case Df:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case If:case $c:case Nf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Of:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Uf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ff:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Bf:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case kf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case zf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Vf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Gf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Hf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Wf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Xf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case qf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Yf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Kf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Zf:case $f:case Jf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case jf:case Qf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Jc:case ed:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h1(r){switch(r){case $t:case Sm:return{byteLength:1,components:1};case xl:case Mm:case Kn:return{byteLength:2,components:1};case vf:case yf:return{byteLength:2,components:4};case ir:case xf:case wi:return{byteLength:4,components:1};case bm:case wm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rv(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function d1(r){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(r.bindBuffer(u,l),h.length===0)r.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let p=1;p<h.length;p++){let _=h[f],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];r.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var p1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m1=`#ifdef USE_ALPHAHASH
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
#endif`,g1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,F1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",W1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ew=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,sw=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ow=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,hw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,fw=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,gw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_w=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bw=`#if defined( USE_POINTS_UV )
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
#endif`,ww=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Aw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ew=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cw=`#ifdef USE_MORPHTARGETS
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
#endif`,Pw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ow=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uw=`#ifdef USE_NORMALMAP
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
#endif`,Fw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Hw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ww=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$w=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Jw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,jw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,Qw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eT=`#ifdef USE_SKINNING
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
#endif`,tT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nT=`#ifdef USE_SKINNING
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
#endif`,iT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aT=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lT=`#ifdef USE_TRANSMISSION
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
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,hT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,fT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pT=`uniform sampler2D t2D;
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
}`,mT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vT=`#include <common>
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
}`,yT=`#if DEPTH_PACKING == 3200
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
}`,ST=`#define DISTANCE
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
}`,MT=`#define DISTANCE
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
void main() {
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
}`,bT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TT=`uniform float scale;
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
}`,AT=`uniform vec3 diffuse;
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
}`,ET=`#include <common>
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
}`,RT=`uniform vec3 diffuse;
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
}`,CT=`#define LAMBERT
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
}`,PT=`#define LAMBERT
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
#include <envmap_physical_pars_fragment>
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
}`,IT=`#define MATCAP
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
}`,LT=`#define MATCAP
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
}`,DT=`#define NORMAL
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
}`,NT=`#define NORMAL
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
}`,OT=`#define PHONG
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
}`,UT=`#define PHONG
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
#include <envmap_physical_pars_fragment>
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
}`,FT=`#define STANDARD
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
}`,BT=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,kT=`#define TOON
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
}`,zT=`#define TOON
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
}`,VT=`uniform float size;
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
}`,GT=`uniform vec3 diffuse;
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
}`,HT=`#include <common>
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
}`,WT=`uniform vec3 color;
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
	#include <premultiplied_alpha_fragment>
}`,XT=`uniform float rotation;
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
}`,qT=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:p1,alphahash_pars_fragment:m1,alphamap_fragment:g1,alphamap_pars_fragment:_1,alphatest_fragment:x1,alphatest_pars_fragment:v1,aomap_fragment:y1,aomap_pars_fragment:S1,batching_pars_vertex:M1,batching_vertex:b1,begin_vertex:w1,beginnormal_vertex:T1,bsdfs:A1,iridescence_fragment:E1,bumpmap_pars_fragment:R1,clipping_planes_fragment:C1,clipping_planes_pars_fragment:P1,clipping_planes_pars_vertex:I1,clipping_planes_vertex:L1,color_fragment:D1,color_pars_fragment:N1,color_pars_vertex:O1,color_vertex:U1,common:F1,defaultnormal_vertex:B1,displacementmap_pars_vertex:k1,displacementmap_vertex:z1,emissivemap_fragment:V1,emissivemap_pars_fragment:G1,colorspace_fragment:H1,colorspace_pars_fragment:W1,envmap_fragment:X1,envmap_common_pars_fragment:q1,envmap_pars_fragment:Y1,envmap_pars_vertex:K1,envmap_physical_pars_fragment:sw,envmap_vertex:Z1,fog_vertex:$1,fog_pars_vertex:J1,fog_fragment:j1,fog_pars_fragment:Q1,gradientmap_pars_fragment:ew,lightmap_pars_fragment:tw,lights_lambert_fragment:nw,lights_lambert_pars_fragment:iw,lights_pars_begin:rw,lights_toon_fragment:ow,lights_toon_pars_fragment:aw,lights_phong_fragment:lw,lights_phong_pars_fragment:cw,lights_physical_fragment:uw,lights_physical_pars_fragment:hw,lights_fragment_begin:fw,lights_fragment_maps:dw,lights_fragment_end:pw,lightprobes_pars_fragment:mw,logdepthbuf_fragment:gw,logdepthbuf_pars_fragment:_w,logdepthbuf_pars_vertex:xw,logdepthbuf_vertex:vw,map_fragment:yw,map_pars_fragment:Sw,map_particle_fragment:Mw,map_particle_pars_fragment:bw,metalnessmap_fragment:ww,metalnessmap_pars_fragment:Tw,morphinstance_vertex:Aw,morphcolor_vertex:Ew,morphnormal_vertex:Rw,morphtarget_pars_vertex:Cw,morphtarget_vertex:Pw,normal_fragment_begin:Iw,normal_fragment_maps:Lw,normal_pars_fragment:Dw,normal_pars_vertex:Nw,normal_vertex:Ow,normalmap_pars_fragment:Uw,clearcoat_normal_fragment_begin:Fw,clearcoat_normal_fragment_maps:Bw,clearcoat_pars_fragment:kw,iridescence_pars_fragment:zw,opaque_fragment:Vw,packing:Gw,premultiplied_alpha_fragment:Hw,project_vertex:Ww,dithering_fragment:Xw,dithering_pars_fragment:qw,roughnessmap_fragment:Yw,roughnessmap_pars_fragment:Kw,shadowmap_pars_fragment:Zw,shadowmap_pars_vertex:$w,shadowmap_vertex:Jw,shadowmask_pars_fragment:jw,skinbase_vertex:Qw,skinning_pars_vertex:eT,skinning_vertex:tT,skinnormal_vertex:nT,specularmap_fragment:iT,specularmap_pars_fragment:rT,tonemapping_fragment:sT,tonemapping_pars_fragment:oT,transmission_fragment:aT,transmission_pars_fragment:lT,uv_pars_fragment:cT,uv_pars_vertex:uT,uv_vertex:hT,worldpos_vertex:fT,background_vert:dT,background_frag:pT,backgroundCube_vert:mT,backgroundCube_frag:gT,cube_vert:_T,cube_frag:xT,depth_vert:vT,depth_frag:yT,distance_vert:ST,distance_frag:MT,equirect_vert:bT,equirect_frag:wT,linedashed_vert:TT,linedashed_frag:AT,meshbasic_vert:ET,meshbasic_frag:RT,meshlambert_vert:CT,meshlambert_frag:PT,meshmatcap_vert:IT,meshmatcap_frag:LT,meshnormal_vert:DT,meshnormal_frag:NT,meshphong_vert:OT,meshphong_frag:UT,meshphysical_vert:FT,meshphysical_frag:BT,meshtoon_vert:kT,meshtoon_frag:zT,points_vert:VT,points_frag:GT,shadow_vert:HT,shadow_frag:WT,sprite_vert:XT,sprite_frag:qT},iu=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Cc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new po(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:ta});s.uniforms.tEquirect.value=t;let o=new ht(i,s),a=t.minFilter;return t.minFilter===is&&(t.minFilter=Pn),new dl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},rd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dl(1,10,null),this._boxMesh=new ht(new po(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Us||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=lv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=av(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=av(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sd(r,e,t){return new iu(r,{minFilter:is,generateMipmaps:e,type:Kn,colorSpace:vi,depthBuffer:t})}function wl(r,e,t){return new Yn({name:r,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Nn,blending:ta,depthTest:!1,depthWrite:!1})}function av(r){return wl(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lv(r){return wl(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var YT=256,cv=256,KT=512,Km=class{constructor(e){this._cubeMapGenerator=new rd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(eu(6/s),16),YT),a=Math.min(2*o,cv),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sd(o,!1,!1),n.texture.minFilter=Pn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ZT());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Us||e.mapping===_o?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(eu(i),cv),KT);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sd(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ZT(){return wl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Te={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},as={basic:{uniforms:ai([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:ai([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:ai([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:ai([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:ai([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:ai([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:ai([Te.points,Te.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:ai([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:ai([Te.common,Te.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:ai([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:ai([Te.sprite,Te.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:ai([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:ai([Te.lights,Te.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};as.physical={uniforms:ai([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var nd={r:0,b:0,g:0},$T=new Ze,Cv=new $e;Cv.set(-1,0,0,0,1,0,0,0,1);function JT(r,e,t,n,i,s){let o=new Oe(0),a=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function _(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Us||x===_o||x===na||x===Wc)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=e.get(S)}return S}function m(b){let S=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let M=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Km(r)),x.renderTarget=p.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(b){let S=!1,x=_(b);x===null?w(o,a):x&&x.isColor&&(w(x,1),S=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(b,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new ht(new po(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ra(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($T.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cv),c.material.toneMapped=st.getTransfer(x.colorSpace)!==At,(u!==x||d!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new oi(2,2),new Yn({name:"BackgroundMaterial",uniforms:ra(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,S){b.getRGB(nd,Fm(r)),t.buffers.color.setClear(nd.r,nd.g,nd.b,S,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,w(o,a)},render:g,addToRenderList:v,dispose:y}}function jT(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(D,O,N,z,H){let Y=!1,I=d(D,z,N,O);s!==I&&(s=I,c(s.object)),Y=f(D,z,N,H),Y&&p(D,z,N,H),H!==null&&e.update(H,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(D,O,N,z),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function u(D){return r.deleteVertexArray(D)}function d(D,O,N,z){let H=z.wireframe===!0,Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);let I=D.isInstancedMesh===!0?D.id:0,V=Y[I];V===void 0&&(V={},Y[I]=V);let B=V[N.id];B===void 0&&(B={},V[N.id]=B);let C=B[H];return C===void 0&&(C=h(l()),B[H]=C),C}function h(D){let O=[],N=[],z=[];for(let H=0;H<t;H++)O[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:z,object:D,attributes:{},index:null}}function f(D,O,N,z){let H=s.attributes,Y=O.attributes,I=0,V=N.getAttributes();for(let B in V)if(V[B].location>=0){let oe=H[B],fe=Y[B];if(fe===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;I++}return s.attributesNum!==I||s.index!==z}function p(D,O,N,z){let H={},Y=O.attributes,I=0,V=N.getAttributes();for(let B in V)if(V[B].location>=0){let oe=Y[B];oe===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),H[B]=fe,I++}s.attributes=H,s.attributesNum=I,s.index=z}function _(){let D=s.newAttributes;for(let O=0,N=D.length;O<N;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let N=s.newAttributes,z=s.enabledAttributes,H=s.attributeDivisors;N[D]=1,z[D]===0&&(r.enableVertexAttribArray(D),z[D]=1),H[D]!==O&&(r.vertexAttribDivisor(D,O),H[D]=O)}function v(){let D=s.newAttributes,O=s.enabledAttributes;for(let N=0,z=O.length;N<z;N++)O[N]!==D[N]&&(r.disableVertexAttribArray(N),O[N]=0)}function w(D,O,N,z,H,Y,I){I===!0?r.vertexAttribIPointer(D,O,N,H,Y):r.vertexAttribPointer(D,O,N,z,H,Y)}function y(D,O,N,z){_();let H=z.attributes,Y=N.getAttributes(),I=O.defaultAttributeValues;for(let V in Y){let B=Y[V];if(B.location>=0){let C=H[V];if(C===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(C=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(C=D.instanceColor)),C!==void 0){let oe=C.normalized,fe=C.itemSize,Ve=e.get(C);if(Ve===void 0)continue;let Z=Ve.buffer,de=Ve.type,ge=Ve.bytesPerElement,Se=de===r.INT||de===r.UNSIGNED_INT||C.gpuType===xf;if(C.isInterleavedBufferAttribute){let le=C.data,De=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Ct=C.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ce=0;Ce<B.locationSize;Ce++)g(B.location+Ce,le.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ce=0;Ce<B.locationSize;Ce++)m(B.location+Ce);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let Ce=0;Ce<B.locationSize;Ce++)w(B.location+Ce,fe/B.locationSize,de,oe,De*ge,(Ct+fe/B.locationSize*Ce)*ge,Se)}else{if(C.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)g(B.location+le,C.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let le=0;le<B.locationSize;le++)m(B.location+le);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let le=0;le<B.locationSize;le++)w(B.location+le,fe/B.locationSize,de,oe,fe*ge,fe/B.locationSize*le*ge,Se)}}else if(I!==void 0){let oe=I[V];if(oe!==void 0)switch(oe.length){case 2:r.vertexAttrib2fv(B.location,oe);break;case 3:r.vertexAttrib3fv(B.location,oe);break;case 4:r.vertexAttrib4fv(B.location,oe);break;default:r.vertexAttrib1fv(B.location,oe)}}}}v()}function b(){P();for(let D in n){let O=n[D];for(let N in O){let z=O[N];for(let H in z){let Y=z[H];for(let I in Y)u(Y[I].object),delete Y[I];delete z[H]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let N in O){let z=O[N];for(let H in z){let Y=z[H];for(let I in Y)u(Y[I].object),delete Y[I];delete z[H]}}delete n[D.id]}function x(D){for(let O in n){let N=n[O];for(let z in N){let H=N[z];if(H[D.id]===void 0)continue;let Y=H[D.id];for(let I in Y)u(Y[I].object),delete Y[I];delete H[D.id]}}}function M(D){for(let O in n){let N=n[O],z=D.isInstancedMesh===!0?D.id:0,H=N[z];if(H!==void 0){for(let Y in H){let I=H[Y];for(let V in I)u(I[V].object),delete I[V];delete H[Y]}delete N[z],Object.keys(N).length===0&&delete n[O]}}}function P(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function QT(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function eA(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Ti&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==$t&&x!==wi&&!M&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:b,samples:S}}function tA(r){let e=this,t=null,n=0,i=!1,s=!1,o=new kr,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,w=v*4,y=g.clippingState||null;l.value=y,y=u(p,h,w,f);for(let b=0;b!==w;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,y=f;w!==_;++w,y+=4)o.copy(d[w]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var uv=256,nA=3,iA=20,Pv=256,Iv=16,rA=3,sA=new F,oA=new Oe,Ml=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=sA}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(oA));let m=new dl(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uv,eu(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===_o?this._setSize(e.image.length===0?uv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sd(e,!1,!1),n=Math.log2(e)-nA;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aA(),this._integrationMaterial=lA());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Iv);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-rA)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Pv*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cA());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function aA(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lA(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Iv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cA(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function uA(r){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===na||f===Wc)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new iu(p.height);return _.fromEquirectangularTexture(r,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===na||f===Wc,_=f===Us||f===_o;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ml(r)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ml(r)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===na?h.mapping=Us:f===Wc&&(h.mapping=_o),h}function l(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function hA(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vr("WebGLRenderer: "+n+" extension not supported."),i}}}function fA(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],r.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,w=m.count>=65535?il:nl,y=new w(Math.ceil(v/3)*6,1),b=y.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,P=0;M<v;M+=3){let E=x[M+0],D=x[M+1],O=x[M+2];b[P++]=E,b[P++]=D,b[P++]=D,b[P++]=O,b[P++]=O,b[P++]=E}}else{g=m.version;for(let x=0,M=0;x<v;x+=3){let P=x+0,E=x+1,D=x+2;b[M++]=P,b[M++]=E,b[M++]=E,b[M++]=D,b[M++]=D,b[M++]=P}}y.version=g;let S=s.get(p);S&&e.remove(S),s.set(p,y)}function h(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function dA(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function pA(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mA(r,e,t){let n=new WeakMap,i=new gt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let y=a.attributes.position.count*w,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*d),x=new ho(S,y,b,d);x.type=wi,x.needsUpdate=!0;let M=w*4;for(let E=0;E<d;E++){let D=m[E],O=g[E],N=v[E],z=y*b*4*E;for(let H=0;H<D.count;H++){let Y=H*M;f===!0&&(i.fromBufferAttribute(D,H),S[z+Y+0]=i.x,S[z+Y+1]=i.y,S[z+Y+2]=i.z,S[z+Y+3]=0),p===!0&&(i.fromBufferAttribute(O,H),S[z+Y+4]=i.x,S[z+Y+5]=i.y,S[z+Y+6]=i.z,S[z+Y+7]=0),_===!0&&(i.fromBufferAttribute(N,H),S[z+Y+8]=i.x,S[z+Y+9]=i.y,S[z+Y+10]=i.z,S[z+Y+11]=N.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new Ae(y,b)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function gA(r,e,t,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var _A={[dm]:"LINEAR_TONE_MAPPING",[pm]:"REINHARD_TONE_MAPPING",[mm]:"CINEON_TONE_MAPPING",[gm]:"ACES_FILMIC_TONE_MAPPING",[xm]:"AGX_TONE_MAPPING",[vm]:"NEUTRAL_TONE_MAPPING",[_m]:"CUSTOM_TONE_MAPPING"};function xA(r,e,t,n,i,s){let o=new Ln(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Dn;u.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vn([0,2,0,0,2,0],2));let d=new rf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ht(u,d),f=new Ds(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,w=[],y=!1,b=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<w.length;M++){let P=w[M];P.setSize&&P.setSize(S,x)}},this.setEffects=function(S){w=S,y=w.length>0&&w[0].isRenderPass===!0;let x=o.width,M=o.height;w.length>0&&a===null&&(a=new Ln(x,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(x,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&w.some(E=>E.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new zr(x,M),s===!0&&(c.format=rs,c.type=ia)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let E=0;E<w.length;E++){let D=w[E];D.setSize&&D.setSize(x,M),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===ns&&w.length===0)return!1;if(v=x,x!==null){let M=x.width,P=x.height;(o.width!==M||o.height!==P)&&this.setSize(M,P)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ns,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),M=(x-b)/1e3;b=x;let P=o,E=a;for(let D=0;D<w.length;D++){let O=w[D];O.enabled!==!1&&(O.render(S,E,P,M),O.needsSwap!==!1&&(P=E,E=E===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,d.defines={},st.getTransfer(p)===At&&(d.defines.SRGB_TRANSFER="");let D=_A[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(v),S.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Lv=new In,Dv=new zr(1,1),Nv=new Pc(1),Ov=new ho,Uv=new Xh,Fv=new Cc,hv=[],fv=[],dv=new Float32Array(16),pv=new Float32Array(9),mv=new Float32Array(4);function Tl(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=hv[i];if(s===void 0&&(s=new Float32Array(i),hv[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function On(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Un(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function od(r,e){let t=fv[e];t===void 0&&(t=new Int32Array(e),fv[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function vA(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function yA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;r.uniform2fv(this.addr,e),Un(t,e)}}function SA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;r.uniform3fv(this.addr,e),Un(t,e)}}function MA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;r.uniform4fv(this.addr,e),Un(t,e)}}function bA(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(On(t,n))return;mv.set(n),r.uniformMatrix2fv(this.addr,!1,mv),Un(t,n)}}function wA(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(On(t,n))return;pv.set(n),r.uniformMatrix3fv(this.addr,!1,pv),Un(t,n)}}function TA(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(On(t,n))return;dv.set(n),r.uniformMatrix4fv(this.addr,!1,dv),Un(t,n)}}function AA(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function EA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;r.uniform2iv(this.addr,e),Un(t,e)}}function RA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;r.uniform3iv(this.addr,e),Un(t,e)}}function CA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;r.uniform4iv(this.addr,e),Un(t,e)}}function PA(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function IA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;r.uniform2uiv(this.addr,e),Un(t,e)}}function LA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;r.uniform3uiv(this.addr,e),Un(t,e)}}function DA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;r.uniform4uiv(this.addr,e),Un(t,e)}}function ad(r){return r.version===0&&(r.compareFunction=Pm,r.needsUpdate=!0),r}function NA(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=ad(Dv):s=Lv,t.setTexture2D(e||s,i)}function OA(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Uv,i)}function UA(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=ad(Nv):s=Fv,t.setTextureCube(e||s,i)}function FA(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ov,i)}function BA(r){switch(r){case 5126:return vA;case 35664:return yA;case 35665:return SA;case 35666:return MA;case 35674:return bA;case 35675:return wA;case 35676:return TA;case 5124:case 35670:return AA;case 35667:case 35671:return EA;case 35668:case 35672:return RA;case 35669:case 35673:return CA;case 5125:return PA;case 36294:return IA;case 36295:return LA;case 36296:return DA;case 35678:case 36198:case 36298:case 36306:case 35682:return NA;case 35679:case 36299:case 36307:return OA;case 35680:case 36300:case 36308:case 36293:return UA;case 36289:case 36303:case 36311:case 36292:return FA}}function kA(r,e){r.uniform1fv(this.addr,e)}function zA(r,e){let t=Tl(e,this.size,2);r.uniform2fv(this.addr,t)}function VA(r,e){let t=Tl(e,this.size,3);r.uniform3fv(this.addr,t)}function GA(r,e){let t=Tl(e,this.size,4);r.uniform4fv(this.addr,t)}function HA(r,e){let t=Tl(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function WA(r,e){let t=Tl(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function XA(r,e){let t=Tl(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function qA(r,e){r.uniform1iv(this.addr,e)}function YA(r,e){r.uniform2iv(this.addr,e)}function KA(r,e){r.uniform3iv(this.addr,e)}function ZA(r,e){r.uniform4iv(this.addr,e)}function $A(r,e){r.uniform1uiv(this.addr,e)}function JA(r,e){r.uniform2uiv(this.addr,e)}function jA(r,e){r.uniform3uiv(this.addr,e)}function QA(r,e){r.uniform4uiv(this.addr,e)}function eE(r,e,t){let n=this.cache,i=e.length,s=od(t,i);On(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=ad(Dv):o=Lv;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function tE(r,e,t){let n=this.cache,i=e.length,s=od(t,i);On(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Uv,s[o])}function nE(r,e,t){let n=this.cache,i=e.length,s=od(t,i);On(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=ad(Nv):o=Fv;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function iE(r,e,t){let n=this.cache,i=e.length,s=od(t,i);On(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ov,s[o])}function rE(r){switch(r){case 5126:return kA;case 35664:return zA;case 35665:return VA;case 35666:return GA;case 35674:return HA;case 35675:return WA;case 35676:return XA;case 5124:case 35670:return qA;case 35667:case 35671:return YA;case 35668:case 35672:return KA;case 35669:case 35673:return ZA;case 5125:return $A;case 36294:return JA;case 36295:return jA;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return eE;case 35679:case 36299:case 36307:return tE;case 35680:case 36300:case 36308:case 36293:return nE;case 36289:case 36303:case 36311:case 36292:return iE}}var Zm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=BA(t.type)}},$m=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rE(t.type)}},Jm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},qm=/(\w+)(\])?(\[|\.)?/g;function gv(r,e){r.seq.push(e),r.map[e.id]=e}function sE(r,e,t){let n=r.name,i=n.length;for(qm.lastIndex=0;;){let s=qm.exec(n),o=qm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){gv(t,c===void 0?new Zm(a,r,e):new $m(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Jm(a),gv(t,d)),t=d}}}var Sl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sE(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function _v(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var oE=37297,aE=0;function lE(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var xv=new $e;function cE(r){st._getMatrix(xv,st.workingColorSpace,r);let e=`mat3( ${xv.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case vc:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function vv(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+lE(r.getShaderSource(e),a)}else return s}function uE(r,e){let t=cE(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hE={[dm]:"Linear",[pm]:"Reinhard",[mm]:"Cineon",[gm]:"ACESFilmic",[xm]:"AgX",[vm]:"Neutral",[_m]:"Custom"};function fE(r,e){let t=hE[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var id=new F;function dE(){st.getLuminanceCoefficients(id);let r=id.x.toFixed(4),e=id.y.toFixed(4),t=id.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pE(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nu).join(`
`)}function mE(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gE(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function nu(r){return r!==""}function yv(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _E=/^[ \t]*#include +<([\w\d./]+)>/gm;function jm(r){return r.replace(_E,xE)}function xE(r,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jm(t)}var vE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mv(r){return r.replace(vE,yE)}function yE(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function bv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var SE={[ea]:"SHADOWMAP_TYPE_PCF",[pl]:"SHADOWMAP_TYPE_VSM"};function ME(r){return SE[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bE={[_o]:"ENVMAP_MODE_REFRACTION"};function wE(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":bE[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var TE={[gf]:"ENVMAP_BLENDING_MULTIPLY",[Vx]:"ENVMAP_BLENDING_MIX",[Gx]:"ENVMAP_BLENDING_ADD"};function AE(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":TE[r.combine]||"ENVMAP_BLENDING_NONE"}function EE(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ME(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wE(t),d=AE(t),h=pE(t),f=mE(s),p=i.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nu).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nu).join(`
`),m.length>0&&(m+=`
`)):(_=[bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nu).join(`
`),m=[bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?nt.tonemapping_pars_fragment:"",t.toneMapping!==ns?fE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,uE("linearToOutputTexel",t.outputColorSpace),dE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nu).join(`
`)),o=jm(o),o=yv(o,t),o=Sv(o,t),a=jm(a),a=yv(a,t),a=Sv(a,t),o=Mv(o),a=Mv(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Lm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,w=g+m+a,y=_v(i,i.VERTEX_SHADER,v),b=_v(i,i.FRAGMENT_SHADER,w);i.attachShader(p,y),i.attachShader(p,b),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(E){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(y)||"",N=i.getShaderInfoLog(b)||"",z=D.trim(),H=O.trim(),Y=N.trim(),I=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(I=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,b);else{let B=vv(i,y,"vertex"),C=vv(i,b,"fragment");We("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+B+`
`+C)}else z!==""?ke("WebGLProgram: Program Info Log:",z):(H===""||Y==="")&&(V=!1);V&&(E.diagnostics={runnable:I,programLog:z,vertexShader:{log:H,prefix:_},fragmentShader:{log:Y,prefix:m}})}i.deleteShader(y),i.deleteShader(b),x=new Sl(i,p),M=gE(i,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,oE)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aE++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var RE=0,Qm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eg(e),t.set(e,n)),n}},eg=class{constructor(e){this.id=RE++,this.code=e,this.usedTimes=0}};function CE(r){return r===xo||r===$c||r===Jc}function PE(r,e,t,n,i,s){let o=new Sc,a=new Qm,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,P,E,D,O){let N=E.fog,z=D.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||H,Y),V=h[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let C=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,oe=C!==void 0?C.length:0,fe=0;z.morphAttributes.position!==void 0&&(fe=1),z.morphAttributes.normal!==void 0&&(fe=2),z.morphAttributes.color!==void 0&&(fe=3);let Ve,Z,de,ge;if(V){let ee=as[V];Ve=ee.vertexShader,Z=ee.fragmentShader}else{Ve=x.vertexShader,Z=x.fragmentShader;let ee=a.getVertexShaderStage(x),ye=a.getFragmentShaderStage(x);a.update(x,ee,ye),de=ee.id,ge=ye.id}let Se=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),De=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,Ce=!!x.map,Je=!!x.matcap,Fe=!!I,Be=Fe&&I.isPMREMTexture===!0,St=!!x.aoMap,dt=!!x.lightMap,$=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,pn=!!x.displacementMap,Bt=!!x.emissiveMap,pt=!!x.metalnessMap,sn=!!x.roughnessMap,mn=x.anisotropy>0,k=x.clearcoat>0,bt=x.diffuseRoughness>0,xt=x.dispersion>0,Ke=x.retroreflectivity>0,pe=x.iridescence>0,Mt=x.sheen>0,Ue=x.transmission>0,Ge=mn&&!!x.anisotropyMap,R=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,G=k&&!!x.clearcoatRoughnessMap,re=bt&&!!x.diffuseRoughnessMap,te=pe&&!!x.iridescenceMap,me=pe&&!!x.iridescenceThicknessMap,xe=Mt&&!!x.sheenColorMap,X=Mt&&!!x.sheenRoughnessMap,j=!!x.specularMap,he=!!x.specularColorMap,we=!!x.specularIntensityMap,L=Ue&&!!x.transmissionMap,J=Ue&&!!x.thicknessMap,se=!!x.gradientMap,ce=!!x.alphaMap,ve=x.alphaTest>0,ne=!!x.alphaHash,ue=!!x.extensions,Q=ns;x.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Q=r.toneMapping);let ie=Be?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,ae={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Ve,fragmentShader:Z,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:De,instancingColor:De&&D.instanceColor!==null,instancingMorph:De&&D.morphTexture!==null,outputColorSpace:Se===null?r.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:Je,envMap:Fe,envMapMode:Fe&&I.mapping,envMapPMREM:Be,envMapMaxLod:Be?ie.length-1:null,envMapSize:Be?ie[0].width:null,aoMap:St,lightMap:dt,bumpMap:$,normalMap:ct,displacementMap:pn,emissiveMap:Bt,normalMapObjectSpace:ct&&x.normalMapType===qx,normalMapTangentSpace:ct&&x.normalMapType===Qc,packedNormalMap:ct&&x.normalMapType===Qc&&CE(x.normalMap.format),metalnessMap:pt,roughnessMap:sn,anisotropy:mn,anisotropyMap:Ge,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:bt,diffuseRoughnessMap:re,dispersion:xt,retroreflection:Ke,iridescence:pe,iridescenceMap:te,iridescenceThicknessMap:me,sheen:Mt,sheenColorMap:xe,sheenRoughnessMap:X,specularMap:j,specularColorMap:he,specularIntensityMap:we,transmission:Ue,transmissionMap:L,thicknessMap:J,gradientMap:se,opaque:x.transparent===!1&&x.blending===ml&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:ne,combine:x.combine,mapUv:Ce&&f(x.map.channel),aoMapUv:St&&f(x.aoMap.channel),lightMapUv:dt&&f(x.lightMap.channel),bumpMapUv:$&&f(x.bumpMap.channel),normalMapUv:ct&&f(x.normalMap.channel),displacementMapUv:pn&&f(x.displacementMap.channel),emissiveMapUv:Bt&&f(x.emissiveMap.channel),metalnessMapUv:pt&&f(x.metalnessMap.channel),roughnessMapUv:sn&&f(x.roughnessMap.channel),anisotropyMapUv:Ge&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:he&&f(x.specularColorMap.channel),specularIntensityMapUv:we&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ce&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ct||mn),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Ce||ce),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ee=>ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Q,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bi,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ue&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&x.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=h[x.type],P;if(M){let E=as[M];P=rv.clone(E.uniforms)}else P=x.uniforms;return P}function w(x,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new EE(r,M,x,i),c.push(P),u.set(M,P)),P}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function IE(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function LE(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function wv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Tv(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,_,m,g){let v=r[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},r[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let w=a(h,f,p,_,m,g);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):t.push(w)}function c(h,f,p,_,m,g){let v=a(h,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||LE),n.length>1&&n.sort(f||wv),i.length>1&&i.sort(f||wv)}function d(){for(let h=e,f=r.length;h<f;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function DE(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Tv,r.set(n,[o])):i>=s.length?(o=new Tv,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function NE(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Oe};break;case"SpotLight":t={position:new F,direction:new F,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new F,halfWidth:new F,halfHeight:new F};break}return r[e.id]=t,t}}}function OE(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var UE=0;function FE(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function BE(r){let e=new NE,t=OE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,s=new Ze,o=new Ze;function a(c){let u=0,d=0,h=0,f=0,p=0,_=0,m=0,g=0,v=0,w=0,y=0,b=0,S=0,x=0,M=0,P=0;c.sort(FE);for(let D=0,O=c.length;D<O;D++){let N=c[D],z=N.color,H=N.intensity,Y=N.distance,I=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xo?I=N.shadow.map.texture:I=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=z.r*H,d+=z.g*H,h+=z.b*H;else if(N.isSunLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,C=t.get(N);C.shadowIntensity=B.intensity,C.shadowBias=B.bias,C.shadowNormalBias=B.normalBias,C.shadowRadius=B.radius,C.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=C,n.sunShadowMap[p]=I;let oe=B.getViewportCount();for(let fe=0;fe<oe;fe++)n.sunShadowMatrix[_+fe]=B.getMatrix(fe),n.sunShadowCascade[_+fe]=B._cascadeData[fe];_+=oe,p++}n.sun[f]=V,f++}else if(N.isDirectionalLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,C=t.get(N);C.shadowIntensity=B.intensity,C.shadowBias=B.bias,C.shadowNormalBias=B.normalBias,C.shadowRadius=B.radius,C.shadowMapSize=B.mapSize,n.directionalShadow[m]=C,n.directionalShadowMap[m]=I,n.directionalShadowMatrix[m]=N.shadow.matrix,b++}n.directional[m]=V,m++}else if(N.isSpotLight){let V=e.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(z).multiplyScalar(H),V.distance=Y,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,n.spot[v]=V;let B=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,B.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[v]=B.matrix,N.castShadow){let C=t.get(N);C.shadowIntensity=B.intensity,C.shadowBias=B.bias,C.shadowNormalBias=B.normalBias,C.shadowRadius=B.radius,C.shadowMapSize=B.mapSize,n.spotShadow[v]=C,n.spotShadowMap[v]=I,x++}v++}else if(N.isRectAreaLight){let V=e.get(N);V.color.copy(z).multiplyScalar(H),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=V,w++}else if(N.isPointLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let B=N.shadow,C=t.get(N);C.shadowIntensity=B.intensity,C.shadowBias=B.bias,C.shadowNormalBias=B.normalBias,C.shadowRadius=B.radius,C.shadowMapSize=B.mapSize,C.shadowCameraNear=B.camera.near,C.shadowCameraFar=B.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=V,g++}else if(N.isHemisphereLight){let V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(H),V.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[y]=V,y++}}w>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==w||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==b||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=w,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=b,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=M,n.version=UE++)}function l(c,u){let d=0,h=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),h++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Av(r){let e=new BE(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kE(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new Av(r),e.set(i,[a])):s>=o.length?(a=new Av(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VE=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,GE=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],HE=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ev=new Ze,tu=new F,Ym=new F;function WE(r,e,t){let n=new fo,i=new Ae,s=new Ae,o=new gt,a=new sf,l=new of,c={},u=t.maxTextureSize,d={[Sr]:Nn,[Nn]:Sr,[bi]:bi},h=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:zE,fragmentShader:VE}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Dn;p.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ht(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let g=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===wx&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let P=r.getRenderTarget(),E=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),O=r.state;O.setBlending(ta),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=S.length;z<H;z++){let Y=S[z],I=Y.shadow;if(I===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let V=I.getFrameExtents();i.multiply(V),s.copy(I.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/V.x),i.x=s.x*V.x,I.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/V.y),i.y=s.y*V.y,I.mapSize.y=s.y));let B=r.state.buffers.depth.getReversed();if(I.camera._reversedDepth=B,I.map===null||N===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===pl){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Ln(i.x,i.y,{format:xo,type:Kn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),I.map.texture.name=Y.name+".shadowMap",I.map.depthTexture=new zr(i.x,i.y,wi),I.map.depthTexture.name=Y.name+".shadowMapDepth",I.map.depthTexture.format=$r,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Et,I.map.depthTexture.magFilter=Et}else Y.isPointLight?(I.map=new iu(i.x),I.map.depthTexture=new Pc(i.x,ir)):(I.map=new Ln(i.x,i.y),I.map.depthTexture=new zr(i.x,i.y,ir)),I.map.depthTexture.name=Y.name+".shadowMap",I.map.depthTexture.format=$r,this.type===ea?(I.map.depthTexture.compareFunction=B?Cm:Rm,I.map.depthTexture.minFilter=Pn,I.map.depthTexture.magFilter=Pn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Et,I.map.depthTexture.magFilter=Et);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==i.x||I.map.height!==i.y)&&I.map.setSize(i.x,i.y);let C=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();Y.isPointLight!==!0&&I.updateMatrices(Y,M);let oe=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:M.layers;for(let fe=0;fe<C;fe++){let Ve=I.getCamera(fe);if(Y.isPointLight){let Z=I.camera,de=I.matrix,ge=Y.distance||Z.far;ge!==Z.far&&(Z.far=ge,Z.updateProjectionMatrix()),tu.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(tu),Ym.copy(Z.position),Ym.add(GE[fe]),Z.up.copy(HE[fe]),Z.lookAt(Ym),Z.updateMatrixWorld(),de.makeTranslation(-tu.x,-tu.y,-tu.z),Ev.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Ev,Z.coordinateSystem,Z.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)r.setRenderTarget(I.map,fe),r.clear();else{fe===0&&(r.setRenderTarget(I.map),r.clear());let Z=I.getViewport(fe);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),O.viewport(o)}n=I.getFrustum(fe),y(x,M,Ve,Y,oe,this.type)}I.isPointLightShadow!==!0&&this.type===pl&&v(I,M),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(P,E,D)};function v(S,x){let M=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ln(i.x,i.y,{format:xo,type:Kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(x,null,M,h,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(x,null,M,f,_,null)}function w(S,x,M,P){let E=null,D=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)E=D;else if(E=M.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=E.uuid,N=x.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let H=z[N];H===void 0&&(H=E.clone(),z[N]=H,x.addEventListener("dispose",b)),E=H}if(E.visible=x.visible,E.wireframe=x.wireframe,P===pl?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=r.properties.get(E);O.light=M}return E}function y(S,x,M,P,E,D){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===pl)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let z=e.update(S),H=S.material;if(Array.isArray(H)){let Y=z.groups;for(let I=0,V=Y.length;I<V;I++){let B=Y[I],C=H[B.materialIndex];if(C&&C.visible){let oe=w(S,C,P,D);S.onBeforeShadow(r,S,x,M,z,oe,B),r.renderBufferDirect(M,null,z,oe,S,B),S.onAfterShadow(r,S,x,M,z,oe,B)}}}else if(H.visible){let Y=w(S,H,P,D);S.onBeforeShadow(r,S,x,M,z,Y,null),r.renderBufferDirect(M,null,z,Y,S,null),S.onAfterShadow(r,S,x,M,z,Y,null)}}let N=S.children;for(let z=0,H=N.length;z<H;z++)y(N[z],x,M,P,E,D)}function b(S){S.target.removeEventListener("dispose",b);for(let M in c){let P=c[M],E=S.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function XE(r,e){function t(){let L=!1,J=new gt,se=null,ce=new gt(0,0,0,0);return{setMask:function(ve){se!==ve&&!L&&(r.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){L=ve},setClear:function(ve,ne,ue,Q,ie){ie===!0&&(ve*=Q,ne*=Q,ue*=Q),J.set(ve,ne,ue,Q),ce.equals(J)===!1&&(r.clearColor(ve,ne,ue,Q),ce.copy(J))},reset:function(){L=!1,se=null,ce.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,se=null,ce=null,ve=null;return{setReversed:function(ne){if(J!==ne){let ue=e.get("EXT_clip_control");ne?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),J=ne;let Q=ve;ve=null,this.setClear(Q)}},getReversed:function(){return J},setTest:function(ne){ne?le(r.DEPTH_TEST):De(r.DEPTH_TEST)},setMask:function(ne){se!==ne&&!L&&(r.depthMask(ne),se=ne)},setFunc:function(ne){if(J&&(ne=nv[ne]),ce!==ne){switch(ne){case Uh:r.depthFunc(r.NEVER);break;case Fh:r.depthFunc(r.ALWAYS);break;case Bh:r.depthFunc(r.LESS);break;case $a:r.depthFunc(r.LEQUAL);break;case kh:r.depthFunc(r.EQUAL);break;case zh:r.depthFunc(r.GEQUAL);break;case Vh:r.depthFunc(r.GREATER);break;case Gh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ce=ne}},setLocked:function(ne){L=ne},setClear:function(ne){ve!==ne&&(ve=ne,J&&(ne=1-ne),r.clearDepth(ne))},reset:function(){L=!1,se=null,ce=null,ve=null,J=!1}}}function i(){let L=!1,J=null,se=null,ce=null,ve=null,ne=null,ue=null,Q=null,ie=null;return{setTest:function(ae){L||(ae?le(r.STENCIL_TEST):De(r.STENCIL_TEST))},setMask:function(ae){J!==ae&&!L&&(r.stencilMask(ae),J=ae)},setFunc:function(ae,ee,ye){(se!==ae||ce!==ee||ve!==ye)&&(r.stencilFunc(ae,ee,ye),se=ae,ce=ee,ve=ye)},setOp:function(ae,ee,ye){(ne!==ae||ue!==ee||Q!==ye)&&(r.stencilOp(ae,ee,ye),ne=ae,ue=ee,Q=ye)},setLocked:function(ae){L=ae},setClear:function(ae){ie!==ae&&(r.clearStencil(ae),ie=ae)},reset:function(){L=!1,J=null,se=null,ce=null,ve=null,ne=null,ue=null,Q=null,ie=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,w=null,y=null,b=null,S=null,x=null,M=new Oe(0,0,0),P=0,E=!1,D=null,O=null,N=null,z=null,H=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,V=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=V>=2);let C=null,oe={},fe=r.getParameter(r.SCISSOR_BOX),Ve=r.getParameter(r.VIEWPORT),Z=new gt().fromArray(fe),de=new gt().fromArray(Ve);function ge(L,J,se,ce){let ve=new Uint8Array(4),ne=r.createTexture();r.bindTexture(L,ne),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ue=0;ue<se;ue++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(J,0,r.RGBA,1,1,ce,0,r.RGBA,r.UNSIGNED_BYTE,ve):r.texImage2D(J+ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ve);return ne}let Se={};Se[r.TEXTURE_2D]=ge(r.TEXTURE_2D,r.TEXTURE_2D,1),Se[r.TEXTURE_CUBE_MAP]=ge(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[r.TEXTURE_2D_ARRAY]=ge(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Se[r.TEXTURE_3D]=ge(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(r.DEPTH_TEST),o.setFunc($a),ct(!1),pn(am),le(r.CULL_FACE),dt(ta);function le(L){u[L]!==!0&&(r.enable(L),u[L]=!0)}function De(L){u[L]!==!1&&(r.disable(L),u[L]=!1)}function Ct(L,J){return L===r.FRAMEBUFFER?h[r.DRAW_FRAMEBUFFER]===J&&h[r.READ_FRAMEBUFFER]===J?!1:(r.bindFramebuffer(r.FRAMEBUFFER,J),h[r.DRAW_FRAMEBUFFER]=J,h[r.READ_FRAMEBUFFER]=J,!0):h[L]===J?!1:(r.bindFramebuffer(L,J),h[L]=J,!0)}function Ce(L){return L===r.FRAMEBUFFER&&(L=r.DRAW_FRAMEBUFFER),h[L]||null}function Je(L,J){let se=p,ce=!1;if(L){se=f.get(J),se===void 0&&(se=[],f.set(J,se));let ve=L.textures;if(se.length!==ve.length||se[0]!==r.COLOR_ATTACHMENT0){for(let ne=0,ue=ve.length;ne<ue;ne++)se[ne]=r.COLOR_ATTACHMENT0+ne;se.length=ve.length,ce=!0}}else se[0]!==r.BACK&&(se[0]=r.BACK,ce=!0);ce&&r.drawBuffers(se)}function Fe(L){return _!==L?(r.useProgram(L),_=L,!0):!1}let Be={[ts]:r.FUNC_ADD,[Tx]:r.FUNC_SUBTRACT,[Ax]:r.FUNC_REVERSE_SUBTRACT};Be[Ex]=r.MIN,Be[Rx]=r.MAX;let St={[Cx]:r.ZERO,[gl]:r.ONE,[Px]:r.SRC_COLOR,[hm]:r.SRC_ALPHA,[Ux]:r.SRC_ALPHA_SATURATE,[Nx]:r.DST_COLOR,[Lx]:r.DST_ALPHA,[Ix]:r.ONE_MINUS_SRC_COLOR,[fm]:r.ONE_MINUS_SRC_ALPHA,[Ox]:r.ONE_MINUS_DST_COLOR,[Dx]:r.ONE_MINUS_DST_ALPHA,[Fx]:r.CONSTANT_COLOR,[Bx]:r.ONE_MINUS_CONSTANT_COLOR,[kx]:r.CONSTANT_ALPHA,[zx]:r.ONE_MINUS_CONSTANT_ALPHA};function dt(L,J,se,ce,ve,ne,ue,Q,ie,ae){if(L===ta){m===!0&&(De(r.BLEND),m=!1);return}if(m===!1&&(le(r.BLEND),m=!0),L!==Hc){if(L!==g||ae!==E){if((v!==ts||b!==ts)&&(r.blendEquation(r.FUNC_ADD),v=ts,b=ts),ae)switch(L){case ml:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case lm:r.blendFunc(r.ONE,r.ONE);break;case cm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case um:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:We("WebGLState: Invalid blending: ",L);break}else switch(L){case ml:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case lm:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case cm:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case um:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",L);break}w=null,y=null,S=null,x=null,M.set(0,0,0),P=0,g=L,E=ae}return}ve=ve||J,ne=ne||se,ue=ue||ce,(J!==v||ve!==b)&&(r.blendEquationSeparate(Be[J],Be[ve]),v=J,b=ve),(se!==w||ce!==y||ne!==S||ue!==x)&&(r.blendFuncSeparate(St[se],St[ce],St[ne],St[ue]),w=se,y=ce,S=ne,x=ue),(Q.equals(M)===!1||ie!==P)&&(r.blendColor(Q.r,Q.g,Q.b,ie),M.copy(Q),P=ie),g=L,E=!1}function $(L,J){L.side===bi?De(r.CULL_FACE):le(r.CULL_FACE);let se=L.side===Nn;J&&(se=!se),ct(se),L.blending===ml&&L.transparent===!1?dt(ta):dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let ce=L.stencilWrite;a.setTest(ce),ce&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):De(r.SAMPLE_ALPHA_TO_COVERAGE)}function ct(L){D!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),D=L)}function pn(L){L!==Mx?(le(r.CULL_FACE),L!==O&&(L===am?r.cullFace(r.BACK):L===bx?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):De(r.CULL_FACE),O=L}function Bt(L){L!==N&&(I&&r.lineWidth(L),N=L)}function pt(L,J,se){L?(le(r.POLYGON_OFFSET_FILL),(z!==J||H!==se)&&(z=J,H=se,o.getReversed()&&(J=-J,se=-se),r.polygonOffset(J,se))):De(r.POLYGON_OFFSET_FILL)}function sn(L){L?le(r.SCISSOR_TEST):De(r.SCISSOR_TEST)}function mn(L){L===void 0&&(L=r.TEXTURE0+Y-1),C!==L&&(r.activeTexture(L),C=L)}function k(L,J,se){se===void 0&&(C===null?se=r.TEXTURE0+Y-1:se=C);let ce=oe[se];ce===void 0&&(ce={type:void 0,texture:void 0},oe[se]=ce),(ce.type!==L||ce.texture!==J)&&(C!==se&&(r.activeTexture(se),C=se),r.bindTexture(L,J||Se[L]),ce.type=L,ce.texture=J)}function bt(){let L=oe[C];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function xt(){try{r.compressedTexImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function Ke(){try{r.compressedTexImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function pe(){try{r.texSubImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function Mt(){try{r.texSubImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function Ue(){try{r.compressedTexSubImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function Ge(){try{r.compressedTexSubImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function R(){try{r.texStorage2D(...arguments)}catch(L){We("WebGLState:",L)}}function T(){try{r.texStorage3D(...arguments)}catch(L){We("WebGLState:",L)}}function G(){try{r.texImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function re(){try{r.texImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function te(L){return d[L]!==void 0?d[L]:r.getParameter(L)}function me(L,J){d[L]!==J&&(r.pixelStorei(L,J),d[L]=J)}function xe(L){Z.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function X(L){de.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),de.copy(L))}function j(L,J){let se=c.get(J);se===void 0&&(se=new WeakMap,c.set(J,se));let ce=se.get(L);ce===void 0&&(ce=r.getUniformBlockIndex(J,L.name),r.uniformBlockBinding(J,ce,ce),se.set(L,ce))}function he(L,J,se){let ve=c.get(J).get(L);l[ve]!==se&&(r.bindBufferBase(r.UNIFORM_BUFFER,ve,se),l[ve]=se)}function we(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},C=null,oe={},h={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,w=null,y=null,b=null,S=null,x=null,M=new Oe(0,0,0),P=0,E=!1,D=null,O=null,N=null,z=null,H=null,Z.set(0,0,r.canvas.width,r.canvas.height),de.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:De,bindFramebuffer:Ct,getBoundFramebuffer:Ce,drawBuffers:Je,useProgram:Fe,setBlending:dt,setMaterial:$,setFlipSided:ct,setCullFace:pn,setLineWidth:Bt,setPolygonOffset:pt,setScissorTest:sn,activeTexture:mn,bindTexture:k,unbindTexture:bt,compressedTexImage2D:xt,compressedTexImage3D:Ke,texImage2D:G,texImage3D:re,pixelStorei:me,getParameter:te,updateUBOMapping:j,uniformBlockBinding:he,texStorage2D:R,texStorage3D:T,texSubImage2D:pe,texSubImage3D:Mt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ge,scissor:xe,viewport:X,reset:we}}function qE(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):ja("canvas")}function v(R,T,G){let re=1,te=Ge(R);if((te.width>G||te.height>G)&&(re=G/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(re*te.width),xe=Math.floor(re*te.height);h===void 0&&(h=g(me,xe));let X=T?g(me,xe):h;return X.width=me,X.height=xe,X.getContext("2d").drawImage(R,0,0,me,xe),ke("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+me+"x"+xe+")."),X}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function w(R){return R.type===wi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){r.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(R,T,G,re,te,me=!1){if(R!==null){if(r[R]!==void 0)return r[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;re&&(xe=e.get("EXT_texture_norm16"),xe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===r.RED&&(G===r.FLOAT&&(X=r.R32F),G===r.HALF_FLOAT&&(X=r.R16F),G===r.UNSIGNED_BYTE&&(X=r.R8),G===r.UNSIGNED_SHORT&&xe&&(X=xe.R16_EXT),G===r.SHORT&&xe&&(X=xe.R16_SNORM_EXT)),T===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(X=r.R8UI),G===r.UNSIGNED_SHORT&&(X=r.R16UI),G===r.UNSIGNED_INT&&(X=r.R32UI),G===r.BYTE&&(X=r.R8I),G===r.SHORT&&(X=r.R16I),G===r.INT&&(X=r.R32I)),T===r.RG&&(G===r.FLOAT&&(X=r.RG32F),G===r.HALF_FLOAT&&(X=r.RG16F),G===r.UNSIGNED_BYTE&&(X=r.RG8),G===r.UNSIGNED_SHORT&&xe&&(X=xe.RG16_EXT),G===r.SHORT&&xe&&(X=xe.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(X=r.RG8UI),G===r.UNSIGNED_SHORT&&(X=r.RG16UI),G===r.UNSIGNED_INT&&(X=r.RG32UI),G===r.BYTE&&(X=r.RG8I),G===r.SHORT&&(X=r.RG16I),G===r.INT&&(X=r.RG32I)),T===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(X=r.RGB8UI),G===r.UNSIGNED_SHORT&&(X=r.RGB16UI),G===r.UNSIGNED_INT&&(X=r.RGB32UI),G===r.BYTE&&(X=r.RGB8I),G===r.SHORT&&(X=r.RGB16I),G===r.INT&&(X=r.RGB32I)),T===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),G===r.UNSIGNED_INT&&(X=r.RGBA32UI),G===r.BYTE&&(X=r.RGBA8I),G===r.SHORT&&(X=r.RGBA16I),G===r.INT&&(X=r.RGBA32I)),T===r.RGB&&(G===r.UNSIGNED_SHORT&&xe&&(X=xe.RGB16_EXT),G===r.SHORT&&xe&&(X=xe.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),T===r.RGBA){let j=me?vc:st.getTransfer(te);G===r.FLOAT&&(X=r.RGBA32F),G===r.HALF_FLOAT&&(X=r.RGBA16F),G===r.UNSIGNED_BYTE&&(X=j===At?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&xe&&(X=xe.RGBA16_EXT),G===r.SHORT&&xe&&(X=xe.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(R,T){let G;return R?T===null||T===ir||T===ia?G=r.DEPTH24_STENCIL8:T===wi?G=r.DEPTH32F_STENCIL8:T===xl&&(G=r.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ir||T===ia?G=r.DEPTH_COMPONENT24:T===wi?G=r.DEPTH_COMPONENT32F:T===xl&&(G=r.DEPTH_COMPONENT16),G}function M(R,T){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Et&&R.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),_.register(R,T,T)}function E(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function D(R){N(R.target)}function O(R){z(R.target)}function N(R){R.removeEventListener("dispose",D),E(R),Y(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function z(R){R.removeEventListener("dispose",O),E(R),V(R)}function H(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):N(T))}p.clear(),d.clear()}function Y(R){let T=n.get(R);if(T.__webglInit===void 0)return;let G=R.source,re=f.get(G);if(re){let te=re[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&I(R),Object.keys(re).length===0&&f.delete(G)}n.remove(R)}function I(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let G=R.source,re=f.get(G);delete re[T.__cacheKey],o.memory.textures--}function V(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&N(G),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let me=0;me<T.__webglFramebuffer[te].length;me++)r.deleteFramebuffer(T.__webglFramebuffer[te][me]);else r.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)r.deleteFramebuffer(T.__webglFramebuffer[te]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=R.textures;for(let te=0,me=re.length;te<me;te++){let xe=n.get(re[te]);xe.__webglTexture&&(r.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(re[te])}n.remove(R)}let B=0;function C(){B=0}function oe(){return B}function fe(R){B=R}function Ve(){let R=B;return R>=i.maxTextures&&ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,R}function Z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function de(R,T){let G=n.get(R);if(R.isVideoTexture&&Mt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let re=R.image;if(re===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(G,R,T);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+T)}function ge(R,T){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){dt(G,R,T);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+T)}function Se(R,T){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){dt(G,R,T);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+T)}function le(R,T){let G=n.get(R);if(R.version>0&&G.__version!==R.version){$(G,R,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+T)}let De={[Ui]:r.REPEAT,[_r]:r.CLAMP_TO_EDGE,[uo]:r.MIRRORED_REPEAT},Ct={[Et]:r.NEAREST,[_l]:r.NEAREST_MIPMAP_NEAREST,[Xc]:r.NEAREST_MIPMAP_LINEAR,[Pn]:r.LINEAR,[_f]:r.LINEAR_MIPMAP_NEAREST,[is]:r.LINEAR_MIPMAP_LINEAR},Ce={[Kx]:r.NEVER,[Pm]:r.ALWAYS,[Zx]:r.LESS,[Rm]:r.LEQUAL,[$x]:r.EQUAL,[Cm]:r.GEQUAL,[Jx]:r.GREATER,[jx]:r.NOTEQUAL};function Je(R,T){let G=T.magFilter,re=T.minFilter;if(T.type===wi&&T.format!==$r&&T.format!==rs&&e.has("OES_texture_float_linear")===!1&&((G!==Et||re!==Et&&re!==_l)&&vr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Et,re=re!==Et&&re!==Pn&&T.mipmaps.length>0?_l:Et),r.texParameteri(R,r.TEXTURE_WRAP_S,De[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,De[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,De[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,Ct[G]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,Ct[re]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Et||T.minFilter!==Xc&&T.minFilter!==is||T.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Fe(R,T){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",D),P(T));let re=T.source,te=f.get(re);te===void 0&&(te={},f.set(re,te));let me=Z(T);if(me!==R.__cacheKey){te[me]===void 0&&(te[me]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[me].usedTimes++;let xe=te[R.__cacheKey];xe!==void 0&&(te[R.__cacheKey].usedTimes--,xe.usedTimes===0&&I(T)),R.__cacheKey=me,R.__webglTexture=te[me].texture}return G}function Be(R,T,G){return Math.floor(Math.floor(R/G)/T)}function St(R,T,G,re){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,G,re,T.data);else{me.sort((we,L)=>we.start-L.start);let xe=0;for(let we=1;we<me.length;we++){let L=me[xe],J=me[we],se=L.start+L.count,ce=Be(J.start,T.width,4),ve=Be(L.start,T.width,4);J.start<=se+1&&ce===ve&&Be(J.start+J.count-1,T.width,4)===ce?L.count=Math.max(L.count,J.start+J.count-L.start):(++xe,me[xe]=J)}me.length=xe+1;let X=t.getParameter(r.UNPACK_ROW_LENGTH),j=t.getParameter(r.UNPACK_SKIP_PIXELS),he=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let we=0,L=me.length;we<L;we++){let J=me[we],se=Math.floor(J.start/4),ce=Math.ceil(J.count/4),ve=se%T.width,ne=Math.floor(se/T.width),ue=ce,Q=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(r.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(r.TEXTURE_2D,0,ve,ne,ue,Q,G,re,T.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,X),t.pixelStorei(r.UNPACK_SKIP_PIXELS,j),t.pixelStorei(r.UNPACK_SKIP_ROWS,he)}}function dt(R,T,G){let re=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=r.TEXTURE_3D);let te=Fe(R,T),me=T.source;t.bindTexture(re,R.__webglTexture,r.TEXTURE0+G);let xe=n.get(me);if(me.version!==xe.__version||te===!0){if(t.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Q=st.getPrimaries(st.workingColorSpace),ie=T.colorSpace===Fs?null:st.getPrimaries(T.colorSpace),ae=T.colorSpace===Fs||Q===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let j=v(T.image,!1,i.maxTextureSize);j=Ue(T,j);let he=s.convert(T.format,T.colorSpace),we=s.convert(T.type),L=S(T.internalFormat,he,we,T.normalized,T.colorSpace,T.isVideoTexture);Je(re,T);let J,se=T.mipmaps,ce=T.isVideoTexture!==!0,ve=xe.__version===void 0||te===!0,ne=me.dataReady,ue=M(T,j);if(T.isDepthTexture)L=x(T.format===rs,T.type),ve&&(ce?t.texStorage2D(r.TEXTURE_2D,1,L,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,L,j.width,j.height,0,he,we,null));else if(T.isDataTexture)if(se.length>0){ce&&ve&&t.texStorage2D(r.TEXTURE_2D,ue,L,se[0].width,se[0].height);for(let Q=0,ie=se.length;Q<ie;Q++)J=se[Q],ce?ne&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,J.width,J.height,he,we,J.data):t.texImage2D(r.TEXTURE_2D,Q,L,J.width,J.height,0,he,we,J.data);T.generateMipmaps=!1}else ce?(ve&&t.texStorage2D(r.TEXTURE_2D,ue,L,j.width,j.height),ne&&St(T,j,he,we)):t.texImage2D(r.TEXTURE_2D,0,L,j.width,j.height,0,he,we,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ce&&ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,L,se[0].width,se[0].height,j.depth);for(let Q=0,ie=se.length;Q<ie;Q++)if(J=se[Q],T.format!==Ti)if(he!==null)if(ce){if(ne)if(T.layerUpdates.size>0){let ae=zm(J.width,J.height,T.format,T.type);for(let ee of T.layerUpdates){let ye=J.data.subarray(ee*ae/J.data.BYTES_PER_ELEMENT,(ee+1)*ae/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,ee,J.width,J.height,1,he,ye)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,J.width,J.height,j.depth,he,J.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,L,J.width,J.height,j.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ne&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,J.width,J.height,j.depth,he,we,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Q,L,J.width,J.height,j.depth,0,he,we,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ce&&ve&&t.texStorage2D(r.TEXTURE_2D,ue,L,se[0].width,se[0].height);for(let Q=0,ie=se.length;Q<ie;Q++)J=se[Q],T.format!==Ti?he!==null?ce?ne&&t.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,J.width,J.height,he,J.data):t.compressedTexImage2D(r.TEXTURE_2D,Q,L,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ne&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,J.width,J.height,he,we,J.data):t.texImage2D(r.TEXTURE_2D,Q,L,J.width,J.height,0,he,we,J.data)}else if(T.isDataArrayTexture)if(ce){if(ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,L,j.width,j.height,j.depth),ne)if(T.layerUpdates.size>0){let Q=zm(j.width,j.height,T.format,T.type);for(let ie of T.layerUpdates){let ae=j.data.subarray(ie*Q/j.data.BYTES_PER_ELEMENT,(ie+1)*Q/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,j.width,j.height,1,he,we,ae)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,we,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,L,j.width,j.height,j.depth,0,he,we,j.data);else if(T.isData3DTexture)ce?(ve&&t.texStorage3D(r.TEXTURE_3D,ue,L,j.width,j.height,j.depth),ne&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,we,j.data)):t.texImage3D(r.TEXTURE_3D,0,L,j.width,j.height,j.depth,0,he,we,j.data);else if(T.isFramebufferTexture){if(ve)if(ce)t.texStorage2D(r.TEXTURE_2D,ue,L,j.width,j.height);else{let Q=j.width,ie=j.height;for(let ae=0;ae<ue;ae++)t.texImage2D(r.TEXTURE_2D,ae,L,Q,ie,0,he,we,null),Q>>=1,ie>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let Q=r.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==Q){Q.appendChild(j),d.add(T),Q.onpaint=ye=>{let rt=ye.changedElements;for(let qe of d)rt.includes(qe.image)&&(qe.needsUpdate=!0)},Q.requestPaint();return}let ie;try{ie=Q.getElementImageDefaultSize(j)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;Q.requestPaint();return}let ae=Math.ceil(ie.width),ee=Math.ceil(ie.height);if(ae===0||ee===0)return;(ve||R.__width!==ae||R.__height!==ee)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,ae,ee,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=ae,R.__height=ee),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,j,{width:ae,height:ee}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(se.length>0){if(ce&&ve){let Q=Ge(se[0]);t.texStorage2D(r.TEXTURE_2D,ue,L,Q.width,Q.height)}for(let Q=0,ie=se.length;Q<ie;Q++)J=se[Q],ce?ne&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,he,we,J):t.texImage2D(r.TEXTURE_2D,Q,L,he,we,J);T.generateMipmaps=!1}else if(ce){if(ve){let Q=Ge(j);t.texStorage2D(r.TEXTURE_2D,ue,L,Q.width,Q.height)}ne&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,we,j)}else t.texImage2D(r.TEXTURE_2D,0,L,he,we,j);w(T)&&T.mipmapsAutoUpdate===!0&&y(re),xe.__version=me.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function $(R,T,G){if(T.image.length!==6)return;let re=Fe(R,T),te=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+G);let me=n.get(te);if(te.version!==me.__version||re===!0){t.activeTexture(r.TEXTURE0+G);let xe=st.getPrimaries(st.workingColorSpace),X=T.colorSpace===Fs?null:st.getPrimaries(T.colorSpace),j=T.colorSpace===Fs||xe===X?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,L=[];for(let ee=0;ee<6;ee++)!he&&!we?L[ee]=v(T.image[ee],!0,i.maxCubemapSize):L[ee]=we?T.image[ee].image:T.image[ee],L[ee]=Ue(T,L[ee]);let J=L[0],se=s.convert(T.format,T.colorSpace),ce=s.convert(T.type),ve=S(T.internalFormat,se,ce,T.normalized,T.colorSpace),ne=T.isVideoTexture!==!0,ue=me.__version===void 0||re===!0,Q=te.dataReady,ie=M(T,J);Je(r.TEXTURE_CUBE_MAP,T);let ae;if(T.isDepthTexture){if(ve=x(T.format===rs,T.type),ue)if(ne)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let ee=0;ee<6;ee++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ve,J.width,J.height,0,se,ce,null)}else if(he){ne&&ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ie,ve,J.width,J.height);for(let ee=0;ee<6;ee++){ae=L[ee].mipmaps;for(let ye=0;ye<ae.length;ye++){let rt=ae[ye];T.format!==Ti?se!==null?ne?Q&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,rt.width,rt.height,se,rt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,ve,rt.width,rt.height,0,rt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,rt.width,rt.height,se,ce,rt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,ve,rt.width,rt.height,0,se,ce,rt.data)}}}else{if(ae=T.mipmaps,ne&&ue){ae.length>0&&ie++;let ee=Ge(L[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ie,ve,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(we){ne?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,L[ee].width,L[ee].height,se,ce,L[ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ve,L[ee].width,L[ee].height,0,se,ce,L[ee].data);for(let ye=0;ye<ae.length;ye++){let qe=ae[ye].image[ee].image;ne?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,qe.width,qe.height,se,ce,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,ve,qe.width,qe.height,0,se,ce,qe.data)}}else{ne?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,se,ce,L[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ve,se,ce,L[ee]);for(let ye=0;ye<ae.length;ye++){let rt=ae[ye];ne?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,se,ce,rt.image[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,ve,se,ce,rt.image[ee])}}}w(T)&&T.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),me.__version=te.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ct(R,T,G,re,te,me){let xe=s.convert(G.format,G.colorSpace),X=s.convert(G.type),j=S(G.internalFormat,xe,X,G.normalized,G.colorSpace),he=n.get(T),we=n.get(G);if(we.__renderTarget=T,!he.__hasExternalTextures){let L=Math.max(1,T.width>>me),J=Math.max(1,T.height>>me);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,me,j,L,J,T.depth,0,xe,X,null):t.texImage2D(te,me,j,L,J,0,xe,X,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),pe(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,te,we.__webglTexture,0,Ke(T)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,te,we.__webglTexture,me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function pn(R,T,G){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let re=T.depthTexture,te=re&&re.isDepthTexture?re.type:null,me=x(T.stencilBuffer,te),xe=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ke(T),me,T.width,T.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ke(T),me,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,me,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,R)}else{let re=T.textures;for(let te=0;te<re.length;te++){let me=re[te],xe=s.convert(me.format,me.colorSpace),X=s.convert(me.type),j=S(me.internalFormat,xe,X,me.normalized,me.colorSpace);pe(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ke(T),j,T.width,T.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ke(T),j,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,j,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Bt(R,T,G){let re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(T.depthTexture);te.__renderTarget=T;let me=re?T.depthTexture.image[0]:T.depthTexture.image;(!te.__webglTexture||me.width!==T.width||me.height!==T.height)&&(me.width=T.width,me.height=T.height,T.depthTexture.needsUpdate=!0),re?le(T.depthTexture,0):de(T.depthTexture,0);let xe=te.__webglTexture,X=Ke(T),j=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,he=T.depthTexture.format===rs?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===$r)pe(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,j,xe,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,he,j,xe,0);else if(T.depthTexture.format===rs)pe(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,j,xe,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,he,j,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(R){let T=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=re}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)Bt(T.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],R,0):Bt(T.__webglFramebuffer,R,0);else if(G){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=r.createRenderbuffer(),pn(T.__webglDepthbuffer[re],R,!1);else{let te=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),pn(T.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,me)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function sn(R,T,G){let re=n.get(R);T!==void 0&&ct(re.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&pt(R)}function mn(R){let T=R.texture,G=n.get(R),re=n.get(T);R.addEventListener("dispose",O),P(R);let te=R.textures,me=R.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=T.version,o.memory.textures++),me){G.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){G.__webglFramebuffer[X]=[];for(let j=0;j<T.mipmaps.length;j++)G.__webglFramebuffer[X][j]=r.createFramebuffer()}else G.__webglFramebuffer[X]=r.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)G.__webglFramebuffer[X]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(xe)for(let X=0,j=te.length;X<j;X++){let he=n.get(te[X]);he.__webglTexture===void 0&&(he.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&pe(R)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let X=0;X<te.length;X++){let j=te[X];G.__webglColorRenderbuffer[X]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[X]);let he=s.convert(j.format,j.colorSpace),we=s.convert(j.type),L=S(j.internalFormat,he,we,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),J=Ke(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,L,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+X,r.RENDERBUFFER,G.__webglColorRenderbuffer[X])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),pn(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(me){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),Je(r.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ct(G.__webglFramebuffer[X][j],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else ct(G.__webglFramebuffer[X],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);w(T)?y(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let X=0,j=te.length;X<j;X++){let he=te[X],we=n.get(he),L=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,we.__webglTexture),Je(L,he),ct(G.__webglFramebuffer,R,he,r.COLOR_ATTACHMENT0+X,L,0),w(he)&&y(L)}t.unbindTexture()}else{let X=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(X=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(X,re.__webglTexture),Je(X,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ct(G.__webglFramebuffer[j],R,T,r.COLOR_ATTACHMENT0,X,j);else ct(G.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,X,0);w(T)?y(X):T.mipmaps.length>0&&r.texParameteri(X,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&pt(R)}function k(R){let T=R.textures;for(let G=0,re=T.length;G<re;G++){let te=T[G];if(w(te)&&te.mipmapsAutoUpdate===!0){let me=b(R),xe=n.get(te).__webglTexture;t.bindTexture(me,xe),y(me),t.unbindTexture()}}}let bt=[];function xt(R){if(R.samples>0){if(pe(R)===!1){let T=R.textures,G=R.width,re=R.height,te=r.COLOR_BUFFER_BIT,me=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=n.get(R),X=T.length>1;if(X)for(let he=0;he<T.length;he++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let he=0;he<T.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),X){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[he]);let we=n.get(T[he]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,we,0)}r.blitFramebuffer(0,0,G,re,0,0,G,re,te,r.NEAREST),l===!0&&(bt.length=0,bt.push(r.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&bt.push(me),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),X)for(let he=0;he<T.length;he++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,xe.__webglColorRenderbuffer[he]);let we=n.get(T[he]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,we,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Ke(R){return Math.min(i.maxSamples,R.samples)}function pe(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Ue(R,T){let G=R.colorSpace,re=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==vi&&G!==Fs&&(st.getTransfer(G)===At?(re!==Ti||te!==$t)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",G)),T}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=C,this.getTextureUnits=oe,this.setTextureUnits=fe,this.setTexture2D=de,this.setTexture2DArray=ge,this.setTexture3D=Se,this.setTextureCube=le,this.rebindTextures=sn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=pe,this.dispose=H}function YE(r,e){function t(n,i=Fs){let s,o=st.getTransfer(i);if(n===$t)return r.UNSIGNED_BYTE;if(n===vf)return r.UNSIGNED_SHORT_4_4_4_4;if(n===yf)return r.UNSIGNED_SHORT_5_5_5_1;if(n===bm)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===wm)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sm)return r.BYTE;if(n===Mm)return r.SHORT;if(n===xl)return r.UNSIGNED_SHORT;if(n===xf)return r.INT;if(n===ir)return r.UNSIGNED_INT;if(n===wi)return r.FLOAT;if(n===Kn)return r.HALF_FLOAT;if(n===Tm)return r.ALPHA;if(n===Am)return r.RGB;if(n===Ti)return r.RGBA;if(n===$r)return r.DEPTH_COMPONENT;if(n===rs)return r.DEPTH_STENCIL;if(n===Sf)return r.RED;if(n===Mf)return r.RED_INTEGER;if(n===xo)return r.RG;if(n===bf)return r.RG_INTEGER;if(n===wf)return r.RGBA_INTEGER;if(n===qc||n===Yc||n===Kc||n===Zc)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tf||n===Af||n===Ef||n===Rf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Tf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Af)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ef)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cf||n===Pf||n===If||n===Lf||n===Df||n===$c||n===Nf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Cf||n===Pf)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===If)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lf)return s.COMPRESSED_R11_EAC;if(n===Df)return s.COMPRESSED_SIGNED_R11_EAC;if(n===$c)return s.COMPRESSED_RG11_EAC;if(n===Nf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Of||n===Uf||n===Ff||n===Bf||n===kf||n===zf||n===Vf||n===Gf||n===Hf||n===Wf||n===Xf||n===qf||n===Yf||n===Kf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Of)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ff)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zf||n===$f||n===Jf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zf)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$f)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jf||n===Qf||n===Jc||n===ed)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===jf)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Qf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ed)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ia?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var KE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZE=`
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

}`,tg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:KE,fragmentShader:ZE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ng=class extends Jr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new tg,g={},v=t.getContextAttributes(),w=null,y=null,b=[],S=[],x=new Ae,M=null,P=null,E=new gn;E.viewport=new gt;let D=new gn;D.viewport=new gt;let O=[E,D],N=new pf,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let de=b[Z];return de===void 0&&(de=new tl,b[Z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Z){let de=b[Z];return de===void 0&&(de=new tl,b[Z]=de),de.getGripSpace()},this.getHand=function(Z){let de=b[Z];return de===void 0&&(de=new tl,b[Z]=de),de.getHandSpace()};function Y(Z){let de=S.indexOf(Z.inputSource);if(de===-1)return;let ge=b[de];ge!==void 0&&(ge.update(Z.inputSource,Z.frame,c||o),ge.dispatchEvent({type:Z.type,data:Z.inputSource}))}function I(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",V);for(let Z=0;Z<b.length;Z++){let de=S[Z];de!==null&&(S[Z]=null,b[Z].disconnect(de))}z=null,H=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(w),f=null,h=null,d=null,i=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",I),i.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Se=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?rs:$r,Se=v.stencil?ia:ir);let De={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(De),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ln(h.textureWidth,h.textureHeight,{format:Ti,type:$t,depthTexture:new zr(h.textureWidth,h.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Z){for(let de=0;de<Z.removed.length;de++){let ge=Z.removed[de],Se=S.indexOf(ge);Se>=0&&(S[Se]=null,b[Se].disconnect(ge))}for(let de=0;de<Z.added.length;de++){let ge=Z.added[de],Se=S.indexOf(ge);if(Se===-1){for(let De=0;De<b.length;De++)if(De>=S.length){S.push(ge),Se=De;break}else if(S[De]===null){S[De]=ge,Se=De;break}if(Se===-1)break}let le=b[Se];le&&le.connect(ge)}}function B(Z,de){de===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(de.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let de=Z.near,ge=Z.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),N.near=D.near=E.near=de,N.far=D.far=E.far=ge,(z!==N.near||H!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,H=N.far),N.layers.mask=Z.layers.mask|6,E.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Se=Z.parent,le=N.cameras;B(N,Se);for(let De=0;De<le.length;De++)B(le[De],Se);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),C(Z,N,Se)};function C(Z,de,ge){ge===null?Z.matrix.copy(de.matrixWorld):(Z.matrix.copy(ge.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(de.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let oe=null;function fe(Z,de){if(u=de.getViewerPose(c||o),p=de,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Se=!1;ge.length!==N.cameras.length&&(N.cameras.length=0,Se=!0);for(let Ce=0;Ce<ge.length;Ce++){let Je=ge[Ce],Fe=null;if(f!==null)Fe=f.getViewport(Je);else{let St=d.getViewSubImage(h,Je);Fe=St.viewport,Ce===0&&(e.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(y))}let Be=O[Ce];Be===void 0&&(Be=new gn,Be.layers.enable(Ce),Be.viewport=new gt,O[Ce]=Be),Be.matrix.fromArray(Je.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Je.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ce===0&&(N.matrix.copy(Be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Se===!0&&N.cameras.push(Be)}let le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ce=d.getDepthInformation(ge[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,i.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ce=0;Ce<ge.length;Ce++){let Je=ge[Ce].camera;if(Je){let Fe=g[Je];Fe||(Fe=new Ic,g[Je]=Fe);let Be=d.getCameraImage(Je);Fe.sourceTexture=Be}}}}for(let ge=0;ge<b.length;ge++){let Se=S[ge],le=b[ge];Se!==null&&le!==void 0&&le.update(Se,de,c||o)}oe&&oe(Z,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),p=null}let Ve=new Rv;Ve.setAnimationLoop(fe),this.setAnimationLoop=function(Z){oe=Z},this.dispose=function(){}}},$E=new Ze,Bv=new $e;Bv.set(-1,0,0,0,1,0,0,0,1);function JE(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Fm(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),w=v.envMap,y=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4($E.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bv),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jE(r,e,t,n){let i={},s={};function o(v,w){let y=w.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,w){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(v,b);let S=e.render.frame;s[v.id]!==S&&(c(v),s[v.id]=S)}function l(v){let w=r.createBuffer(),y=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,y,b),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(v){let w=i[v.id],y=v.uniforms,b=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let S=0,x=y.length;S<x;S++){let M=y[S];if(Array.isArray(M))for(let P=0,E=M.length;P<E;P++)u(M[P],S,P,b);else u(M,S,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,w,y,b){if(h(v,w,y,b)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let E=x[P],D=_(E,!0);d(E,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,v.__data)}}function d(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function h(v,w,y,b){let S=v.value,x=w+"_"+y;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let M=b[x],P=!1;for(let E=0;E<S.length;E++)f(S[E],M,E)===!0&&(P=!0);return P}return f(S,b,x)}function f(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let b=w[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let w=v.uniforms,y=0,b=16;for(let x=0,M=w.length;x<M;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,D=P.length;E<D;E++){let O=P[E],N=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(w[x])||Array.isArray(O.value),H=y;for(let I=0,V=N.length;I<V;I++){let B=N[I],C=_(B,z),oe=y%b,fe=oe%C.boundary,Ve=oe+fe;y+=fe,Ve!==0&&b-Ve<C.storage&&(y+=b-Ve),I===0&&(H=y),y+=C.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((y-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function _(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let w=v.target;w.removeEventListener("dispose",m),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:g}}var QE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function eR(){return os===null&&(os=new As(QE,16,16,xo,Kn),os.name="DFG_LUT",os.minFilter=Pn,os.magFilter=Pn,os.wrapS=_r,os.wrapT=_r,os.generateMipmaps=!1,os.needsUpdate=!0),os}var bl=class{constructor(e={}){let{canvas:t=Qx(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=$t}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([wf,bf,Mf]),g=new Set([$t,ir,xl,ia,vf,yf]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,O=null,N=null,z=null,H=null;this._outputColorSpace=Vt;let Y=0,I=0,V=null,B=-1,C=null,oe=new gt,fe=new gt,Ve=null,Z=new Oe(0),de=0,ge=t.width,Se=t.height,le=1,De=null,Ct=null,Ce=new gt(0,0,ge,Se),Je=new gt(0,0,ge,Se),Fe=!1,Be=new fo,St=new qh,dt=!1,$=!1,ct=new Ze,pn=new F,Bt=new gt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},sn=!1;function mn(){return V===null?le:1}let k=n;function bt(A,U){return t.getContext(A,U)}let xt,Ke,pe,Mt,Ue,Ge,R,T,G,re,te,me,xe,X,j,he,we,L,J,se,ce,ve,ne;try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",ee,!1),k===null){let U="webgl2";if(k=bt(U,A),k===null)throw bt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(A){throw t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),We("WebGLRenderer: "+A.message),A}function ue(){xt=new hA(k),xt.init(),ce=new YE(k,xt),Ke=new eA(k,xt,e,ce),pe=new XE(k,xt),Ke.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),N=k.createFramebuffer(),z=k.createFramebuffer(),H=k.createFramebuffer(),Mt=new pA(k),Ue=new IE,Ge=new qE(k,xt,pe,Ue,Ke,ce,Mt),R=new uA(E),T=new d1(k),ve=new jT(k,T),G=new fA(k,T,Mt,ve),re=new gA(k,G,T,ve,Mt),L=new mA(k,Ke,Ge),j=new tA(Ue),te=new PE(E,R,xt,Ke,ve,j),me=new JE(E,Ue),xe=new DE,X=new kE(xt),we=new JT(E,R,pe,re,p,l),he=new WE(E,re,Ke),ne=new jE(k,Mt,Ke,pe),J=new QT(k,xt,Mt),se=new dA(k,xt,Mt),Mt.programs=te.programs,E.capabilities=Ke,E.extensions=xt,E.properties=Ue,E.renderLists=xe,E.shadowMap=he,E.state=pe,E.info=Mt}_!==$t&&(P=new xA(_,t.width,t.height,a,i,s));let Q=new ng(E,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A===void 0||A===le||(le=A,this.setSize(ge,Se,!1))},this.getSize=function(A){return A.set(ge,Se)},this.setSize=function(A,U,K=!0){if(Q.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,Se=U,t.width=Math.floor(A*le),t.height=Math.floor(U*le),K===!0&&(t.style.width=A+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(ge*le,Se*le).floor()},this.setDrawingBufferSize=function(A,U,K){ge=A,Se=U,le=K,t.width=Math.floor(A*K),t.height=Math.floor(U*K),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===$t){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(Ce)},this.setViewport=function(A,U,K,W){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,U,K,W),pe.viewport(oe.copy(Ce).multiplyScalar(mn()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,U,K,W){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,U,K,W),pe.scissor(fe.copy(Je).multiplyScalar(mn()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){pe.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){Ct=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,K=!0){let W=0;if(A){let q=!1;if(V!==null){let Me=V.texture.format;q=m.has(Me)}if(q){let Me=V.texture.type,Ie=g.has(Me),be=we.getClearColor(),Ee=we.getClearAlpha(),ze=be.r,Xe=be.g,mt=be.b;Ie?(v[0]=ze,v[1]=Xe,v[2]=mt,v[3]=Ee,k.clearBufferuiv(k.COLOR,0,v)):(w[0]=ze,w[1]=Xe,w[2]=mt,w[3]=Ee,k.clearBufferiv(k.COLOR,0,w))}else W|=k.COLOR_BUFFER_BIT}U&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),P!==null&&P.dispose(),we.dispose(),xe.dispose(),X.dispose(),Ge.dispose(),Ue.dispose(),R.dispose(),re.dispose(),G.dispose(),ve.dispose(),ne.dispose(),te.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Dt),Q.removeEventListener("sessionend",Tt),An.stop()};function ie(A){A.preventDefault(),yc("WebGLRenderer: Context Lost."),D=!0}function ae(){yc("WebGLRenderer: Context Restored."),D=!1;let A=Mt.autoReset,U=he.enabled,K=he.autoUpdate,W=he.needsUpdate,q=he.type;ue(),Mt.autoReset=A,he.enabled=U,he.autoUpdate=K,he.needsUpdate=W,he.type=q}function ee(A){We("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){let U=A.target;U.removeEventListener("dispose",ye),rt(U)}function rt(A){qe(A),Ue.remove(A)}function qe(A){let U=Ue.get(A).programs;U!==void 0&&(U.forEach(function(K){te.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,K,W,q,Me){U===null&&(U=pt);let Ie=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=mr(A,U,K,W,q);pe.setMaterial(W,Ie);let Ee=K.index,ze=1;if(W.wireframe===!0){if(Ee=G.getWireframeAttribute(K),Ee===void 0)return;ze=2}let Xe=K.drawRange,mt=K.attributes.position,Ne=Xe.start*ze,ut=(Xe.start+Xe.count)*ze;Me!==null&&(Ne=Math.max(Ne,Me.start*ze),ut=Math.min(ut,(Me.start+Me.count)*ze)),Ee!==null?(Ne=Math.max(Ne,0),ut=Math.min(ut,Ee.count)):mt!=null&&(Ne=Math.max(Ne,0),ut=Math.min(ut,mt.count));let ln=ut-Ne;if(ln<0||ln===1/0)return;ve.setup(q,W,be,K,Ee);let kt,Ot=J;if(Ee!==null&&(kt=T.get(Ee),Ot=se,Ot.setIndex(kt)),q.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*mn()),Ot.setMode(k.LINES)):Ot.setMode(k.TRIANGLES);else if(q.isLine){let ni=W.linewidth;ni===void 0&&(ni=1),pe.setLineWidth(ni*mn()),q.isLineSegments?Ot.setMode(k.LINES):q.isLineLoop?Ot.setMode(k.LINE_LOOP):Ot.setMode(k.LINE_STRIP)}else q.isPoints?Ot.setMode(k.POINTS):q.isSprite&&Ot.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ni=q._multiDrawStarts,Le=q._multiDrawCounts,gi=q._multiDrawCount,wt=Ee?T.get(Ee).bytesPerElement:1,zo=Ue.get(W).currentProgram.getUniforms();for(let ii=0;ii<gi;ii++)zo.setValue(k,"_gl_DrawID",ii),Ot.render(ni[ii]/wt,Le[ii])}else if(q.isInstancedMesh)Ot.renderInstances(Ne,ln,q.count);else if(K.isInstancedBufferGeometry){let ni=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Le=Math.min(K.instanceCount,ni);Ot.renderInstances(Ne,ln,Le)}else Ot.render(Ne,ln)};function Ht(A,U,K,W){O!==null&&A.isNodeMaterial&&O.setObject(W,A),dt===!0&&j.setState(A,K,!1),A.transparent===!0&&A.side===bi&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,$i(A,U,W),A.side=Sr,A.needsUpdate=!0,$i(A,U,W),A.side=bi):$i(A,U,W)}this.compile=function(A,U,K=null){K===null&&(K=A),O!==null&&O.renderStart(A,U,K),S=X.get(K),S.init(U),M.push(S),K.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==K&&A.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),$=this.localClippingEnabled,dt=j.init(this.clippingPlanes,$),dt===!0&&j.setGlobalState(this.clippingPlanes,U),O!==null&&he.render(S.state.shadowsArray,K,U);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let be=Me[Ie];Ht(be,K,U,q),W.add(be)}else Ht(Me,K,U,q),W.add(Me)}),S=M.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(A,U,K=null){let W=this.compile(A,U,K);return new Promise(q=>{function Me(){if(W.forEach(function(Ie){let Ee=Ue.get(Ie).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(Ie)}),W.size===0){q(A);return}setTimeout(Me,10)}xt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Sn=null;function Wt(A){Sn&&Sn(A)}function Dt(){An.stop()}function Tt(){An.start()}let An=new Rv;An.setAnimationLoop(Wt),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(A){Sn=A,Q.setAnimationLoop(A),A===null?An.stop():An.start()},Q.addEventListener("sessionstart",Dt),Q.addEventListener("sessionend",Tt),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,U);let K=Q.enabled===!0&&Q.isPresenting===!0,W=P!==null&&(V===null||K)&&P.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(U),U=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,U,V),S=X.get(A,M.length),S.init(U),S.state.textureUnits=Ge.getTextureUnits(),M.push(S),ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?St.setFromArrayCamera(U):Be.setFromProjectionMatrix(ct,xr,U.reversedDepth),$=this.localClippingEnabled,dt=j.init(this.clippingPlanes,$),b=xe.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let Ie=E.xr.getDepthSensingMesh();Ie!==null&&Nt(Ie,U,-1/0,E.sortObjects)}Nt(A,U,0,E.sortObjects),b.finish(),O!==null&&O.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(De,Ct),sn=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,sn&&we.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),dt===!0&&j.beginShadows();let q=S.state.shadowsArray;if(he.render(q,A,U),dt===!0&&j.endShadows(),(W&&P.hasRenderPass())===!1){let Ie=b.opaque,be=b.transmissive;if(S.setupLights(),U.isArrayCamera){let Ee=U.cameras;if(be.length>0)for(let ze=0,Xe=Ee.length;ze<Xe;ze++){let mt=Ee[ze];Zi(Ie,be,A,mt)}sn&&we.render(A);for(let ze=0,Xe=Ee.length;ze<Xe;ze++){let mt=Ee[ze];ti(b,A,mt,mt.viewport)}}else be.length>0&&Zi(Ie,be,A,U),sn&&we.render(A),ti(b,A,U)}V!==null&&I===0&&(Ge.updateMultisampleRenderTarget(V),Ge.updateRenderTargetMipmap(V)),W&&P.end(E),A.isScene===!0&&A.onAfterRender(E,A,U),ve.resetDefaultState(),B=-1,C=null,M.pop(),M.length>0?(S=M[M.length-1],Ge.setTextureUnits(S.state.textureUnits),dt===!0&&j.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,O!==null&&O.renderEnd()};function Nt(A,U,K,W){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ie=U.isArrayCamera?St:Be;if(!A.frustumCulled||A.intersectsFrustum(Ie)){W&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ct);let be=re.update(A),Ee=A.material;Ee.visible&&b.push(A,be,Ee,K,Bt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ie=U.isArrayCamera?St:Be;if(!A.frustumCulled||A.intersectsFrustum(Ie)){let be=re.update(A),Ee=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Bt.copy(be.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(ct)),Array.isArray(Ee)){let ze=be.groups;for(let Xe=0,mt=ze.length;Xe<mt;Xe++){let Ne=ze[Xe],ut=Ee[Ne.materialIndex];ut&&ut.visible&&b.push(A,be,ut,K,Bt.z,Ne,U)}}else Ee.visible&&b.push(A,be,Ee,K,Bt.z,null,U)}}}let Me=A.children;for(let Ie=0,be=Me.length;Ie<be;Ie++)Nt(Me[Ie],U,K,W)}function ti(A,U,K,W){let{opaque:q,transmissive:Me,transparent:Ie}=A;S.setupLightsView(K),dt===!0&&j.setGlobalState(E.clippingPlanes,K),W&&pe.viewport(oe.copy(W)),q.length>0&&on(q,U,K),Me.length>0&&on(Me,U,K),Ie.length>0&&on(Ie,U,K),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Zi(A,U,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ne=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Ln(1,1,{generateMipmaps:!0,type:Ne?Kn:$t,minFilter:is,samples:Math.max(4,Ke.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Me=S.state.transmissionRenderTarget[W.id],Ie=W.viewport||oe;Me.setSize(Ie.z*E.transmissionResolutionScale,Ie.w*E.transmissionResolutionScale);let be=E.getRenderTarget(),Ee=E.getActiveCubeFace(),ze=E.getActiveMipmapLevel();E.setRenderTarget(Me),E.getClearColor(Z),de=E.getClearAlpha(),de<1&&E.setClearColor(16777215,.5),E.clear(),sn&&we.render(K);let Xe=E.toneMapping;E.toneMapping=ns;let mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),dt===!0&&j.setGlobalState(E.clippingPlanes,W),on(A,K,W),Ge.updateMultisampleRenderTarget(Me),Ge.updateRenderTargetMipmap(Me),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ut=0,ln=U.length;ut<ln;ut++){let kt=U[ut],{object:Ot,geometry:ni,material:Le,group:gi}=kt;if(Le.side===bi&&Ot.layers.test(W.layers)){let wt=Le.side;Le.side=Nn,Le.needsUpdate=!0,Mn(Ot,K,W,ni,Le,gi),Le.side=wt,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ge.updateMultisampleRenderTarget(Me),Ge.updateRenderTargetMipmap(Me))}E.setRenderTarget(be,Ee,ze),E.setClearColor(Z,de),mt!==void 0&&(W.viewport=mt),E.toneMapping=Xe}function on(A,U,K){let W=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Me=A.length;q<Me;q++){let Ie=A[q],{object:be,geometry:Ee,group:ze}=Ie,Xe=Ie.material;Xe.allowOverride===!0&&W!==null&&(Xe=W),be.layers.test(K.layers)&&Mn(be,U,K,Ee,Xe,ze)}}function Mn(A,U,K,W,q,Me){O!==null&&q.isNodeMaterial&&O.setObject(A,q),A.onBeforeRender(E,U,K,W,q,Me),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,U,K,W,A,Me),q.transparent===!0&&q.side===bi&&q.forceSinglePass===!1?(q.side=Nn,q.needsUpdate=!0,E.renderBufferDirect(K,U,W,q,A,Me),q.side=Sr,q.needsUpdate=!0,E.renderBufferDirect(K,U,W,q,A,Me),q.side=bi):E.renderBufferDirect(K,U,W,q,A,Me),A.onAfterRender(E,U,K,W,q,Me)}function En(A){let U=0;for(let K of A)K.texture!==null&&U++;return U}function $i(A,U,K){U.isScene!==!0&&(U=pt);let W=Ue.get(A),q=S.state.lights,Me=S.state.shadowsArray,Ie=q.state.version,be=te.getParameters(A,q.state,Me,U,K,S.state.lightProbeGridArray),Ee=te.getProgramCacheKey(be),ze=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=R.get(A.envMap||W.environment,Xe),W.envMapRotation=W.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",ye),ze=new Map,W.programs=ze,W.programVariants=new Map);let mt=ze.get(Ee);if(mt!==void 0){if(W.currentProgram===mt&&W.lightsStateVersion===Ie)return an(A,be),mt}else be.uniforms=te.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,K,be),A.onBeforeCompile(be,E),mt=te.acquireProgram(be,Ee),ze.set(Ee,mt),W.uniforms=be.uniforms;let Ne=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=j.uniform),an(A,be),W.needsLights=nh(A),W.lightsStateVersion=Ie,W.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.sunLights.value=q.state.sun,Ne.sunLightShadows.value=q.state.sunShadow,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.sunShadowMatrix.value=q.state.sunShadowMatrix,Ne.sunShadowCascade.value=q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=En(S.state.lightProbeGridArray),W.currentProgram=mt,W.uniformsList=null,mt}function Na(A,U,K,W,q){let Me=Ue.get(A),Ie=Me.currentProgram.id+","+W+","+q,be=Me.programVariants.get(Ie);return be===void 0?(be=$i(A,U,K),Me.programVariants.set(Ie,be)):(Me.currentProgram=be,Me.uniformsList=null,Me.outputColorSpace=W,Me.toneMapping=q),be}function Rn(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Sl.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function an(A,U){let K=Ue.get(A);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function mr(A,U,K,W,q){U.isScene!==!0&&(U=pt),Ge.resetTextureUnits();let Me=U.fog,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,be=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:st.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ze=R.get(W.envMap||Ie,Ee),Xe=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,mt=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!K.morphAttributes.position,ut=!!K.morphAttributes.normal,ln=!!K.morphAttributes.color,kt=ns;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(kt=E.toneMapping);let Ot=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ni=Ot!==void 0?Ot.length:0,Le=Ue.get(W),gi=S.state.lights;if(dt===!0&&($===!0||A!==C)){let zt=A===C&&W.id===B;j.setState(W,A,zt)}let wt=!1,zo=!1;W.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==gi.state.version||q.isBatchedMesh&&Le.batching===!1||!q.isBatchedMesh&&Le.batching===!0||q.isBatchedMesh&&Le.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Le.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Le.instancing===!1||!q.isInstancedMesh&&Le.instancing===!0||q.isSkinnedMesh&&Le.skinning===!1||!q.isSkinnedMesh&&Le.skinning===!0||q.isInstancedMesh&&Le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Le.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Le.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Le.instancingMorph===!1&&q.morphTexture!==null||Le.envMap!==ze||W.fog===!0&&Le.fog!==Me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==j.numPlanes||Le.numIntersection!==j.numIntersection)||Le.vertexAlphas!==Xe||Le.vertexTangents!==mt||Le.morphTargets!==Ne||Le.morphNormals!==ut||Le.morphColors!==ln||Le.morphTargetsCount!==ni||Le.numLightProbeGrids!==En(S.state.lightProbeGridArray)?wt=!0:(Le.outputColorSpace!==be||Le.toneMapping!==kt)&&(zo=!0):(wt=!0,Le.__version=W.version);let ii=Le.currentProgram;(wt===!0||zo===!0)&&(ii=zo===!0?Na(W,U,q,be,kt):$i(W,U,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,ii,Le));let ih=!1,ro=!1,Vo=!1,vt=ii.getUniforms(),zn=Le.uniforms;if(pe.useProgram(ii.program)&&(ih=!0,ro=!0,Vo=!0),W.id!==B&&(B=W.id,ro=!0),ih||C!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(k,"projectionMatrix",A.projectionMatrix),vt.setValue(k,"viewMatrix",A.matrixWorldInverse);let Cn=vt.map.cameraPosition;Cn!==void 0&&Cn.setValue(k,pn.setFromMatrixPosition(A.matrixWorld)),Ke.logarithmicDepthBuffer&&vt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&vt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,ro=!0,Vo=!0)}if(Le.needsLights&&(gi.state.sunShadowMap.length>0&&vt.setValue(k,"sunShadowMap",gi.state.sunShadowMap,Ge),gi.state.directionalShadowMap.length>0&&vt.setValue(k,"directionalShadowMap",gi.state.directionalShadowMap,Ge),gi.state.spotShadowMap.length>0&&vt.setValue(k,"spotShadowMap",gi.state.spotShadowMap,Ge),gi.state.pointShadowMap.length>0&&vt.setValue(k,"pointShadowMap",gi.state.pointShadowMap,Ge)),q.isSkinnedMesh){vt.setOptional(k,q,"bindMatrix"),vt.setOptional(k,q,"bindMatrixInverse");let zt=q.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),vt.setValue(k,"boneTexture",zt.boneTexture,Ge))}q.isBatchedMesh&&(vt.setOptional(k,q,"batchingTexture"),vt.setValue(k,"batchingTexture",q._matricesTexture,Ge),vt.setOptional(k,q,"batchingIdTexture"),vt.setValue(k,"batchingIdTexture",q._indirectTexture,Ge),vt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&vt.setValue(k,"batchingColorTexture",q._colorsTexture,Ge));let Nr=K.morphAttributes;if((Nr.position!==void 0||Nr.normal!==void 0||Nr.color!==void 0)&&L.update(q,K,ii),(ro||Le.receiveShadow!==q.receiveShadow)&&(Le.receiveShadow=q.receiveShadow,vt.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(zn.envMapIntensity.value=U.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=eR()),ro){if(vt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Le.needsLights&&rc(zn,Vo),Me&&W.fog===!0&&me.refreshFogUniforms(zn,Me),me.refreshMaterialUniforms(zn,W,le,Se,S.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.numLightProbeGrids>0){let zt=y,Cn=0;for(let qr of S.state.lightProbeGridArray)qr.texture!==null&&(zt.textures[Cn]=qr.texture,zt.min[Cn]=qr.boundingBox.min,zt.max[Cn]=qr.boundingBox.max,zt.resolution[Cn]=qr.resolution,zt.intensity[Cn]=qr.intensity,Cn++);for(let qr in zt)zt[qr].length=Cn;zn.probesSH.value=zt.textures,zn.probesMin.value=zt.min,zn.probesMax.value=zt.max,zn.probesResolution.value=zt.resolution,zn.probesIntensity.value=zt.intensity}Sl.upload(k,Rn(Le),zn,Ge)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Sl.upload(k,Rn(Le),zn,Ge),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&vt.setValue(k,"center",q.center),vt.setValue(k,"modelViewMatrix",q.modelViewMatrix),vt.setValue(k,"normalMatrix",q.normalMatrix),vt.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let zt=W.uniformsGroups;for(let Cn=0,qr=zt.length;Cn<qr;Cn++){let R_=zt[Cn];ne.update(R_,ii),ne.bind(R_,ii)}}return ii}function rc(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function nh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,U,K){let W=Ue.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=U,Ue.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let K=Ue.get(A);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,K=0){V=A,Y=U,I=K;let W=null,q=!1,Me=!1;if(A){let be=Ue.get(A);if(be.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),oe.copy(A.viewport),fe.copy(A.scissor),Ve=A.scissorTest,pe.viewport(oe),pe.scissor(fe),pe.setScissorTest(Ve),B=-1;return}else if(be.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(be.__hasExternalTextures)Ge.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xe=A.depthTexture;if(be.__boundDepthTexture!==Xe){if(Xe!==null&&Ue.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}let Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Me=!0);let ze=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?W=ze[U][K]:W=ze[U],q=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?W=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?W=ze[K]:W=ze,oe.copy(A.viewport),fe.copy(A.scissor),Ve=A.scissorTest}else oe.copy(Ce).multiplyScalar(le).round(),fe.copy(Je).multiplyScalar(le).round(),Ve=Fe;if(K!==0&&(W=N),pe.bindFramebuffer(k.FRAMEBUFFER,W)&&pe.drawBuffers(A,W),pe.viewport(oe),pe.scissor(fe),pe.setScissorTest(Ve),q){let be=Ue.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,K)}else if(Me){let be=U;for(let Ee=0;Ee<A.textures.length;Ee++){let ze=Ue.get(A.textures[Ee]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ee,ze.__webglTexture,K,be)}}else if(A!==null&&K!==0){let be=Ue.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,K)}B=-1};function io(A){let U=Ue.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ke.textureFormatReadable(A.format),U.__typeReadable=Ke.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,K,W,q,Me,Ie,be=0){if(!(A&&A.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let ze=pe.getBoundFramebuffer(k.READ_FRAMEBUFFER);pe.bindFramebuffer(k.READ_FRAMEBUFFER,Ee);try{let Xe=A.textures[be],mt=Xe.format,Ne=Xe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let ut=io(Xe);if(ut.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-W&&K>=0&&K<=A.height-q&&k.readPixels(U,K,W,q,ce.convert(mt),ce.convert(Ne),Me)}finally{pe.bindFramebuffer(k.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,U,K,W,q,Me,Ie,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(U>=0&&U<=A.width-W&&K>=0&&K<=A.height-q){let ze=pe.getBoundFramebuffer(k.READ_FRAMEBUFFER);pe.bindFramebuffer(k.READ_FRAMEBUFFER,Ee);let Xe=A.textures[be],mt=Xe.format,Ne=Xe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let ut=io(Xe);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ln),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(U,K,W,q,ce.convert(mt),ce.convert(Ne),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(k.READ_FRAMEBUFFER,ze);let kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await tv(k,kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ln),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ln),k.deleteSync(kt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,K=0){let W=Math.pow(2,-K),q=Math.floor(A.image.width*W),Me=Math.floor(A.image.height*W),Ie=U!==null?U.x:0,be=U!==null?U.y:0;Ge.setTexture2D(A,0),pe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Ie,be,q,Me),pe.unbindTexture()},this.copyTextureToTexture=function(A,U,K=null,W=null,q=0,Me=0){let Ie,be,Ee,ze,Xe,mt,Ne,ut,ln,kt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(K!==null)Ie=K.max.x-K.min.x,be=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,ze=K.min.x,Xe=K.min.y,mt=K.isBox3?K.min.z:0;else{let vt=Math.pow(2,-q);Ie=Math.floor(A.width*vt),be=Math.floor(A.height*vt),A.isDataArrayTexture?Ee=kt.depth:A.isData3DTexture?Ee=Math.floor(kt.depth*vt):Ee=1,ze=0,Xe=0,mt=0}W!==null?(Ne=W.x,ut=W.y,ln=W.z):(Ne=0,ut=0,ln=0);let Ot=ce.convert(U.format),ni=ce.convert(U.type),Le;U.isData3DTexture?(Ge.setTexture3D(U,0),Le=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Le=k.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Le=k.TEXTURE_2D),pe.activeTexture(k.TEXTURE0),pe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),pe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pe.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let gi=pe.getParameter(k.UNPACK_ROW_LENGTH),wt=pe.getParameter(k.UNPACK_IMAGE_HEIGHT),zo=pe.getParameter(k.UNPACK_SKIP_PIXELS),ii=pe.getParameter(k.UNPACK_SKIP_ROWS),ih=pe.getParameter(k.UNPACK_SKIP_IMAGES);pe.pixelStorei(k.UNPACK_ROW_LENGTH,kt.width),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,kt.height),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,ze),pe.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,mt);let ro=A.isDataArrayTexture||A.isData3DTexture,Vo=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let vt=Ue.get(A),zn=Ue.get(U),Nr=Ue.get(vt.__renderTarget),zt=Ue.get(zn.__renderTarget);pe.bindFramebuffer(k.READ_FRAMEBUFFER,Nr.__webglFramebuffer),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Cn=0;Cn<Ee;Cn++)ro&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,q,mt+Cn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,Me,ln+Cn)),k.blitFramebuffer(ze,Xe,ze+Ie,Xe+be,Ne,ut,Ne+Ie,ut+be,k.DEPTH_BUFFER_BIT,k.NEAREST);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ue.has(A)){let vt=Ue.get(A),zn=Ue.get(U);pe.bindFramebuffer(k.READ_FRAMEBUFFER,z),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let Nr=0;Nr<Ee;Nr++)ro?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vt.__webglTexture,q,mt+Nr):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vt.__webglTexture,q),Vo?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zn.__webglTexture,Me,ln+Nr):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,zn.__webglTexture,Me),q!==0?k.blitFramebuffer(ze,Xe,ze+Ie,Xe+be,Ne,ut,Ne+Ie,ut+be,k.COLOR_BUFFER_BIT,k.NEAREST):Vo?k.copyTexSubImage3D(Le,Me,Ne,ut,ln+Nr,ze,Xe,Ie,be):k.copyTexSubImage2D(Le,Me,Ne,ut,ze,Xe,Ie,be);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Vo?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Le,Me,Ne,ut,ln,Ie,be,Ee,Ot,ni,kt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Le,Me,Ne,ut,ln,kt.width,kt.height,Ee,Ot,kt.data):k.texSubImage3D(Le,Me,Ne,ut,ln,Ie,be,Ee,Ot,ni,kt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,Ne,ut,Ie,be,Ot,ni,kt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,Ne,ut,kt.width,kt.height,Ot,kt.data):k.texSubImage2D(k.TEXTURE_2D,Me,Ne,ut,Ie,be,Ot,ni,kt);pe.pixelStorei(k.UNPACK_ROW_LENGTH,gi),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,zo),pe.pixelStorei(k.UNPACK_SKIP_ROWS,ii),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,ih),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Le),pe.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){Y=0,I=0,V=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var tR=`
attribute vec3 centre,axis,noon,evening;
attribute float radius;
uniform vec2 viewport;
uniform float dusk;
varying vec3 color,normalV,centerV;
varying vec2 kernel;
varying float sigma;
void main(){
 vec3 p=(viewMatrix*vec4(centre*.0005,1.)).xyz;
 float z=-p.z;
 gl_Position=vec4(2.,2.,2.,1.);
 if(z<.055)return;
 vec3 n=normalize(mat3(viewMatrix)*axis);
 if(dot(n,p)>-.015*z)return;
 vec4 clip=projectionMatrix*vec4(p,1.);
 if(any(greaterThan(abs(clip.xy),vec2(z+.16))))return;
 // covariance C = s\xB2 I + (sNormal\xB2 - s\xB2) n n\u1D40.
 // Project the 3D covariance with the perspective Jacobian J, then factor
 // J C J\u1D40 into two screen-space ellipse axes using Cholesky.
 float s=.0001*radius;
 vec2 f=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*viewport*.5/z;
 vec3 jx=vec3(1.,0.,p.x/z)*f.x*s;
 vec3 jy=vec3(0.,1.,p.y/z)*f.y*s;
 vec2 a=vec2(dot(jx,n),dot(jy,n))*.993;
 float l00=sqrt(max(.25,dot(jx,jx)-a.x*a.x+.25));
 float l10=(dot(jx,jy)-a.x*a.y)/l00;
 float l11=sqrt(max(.25,dot(jy,jy)-a.y*a.y-l10*l10+.25));
 kernel=position.xy*2.55;
 vec2 offset=mat2(l00,l10,0.,l11)*kernel;
 clip.xy+=2.*offset*z/viewport;
 gl_Position=clip;
 color=mix(noon,evening,dusk);
 normalV=n; centerV=p; sigma=s;
}`,nR=`
uniform sampler2D depthFrame;
uniform vec2 viewport,invFocal;
uniform float weightScale;
varying vec3 color,normalV,centerV;
varying vec2 kernel;
varying float sigma;
void main(){
 float d2=dot(kernel,kernel);
 if(d2>6.5)discard;
 vec2 uv=gl_FragCoord.xy/viewport;
 float depth=2.952/(72.-texture2D(depthFrame,uv).r*71.959);
 vec3 visible=vec3((2.*uv-1.)*invFocal,-1.)*depth;
 vec3 gap=visible-centerV;
 float delta=abs(dot(gap,normalV));
 float threshold=.0019+.26*sigma+.00042*depth;
 if(delta>threshold||length(gap)>sigma*3.2+.004*depth)discard;
 float opacity=exp(-.5*d2)*(1.-smoothstep(.3*threshold,threshold,delta));
 gl_FragColor=vec4(color,1.)*(opacity*weightScale);
}`,kv;function zv(){return kv??(kv=(async()=>{let{blob:r,count:e,stride:t}=window.gaussians,n=r,i=new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(t!==16||i.length!==16*e)throw Error("Invalid Gaussian data");let s=new Int16Array(e*3),o=new Int8Array(e*3),a=new Uint8Array(e*3),l=new Uint8Array(e*3);for(let p=0;p<3;p++)for(let _=0,m=p;_<e;_++,m+=3)s[m]=i[_+2*p*e]|i[_+(2*p+1)*e]<<8,o[m]=i[_+(6+p)*e],a[m]=i[_+(10+p)*e],l[m]=i[_+(13+p)*e];let c=new Xn,u={depthFrame:{value:null},viewport:{value:new Ae},invFocal:{value:new Ae},dusk:{value:0},weightScale:{value:1}},d=new Yn({uniforms:u,vertexShader:tR,fragmentShader:nR,transparent:!0,blending:Hc,blendSrc:gl,blendDst:gl,blendEquation:ts,depthWrite:!1,depthTest:!1}),h=new oi(2,2),f=p=>(Math.floor(s[p*3]/1800)*32+Math.floor(s[p*3+2]/1800)+16)*16+Math.floor(s[p*3+1]/1800);for(let p=0,_;p<e;p=_){let m=f(p);for(_=p+1;_<e&&f(_)===m;_++);let g=new fl;g.setIndex(h.index),g.setAttribute("position",h.attributes.position);for(let[w,y]of[["centre",s],["axis",o],["noon",a],["evening",l]])g.setAttribute(w,new tr(y.subarray(p*3,_*3),3,w!=="centre"));g.setAttribute("radius",new tr(i.subarray(e*9+p,e*9+_),1)),g.instanceCount=_-p;let v=new F().fromArray(s,3*p).multiplyScalar(1/1800).floor().addScalar(.5).multiplyScalar(.9);g.boundingSphere=new qn(v,.87),c.add(new ht(g,d))}return{uniforms:u,scene:c,count:e}})())}async function iR(r,e,t){let n=r,i=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),s=new Uint16Array(await new Response(i).arrayBuffer());if(s.length!==e*t)throw Error("Incomplete range image");for(let l=0;l<s.length;l++)l%e&&(s[l]+=s[l-1]);let o=new Uint8Array(e*t*4);for(let l=0;l<t;l++){let c=l>0?-e:0,u=l<t-1?e:0;for(let d=0;d<e;d++){let h=d+e*l,f=s[h],p=h+(d===0?e-1:-1),_=h+(d===e-1?1-e:1),m=Math.min(s[p],s[_],s[h+c],s[h+u],s[p+c],s[_+c],s[p+u],s[_+u]),g=Math.max(s[p],s[_],s[h+c],s[h+u],s[p+c],s[_+c],s[p+u],s[_+u]),v=Math.max(f-m,(g-f)*.56),w=Math.max(0,Math.min(1,(170-v)/110));o[h*4]=f&255,o[h*4+1]=f>>>8,o[h*4+2]=255*w*w,o[h*4+3]=255}}let a=new As(o,e,t,Ti,$t);return a.magFilter=a.minFilter=Et,a.wrapS=Ui,a.generateMipmaps=!1,a.needsUpdate=!0,a}var ig,Vv=["p","s","e","b","t","a"];async function rR(r,e){return ig||(ig=(async()=>{await Promise.all([r("visibility"),r("rays")]);let{width:t,height:n,origins:i,maps:s}=window.visibility;if(e=[...e,[2.7,1.545,-6.84]],i.length!==e.length||i.some((c,u)=>c.some((d,h)=>Math.abs(d-e[u][h])>.001)))throw Error("Mismatched panorama origins");if(window.rays.width!==t||window.rays.height!==n)throw Error("Range resolution mismatch");let o=[];for(let c of[...s,...window.rays.maps])o.push(await iR(c,t,n));let a=new Uint8Array(t*n*4*9);for(let c=0;c<9;c++)a.set(o[c].image.data,c*t*n*4);let l=new ho(a,t,n,9);return l.magFilter=l.minFilter=Et,l.wrapS=Ui,l.generateMipmaps=!1,l.needsUpdate=!0,{array:l,origins:i.concat(window.rays.origins).map(c=>new F(...c)),pixel:new Ae(1/t,1/n)}})()),ig}async function Gv(r,e,t,n){let i=rR(t,n),s=e?Vv.concat(["j","k","h"]):Vv,o=Promise.all(s.map(async(c,u)=>u>=6&&(await t(c+5),!window[c+5])?null:r(c+(e?5:1)))),[a,l]=await Promise.all([i,o]);return{...a,colors:l}}function Hv(r,e){let t=new Ln(1,1,{type:e?Kn:$t,depthBuffer:!1}),n=new Oe;return(i,s,o,a,l)=>{(t.width!==a.x||t.height!==a.y)&&t.setSize(a.x,a.y);let c=s.uniforms;c.depthFrame.value=o,c.dusk.value=+l,c.viewport.value.copy(a),c.invFocal.value.set(1/i.projectionMatrix.elements[0],1/i.projectionMatrix.elements[5]),c.weightScale.value=e?1:.0625,r.getClearColor(n);let u=r.getClearAlpha();return r.setClearColor(0,0),r.setRenderTarget(t),r.render(s.scene,i),r.setRenderTarget(null),r.setClearColor(n,u),t.texture}}function Wv(){let r={eyeToWorld:{value:new Ze},pitchSize:{value:new Ae},captureOrigin:{value:Array.from({length:6},()=>new gt)},cutoff2:{value:0}};for(let e=0;e<6;e++)r["photo"+e]={value:null};return r.rangeArray={value:null},r}function Xv(r,e,t){r.rangeArray.value=e.array,r.eyeToWorld.value.copy(t.matrixWorld),r.pitchSize.value.copy(e.pixel);let n=e.colors.map((i,s)=>({i:s,d:i?e.origins[s].distanceToSquared(t.position):96})).sort((i,s)=>i.d-s.d);r.cutoff2.value=n[6]?.d??96;for(let i=0;i<6;i++){let s=n[i].i,o=e.origins[s];r.captureOrigin.value[i].set(o.x,o.y,o.z,s),r["photo"+i].value=e.colors[s]}}var qv=`
uniform mat4 eyeToWorld;
uniform vec4 captureOrigin[6];
uniform float cutoff2;
uniform vec2 pitchSize;
uniform sampler2D photo0,photo1,photo2,photo3,photo4,photo5;
uniform highp sampler2DArray rangeArray;

float depthError(float depthImage,vec2 uv,float expected){
 vec3 b=texture(rangeArray,vec3(uv,depthImage)).rgb;
 return abs(dot(b.rg,vec2(255.,65280.))-expected)+(1.-b.b)*75.;
}
void projectPoint(inout vec4 sum,vec3 P,vec3 eye,vec3 toward,vec3 N,vec3 source,sampler2D photo,float depthImage){
 vec3 v=P-source;
 float r=max(.01,length(v));
 vec3 d=v/r;
 vec2 st=vec2(.5+atan(d.x,-d.z)*.1591549430919,.5+asin(clamp(d.y,-1.,1.))*.31830988618379);
 float gap=distance(source,eye);
 float similarity=max(.0,dot(d,toward));
 float incidence=clamp(dot(-d,N),0.,1.);
 float exact=1.-smoothstep(.004,.153,gap);
 float falloff=1.-smoothstep(.34*cutoff2,cutoff2,gap*gap);
 if(falloff<.0001)return;
 float expected=log(1.+r)*8192.;
 if(exact>.999){
  sum+=vec4(textureLod(photo,st,0.).rgb,1.)*64.;
  return;
 }
 vec2 fracPart=fract(st/pitchSize-.5);
 vec2 uv=st-fracPart*pitchSize;
 float a=depthError(depthImage,uv,expected);
 float b=depthError(depthImage,uv+vec2(pitchSize.x,0.),expected);
 float c=depthError(depthImage,uv+vec2(0.,pitchSize.y),expected);
 float e=depthError(depthImage,uv+pitchSize,expected);
 bool floorPatch=P.y<.03 && P.y>-.045;
 float tolerance=floorPatch?mix(88.,21.,incidence):mix(50.,15.,sqrt(incidence));
 vec4 ok=1.-smoothstep(vec4(tolerance*.55),vec4(tolerance*1.5),vec4(a,b,c,e));
 float inside=mix(mix(ok.x,ok.y,fracPart.x),mix(ok.z,ok.w,fracPart.x),fracPart.y);
 float visibility=floorPatch?smoothstep(.035,.52,inside):smoothstep(.24,.88,inside);
 float resolution=clamp(distance(eye,P)/r,.075,1.);
 visibility*=resolution*resolution;
 float orient=mix(.012,1.,incidence);
 float angle=similarity*similarity;
 float locality=1./(.18+gap*gap);
 float angular=(.025+.975*angle*angle);
 float weight=visibility*angular*orient*locality;
 // Near silhouettes relax visibility only close enough to the optical centre.
 float radius=clamp(gap/max(r,.14),0.,1.);
 float direct=exact*(1.-smoothstep(.018,.112,radius));
 weight=mix(weight*falloff,64.,direct*direct);
 if(weight<.00002)return;
 vec3 radiance=textureLod(photo,st,clamp(log2(r/max(distance(eye,P),.02))*.44,0.,1.35)).rgb;
 sum+=vec4(radiance,1.)*weight;
}
float fidelity=0.;
vec3 transfer(vec3 cameraSpace,vec3 planeN,vec3 original){
 vec3 eye=eyeToWorld[3].xyz;
 vec3 worldPoint=(eyeToWorld*vec4(cameraSpace,1.)).xyz;
 vec3 N=normalize(mat3(eyeToWorld)*planeN);
 vec3 ray=normalize(worldPoint-eye);
 float interior=smoothstep(-.33,.28,eye.x);
 if(interior<.001)return original;
 vec4 total=vec4(0.);
 projectPoint(total,worldPoint,eye,ray,N,captureOrigin[0].xyz,photo0,captureOrigin[0].w);
 projectPoint(total,worldPoint,eye,ray,N,captureOrigin[1].xyz,photo1,captureOrigin[1].w);
 projectPoint(total,worldPoint,eye,ray,N,captureOrigin[2].xyz,photo2,captureOrigin[2].w);
 projectPoint(total,worldPoint,eye,ray,N,captureOrigin[3].xyz,photo3,captureOrigin[3].w);
 projectPoint(total,worldPoint,eye,ray,N,captureOrigin[4].xyz,photo4,captureOrigin[4].w);
 projectPoint(total,worldPoint,eye,ray,N,captureOrigin[5].xyz,photo5,captureOrigin[5].w);
 vec3 value=total.rgb/max(.000001,total.w);
 float trust=total.w/(total.w+.0028);

 float confidence=trust*interior;
 if(worldPoint.x<0.)confidence*=mix(.22,1.,smoothstep(.5,8.,total.w));
 float glassZone=1.-smoothstep(.02,.10,abs(worldPoint.x+.11));
 if(worldPoint.y<2.55&&abs(worldPoint.z+.94)<.65)confidence*=1.-glassZone;
 // Mirrors are view-dependent. Prefer the continuously reflected environment
 // between capture positions instead of combining incompatible reflected lights.
 bool rearMirror=abs(worldPoint.x-3.1)<.57&&abs(worldPoint.y-2.256)<.80&&(worldPoint.z< -11.44||worldPoint.z>-.1);
 bool barMirror=worldPoint.x>6.25&&abs(worldPoint.z+4.17)<2.47&&abs(worldPoint.y-2.14)<1.10;
 if(rearMirror||barMirror)confidence*=smoothstep(.22,2.65,total.w);
 fidelity=confidence;
 return mix(original,value,confidence);
}
`;var sR=`
varying vec3 surface;
uniform float fiber;
uniform sampler2D reflectedRoom;
uniform float dusk;
float hash12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float varnish(vec2 st){
 vec2 b=floor(st),d=fract(st);
 d=d*d*(3.-2.*d);
 return mix(mix(hash12(b),hash12(b+vec2(1.,0.)),d.x),mix(hash12(b+vec2(0.,1.)),hash12(b+1.),d.x),d.y);
}
float clouds(vec2 st){
 return .5*varnish(st)+.27*varnish(st*2.07)+.15*varnish(st*4.34)+.08*varnish(st*9.51);
}
float contact(vec2 d){return exp(-dot(d,d));}
`,oR=`
 vec3 P=surface;
 vec2 d=P.xz;
 float fine=varnish((P.xz+P.yy)*480.);
 if(fiber==1.||fiber==2.){
  vec2 wood=fiber==1.?vec2(P.x+P.z,P.x-P.z)*.7071:vec2(P.y,P.z+P.x);
  float row=floor(wood.y/.118);
  if(fiber==1. && mod(floor((wood.x+.059)/.118)+row,7.)>5.94)wood=wood.yx;
  wood.y+=.018*varnish(wood*vec2(2.,6.))+.012*varnish(wood*vec2(4.,2.));
  float grain=clouds(wood*vec2(5.,129.));
  float ring=varnish(wood*vec2(13.,466.));
  diffuseColor.rgb*=.38+grain*.97+ring*.25+fine*.13;
  roughnessFactor=clamp(.255+grain*.23-.08*ring,.17,.52);
  if(fiber==1.){
   float shadow=0.;
   for(int i=0;i<3;i++){
    vec2 a=d-vec2(1.19,-2.53-float(i)*2.3);
    shadow+=.85*contact(a/.61)+.58*contact((a-vec2(0.,.66))/.33)+.58*contact((a+vec2(0.,.66))/.33);
    shadow+=.65*contact((d-vec2(3.90,-3.15-float(i)*.92))/.29);
   }
   shadow+=.88*contact((d-vec2(2.16,-10.42))/.63)+.88*contact((d-vec2(4.03,-10.42))/.63);
   shadow+=.52*exp(-abs(P.x-4.35)*3.)*smoothstep(2.8,2.,abs(P.z+4.12));
   shadow+=.46*exp(-abs(P.z+10.95)*3.);
   diffuseColor.rgb*=max(.11,1.-shadow);
  }
 }
 if(fiber==3.){
   vec2 uv=vec2(P.x-P.y,P.z+.53*P.y);
   float rock=clouds(uv*2.+clouds(uv*4.5)*.6);
   float vein=1.-smoothstep(.002,.022,abs(rock-.48));
   diffuseColor.rgb*=1.-vec3(.5,.55,.52)*vein-vec3(.18)*rock+.11*fine;
   roughnessFactor=.18+rock*.1;
 }
 if(fiber==4.)diffuseColor.rgb*=.85+.18*clouds((P.xx+P.zy)*14.)+.11*fine;
 if(fiber==5.)diffuseColor.rgb*=.61+.43*clouds((P.xy+P.zz)*44.)+.26*fine;
 if(fiber==6.)diffuseColor.rgb*=.66+.33*clouds(d*3.)+.29*fine;
 if(fiber==7.){
  float facing=abs(dot(normalize(vViewPosition),normal));
  diffuseColor.a=.08+.73*pow(1.-facing,2.5);
 }
 if(fiber==8.){
  float facing=abs(dot(normalize(vViewPosition),normal));
  diffuseColor.a=.046+.37*pow(1.-facing,3.);
 }
`.replace("smoothstep(2.8,2.,abs(P.z+4.12))","(1.-smoothstep(2.,2.8,abs(P.z+4.12)))"),aR=`
 if(P.x>-.01&&P.y<3.95&&P.z<.05&&P.z> -11.62){
  float wall=min(min(P.x,6.35-P.x),min(-P.z,11.55+P.z));
  float seam=smoothstep(0.,.39,min(P.y,3.87-P.y)+max(0.,wall));
  float aperture=.37+.73*exp(-P.x*.41);
  float bounce=.85+.18*smoothstep(0.,1.,P.y);
  vec3 skyLight=vec3(1.05,1.035,1.03)*aperture*(.64+.36*seam)*bounce;
  reflectedLight.indirectDiffuse*=mix(skyLight,vec3(.50,.46,.41),dusk);
  reflectedLight.indirectSpecular*=.82;
  if(abs(P.x-6.06)<.34 && abs(P.z+4.16)<2.47 && P.y>1.05 && P.y<2.61){
    float dist=abs(fract((P.y-1.485)/.495)-.96);
    totalEmissiveRadiance+=vec3(1.,.48,.16)*exp(-dist*6.)*(.38+dusk*.34)*diffuseColor.rgb;
  }
 }
`,Yv={value:0},Kv={value:null};function Zv(r,e){let t=e.startsWith("Oak ")?1:e==="Fluted walnut"||e==="Ebony"?2:e==="Calacatta"?3:/Limewash|Plaster|stone/.test(e)?4:/leather|linen/.test(e)?5:e==="Pavement"?6:e==="Crystal"?7:e==="Window"?8:e==="Antique mirror"?9:0;t===1&&r.color.multiplyScalar(.84),t===4&&(r.flatShading=!0),t===7&&(r.opacity=.36,r.roughness=.07,r.metalness=.19,r.envMapIntensity=2),t===8&&(r.transparent=!0,r.depthWrite=!1,r.roughness=.08,r.metalness=.85,r.color.setRGB(.55,.67,.82)),e==="Antique mirror"&&(r.flatShading=!0,r.color.setRGB(.96,.86,.71)),e==="Opaline"&&r.color.setRGB(1,.723,.435),e==="Brass"&&(r.roughness=.225),r.customProgramCacheKey=()=>"atelier2",r.onBeforeCompile=n=>{n.uniforms.reflectedRoom=Kv,n.uniforms.fiber={value:t},n.uniforms.dusk=Yv,n.vertexShader=`varying vec3 surface;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=sR+n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+oR).replace("#include <opaque_fragment>",`
   if(fiber==9. || fiber==7. || fiber==8.){
    vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 R=reflect(normalize(surface-cameraPosition),N);
    vec3 C=vec3(2.68,1.56,-3.85);
    vec3 U=normalize(R+(surface-C)*.11);
    vec2 coords=vec2(.5+atan(U.x,-U.z)*.159154943,.5+asin(clamp(U.y,-1.,1.))*.31831);
    vec3 refl=texture2D(reflectedRoom,coords).rgb;
    if(fiber==9.)outgoingLight=refl*vec3(.97,.82,.68)*.68+.015;
    else outgoingLight=outgoingLight*.22+refl*1.8;
   }
   #include <opaque_fragment>
   `).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+aR)}}function $v(r,e,t,n,i,s,o){Yv.value=s?1:0,Kv.value=o,r.environment=o,r.environmentIntensity=s?.29:.68,r.background=new Oe(s?1648716:14085119),r.fog=new Mc(s?1648716:15066076,23,51),n.color.setHex(s?16769738:16775148),n.groundColor.setHex(13870217),n.intensity=s?.56:1.79,t.color.setHex(16768955),t.intensity=s?.09:8.2,e.forEach((a,l)=>{a.intensity=(s?[6,6,5,4,2,1.8,1.8]:[2.1,2.1,1.6,1.9,.5,.7,.7])[l]});for(let a of i)a.emissiveIntensity=s?4.6:3.25,a.name==="Faubourg"&&a.color.setScalar(s?.12:2.9)}var lR=`
 varying vec2 co;
 uniform sampler2D colorImage,rangeImage;
 uniform vec2 pixel;
 uniform float nearFocus,sunset,cinema,quick,debugOnly;
 float zAt(vec2 q){return 2.952/(72.-texture2D(rangeImage,q).x*(72.-.041));}
 float luma(vec3 c){return dot(c,vec3(.24,.65,.11));}
 vec3 filmAt(vec2 q){return texture2D(colorImage,q).rgb;}
 float gate(float z){return 1./max(.43,z);}
 float grain(vec2 p){return fract(52.982*fract(.06711056*p.x+.005837*p.y));}
 void main(){
   vec3 native=filmAt(co);
   if(debugOnly>.5){gl_FragColor=vec4(native,1.);}
   else{
    vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
    vec3 n=filmAt(co+dy),s=filmAt(co-dy),e=filmAt(co+dx),w=filmAt(co-dx);
    vec3 mn=min(min(n,s),min(e,w)),mx=max(max(n,s),max(e,w));
    vec3 mid=.25*(n+s+w+e);
    float edge=smoothstep(.038,.23,luma(mx)-luma(mn));
    vec2 across=vec2(luma(e-w),luma(n-s));
    vec2 axis=vec2(-across.y,across.x)/(length(across)+.0001);
    vec2 stepUV=axis*pixel*.74;
    vec3 blend=.5*(filmAt(co+stepUV)+filmAt(co-stepUV));
    vec3 c=mix(clamp(native+.46*(native-mid),min(native,mn),max(native,mx)),mix(native,blend,.51),edge);
    float z=zAt(co);
    vec2 centre=vec2(.5,.485);
    float af=.36*gate(zAt(centre))+.16*(gate(zAt(centre+vec2(.079,0)))+gate(zAt(centre-vec2(.079,0)))+gate(zAt(centre+vec2(0.,.058)))+gate(zAt(centre-vec2(0.,.058))));
    float focus=mix(af,1.28,nearFocus);
    float bubble=abs(gate(z)-focus);
    float radial=dot(co-.5,co-.5);
    float aperture=clamp((bubble-.13)*(1.18+1.06*nearFocus+.69*cinema)+radial*.74,0.,3.35);
    float glint=grain(gl_FragCoord.xy);
    vec2 d=vec2(.285,.9585);
    vec3 pool=vec3(0.);float total=0.;
    vec3 flare=vec3(0.);
    for(int i=0;i<12;i++){
      if(quick>.5 && i==7)break;
      float k=(.5+float(i))/(12.-quick*5.);
      if(aperture>.32){
       vec2 v=co+pixel*d*sqrt(k)*aperture;
       float w=1.-.90*smoothstep(.1,.38,gate(zAt(v))-gate(z));
       pool+=filmAt(v)*w;total+=w;
      }
      vec3 a=filmAt(co+pixel*d*(1.7+28.*k*k)*(.89+.22*glint));
      flare+=a*smoothstep(.46,.90,luma(a))*(1.0-k*.66);
      d=mat2(-.73737,.67549,-.67549,-.73737)*d;
    }
    c=mix(c,pool/max(total,.0001),smoothstep(.32,1.64,aperture)*.92);
    flare/=12.-quick*5.;
    // Restore separation between dark wood, candlelight and linen.
    float y=luma(c);
    vec3 balanced=c*mix(vec3(1.01,1.,1.01),vec3(.985,1.045,1.17),sunset);
    c=mix(vec3(luma(balanced)),balanced,mix(.98,.90,sunset));
    c*=mix(.88,1.12,smoothstep(.006,.24,y));
    c+=vec3(.00065,.00165,.00385)*(1.-smoothstep(.0,.095,y));
    c+=flare*mix(vec3(.16,.139,.114),vec3(.31,.176,.084),sunset);
    c*=1.-(.54+.22*cinema)*radial;
    c=1.-(1.-min(c,.77))/(1.+max(vec3(0.),c-.77)*6.);
    gl_FragColor=vec4(max(c,vec3(0.)),1.);
   }
   #include <colorspace_fragment>
   gl_FragColor.rgb+=(grain(gl_FragCoord.xy)-.5)*.007;
 }`;function cR(r,e){let t=new Xn,n=new Yn({transparent:!0,depthWrite:!1,depthTest:!1,side:Sr,uniforms:{pixel:e,previous:{value:r},photo:{value:null},intensity:{value:0}},vertexShader:`
    varying vec3 pointWS;
    varying vec3 normalWS;
    void main(){
     pointWS=(modelMatrix*vec4(position,1.)).xyz;
     normalWS=mat3(modelMatrix)*normal;
     gl_Position=projectionMatrix*viewMatrix*vec4(pointWS,1.);
    }`,fragmentShader:`
   uniform vec2 pixel;
   uniform sampler2D previous,photo;
   uniform float intensity;
   varying vec3 pointWS;
   varying vec3 normalWS;
   vec2 spherical(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.318309886);}
   void main(){
    float front=texture2D(previous,gl_FragCoord.xy*pixel).x;
    if(gl_FragCoord.z>front+.000005)discard;
    vec3 toEye=normalize(cameraPosition-pointWS);
    vec3 N=normalize(normalWS);
    vec3 R=reflect(-toEye,N);
    vec3 L=textureLod(photo,spherical(normalize(R+(pointWS-vec3(2.68,1.56,-3.85))*.10)),1.4).rgb;
    float edge=pow(1.-clamp(abs(dot(toEye,N)),0.,1.),3.6);
    float lamps=0.;
    for(int i=0;i<3;i++){
      vec3 light=vec3(4.57,2.37+float(i)*.085,-2.52-float(i)*1.56);
      float d=length(light-pointWS);
      lamps+=smoothstep(1.-.079/(d*d),1.-.008/(d*d),dot(normalize(light-pointWS),R));
    }
    vec3 glow=L*1.7+vec3(1.,.83,.61)*(lamps*1.35+.10*edge);
    gl_FragColor=vec4(glow,intensity*min(.78,.075+.36*edge+.36*lamps+.23*L.g));
   }`}),i;return(s,o,a,l)=>{if(!i){let d=o.getObjectByName("Crystal");if(!d)return;i=new ht(d.geometry,n),t.add(i)}let c=l.origins.reduce((d,h,f)=>l.colors[f]?Math.min(d,h.distanceTo(a.position)):d,1e3);if(n.uniforms.intensity.value=yl.smoothstep(c,.006,.29),n.uniforms.intensity.value<.01||l.solo)return;n.uniforms.photo.value=l.colors[0];let u=s.autoClear;s.autoClear=!1,s.render(t,a),s.autoClear=u}}function Jv(r,e){let t=!!r.extensions.has("EXT_color_buffer_float"),n=Hv(r,t),i=new Ln(1,1,{type:t?Kn:$t,depthTexture:new zr(1,1,ir),samples:0}),s=new Xn,o=new Ds(-1,1,1,-1,0,1),a=new Yn({depthWrite:!1,depthTest:!1,uniforms:{...Wv(),serviceNight:{value:0},seconds:{value:0},salonSky:{value:null},cloud:{value:null},solo:{value:0},gain:{value:t?1:16},picture:{value:i.texture},depthMap:{value:i.depthTexture},pixel:{value:new Ae},scaleXY:{value:new Ae},fast:{value:0},exposure:{value:1}},vertexShader:"varying vec2 co;void main(){co=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 ${qv}
 varying vec2 co;
 uniform vec2 pixel,scaleXY;
 uniform sampler2D picture,depthMap;
 uniform float exposure,fast,solo,gain;
 uniform float serviceNight,seconds;
 uniform sampler2D salonSky;
 float sparkle(vec3 P, vec3 C,vec3 L){
  vec3 v=L-C, r=normalize(P-C);
  float d=dot(r,v);
  if(d<.01||d>distance(C,P)+.072)return 0.;
  vec3 axis=v-d*r;
  float delta=length(axis);
  float t=seconds+L.z*19.;
  float live=.91+.078*sin(4.6*t)+.062*sin(8.4*t+.7*sin(2.8*t));
  return live*(.23*exp(-delta*21.)+.44*exp(-delta*98.)+.14*exp(-length(axis*vec3(1.,.42,1.))*180.));
 }
 // Actual hit on the window. Beads stay attached to the glazing while walking.
 float hashRain(vec2 v){return fract(52.982*fract(.06711056*v.x+.005837*v.y));}
 vec3 glassLight(vec3 c,vec3 P,vec3 C){
   if(P.x>-.115 || C.x<.13)return c;
   vec3 dir=normalize(P-C);
   vec3 W=C+dir*((-.11-C.x)/dir.x);
   float z=-W.z;
   if(W.y<.46 || W.y>3.39 || z<1.81 || z>11.15)return c;
   vec2 uv=W.zy;
   vec2 tile=uv*vec2(53.,31.);
   vec2 id=floor(tile);
   float k=hashRain(id+43.);
   vec2 q=fract(tile)-.25-.50*vec2(k,hashRain(id-14.));
   q*=vec2(1.,1.47);
   float bead=(1.-smoothstep(.035,.145,length(q)))*smoothstep(.65,.98,k);
   float pearl=(1.-smoothstep(.007,.080,length(q+vec2(.045,.042))))*bead;
   vec3 R=reflect(dir,vec3(1.,0.,0.));
   vec3 ray=normalize(R+.085*(W-vec3(2.68,1.56,-3.85))+vec3(0.,q.y,q.x)*bead*.7);
   vec2 st=vec2(.5+atan(ray.x,-ray.z)*.15915494,.5+asin(clamp(ray.y,-1.,1.))*.31831);
   vec3 ref=textureLod(salonSky,st,2.5).rgb;
   float fresnel=.062+.44*pow(1.-abs(dir.x),3.);
   float focus=1.-smoothstep(1.4,3.4,length(C-W));
   vec3 tint=vec3(.74,.88,1.07);
   c*=mix(vec3(1.),tint,serviceNight*.69);
   return c*(1.-.05*bead)+ref*(fresnel+focus*bead*.27)+vec3(.36,.32,.27)*pearl*focus;
 }
 // Reflections of the three opal pendants on polished wood and marble.
 // Construct the virtual sources across the actual floor/countertop plane.
 vec3 sheen(vec3 P,vec3 eye,vec3 N,vec3 c){
  bool oak=P.y<.022&&P.y>-.034;
  bool top=P.y>1.0&&P.y<1.19&&P.x>3.98&&P.x<5.7&&P.z< -1.45&&P.z> -6.95;
  if(!oak&&!top)return vec3(0.);
  float facing=max(0.,dot(normalize(eye-P),N));
  float surface=smoothstep(.68,.98,N.y)*(1.-smoothstep(6.25,6.4,P.x))*smoothstep(.01,.12,P.x);
  vec3 reflected=reflect(normalize(P-eye),N);
  float gain=0.;
  for(int i=0;i<3;i++){
   vec3 L=vec3(4.57,2.37+float(i)*.085,-2.52-float(i)*1.56)-P;
   float d=length(L);
   float swath=max(0.,dot(reflected,L/d));
   gain+=(pow(swath,top?204.:52.)+.36*pow(swath,top?26.:12.))/(1.+.09*d*d);
  }
  float grain=smoothstep(.004,.19,dot(c,vec3(.28,.61,.11)));
  return gain*surface*vec3(1.,.73,.42)*(.44+grain)*(.034+.16*pow(1.-facing,3.0))*mix(.44,1.,serviceNight);
 }
 uniform sampler2D cloud;
 float linearDepth(vec2 p){
   float d=texture2D(depthMap,p).x;
   return 2.952/(72.-d*(72.-.041));
 }
 vec3 pos(vec2 p){return vec3((2.*p-1.)*scaleXY,-1.)*linearDepth(p);}
 float noise(vec2 p){return fract(52.982*fract(.06711056*p.x+.005837*p.y));}
 vec3 rolloff(vec3 v){return clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);}
 void main(){
  vec3 p=pos(co),dx=dFdx(p),dy=dFdy(p);
  vec3 n=normalize(cross(dx,dy));
  float seed=noise(gl_FragCoord.xy);
  float angle=seed*6.283;
  vec2 v=vec2(cos(angle),sin(angle));
  float occ=0.;
  vec3 soft=vec3(0.);
  vec2 radius=clamp(.175/max(.2,-p.z),.011,.135)/scaleXY;
  for(int i=0;i<16;i++){
   if(fast>.5&&i>=8)break;
   float f=(float(i)+.5)/(16.-fast*8.);
   vec2 uv=clamp(co+v*radius*(.03+f*f),.001,.999);
   vec3 diff=pos(uv)-p;
   float d=length(diff);
   occ+=max(0.,dot(n,diff)/(.0002+d)-.066)*(1.-smoothstep(.025,.48,d));
   if(i<8){
    vec3 h=texture2D(picture,co+v*pixel*(1.+f*36.)).rgb;
    soft+=min(vec3(3.),max(vec3(0.),h-1.05))*(1.-f);
   }
   v=mat2(-.73737,.67549,-.67549,-.73737)*v;
  }
  vec3 c=texture2D(picture,co).rgb;
  vec3 neighbours=texture2D(picture,co+pixel*vec2(.77,.28)).rgb+texture2D(picture,co+pixel*vec2(-.28,.77)).rgb+texture2D(picture,co+pixel*vec2(-.77,-.28)).rgb+texture2D(picture,co+pixel*vec2(.28,-.77)).rgb;
  c=mix(c,neighbours*.25,.27);
  c*=max(.43,1.-occ*(.134+.105*fast));
  c+=soft*.014;
  c*=exposure*(1.-.61*dot(co-.5,co-.5));
  c=mix(rolloff(c),c/(1.+c),.35);
  c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,.98);
  c*=mix(vec3(1.055,.987,.93),vec3(.90,.9,.91),smoothstep(.81,.9,exposure));
  c+=vec3(.002,.002,.003);
  vec4 accum=texture2D(cloud,co);
  vec3 srgb=accum.rgb/max(accum.a,.00001);
  vec3 light=pow(max((srgb+.055)/1.055,vec3(.0)),vec3(2.4));
  float coverage=smoothstep(.055,1.15,accum.a*gain);
  vec3 fine=transfer(p,n,c);
  float inside=smoothstep(.10,.84,eyeToWorld[3].x);
  // Diffuse lighting from the splats, high frequencies and highlights from Cycles.
  vec3 blur=vec3(0.);float norm=0.;
  for(int k=0;k<4;k++){
   vec2 delta=(k==0?vec2(1,0):k==1?vec2(-1,0):k==2?vec2(0,1):vec2(0,-1))*pixel*2.;
   vec4 s=texture2D(cloud,co+delta);
   blur+=s.rgb;norm+=s.a;
  }
  vec3 local=pow(max((blur/max(norm,.00001)+.055)/1.055,vec3(0)),vec3(2.4));
  light=max(vec3(0),light+clamp(light-local,vec3(-.08),vec3(.08))*.36);
  float mismatch=smoothstep(.05,.37,length(light-fine));
  // Reserve angular detail for the actual Cycles projection. Only fill gaps
  // with the gaussian radiance, using the mesh when neither can see the point.
  float blend=coverage*inside*mix(.76,.075,fidelity)*mix(1.,.59,mismatch*fidelity);
  vec3 center=eyeToWorld[3].xyz;
  float calibrated=1.-smoothstep(.004,.175,length(captureOrigin[0].xyz-center));
  blend*=1.-calibrated;
  vec3 pt=(eyeToWorld*vec4(p,1.)).xyz;
  if(pt.y<.06)blend*=.16; // keep fine grain on the parquet
  if(abs(pt.x-3.1)<.57&&abs(pt.y-2.256)<.80&&(pt.z< -11.44||pt.z>-.1))blend*=.08;
  if(pt.x>6.25&&abs(pt.z+4.17)<2.47)blend*=.5;
  vec3 result=mix(fine,light,blend);
  vec3 worldN=normalize(mat3(eyeToWorld)*n);
  result+=sheen(pt,center,worldN,result);
  result=glassLight(result,pt,center);
  if(center.x>.1&&serviceNight>.5){
   float glow=0.;
   for(int i=0;i<3;i++)glow+=sparkle(pt,center,vec3(1.41,.846,-2.55-2.3*float(i)));
   glow+=sparkle(pt,center,vec3(2.38,.846,-10.44))+sparkle(pt,center,vec3(4.25,.846,-10.44));
   result+=vec3(1.,.51,.15)*glow;
  }
  gl_FragColor=vec4(result,1.);
  if(solo>.5)gl_FragColor.rgb=mix(vec3(.014,.008,.006),light,smoothstep(.0,.6,accum.a*gain));
  gl_FragColor.rgb=max(vec3(.0),gl_FragColor.rgb);
 }`});s.add(new ht(new oi(2,2),a));let l=new Ae,c=new Ln(1,1,{type:t?Kn:$t,depthBuffer:!1}),u=cR(i.depthTexture,a.uniforms.pixel),d=new Xn,h={pixel:a.uniforms.pixel,colorImage:{value:c.texture},rangeImage:{value:i.depthTexture},nearFocus:{value:0},sunset:{value:1},cinema:{value:0},quick:a.uniforms.fast,debugOnly:a.uniforms.solo},f=new Yn({uniforms:h,depthWrite:!1,depthTest:!1,vertexShader:a.vertexShader,fragmentShader:lR});return d.add(new ht(new oi(2,2),f)),(p,_,m,g)=>{a.uniforms.salonSky.value=g.colors[0],a.uniforms.seconds.value=performance.now()*.001,a.uniforms.fast.value=m?1:0,a.uniforms.serviceNight.value=_?1:0,r.getDrawingBufferSize(l),(l.x!==i.width||l.y!==i.height)&&i.setSize(l.x,l.y),a.uniforms.pixel.value.set(1/l.x,1/l.y),a.uniforms.scaleXY.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),a.uniforms.exposure.value=t?_?.91:.76:.86,r.setRenderTarget(i),r.render(p,e),r.setRenderTarget(null),a.uniforms.cloud.value=n(e,g.gs,i.depthTexture,l,_),a.uniforms.solo.value=g.solo?1:0,Xv(a.uniforms,g,e),(l.x!==c.width||l.y!==c.height)&&c.setSize(l.x,l.y),h.nearFocus.value=g.seated?1:0,h.sunset.value=_?1:0,h.cinema.value=g.zoom?1:g.journey?.86:0,r.setRenderTarget(c),r.render(s,o),u(r,p,e,g),r.setRenderTarget(null),r.render(d,o)}}var ru=[["Saint-Jacques","Scallops",24],["Magret de canard","Duck breast",38],["Tarte Tatin","Tarte Tatin",14]],rr=new Set;function su(r){return r.reduce((e,t)=>e+ru[t][2],0)}var vo=(r,e)=>r===5?e?"Counter":"Comptoir":"Table "+String(r+1).padStart(2,"0");function jv(r,e,t,n){let i=r.meal.map(c=>ru[c][+e]),s=i.length>2?[i.slice(0,2).join("   \xB7   "),i[2]]:[i.join("   \xB7   "),""],o=i.length?(e?"My menu  \xB7  ":"Mon menu  \xB7  ")+su(r.meal)+" \u20AC":"",a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("viewBox","0 0 820 1070"),a.setAttribute("width","820"),a.setAttribute("height","1070"),a.innerHTML='<rect width="820" height="1070" fill="#39151e"/><path stroke="#d7b784" stroke-width="2" fill="none" d="M42 1028V410a368 368 0 0 1 736 0v618z M54 1016V410a356 356 0 0 1 712 0v606z M160 390H660 M160 662H660 M160 882H660"/><circle cx="410" cy="157" r="42" stroke="#d7b784" fill="none"/>';for(let[c,u,d]of[[170,38,"L"],[249,17,"S A I N T - G E R M A I N   /   P A R I S"],[347,90,"Lumi\xE8re"],[460,34,n+"   \xB7   "+vo(r.seat,e)],[535,39,t],[599,31,r.time+"    /    "+r.count+(e?r.count===1?" guest":" guests":r.count===1?" personne":" personnes")],[720,25,o],[780,29,s[0]],[825,29,s[1]],[936,23,r.id+"   \xB7   "+(e?"DEMO":"SIMULATION")],[978,21,e?"Fictional restaurant. No real booking.":"Restaurant fictif. Aucune r\xE9servation r\xE9elle."]]){let h=document.createElementNS(a.namespaceURI,"text");for(let[f,p]of Object.entries({x:410,y:c,"font-size":u,"font-family":"Georgia,serif","text-anchor":"middle",fill:u>30?"#fff5dc":"#e3c090"}))h.setAttribute(f,p);h.textContent=d,a.append(h)}let l=document.createElement("a");l.href=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(a)],{type:"image/svg+xml"})),l.download="Lumiere-"+r.id+".svg",l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),8e3)}var Bs=[{name:["C\xF4t\xE9 fen\xEAtre","Window"],info:["Face aux grandes baies, avec vue sur la rue.","A table by the tall windows, overlooking the street."],max:2},{name:["Le salon","Salon"],info:["Sous l\u2019arche, une banquette de velours rouge.","A red velvet banquette tucked beneath the arch."],max:4},{name:["Le bar","Bar"],info:["Au comptoir de marbre, pr\xE8s des barmen.","A stool at the marble counter, close to the action."],max:2}];function Mr(r=new Date){let e=Object.fromEntries(new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(r).map(t=>[t.type,t.value]));return{day:[e.year,e.month,e.day].join("-"),minute:60*Number(e.hour)+Number(e.minute)}}function ks(r,e){return new Date(Date.parse(r+"T12:00:00Z")+864e5*e).toISOString().slice(0,10)}var ld=r=>new Date(r+"T12:00:00Z").getUTCDay()===1,rg=r=>Number(r.slice(0,2))*60+Number(r.slice(-2)),cd=["12:00","12:30","13:00","13:30","19:00","19:30","20:00","20:30","21:00","21:30"],oa=[[0,1,2],[3,4],[5]];function ud({zone:r,day:e,count:t,seat:n},i=Mr(),s=[]){let o=[];if(n!=null&&!oa[r]?.includes(n)||!Bs[r]||!Number.isInteger(t)||t<1||t>Bs[r].max||e<i.day||e>ks(i.day,59)||ld(e))return o;let a=Math.floor(Date.parse(e+"T12:00:00Z")/864e5)+r*3+(n==null?0:n*2);for(let[l,c]of cd.entries())e===i.day&&rg(c)<i.minute+30||(l+a)%5===0||t>2&&(l+a)%4===1||s.some(u=>u.zone===r&&(u.seat==null||n==null||n===u.seat)&&u.day===e&&Math.abs(rg(c)-rg(u.time))<90)||o.push(c);return o}function hd(r,e=Mr(),t=e.day,n=[]){for(let i=t;i<=ks(e.day,59);i=ks(i,1))if(ud({...r,day:i},e,n).length)return i;return""}function sg(r,e=Mr(),t=[]){return typeof r.day=="string"&&/^\d{4}-\d\d-\d\d$/.test(r.day)&&Number.isFinite(Date.parse(r.day+"T12:00:00Z"))&&ks(r.day,0)===r.day&&ud(r,e,t).includes(r.time)}function Qv({dialog:r,fr:e,language:t,stop:n,nearest:i,venue:s,atSeat:o,script:a}){let l=I=>I[+t()],c=I=>r.querySelector(I),u="lumiere.booking.demo.rendezvous",d=[],h,f,p="",_=!1,m=[["Aucune","None"],["Anniversaire","Birthday"],["En amoureux","Date night"],["Repas d\u2019affaires","Business meal"]],g=()=>"LM-"+Math.random().toString(36).slice(2,8).toUpperCase().padEnd(6,"0"),v=I=>new Date(I+"T12:00:00Z").toLocaleDateString(t()?"en-GB":"fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),w=I=>I+e(I===1?" personne":" personnes",I===1?" guest":" guests");function y(){try{let I=JSON.parse(sessionStorage.getItem(u)||"[]");Array.isArray(I)&&(d=I.filter(V=>V&&/^LM-[A-Z0-9]{6}$/.test(V.id)&&Number.isInteger(V.zone)&&Number.isInteger(V.event)&&m[V.event]&&typeof V.day=="string"&&/^\d{4}-\d\d-\d\d$/.test(V.day)&&V.day>=Mr().day&&oa[V.zone]?.includes(V.seat)&&Array.isArray(V.meal)&&V.meal.length<=3&&V.meal.every(B=>Number.isInteger(B)&&B>=0&&B<3)&&sg(V,{day:V.day,minute:0})))}catch{}}function b(){try{sessionStorage.setItem(u,JSON.stringify(d))}catch{}}function S(){return d.filter(I=>I.id!==h.id)}function x(){return ud(h,Mr(),S())}function M(I){_=!1;let V=o(I);h={zone:I,seat:oa[I].includes(V)?V:oa[I][0],count:2,day:"",time:"",event:0,meal:[...rr].sort()},h.day=hd(h,Mr(),Mr().day,S())||Mr().day,f="pick"}function P(I,V=!1){if(n(),s.booking?.startsWith("https://")){window.location.assign(s.booking);return}y(),p="",V&&d.length?(h={...d.at(-1)},f="done",_=!1):M(I),Y(),r.showModal(),r.scrollTop=0}document.querySelectorAll(".reserve").forEach(I=>I.onclick=()=>P(i(),I.matches("header .reserve"))),document.querySelectorAll("[data-pin]").forEach(I=>I.onclick=()=>P(+I.dataset.pin));let E=(I,V,B,C=!1,oe=!1)=>`<button type="button" data-act="${I}" data-val="${V}" aria-pressed="${C}" ${oe?"disabled":""}>${B}</button>`,D=(I,V,B="linkBtn",C=!1)=>`<button type="button" class="${B}" data-act="${I}" ${C?"disabled":""}>${V}</button>`;function O(){let I=Mr(),V=x(),B=h.count>Bs[h.zone].max,C=hd(h,I,ks(h.day,1),S()),oe=Bs.map((ge,Se)=>E("zone",Se,`<b>${l(ge.name)}</b><small>1\u2013${ge.max} ${e("pers.","guests")}</small>`,h.zone===Se,h.count>ge.max&&h.zone!==Se)).join(""),fe=(ge,Se)=>`<div class="service"><span>${ge}</span><div class="times">${Se.map(le=>E("time",le,le,h.time===le,!V.includes(le))).join("")}</div></div>`,Ve=`<div class="slotRows">${fe(e("D\xE9jeuner","Lunch"),cd.slice(0,4))}${fe(e("D\xEEner","Dinner"),cd.slice(4))}</div>`;V.length||(Ve=`<div class="noSlots" role="status">${B?e("Pour 3 ou 4 personnes, choisissez le salon.","For 3 or 4 guests, choose the salon."):ld(h.day)?e("La maison est ferm\xE9e le lundi.","We are closed on Mondays."):e("Aucun horaire disponible pour cette date.","No times available on this date.")}<br>${B?D("salon",e("Choisir le salon \u2192","Select the salon \u2192")):C?D("next",v(C)+" \u2192"):""}</div>`);let Z=Array.from({length:7},(ge,Se)=>{let le=ks(I.day,Se),De=new Date(le+"T12:00:00Z").toLocaleDateString(t()?"en-GB":"fr-FR",{weekday:"short",timeZone:"UTC"});return E("date",le,"<small>"+De+"</small><b>"+Number(le.slice(-2))+"</b>",le===h.day,ld(le))}).join(""),de=oa[h.zone].map(ge=>E("seat",ge,vo(ge,t()),h.seat===ge)).join("");return`<div class="zones">${oe}</div>
   <div class="seatPick">${de}</div>
   <div class="dayRow" aria-label="${e("Sept prochains jours","Next seven days")}">${Z}</div>
   <div class="bookFields"><label>${e("Date de visite","Date")}<input aria-label="Date" type="date" id="visitDate" min="${I.day}" max="${ks(I.day,59)}" value="${h.day}" required></label>
   <div><div>${e("Couverts","Guests")}</div><div class="stepper"><button data-act="minus" aria-label="${e("Retirer un couvert","Remove guest")}" ${h.count===1?"disabled":""}>\u2212</button><strong>${h.count}</strong><button data-act="plus" aria-label="${e("Ajouter un couvert","Add guest")}" ${h.count===4?"disabled":""}>+</button></div></div></div>
   <div class="dateNote">${v(h.day)} \xB7 ${e("heure de Paris","Paris time")}</div>
   ${Ve}
   ${p?`<div role="alert" class="warning">${p}</div>`:""}
   ${D("review",e("Continuer","Continue")+(h.time?" \xB7 "+h.time:"")+"  \u2192","bookMain",!V.includes(h.time))}
   <div class="bookLinks">${_?D("discard",e("Conserver la r\xE9servation","Keep original booking")):d.length?D("list",e("Mes r\xE9servations","My bookings")+" ("+d.length+")"):""}</div>`}function N(){let I=(V,B)=>`<div><dt>${V}</dt><dd>${B}</dd></div>`;return`<dl class="recap">${I(e("Espace","Area"),l(Bs[h.zone].name)+" \xB7 "+vo(h.seat,t()))}${I("Date",v(h.day))}${I(e("Heure","Time"),h.time+" \xB7 Paris")}${I(e("Couverts","Party"),w(h.count))}${h.meal.length?I(e("Ma s\xE9lection","My menu"),h.meal.map(V=>ru[V][+t()]).join(" \xB7 ")+" \u2014 "+su(h.meal)+" \u20AC"):""}${h.event&&f!=="review"?I("Occasion",l(m[h.event])):""}</dl>`}function z(){return'<div class="preferences"><b>'+e("Mes envies","Menu preferences")+"</b><div>"+ru.map((I,V)=>E("meal",V,I[+t()]+" \xB7 "+I[2]+" \u20AC",h.meal.includes(V))).join("")+"</div><small>"+e("Une portion de chaque plat choisi. Ni commande, ni paiement.","One of each selected dish. No order or payment.")+"</small></div>"}function H(){if(f==="pick")return O();if(f==="review")return N()+z()+`<div class="occasion">${e("Occasion \xB7 facultatif","Occasion \xB7 optional")}<div>${m.map((I,V)=>E("event",V,l(I),h.event===V)).join("")}</div></div>`+D("confirm",_?e("Enregistrer la modification","Save changes"):e("Confirmer la simulation","Confirm demo booking"),"bookMain")+D("back",e("\u2190 Modifier ma s\xE9lection","\u2190 Edit selection"));if(f==="done")return`<div class="stamp">\u2713 &nbsp; ${e("Simulation","Demo")} &nbsp; / &nbsp; ${h.id}</div>`+N()+D("saveTicket",e("T\xE9l\xE9charger mon invitation \u2193","Download invitation \u2193"),"ticketLink")+D("close",e("Retour \xE0 la visite","Back to the tour"),"bookMain")+`<div class="bookLinks">${D("edit",e("Modifier","Edit"))}${D("cancel",e("Annuler","Cancel booking"))}${D("list",e("Mes r\xE9servations","My bookings")+" ("+d.length+")")}</div>`;if(f==="cancel")return N()+D("remove",e("Oui, annuler la simulation","Yes, cancel demo booking"),"bookMain")+D("discard",e("Non, conserver","No, keep booking"));if(f==="removed")return`<p class="explain">${e("Le cr\xE9neau est \xE0 nouveau disponible dans cette d\xE9mo.","The time is available again in the demo.")}</p>`+D("new",e("R\xE9server \xE0 nouveau","Book again"),"bookMain")+D("close",e("Retour \xE0 la visite","Back to the tour"));if(f==="list")return'<div class="bookList">'+d.slice().reverse().map(I=>`<button data-act="detail" data-val="${I.id}"><strong>${l(Bs[I.zone].name)} \xB7 ${vo(I.seat,t())} \xB7 ${w(I.count)}</strong><span>${v(I.day)} \xB7 ${I.time} \u2197</span></button>`).join("")+"</div>"+D("new",e("Nouvelle r\xE9servation","New booking"),"bookMain")}function Y(I=""){let V={pick:e("Votre table","Your table"),review:e("Votre visite","Your visit"),done:e("R\xE9servation simul\xE9e","Demo confirmed"),cancel:e("Annuler la r\xE9servation ?","Cancel this booking?"),removed:e("R\xE9servation annul\xE9e","Booking cancelled"),list:e("Mes r\xE9servations","My bookings")},B=Bs[h.zone];r.dataset.step=f;let C={pick:1,review:2,done:3}[f];r.innerHTML=`<div class="bookingGrid">
   <aside class="areaPhoto zone${h.zone}"><span class="label">LUMI\xC8RE &nbsp; / &nbsp; PARIS</span>
   <div><div class="seatCode">${vo(h.seat,t())}</div><h3>${l(B.name)}</h3><p>${l(B.info)}</p></div></aside>
   <section class="bookPanel">
   <button class="xBook" data-act="close" aria-label="${e("Fermer","Close")}">\xD7</button>
   <div class="bookOver">${e("R\xE9servation","Reservation")}${C?" &nbsp; "+C+" / 3":""} &nbsp; \xB7 &nbsp; ${e("D\xE9mo","Demo")}</div>
   <h2 id="bookingTitle" tabindex="-1">${V[f]}</h2>
   ${H()}
   <div class="privacy">${e("Simulation locale. Aucune r\xE9servation r\xE9elle, aucun envoi.","Local simulation. No real booking or information sent.")}</div>
   </section></div>`;let oe=c(".areaPhoto");uR(oe,["w","t","v","l","r","b"][h.seat]+(h.time&&h.time<"16:00"?1:5),a).catch(()=>{}),I?c(I)?.focus({preventScroll:!0}):(r.scrollTop=0,r.open&&c("#bookingTitle").focus({preventScroll:!0}))}r.onchange=I=>{if(I.target.id==="visitDate"){if(!I.target.validity.valid){I.target.reportValidity(),h.time="",c('[data-act="review"]').disabled=!0;return}h.day=I.target.value,h.time="",p="",Y("#visitDate")}},r.onclick=I=>{let V=I.target.closest("button[data-act]");if(!V||V.disabled)return;let B=V.dataset.act,C=V.dataset.val,oe="";if(p="",B==="saveTicket"){jv(h,t(),v(h.day),l(Bs[h.zone].name));return}if(B==="close"){r.close();return}if(B==="meal"&&(h.meal=h.meal.includes(+C)?h.meal.filter(fe=>fe!==+C):h.meal.concat(+C).sort(),oe='[data-act="meal"][data-val="'+C+'"]'),["zone","date","seat","plus","minus","time","event","next","salon"].includes(B))if(oe='[data-act="'+B+'"]'+(C?'[data-val="'+C+'"]':""),B==="event")h.event=+C;else if(B==="time")h.time=C;else{if(B==="zone"||B==="salon"){let fe=B==="zone"?+C:1;h.zone!==fe&&(h.zone=fe,h.seat=oa[fe][0])}B==="date"&&(h.day=C),B==="seat"&&(h.seat=+C),(B==="plus"||B==="minus")&&(h.count+=B==="plus"?1:-1),B==="next"&&(h.day=hd(h,Mr(),ks(h.day,1),S())||h.day),x().includes(h.time)||(h.time="")}if(B==="review"||B==="confirm"){if(B==="review"&&!c("#visitDate").reportValidity())return;sg(h,Mr(),S())?B==="review"?f="review":(d=S(),h.id=h.id||g(),d.push({...h}),b(),rr.clear(),h.meal.forEach(fe=>rr.add(fe)),f="done",_=!1):(f="pick",h.time="",p=e("Choisissez un horaire disponible.","Please select an available time."))}B==="back"&&(f="pick"),B==="list"&&(f="list"),(B==="discard"||B==="detail")&&(h={...d.find(fe=>fe.id===(C||h.id))},_=!1,f="done"),B==="edit"&&(_=!0,f="pick"),B==="cancel"&&(f="cancel"),B==="remove"&&(d=S(),b(),f="removed"),B==="new"&&M(h.zone),Y(oe)}}var og=new Map;async function uR(r,e,t){let n=e+(innerWidth<=720?"-wide":"-portrait");og.has(n)||og.set(n,(async()=>{await t(e);let s=new Image;s.src=window[e],await s.decode();let o=document.createElement("canvas"),a=o.getContext("2d",{willReadFrequently:!0});o.width=2048,o.height=1024,a.drawImage(s,0,0,2048,1024);let l=new Uint32Array(a.getImageData(0,0,2048,1024).data.buffer);o.width=o.height=1;let c=document.createElement("canvas"),u=c.getContext("2d"),d=n.endsWith("wide"),h=c.width=d?680:460,f=c.height=d?206:810,p=u.createImageData(h,f),_=new Uint32Array(p.data.buffer),m=e[0]==="b",g=m?1.28:-.2,v=m?-.12:d?-.49:-.44,w=Math.sin(g),y=Math.cos(g),b=Math.sin(v),S=Math.cos(v);for(let x=0;x<f;x++)for(let M=0;M<h;M++){let P=(M-h*.5)*2/Math.max(h,f),E=(f*.5-x)*2/Math.max(h,f),D=S-E*b,O=P*y+D*w,N=D*y-P*w,z=b+E*S,H=1024+Math.atan2(O,N)*1024/Math.PI+2048&2047,Y=Math.min(1023,Math.max(0,512-Math.atan2(z,Math.hypot(O,N))*1024/Math.PI))|0;_[M+h*x]=l[Y*2048+H]}return u.putImageData(p,0,0),c.toDataURL("image/jpeg",.92)})());let i=await og.get(n);r.isConnected&&(r.style.backgroundImage='linear-gradient(175deg,#1a0c0980,transparent 30%,#220a0b29 56%,#190604e6),url("'+i+'")')}var _e=r=>document.querySelector(r),Jn=r=>[...document.querySelectorAll(r)],cn=(r,e)=>_e(r).onclick=e,wr=(r,e,t)=>Math.min(t,Math.max(e,r)),Bi=window.venue||{};if(Bi.name&&Bi.address&&Bi.url&&Bi.description&&Bi.publish===!0){let r=document.createElement("script");r.type="application/ld+json",r.textContent=JSON.stringify({"@context":"https://schema.org","@type":"Restaurant",name:Bi.name,address:{"@type":"PostalAddress",...Bi.address},url:Bi.url,description:Bi.description,acceptsReservations:Bi.booking||!1}),document.title=Bi.name+" \xB7 "+Bi.address.addressLocality,_e("meta[name=description]").content=Bi.description,_e("meta[name=robots]").content="index,follow",document.head.append(r)}var ls=!1,He=!1,or=!0,Gt=2,Yt=!0,Vi=!1,Tr=!1,yt=_e("#visite"),pd=_e("#loading"),li=_e("#stage"),et=(r,e)=>ls?e:r;function dg(){yd(),vR(),Ll(),by(),_e("#instructions").textContent=Ye?et("Glissez pour regarder autour de vous","Drag to look around your table"):He?et("Glissez pour regarder \xB7 Cliquez au sol pour marcher \xB7 Touchez une table pour la carte","Drag to look \xB7 Click the floor to walk \xB7 Select a table to see the menu"):et("Glissez \xE0 360\xB0 \xB7 Changez de vue avec les cercles au sol \xB7 + pour r\xE9server","Drag to look around \xB7 Tap floor rings to move \xB7 Tap + to book"),_e("#expand").title=et("Agrandir / R\xE9duire","Expand / Restore"),_e("#expand").setAttribute("aria-label",_e("#expand").title),_e("#mutePins").title=et("Afficher ou masquer les rep\xE8res","Show or hide markers"),_e("#mutePins").setAttribute("aria-label",_e("#mutePins").title),_e("#prevView").setAttribute("aria-label",et("Tourner \xE0 gauche","Turn left")),_e("#nextView").setAttribute("aria-label",et("Tourner \xE0 droite","Turn right")),Jn("[data-k]").forEach(r=>r.setAttribute("aria-label",{left:et("Regarder \xE0 gauche","Look left"),right:et("Regarder \xE0 droite","Look right"),w:et("Avancer","Move forward"),s:et("Reculer","Move back")}[r.dataset.k])),_e("#lang").textContent=ls?"FR":"EN",document.documentElement.lang=ls?"en":"fr",Yt=!0}Jn("[data-en]").forEach(r=>r.dataset.fr=r.textContent);cn("#lang",()=>{ls=!ls,Jn("[data-en]").forEach(r=>r.textContent=r.dataset[ls?"en":"fr"]),dg()});var Jt=null,cu=new xi;cu.position.set(-.11,0,-.48);var vn=null,Ye=!1,Vs=[[0,2.59,1.49,-1.48,-.015,-.075],[1.5,2.58,1.505,-1.62,-.023,-.067],[4.8,2.2,1.5,-2.72,.67,-.18],[6.9,2.26,1.498,-3.17,.49,-.14],[10.6,2.97,1.55,-4.66,-1.12,-.07],[12.4,3.12,1.54,-4.86,-1.38,-.126],[14.9,3.06,1.543,-5.29,-.61,-.08],[18.4,2.7,1.545,-6.84,.005,-.008],[21,2.72,1.53,-7.34,.24,-.127],[23.5,2.52,1.48,-6.85,1.38,-.235],[26.3,2.13,1.52,-5.45,1.98,-.26],[28.6,2.247,1.5,-4.41,1.37,-.42],[30.1,2.29,1.48,-4.177,1.12,-.45]];function hR(r){let e=Vs.findIndex(o=>o[0]>r);if(e<0)return Vs.at(-1).slice(1);let t=Vs[e-1],n=Vs[e],i=(r-t[0])/(n[0]-t[0]),s=i*i*(3-2*i);return t.slice(1).map((o,a)=>{let l=a+1,c=n[l]-o,u=(m,g)=>m*g<=0?0:2*m*g/(m+g),d=Vs[e-2],h=Vs[e+1],f=n[0]-t[0],p=d?u((o-d[l])/(t[0]-d[0]),c/f)*f:0,_=h?u(c/f,(h[l]-n[l])/(h[0]-n[0]))*f:0;return o+c*s+i*(1-i)*((1-i)*p-i*_)})}function yd(){_e("#guide").textContent=vn?et("\u2161 Arr\xEAter","\u2161 Stop"):et("\u25B6 Visite guid\xE9e","\u25B6 Guided tour"),_e("#sit").textContent=Ye?et("Se lever","Stand up"):et("S\u2019attabler","Take a seat")}var Ai=new Ae,uu=matchMedia("(prefers-reduced-motion: reduce)"),ey=0,hu=0;function xn(){yt.classList.remove("voyage"),Ai.set(0,0),hu=0,Fn&&(Qe.copy(Fn.line.curves[0].v1),Fn=null),vn=null,ki=null,Jt=null,yd(),Yt=!0}function mu(){uu.matches||_e(".sceneWash").animate([{opacity:1},{opacity:.82,offset:.13},{opacity:0}],{duration:810,easing:"ease-out"})}function fR(){if(vn){xn();return}xn(),Ye=!1,He=!0,Gt=2,Jt=null,Ei={},wo(),vn={time:0},yt.classList.add("voyage"),mu(),yd(),Qe.set(...Vs[0].slice(1,4)),ft=Vs[0][4],Kt=Vs[0][5],ar()}cn("#guide",fR);function dR(r){vn.time=Math.min(30.1,vn.time+r);let e=vn.time,[t,n,i,s,o]=hR(e);Qe.set(t,n,i),ft=s,Kt=o,Yt=!0;let a=[[0,2,"Un soir \xE0 Paris","An evening in Paris"],[7.3,3,"Le marbre du comptoir","At the marble bar"],[14.8,0,"Sous les vo\xFBtes","Beneath the arch"],[22.3,0,"Une table pour deux","A table for two"]],l=a.findLastIndex(_=>_[0]<=e),[c,u,d,h]=a[l];Gt!==u&&(Gt=u,Mg());let f=_e(".credit"),p=e-c;f.style.opacity=wr(Math.min((p-.45)/1.2,(5.05-p)/1.25),0,1),f.querySelector("em").textContent="0"+(l+1)+"   /   04",f.querySelector("strong").textContent=et(d,h),yt.style.setProperty("--elapsed",e/30.1),e>=30.1&&(xn(),wg(),gu(1))}function pR(r,e,t,n){let i=[],s=[];for(let l=0;l<t.length;l+=3){let c=t.subarray(l,l+3);(c.every(d=>Math.abs(e[3*d]+.11)<.22&&e[3*d+1]<2.51&&e[3*d+2]>-1.52&&e[3*d+2]<-.3)?s:i).push(...c)}let o=new Dn;o.setAttribute("position",new _n(e,3)),o.setIndex(s),o.computeVertexNormals();let a=new ht(o,n);return a.name="Door / "+r,a.position.copy(cu.position).negate(),cu.add(a),new Uint32Array(i)}function pg(r){if(Ye){ua(r);return}xn(),Ye=!1,yd();let e=Qe.clone(),t=ft,n=Kt,i=He&&Tr&&pu(e.x,e.z)&&e.x>=2&&e.x<=3.48&&e.z>=-9.42&&!matchMedia("(prefers-reduced-motion: reduce)").matches;if(Gt=r,Mg(),wo(),Jt=null,!i){mu(),ar();return}let s=Qe.clone(),o=ft,a=Kt;Qe.copy(e),ft=t,Kt=n,Jt={start:e,dest:s,oldYaw:t,oldPitch:n,endPitch:a,delta:Math.atan2(Math.sin(o-t),Math.cos(o-t)),t:performance.now(),duration:Math.max(1050,Math.min(6200,e.distanceTo(s)*777))}}var cs=_e("#booking"),Il=_e("#dishInfo");Jn(".close").forEach(r=>r.onclick=()=>r.parentNode.close());Qv({dialog:cs,fr:et,language:()=>ls,nearest:dy,venue:Bi,script:Rl,atSeat:r=>la??(Ye?zi:r===0?1:r===1?3:5),stop(){Il.close(),xn(),Ei={},qt=null,Yt=!0}});var mR=[[[1.19,1.11,-4.83],[1.19,1.11,-7.13],[1.19,1.11,-2.53]],[[3.07,1.36,-10.55]],[[4.34,1.31,-4.15],[4.34,1.31,-5.75],[4.34,1.31,-2.54]]].map(r=>r.map(e=>new F(...e))),mg=Jn("[data-pin]"),jt=new F,Qt=new F;function gR(){let r=li.clientWidth,e=li.clientHeight,t=[];He||Ye?jt.copy(Qe):jt.fromArray(So[Gt]);let n=_e(".extras").getBoundingClientRect().bottom-li.getBoundingClientRect().top+22,i=(_e("#instructions").offsetHeight?_e("#instructions"):_e(".tourActions")).getBoundingClientRect().top-li.getBoundingClientRect().top-28,s=_e("#arrows").getBoundingClientRect(),o=li.getBoundingClientRect();yR(r,e,n,i,t);for(let a of mg){if(Fn||Ye||He&&+a.dataset.pin!=2){a.hidden=!0;continue}let l=+a.dataset.pin,c=1/0,u;if(!Jt&&!vn&&jt.x>.4&&i>n)for(let d of mR[l]){if(jt.z<-8.5&&d.z>-8.45){let g=jt.x+(d.x-jt.x)*(-8.45-jt.z)/(d.z-jt.z);if(g<1.1||g>5.03)continue}Qt.copy(d).sub(jt);let h=Qt.length();if(He&&Qt.add(jt),Qt.project($n),Qt.z>1||Qt.z<-1)continue;let f=(1+Qt.x)*r*.5,p=(1-Qt.y)*e*.5;if(f<22||f>r-32||p<n||p>i||(f=wr(f,61,r-72),Math.abs(p-e*.48)<46&&(f<111||f>r-111)&&(p=e*.48+50),p>i||p<n))continue;let _=_e("#tools3").getBoundingClientRect();if(f+52>_.left-o.left&&p-20<_.bottom-o.top&&p+20>_.top-o.top||He&&f+56>s.left-o.left&&p+24>s.top-o.top||t.some(g=>Math.abs(f-g.x)<119&&Math.abs(p-g.y)<52))continue;let m=h*.12+Math.abs(Qt.x)+Math.abs(Qt.y)*.3;m<c&&(c=m,u={x:f,y:p})}a.hidden=!u,u&&(t.push(u),a.style.left=u.x+"px",a.style.top=u.y+"px")}}function dy(){return Ye?zi>=3?1:0:He?Qe.z<-8?1:Qe.x<.44?0:Math.sin(ft)<-.5?2:0:Gt===1?1:Math.sin(ft)<-.58?2:0}var py=[["Cr\xE8me de chou-fleur, noix dor\xE9es au beurre et huile de ciboulette.","Butter-seared scallops served over cauliflower cream with chive oil."],["Magret ros\xE9, jus r\xE9duit aux cerises et pommes de terre press\xE9es.","Rosy duck breast with a cherry reduction and pressed potatoes."],["Pommes fondantes, caramel ambr\xE9 et glace \xE0 la vanille.","Tender apples with amber caramel and vanilla ice cream."]],gg=0;Jn(".dish").forEach((r,e)=>r.onclick=()=>{gg=e,Ll(),_e("#dishPlay").hidden=e!==0;let t=_e("#dishInfo div");t.className="dishCopy",t.innerHTML=r.innerHTML,t.querySelector(".pic").style.backgroundPosition=["left","center","right"][e],_e("#dishInfo p").textContent=py[e][+ls],Il.showModal()});Jn("[data-img]").forEach(r=>r.onclick=()=>{Jn("[data-img]").forEach(e=>e.classList.toggle("on",e===r)),_e("#ambImg").src=window.galleryImages?.[r.dataset.img]||"images/"+r.dataset.img+".jpg"});cn("#showMap",()=>{let r=document.createElement("iframe");r.title="Google Maps \xB7 Saint-Germain-des-Pr\xE9s",r.src="https://www.google.com/maps?q=Saint-Germain-des-Pr%C3%A9s%2C%20Paris%2C%20France&z=15&output=embed",r.referrerPolicy="no-referrer-when-downgrade",_e(".map").replaceChildren(r)});var Mo=[[1.19,2.53,"w"],[1.19,4.83,"t"],[1.19,7.13,"v"],[2.16,10.42,"l"],[4.03,10.42,"r"]],zi=1,md=!1,Fn=null,aa=!1,Vr=0,_R=_e("#tableMenu"),fu=r=>et(r<3?"Fen\xEAtre":"Salon",r<3?"Window":"Salon")+" \xB7 0"+(r+1),_g=Mo.map((r,e)=>{let t=document.createElement("button");return t.className="seatMark",t.hidden=!0,t.onclick=()=>gu(e),_e("#pins").append(t),t}),xg=Jn(".dish");function my(){_e("#tableNo").textContent=fu(zi),_e("#fold").setAttribute("aria-label",et("Fermer la carte","Close menu")),_e("#courseList").replaceChildren(...xg.map((r,e)=>{let t=document.createElement("button");return t.className="course",t.setAttribute("aria-pressed",e===Vr),t.innerHTML="<small>"+r.querySelector("small").textContent+"</small><b>"+r.querySelector("b").innerHTML+"</b>",t.onclick=()=>{Vr=e,my(),_e("#courseList").children[e].focus({preventScroll:!0})},t})),_e("#plate").style.backgroundPosition=["left","center","right"][Vr]+" center",_e("#plateDesc").textContent=py[Vr][+ls],_e("#fold").title=_e("#fold").ariaLabel,Ll()}function bo(r){aa=r&&Ye,_R.hidden=!aa,_e("#unfold").hidden=!Ye||aa,yt.classList.toggle("dining",Ye),aa&&my()}cn("#windowReserve",()=>{la=1,document.querySelector('[data-pin="0"]').click(),la=null,cs.open&&cs.querySelector('[data-act="time"][data-val="19:30"]:not(:disabled)')?.click()});cn("#atWindow",()=>{xn(),Ei={},He=!1,or=!0,zi=1,Vr=0,Gt=4,Ye=!0,Ar=!1,bo(!1),wo(),yt.focus({preventScroll:!0}),yt.scrollIntoView({behavior:"instant"}),ar()});cn("#fold",()=>bo(!1));cn("#unfold",()=>bo(!0));function gu(r){if(Fn||!Zn)return;xn(),Ei={},zi=r,Vr=0,Gt=r>=3?1:0;let[e,t,n]=Mo[r],i=new F(e,1.17,.653-t),s=Qe.clone(),o=new F(r<3?2.33:e,1.54,r<3?.653-t:-9.13),a=!Tr||!He||Ye||s.x<.5||matchMedia("(prefers-reduced-motion: reduce)").matches,l=()=>{Fn=null,Ye=!0,Ar=!1,Qe.copy(i),Kt=-.49,ft=.09,aa=!0,bo(!0),ar()};if(a){l();return}Sg(n+(or?5:1)).catch(()=>{});let c=[s];(s.x<2||s.x>3.48||s.z<-9.4)&&c.push(new F(2.75,1.54,Math.max(-9.15,s.z))),r>=3&&c.push(new F(2.79,1.54,-9.1)),c.push(o,i);let u=new Dc;for(let h=1;h<c.length;h++)c[h].distanceTo(c[h-1])>.001&&u.add(new cl(c[h-1],c[h]));let d=Math.atan2(Math.sin(.09-ft),Math.cos(.09-ft));Fn={line:u,startTime:performance.now(),duration:wr(1260+u.getLength()*530,1800,5700),from:ft,delta:d,p:Kt,finish:l},_e("#target").style.display="none",Yt=!0,Gi()}function xR(r){let e=Fn,t=wr((r-e.startTime)/e.duration,0,1),n=t*t*(3-2*t),i=Math.min(.063,n,1-n);Qe.copy(e.line.getPoint(n)).multiplyScalar(.5),Qe.addScaledVector(e.line.getPoint(n-i),.25),Qe.addScaledVector(e.line.getPoint(n+i),.25);let s=wr((t-.18)/.82,0,1),o=s*s*(3-2*s);ft=e.from+e.delta*o,Kt=e.p+(-.49-e.p)*o,Yt=!0,t>=1&&e.finish()}function Sd(){xn(),Ye=!1,bo(!1),Gt=zi>=3?1:0;let[r,e]=Mo[zi];He?(Qe.set(zi<3?2.34:r,1.56,zi<3?.653-e:-9.09),ft=zi<3?1.06:0,Kt=-.24,Ar=!1):wo(),ar()}function gy(){if(!He)return Gt===1?3:Gt===2?0:1;let r=0,e=1/0;return Mo.forEach(([t,n],i)=>{let s=Math.hypot(Qe.x-t,Qe.z+n);s<e&&(e=s,r=i)}),r}cn("#sit",()=>Ye?Sd():gu(gy()));cn("#gsSolo",()=>{md=!md,_e("#gsSolo").setAttribute("aria-pressed",md),Yt=!0,Gi()});function vR(){for(let[r,e]of _g.entries())e.textContent=fu(r),e.setAttribute("aria-label",et("S\u2019asseoir \xB7 ","Sit at ")+fu(r));_e("#gsSolo").title="",_e("#gsSolo").setAttribute("aria-label",_e("#gsSolo").title),bo(aa)}function yR(r,e,t,n,i){for(let[s,o]of _g.entries()){let[a,l]=Mo[s];if(o.hidden=!0,!He||Ye||vn||Jt||Fn||jt.x<.46||Math.hypot(jt.x-a,jt.z+l)>6.9)continue;Qt.set(a,1.03,-l).project($n);let c=(1+Qt.x)*r/2,u=(1-Qt.y)*e/2;Qt.z>1||Qt.z<-1||c<64||c>r-64||u<t||u>n||(c<122||c>r-122)&&Math.abs(u-e*.48)<55||u>e-255&&c>r-208||i.some(d=>Math.abs(d.x-c)<121&&Math.abs(d.y-u)<42)||(o.style.left=c+"px",o.style.top=u+"px",o.hidden=!1,i.push({x:c,y:u}))}}function ty(r){if(!He||Ye||vn||Fn||jt.x<.46||yt.classList.contains("clean"))return-1;let e=li.getBoundingClientRect(),t=new F(2*(r.clientX-e.left)/e.width-1,1-2*(r.clientY-e.top)/e.height,.5).unproject($n).sub($n.position).normalize();if(t.y>=-.06)return-1;let n=jt.clone().addScaledVector(t,(.78-jt.y)/t.y);return Mo.findIndex(([i,s])=>Math.hypot(n.x-i,n.z+s)<.52&&n.distanceTo(jt)<6.9)}document.addEventListener("keydown",r=>{r.key==="Escape"&&!document.querySelector("dialog[open]")&&aa&&(r.stopImmediatePropagation(),bo(!1))});var ha=_e("#plan"),yo=_e("#pass"),_y=_e("#plate"),xy=_e("#addMeal"),vy=_e("#saveDish"),la=null,_d=1;function ag(r){return rr.has(r)?et("\u2713 Retirer de mon menu","\u2713 Remove from my menu"):et("\uFF0B Ajouter \xE0 mon menu","\uFF0B Add to my menu")}function Ll(){xy.textContent=ag(Vr),_e("#fromPass").textContent=ag(0),vy.textContent=ag(gg),_e("#menuSum").textContent=rr.size?et("Ma s\xE9lection","My menu")+"   \xB7   "+su([...rr])+" \u20AC":"",xg.forEach((r,e)=>{r.classList.toggle("kept",rr.has(e)),_e("#courseList").children[e]?.classList.toggle("kept",rr.has(e))}),_y.querySelector("span").textContent=Vr===0?et("\u25B7 Le dressage","\u25B7 Plating"):et("Agrandir \u2197","Enlarge \u2197"),_e("#planBtn").title=et("Plan de salle","Floor plan"),_e("#planBtn").ariaLabel=_e("#planBtn").title;for(let r of Jn(".close"))r.ariaLabel=et("Fermer","Close")}function vg(r){rr.has(r)?rr.delete(r):rr.add(r),Ll()}xy.onclick=()=>vg(Vr);vy.onclick=()=>vg(gg);_e("#fromPass").onclick=()=>vg(0);_e("#dishPlay").onclick=()=>{Il.close(),My()};_y.onclick=()=>Vr===0?My():xg[Vr].click();function yy(r){_d=r,Jn("[data-table]").forEach((e,t)=>{e.ariaLabel=vo(t,ls),e.setAttribute("aria-pressed",r===t)}),_e(".locationNote").textContent=(r===5?et("Le bar","Bar"):fu(r))+"   \xB7   "+et(r===3||r===4?"1 \xE0 4 couverts":"1 \xE0 2 couverts",r===3||r===4?"1 to 4 guests":"1 to 2 guests"),_e("#inspectSeat").textContent=r===5?et("Voir le bar","See the bar"):et("S\u2019attabler ici","Sit here")}cn("#planBtn",()=>{xn(),Ei={},qt=null,yy(Ye?zi:dy()===2?5:gy());let[r,e]=[24-35.5*Qe.z,18+34.2*Qe.x];_e("#here").setAttribute("transform","translate("+r+" "+e+") rotate("+-ft*180/Math.PI+")"),_e("#here").style.display=Qe.x<.4?"none":"",ha.showModal()});cn("#choosePlan",()=>_e("#planBtn").click());Jn("[data-table]").forEach((r,e)=>r.onclick=()=>yy(e));cn("#inspectSeat",async()=>{if(ha.close(),_d===5){Ye&&Sd(),He?pg(3):ua(3);return}gu(_d)});cn("#claimSeat",()=>{la=_d,ha.close(),_e('[data-pin="'+(la===5?2:la<3?0:1)+'"]').click(),la=null});var ny,Gs=0,gd=!1,Sy=-1,cg=0,Al=new Map,xd=_e("#pass input"),SR=_e("#pass canvas").getContext("2d",{alpha:!1});function iy(r){if(Al.has(r))return Al.get(r);let e=new Image,t="d"+String(r).padStart(3,"0");e.src=window.reelImages?.[t]||"cinema/"+t+".webp";let n=e.decode().then(()=>e).catch(()=>null);return Al.set(r,n),n}async function yg(r){let e=++cg,t=await iy(r);if(!(!yo.open||e!==cg||!t)){for(let n of Al.keys())Math.abs(r-n)>6&&Al.delete(n);for(let n=1;n<5&&r+n<=84;n++)iy(r+n);SR.drawImage(t,0,0,1200,816),Sy=r,xd.value=r,_e("#pass output").value=Math.round(r/84*100)+"%",_e(".serveShot small").textContent=r<22?et("I   /   La cr\xE8me","I   /   The cream"):r<53?et("II   /   Les noix","II   /   The scallops"):et("III   /   La finition","III   /   Finishing touches")}}function El(r){if(gd=r,clearTimeout(ny),_e("#playServe").textContent=r?"\u2161":"\u25B7",_e("#playServe").ariaLabel=r?"Pause":et("Lecture","Play"),!r)return;Gs>=84&&(Gs=0);let e=async()=>{if(!gd||!yo.open)return;let t=Gs;if(await yg(t),!(!gd||t!==Gs||!yo.open)){if(t>=84){El(!1);return}Gs++,ny=setTimeout(e,56)}};e()}function My(){xn(),Ei={},yo.showModal(),Gs=0,xd.ariaLabel=et("\xC9tape de dressage","Plating progress"),uu.matches?(Gs=84,yg(84),El(!1)):El(!0)}xd.oninput=()=>{El(!1),Gs=+xd.value,yg(Gs)};_e("#playServe").onclick=()=>El(!gd);yo.onclose=()=>{El(!1),cg++,Al.clear(),Sy=-1};function by(){let t=Ye?fu(zi):et(...[["La salle","Dining room"],["Le salon","The salon"],["Le seuil","The entrance"],["Le comptoir","The bar"],["\xC0 table","At the table"]][Ye?4:Gt]);_e("#tourTitle h3").textContent!==t&&(_e("#tourTitle h3").textContent=t);let n=(or?"19 h 30":"12 h 30")+"   /   PARIS VI\u1D49";_e("#tourTitle span").textContent!==n&&(_e("#tourTitle span").textContent=n)}Ll();dg();var $n=new gn(68,1,.041,72),zs=new Xn,wy=new Xn,Ty=new Is,du=new ht(new Nc(12,72,48),new Si({side:Nn,toneMapped:!1}));du.rotation.y=Math.PI/2;du.scale.z=-1;wy.add(du);var Zn,lg,ug,sr,Ay=[],hg=[],ft=0,Kt=0,ry=0,ou=0,ca={},fd={},Ei={},qt=null,Ar=!1,Qe=new F,dd;async function sy(r){let e=await fetch(r);if(!e.ok)throw Error(r+" "+e.status);return e}async function MR(r){if(/^(?:quick-)?[a-z][15]$/.test(r)||r==="rue"){window[r]="media/"+r+".webp";return}dd??(dd=sy("media/manifest.json").then(o=>o.json()).catch(o=>{throw dd=null,o}));let[e,t]=await Promise.all([dd,sy("media/"+r+".bin").then(o=>o.arrayBuffer())]),n=e[r],i=0,s=n.sizes.map(o=>{let a=new Uint8Array(t,i,o);return i+=o,a});if(i!==t.byteLength)throw Error("Incomplete file "+r);r==="room"?(window.room=n.materials,window.geo=s[0]):r==="gaussians"?window.gaussians={...n,blob:s[0]}:window[r]={...n,maps:s}}function Rl(r){return fd[r]??(fd[r]=MR(r).catch(e=>{throw delete fd[r],e}))}async function Sg(r){return ca[r]||(ca[r]=Rl(r).then(async()=>{let e=await Ty.loadAsync(window[r]);if(navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<800||/^[jkh]/.test(r)&&navigator.deviceMemory<=4){let t=document.createElement("canvas");t.width=2048,t.height=1024;let n=t.getContext("2d");n.imageSmoothingQuality="high",n.drawImage(e.image,0,0,2048,1024),e.image=t}return e.colorSpace=Vt,e.wrapS=Ui,e.anisotropy=2,e}).catch(e=>{throw delete ca[r],e})),ca[r]}function bR(r){for(let e of Object.keys(ca))e.endsWith(r)||(ca[e].then(t=>{t.env?.dispose(),t.dispose()}).catch(()=>{}),delete ca[e])}async function wR(){await Rl("room");let r=window.geo;window.geo=null;let e=await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=0;for(let[s,o,a,l,c,u]of window.room){let d=new Float32Array(new Int16Array(e,t,c*3));t+=c*6;for(let g=0;g<d.length;g++)d[g]/=840;let h=new Uint32Array(e.slice(t,t+u*4));if(t+=u*4,s==="Faubourg")continue;let f=new Oe(...o),p=new yr({color:f,roughness:a,metalness:l,side:bi,flatShading:/Oak|Plaster|iron|Joints|Pavement|Limewash|stone|plaster|Walnut|Calacatta|Ebony/i.test(s)});(s==="Patinated iron"||s==="Brass")&&(h=pR(s,d,h,p));let _=new Dn;_.setAttribute("position",new _n(d,3)),_.setIndex(new _n(h,1)),_.computeVertexNormals(),s==="Crystal"&&(p.opacity=.26,p.transparent=!0,p.depthWrite=!1,p.metalness=.52),s==="Antique mirror"&&(p.roughness=.13),["Opaline","Votive","Apartment light"].includes(s)&&p.emissive.copy(f),s==="Calacatta"&&p.color.setRGB(.82,.74,.64),s==="Fluted walnut"&&p.color.setRGB(.156,.051,.017),s==="Oxblood leather"&&p.color.setRGB(.16,.018,.025),s==="Limewash"&&p.color.setRGB(.74,.565,.406),s==="Limewash"&&(p.polygonOffset=!0,p.polygonOffsetFactor=-.39,p.polygonOffsetUnits=-1),p.name=s,Zv(p,s),hg.push(p);let m=new ht(_,p);m.name=s,m.receiveShadow=!0,m.castShadow=!/Window|Crystal|Pavement|Lutetian|glass|Apartment/.test(s),zs.add(m)}await Rl("rue");let n=await Ty.loadAsync(window.rue);n.colorSpace=Vt,n.wrapS=uo,n.anisotropy=4;let i=new Si({map:n,side:bi});i.name="Faubourg",hg.push(i);for(let s=-4;s<5;s++){let o=new ht(new oi(29,11.48),i);o.rotation.y=Math.PI*.5,o.position.set(-15.14,5.61,-5.5-s*29),s%2&&(o.scale.x=-1),zs.add(o)}for(let s of[-32,21]){let o=new ht(new oi(28,11.48),i);o.position.set(-7,5.61,s),zs.add(o)}zs.add(cu),ug=new Bc(16772314,11371359,1.4),zs.add(ug),sr=new Ns(16767385,3.5),sr.position.set(-8,5.78,.29),sr.target.position.set(3,.2,-5.32),zs.add(sr,sr.target),sr.castShadow=!0,sr.shadow.mapSize.set(2048,2048),sr.shadow.radius=2.2,sr.shadow.normalBias=.008,sr.shadow.bias=-14e-5,Object.assign(sr.shadow.camera,{left:-8,right:8,top:6,bottom:-6,near:.05,far:25}),sr.shadow.camera.updateProjectionMatrix();for(let s of[[4.42,2.1,-2.6],[4.42,2.1,-5.28],[3.04,2.47,-10.58],[2.71,2.27,-.65],[1.1,1.8,-4.7],[4.16,2.18,-11.04],[2,2.18,-11.04]]){let o=new Ls(16763281,4,5.7,1.7);o.position.set(...s),zs.add(o),Ay.push(o)}}function us(){if(!Zn)return;let r=li.clientWidth,e=li.clientHeight;r===0||e===0||(Zn.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((He?lu?865e3:218e4:41e5)/(r*e)),2)),Zn.setSize(r,e,!1),$n.aspect=r/e,$n.fov=Ar?38:He?r<e?76:r>1.65*e?56:64:r<e?84:r>1.65*e?62:72,_e("#magnify").textContent=Ar?"\u2212":"\uFF0B",$n.updateProjectionMatrix(),Yt=!0)}var So=[[2.68,1.56,-3.85,0],[3.06,1.56,-9.07,Math.PI],[2.59,1.49,-1.48,-.015],[3.12,1.54,-4.86,-1.28],[1.19,1.17,-4.177,.24]];function wo(){if(Ye){let[i,s]=Mo[zi];Qe.set(i,1.17,.653-s),ft=.09,Kt=-.49,Ar=!1,us();return}let[r,e,t,n]=So[Ye?4:Gt];Qe.set(r,e,t),ft=He&&Gt===1?0:n,Kt=He&&Gt===1?-.185:He&&Gt===3?-.14:-.075,Ar=!1,us()}function Mg(){Ye||bo(!1),_e("#gsSolo").hidden=!0;for(let[r,e]of[["#walk",He],["#pano",!He],["#day",!or],["#night",or]])_e(r).classList.toggle("on",e),_e(r).setAttribute("aria-pressed",e);yt.classList.toggle("walking",He),Jn("[data-spot]").forEach(r=>r.classList.toggle("on",!Ye&&+r.dataset.spot===Gt)),dg()}var Ey,ki=null,br=null;function Cl(){if(yt.classList.contains("expanded"))return;let r=yt.getBoundingClientRect();Math.abs(r.top)>2&&window.scrollTo({top:window.scrollY+r.top,behavior:"instant"})}var Ry=innerWidth,Cy=innerHeight,Py=!1;function Pl(){if(innerWidth!==Ry||innerHeight!==Cy)return;let r=yt.getBoundingClientRect();Py=r.top<innerHeight*.3&&r.bottom>innerHeight*.7}window.addEventListener("scroll",Pl,{passive:!0});window.addEventListener("pageshow",r=>{location.hash==="#visite"&&!r.persisted&&requestAnimationFrame(()=>{Cl(),Pl()})});window.addEventListener("resize",()=>{let r=Py&&!yt.classList.contains("expanded");Ry=innerWidth,Cy=innerHeight,r||(cs.open||ha.open||yo.open)&&location.hash==="#visite"?(Cl(),requestAnimationFrame(()=>{Cl(),Pl(),us(),Gi()})):Pl(),us()});function bg(){let r=yt.classList.toggle("expanded");_e("#expand").textContent=r?"\xD7":"\u26F6",_e("#expand").setAttribute("aria-pressed",r),r||Cl(),us()}cn("#expand",bg);_e(".nextMenu").onclick=()=>{yt.classList.contains("expanded")&&bg()};cn("#magnify",()=>{Ar=!Ar,us()});cn("#mutePins",()=>{_e("#mutePins").setAttribute("aria-pressed",yt.classList.toggle("clean"))});function vd(r,e=Kt){xn(),ki={start:performance.now(),from:ft,to:r,low:Kt,high:e},Yt=!0}cn("#prevView",()=>vd(ft+Math.PI/3));cn("#nextView",()=>vd(ft-Math.PI/3));var TR=_e("#stepMarks"),Md=[];function AR(){for(let r=0;r<4;r++){let e=document.createElement("button");e.hidden=!0,e.onclick=()=>{He?pg(r):ua(r)},TR.append(e),Md.push(e)}}function ER(){let r=li.clientWidth,e=li.clientHeight,t=e-(r<=720&&e>r?174:115),n=[];for(let[i,s]of Md.entries()){let[o,a,l]=So[i];Qt.set(o,.023,l).sub(jt);let c=vn||Fn||Jt||Qt.lengthSq()<3.46||jt.x<.44||Ye;if(!c){He&&Qt.add(jt),Qt.project($n);let u=(1+Qt.x)*r/2,d=(1-Qt.y)*e/2;c=Qt.z>1||Qt.z<-1||u<50||u>r-50||d>t||d<e*.41||n.some(h=>Math.abs(h[0]-u)<68&&Math.abs(h[1]-d)<43),c||(n.push([u,d]),s.style.left=u+"px",s.style.top=d+"px",s.title=et("Aller vers ","Go to ")+document.querySelector('[data-spot="'+i+'"]').textContent,s.setAttribute("aria-label",s.title))}s.hidden=!!c}}var oy,ay=!0;function ly(r){let e=lg??(lg=wR().catch(t=>{throw lg=null,t}));return Promise.all([e,Gv(Sg,r,Rl,So),Rl("gaussians").then(zv)])}async function ar(){clearTimeout(oy);let r=ay&&!He&&!Ye&&Gt===2;ay=!1;let e=++ou;Fn&&xn(),[...mg,...Md].forEach(t=>t.hidden=!0),_e("#target").style.display="none",Mg(),Tr=!1,pd.textContent=et("Ouverture\u2026","Loading\u2026");try{Zn||(Zn=new bl({antialias:!1,alpha:!1,powerPreference:"high-performance"}),Zn.shadowMap.enabled=!0,Zn.shadowMap.autoUpdate=!1,Zn.shadowMap.type=ea,li.append(Zn.domElement),Ey=Jv(Zn,$n),us(),AR(),RR());let t=(Ye?Mo[zi][2]:He?"p":["p","s","e","b","t"][Ye?4:Gt])+(or?5:1),n=null;He&&(n=ly(or));let[i,s]=await Promise.all([Sg(r?"quick-"+t:t),n]);if(e!==ou)return;if(bR(or?"5":"1"),He){br=s[1],br.gs=s[2],Ye&&(br.origins=br.origins.slice(),br.origins[4]=Qe.clone(),br.colors[4]=i);let o=br.colors[0];if(!o.env){let a=document.createElement("canvas");a.width=1024,a.height=512,a.getContext("2d").drawImage(o.image,0,0,1024,512),o.env=new Qo(a),o.env.colorSpace=Vt,o.env.mapping=na}$v(zs,Ay,sr,ug,hg,or,o.env),Zn.shadowMap.needsUpdate=!0}else du.material.map=i,du.material.needsUpdate=!0;Tr=!0,Yt=!0,us(),Dy(),yt.classList.add("exposed"),Gi(),pd.textContent="",wg(),r&&!navigator.connection?.saveData&&!/2g|3g/.test(navigator.connection?.effectiveType||"")&&(oy=setTimeout(async()=>{if(!(!Vi||e!==ou))try{await ly(or),e===ou&&Vi&&!Ye&&!qt&&!ha.open&&!cs.open&&!vn&&(He=!0,Qe.fromArray(So[Gt]),ar())}catch(o){console.warn("360\xB0",o.message)}},900))}catch(t){if(e===ou){if(He&&Zn){He=!1,xn(),wo(),ar();return}pd.textContent=et("Ouverture impossible. R\xE9essayez dans Chrome ou Edge avec WebGL 2.","Viewer unavailable. Try Chrome or Edge with WebGL 2."),console.error(t)}}}function ua(r){Ye=!1,xn(),Gt=r,wo(),ar()}function Iy(r){if(xn(),mu(),r===He){wo(),ar();return}if(!r&&!Ye){let e=1/0;for(let t=0;t<4;t++){let[n,i,s]=So[t],o=Math.hypot(n-Qe.x,s-Qe.z);o<e&&(Gt=t,e=o)}}He=r,He&&!Ye&&Qe.fromArray(So[Ye?4:Gt]),ar()}cn("#pano",()=>Iy(!1));cn("#walk",()=>Iy(!0));cn("#day",()=>{or=!1,mu(),ar()});cn("#night",()=>{or=!0,mu(),ar()});Jn("[data-spot]").forEach(r=>r.onclick=()=>He?pg(+r.dataset.spot):ua(+r.dataset.spot));function cy(r){let e=li.getBoundingClientRect(),t=(r.clientX-e.left)/e.width*2-1,n=1-(r.clientY-e.top)/e.height*2,i=new F(t,n,.6).unproject($n).sub($n.position).normalize();if(i.y>=-.05)return null;let s=-jt.y/i.y;return jt.clone().addScaledVector(i,Math.min(11,s))}function Ly(r){if(!r||!Tr)return;if(xn(),!He){let s=1/0,o=-1;for(let a=0;a<4;a++){if(a===Gt&&!Ye)continue;let[l,c,u]=So[a],d=Math.hypot(l-r.x,u-r.z);d<s&&(s=d,o=a)}o>=0&&ua(o);return}if(Ye){Sd();return}let e=Qe.clone(),t=e.clone(),n=Math.hypot(r.x-e.x,r.z-e.z),i=Math.ceil(n/.04);for(let s=1;s<=i;s++){let o=e.x+(r.x-e.x)*s/i,a=e.z+(r.z-e.z)*s/i;if(!pu(o,a))break;t.x=o,t.z=a}e.distanceTo(t)<.05||(Jn("[data-spot]").forEach(s=>s.classList.remove("on")),Jt={start:e,dest:t,oldYaw:ft,oldPitch:Kt,delta:0,t:performance.now(),duration:Math.max(500,e.distanceTo(t)*855)},Yt=!0)}function uy(r){if(!Tr)return;let e=jt.clone().add(new F(-Math.sin(ft)*r*2.5,0,-Math.cos(ft)*r*2.5));if(!He){if(Ye){ua(0);return}let t=[2,0,3,1],n=t.indexOf(Gt),i=(Math.cos(ft)<-.25?-1:1)*r;ua(t[(n+i+4)%4]);return}Ly(e)}function RR(){let r=Zn.domElement,e=_e("#target");r.setAttribute("aria-label","Lumi\xE8re \xB7 Visite 360\xB0 / 3D"),yt.addEventListener("click",n=>{!n.target.closest("a")&&!n.target.closest("#expand")&&!cs.open&&Cl()}),r.onpointerdown=n=>{n.isPrimary&&(xn(),qt={revealOnly:n.pointerType==="touch"&&yt.classList.contains("calm"),x:n.clientX,y:n.clientY,a:ft,b:Kt,moved:!1,id:n.pointerId},r.setPointerCapture(n.pointerId),e.style.display="none",yt.focus({preventScroll:!0}))},r.onpointermove=n=>{if(!qt){if(!He||!Tr||Ye||vn||Jt||Fn||n.pointerType==="touch")return;let a=cy(n),l=li.getBoundingClientRect(),c=ty(n)>=0;if(r.style.cursor=c?"pointer":"grab",c){e.style.display="none";return}e.style.display=a&&pu(a.x,a.z)?"block":"none",e.style.left=n.clientX-l.left+"px",e.style.top=n.clientY-l.top+"px";return}if(qt.id!==n.pointerId)return;let i=n.clientX-qt.x,s=n.clientY-qt.y;if(!qt.moved&&Math.hypot(i,s)<4)return;qt.moved=!0;let o=(Ar?.54:1)*Math.min(.0075,2.9/Math.min(1080,li.clientWidth));ft=qt.a+i*o,Kt=wr(qt.b+s*o,-1.5,1.5),Yt=!0},r.onpointerup=n=>{if(!(!qt||qt.id!==n.pointerId)){if(!qt.revealOnly&&!qt.moved&&Tr&&Math.hypot(n.clientX-qt.x,n.clientY-qt.y)<6){let i=cy(n),s=li.getBoundingClientRect(),o=ty(n);o>=0?gu(o):i&&n.clientY>s.top+s.height*.54&&!Ye?Ly(i):vd(ft+(.5-(n.clientX-s.left)/s.width)*$n.fov*.01745*$n.aspect,wr(Kt+(.5-(n.clientY-s.top)/s.height)*.8,-1.45,1.45))}qt=null}},r.onlostpointercapture=r.onpointercancel=()=>qt=null;for(let n of[...mg,...Md,..._g]){let i=null,s=!1;n.onpointerdown=o=>{s=!1,i=[o.clientX,o.clientY,ft,Kt],n.setPointerCapture(o.pointerId)},n.onpointermove=o=>{if(!i)return;let a=o.clientX-i[0],l=o.clientY-i[1];if(!s&&Math.hypot(a,l)<6)return;s||xn(),s=!0;let c=(Ar?.54:1)*Math.min(.0075,2.9/Math.min(1080,li.clientWidth));ft=i[2]+a*c,Kt=wr(i[3]+l*c,-1.5,1.5),Yt=!0,Gi()},n.onlostpointercapture=n.onpointercancel=()=>{i=null},n.addEventListener("click",o=>{s&&o.detail&&(s=!1,o.preventDefault(),o.stopImmediatePropagation())},!0)}r.onpointerleave=()=>e.style.display="none",cs.onclose=Il.onclose=()=>{Ll(),Yt=!0,Gi()},Pl();let t={KeyW:"w",KeyZ:"w",KeyS:"s",KeyQ:"a",KeyA:"a",KeyD:"d",ArrowLeft:"left",ArrowRight:"right",ArrowUp:"w",ArrowDown:"s"};document.addEventListener("keydown",n=>{if(n.key==="Escape"&&yt.classList.contains("expanded")&&!document.querySelector("dialog[open]")){bg();return}if(!Vi||yt.getBoundingClientRect().top>innerHeight*.42||yt.getBoundingClientRect().bottom<innerHeight*.5||document.querySelector("dialog[open]")||n.ctrlKey||n.metaKey||!t[n.code])return;n.preventDefault();let i=t[n.code];if(!He&&(i==="w"||i==="s")){n.repeat||uy(i==="w"?1:-1);return}!n.repeat&&(Jt||vn||ki||Fn)&&xn(),Ei[i]=1,Yt=!0}),window.addEventListener("keyup",n=>delete Ei[t[n.code]]),window.addEventListener("blur",()=>{Ei={},qt=null}),Jn("[data-k]").forEach(n=>{let i=n.dataset.k,s=0;n.onpointerdown=o=>{xn(),s=performance.now(),n.setPointerCapture(o.pointerId),Ei[i]=1},n.oncontextmenu=o=>o.preventDefault(),n.onlostpointercapture=n.onpointercancel=()=>delete Ei[i],n.onclick=o=>{o.detail&&performance.now()-s>190||(i==="w"||i==="s"?uy(i==="w"?1:-1):vd(ft+(i==="left"?1:-1)*.58))}})}var lu=!1,hy=0;function CR(){if(!He)return;(Ai.lengthSq()>2e-5||Fn||Jt||ki||vn||qt?.moved||Object.keys(Ei).length)&&(clearTimeout(hy),lu||(lu=!0,us()),hy=setTimeout(()=>{lu=!1,us(),Gi()},210))}function Dy(){if(CR(),He){let r=wr((2.4-Math.hypot(Qe.x+.11,Qe.z+.94))/.99,0,1);cu.rotation.y=-1.54*r*r*(3-2*r)}by(),$n.position.copy(He?Qe:new F),He&&!Ye&&($n.position.y+=hu),$n.rotation.set(Kt,ft,0,"YXZ"),He?(br.journey=!!vn,br.seated=Ye,br.zoom=Ar,br.solo=md,Ey(zs,or,lu,br)):Zn.render(wy,$n),gR(),ER(),Yt=!1}function pu(r,e){let t=-e;return r<=.44?r>-4.28&&(t>.74&&t<1.18||r<-1.34&&t>-.65&&t<10.8):r>.44&&r<5.87&&t>.35&&t<10.67&&!(r<1.99&&t>1.36&&t<8.33)&&!(r>3.49&&t>1.38&&t<6.77)&&!(t>7.98&&t<8.92&&(r<1.27||r>4.84))&&!(t>9.42&&(Math.abs(r-2.16)<.74||Math.abs(r-4.03)<.74))}function PR(r){if(!Vi)return;let e=Math.max(0,Math.min(.1,(r-ry)*.001));ry=r;let t=Ei;if(Tr&&!cs.open&&!Il.open&&!yo.open&&!ha.open){let n=+!!(t.w||t.z||t.arrowup)-+!!(t.s||t.arrowdown),i=+!!(t.d||t.arrowright)-+!!(t.a||t.q||t.arrowleft);if((t.left||t.right)&&(ft+=((t.left||0)-(t.right||0))*e*1.52,Yt=!0),ki){let s=wr((r-ki.start)/820,0,1),o=s*s*s*(10+s*(-15+6*s));ft=ki.from+(ki.to-ki.from)*o,Kt=ki.low+(ki.high-ki.low)*o,Yt=!0,s===1&&(ki=null)}if(vn&&He&&dR(e),Fn&&(xR(r),!Tr))return;if(Jt&&He){let s=wr((r-Jt.t)/Jt.duration,0,1),o=s*s*s*(10+s*(-15+6*s));Qe.lerpVectors(Jt.start,Jt.dest,o),ft=Jt.oldYaw+o*Jt.delta,Kt=Jt.oldPitch*(1-o)+(Jt.endPitch??-.06)*o,Yt=!0,s>=1&&(Jt=null)}if(He&&(n||i||Ai.lengthSq()>2e-5)){if((vn||Jt||Fn)&&xn(),Ye){Sd();return}let s=1.21/Math.max(1,Math.hypot(i,n)),o=uu.matches?1:1-Math.exp(-e*(i||n?8.8:12.5));Ai.x+=((i*Math.cos(ft)-n*Math.sin(ft))*s-Ai.x)*o,Ai.y+=((-i*Math.sin(ft)-n*Math.cos(ft))*s-Ai.y)*o;let a=Qe.x,l=Qe.z;pu(Qe.x+Ai.x*e,Qe.z)&&(Qe.x+=Ai.x*e),pu(Qe.x,Qe.z+Ai.y*e)&&(Qe.z+=Ai.y*e);let c=Math.hypot(Qe.x-a,Qe.z-l);ey+=c,hu=uu.matches?0:Math.min(1,c/Math.max(.001,e))*.005*Math.sin(ey*9.6),!n&&!i&&Ai.lengthSq()<=2e-5&&(Ai.set(0,0),hu=0),(n||i)&&Jn("[data-spot]").forEach(u=>u.classList.remove("on")),Yt=!0}else(n||i)&&(ft-=i*e,Kt=wr(Kt+n*e,-1.565,1.565),Yt=!0);Yt&&Dy()}}var fg;function wg(){clearTimeout(fg),yt.classList.remove("calm"),!(uu.matches||!Vi||!He||Ye||!Tr)&&(fg=setTimeout(()=>{vn||!He||Ye||Fn||!Vi||cs.open||yt.querySelector("button:focus-visible")||qt||yt.querySelector("button:hover")||yt.classList.add("calm")},vn?1e3:7200))}for(let r of["pointerdown","pointermove","focusin","keydown","click"])yt.addEventListener(r,wg,{passive:!0});function Gi(){!Vi&&Zn&&yt.getBoundingClientRect().top<innerHeight&&yt.getBoundingClientRect().bottom>0&&(Vi=!0),!(!Vi||au!==null)&&(au=requestAnimationFrame(fy),Ny=setTimeout(()=>{au!==null&&(cancelAnimationFrame(au),fy(performance.now()))},140))}var au=null,Ny=0;function fy(r){if(clearTimeout(Ny),au=null,!!Vi){try{PR(r)}catch(e){console.error(e),pd.textContent=et("Veuillez rouvrir la visite.","Please reopen the tour.");return}Tr&&!cs.open&&!Il.open&&!yo.open&&!ha.open&&(Yt||Ai.lengthSq()>2e-5||Fn||vn||ki||Jt||Object.keys(Ei).length)&&Gi()}}function _u(){let r=yt.getBoundingClientRect();if(Vi=r.bottom>0&&r.top<innerHeight,!Vi){clearTimeout(fg),yt.classList.remove("calm"),Ei={},Ai.set(0,0),hu=0;return}Vi&&!Zn&&(wo(),ar()),Gi()}new IntersectionObserver(_u,{threshold:0}).observe(yt);window.addEventListener("scroll",()=>{Vi||_u()},{passive:!0});window.addEventListener("resize",_u);window.addEventListener("pageshow",_u);location.hash==="#visite"&&(Cl(),Pl());_u();window.addEventListener("resize",Gi);window.addEventListener("keydown",Gi);window.addEventListener("keyup",Gi);document.addEventListener("visibilitychange",()=>{document.hidden||(Yt=!0,Gi())});for(let r of["click","pointerdown","pointerup","pointermove","pointercancel"])yt.addEventListener(r,e=>{(r!=="pointermove"||qt)&&Gi()},!0);var Oy="1.3.32";function zy(r,e,t){return Math.max(r,Math.min(e,t))}function IR(r,e,t){return(1-t)*r+t*e}function LR(r,e,t,n){return IR(r,e,1-Math.exp(-t*n))}function Uy(r,e){return(r%e+e)%e}var DR=.05,NR=class{constructor(){Re(this,"isRunning",!1);Re(this,"value",0);Re(this,"from",0);Re(this,"to",0);Re(this,"currentTime",0);Re(this,"lerp");Re(this,"duration");Re(this,"easing");Re(this,"onUpdate")}advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;let t=zy(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=LR(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<DR&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function OR(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var UR=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){Re(this,"wrapper");Re(this,"content");Re(this,"width",0);Re(this,"height",0);Re(this,"scrollHeight",0);Re(this,"scrollWidth",0);Re(this,"debouncedResize");Re(this,"wrapperResizeObserver");Re(this,"contentResizeObserver");Re(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Re(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Re(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=OR(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Vy=class{constructor(){Re(this,"events",{})}emit(r,...e){let t=this.events[r]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},Fy=40,FR=.875,BR=new Set(["button","checkbox","image","reset","submit"]);function kR(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&BR.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function zR({key:r,shiftKey:e},t,n,i){if(e&&r!==" ")return;let s=t*FR;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:Fy};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:Fy,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:e?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}var VR=100/6,To={passive:!1};function By(r,e){return r===1?VR:r===2?e:1}var GR=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Re(this,"element");Re(this,"options");Re(this,"touchStart",{x:0,y:0});Re(this,"lastDelta",{x:0,y:0});Re(this,"window",{width:0,height:0});Re(this,"emitter",new Vy);Re(this,"onTouchStart",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Re(this,"onTouchMove",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Re(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Re(this,"onWheel",r=>{let{deltaMode:e}=r,{deltaX:t,deltaY:n}=r,i=By(e,this.window.width),s=By(e,this.window.height);t*=i,n*=s,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:r})});Re(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,To),this.element.addEventListener("touchstart",this.onTouchStart,To),this.element.addEventListener("touchmove",this.onTouchMove,To),this.element.addEventListener("touchend",this.onTouchEnd,To)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,To),this.element.removeEventListener("touchstart",this.onTouchStart,To),this.element.removeEventListener("touchmove",this.onTouchMove,To),this.element.removeEventListener("touchend",this.onTouchEnd,To)}},ky=r=>Math.min(1,1.001-2**(-10*r)),xu=new WeakMap,Gy=class Hy{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:d=!1,orientation:h="vertical",gestureOrientation:f=h==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:g,virtualScroll:v,overscroll:w=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:S=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:P=M,stopInertiaOnNavigate:E=!1,respectReducedMotion:D=!0,smoothKeyboard:O=!1}={}){Re(this,"_isScrolling",!1);Re(this,"_isStopped",!1);Re(this,"_isLocked",!1);Re(this,"_isManuallyLocked",!1);Re(this,"_preventNextNativeScrollEvent",!1);Re(this,"_resetVelocityTimeout",null);Re(this,"_rafId",null);Re(this,"_isDraggingSelection",!1);Re(this,"_pressedNode",null);Re(this,"nestedInstances",new Set);Re(this,"_nestedSweepFrame",0);Re(this,"_adopter",null);Re(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Re(this,"isTouching");Re(this,"isIos");Re(this,"time",0);Re(this,"userData",{});Re(this,"lastVelocity",0);Re(this,"velocity",0);Re(this,"direction",0);Re(this,"options");Re(this,"targetScroll");Re(this,"animatedScroll");Re(this,"animate",new NR);Re(this,"emitter",new Vy);Re(this,"dimensions");Re(this,"virtualScroll");Re(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Re(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Re(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Re(this,"onClick",e=>{let t=e.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Re(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Re(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Re(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Re(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(kR(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let s=n;s;s=s.parentNode??s.host??null)t.push(s)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let i=zR(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Uy(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:e},t)});Re(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:i,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let c=n===0&&i===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||u&&!d)return;let h=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=t.slice(0,t.indexOf(this.rootElement)),p=this.options.prevent,_=S=>typeof p=="function"&&p?.(S)||S.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||o&&S.hasAttribute?.("data-lenis-prevent-touch")||a&&S.hasAttribute?.("data-lenis-prevent-wheel")||l&&S.hasAttribute?.("data-lenis-prevent-keyboard"),m=f.find(S=>S instanceof HTMLElement&&(_(S)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(S,{deltaX:n,deltaY:i})));if(m){d&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(S=>S instanceof HTMLElement&&_(S))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(u)return;let g=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,v=!g&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!v){s.cancelable&&s.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let w=i;this.options.gestureOrientation==="both"?w=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(w=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?w:i)>0||this.animatedScroll===this.limit&&(this._adopter?w:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let y=o&&this.options.syncTouch,b=o&&s.type==="touchend";b&&(w=Math.sign(w)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+w,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Re(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Re(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Oy,window.lenis||(window.lenis={}),window.lenis.version=Oy,h==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=ky:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:f,orientation:h,touchMultiplier:p,wheelMultiplier:_,autoResize:m,prevent:g,virtualScroll:v,overscroll:w,autoRaf:y,anchors:b,autoToggle:S,allowNestedScroll:x,naiveDimensions:P,stopInertiaOnNavigate:E,respectReducedMotion:D,smoothKeyboard:O},this.dimensions=new UR(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new GR(n,{touchMultiplier:p,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),xu.set(this.rootElement,this)}static get(e){return xu.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),xu.get(this.rootElement)===this&&xu.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:h}={}){if(this.prefersReducedMotion&&(s?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let f=e,p=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let _=null;if(typeof f=="string"?(_=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),_||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(_=f),_){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?b.left:b.top}let m=_.getBoundingClientRect(),g=getComputedStyle(_),v=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),w=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);f=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(y)?0:y)}}if(typeof f=="number"){if(f+=p,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let _=f-this.animatedScroll;_>this.limit/2?f-=this.limit:_<-this.limit/2&&(f+=this.limit)}}else f=zy(0,f,this.limit);if(f===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=h??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=ky:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(xu.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Hy({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let i=Date.now();e._lenis||(e._lenis={});let s=e._lenis,o,a,l,c,u,d,h,f,p,_;if(i-(s.time??0)>2e3){s.time=Date.now();let x=window.getComputedStyle(e);if(s.computedStyle=x,o=["auto","overlay","scroll"].includes(x.overflowX),a=["auto","overlay","scroll"].includes(x.overflowY),u=["auto"].includes(x.overscrollBehaviorX),d=["auto"].includes(x.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;h=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,_=e.clientHeight,l=h>p,c=f>_,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=h,s.scrollHeight=f,s.clientWidth=p,s.clientHeight=_,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,h=s.scrollWidth,f=s.scrollHeight,p=s.clientWidth,_=s.clientHeight,u=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",g,v,w,y,b,S;if(m==="horizontal")g=Math.round(e.scrollLeft),v=h-p,w=t,y=o,b=l,S=u;else if(m==="vertical")g=Math.round(e.scrollTop),v=f-_,w=n,y=a,b=c,S=d;else return!1;return!S&&(g>=v||g<=0)?!0:(w>0?g<v:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Uy(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Hs(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function jy(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var qi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},wu={duration:.5,overwrite:!1,delay:0},zg,jn,Zt,Rr=1e8,It=1/Rr,Lg=Math.PI*2,HR=Lg/4,WR=0,Qy=Math.sqrt,XR=Math.cos,qR=Math.sin,Bn=function(e){return typeof e=="string"},un=function(e){return typeof e=="function"},Xs=function(e){return typeof e=="number"},Nd=function(e){return typeof e>"u"},ds=function(e){return typeof e=="object"},Xi=function(e){return e!==!1},Vg=function(){return typeof window<"u"},bd=function(e){return un(e)||Bn(e)},eS=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ui=Array.isArray,YR=/random\([^)]+\)/g,KR=/,\s*/g,Wy=/(?:-?\.?\d|\.)+/gi,Gg=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ma=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Tg=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Hg=/[+-]=-?[.\d]+/,ZR=/[^,'"\[\]\s]+/gi,$R=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,tn,hs,Dg,Wg,cr={},Ed={},tS,nS=function(e){return(Ed=Nl(e,cr))&&hi},Od=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Tu=function(e,t){return!t&&console.warn(e)},iS=function(e,t){return e&&(cr[e]=t)&&Ed&&(Ed[e]=t)||cr},Au=function(){return 0},JR={suppressEvents:!0,isStart:!0,kill:!1},wd={suppressEvents:!0,kill:!1},jR={suppressEvents:!0},Xg={},Eo=[],Ng={},rS,Hi={},Ag={},Xy=30,Td=[],qg="",Yg=function(e){var t=e[0],n,i;if(ds(t)||un(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Td.length;i--&&!Td[i].targetTest(t););n=Td[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Jg(e[i],n)))||e.splice(i,1);return e},Ro=function(e){return e._gsap||Yg(Cr(e))[0]._gsap},Kg=function(e,t,n){return(n=e[t])&&un(n)?e[t]():Nd(n)&&e.getAttribute&&e.getAttribute(t)||n},Ri=function(e,t){return(e=e.split(",")).forEach(t)||e},hn=function(e){return Math.round(e*1e5)/1e5||0},en=function(e){return Math.round(e*1e7)/1e7||0},ga=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},QR=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Rd=function(){var e=Eo.length,t=Eo.slice(0),n,i;for(Ng={},Eo.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Zg=function(e){return!!(e._initted||e._startAt||e.add)},sS=function(e,t,n,i){Eo.length&&!jn&&Rd(),e.render(t,n,i||!!(jn&&t<0&&Zg(e))),Eo.length&&!jn&&Rd()},oS=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(ZR).length<2?t:Bn(e)?e.trim():e},aS=function(e){return e},ur=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},eC=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Nl=function(e,t){for(var n in t)e[n]=t[n];return e},qy=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ds(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Cd=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Su=function(e){var t=e.parent||tn,n=e.keyframes?eC(ui(e.keyframes)):ur;if(Xi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},tC=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},lS=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Ud=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Co=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},fa=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},nC=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Og=function(e,t,n,i){return e._startAt&&(jn?e._startAt.revert(wd):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},iC=function r(e){return!e||e._ts&&r(e.parent)},Yy=function(e){return e._repeat?Ol(e._tTime,e=e.duration()+e._rDelay)*e:0},Ol=function(e,t){var n=Math.floor(e=en(e/t));return e&&n===e?n-1:n},Pd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Fd=function(e){return e._end=en(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},Bd=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=en(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Fd(e),n._dirty||fa(n,e)),e},cS=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Pd(e.rawTime(),t),(!t._dur||Pu(0,t.totalDuration(),n)-t._tTime>It)&&t.render(n,!0)),fa(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-It}},fs=function(e,t,n,i){return t.parent&&Co(t),t._start=en((Xs(n)?n:!n&&Id(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==tn?Er(e,n,t):e._time)+t._delay),t._end=en(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),lS(e,t,"_first","_last",e._sort?"_start":0),Id(t)||(e._recent=t),i||cS(e,t),e._ts<0&&Bd(e,e._tTime),e},uS=function(e,t){return(cr.ScrollTrigger||Od("scrollTrigger",t))&&cr.ScrollTrigger.create(t,e)},hS=function(e,t,n,i,s){if(e0(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!jn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&rS!==Wi.frame)return Eo.push(e),e._lazy=[s,i],1},rC=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Id=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},sC=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&rC(e)&&!(!e._initted&&Id(e))||(e._ts<0||e._dp._ts<0)&&!Id(e))?0:1,a=e._rDelay,l=0,c,u,d;if(a&&e._repeat&&(l=Pu(0,e._tDur,t),u=Ol(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ol(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||jn||i||e._zTime===It||!t&&e._zTime){if(!e._initted&&hS(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?It:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Og(e,t,n,!0),e._onUpdate&&!n&&lr(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&lr(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Co(e,1),!n&&!jn&&(lr(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},oC=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Ul=function(e,t,n,i){var s=e._repeat,o=en(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:en(o*(s+1)+e._rDelay*s):o,a>0&&!i&&Bd(e,e._tTime=e._tDur*a),e.parent&&Fd(e),n||fa(e.parent,e),e},Ky=function(e){return e instanceof ci?fa(e):Ul(e,e._dur)},aC={_start:0,endTime:Au,totalDuration:Au},Er=function r(e,t,n){var i=e.labels,s=e._recent||aC,o=e.duration()>=Rr?s.endTime(!1):e._dur,a,l,c;return Bn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(ui(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Mu=function(e,t,n){var i=Xs(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Xi(l.vars.inherit)&&l.parent;o.immediateRender=Xi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new yn(t[0],o,t[s+1])},Po=function(e,t){return e||e===0?t(e):t},Pu=function(e,t,n){return n<e?e:n>t?t:n},Qn=function(e,t){return!Bn(e)||!(t=$R.exec(e))?"":t[1]},lC=function(e,t,n){return Po(n,function(i){return Pu(e,t,i)})},Ug=[].slice,fS=function(e,t){return e&&ds(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ds(e[0]))&&!e.nodeType&&e!==hs},cC=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return Bn(i)&&!t||fS(i,1)?(s=n).push.apply(s,Cr(i)):n.push(i)})||n},Cr=function(e,t,n){return Zt&&!t&&Zt.selector?Zt.selector(e):Bn(e)&&!n&&(Dg||!Fl())?Ug.call((t||Wg).querySelectorAll(e),0):ui(e)?cC(e,n):fS(e)?Ug.call(e,0):e?[e]:[]},Fg=function(e){return e=Cr(e)[0]||Tu("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Cr(t,n.querySelectorAll?n:n===e?Tu("Invalid scope")||Wg.createElement("div"):e)}},dS=function(e){return e.sort(function(){return .5-Math.random()})},pS=function(e){if(un(e))return e;var t=ds(e)?e:{each:e},n=da(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,d=i;return Bn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,p){var _=(p||t).length,m=o[_],g,v,w,y,b,S,x,M,P;if(!m){if(P=t.grid==="auto"?0:(t.grid||[1,Rr])[1],!P){for(x=-Rr;x<(x=p[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(m=o[_]=[],g=l?Math.min(P,_)*u-.5:i%P,v=P===Rr?0:l?_*d/P-.5:i/P|0,x=0,M=Rr,S=0;S<_;S++)w=S%P-g,y=v-(S/P|0),m[S]=b=c?Math.abs(c==="y"?y:w):Qy(w*w+y*y),b>x&&(x=b),b<M&&(M=b);i==="random"&&dS(m),m.max=x-M,m.min=M,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(P>_?_-1:c?c==="y"?_/P:P:Math.max(P,_/P))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Qn(t.amount||t.each)||0,n=n&&_<0?MC(n):n}return _=(m[h]-m.min)/m.max||0,en(m.b+(n?n(_):_)*m.v)+m.u}},Bg=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=en(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Xs(n)?0:Qn(n))}},mS=function(e,t){var n=ui(e),i,s;return!n&&ds(e)&&(i=n=e.radius||Rr,e.values?(e=Cr(e.values),(s=!Xs(e[0]))&&(i*=i)):e=Bg(e.increment)),Po(t,n?un(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Rr,u=0,d=e.length,h,f;d--;)s?(h=e[d].x-a,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:o,s||u===o||Xs(o)?u:u+Qn(o)}:Bg(e))},gS=function(e,t,n,i){return Po(ui(e)?!t:n===!0?!!(n=0):!i,function(){return ui(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},uC=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},hC=function(e,t){return function(n){return e(parseFloat(n))+(t||Qn(n))}},fC=function(e,t,n){return xS(e,t,0,1,n)},_S=function(e,t,n){return Po(n,function(i){return e[~~t(i)]})},dC=function r(e,t,n){var i=t-e;return ui(e)?_S(e,r(0,e.length),t):Po(n,function(s){return(i+(s-e)%i)%i+e})},pC=function r(e,t,n){var i=t-e,s=i*2;return ui(e)?_S(e,r(0,e.length-1),t):Po(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},Bl=function(e){return e.replace(YR,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(KR);return gS(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},xS=function(e,t,n,i,s){var o=t-e,a=i-n;return Po(s,function(l){return n+((l-e)/o*a||0)})},mC=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=Bn(e),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(ui(e)&&!ui(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(p){p*=d;var _=Math.min(h,~~p);return u[_](p-_)},n=t}else i||(e=Nl(ui(e)?[]:{},e));if(!u){for(l in t)jg.call(a,e,l,"get",t[l]);s=function(p){return i0(p,a)||(o?e.p:e)}}}return Po(n,s)},Zy=function(e,t,n){var i=e.labels,s=Rr,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},lr=function(e,t,n){var i=e.vars,s=i[t],o=Zt,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Eo.length&&Rd(),a&&(Zt=a),u=l?s.apply(c,l):s.call(c),Zt=o,u},vu=function(e){return Co(e),e.scrollTrigger&&e.scrollTrigger.kill(!!jn),e.progress()<1&&lr(e,"onInterrupt"),e},Dl,vS=[],yS=function(e){if(e)if(e=!e.name&&e.default||e,Vg()||e.headless){var t=e.name,n=un(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Au,render:i0,add:jg,kill:LC,modifier:IC,rawVars:0},o={targetTest:0,get:0,getSetter:kd,aliases:{},register:0};if(Fl(),e!==i){if(Hi[t])return;ur(i,ur(Cd(e,s),o)),Nl(i.prototype,Nl(s,Cd(e,o))),Hi[i.prop=t]=i,e.targetTest&&(Td.push(i),Xg[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}iS(t,i),e.register&&e.register(hi,i,Ci)}else vS.push(e)},Ft=255,yu={aqua:[0,Ft,Ft],lime:[0,Ft,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ft],navy:[0,0,128],white:[Ft,Ft,Ft],olive:[128,128,0],yellow:[Ft,Ft,0],orange:[Ft,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ft,0,0],pink:[Ft,192,203],cyan:[0,Ft,Ft],transparent:[Ft,Ft,Ft,0]},Eg=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ft+.5|0},SS=function(e,t,n){var i=e?Xs(e)?[e>>16,e>>8&Ft,e&Ft]:0:yu.black,s,o,a,l,c,u,d,h,f,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),yu[e])i=yu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ft,i&Ft,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ft,e&Ft]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(Wy),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Eg(l+1/3,s,o),i[1]=Eg(l,s,o),i[2]=Eg(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Gg),n&&i.length<4&&(i[3]=1),i}else i=e.match(Wy)||yu.transparent;i=i.map(Number)}return t&&!p&&(s=i[0]/Ft,o=i[1]/Ft,a=i[2]/Ft,d=Math.max(s,o,a),h=Math.min(s,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},MS=function(e){var t=[],n=[],i=-1;return e.split(Ws).forEach(function(s){var o=s.match(ma)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},$y=function(e,t,n){var i="",s=(e+i).match(Ws),o=t?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return e;if(s=s.map(function(h){return(h=SS(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=MS(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Ws,"1").split(ma),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Ws),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},Ws=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in yu)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),gC=/hsl[a]?\(/,$g=function(e){var t=e.join(" "),n;if(Ws.lastIndex=0,Ws.test(t))return n=gC.test(t),e[1]=$y(e[1],n),e[0]=$y(e[0],n,MS(e[1])),!0},Eu,Wi=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,h,f,p=function _(m){var g=r()-i,v=m===!0,w,y,b,S;if((g>e||g<0)&&(n+=g-t),i+=g,b=i-n,w=b-o,(w>0||v)&&(S=++d.frame,h=b-d.time*1e3,d.time=b=b/1e3,o+=w+(w>=s?0:s-w),y=1),v||(l=c(_)),y)for(f=0;f<a.length;f++)a[f](b,h,S,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){tS&&(!Dg&&Vg()&&(hs=Dg=window,Wg=hs.document||{},cr.gsap=hi,(hs.gsapVersions||(hs.gsapVersions=[])).push(hi.version),nS(Ed||hs.GreenSockGlobals||!hs.gsap&&hs||{}),vS.forEach(yS)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},Eu=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Eu=0,c=Au},lagSmoothing:function(m,g){e=m||1/0,t=Math.min(g||33,e)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,g,v){var w=g?function(y,b,S,x){m(y,b,S,x),d.remove(w)}:m;return d.remove(m),a[v?"unshift":"push"](w),Fl(),w},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},d})(),Fl=function(){return!Eu&&Wi.wake()},_t={},_C=/^[\d.\-M][\d.\-,\s]/,xC=/["']/g,vC=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(xC,"").trim():+c,i=l.substr(a+1).trim();return t},yC=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},SC=function(e){var t=(e+"").split("("),n=_t[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[vC(t[1])]:yC(e).split(",").map(oS)):_t._CE&&_C.test(e)?_t._CE("",e):n},MC=function(e){return function(t){return 1-e(1-t)}},da=function(e,t){return e&&(un(e)?e:_t[e]||SC(e))||t},_a=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Ri(e,function(a){_t[a]=cr[a]=s,_t[o=a.toLowerCase()]=n;for(var l in s)_t[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_t[a+"."+l]=s[l]}),s},bS=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Rg=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Lg*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*qR((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:bS(a);return s=Lg/s,l.config=function(c,u){return r(e,c,u)},l},Cg=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:bS(n);return i.config=function(s){return r(e,s)},i};Ri("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;_a(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});_t.Linear.easeNone=_t.none=_t.Linear.easeIn;_a("Elastic",Rg("in"),Rg("out"),Rg());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};_a("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);_a("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});_a("Circ",function(r){return-(Qy(1-r*r)-1)});_a("Sine",function(r){return r===1?1:-XR(r*HR)+1});_a("Back",Cg("in"),Cg("out"),Cg());_t.SteppedEase=_t.steps=cr.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-It;return function(a){return((i*Pu(0,o,a)|0)+s)*n}}};wu.ease=_t["quad.out"];Ri("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return qg+=r+","+r+"Params,"});var Jg=function(e,t){this.id=WR++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Kg,this.set=t?t.getSetter:kd},Ru=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ul(this,+t.duration,1,1),this.data=t.data,Zt&&(this._ctx=Zt,Zt.data.push(this)),Eu||Wi.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Ul(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Fl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Bd(this,n),!s._dp||s.parent||cS(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),sS(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Yy(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Yy(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ol(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Pd(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-It?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Pu(-Math.abs(this._delay),a,s),i!==!1),Fd(this),nC(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Fl(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==It,o;if(s)for(this._tTime-=It,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+It){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=en(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&fs(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Xi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Pd(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=jR);var i=jn;return jn=n,Zg(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),jn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ky(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ky(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Er(this,n),Xi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Xi(i)),this._dur||(this._zTime=-It),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-It)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=un(n)?n:aS,l=function(){var u=i.then;i.then=null,s&&s(),un(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){vu(this)},r})();ur(Ru.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});var ci=(function(r){jy(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Xi(n.sortChildren),tn&&fs(n.parent||tn,Hs(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&uS(Hs(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return Mu(0,arguments,this),this},t.from=function(i,s,o){return Mu(1,arguments,this),this},t.fromTo=function(i,s,o,a){return Mu(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,Su(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new yn(i,s,Er(this,o),1),this},t.call=function(i,s,o){return fs(this,yn.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new yn(i,o,Er(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Su(o).immediateRender=Xi(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,Su(a).immediateRender=Xi(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:en(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,p,_,m,g,v,w,y,b,S,x;if(this!==tn&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,y=this._start,w=this._ts,g=!w,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(h=en(u%m),u===l?(_=this._repeat,h=c):(b=en(u/m),_=~~b,_&&_===b&&(h=c,_--),h>c&&(h=c)),b=Ol(this._tTime,m),!a&&this._tTime&&b!==_&&this._tTime-b*m-this._dur<=0&&(b=_),S&&_&1&&(h=c-h,x=1),_!==b&&!this._lock){var M=S&&b&1,P=M===(S&&_&1);if(_<b&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(x?0:en(_*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&lr(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=oC(this,en(a),en(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!b&&(lr(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=-It);break}}f=p}else{f=this._last;for(var E=i<0?i:h;f;){if(p=f._prev,(f._act||E<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(E-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(E-f._start)*f._ts,s,o||jn&&Zg(f)),h!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=E?-It:It);break}}f=p}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-It)._zTime=h>=a?1:-1,this._ts))return this._start=y,Fd(this),this.render(i,s,o);this._onUpdate&&!s&&lr(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Co(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(lr(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Xs(s)||(s=Er(this,s,i)),!(i instanceof Ru)){if(ui(i))return i.forEach(function(a){return o.add(a,s)}),this;if(Bn(i))return this.addLabel(i,s);if(un(i))i=yn.delayedCall(0,i);else return this}return this!==i?fs(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Rr);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof yn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return Bn(i)?this.removeLabel(i):un(i)?this.killTweensOf(i):(i.parent===this&&Ud(this,i),i===this._recent&&(this._recent=this._last),fa(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=en(Wi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Er(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=yn.delayedCall(0,s||Au,o);return a.data="isPause",this._hasPause=1,fs(this,a,Er(this,i))},t.removePause=function(i){var s=this._first;for(i=Er(this,i);s;)s._start===i&&s.data==="isPause"&&Co(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Ao!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Cr(i),l=this._first,c=Xs(s),u;l;)l instanceof yn?QR(l._targets,a)&&(c?(!Ao||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Er(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,p=yn.to(o,ur({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||It,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Ul(p,m,0,1).render(p._time,!0,!0),f=1}u&&u.apply(p,d||[])}},s));return h?p.render(0):p},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,ur({startAt:{time:Er(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Zy(this,Er(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Zy(this,Er(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=en(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return fa(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),fa(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Rr,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,fs(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=en(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Ul(o,o===tn&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(tn._ts&&(sS(tn,Pd(i,tn)),rS=Wi.frame),Wi.frame>=Xy){Xy+=qi.autoSleep||120;var s=tn._first;if((!s||!s._ts)&&qi.autoSleep&&Wi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Wi.sleep()}}},e})(Ru);ur(ci.prototype,{_lock:0,_hasPause:0,_forcing:0});var bC=function(e,t,n,i,s,o,a){var l=new Ci(this._pt,e,t,0,1,n0,null,s),c=0,u=0,d,h,f,p,_,m,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=Bl(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),h=n.match(Tg)||[];d=Tg.exec(i);)p=d[0],_=i.substring(c,d.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:p.charAt(1)==="="?ga(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Tg.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Hg.test(i)||g)&&(l.e=0),this._pt=l,l},jg=function(e,t,n,i,s,o,a,l,c,u){un(i)&&(i=i(s||0,e,o));var d=e[t],h=n!=="get"?n:un(d)?c?e[t.indexOf("set")||!un(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=un(d)?c?RC:TS:t0,p;if(Bn(i)&&(~i.indexOf("random(")&&(i=Bl(i)),i.charAt(1)==="="&&(p=ga(h,i)+(Qn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||kg)return!isNaN(h*i)&&i!==""?(p=new Ci(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?PC:AS,0,f),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!d&&!(t in e)&&Od(t,i),bC.call(this,e,t,h,i,f,l||qi.stringFilter,c))},wC=function(e,t,n,i,s){if(un(e)&&(e=bu(e,s,t,n,i)),!ds(e)||e.style&&e.nodeType||ui(e)||eS(e))return Bn(e)?bu(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=bu(e[a],s,t,n,i);return o},Qg=function(e,t,n,i,s,o){var a,l,c,u;if(Hi[e]&&(a=new Hi[e]).init(s,a.rawVars?t[e]:wC(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Ci(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Dl))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Ao,kg,e0=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,p=e._dur,_=e._startAt,m=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:m,w=e._overwrite==="auto"&&!zg,y=e.timeline,b=i.easeReverse||d,S,x,M,P,E,D,O,N,z,H,Y,I,V;if(y&&(!h||!s)&&(s="none"),e._ease=da(s,wu.ease),e._rEase=b&&(da(b)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||h&&!i.stagger){if(N=m[0]?Ro(m[0]).harness:0,I=N&&i[N.prop],S=Cd(i,Xg),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!f?_.render(-1,!0):_.revert(u&&p?wd:JR),_._lazy=0),o){if(Co(e._startAt=yn.set(m,ur({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&Xi(l),startAt:null,delay:0,onUpdate:c&&function(){return lr(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(jn||!a&&!f)&&e._startAt.revert(wd),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!_){if(t&&(a=!1),M=ur({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Xi(l),immediateRender:a,stagger:0,parent:g},S),I&&(M[N.prop]=I),Co(e._startAt=yn.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(jn?e._startAt.revert(wd):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&Xi(l)||l&&!p,x=0;x<m.length;x++){if(E=m[x],O=E._gsap||Yg(m)[x]._gsap,e._ptLookup[x]=H={},Ng[O.id]&&Eo.length&&Rd(),Y=v===m?x:v.indexOf(E),N&&(z=new N).init(E,I||S,e,Y,v)!==!1&&(e._pt=P=new Ci(e._pt,E,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(B){H[B]=P}),z.priority&&(D=1)),!N||I)for(M in S)Hi[M]&&(z=Qg(M,S,e,Y,E,v))?z.priority&&(D=1):H[M]=P=jg.call(e,E,M,"get",S[M],Y,v,0,i.stringFilter);e._op&&e._op[x]&&e.kill(E,e._op[x]),w&&e._pt&&(Ao=e,tn.killTweensOf(E,H,e.globalTime(t)),V=!e.parent,Ao=0),e._pt&&l&&(Ng[O.id]=1)}D&&r0(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!V,h&&t<=0&&y.render(Rr,!0,!0)},TC=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return kg=1,e.vars[t]="+=0",e0(e,a),kg=0,l?Tu(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=hn(n)+Qn(d.e)),d.b&&(d.b=u.s+Qn(d.b))},AC=function(e,t){var n=e[0]?Ro(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Nl({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},EC=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(ui(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},bu=function(e,t,n,i,s){return un(e)?e.call(t,n,i,s):Bn(e)&&~e.indexOf("random(")?Bl(e):e},Ld=qg+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",wS={};Ri(Ld+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return wS[r]=1});Ld=Ld.split(",");var yn=(function(r){jy(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Su(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=i.parent||tn,v=(ui(n)||eS(n)?Xs(n[0]):"length"in i)?[n]:Cr(n),w,y,b,S,x,M,P,E;if(a._targets=v.length?Yg(v):Tu("GSAP target "+n+" not found. https://gsap.com",!qi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||h||bd(c)||bd(u)){i=a.vars;var D=i.easeReverse||i.yoyoEase;if(w=a.timeline=new ci({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:v}),w.kill(),w.parent=w._dp=Hs(a),w._start=0,h||bd(c)||bd(u)){if(S=v.length,P=h&&pS(h),ds(h))for(x in h)~Ld.indexOf(x)&&(E||(E={}),E[x]=h[x]);for(y=0;y<S;y++)b=Cd(i,wS),b.stagger=0,D&&(b.easeReverse=D),E&&Nl(b,E),M=v[y],b.duration=+bu(c,Hs(a),y,M,v),b.delay=(+bu(u,Hs(a),y,M,v)||0)-a._delay,!h&&S===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),w.to(M,b,P?P(y,M,v):0),w._ease=_t.none;w.duration()?c=u=0:a.timeline=0}else if(p){Su(ur(w.vars.defaults,{ease:"none"})),w._ease=da(p.ease||i.ease||"none");var O=0,N,z,H;if(ui(p))p.forEach(function(Y){return w.to(v,Y,">")}),w.duration();else{b={};for(x in p)x==="ease"||x==="easeEach"||EC(x,p[x],b,p.easeEach);for(x in b)for(N=b[x].sort(function(Y,I){return Y.t-I.t}),O=0,y=0;y<N.length;y++)z=N[y],H={ease:z.e,duration:(z.t-(y?N[y-1].t:0))/100*c},H[x]=z.v,w.to(v,H,O),O+=H.duration;w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||a.duration(c=w.duration())}else a.timeline=0;return f===!0&&!zg&&(Ao=Hs(a),tn.killTweensOf(v),Ao=0),fs(g,Hs(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===en(g._time)&&Xi(d)&&iC(Hs(a))&&g.data!=="nested")&&(a._tTime=-It,a.render(Math.max(0,-u)||0)),m&&uS(Hs(a),m),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-It&&!u?l:i<It?0:i,h,f,p,_,m,g,v,w;if(!c)sC(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,w=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(h=en(d%_),d===l?(p=this._repeat,h=c):(m=en(d/_),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),g=this._yoyo&&p&1,g&&(h=c-h),m=Ol(this._tTime,_),h===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==_&&this._initted&&(this._lock=o=1,this.render(en(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(hS(this,u?i:h,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var y=h<a;if(y!==this._inv){var b=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(y?-1:1)/b:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(lr(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;w&&w.render(i<0?i:w._dur*w._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Og(this,i,s,o),lr(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&lr(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Og(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Co(this,1),!s&&!(u&&!a)&&(d||a||g)&&(lr(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){Eu||Wi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||e0(this,c),u=this._ease(c/this._dur),TC(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Bd(this,0),this.parent||lS(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?vu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!jn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Ao&&Ao.vars.overwrite!==!0)._first||vu(this),this.parent&&o!==this.timeline.totalDuration()&&Ul(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Cr(i):a,c=this._ptLookup,u=this._pt,d,h,f,p,_,m,g;if((!s||s==="all")&&tC(a,l))return s==="all"&&(this._pt=0),vu(this);for(d=this._op=this._op||[],s!=="all"&&(Bn(s)&&(_={},Ri(s,function(v){return _[v]=1}),s=_),s=AC(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){h=c[g],s==="all"?(d[g]=s,p=h,f={}):(f=d[g]=d[g]||{},p=s);for(_ in p)m=h&&h[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Ud(this,m,"_pt"),delete h[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&vu(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Mu(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return Mu(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return tn.killTweensOf(i,s,o)},e})(Ru);ur(yn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ri("staggerTo,staggerFrom,staggerFromTo",function(r){yn[r]=function(){var e=new ci,t=Ug.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var t0=function(e,t,n){return e[t]=n},TS=function(e,t,n){return e[t](n)},RC=function(e,t,n,i){return e[t](i.fp,n)},CC=function(e,t,n){return e.setAttribute(t,n)},kd=function(e,t){return un(e[t])?TS:Nd(e[t])&&e.setAttribute?CC:t0},AS=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},PC=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},n0=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},i0=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},IC=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},LC=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Ud(this,t,"_pt"):t.dep||(n=1),t=i;return!n},DC=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},r0=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Ci=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||AS,this.d=l||this,this.set=c||t0,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=DC,this.m=n,this.mt=s,this.tween=i},r})();Ri(qg+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Xg[r]=1});cr.TweenMax=cr.TweenLite=yn;cr.TimelineLite=cr.TimelineMax=ci;tn=new ci({sortChildren:!1,defaults:wu,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});qi.stringFilter=$g;var pa=[],Ad={},NC=[],Jy=0,OC=0,Pg=function(e){return(Ad[e]||NC).map(function(t){return t()})},Cu=function(){var e=Date.now(),t=[];e-Jy>2&&(Pg("matchMediaInit"),pa.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=hs.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Pg("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Jy=e,Pg("matchMedia"))},ES=(function(){function r(t,n){this.selector=n&&Fg(n),this.data=[],this._r=[],this.isReverted=!1,this.id=OC++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){un(n)&&(s=i,i=n,n=un);var o=this,a=function(){var c=Zt,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Fg(s)),Zt=o,d=i.apply(o,arguments),un(d)&&o._r.push(d),Zt=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===un?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Zt;Zt=null,n(this),Zt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof yn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof ci?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof yn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=pa.length;o--;)pa[o].id===this.id&&pa.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Cu):a.removeEventListener("change",Cu)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),UC=(function(){function r(t){this.contexts=[],this.scope=t,Zt&&Zt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){ds(n)||(n={matches:n});var o=new ES(0,s||this.scope),a=o.conditions={},l,c,u;Zt&&!o.selector&&(o.selector=Zt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=hs.matchMedia(n[c]),l&&(pa.indexOf(o)<0&&pa.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Cu):l.addEventListener("change",Cu),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Dd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return yS(i)})},timeline:function(e){return new ci(e)},getTweensOf:function(e,t){return tn.getTweensOf(e,t)},getProperty:function(e,t,n,i){Bn(e)&&(e=Cr(e)[0]);var s=Ro(e||{}).get,o=n?aS:oS;return n==="native"&&(n=""),e&&(t?o((Hi[t]&&Hi[t].get||s)(e,t,n,i)):function(a,l,c){return o((Hi[a]&&Hi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Cr(e),e.length>1){var i=e.map(function(u){return hi.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var o=Hi[t],a=Ro(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var d=new o;Dl._pt=0,d.init(e,n?u+n:u,Dl,0,[e]),d.render(1,d),Dl._pt&&i0(1,Dl)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=hi.to(e,ur((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return tn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=da(e.ease,wu.ease)),qy(wu,e||{})},config:function(e){return qy(qi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Hi[a]&&!cr[a]&&Tu(t+" effect requires "+a+" plugin.")}),Ag[t]=function(a,l,c){return n(Cr(a),ur(l||{},s),c)},o&&(ci.prototype[t]=function(a,l,c){return this.add(Ag[t](a,ds(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){_t[e]=da(t)},parseEase:function(e,t){return arguments.length?da(e,t):_t},getById:function(e){return tn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ci(e),i,s;for(n.smoothChildTiming=Xi(e.smoothChildTiming),tn.remove(n),n._dp=0,n._time=n._tTime=tn._time,i=tn._first;i;)s=i._next,(t||!(!i._dur&&i instanceof yn&&i.vars.onComplete===i._targets[0]))&&fs(n,i,i._start-i._delay),i=s;return fs(tn,n,0),n},context:function(e,t){return e?new ES(e,t):Zt},matchMedia:function(e){return new UC(e)},matchMediaRefresh:function(){return pa.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Cu()},addEventListener:function(e,t){var n=Ad[e]||(Ad[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ad[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:dC,wrapYoyo:pC,distribute:pS,random:gS,snap:mS,normalize:fC,getUnit:Qn,clamp:lC,splitColor:SS,toArray:Cr,selector:Fg,mapRange:xS,pipe:uC,unitize:hC,interpolate:mC,shuffle:dS},install:nS,effects:Ag,ticker:Wi,updateRoot:ci.updateRoot,plugins:Hi,globalTimeline:tn,core:{PropTween:Ci,globals:iS,Tween:yn,Timeline:ci,Animation:Ru,getCache:Ro,_removeLinkedListItem:Ud,reverting:function(){return jn},context:function(e){return e&&Zt&&(Zt.data.push(e),e._ctx=Zt),Zt},suppressOverwrites:function(e){return zg=e}}};Ri("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Dd[r]=yn[r]});Wi.add(ci.updateRoot);Dl=Dd.to({},{duration:0});var FC=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},BC=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=FC(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Ig=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(Bn(s)&&(l={},Ri(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}BC(a,s)}}}},hi=Dd.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)jn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Ig("roundProps",Bg),Ig("modifiers"),Ig("snap",mS))||Dd;yn.version=ci.version=hi.version="3.15.1";tS=1;Vg()&&Fl();var kC=_t.Power0,zC=_t.Power1,VC=_t.Power2,GC=_t.Power3,HC=_t.Power4,WC=_t.Linear,XC=_t.Quad,qC=_t.Cubic,YC=_t.Quart,KC=_t.Quint,ZC=_t.Strong,$C=_t.Elastic,JC=_t.Back,jC=_t.SteppedEase,QC=_t.Bounce,e2=_t.Sine,t2=_t.Expo,n2=_t.Circ;var RS,Io,zl,u0,Sa,i2,CS,h0,r2=function(){return typeof window<"u"},Ys={},ya=180/Math.PI,Vl=Math.PI/180,kl=Math.atan2,PS=1e8,f0=/([A-Z])/g,s2=/(left|right|width|margin|padding|x)/i,o2=/[\s,\(]\S/,ps={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},o0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},a2=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},l2=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},c2=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},u2=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},BS=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},kS=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},h2=function(e,t,n){return e.style[t]=n},f2=function(e,t,n){return e.style.setProperty(t,n)},d2=function(e,t,n){return e._gsap[t]=n},p2=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},m2=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},g2=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},nn="transform",Yi=nn+"Origin",_2=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Ys&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ps[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=qs(i,a)}):this.tfm[e]=o.x?o[e]:qs(i,e),e===Yi&&(this.tfm.zOrigin=o.zOrigin);else return ps.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(nn)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Yi,t,"")),e=nn}(s||t)&&this.props.push(e,t,s[e])},zS=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},x2=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(f0,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=h0(),(!s||!s.isStart)&&!n[nn]&&(zS(n),i.zOrigin&&n[Yi]&&(n[Yi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},VS=function(e,t){var n={target:e,props:[],revert:x2,save:_2};return e._gsap||hi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},GS,a0=function(e,t){var n=Io.createElementNS?Io.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Io.createElement(e);return n&&n.style?n:Io.createElement(e)},hr=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(f0,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Gl(t)||t,1)||""},IS="O,Moz,ms,Ms,Webkit".split(","),Gl=function(e,t,n){var i=t||Sa,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(IS[o]+e in s););return o<0?null:(o===3?"ms":o>=0?IS[o]:"")+e},l0=function(){r2()&&window.document&&(RS=window,Io=RS.document,zl=Io.documentElement,Sa=a0("div")||{style:{}},i2=a0("div"),nn=Gl(nn),Yi=nn+"Origin",Sa.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",GS=!!Gl("perspective"),h0=hi.core.reverting,u0=1)},LS=function(e){var t=e.ownerSVGElement,n=a0("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),zl.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),zl.removeChild(n),s},DS=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},HS=function(e){var t,n;try{t=e.getBBox()}catch{t=LS(e),n=1}return t&&(t.width||t.height)||n||(t=LS(e)),t&&!t.width&&!t.x&&!t.y?{x:+DS(e,["x","cx","x1"])||0,y:+DS(e,["y","cy","y1"])||0,width:0,height:0}:t},WS=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&HS(e))},Do=function(e,t){if(t){var n=e.style,i;t in Ys&&t!==Yi&&(t=nn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(f0,"-$1").toLowerCase())):n.removeAttribute(t)}},Lo=function(e,t,n,i,s,o){var a=new Ci(e._pt,t,n,0,1,o?kS:BS);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},NS={deg:1,rad:1,turn:1},v2={grid:1,flex:1},No=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Sa.style,l=s2.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",p,_,m,g;if(i===o||!s||NS[i]||NS[o])return s;if(o!=="px"&&!h&&(s=r(e,t,n,"px")),g=e.getCTM&&WS(e),(f||o==="%")&&(Ys[t]||~t.indexOf("adius")))return p=g?e.getBBox()[l?"width":"height"]:e[u],hn(f?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(h?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Io||!_.appendChild)&&(_=Io.body),m=_._gsap,m&&f&&m.width&&l&&m.time===Wi.time&&!m.uncache)return hn(s/m.width*d);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+i,p=e[u],v?e.style[t]=v:Do(e,t)}else(f||o==="%")&&!v2[hr(_,"display")]&&(a.position=hr(e,"position")),_===e&&(a.position="static"),_.appendChild(Sa),p=Sa[u],_.removeChild(Sa),a.position="absolute";return l&&f&&(m=Ro(_),m.time=Wi.time,m.width=_[u]),hn(h?p*s/d:p&&s?d/p*s:0)},qs=function(e,t,n,i){var s;return u0||l0(),t in ps&&t!=="transform"&&(t=ps[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ys[t]&&t!=="transform"?(s=Du(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Vd(hr(e,Yi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=zd[t]&&zd[t](e,t,n)||hr(e,t)||Kg(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?No(e,t,s,n)+n:s},y2=function(e,t,n,i){if(!n||n==="none"){var s=Gl(t,e,1),o=s&&hr(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=hr(e,"borderTopColor"))}var a=new Ci(this._pt,e.style,t,0,1,n0),l=0,c=0,u,d,h,f,p,_,m,g,v,w,y,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=hr(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=hr(e,t)||i,_?e.style[t]=_:Do(e,t)),u=[n,i],$g(u),n=u[0],i=u[1],h=n.match(ma)||[],b=i.match(ma)||[],b.length){for(;d=ma.exec(i);)m=d[0],v=i.substring(l,d.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(_=h[c++]||"")&&(f=parseFloat(_)||0,y=_.substr((f+"").length),m.charAt(1)==="="&&(m=ga(f,m)+y),g=parseFloat(m),w=m.substr((g+"").length),l=ma.lastIndex-w.length,w||(w=w||qi.units[t]||y,l===i.length&&(i+=w,a.e+=w)),y!==w&&(f=No(e,t,_,w)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:g-f,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?kS:BS;return Hg.test(i)&&(a.e=0),this._pt=a,a},OS={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},S2=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=OS[n]||n,t[1]=OS[i]||i,t.join(" ")},M2=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Ys[a]&&(l=1,a=a==="transformOrigin"?Yi:nn),Do(n,a);l&&(Do(n,nn),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Du(n,1),o.uncache=1,zS(i)))}},zd={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Ci(e._pt,t,n,0,0,M2);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Lu=[1,0,0,1,0,0],XS={},qS=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},US=function(e){var t=hr(e,nn);return qS(t)?Lu:t.substr(7).match(Gg).map(hn)},d0=function(e,t){var n=e._gsap||Ro(e),i=e.style,s=US(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Lu:s):(s===Lu&&!e.offsetParent&&e!==zl&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,zl.appendChild(e)),s=US(e),l?i.display=l:Do(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):zl.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},c0=function(e,t,n,i,s,o){var a=e._gsap,l=s||d0(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],p=l[1],_=l[2],m=l[3],g=l[4],v=l[5],w=t.split(" "),y=parseFloat(w[0])||0,b=parseFloat(w[1])||0,S,x,M,P;n?l!==Lu&&(x=f*m-p*_)&&(M=y*(m/x)+b*(-_/x)+(_*v-m*g)/x,P=y*(-p/x)+b*(f/x)-(f*v-p*g)/x,y=M,b=P):(S=HS(e),y=S.x+(~w[0].indexOf("%")?y/100*S.width:y),b=S.y+(~(w[1]||w[0]).indexOf("%")?b/100*S.height:b)),i||i!==!1&&a.smooth?(g=y-c,v=b-u,a.xOffset=d+(g*f+v*_)-g,a.yOffset=h+(g*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=b,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Yi]="0px 0px",o&&(Lo(o,a,"xOrigin",c,y),Lo(o,a,"yOrigin",u,b),Lo(o,a,"xOffset",d,a.xOffset),Lo(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+b)},Du=function(e,t){var n=e._gsap||new Jg(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=hr(e,Yi)||"0",u,d,h,f,p,_,m,g,v,w,y,b,S,x,M,P,E,D,O,N,z,H,Y,I,V,B,C,oe,fe,Ve,Z,de;return u=d=h=_=m=g=v=w=y=0,f=p=1,n.svg=!!(e.getCTM&&WS(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[nn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[nn]!=="none"?l[nn]:"")),i.scale=i.rotate=i.translate="none"),x=d0(e,n.svg),n.svg&&(n.uncache?(V=e.getBBox(),c=n.xOrigin-V.x+"px "+(n.yOrigin-V.y)+"px",I=""):I=!t&&e.getAttribute("data-svg-origin"),c0(e,I||c,!!I||n.originIsAbsolute,n.smooth!==!1,x)),b=n.xOrigin||0,S=n.yOrigin||0,x!==Lu&&(D=x[0],O=x[1],N=x[2],z=x[3],u=H=x[4],d=Y=x[5],x.length===6?(f=Math.sqrt(D*D+O*O),p=Math.sqrt(z*z+N*N),_=D||O?kl(O,D)*ya:0,v=N||z?kl(N,z)*ya+_:0,v&&(p*=Math.abs(Math.cos(v*Vl))),n.svg&&(u-=b-(b*D+S*N),d-=S-(b*O+S*z))):(de=x[6],Ve=x[7],C=x[8],oe=x[9],fe=x[10],Z=x[11],u=x[12],d=x[13],h=x[14],M=kl(de,fe),m=M*ya,M&&(P=Math.cos(-M),E=Math.sin(-M),I=H*P+C*E,V=Y*P+oe*E,B=de*P+fe*E,C=H*-E+C*P,oe=Y*-E+oe*P,fe=de*-E+fe*P,Z=Ve*-E+Z*P,H=I,Y=V,de=B),M=kl(-N,fe),g=M*ya,M&&(P=Math.cos(-M),E=Math.sin(-M),I=D*P-C*E,V=O*P-oe*E,B=N*P-fe*E,Z=z*E+Z*P,D=I,O=V,N=B),M=kl(O,D),_=M*ya,M&&(P=Math.cos(M),E=Math.sin(M),I=D*P+O*E,V=H*P+Y*E,O=O*P-D*E,Y=Y*P-H*E,D=I,H=V),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),f=hn(Math.sqrt(D*D+O*O+N*N)),p=hn(Math.sqrt(Y*Y+de*de)),M=kl(H,Y),v=Math.abs(M)>2e-4?M*ya:0,y=Z?1/(Z<0?-Z:Z):0),n.svg&&(I=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!qS(hr(e,nn)),I&&e.setAttribute("transform",I))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=hn(f),n.scaleY=hn(p),n.rotation=hn(_)+a,n.rotationX=hn(m)+a,n.rotationY=hn(g)+a,n.skewX=v+a,n.skewY=w+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Yi]=Vd(c)),n.xOffset=n.yOffset=0,n.force3D=qi.force3D,n.renderTransform=n.svg?w2:GS?YS:b2,n.uncache=0,n},Vd=function(e){return(e=e.split(" "))[0]+" "+e[1]},s0=function(e,t,n){var i=Qn(t);return hn(parseFloat(t)+parseFloat(No(e,"x",n+"px",i)))+i},b2=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,YS(e,t)},xa="0deg",Iu="0px",va=") ",YS=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,v=n.target,w=n.zOrigin,y="",b=g==="auto"&&e&&e!==1||g===!0;if(w&&(d!==xa||u!==xa)){var S=parseFloat(u)*Vl,x=Math.sin(S),M=Math.cos(S),P;S=parseFloat(d)*Vl,P=Math.cos(S),o=s0(v,o,x*P*-w),a=s0(v,a,-Math.sin(S)*-w),l=s0(v,l,M*P*-w+w)}m!==Iu&&(y+="perspective("+m+va),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(b||o!==Iu||a!==Iu||l!==Iu)&&(y+=l!==Iu||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+va),c!==xa&&(y+="rotate("+c+va),u!==xa&&(y+="rotateY("+u+va),d!==xa&&(y+="rotateX("+d+va),(h!==xa||f!==xa)&&(y+="skew("+h+", "+f+va),(p!==1||_!==1)&&(y+="scale("+p+", "+_+va),v.style[nn]=y||"translate(0, 0)"},w2=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,v=n.forceCSS,w=parseFloat(o),y=parseFloat(a),b,S,x,M,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Vl,c*=Vl,b=Math.cos(l)*d,S=Math.sin(l)*d,x=Math.sin(l-c)*-h,M=Math.cos(l-c)*h,c&&(u*=Vl,P=Math.tan(c-u),P=Math.sqrt(1+P*P),x*=P,M*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),b*=P,S*=P)),b=hn(b),S=hn(S),x=hn(x),M=hn(M)):(b=d,M=h,S=x=0),(w&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(w=No(f,"x",o,"px"),y=No(f,"y",a,"px")),(p||_||m||g)&&(w=hn(w+p-(p*b+_*x)+m),y=hn(y+_-(p*S+_*M)+g)),(i||s)&&(P=f.getBBox(),w=hn(w+i/100*P.width),y=hn(y+s/100*P.height)),P="matrix("+b+","+S+","+x+","+M+","+w+","+y+")",f.setAttribute("transform",P),v&&(f.style[nn]=P)},T2=function(e,t,n,i,s){var o=360,a=Bn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?ya:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*PS)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*PS)%o-~~(c/o)*o)),e._pt=h=new Ci(e._pt,t,n,i,c,a2),h.e=u,h.u="deg",e._props.push(n),h},FS=function(e,t){for(var n in t)e[n]=t[n];return e},A2=function(e,t,n){var i=FS({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[nn]=t,a=Du(n,1),Do(n,nn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[nn],o[nn]=t,a=Du(n,1),o[nn]=c);for(l in Ys)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=Qn(c),p=Qn(u),d=f!==p?No(n,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new Ci(e._pt,a,l,d,h-d,o0),e._pt.u=p||0,e._props.push(l));FS(a,i)};Ri("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});zd[e>1?"border"+r:r]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(p){return qs(a,p,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(p,_){return f[p]=h[_]=h[_]||h[(_-1)/2|0]}),a.init(l,f,d)}});var p0={name:"css",register:l0,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,d,h,f,p,_,m,g,v,w,y,b,S,x,M,P;u0||l0(),this.styles=this.styles||VS(e),M=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(Hi[_]&&Qg(_,t,n,i,e,s)))){if(f=typeof u,p=zd[_],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Bl(u)),p)p(this,e,_,u,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Ws.lastIndex=0,Ws.test(c)||(m=Qn(c),g=Qn(u),g?m!==g&&(c=No(e,_,c,g)+g):m&&(u+=m)),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),M.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],Bn(c)&&~c.indexOf("random(")&&(c=Bl(c)),Qn(c+"")||c==="auto"||(c+=qi.units[_]||Qn(qs(e,_))||""),(c+"").charAt(1)==="="&&(c=qs(e,_))):c=qs(e,_),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),_ in ps&&(_==="autoAlpha"&&(h===1&&qs(e,"visibility")==="hidden"&&d&&(h=0),M.push("visibility",0,a.visibility),Lo(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=ps[_],~_.indexOf(",")&&(_=_.split(",")[0]))),w=_ in Ys,w){if(this.styles.save(_),P=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=hr(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=e.style.perspective;e.style.perspective=u,u=hr(e,"perspective"),E?e.style.perspective=E:Do(e,"perspective")}d=parseFloat(u)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Du(e,t.parseTransform),S=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Ci(this._pt,a,nn,0,1,b.renderTransform,b,0,-1),y.dep=1),_==="scale")this._pt=new Ci(this._pt,b,"scaleY",b.scaleY,(v?ga(b.scaleY,v+d):d)-b.scaleY||0,o0),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(Yi,0,a[Yi]),u=S2(u),b.svg?c0(e,u,0,S,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==b.zOrigin&&Lo(this,b,"zOrigin",b.zOrigin,g),Lo(this,a,_,Vd(c),Vd(u)));continue}else if(_==="svgOrigin"){c0(e,u,1,S,0,this);continue}else if(_ in XS){T2(this,b,_,h,v?ga(h,v+u):u);continue}else if(_==="smoothOrigin"){Lo(this,b,"smooth",b.smooth,u);continue}else if(_==="force3D"){b[_]=u;continue}else if(_==="transform"){A2(this,u,e);continue}}else _ in a||(_=Gl(_)||_);if(w||(d||d===0)&&(h||h===0)&&!o2.test(u)&&_ in a)m=(c+"").substr((h+"").length),d||(d=0),g=Qn(u)||(_ in qi.units?qi.units[_]:m),m!==g&&(h=No(e,_,c,g)),this._pt=new Ci(this._pt,w?b:a,_,h,(v?ga(h,v+d):d)-h,!w&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?u2:o0),this._pt.u=g||0,w&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=c2):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=l2);else if(_ in a)y2.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,i,s);else if(_!=="parseTransform"){Od(_,u);continue}w||(_ in a?M.push(_,0,a[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),o.push(_)}}x&&r0(this)},render:function(e,t){if(t.tween._time||!h0())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:qs,aliases:ps,getSetter:function(e,t,n){var i=ps[t];return i&&i.indexOf(",")<0&&(t=i),t in Ys&&t!==Yi&&(e._gsap.x||qs(e,"x"))?n&&CS===n?t==="scale"?p2:d2:(CS=n||{})&&(t==="scale"?m2:g2):e.style&&!Nd(e.style[t])?h2:~t.indexOf("-")?f2:kd(e,t)},core:{_removeProperty:Do,_getMatrix:d0}};hi.utils.checkPrefix=Gl;hi.core.getStyleSaver=VS;(function(r,e,t,n){var i=Ri(r+","+e+","+t,function(s){Ys[s]=1});Ri(e,function(s){qi.units[s]="deg",XS[s]=1}),ps[i[13]]=r+","+e,Ri(n,function(s){var o=s.split(":");ps[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ri("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){qi.units[r]="px"});hi.registerPlugin(p0);var Gn=hi.registerPlugin(p0)||hi,CL=Gn.core.Tween;function KS(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function E2(r,e,t){return e&&KS(r.prototype,e),t&&KS(r,t),r}var ei,Wd,R2,Ki,Oo,Uo,Wl,$S,Ma,Xl,JS,Ks,Gr,jS,QS=function(){return ei||typeof window<"u"&&(ei=window.gsap)&&ei.registerPlugin&&ei},eM=1,Hl=[],it=[],Hr=[],Ou=Date.now,m0=function(e,t){return t},C2=function(){var e=Xl.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,it),i.push.apply(i,Hr),it=n,Hr=i,m0=function(o,a){return t[o](a)}},$s=function(e,t){return~Hr.indexOf(e)&&Hr[Hr.indexOf(e)+1][t]},Uu=function(e){return!!~JS.indexOf(e)},Ii=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Pi=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Gd="scrollLeft",Hd="scrollTop",g0=function(){return Ks&&Ks.isPressed||it.cache++},Xd=function(e,t){var n=function i(s){if(s||s===0){eM&&Ki.history.scrollRestoration!=="manual"&&(Ki.history.scrollRestoration="manual");var o=Ks&&Ks.isPressed;s=i.v=Math.round(s)||(Ks&&Ks.iOS?1:0),e(s),i.cacheID=it.cache,o&&m0("ss",s)}else(t||it.cache!==i.cacheID||m0("ref"))&&(i.cacheID=it.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},fi={s:Gd,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Xd(function(r){return arguments.length?Ki.scrollTo(r,wn.sc()):Ki.pageXOffset||Oo[Gd]||Uo[Gd]||Wl[Gd]||0})},wn={s:Hd,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:fi,sc:Xd(function(r){return arguments.length?Ki.scrollTo(fi.sc(),r):Ki.pageYOffset||Oo[Hd]||Uo[Hd]||Wl[Hd]||0})},Li=function(e,t){return(t&&t._ctx&&t._ctx.selector||ei.utils.toArray)(e)[0]||(typeof e=="string"&&ei.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},P2=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Zs=function(e,t){var n=t.s,i=t.sc;Uu(e)&&(e=Oo.scrollingElement||Uo);var s=it.indexOf(e),o=i===wn.sc?1:2;!~s&&(s=it.push(e)-1),it[s+o]||Ii(e,"scroll",g0);var a=it[s+o],l=a||(it[s+o]=Xd($s(e,n),!0)||(Uu(e)?i:Xd(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=ei.getProperty(e,"scrollBehavior")==="smooth"),l},qd=function(e,t,n){var i=e,s=e,o=Ou(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,_){var m=Ou();_||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},h=function(p){var _=a,m=s,g=Ou();return(p||p===0)&&p!==i&&u(p),o===a||g-a>c?0:(i+(n?m:-m))/((n?g:o)-_)*1e3};return{update:u,reset:d,getVelocity:h}},Nu=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},ZS=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},tM=function(){Xl=ei.core.globals().ScrollTrigger,Xl&&Xl.core&&C2()},nM=function(e){return ei=e||QS(),!Wd&&ei&&typeof document<"u"&&document.body&&(Ki=window,Oo=document,Uo=Oo.documentElement,Wl=Oo.body,JS=[Ki,Oo,Uo,Wl],R2=ei.utils.clamp,jS=ei.core.context||function(){},Ma="onpointerenter"in Wl?"pointer":"mouse",$S=fn.isTouch=Ki.matchMedia&&Ki.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Ki||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Gr=fn.eventTypes=("ontouchstart"in Uo?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Uo?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return eM=0},500),Wd=1),Xl||tM(),Wd};fi.op=wn;it.cache=0;var fn=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Wd||nM(ei)||console.warn("Please gsap.registerPlugin(Observer)"),Xl||tM();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,g=n.onDragEnd,v=n.onDrag,w=n.onPress,y=n.onRelease,b=n.onRight,S=n.onLeft,x=n.onUp,M=n.onDown,P=n.onChangeX,E=n.onChangeY,D=n.onChange,O=n.onToggleX,N=n.onToggleY,z=n.onHover,H=n.onHoverEnd,Y=n.onMove,I=n.ignoreCheck,V=n.isNormalizer,B=n.onGestureStart,C=n.onGestureEnd,oe=n.onWheel,fe=n.onEnable,Ve=n.onDisable,Z=n.onClick,de=n.scrollSpeed,ge=n.capture,Se=n.allowClicks,le=n.lockAxis,De=n.onLockAxis;this.target=a=Li(a)||Uo,this.vars=n,f&&(f=ei.utils.toArray(f)),i=i||1e-9,s=s||0,p=p||1,de=de||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Ki.getComputedStyle(Wl).lineHeight)||22);var Ct,Ce,Je,Fe,Be,St,dt,$=this,ct=0,pn=0,Bt=n.passive||!u&&n.passive!==!1,pt=Zs(a,fi),sn=Zs(a,wn),mn=pt(),k=sn(),bt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Gr[0]==="pointerdown",xt=Uu(a),Ke=a.ownerDocument||Oo,pe=[0,0,0],Mt=[0,0,0],Ue=0,Ge=function(){return Ue=Ou()},R=function(ue,Q){return($.event=ue)&&f&&P2(ue.target,f)||Q&&bt&&ue.pointerType!=="touch"||I&&I(ue,Q)},T=function(){$._vx.reset(),$._vy.reset(),Ce.pause(),d&&d($)},G=function(){var ue=$.deltaX=ZS(pe),Q=$.deltaY=ZS(Mt),ie=Math.abs(ue)>=i,ae=Math.abs(Q)>=i;D&&(ie||ae)&&D($,ue,Q,pe,Mt),ie&&(b&&$.deltaX>0&&b($),S&&$.deltaX<0&&S($),P&&P($),O&&$.deltaX<0!=ct<0&&O($),ct=$.deltaX,pe[0]=pe[1]=pe[2]=0),ae&&(M&&$.deltaY>0&&M($),x&&$.deltaY<0&&x($),E&&E($),N&&$.deltaY<0!=pn<0&&N($),pn=$.deltaY,Mt[0]=Mt[1]=Mt[2]=0),(Fe||Je)&&(Y&&Y($),Je&&(m&&Je===1&&m($),v&&v($),Je=0),Fe=!1),St&&!(St=!1)&&De&&De($),Be&&(oe($),Be=!1),Ct=0},re=function(ue,Q,ie){pe[ie]+=ue,Mt[ie]+=Q,$._vx.update(ue),$._vy.update(Q),c?Ct||(Ct=requestAnimationFrame(G)):G()},te=function(ue,Q){le&&!dt&&($.axis=dt=Math.abs(ue)>Math.abs(Q)?"x":"y",St=!0),dt!=="y"&&(pe[2]+=ue,$._vx.update(ue,!0)),dt!=="x"&&(Mt[2]+=Q,$._vy.update(Q,!0)),c?Ct||(Ct=requestAnimationFrame(G)):G()},me=function(ue){if(!R(ue,1)){ue=Nu(ue,u);var Q=ue.clientX,ie=ue.clientY,ae=Q-$.x,ee=ie-$.y,ye=$.isDragging;$.x=Q,$.y=ie,(ye||(ae||ee)&&(Math.abs($.startX-Q)>=s||Math.abs($.startY-ie)>=s))&&(Je||(Je=ye?2:1),ye||($.isDragging=!0),te(ae,ee))}},xe=$.onPress=function(ne){R(ne,1)||ne&&ne.button||($.axis=dt=null,Ce.pause(),$.isPressed=!0,ne=Nu(ne),ct=pn=0,$.startX=$.x=ne.clientX,$.startY=$.y=ne.clientY,$._vx.reset(),$._vy.reset(),Ii(V?a:Ke,Gr[1],me,Bt,!0),$.deltaX=$.deltaY=0,w&&w($))},X=$.onRelease=function(ne){if(!R(ne,1)){Pi(V?a:Ke,Gr[1],me,!0);var ue=!isNaN($.y-$.startY),Q=$.isDragging,ie=Q&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),ae=Nu(ne);!ie&&ue&&($._vx.reset(),$._vy.reset(),u&&Se&&ei.delayedCall(.08,function(){if(Ou()-Ue>300&&!ne.defaultPrevented){if(ne.target.click)ne.target.click();else if(Ke.createEvent){var ee=Ke.createEvent("MouseEvents");ee.initMouseEvent("click",!0,!0,Ki,1,ae.screenX,ae.screenY,ae.clientX,ae.clientY,!1,!1,!1,!1,0,null),ne.target.dispatchEvent(ee)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,d&&Q&&!V&&Ce.restart(!0),Je&&G(),g&&Q&&g($),y&&y($,ie)}},j=function(ue){return ue.touches&&ue.touches.length>1&&($.isGesturing=!0)&&B(ue,$.isDragging)},he=function(){return($.isGesturing=!1)||C($)},we=function(ue){if(!R(ue)){var Q=pt(),ie=sn();re((Q-mn)*de,(ie-k)*de,1),mn=Q,k=ie,d&&Ce.restart(!0)}},L=function(ue){if(!R(ue)){ue=Nu(ue,u),oe&&(Be=!0);var Q=(ue.deltaMode===1?l:ue.deltaMode===2?Ki.innerHeight:1)*p;re(ue.deltaX*Q,ue.deltaY*Q,0),d&&!V&&Ce.restart(!0)}},J=function(ue){if(!R(ue)){var Q=ue.clientX,ie=ue.clientY,ae=Q-$.x,ee=ie-$.y;$.x=Q,$.y=ie,Fe=!0,d&&Ce.restart(!0),(ae||ee)&&te(ae,ee)}},se=function(ue){$.event=ue,z($)},ce=function(ue){$.event=ue,H($)},ve=function(ue){return R(ue)||Nu(ue,u)&&Z($)};Ce=$._dc=ei.delayedCall(h||.25,T).pause(),$.deltaX=$.deltaY=0,$._vx=qd(0,50,!0),$._vy=qd(0,50,!0),$.scrollX=pt,$.scrollY=sn,$.isDragging=$.isGesturing=$.isPressed=!1,jS(this),$.enable=function(ne){return $.isEnabled||(Ii(xt?Ke:a,"scroll",g0),o.indexOf("scroll")>=0&&Ii(xt?Ke:a,"scroll",we,Bt,ge),o.indexOf("wheel")>=0&&Ii(a,"wheel",L,Bt,ge),(o.indexOf("touch")>=0&&$S||o.indexOf("pointer")>=0)&&(Ii(a,Gr[0],xe,Bt,ge),Ii(Ke,Gr[2],X),Ii(Ke,Gr[3],X),Se&&Ii(a,"click",Ge,!0,!0),Z&&Ii(a,"click",ve),B&&Ii(Ke,"gesturestart",j),C&&Ii(Ke,"gestureend",he),z&&Ii(a,Ma+"enter",se),H&&Ii(a,Ma+"leave",ce),Y&&Ii(a,Ma+"move",J)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=Fe=Je=!1,$._vx.reset(),$._vy.reset(),mn=pt(),k=sn(),ne&&ne.type&&xe(ne),fe&&fe($)),$},$.disable=function(){$.isEnabled&&(Hl.filter(function(ne){return ne!==$&&Uu(ne.target)}).length||Pi(xt?Ke:a,"scroll",g0),$.isPressed&&($._vx.reset(),$._vy.reset(),Pi(V?a:Ke,Gr[1],me,!0)),Pi(xt?Ke:a,"scroll",we,ge),Pi(a,"wheel",L,ge),Pi(a,Gr[0],xe,ge),Pi(Ke,Gr[2],X),Pi(Ke,Gr[3],X),Pi(a,"click",Ge,!0),Pi(a,"click",ve),Pi(Ke,"gesturestart",j),Pi(Ke,"gestureend",he),Pi(a,Ma+"enter",se),Pi(a,Ma+"leave",ce),Pi(a,Ma+"move",J),$.isEnabled=$.isPressed=$.isDragging=!1,Ve&&Ve($))},$.kill=$.revert=function(){$.disable();var ne=Hl.indexOf($);ne>=0&&Hl.splice(ne,1),Ks===$&&(Ks=0)},Hl.push($),V&&Uu(a)&&(Ks=$),$.enable(_)},E2(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();fn.version="3.15.1";fn.create=function(r){return new fn(r)};fn.register=nM;fn.getAll=function(){return Hl.slice()};fn.getById=function(r){return Hl.filter(function(e){return e.vars.id===r})[0]};QS()&&ei.registerPlugin(fn);var Pe,Zl,at,Pt,pr,Rt,P0,lp,Zu,Hu,Bu,Yd,di,hp,b0,Ni,iM,rM,$l,yM,_0,SM,Di,w0,MM,bM,Fo,T0,I0,Jl,L0,Bo,A0,x0,Kd=1,pi=Date.now,v0=pi(),Lr=0,ku=0,sM=function(e,t,n){var i=dr(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},oM=function(e,t){return t&&(!dr(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},I2=function r(){return ku&&requestAnimationFrame(r)},aM=function(){return hp=1},lM=function(){return hp=0},ms=function(e){return e},zu=function(e){return Math.round(e*1e5)/1e5||0},wM=function(){return typeof window<"u"},TM=function(){return Pe||wM()&&(Pe=window.gsap)&&Pe.registerPlugin&&Pe},Ra=function(e){return!!~P0.indexOf(e)},AM=function(e){return(e==="Height"?L0:at["inner"+e])||pr["client"+e]||Rt["client"+e]},EM=function(e){return $s(e,"getBoundingClientRect")||(Ra(e)?function(){return ap.width=at.innerWidth,ap.height=L0,ap}:function(){return Js(e)})},L2=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=$s(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?AM(s):e["client"+s])||0}},D2=function(e,t){return!t||~Hr.indexOf(e)?EM(e):function(){return ap}},gs=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=$s(e,n))?o()-EM(e)()[s]:Ra(e)?(pr[n]||Rt[n])-AM(i):e[n]-e["offset"+i])},Zd=function(e,t){for(var n=0;n<$l.length;n+=3)(!t||~t.indexOf($l[n+1]))&&e($l[n],$l[n+1],$l[n+2])},dr=function(e){return typeof e=="string"},mi=function(e){return typeof e=="function"},Vu=function(e){return typeof e=="number"},ba=function(e){return typeof e=="object"},Fu=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},ql=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Yl=Math.abs,RM="left",CM="top",D0="right",N0="bottom",Ta="width",Aa="height",Wu="Right",Xu="Left",qu="Top",Yu="Bottom",Tn="padding",Pr="margin",Ql="Width",O0="Height",kn="px",Ir=function(e){return at.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},N2=function(e){var t=Ir(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},cM=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Js=function(e,t){var n=t&&Ir(e)[b0]!=="matrix(1, 0, 0, 1, 0, 0)"&&Pe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},cp=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},PM=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},O2=function(e){return function(t){return Pe.utils.snap(PM(e),t)}},U0=function(e){var t=Pe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},U2=function(e){return function(t,n){return U0(PM(e))(t,n.direction)}},$d=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},Wn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},Hn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Jd=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},uM={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},jd={toggleActions:"play",anticipatePin:0},up={top:0,left:0,center:.5,bottom:1,right:1},ip=function(e,t){if(dr(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in up?up[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Qd=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,p=Pt.createElement("div"),_=Ra(n)||$s(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,g=_?Rt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,w=v?c:u,y="border-color:"+w+";font-size:"+d+";color:"+w+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(y+=(i===wn?D0:N0)+":"+(o+parseFloat(h))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],rp(p,0,i,v),p},rp=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Ql]=1,s["border"+a+Ql]=0,s[n.p]=t+"px",Pe.set(e,s)},ot=[],E0={},$u,hM=function(){return pi()-Lr>34&&($u||($u=requestAnimationFrame(js)))},Kl=function(){(!Di||!Di.isPressed||Di.startX>Rt.clientWidth)&&(it.cache++,Di?$u||($u=requestAnimationFrame(js)):js(),Lr||Pa("scrollStart"),Lr=pi())},y0=function(){bM=at.innerWidth,MM=at.innerHeight},Gu=function(e){it.cache++,(e===!0||!di&&!SM&&!Pt.fullscreenElement&&!Pt.webkitFullscreenElement&&(!w0||bM!==at.innerWidth||Math.abs(at.innerHeight-MM)>at.innerHeight*.25))&&lp.restart(!0)},Ca={},F2=[],IM=function r(){return Hn(je,"scrollEnd",r)||wa(!0)},Pa=function(e){return Ca[e]&&Ca[e].map(function(t){return t()})||F2},fr=[],LM=function(e){for(var t=0;t<fr.length;t+=5)(!e||fr[t+4]&&fr[t+4].query===e)&&(fr[t].style.cssText=fr[t+1],fr[t].getBBox&&fr[t].setAttribute("transform",fr[t+2]||""),fr[t+3].uncache=1)},DM=function(){it.cache++,it.forEach(function(e){return mi(e)&&(e.rec=e())})},F0=function(e,t){var n;for(Ni=0;Ni<ot.length;Ni++)n=ot[Ni],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Bo=!0,t&&LM(t),t||Pa("revert")},NM=function(e,t){it.cache++,(t||!Oi)&&it.forEach(function(n){return mi(n)&&n.cacheID++&&(n.rec=0)}),dr(e)&&(I0=e,at.history.scrollRestoration!==e&&(at.history.scrollRestoration=e))},Oi,Ea=0,fM,B2=function(){if(fM!==Ea){var e=fM=Ea;requestAnimationFrame(function(){return e===Ea&&wa(!0)})}},OM=function(){Rt.appendChild(Jl),L0=!Di&&Jl.offsetHeight||at.innerHeight,Rt.removeChild(Jl)},dM=function(e){return Zu(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},wa=function(e,t){if(pr=Pt.documentElement,Rt=Pt.body,P0=[at,Pt,pr,Rt],Lr&&!e&&!Bo){Wn(je,"scrollEnd",IM);return}OM(),Oi=je.isRefreshing=!0,Bo||DM();var n=Pa("refreshInit");yM&&je.sort(),t||F0(),it.forEach(function(i){mi(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ot.slice(0).forEach(function(i){return i.refresh()}),Bo=!1,ot.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),A0=1,dM(!0),ot.forEach(function(i){var s=gs(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),dM(!1),A0=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),it.forEach(function(i){mi(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),NM(I0,1),lp.pause(),Ea++,Oi=2,js(2),ot.forEach(function(i){return mi(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Oi=je.isRefreshing=!1,Pa("refresh")},R0=0,sp=1,Ku,js=function(e){if(e===2||!Oi&&!Bo){je.isUpdating=!0,Ku&&Ku.update(0);var t=ot.length,n=pi(),i=n-v0>=50,s=t&&ot[0].scroll();if(sp=R0>s?-1:1,Oi||(R0=s),i&&(Lr&&!hp&&n-Lr>200&&(Lr=0,Pa("scrollEnd")),Bu=v0,v0=n),sp<0){for(Ni=t;Ni-- >0;)ot[Ni]&&ot[Ni].update(0,i);sp=1}else for(Ni=0;Ni<t;Ni++)ot[Ni]&&ot[Ni].update(0,i);je.isUpdating=!1}$u=0},C0=[RM,CM,N0,D0,Pr+Yu,Pr+Wu,Pr+qu,Pr+Xu,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],op=C0.concat([Ta,Aa,"boxSizing","max"+Ql,"max"+O0,"position",Pr,Tn,Tn+qu,Tn+Wu,Tn+Yu,Tn+Xu]),k2=function(e,t,n){jl(n);var i=e._gsap;if(i.spacerIsNative)jl(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},S0=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=C0.length,o=t.style,a=e.style,l;s--;)l=C0[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[N0]=a[D0]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Ta]=cp(e,fi)+kn,o[Aa]=cp(e,wn)+kn,o[Tn]=a[Pr]=a[CM]=a[RM]="0",jl(i),a[Ta]=a["max"+Ql]=n[Ta],a[Aa]=a["max"+O0]=n[Aa],a[Tn]=n[Tn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},z2=/([A-Z])/g,jl=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Pe.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(z2,"-$1").toLowerCase())}},ep=function(e){for(var t=op.length,n=e.style,i=[],s=0;s<t;s++)i.push(op[s],n[op[s]]);return i.t=e,i},V2=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},ap={left:0,top:0},pM=function(e,t,n,i,s,o,a,l,c,u,d,h,f,p){mi(e)&&(e=e(l)),dr(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?ip("0"+e.substr(3),n):0));var _=f?f.time():0,m,g,v;if(f&&f.seek(0),isNaN(e)||(e=+e),Vu(e))f&&(e=Pe.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),a&&rp(a,n,i,!0);else{mi(t)&&(t=t(l));var w=(e||"0").split(" "),y,b,S,x;v=Li(t,l)||Rt,y=Js(v)||{},(!y||!y.left&&!y.top)&&Ir(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Js(v),x?v.style.display=x:v.style.removeProperty("display")),b=ip(w[0],y[i.d]),S=ip(w[1]||"0",n),e=y[i.p]-c[i.p]-u+b+s-S,a&&rp(a,S,i,n-S<20||a._isStart&&S>20),n-=n-S}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var M=e+n,P=o._isStart;m="scroll"+i.d2,rp(o,M,i,P&&M>20||!P&&(d?Math.max(Rt[m],pr[m]):o.parentNode[m])<=M+1),d&&(c=Js(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+kn))}return f&&v&&(m=Js(v),f.seek(h),g=Js(v),f._caScrollDist=m[i.p]-g[i.p],e=e/f._caScrollDist*h),f&&f.seek(_),f?e:Math.round(e)},G2=/(webkit|moz|length|cssText|inset)/i,mM=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Rt){e._stOrig=s.cssText,a=Ir(e);for(o in a)!+o&&!G2.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Pe.core.getCache(e).uncache=1,t.appendChild(e)}},UM=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},tp=function(e,t,n){var i={};i[t.p]="+="+n,Pe.set(e,i)},gM=function(e,t){var n=Zs(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,p={};c=c||n();var _=UM(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){it.cache++,o.tween&&js()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Pe.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Wn(e,"wheel",n.wheelHandler),je.isTouch&&Wn(e,"touchmove",n.wheelHandler),s},je=(function(){function r(t,n){Zl||r.register(Pe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),T0(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ku){this.update=this.refresh=this.kill=ms;return}n=cM(dr(n)||Vu(n)||n.nodeType?{trigger:n}:n,jd);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,w=s.once,y=s.snap,b=s.pinReparent,S=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,P=s.preventOverlaps,E=n.horizontal||n.containerAnimation&&n.horizontal!==!1?fi:wn,D=!d&&d!==0,O=Li(n.scroller||at),N=Pe.core.getCache(O),z=Ra(O),H=("pinType"in n?n.pinType:$s(O,"pinType")||z&&"fixed")==="fixed",Y=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],I=D&&n.toggleActions.split(" "),V="markers"in n?n.markers:jd.markers,B=z?0:parseFloat(Ir(O)["border"+E.p2+Ql])||0,C=this,oe=n.onRefreshInit&&function(){return n.onRefreshInit(C)},fe=L2(O,z,E),Ve=D2(O,z),Z=0,de=0,ge=0,Se=Zs(O,E),le,De,Ct,Ce,Je,Fe,Be,St,dt,$,ct,pn,Bt,pt,sn,mn,k,bt,xt,Ke,pe,Mt,Ue,Ge,R,T,G,re,te,me,xe,X,j,he,we,L,J,se,ce;if(C._startClamp=C._endClamp=!1,C._dir=E,m*=45,C.scroller=O,C.scroll=x?x.time.bind(x):Se,Ce=Se(),Bo&&Se.rec==null&&(Se.rec=Ce),C.vars=n,i=i||n.animation,"refreshPriority"in n&&(yM=1,n.refreshPriority===-9999&&(Ku=C)),N.tweenScroll=N.tweenScroll||{top:gM(O,wn),left:gM(O,fi)},C.tweenTo=le=N.tweenScroll[E.p],C.scrubDuration=function(ie){j=Vu(ie)&&ie,j?X?X.duration(ie):X=Pe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:j,paused:!0,onComplete:function(){return g&&g(C)}}):(X&&X.progress(1).kill(),X=0)},i&&(i.vars.lazy=!1,i._initted&&!C.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),C.animation=i.pause(),i.scrollTrigger=C,C.scrubDuration(d),me=0,l||(l=i.vars.id)),y&&((!ba(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Rt.style&&Pe.set(z?[Rt,pr]:O,{scrollBehavior:"auto"}),it.forEach(function(ie){return mi(ie)&&ie.target===(z?Pt.scrollingElement||pr:O)&&(ie.smooth=!1)}),Ct=mi(y.snapTo)?y.snapTo:y.snapTo==="labels"?O2(i):y.snapTo==="labelsDirectional"?U2(i):y.directional!==!1?function(ie,ae){return U0(y.snapTo)(ie,pi()-de<500?0:ae.direction)}:Pe.utils.snap(y.snapTo),he=y.duration||{min:.1,max:2},he=ba(he)?Hu(he.min,he.max):Hu(he,he),we=Pe.delayedCall(y.delay||j/2||.1,function(){var ie=Se(),ae=pi()-de<500,ee=le.tween;if((ae||Math.abs(C.getVelocity())<10)&&!ee&&!hp&&Z!==ie){var ye=(ie-Fe)/pt,rt=i&&!D?i.totalProgress():ye,qe=ae?0:(rt-xe)/(pi()-Bu)*1e3||0,Ht=Pe.utils.clamp(-ye,1-ye,Yl(qe/2)*qe/.185),Sn=ye+(y.inertia===!1?0:Ht),Wt,Dt,Tt=y,An=Tt.onStart,Nt=Tt.onInterrupt,ti=Tt.onComplete;if(Wt=Ct(Sn,C),Vu(Wt)||(Wt=Sn),Dt=Math.max(0,Math.round(Fe+Wt*pt)),ie<=Be&&ie>=Fe&&Dt!==ie){if(ee&&!ee._initted&&ee.data<=Yl(Dt-ie))return;y.inertia===!1&&(Ht=Wt-ye),le(Dt,{duration:he(Yl(Math.max(Yl(Sn-rt),Yl(Wt-rt))*.185/qe/.05||0)),ease:y.ease||"power3",data:Yl(Dt-ie),onInterrupt:function(){return we.restart(!0)&&Nt&&ql(C,Nt)},onComplete:function(){C.update(),Z=Se(),i&&!D&&(X?X.resetTo("totalProgress",Wt,i._tTime/i._tDur):i.progress(Wt)),me=xe=i&&!D?i.totalProgress():C.progress,v&&v(C),ti&&ql(C,ti)}},ie,Ht*pt,Dt-ie-Ht*pt),An&&ql(C,An,le.tween)}}else C.isActive&&Z!==ie&&we.restart(!0)}).pause()),l&&(E0[l]=C),h=C.trigger=Li(h||f!==!0&&f),ce=h&&h._gsap&&h._gsap.stRevert,ce&&(ce=ce(C)),f=f===!0?h:Li(f),dr(a)&&(a={targets:h,className:a}),f&&(p===!1||p===Pr||(p=!p&&f.parentNode&&f.parentNode.style&&Ir(f.parentNode).display==="flex"?!1:Tn),C.pin=f,De=Pe.core.getCache(f),De.spacer?sn=De.pinState:(S&&(S=Li(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),De.spacerIsNative=!!S,S&&(De.spacerState=ep(S))),De.spacer=bt=S||Pt.createElement("div"),bt.classList.add("pin-spacer"),l&&bt.classList.add("pin-spacer-"+l),De.pinState=sn=ep(f)),n.force3D!==!1&&Pe.set(f,{force3D:!0}),C.spacer=bt=De.spacer,te=Ir(f),Ge=te[p+E.os2],Ke=Pe.getProperty(f),pe=Pe.quickSetter(f,E.a,kn),S0(f,bt,te),k=ep(f)),V){pn=ba(V)?cM(V,uM):uM,$=Qd("scroller-start",l,O,E,pn,0),ct=Qd("scroller-end",l,O,E,pn,0,$),xt=$["offset"+E.op.d2];var ve=Li($s(O,"content")||O);St=this.markerStart=Qd("start",l,ve,E,pn,xt,0,x),dt=this.markerEnd=Qd("end",l,ve,E,pn,xt,0,x),x&&(se=Pe.quickSetter([St,dt],E.a,kn)),!H&&!(Hr.length&&$s(O,"fixedMarkers")===!0)&&(N2(z?Rt:O),Pe.set([$,ct],{force3D:!0}),T=Pe.quickSetter($,E.a,kn),re=Pe.quickSetter(ct,E.a,kn))}if(x){var ne=x.vars.onUpdate,ue=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){C.update(0,0,1),ne&&ne.apply(x,ue||[])})}if(C.previous=function(){return ot[ot.indexOf(C)-1]},C.next=function(){return ot[ot.indexOf(C)+1]},C.revert=function(ie,ae){if(!ae)return C.kill(!0);var ee=ie!==!1||!C.enabled,ye=di;ee!==C.isReverted&&(ee&&(L=Math.max(Se(),C.scroll.rec||0),ge=C.progress,J=i&&i.progress()),St&&[St,dt,$,ct].forEach(function(rt){return rt.style.display=ee?"none":"block"}),ee&&(di=C,C.update(ee)),f&&(!b||!C.isActive)&&(ee?k2(f,bt,sn):S0(f,bt,Ir(f),R)),ee||C.update(ee),di=ye,C.isReverted=ee)},C.refresh=function(ie,ae,ee,ye){if(!((di||!C.enabled)&&!ae)){if(f&&ie&&Lr){Wn(r,"scrollEnd",IM);return}!Oi&&oe&&oe(C),di=C,le.tween&&!ee&&(le.tween.kill(),le.tween=0),X&&X.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(W){return W.vars.immediateRender&&W.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var rt=fe(),qe=Ve(),Ht=x?x.duration():gs(O,E),Sn=pt<=.01||!pt,Wt=0,Dt=ye||0,Tt=ba(ee)?ee.end:n.end,An=n.endTrigger||h,Nt=ba(ee)?ee.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),ti=C.pinnedContainer=n.pinnedContainer&&Li(n.pinnedContainer,C),Zi=h&&Math.max(0,ot.indexOf(C))||0,on=Zi,Mn,En,$i,Na,Rn,an,mr,rc,nh,io,A,U,K;for(V&&ba(ee)&&(U=Pe.getProperty($,E.p),K=Pe.getProperty(ct,E.p));on-- >0;)an=ot[on],an.end||an.refresh(0,1)||(di=C),mr=an.pin,mr&&(mr===h||mr===f||mr===ti)&&!an.isReverted&&(io||(io=[]),io.unshift(an),an.revert(!0,!0)),an!==ot[on]&&(Zi--,on--);for(mi(Nt)&&(Nt=Nt(C)),Nt=sM(Nt,"start",C),Fe=pM(Nt,h,rt,E,Se(),St,$,C,qe,B,H,Ht,x,C._startClamp&&"_startClamp")||(f?-.001:0),mi(Tt)&&(Tt=Tt(C)),dr(Tt)&&!Tt.indexOf("+=")&&(~Tt.indexOf(" ")?Tt=(dr(Nt)?Nt.split(" ")[0]:"")+Tt:(Wt=ip(Tt.substr(2),rt),Tt=dr(Nt)?Nt:(x?Pe.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Fe):Fe)+Wt,An=h)),Tt=sM(Tt,"end",C),Be=Math.max(Fe,pM(Tt||(An?"100% 0":Ht),An,rt,E,Se()+Wt,dt,ct,C,qe,B,H,Ht,x,C._endClamp&&"_endClamp"))||-.001,Wt=0,on=Zi;on--;)an=ot[on]||{},mr=an.pin,mr&&an.start-an._pinPush<=Fe&&!x&&an.end>0&&(Mn=an.end-(C._startClamp?Math.max(0,an.start):an.start),(mr===h&&an.start-an._pinPush<Fe||mr===ti)&&isNaN(Nt)&&(Wt+=Mn*(1-an.progress)),mr===f&&(Dt+=Mn));if(Fe+=Wt,Be+=Wt,C._startClamp&&(C._startClamp+=Wt),C._endClamp&&!Oi&&(C._endClamp=Be||-.001,Be=Math.min(Be,gs(O,E))),pt=Be-Fe||(Fe-=.01)&&.001,Sn&&(ge=Pe.utils.clamp(0,1,Pe.utils.normalize(Fe,Be,L))),C._pinPush=Dt,St&&Wt&&(Mn={},Mn[E.a]="+="+Wt,ti&&(Mn[E.p]="-="+Se()),Pe.set([St,dt],Mn)),f&&!(A0&&C.end>=gs(O,E)))Mn=Ir(f),Na=E===wn,$i=Se(),Mt=parseFloat(Ke(E.a))+Dt,!Ht&&Be>1&&(A=(z?Pt.scrollingElement||pr:O).style,A={style:A,value:A["overflow"+E.a.toUpperCase()]},z&&Ir(Rt)["overflow"+E.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+E.a.toUpperCase()]="scroll")),S0(f,bt,Mn),k=ep(f),En=Js(f,!0),rc=H&&Zs(O,Na?fi:wn)(),p?(R=[p+E.os2,pt+Dt+kn],R.t=bt,on=p===Tn?cp(f,E)+pt+Dt:0,on&&(R.push(E.d,on+kn),bt.style.flexBasis!=="auto"&&(bt.style.flexBasis=on+kn)),jl(R),ti&&ot.forEach(function(W){W.pin===ti&&W.vars.pinSpacing!==!1&&(W._subPinOffset=!0)}),H&&Se(L)):(on=cp(f,E),on&&bt.style.flexBasis!=="auto"&&(bt.style.flexBasis=on+kn)),H&&(Rn={top:En.top+(Na?$i-Fe:rc)+kn,left:En.left+(Na?rc:$i-Fe)+kn,boxSizing:"border-box",position:"fixed"},Rn[Ta]=Rn["max"+Ql]=Math.ceil(En.width)+kn,Rn[Aa]=Rn["max"+O0]=Math.ceil(En.height)+kn,Rn[Pr]=Rn[Pr+qu]=Rn[Pr+Wu]=Rn[Pr+Yu]=Rn[Pr+Xu]="0",Rn[Tn]=Mn[Tn],Rn[Tn+qu]=Mn[Tn+qu],Rn[Tn+Wu]=Mn[Tn+Wu],Rn[Tn+Yu]=Mn[Tn+Yu],Rn[Tn+Xu]=Mn[Tn+Xu],mn=V2(sn,Rn,b),Oi&&Se(0)),i?(nh=i._initted,_0(1),i.render(i.duration(),!0,!0),Ue=Ke(E.a)-Mt+pt+Dt,G=Math.abs(pt-Ue)>1,H&&G&&mn.splice(mn.length-2,2),i.render(0,!0,!0),nh||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),_0(0)):Ue=pt,A&&(A.value?A.style["overflow"+E.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+E.a));else if(h&&Se()&&!x)for(En=h.parentNode;En&&En!==Rt;)En._pinOffset&&(Fe-=En._pinOffset,Be-=En._pinOffset),En=En.parentNode;io&&io.forEach(function(W){return W.revert(!1,!0)}),C.start=Fe,C.end=Be,Ce=Je=Oi?L:Se(),!x&&!Oi&&!Bo&&(Ce<L&&Se(L),C.scroll.rec=0),C.revert(!1,!0),de=pi(),we&&(Z=-1,we.restart(!0)),di=0,i&&D&&(i._initted||J)&&i.progress()!==J&&i.progress(J||0,!0).render(i.time(),!0,!0),(Sn||ge!==C.progress||x||_||i&&!i._initted)&&(i&&!D&&(i._initted||ge||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Fe<-.001&&!ge?Pe.utils.normalize(Fe,Be,0):ge,!0),C.progress=Sn||(Ce-Fe)/pt===ge?0:ge),f&&p&&(bt._pinOffset=Math.round(C.progress*Ue)),X&&X.invalidate(),isNaN(U)||(U-=Pe.getProperty($,E.p),K-=Pe.getProperty(ct,E.p),tp($,E,U),tp(St,E,U-(ye||0)),tp(ct,E,K),tp(dt,E,K-(ye||0))),Sn&&!Oi&&C.update(),u&&!Oi&&!Bt&&(Bt=!0,u(C),Bt=!1)}},C.getVelocity=function(){return(Se()-Je)/(pi()-Bu)*1e3||0},C.endAnimation=function(){Fu(C.callbackAnimation),i&&(X?X.progress(1):i.paused()?D||Fu(i,C.direction<0,1):Fu(i,i.reversed()))},C.labelToScroll=function(ie){return i&&i.labels&&(Fe||C.refresh()||Fe)+i.labels[ie]/i.duration()*pt||0},C.getTrailing=function(ie){var ae=ot.indexOf(C),ee=C.direction>0?ot.slice(0,ae).reverse():ot.slice(ae+1);return(dr(ie)?ee.filter(function(ye){return ye.vars.preventOverlaps===ie}):ee).filter(function(ye){return C.direction>0?ye.end<=Fe:ye.start>=Be})},C.update=function(ie,ae,ee){if(!(x&&!ee&&!ie)){var ye=Oi===!0?L:C.scroll(),rt=ie?0:(ye-Fe)/pt,qe=rt<0?0:rt>1?1:rt||0,Ht=C.progress,Sn,Wt,Dt,Tt,An,Nt,ti,Zi;if(ae&&(Je=Ce,Ce=x?Se():ye,y&&(xe=me,me=i&&!D?i.totalProgress():qe)),m&&f&&!di&&!Kd&&Lr&&(!qe&&Fe<ye+(ye-Je)/(pi()-Bu)*m?qe=1e-4:qe===1&&Be>ye+(ye-Je)/(pi()-Bu)*m&&(qe=.9999)),qe!==Ht&&C.enabled){if(Sn=C.isActive=!!qe&&qe<1,Wt=!!Ht&&Ht<1,Nt=Sn!==Wt,An=Nt||!!qe!=!!Ht,C.direction=qe>Ht?1:-1,C.progress=qe,An&&!di&&(Dt=qe&&!Ht?0:qe===1?1:Ht===1?2:3,D&&(Tt=!Nt&&I[Dt+1]!=="none"&&I[Dt+1]||I[Dt],Zi=i&&(Tt==="complete"||Tt==="reset"||Tt in i))),P&&(Nt||Zi)&&(Zi||d||!i)&&(mi(P)?P(C):C.getTrailing(P).forEach(function($i){return $i.endAnimation()})),D||(X&&!di&&!Kd?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",qe,i._tTime/i._tDur):(X.vars.totalProgress=qe,X.invalidate().restart())):i&&i.totalProgress(qe,!!(di&&(de||ie)))),f){if(ie&&p&&(bt.style[p+E.os2]=Ge),!H)pe(zu(Mt+Ue*qe));else if(An){if(ti=!ie&&qe>Ht&&Be+1>ye&&ye+1>=gs(O,E),b)if(!ie&&(Sn||ti)){var on=Js(f,!0),Mn=ye-Fe;mM(f,Rt,on.top+(E===wn?Mn:0)+kn,on.left+(E===wn?0:Mn)+kn)}else mM(f,bt);jl(Sn||ti?mn:k),G&&qe<1&&Sn||pe(Mt+(qe===1&&!ti?Ue:0))}}y&&!le.tween&&!di&&!Kd&&we.restart(!0),a&&(Nt||w&&qe&&(qe<1||!x0))&&Zu(a.targets).forEach(function($i){return $i.classList[Sn||w?"add":"remove"](a.className)}),o&&!D&&!ie&&o(C),An&&!di?(D&&(Zi&&(Tt==="complete"?i.pause().totalProgress(1):Tt==="reset"?i.restart(!0).pause():Tt==="restart"?i.restart(!0):i[Tt]()),o&&o(C)),(Nt||!x0)&&(c&&Nt&&ql(C,c),Y[Dt]&&ql(C,Y[Dt]),w&&(qe===1?C.kill(!1,1):Y[Dt]=0),Nt||(Dt=qe===1?1:3,Y[Dt]&&ql(C,Y[Dt]))),M&&!Sn&&Math.abs(C.getVelocity())>(Vu(M)?M:2500)&&(Fu(C.callbackAnimation),X?X.progress(1):Fu(i,Tt==="reverse"?1:!qe,1))):D&&o&&!di&&o(C)}if(re){var En=x?ye/x.duration()*(x._caScrollDist||0):ye;T(En+($._isFlipped?1:0)),re(En)}se&&se(-ye/x.duration()*(x._caScrollDist||0))}},C.enable=function(ie,ae){C.enabled||(C.enabled=!0,Wn(O,"resize",Gu),z||Wn(O,"scroll",Kl),oe&&Wn(r,"refreshInit",oe),ie!==!1&&(C.progress=ge=0,Ce=Je=Z=Se()),ae!==!1&&C.refresh())},C.getTween=function(ie){return ie&&le?le.tween:X},C.setPositions=function(ie,ae,ee,ye){if(x){var rt=x.scrollTrigger,qe=x.duration(),Ht=rt.end-rt.start;ie=rt.start+Ht*ie/qe,ae=rt.start+Ht*ae/qe}C.refresh(!1,!1,{start:oM(ie,ee&&!!C._startClamp),end:oM(ae,ee&&!!C._endClamp)},ye),C.update()},C.adjustPinSpacing=function(ie){if(R&&ie){var ae=R.indexOf(E.d)+1;R[ae]=parseFloat(R[ae])+ie+kn,R[1]=parseFloat(R[1])+ie+kn,jl(R)}},C.disable=function(ie,ae){if(ie!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,ae||X&&X.pause(),L=0,De&&(De.uncache=1),oe&&Hn(r,"refreshInit",oe),we&&(we.pause(),le.tween&&le.tween.kill()&&(le.tween=0)),!z)){for(var ee=ot.length;ee--;)if(ot[ee].scroller===O&&ot[ee]!==C)return;Hn(O,"resize",Gu),z||Hn(O,"scroll",Kl)}},C.kill=function(ie,ae){C.disable(ie,ae),X&&!ae&&X.kill(),l&&delete E0[l];var ee=ot.indexOf(C);ee>=0&&ot.splice(ee,1),ee===Ni&&sp>0&&Ni--,ee=0,ot.forEach(function(ye){return ye.scroller===C.scroller&&(ee=1)}),ee||Oi||Bo||(C.scroll.rec=0),i&&(i.scrollTrigger=null,ie&&i.revert({kill:!1}),ae||i.kill()),St&&[St,dt,$,ct].forEach(function(ye){return ye.parentNode&&ye.parentNode.removeChild(ye)}),Ku===C&&(Ku=0),f&&(De&&(De.uncache=1),ee=0,ot.forEach(function(ye){return ye.pin===f&&ee++}),ee||(De.spacer=0)),n.onKill&&n.onKill(C)},ot.push(C),C.enable(!1,!1),ce&&ce(C),i&&i.add&&!pt){var Q=C.update;C.update=function(){C.update=Q,it.cache++,Fe||Be||C.refresh()},Pe.delayedCall(.01,C.update),pt=.01,Fe=Be=0}else C.refresh();f&&B2()},r.register=function(n){return Zl||(Pe=n||TM(),wM()&&window.document&&r.enable(),Zl=ku),Zl},r.defaults=function(n){if(n)for(var i in n)jd[i]=n[i];return jd},r.disable=function(n,i){ku=0,ot.forEach(function(o){return o[i?"kill":"disable"](n)}),Hn(at,"wheel",Kl),Hn(Pt,"scroll",Kl),clearInterval(Yd),Hn(Pt,"touchcancel",ms),Hn(Rt,"touchstart",ms),$d(Hn,Pt,"pointerdown,touchstart,mousedown",aM),$d(Hn,Pt,"pointerup,touchend,mouseup",lM),lp.kill(),Zd(Hn);for(var s=0;s<it.length;s+=3)Jd(Hn,it[s],it[s+1]),Jd(Hn,it[s],it[s+2])},r.enable=function(){if(at=window,Pt=document,pr=Pt.documentElement,Rt=Pt.body,Pe){if(Zu=Pe.utils.toArray,Hu=Pe.utils.clamp,T0=Pe.core.context||ms,_0=Pe.core.suppressOverwrites||ms,I0=at.history.scrollRestoration||"auto",R0=at.pageYOffset||0,Pe.core.globals("ScrollTrigger",r),Rt){ku=1,Jl=document.createElement("div"),Jl.style.height="100vh",Jl.style.position="absolute",OM(),I2(),fn.register(Pe),r.isTouch=fn.isTouch,Fo=fn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),w0=fn.isTouch===1,Wn(at,"wheel",Kl),P0=[at,Pt,pr,Rt],Pe.matchMedia?(r.matchMedia=function(u){var d=Pe.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Pe.addEventListener("matchMediaInit",function(){DM(),F0()}),Pe.addEventListener("matchMediaRevert",function(){return LM()}),Pe.addEventListener("matchMedia",function(){wa(0,1),Pa("matchMedia")}),Pe.matchMedia().add("(orientation: portrait)",function(){return y0(),y0})):console.warn("Requires GSAP 3.11.0 or later"),y0(),Wn(Pt,"scroll",Kl);var n=Rt.hasAttribute("style"),i=Rt.style,s=i.borderTopStyle,o=Pe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Js(Rt),wn.m=Math.round(a.top+wn.sc())||0,fi.m=Math.round(a.left+fi.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Rt.setAttribute("style",""),Rt.removeAttribute("style")),Yd=setInterval(hM,250),Pe.delayedCall(.5,function(){return Kd=0}),Wn(Pt,"touchcancel",ms),Wn(Rt,"touchstart",ms),$d(Wn,Pt,"pointerdown,touchstart,mousedown",aM),$d(Wn,Pt,"pointerup,touchend,mouseup",lM),b0=Pe.utils.checkPrefix("transform"),op.push(b0),Zl=pi(),lp=Pe.delayedCall(.2,wa).pause(),$l=[Pt,"visibilitychange",function(){var u=at.innerWidth,d=at.innerHeight;Pt.hidden?(iM=u,rM=d):(iM!==u||rM!==d)&&Gu()},Pt,"DOMContentLoaded",wa,at,"load",wa,at,"resize",Gu],Zd(Wn),ot.forEach(function(u){return u.enable(0,1)}),l=0;l<it.length;l+=3)Jd(Hn,it[l],it[l+1]),Jd(Hn,it[l],it[l+2])}else if(Pt){var c=function u(){r.enable(),Pt.removeEventListener("DOMContentLoaded",u)};Pt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(x0=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Yd)||(Yd=i)&&setInterval(hM,i),"ignoreMobileResize"in n&&(w0=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Zd(Hn)||Zd(Wn,n.autoRefreshEvents||"none"),SM=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Li(n),o=it.indexOf(s),a=Ra(s);~o&&it.splice(o,a?6:2),i&&(a?Hr.unshift(at,i,Rt,i,pr,i):Hr.unshift(s,i))},r.clearMatchMedia=function(n){ot.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(dr(n)?Li(n):n).getBoundingClientRect(),a=o[s?Ta:Aa]*i||0;return s?o.right-a>0&&o.left+a<at.innerWidth:o.bottom-a>0&&o.top+a<at.innerHeight},r.positionInViewport=function(n,i,s){dr(n)&&(n=Li(n));var o=n.getBoundingClientRect(),a=o[s?Ta:Aa],l=i==null?a/2:i in up?up[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/at.innerWidth:(o.top+l)/at.innerHeight},r.killAll=function(n){if(ot.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ca.killAll||[];Ca={},i.forEach(function(s){return s()})}},r})();je.version="3.15.1";je.saveStyles=function(r){return r?Zu(r).forEach(function(e){if(e&&e.style){var t=fr.indexOf(e);t>=0&&fr.splice(t,5),fr.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Pe.core.getCache(e),T0())}}):fr};je.revert=function(r,e){return F0(!r,e)};je.create=function(r,e){return new je(r,e)};je.refresh=function(r){return r?Gu(!0):(Zl||je.register())&&wa(!0)};je.update=function(r){return++it.cache&&js(r===!0?2:0)};je.clearScrollMemory=NM;je.maxScroll=function(r,e){return gs(r,e?fi:wn)};je.getScrollFunc=function(r,e){return Zs(Li(r),e?fi:wn)};je.getById=function(r){return E0[r]};je.getAll=function(){return ot.filter(function(r){return r.vars.id!=="ScrollSmoother"})};je.isScrolling=function(){return!!Lr};je.snapDirectional=U0;je.addEventListener=function(r,e){var t=Ca[r]||(Ca[r]=[]);~t.indexOf(e)||t.push(e)};je.removeEventListener=function(r,e){var t=Ca[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};je.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var d=[],h=[],f=Pe.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(p){d.length||f.restart(!0),d.push(p.trigger),h.push(p),s<=d.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&mi(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return mi(s)&&(s=s(),Wn(je,"refresh",function(){return s=e.batchMax()})),Zu(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(je.create(c))}),t};var _M=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},M0=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(fn.isTouch?" pinch-zoom":""):"none",e===pr&&r(Rt,t)},np={auto:1,scroll:1},H2=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Pe.core.getCache(s),a=pi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Rt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(np[(l=Ir(s)).overflowY]||np[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Ra(s)&&(np[(l=Ir(s)).overflowY]||np[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},FM=function(e,t,n,i){return fn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&H2,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Wn(Pt,fn.eventTypes[0],vM,!1,!0)},onDisable:function(){return Hn(Pt,fn.eventTypes[0],vM,!0)}})},W2=/(input|label|select|textarea)/i,xM,vM=function(e){var t=W2.test(e.target.tagName);(t||xM)&&(e._gsapAllow=!0,xM=t)},X2=function(e){ba(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Li(e.target)||pr,u=Pe.core.globals().ScrollSmoother,d=u&&u.get(),h=Fo&&(e.content&&Li(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=Zs(c,wn),p=Zs(c,fi),_=1,m=(fn.isTouch&&at.visualViewport?at.visualViewport.scale*at.visualViewport.width:at.outerWidth)/at.innerWidth,g=0,v=mi(i)?function(){return i(a)}:function(){return i||2.8},w,y,b=FM(c,e.type,!0,s),S=function(){return y=!1},x=ms,M=ms,P=function(){l=gs(c,wn),M=Hu(Fo?1:0,l),n&&(x=Hu(0,gs(c,fi))),w=Ea},E=function(){h._gsap.y=zu(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},D=function(){if(y){requestAnimationFrame(S);var V=zu(a.deltaY/2),B=M(f.v-V);if(h&&B!==f.v+f.offset){f.offset=B-f.v;var C=zu((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",h._gsap.y=C+"px",f.cacheID=it.cache,js()}return!0}f.offset&&E(),y=!0},O,N,z,H,Y=function(){P(),O.isActive()&&O.vars.scrollY>l&&(f()>l?O.progress(1)&&f(l):O.resetTo("scrollY",l))};return h&&Pe.set(h,{y:"+=0"}),e.ignoreCheck=function(I){return Fo&&I.type==="touchmove"&&D(I)||_>1.05&&I.type!=="touchstart"||a.isGesturing||I.touches&&I.touches.length>1},e.onPress=function(){y=!1;var I=_;_=zu((at.visualViewport&&at.visualViewport.scale||1)/m),O.pause(),I!==_&&M0(c,_>1.01?!0:n?!1:"x"),N=p(),z=f(),P(),w=Ea},e.onRelease=e.onGestureStart=function(I,V){if(f.offset&&E(),!V)H.restart(!0);else{it.cache++;var B=v(),C,oe;n&&(C=p(),oe=C+B*.05*-I.velocityX/.227,B*=_M(p,C,oe,gs(c,fi)),O.vars.scrollX=x(oe)),C=f(),oe=C+B*.05*-I.velocityY/.227,B*=_M(f,C,oe,gs(c,wn)),O.vars.scrollY=M(oe),O.invalidate().duration(B).play(.01),(Fo&&O.vars.scrollY>=l||C>=l-1)&&Pe.to({},{onUpdate:Y,duration:B})}o&&o(I)},e.onWheel=function(){O._ts&&O.pause(),pi()-g>1e3&&(w=0,g=pi())},e.onChange=function(I,V,B,C,oe){if(Ea!==w&&P(),V&&n&&p(x(C[2]===V?N+(I.startX-I.x):p()+V-C[1])),B){f.offset&&E();var fe=oe[2]===B,Ve=fe?z+I.startY-I.y:f()+B-oe[1],Z=M(Ve);fe&&Ve!==Z&&(z+=Z-Ve),f(Z)}(B||V)&&js()},e.onEnable=function(){M0(c,n?!1:"x"),je.addEventListener("refresh",Y),Wn(at,"resize",Y),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),b.enable()},e.onDisable=function(){M0(c,!0),Hn(at,"resize",Y),je.removeEventListener("refresh",Y),b.kill()},e.lockAxis=e.lockAxis!==!1,a=new fn(e),a.iOS=Fo,Fo&&!f()&&f(1),Fo&&Pe.ticker.add(ms),H=a._dc,O=Pe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:UM(f,f(),function(){return O.pause()})},onUpdate:js,onComplete:H.vars.onComplete}),a};je.sort=function(r){if(mi(r))return ot.sort(r);var e=at.pageYOffset||0;return je.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+at.innerHeight}),ot.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};je.observe=function(r){return new fn(r)};je.normalizeScroll=function(r){if(typeof r>"u")return Di;if(r===!0&&Di)return Di.enable();if(r===!1){Di&&Di.kill(),Di=r;return}var e=r instanceof fn?r:X2(r);return Di&&Di.target===e.target&&Di.kill(),Ra(e.target)&&(Di=e),e};je.core={_getVelocityProp:qd,_inputObserver:FM,_scrollers:it,_proxies:Hr,bridge:{ss:function(){Lr||Pa("scrollStart"),Lr=pi()},ref:function(){return di}}};TM()&&Pe.registerPlugin(je);var q2=new Float64Array(1),OL=new Int32Array(q2.buffer);function B0(r,e){if(e===Em)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===vl||e===jc){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===vl)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function BM(r){let e=new Map,t=new Map,n=r.clone();return kM(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function kM(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)kM(r.children[n],e.children[n],t)}var fp=class extends es{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new X0(t)}),this.register(function(t){return new q0(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new n_(t)}),this.register(function(t){return new i_(t)}),this.register(function(t){return new r_(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new $0(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new W0(t)}),this.register(function(t){return new Q0(t)}),this.register(function(t){return new K0(t)}),this.register(function(t){return new t_(t)}),this.register(function(t){return new e_(t)}),this.register(function(t){return new G0(t)}),this.register(function(t){return new dp(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new dp(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new s_(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Os.extractUrlBase(e);o=Os.resolveURL(c,this.path)}else o=Os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ul(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===WM){try{o[lt.KHR_BINARY_GLTF]=new o_(e)}catch(d){i&&i(d);return}s=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new d_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case lt.KHR_MATERIALS_UNLIT:o[d]=new H0;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[d]=new a_(s,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[d]=new l_;break;case lt.KHR_MESH_QUANTIZATION:o[d]=new c_;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Y2(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function rn(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},G0=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Oe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],vi);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ns(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ls(u),c.distance=d;break;case"spot":c=new zc(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),_s(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},H0=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Si}extendParams(e,t,n){let i=[];e.color=new Oe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vi),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Vt))}return Promise.all(i)}},W0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},X0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(s,s)}return Promise.all(i)}},q0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Y0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},K0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Z0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],vi)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},$0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},J0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(s[0],s[1],s[2],vi),Promise.all(i)}},j0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Q0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(s[0],s[1],s[2],vi),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(i)}},e_=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},t_=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},n_=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},i_=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},r_=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},dp=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,d=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,i.mode,i.filter),f})})}else return null}},s_=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Dr.TRIANGLES&&c.mode!==Dr.TRIANGLE_STRIP&&c.mode!==Dr.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let p of d){let _=new Ze,m=new F,g=new Qi,v=new F(1,1,1),w=new Jo(p.geometry,p.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),w.setMatrixAt(b,_.compose(m,g,v));let y=null;for(let b in l)if(b==="_COLOR_0"){let S=l[b];w.instanceColor=new tr(S.array,S.itemSize,S.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){let x=w.geometry;y=new Dn,y.name=x.name;for(let M in x.attributes)y.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)y.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)y.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),w.geometry=y}let S=l[b];y.setAttribute(b,new tr(S.array,S.itemSize,S.normalized))}Xt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},WM="glTF",Ju=12,zM={JSON:1313821514,BIN:5130562},o_=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ju),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==WM)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ju,s=new DataView(e,Ju),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===zM.JSON){let c=new Uint8Array(e,Ju+o,a);this.content=n.decode(c)}else if(l===zM.BIN){let c=Ju+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},a_=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let d=h_[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=h_[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],f=ec[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){i.decodeDracoFile(u,function(f){for(let p in f.attributes){let _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}d(f)},a,c,vi,h)})})}},l_=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},c_=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},pp=class extends Qr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,d=(n-t)/u,h=d*d,f=h*d,p=e*c,_=p-c,m=-2*f+3*h,g=f-h,v=1-m,w=g-h+d;for(let y=0;y!==a;y++){let b=o[_+y+a],S=o[_+y+l]*u,x=o[p+y+a],M=o[p+y]*u;s[y]=v*b+w*S+m*x+g*M}return s}},K2=new Qi,u_=class extends pp{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return K2.fromArray(s).normalize().toArray(s),s}},Dr={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ec={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},VM={9728:Et,9729:Pn,9984:_l,9985:_f,9986:Xc,9987:is},GM={33071:_r,33648:uo,10497:Ui},k0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},h_={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ko={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Z2={CUBICSPLINE:void 0,LINEAR:Ko,STEP:Yo},z0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $2(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new yr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sr})),r.DefaultMaterial}function Ia(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _s(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function J2(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;o.push(h)}if(i){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(h)}if(s){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function j2(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Q2(r){let e,t=r.extensions&&r.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+V0(t.attributes):e=r.indices+":"+V0(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+V0(r.targets[n]);return e}function V0(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function f_(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eP(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tP=new Ze,d_=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Y2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?(this.textureLoader=new Is(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Gc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ul(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ia(s,a,i),_s(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Os.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=k0[i.type],a=ec[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new _n(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=k0[i.type],c=ec[i.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(f&&f!==d){let g=Math.floor(h/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,w=t.cache.get(v);w||(_=new c(a,g*f,i.count*f/u),w=new rl(_,f/u),t.cache.add(v,w)),m=new sl(w,l,h%f/u,p)}else a===null?_=new c(i.count*l):_=new c(a,h,i.count*l),m=new _n(_,l,p);if(i.sparse!==void 0){let g=k0.SCALAR,v=ec[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,b=new v(o[1],w,i.sparse.count*g),S=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new _n(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,M=b.length;x<M;x++){let P=b[x];if(m.setX(P,S[x*l]),l>=2&&m.setY(P,S[x*l+1]),l>=3&&m.setZ(P,S[x*l+2]),l>=4&&m.setW(P,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=VM[h.magFilter]||Pn,u.minFilter=VM[h.minFilter]||is,u.wrapS=GM[h.wrapS]||Ui,u.wrapT=GM[h.wrapT]||Ui,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Et&&u.minFilter!==Pn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,p){t.parse(h,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let g=new In(m);g.needsUpdate=!0,f(g)}),t.load(Os.resolveURL(h,s.path),_,void 0,p)})})}let d=u.then(function(h){return c===!0&&a.revokeObjectURL(l),_s(h,o),h.userData.mimeType=o.mimeType||eP(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ll,yi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new al,yi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return yr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){let d=i[lt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,s,t))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],vi),a.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Vt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=bi);let u=s.alphaMode||z0.OPAQUE;if(u===z0.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===z0.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Si&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ae(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Si&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Si){let d=s.emissiveFactor;a.emissive=new Oe().setRGB(d[0],d[1],d[2],vi)}return s.emissiveTexture!==void 0&&o!==Si&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Vt)),Promise.all(c).then(function(){let d=new o(a);return s.name&&(d.name=s.name),_s(d,s),t.associations.set(d,{materials:e}),s.extensions&&Ia(i,d,s),d})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return HM(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Q2(c),d=i[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=HM(new Dn,c,t),c.mode===Dr.TRIANGLE_STRIP?h=h.then(f=>B0(f,jc)):c.mode===Dr.TRIANGLE_FAN&&(h=h.then(f=>B0(f,vl))),i[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?$2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let _=u[f],m=o[f],g,v=c[f];if(m.mode===Dr.TRIANGLES||m.mode===Dr.TRIANGLE_STRIP||m.mode===Dr.TRIANGLE_FAN||m.mode===void 0){let w=s.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");w&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&y?new wc(_,v):new ht(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Dr.LINES)g=new Ac(_,v);else if(m.mode===Dr.LINE_STRIP)g=new jo(_,v);else if(m.mode===Dr.LINE_LOOP)g=new Ec(_,v);else if(m.mode===Dr.POINTS)g=new Rc(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&j2(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),_s(g,s),m.extensions&&Ia(i,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&Ia(i,d[0],s),d[0];let h=new xi;s.extensions&&Ia(i,h,s),t.associations.set(h,{meshes:e});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gn(yl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_s(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){a.push(d);let h=new Ze;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Tc(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,h=i.channels.length;d<h;d++){let f=i.channels[d],p=i.samplers[f.sampler],_=f.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],p=d[2],_=d[3],m=d[4],g=[];for(let w=0,y=h.length;w<y;w++){let b=h[w],S=f[w],x=p[w],M=_[w],P=m[w];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let E=n._createAnimationTracks(b,S,x,M,P);if(E)for(let D=0;D<E.length;D++)g.push(E[D])}let v=new Fc(s,void 0,g);return _s(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,tP)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,p=d[0];u.pivot=new F().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new ol:c.length>1?u=new xi:c.length===1?u=c[0]:u=new Xt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=o),_s(u,s),s.extensions&&Ia(n,u,s),s.matrix!==void 0){let d=new Ze;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new xi;n.name&&(s.name=i.createUniqueName(n.name)),_s(s,n),n.extensions&&Ia(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){let h=l[u];h.parent!==null?s.add(BM(h)):s.add(h)}let c=u=>{let d=new Map;for(let[h,f]of i.associations)(h instanceof yi||h instanceof In)&&d.set(h,f);return u.traverse(h=>{let f=i.associations.get(h);f!=null&&d.set(h,f)}),d};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ko[s.path]===ko.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ko[s.path]){case ko.weights:u=Rs;break;case ko.rotation:u=Cs;break;case ko.translation:case ko.scale:u=mo;break;default:n.itemSize===1?u=Rs:u=mo;break}let d=i.interpolation!==void 0?Z2[i.interpolation]:Ko,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let _=new u(l[f]+"."+ko[s.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=f_(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Cs?u_:pp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nP(r,e,t){let n=e.attributes,i=new er;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let u=f_(ec[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new F,l=new F;for(let c=0,u=s.length;c<u;c++){let d=s[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let _=f_(ec[h.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new qn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function HM(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=h_[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return st.workingColorSpace!==vi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),_s(r,e),nP(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?J2(r,e.targets,t):r})}var mp=class extends Xn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new po;e.deleteAttribute("uv");let t=new yr({side:Nn}),n=new yr,i=new Ls(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new ht(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Jo(e,n,6),a=new Xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ht(e,tc(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ht(e,tc(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ht(e,tc(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new ht(e,tc(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new ht(e,tc(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new ht(e,tc(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function tc(r){return new Oc({color:0,emissive:16777215,emissiveIntensity:r})}var Qs=document.getElementById("folio"),p_=document.getElementById("turn"),XM=()=>document.documentElement.lang==="en",xs={open:0,x:0,y:0},eo=0,La=()=>{},gp=()=>{},_p=!1;function qM(r){_p||(xs.open=r,La()),p_.hidden=xs.open>.95||_p}function m_(r){eo!==r&&(eo=r,gp()),document.querySelectorAll("#options .dish").forEach((e,t)=>e.classList.toggle("current",r===t)),xs.open<.99&&!_p&&(_p=!0,p_.hidden=!0,Gn.to(xs,{open:1,duration:1.17,ease:"power3.inOut",onUpdate:La}))}p_.onclick=()=>m_(eo);document.querySelectorAll("#options .dish").forEach((r,e)=>{for(let t of["focus","click","pointerenter"])r.addEventListener(t,n=>{(t!=="pointerenter"||n.pointerType==="mouse")&&m_(e)})});async function YM(){let r=new bl({alpha:!0,antialias:!0,powerPreference:"low-power"}),[e,t]=await Promise.all([new fp().loadAsync("carte.glb"),new Is().loadAsync("images/menu.jpg"),document.fonts.ready]);Qs.append(r.domElement);let n=new Xn,i=new gn(30,1,.1,50),s=e.scene,o=s.getObjectByName("Folio");r.setPixelRatio(Math.min(2,devicePixelRatio));let a=new Ml(r),l=new mp;n.environment=a.fromScene(l,.05).texture,n.environmentIntensity=.55,a.dispose(),l.dispose();let c=new Ns(16772558,1.62);c.position.set(-4,6,7),n.add(c),n.add(new Vc(16775667,.55));let u=new xi;n.add(u),u.add(s);function d(g,v,w,y,b,S,x){let M=document.createElement("canvas");M.width=960,M.height=Math.round(M.width*w/v);let P=new Qo(M);P.colorSpace=Vt,P.anisotropy=4;let E=new ht(new oi(v,w),new Si({map:P,transparent:!0,depthWrite:!1}));return E.position.set(y,b,S),E.rotation.y=x,E.renderOrder=2,g.add(E),[M.getContext("2d"),M,P]}let h=d(o,1.82,2.81,1.1,0,.106,0),f=d(o,2.03,3,1.1,0,.008,Math.PI),p=d(s,2.03,3,1.1,0,-.008,0);function _(g,v,w,y,b="Maison",S="#581b1d",x=0){let[M,P,E]=g;M.textAlign="center",M.fillStyle=S,M.font=y+"px "+b,M.letterSpacing=x+"px",M.fillText(v,480,w),E.needsUpdate=!0}_(h,"L",493,138,"Maison","#f7dc96"),_(h,"Lumi\xE8re",875,196,"Maison","#f7dc96",-7),_(h,"P A R I S   \u2022   V I",998,34,"Atelier","#f7dc96",4),_(h,"\u2726",1280,57,"Georgia","#f7dc96");function m(){for(let y of[f,p]){let[b,S]=y;b.clearRect(0,0,960,S.height),b.strokeStyle="#ac8354",b.lineWidth=3,b.strokeRect(38,38,884,S.height-76)}_(f,"Lumi\xE8re",374,168,"Maison","#541925",-6),_(f,"SAINT-GERMAIN-DES-PR\xC9S",478,28,"Atelier","#8c5d2d",6),_(f,"\u2726",660,47,"Georgia","#815522"),_(f,XM()?"The dinner menu":"La carte du soir",812,88),_(f,XM()?"Three courses":"En trois temps",920,53),_(f,"PARIS  VI\u1D49",1240,33,"Atelier","#8c5d2d",7);let g=p[0],v=t.image,w=v.width/3;_(p,"0"+(eo+1)+"   /   03",195,40,"Atelier","#8c5d2d",4),g.save(),g.beginPath(),g.arc(480,660,368,0,Math.PI*2),g.clip(),g.drawImage(v,w*eo,0,w,v.height,112,292,736,736),g.restore(),_(p,["Saint-Jacques","Magret de canard","Tarte Tatin"][eo],1174,88),_(p,["24 \u20AC","38 \u20AC","14 \u20AC"][eo],1281,61)}La=()=>{let g=xs.open;o.rotation.y=-3.086*g,s.position.x=-1.1*(1-g),u.rotation.set(-.13+xs.y,.14*(1-g)+xs.x,-.135+g*.16),u.scale.setScalar((1-.16*g)*Math.min(1,i.aspect/(.72+.36*g))),r.render(n,i)},gp=()=>{m(),La()},i.position.z=7.55,new ResizeObserver(()=>{let g=Qs.clientWidth,v=Qs.clientHeight;!g||!v||(r.setSize(g,v,!1),i.aspect=g/v,i.updateProjectionMatrix(),La())}).observe(Qs),Qs.onpointermove=g=>{if(g.pointerType!="mouse")return;let v=Qs.getBoundingClientRect();Gn.to(xs,{x:((g.clientX-v.x)/v.width-.5)*.32,y:((g.clientY-v.y)/v.height-.5)*.28,duration:.52,overwrite:"auto",onUpdate:La})},Qs.onpointerleave=()=>Gn.to(xs,{x:0,y:0,duration:.6,overwrite:"auto",onUpdate:La}),Qs.onclick=()=>m_(xs.open>.9?(eo+1)%3:eo),Qs.style.cursor="pointer",document.querySelector("#lang").addEventListener("click",gp),gp()}Gn.registerPlugin(je);var Lt=r=>document.querySelector(r),JM=r=>Array.from(document.querySelectorAll(r)),dn=Lt("#walkfilm"),jM=Lt("#accueil"),xp=Lt("#mast"),iP=Lt("#enter"),S_=Lt("#playfilm"),rP=Lt("#filmline"),Xr=matchMedia("(prefers-reduced-motion: reduce)").matches,g_=()=>document.documentElement.lang==="en";new URLSearchParams(location.search).get("lang")==="en"&&Lt("#lang").click();for(let r=0;r<48;r++)Lt("#sunburst").innerHTML+='<path d="M0 -21 V-'+(r%4===0?35:r%2===0?31:26)+'" stroke="currentColor" stroke-width="1.4" transform="rotate('+r*7.5+')"/>';for(let r=0;r<15;r++)Lt("#stripes").innerHTML+='<path d="M'+(49+r*7)+" 25L"+(42+r*8)+' 36"/>';var no=new Gy({lerp:.095,wheelMultiplier:.95,smoothWheel:!Xr,allowNestedScroll:!0,prevent:r=>r.closest("dialog,#stage,#tableMenu,#arrows")!=null});no.on("scroll",je.update);Gn.ticker.add(r=>no.raf(r*1e3));Gn.ticker.lagSmoothing(0);var M_=r=>{xp.classList.toggle("open",r),Lt("#burger").setAttribute("aria-expanded",r)};Lt("#burger").onclick=()=>M_(!xp.classList.contains("open"));var vp=Gn.utils.clamp(0,1),eh=!1,Wr=!1,__=0,ju=0,x_=0;var nc=!1;var QM=28.34;function b_(){dn.hasAttribute("src")||(dn.src="walk.mp4",dn.preload="auto",dn.load())}function Da(){Lt("#playlabel").textContent=Wr?(g_(),"Pause"):nc?g_()?"Resume":"Reprendre":g_()?"Play film":"Voir le film",Lt("#playfilm path").setAttribute("d",Wr?"M6 5h4v14H6zM14 5h4v14h-4z":"M7 4v16l13-8Z"),S_.setAttribute("aria-pressed",Wr)}function sP(){x_=0,!(Wr||dn.seeking||!dn.readyState||!Number.isFinite(dn.duration))&&Math.abs(dn.currentTime-__)>.015&&(dn.currentTime=Math.min(dn.duration-.018,__))}function w_(){x_||(x_=requestAnimationFrame(sP))}dn.addEventListener("loadeddata",w_);dn.addEventListener("seeked",w_);dn.addEventListener("error",()=>{dn.getAttribute("src")?.includes("entree")?(ic(),S_.hidden=!0):(dn.src="entree.mp4",dn.load())});function ic(){eh&&(eh=!1,no.scrollTo(scrollY,{immediate:!0,force:!0})),Wr&&(nc=!0,Wr=!1,dn.pause(),Da())}var th=()=>Math.max(0,jM.offsetHeight-Lt("#journey").offsetHeight);function v_(){if(!Wr)return;let r=.093+.907*vp(dn.currentTime/QM);if(eh){requestAnimationFrame(v_);return}if(Xr?Qu(r):no.scrollTo(th()*r,{immediate:!0,force:!0}),dn.ended||r>=.9999){ic(),nc=!1,Da(),Xr?Qu(0):no.scrollTo("#tasting",{duration:1.3});return}requestAnimationFrame(v_)}function oP(){if(Wr){ic();return}b_(),Wr=!0,nc=!1,Da(),(ju>.991||ju<.093)&&(dn.currentTime=0,!Xr&&ju<.093?(eh=!0,no.scrollTo(th()*.093,{duration:1.1,easing:r=>r*r*(3-2*r),onComplete(){eh=!1}})):Xr||no.scrollTo(th()*.093,{immediate:!0})),dn.play().then(()=>{Wr&&v_()}).catch(()=>{ic(),nc=!1,Da()})}S_.onclick=oP;for(let r of["wheel","touchstart","pointerdown","keydown"])window.addEventListener(r,e=>{e.target.closest?.("#playfilm")||ic(),r==="keydown"&&e.key==="Escape"&&M_(!1)},{passive:!0,capture:!0});var T_=Gn.timeline({paused:!0,defaults:{ease:"none"}}).to({},{duration:1});T_.to("#signature",{autoAlpha:0,yPercent:-13,duration:.047},.002).to("#opening-photo",{scale:1.12,opacity:0,duration:.088,ease:"power1.inOut"},.004).to("#light",{autoAlpha:0,duration:.05},0).to(".scrim",{opacity:.53,duration:.12},0);for(let[r,e]of[[0,.112],[1,.395],[2,.78]]){let t=JM(".moments>div")[r];T_.to(t,{opacity:1,y:0,duration:.043,ease:"power1.out"},e).to(t,{opacity:0,y:-26,duration:.04},e+.106)}function Qu(r){ju=r,T_.progress(r),Lt("#journey").classList.toggle("onstreet",r>.047);let e=vp((r-.093)/.907);__=QM*e,rP.style.transform="scaleX("+e+")",r>.001&&(b_(),Wr||w_()),innerWidth<900&&(dn.style.objectPosition=77-27*vp((e-.07)/.24)+"% center")}Xr?Qu(0):(Gn.from(".maison",{opacity:0,y:12,duration:1.05}),Gn.from("#signature h1",{opacity:0,y:26,duration:1.15,ease:"power3.out"}),Gn.from(".tag",{opacity:0,y:14,delay:.22,duration:.85}),Gn.from("#mast,#footline",{opacity:0,duration:1,clearProps:"opacity"}),je.create({trigger:jM,start:"top top",end:"bottom bottom",onUpdate:r=>Qu(r.progress),onRefresh:r=>Qu(r.progress)}),Gn.fromTo(".barphotograph",{yPercent:-7},{yPercent:7,ease:"none",scrollTrigger:{trigger:"#evening",scrub:!0,start:"top bottom",end:"bottom top"}}));!navigator.connection?.saveData&&!Xr&&setTimeout(b_,1500);function A_(r){M_(!1),ic(),nc=!1,Da();let e=r==="#carte"?"#tasting":r;no.scrollTo(e,{duration:1.28,immediate:Xr,easing:t=>1-(1-t)**4,onComplete(){e==="#visite"&&Lt("#visite").focus({preventScroll:!0})}})}JM('a[href^="#"]').forEach(r=>r.onclick=e=>{e.preventDefault(),A_(r.hash)});iP.onclick=()=>Xr?A_("#carte"):no.scrollTo(th()*.178,{duration:2.75,easing:r=>.5-.5*Math.cos(Math.PI*r)});Lt("#skip").onclick=()=>A_("#carte");Lt("#lang").addEventListener("click",Da);var KM=!1;new IntersectionObserver(([r])=>{r.isIntersecting&&!KM&&(KM=!0,YM().catch(e=>{console.warn("Folio",e),Lt("#folio").classList.add("flat"),Lt("#turn").hidden=!0}))},{rootMargin:"1000px"}).observe(Lt("#tasting"));function ZM(r){qM(Xr?1:Gn.parseEase("power2.inOut")(vp((r-.03)*1.2)))}je.create({trigger:"#tasting",start:()=>innerWidth<=740?"top 70%":"top top",end:()=>innerWidth<=740?"top 10%":"bottom bottom",onUpdate:r=>ZM(r.progress),onRefresh:r=>ZM(r.progress)});function E_(){let r=Lt("#visite").getBoundingClientRect();xp.classList.toggle("scrolled",scrollY>100),xp.classList.toggle("hidebar",r.top<72&&r.bottom>100||Lt("#visite").classList.contains("expanded")||ju>.105&&scrollY<th()-50)}new MutationObserver(E_).observe(Lt("#visite"),{attributes:!0,attributeFilter:["class"]});window.addEventListener("scroll",E_,{passive:!0});E_();Da();document.fonts.ready.then(()=>je.refresh());var to=Lt("#plated"),y_=0;function $M(){to.readyState>0&&!to.seeking&&Math.abs(to.currentTime-y_)>.018&&(to.currentTime=y_)}if(!Xr){new IntersectionObserver(([e],t)=>{e.isIntersecting&&(to.src="dressage.mp4",to.preload="auto",to.load(),t.disconnect())},{rootMargin:"600px"}).observe(Lt("#service")),to.onloadeddata=to.onseeked=$M;let r=e=>{y_=e.progress*3.49,$M()};je.create({trigger:"#service",start:"top 30%",end:"bottom bottom",onUpdate:r,onRefresh:r}),Gn.from(".entree>*",{scrollTrigger:{trigger:"#service",start:"top 80%",end:"top top",scrub:!0},y:40,opacity:0,stagger:.08})}Lt("#detail").onclick=()=>Lt(".dish").click();})();
