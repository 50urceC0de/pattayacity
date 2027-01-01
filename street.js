(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Mp="harpy",yp="HARPY",_p=[1.52,.009,.78,-.42],Sp=[2.18,-8.25],bp=5,Ap={harpy:[["assets/aa38a955-543f-468d-85a6-46c63e0085d9/4b3b807e-6440-4df5-9d62-0db2326f0550.bin",7e5,"1f08f6c5935d"],["assets/aa38a955-543f-468d-85a6-46c63e0085d9/d75c22a7-eb91-4a0f-97a5-102cb04d2010.bin",392274,"019946ea4f8f"]]},Fc={id:Mp,title:yp,spawn:_p,goal:Sp,pause:bp,parts:Ap};const Oc="180",wp=0,Uh=1,Ep=2,hf=1,uf=2,ci=3,xi=0,un=1,Ke=2,Fi=0,us=1,ki=2,Ih=3,Lh=4,Tp=5,as=100,Rp=101,Cp=102,Pp=103,Up=104,Ip=200,Lp=201,Dp=202,Np=203,Dl=204,Nl=205,Fp=206,Op=207,zp=208,Bp=209,kp=210,Vp=211,Hp=212,Gp=213,Wp=214,Fl=0,Ol=1,zl=2,tr=3,Bl=4,kl=5,Vl=6,Hl=7,Sa=0,qp=1,ba=2,Oi=0,Xp=1,ff=2,jp=3,Kp=4,Yp=5,Jp=6,Zp=7,Dh="attached",Qp="detached",df=300,er=301,nr=302,na=303,Gl=304,Aa=306,gs=1e3,cs=1001,ia=1002,bn=1003,$p=1004,fo=1005,Mn=1006,Va=1007,$n=1008,zn=1009,pf=1010,mf=1011,Xr=1012,zc=1013,vs=1014,jn=1015,_s=1016,Bc=1017,kc=1018,jr=1020,gf=35902,vf=35899,xf=1021,Mf=1022,yn=1023,Kr=1026,Yr=1027,Vc=1028,Hc=1029,yf=1030,Gc=1031,Wc=1033,Wo=33776,qo=33777,Xo=33778,jo=33779,Wl=35840,ql=35841,Xl=35842,jl=35843,Kl=36196,Yl=37492,Jl=37496,Zl=37808,Ql=37809,$l=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,gc=36285,vc=36286,t0=3200,e0=3201,wa=0,n0=1,Li="",Le="srgb",ir="srgb-linear",sa="linear",ce="srgb",ws=7680,Nh=519,i0=512,s0=513,r0=514,_f=515,o0=516,a0=517,l0=518,c0=519,xc=35044,Fh="300 es",ti=2e3,ra=2001;class dr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oh=1234567;const Br=Math.PI/180,sr=180/Math.PI;function ei(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function qt(n,t,e){return Math.max(t,Math.min(e,n))}function qc(n,t){return(n%t+t)%t}function h0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function u0(n,t,e){return n!==t?(e-n)/(t-n):0}function kr(n,t,e){return(1-e)*n+e*t}function f0(n,t,e,i){return kr(n,t,1-Math.exp(-e*i))}function d0(n,t=1){return t-Math.abs(qc(n,t*2)-t)}function p0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function m0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function g0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function v0(n,t){return n+Math.random()*(t-n)}function x0(n){return n*(.5-Math.random())}function M0(n){n!==void 0&&(Oh=n);let t=Oh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function y0(n){return n*Br}function _0(n){return n*sr}function S0(n){return(n&n-1)===0&&n!==0}function b0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function A0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function w0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Vt={DEG2RAD:Br,RAD2DEG:sr,generateUUID:ei,clamp:qt,euclideanModulo:qc,mapLinear:h0,inverseLerp:u0,lerp:kr,damp:f0,pingpong:d0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:v0,randFloatSpread:x0,seededRandom:M0,degToRad:y0,radToDeg:_0,isPowerOfTwo:S0,ceilPowerOfTwo:b0,floorPowerOfTwo:A0,setQuaternionFromProperEuler:w0,normalize:ae,denormalize:qn};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||l!==f||c!==d||u!==m){let x=1-a;const p=l*f+c*d+u*m+h*v,S=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){const _=Math.sqrt(A),E=Math.atan2(_,p*S);x=Math.sin(x*E)/_,a=Math.sin(a*E)/_}const y=a*S;if(l=l*x+f*y,c=c*x+d*y,u=u*x+m*y,h=h*x+v*y,x===1-a){const _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-a*d,t[e+2]=c*m+u*d+a*f-l*h,t[e+3]=u*m-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new U,zh=new Vi;class Wt{constructor(t,e,i,s,r,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],v=s[0],x=s[3],p=s[6],S=s[1],A=s[4],y=s[7],_=s[2],E=s[5],C=s[8];return r[0]=o*v+a*S+l*_,r[3]=o*x+a*A+l*E,r[6]=o*p+a*y+l*C,r[1]=c*v+u*S+h*_,r[4]=c*x+u*A+h*E,r[7]=c*p+u*y+h*C,r[2]=f*v+d*S+m*_,r[5]=f*x+d*A+m*E,r[8]=f*p+d*y+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=e*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*c-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new Wt;function Sf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function E0(){const n=Jr("canvas");return n.style.display="block",n}const Bh={};function Zr(n){n in Bh||(Bh[n]=!0,console.warn(n))}function T0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const kh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){const n={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ir]:{primaries:t,whitePoint:i,transfer:sa,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}const ne=R0();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Es;class C0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Es===void 0&&(Es=Jr("canvas")),Es.width=t.width,Es.height=t.height;const s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Es}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let P0=0;class Xc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Wa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?C0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let U0=0;const qa=new U;class Ye extends dr{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,i=cs,s=cs,r=Mn,o=$n,a=yn,l=zn,c=Ye.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=ei(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=df;Ye.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,i=0,s=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,y=(d+1)/2,_=(p+1)/2,E=(u+f)/4,C=(h+v)/4,P=(m+x)/4;return A>y&&A>_?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=E/i,r=C/i):y>_?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=P/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=C/r,s=P/r),this.set(i,s,r,e),this}let S=Math.sqrt((x-m)*(x-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(h-v)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class I0 extends dr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Ye(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends I0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bf extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),mo.subVectors(this.max,yr),Ts.subVectors(t.a,yr),Rs.subVectors(t.b,yr),Cs.subVectors(t.c,yr),Ai.subVectors(Rs,Ts),wi.subVectors(Cs,Rs),Ji.subVectors(Ts,Cs);let e=[0,-Ai.z,Ai.y,0,-wi.z,wi.y,0,-Ji.z,Ji.y,Ai.z,0,-Ai.x,wi.z,0,-wi.x,Ji.z,0,-Ji.x,-Ai.y,Ai.x,0,-wi.y,wi.x,0,-Ji.y,Ji.x,0];return!Xa(e,Ts,Rs,Cs,mo)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,Ts,Rs,Cs,mo))?!1:(go.crossVectors(Ai,wi),e=[go.x,go.y,go.z],Xa(e,Ts,Rs,Cs,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const si=[new U,new U,new U,new U,new U,new U,new U,new U],Vn=new U,po=new Xi,Ts=new U,Rs=new U,Cs=new U,Ai=new U,wi=new U,Ji=new U,yr=new U,mo=new U,go=new U,Zi=new U;function Xa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),u=i.dot(Zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const D0=new Xi,_r=new U,ja=new U;class ji{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):D0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);const e=_r.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(ja)),this.expandByPoint(_r.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ri=new U,Ka=new U,vo=new U,Ei=new U,Ya=new U,xo=new U,Ja=new U;class jc{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ka.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Ka);const r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=Ei.dot(this.direction),l=-Ei.dot(vo),c=Ei.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ka).addScaledVector(vo,f),d}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,s,r){Ya.subVectors(e,t),xo.subVectors(i,t),Ja.crossVectors(Ya,xo);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);const l=a*this.direction.dot(xo.crossVectors(Ei,xo));if(l<0)return null;const c=a*this.direction.dot(Ya.cross(Ei));if(c<0||l+c>o)return null;const u=-a*Ei.dot(Ja);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(t,e,i,s,r,o,a,l,c,u,h,f,d,m,v,x){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,d,m,v,x)}set(t,e,i,s,r,o,a,l,c,u,h,f,d,m,v,x){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,v=a*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*u,e[4]=v-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,F0)}lookAt(t,e,i){const s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ti.crossVectors(i,mn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ti.crossVectors(i,mn)),Ti.normalize(),Mo.crossVectors(mn,Ti),s[0]=Ti.x,s[4]=Mo.x,s[8]=mn.x,s[1]=Ti.y,s[5]=Mo.y,s[9]=mn.y,s[2]=Ti.z,s[6]=Mo.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],v=i[6],x=i[10],p=i[14],S=i[3],A=i[7],y=i[11],_=i[15],E=s[0],C=s[4],P=s[8],g=s[12],M=s[1],b=s[5],R=s[9],L=s[13],N=s[2],V=s[6],O=s[10],X=s[14],z=s[3],Q=s[7],nt=s[11],ht=s[15];return r[0]=o*E+a*M+l*N+c*z,r[4]=o*C+a*b+l*V+c*Q,r[8]=o*P+a*R+l*O+c*nt,r[12]=o*g+a*L+l*X+c*ht,r[1]=u*E+h*M+f*N+d*z,r[5]=u*C+h*b+f*V+d*Q,r[9]=u*P+h*R+f*O+d*nt,r[13]=u*g+h*L+f*X+d*ht,r[2]=m*E+v*M+x*N+p*z,r[6]=m*C+v*b+x*V+p*Q,r[10]=m*P+v*R+x*O+p*nt,r[14]=m*g+v*L+x*X+p*ht,r[3]=S*E+A*M+y*N+_*z,r[7]=S*C+A*b+y*V+_*Q,r[11]=S*P+A*R+y*O+_*nt,r[15]=S*g+A*L+y*X+_*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],v=t[7],x=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+x*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],v=t[13],x=t[14],p=t[15],S=h*x*c-v*f*c+v*l*d-a*x*d-h*l*p+a*f*p,A=m*f*c-u*x*c-m*l*d+o*x*d+u*l*p-o*f*p,y=u*v*c-m*h*c+m*a*d-o*v*d-u*a*p+o*h*p,_=m*h*l-u*v*l-m*a*f+o*v*f+u*a*x-o*h*x,E=e*S+i*A+s*y+r*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=S*C,t[1]=(v*f*r-h*x*r-v*s*d+i*x*d+h*s*p-i*f*p)*C,t[2]=(a*x*r-v*l*r+v*s*c-i*x*c-a*s*p+i*l*p)*C,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*C,t[4]=A*C,t[5]=(u*x*r-m*f*r+m*s*d-e*x*d-u*s*p+e*f*p)*C,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*p-e*l*p)*C,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*C,t[8]=y*C,t[9]=(m*h*r-u*v*r-m*i*d+e*v*d+u*i*p-e*h*p)*C,t[10]=(o*v*r-m*a*r+m*i*c-e*v*c-o*i*p+e*a*p)*C,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*d-e*a*d)*C,t[12]=_*C,t[13]=(u*v*s-m*h*s+m*i*f-e*v*f-u*i*x+e*h*x)*C,t[14]=(m*a*s-o*v*s-m*i*l+e*v*l+o*i*x-e*a*x)*C,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,v=o*u,x=o*h,p=a*h,S=l*c,A=l*u,y=l*h,_=i.x,E=i.y,C=i.z;return s[0]=(1-(v+p))*_,s[1]=(d+y)*_,s[2]=(m-A)*_,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(x+S)*E,s[7]=0,s[8]=(m+A)*C,s[9]=(x-S)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ps.set(s[0],s[1],s[2]).length();const o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);const c=1/r,u=1/o,h=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,e.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ti,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===ti)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ra)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ti,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===ti)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ra)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ps=new U,Hn=new Yt,N0=new U(0,0,0),F0=new U(1,1,1),Ti=new U,Mo=new U,mn=new U,Hh=new Yt,Gh=new Vi;class fn{constructor(t=0,e=0,i=0,s=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class Af{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let O0=0;const Wh=new U,Us=new Vi,oi=new Yt,yo=new U,Sr=new U,z0=new U,B0=new Vi,qh=new U(1,0,0),Xh=new U(0,1,0),jh=new U(0,0,1),Kh={type:"added"},k0={type:"removed"},Is={type:"childadded",child:null},Za={type:"childremoved",child:null};class me extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new U,e=new fn,i=new Vi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Wt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yo.copy(t):yo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Sr,yo,this.up):oi.lookAt(yo,Sr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(oi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}me.DEFAULT_UP=new U(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new U,ai=new U,Qa=new U,li=new U,Ls=new U,Ds=new U,Yh=new U,$a=new U,tl=new U,el=new U,nl=new te,il=new te,sl=new te;class Ln{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),ai.subVectors(i,e),Qa.subVectors(t,e);const o=Gn.dot(Gn),a=Gn.dot(ai),l=Gn.dot(Qa),c=ai.dot(ai),u=ai.dot(Qa),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(t,e),il.fromBufferAttribute(t,i),sl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nl,r.x),o.addScaledVector(il,r.y),o.addScaledVector(sl,r.z),o}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),ai.subVectors(t,e),Gn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Gn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Ln.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ls.subVectors(s,i),Ds.subVectors(r,i),$a.subVectors(t,i);const l=Ls.dot($a),c=Ds.dot($a);if(l<=0&&c<=0)return e.copy(i);tl.subVectors(t,s);const u=Ls.dot(tl),h=Ds.dot(tl);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Ls,o);el.subVectors(t,r);const d=Ls.dot(el),m=Ds.dot(el);if(m>=0&&d<=m)return e.copy(r);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Ds,a);const x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return Yh.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(Yh,a);const p=1/(x+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},_o={h:0,s:0,l:0};function rl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Pt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=qc(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=rl(o,r,t+1/3),this.g=rl(o,r,t),this.b=rl(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ne.workingToColorSpace(Qe.copy(this),t),Math.round(qt(Qe.r*255,0,255))*65536+Math.round(qt(Qe.g*255,0,255))*256+Math.round(qt(Qe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Qe.copy(this),e);const i=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Le){ne.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,i=Qe.g,s=Qe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(_o);const i=kr(Ri.h,_o.h,e),s=kr(Ri.s,_o.s,e),r=kr(Ri.l,_o.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Pt;Pt.NAMES=wf;let V0=0;class _i extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=us,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Nl,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dl&&(i.blendSrc=this.blendSrc),this.blendDst!==Nl&&(i.blendDst=this.blendDst),this.blendEquation!==as&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fe extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ui=H0();function H0(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function G0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=qt(n,-65504,65504),ui.floatView[0]=n;const t=ui.uint32View[0],e=t>>23&511;return ui.baseTable[e]+((t&8388607)>>ui.shiftTable[e])}function W0(n){const t=n>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[t]+(n&1023)]+ui.exponentTable[t],ui.floatView[0]}class q0{static toHalfFloat(t){return G0(t)}static fromHalfFloat(t){return W0(t)}}const Fe=new U,So=new ct;let X0=0;class Se{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}}class Ef extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Tf extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ie extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}}let j0=0;const Rn=new Yt,ol=new me,Ns=new U,gn=new Xi,br=new Xi,We=new U;class De extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?Tf:Ef)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return ol.lookAt(t),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(gn.min,br.min),gn.expandByPoint(We),We.addVectors(gn.max,br.max),gn.expandByPoint(We)):(gn.expandByPoint(br.min),gn.expandByPoint(br.max))}gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)We.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),We.add(Ns)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new U,l[P]=new U;const c=new U,u=new U,h=new U,f=new ct,d=new ct,m=new ct,v=new U,x=new U;function p(P,g,M){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,g),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,g),m.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const b=1/(d.x*m.y-m.x*d.y);isFinite(b)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(b),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(b),a[P].add(v),a[g].add(v),a[M].add(v),l[P].add(x),l[g].add(x),l[M].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,g=S.length;P<g;++P){const M=S[P],b=M.start,R=M.count;for(let L=b,N=b+R;L<N;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const A=new U,y=new U,_=new U,E=new U;function C(P){_.fromBufferAttribute(s,P),E.copy(_);const g=a[P];A.copy(g),A.sub(_.multiplyScalar(_.dot(g))).normalize(),y.crossVectors(E,g);const b=y.dot(l[P])<0?-1:1;o.setXYZW(P,A.x,A.y,A.z,b)}for(let P=0,g=S.length;P<g;++P){const M=S[P],b=M.start,R=M.count;for(let L=b,N=b+R;L<N;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Se(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jh=new Yt,Qi=new jc,bo=new ji,Zh=new U,Ao=new U,wo=new U,Eo=new U,al=new U,To=new U,Qh=new U,Ro=new U;class Me extends me{constructor(t=new De,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(al.fromBufferAttribute(h,t),o?To.addScaledVector(al,u):To.addScaledVector(al.sub(e),u))}e.add(To)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(bo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(bo,Zh)===null||Qi.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),A=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,_=A;y<_;y+=3){const E=a.getX(y),C=a.getX(y+1),P=a.getX(y+2);s=Co(this,p,t,i,c,u,h,E,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=m,p=v;x<p;x+=3){const S=a.getX(x),A=a.getX(x+1),y=a.getX(x+2);s=Co(this,o,t,i,c,u,h,S,A,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),A=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,_=A;y<_;y+=3){const E=y,C=y+1,P=y+2;s=Co(this,p,t,i,c,u,h,E,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let x=m,p=v;x<p;x+=3){const S=x,A=x+1,y=x+2;s=Co(this,o,t,i,c,u,h,S,A,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function K0(n,t,e,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:n}}function Co(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ao),n.getVertexPosition(l,wo),n.getVertexPosition(c,Eo);const u=K0(n,t,e,i,Ao,wo,Eo,Qh);if(u){const h=new U;Ln.getBarycoord(Qh,Ao,wo,Eo,h),s&&(u.uv=Ln.getInterpolatedAttribute(s,a,l,c,h,new ct)),r&&(u.uv1=Ln.getInterpolatedAttribute(r,a,l,c,h,new ct)),o&&(u.normal=Ln.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};Ln.getNormal(Ao,wo,Eo,f.normal),u.face=f,u.barycoord=h}return u}class Dn extends De{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(h,2));function m(v,x,p,S,A,y,_,E,C,P,g){const M=y/C,b=_/P,R=y/2,L=_/2,N=E/2,V=C+1,O=P+1;let X=0,z=0;const Q=new U;for(let nt=0;nt<O;nt++){const ht=nt*b-L;for(let Tt=0;Tt<V;Tt++){const Ot=Tt*M-R;Q[v]=Ot*S,Q[x]=ht*A,Q[p]=N,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[x]=0,Q[p]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Tt/C),h.push(1-nt/P),X+=1}}for(let nt=0;nt<P;nt++)for(let ht=0;ht<C;ht++){const Tt=f+ht+V*nt,Ot=f+ht+V*(nt+1),zt=f+(ht+1)+V*(nt+1),Bt=f+(ht+1)+V*nt;l.push(Tt,Ot,Bt),l.push(Ot,zt,Bt),z+=6}a.addGroup(d,z,g),d+=z,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){const t={};for(let e=0;e<n.length;e++){const i=rr(n[e]);for(const s in i)t[s]=i[s]}return t}function Y0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Cf={clone:rr,merge:sn};var J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Pf extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new U,$h=new ct,tu=new ct;class on extends Pf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,$h,tu),e.subVectors(tu,$h)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Br*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fs=-90,Os=1;class Q0 extends me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Fs,Os,t,e);s.layers=this.layers,this.add(s);const r=new on(Fs,Os,t,e);r.layers=this.layers,this.add(r);const o=new on(Fs,Os,t,e);o.layers=this.layers,this.add(o);const a=new on(Fs,Os,t,e);a.layers=this.layers,this.add(a);const l=new on(Fs,Os,t,e);l.layers=this.layers,this.add(l);const c=new on(Fs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Kc extends Ye{constructor(t=[],e=er,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $0 extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Fi});r.uniforms.tEquirect.value=e;const o=new Me(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=Mn),new Q0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class je extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tm={type:"move"};class ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const x=e.getJointPose(v,i),p=this._getHandJoint(c,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Uf extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class em{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new U;class oa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yc extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zs;const Ar=new U,Bs=new U,ks=new U,Vs=new ct,wr=new ct,If=new Yt,Po=new U,Er=new U,Uo=new U,eu=new ct,cl=new ct,nu=new ct;class Lf extends me{constructor(t=new Yc){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new em(e,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new oa(i,3,0,!1)),zs.setAttribute("uv",new oa(i,2,3,!1))}this.geometry=zs,this.material=t,this.center=new ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),If.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-ks.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Io(Po.set(-.5,-.5,0),ks,o,Bs,s,r),Io(Er.set(.5,-.5,0),ks,o,Bs,s,r),Io(Uo.set(.5,.5,0),ks,o,Bs,s,r),eu.set(0,0),cl.set(1,0),nu.set(1,1);let a=t.ray.intersectTriangle(Po,Er,Uo,!1,Ar);if(a===null&&(Io(Er.set(-.5,.5,0),ks,o,Bs,s,r),cl.set(0,1),a=t.ray.intersectTriangle(Po,Uo,Er,!1,Ar),a===null))return;const l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:Ln.getInterpolation(Ar,Po,Er,Uo,eu,cl,nu,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Io(n,t,e,i,s,r){Vs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(wr.x=r*Vs.x-s*Vs.y,wr.y=s*Vs.x+r*Vs.y):wr.copy(Vs),n.copy(t),n.x+=wr.x,n.y+=wr.y,n.applyMatrix4(If)}const iu=new U,su=new te,ru=new te,nm=new U,ou=new Yt,Lo=new U,hl=new ji,au=new Yt,ul=new jc;class gi extends Me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dh,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Lo),this.boundingBox.expandByPoint(Lo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ji),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Lo),this.boundingSphere.expandByPoint(Lo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(s),t.ray.intersectsSphere(hl)!==!1&&(au.copy(s).invert(),ul.copy(t.ray).applyMatrix4(au),!(this.boundingBox!==null&&ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ul)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new te,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;su.fromBufferAttribute(s.attributes.skinIndex,t),ru.fromBufferAttribute(s.attributes.skinWeight,t),iu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=ru.getComponent(r);if(o!==0){const a=su.getComponent(r);ou.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(nm.copy(iu).applyMatrix4(ou),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Mc extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class pr extends Ye{constructor(t=null,e=1,i=1,s,r,o,a,l,c=bn,u=bn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lu=new Yt,im=new Yt;class aa{constructor(t=[],e=[]){this.uuid=ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Yt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:im;lu.multiplyMatrices(a,e[r]),lu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new aa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new pr(e,t,t,yn,jn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mc),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=i[s];t.boneInverses.push(a.toArray())}return t}}class cu extends Se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hs=new Yt,hu=new Yt,Do=[],uu=new Xi,sm=new Yt,Tr=new Me,Rr=new ji;class or extends Me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),uu.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(uu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),Rr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(i),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),hu.multiplyMatrices(i,Hs),Tr.matrixWorld=hu,Tr.raycast(t,Do);for(let o=0,a=Do.length;o<a;o++){const l=Do[o];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,Vc,jn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fl=new U,rm=new U,om=new Wt;class Ii{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=fl.subVectors(i,e).cross(rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||om.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new ji,am=new ct(.5,.5),No=new U;class Jc{constructor(t=new Ii,e=new Ii,i=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],x=r[10],p=r[11],S=r[12],A=r[13],y=r[14],_=r[15];if(s[0].setComponents(c-o,d-u,p-m,_-S).normalize(),s[1].setComponents(c+o,d+u,p+m,_+S).normalize(),s[2].setComponents(c+a,d+h,p+v,_+A).normalize(),s[3].setComponents(c-a,d-h,p-v,_-A).normalize(),i)s[4].setComponents(l,f,x,y).normalize(),s[5].setComponents(c-l,d-f,p-x,_-y).normalize();else if(s[4].setComponents(c-l,d-f,p-x,_-y).normalize(),e===ti)s[5].setComponents(c+l,d+f,p+x,_+y).normalize();else if(e===ra)s[5].setComponents(l,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);const e=am.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zc extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const la=new U,ca=new U,fu=new Yt,Cr=new jc,Fo=new ji,dl=new U,du=new U;class lm extends me{constructor(t=new De,e=new Zc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)la.fromBufferAttribute(e,s-1),ca.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=la.distanceTo(ca);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;fu.copy(s).invert(),Cr.copy(t.ray).applyMatrix4(fu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=c){const p=u.getX(v),S=u.getX(v+1),A=Oo(this,t,Cr,l,p,S,v);A&&e.push(A)}if(this.isLineLoop){const v=u.getX(m-1),x=u.getX(d),p=Oo(this,t,Cr,l,v,x,m-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=c){const p=Oo(this,t,Cr,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Oo(this,t,Cr,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Oo(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(la.fromBufferAttribute(a,s),ca.fromBufferAttribute(a,r),e.distanceSqToSegment(la,ca,dl,du)>i)return;dl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(dl);if(!(c<t.near||c>t.far))return{distance:c,point:du.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class cm extends Ye{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Df extends Ye{constructor(t,e,i=vs,s,r,o,a=bn,l=bn,c,u=Kr,h=1){if(u!==Kr&&u!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Nf extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ar extends De{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,u=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Si extends De{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const v=[],x=i/2;let p=0;S(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function S(){const y=new U,_=new U;let E=0;const C=(e-t)/i;for(let P=0;P<=r;P++){const g=[],M=P/r,b=M*(e-t)+t;for(let R=0;R<=s;R++){const L=R/s,N=L*l+a,V=Math.sin(N),O=Math.cos(N);_.x=b*V,_.y=-M*i+x,_.z=b*O,h.push(_.x,_.y,_.z),y.set(V,C,O).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-M),g.push(m++)}v.push(g)}for(let P=0;P<s;P++)for(let g=0;g<r;g++){const M=v[g][P],b=v[g+1][P],R=v[g+1][P+1],L=v[g][P+1];(t>0||g!==0)&&(u.push(M,b,L),E+=3),(e>0||g!==r-1)&&(u.push(b,R,L),E+=3)}c.addGroup(p,E,0),p+=E}function A(y){const _=m,E=new ct,C=new U;let P=0;const g=y===!0?t:e,M=y===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,x*M,0),f.push(0,M,0),d.push(.5,.5),m++;const b=m;for(let R=0;R<=s;R++){const N=R/s*l+a,V=Math.cos(N),O=Math.sin(N);C.x=g*O,C.y=x*M,C.z=g*V,h.push(C.x,C.y,C.z),f.push(0,M,0),E.x=V*.5+.5,E.y=O*.5*M+.5,d.push(E.x,E.y),m++}for(let R=0;R<s;R++){const L=_+R,N=b+R;y===!0?u.push(N,N+1,L):u.push(N+1,N,L),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,s=[],r=[],o=[],a=new U,l=new Yt;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ff extends bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hm extends Ff{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const zo=new U,pl=new Qc,ml=new Qc,gl=new Qc;class Ea extends bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(zo.subVectors(s[0],s[1]).add(s[0]),c=zo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=zo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),pl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,v,x),ml.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,v,x),gl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,v,x)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ml.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),gl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(pl.calc(l),ml.calc(l),gl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pu(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function um(n,t){const e=1-n;return e*e*t}function fm(n,t){return 2*(1-n)*n*t}function dm(n,t){return n*n*t}function Vr(n,t,e,i){return um(n,t)+fm(n,e)+dm(n,i)}function pm(n,t){const e=1-n;return e*e*e*t}function mm(n,t){const e=1-n;return 3*e*e*n*t}function gm(n,t){return 3*(1-n)*n*n*t}function vm(n,t){return n*n*n*t}function Hr(n,t,e,i,s){return pm(n,t)+mm(n,e)+gm(n,i)+vm(n,s)}class xm extends bi{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mm extends bi{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y),Hr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ym extends bi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _m extends bi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sm extends bi{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Of extends bi{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y),Vr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bm extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(pu(a,l.x,c.x,u.x,h.x),pu(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Am=Object.freeze({__proto__:null,ArcCurve:hm,CatmullRomCurve3:Ea,CubicBezierCurve:xm,CubicBezierCurve3:Mm,EllipseCurve:Ff,LineCurve:ym,LineCurve3:_m,QuadraticBezierCurve:Sm,QuadraticBezierCurve3:Of,SplineCurve:bm});class Ta extends De{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new U,f=new ct,d=new U,m=new U,v=new U;let x=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-x,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:x=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let S=0;S<=e;S++){const A=i+S*u*s,y=Math.sin(A),_=Math.cos(A);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*y,h.y=t[E].y,h.z=t[E].x*_,o.push(h.x,h.y,h.z),f.x=S/e,f.y=E/(t.length-1),a.push(f.x,f.y);const C=l[3*E+0]*y,P=l[3*E+1],g=l[3*E+0]*_;c.push(C,P,g)}}for(let S=0;S<e;S++)for(let A=0;A<t.length-1;A++){const y=A+S*t.length,_=y,E=y+t.length,C=y+t.length+1,P=y+1;r.push(_,E,P),r.push(C,P,E)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.points,t.segments,t.phiStart,t.phiLength)}}class Ss extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],m=[],v=[],x=[];for(let p=0;p<u;p++){const S=p*f-o;for(let A=0;A<c;A++){const y=A*h-r;m.push(y,-S,0),v.push(0,0,1),x.push(A/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const A=S+c*p,y=S+c*(p+1),_=S+1+c*(p+1),E=S+1+c*p;d.push(A,y,E),d.push(y,_,E)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.width,t.height,t.widthSegments,t.heightSegments)}}class $c extends De{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,d=new U,m=new ct;for(let v=0;v<=s;v++){for(let x=0;x<=i;x++){const p=r+x/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let v=0;v<s;v++){const x=v*(i+1);for(let p=0;p<i;p++){const S=p+x,A=S,y=S+i+1,_=S+i+2,E=S+1;a.push(A,y,E),a.push(y,_,E)}}this.setIndex(a),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bs extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new U,f=new U,d=[],m=[],v=[],x=[];for(let p=0;p<=i;p++){const S=[],A=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){const E=_/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+A*a),h.y=t*Math.cos(o+A*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+A*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),x.push(E+y,1-A),S.push(c++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){const A=u[p][S+1],y=u[p][S],_=u[p+1][S],E=u[p+1][S+1];(p!==0||o>0)&&d.push(A,y,E),(p!==i-1||l<Math.PI)&&d.push(y,_,E)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fn extends De{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new U,h=new U,f=new U;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){const v=m/s*r,x=d/i*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(v),h.y=(t+e*Math.cos(x))*Math.sin(v),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(v,x,S),o.push(x,p,S)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ao extends De{constructor(t=new Of(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new ct;let u=new U;const h=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function v(){for(let A=0;A<e;A++)x(A);x(r===!1?e:0),S(),p()}function x(A){u=t.getPointAt(A/e,u);const y=o.normals[A],_=o.binormals[A];for(let E=0;E<=s;E++){const C=E/s*Math.PI*2,P=Math.sin(C),g=-Math.cos(C);l.x=g*y.x+P*_.x,l.y=g*y.y+P*_.y,l.z=g*y.z+P*_.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let A=1;A<=e;A++)for(let y=1;y<=s;y++){const _=(s+1)*(A-1)+(y-1),E=(s+1)*A+(y-1),C=(s+1)*A+y,P=(s+1)*(A-1)+y;m.push(_,E,P),m.push(E,C,P)}}function S(){for(let A=0;A<=e;A++)for(let y=0;y<=s;y++)c.x=A/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ao(new Am[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _n extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wm extends _n{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class oe extends _i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class th extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Em extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tm extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Rm extends Zc{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}const vl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Cm{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Pm=new Cm;class eh{constructor(t){this.manager=t!==void 0?t:Pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}eh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gs=new WeakMap;class Um extends eh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=vl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Gs.get(o);h===void 0&&(h=[],Gs.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=Jr("img");function l(){u(),e&&e(this);const h=Gs.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Gs.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),vl.remove(`image:${t}`);const f=Gs.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}Gs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class nh extends eh{constructor(t){super(t)}load(t,e,i,s){const r=new Ye,o=new Um(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Ra extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zf extends Ra{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xl=new Yt,mu=new U,gu=new U;class ih{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Im extends ih{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=sr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Lm extends Ra{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Im}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const vu=new Yt,Pr=new U,Ml=new U;class Dm extends ih{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Pr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Pr),Ml.copy(i.position),Ml.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ml),i.updateMatrixWorld(),s.makeTranslation(-Pr.x,-Pr.y,-Pr.z),vu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu,i.coordinateSystem,i.reversedDepth)}}class Ca extends Ra{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sh extends Pf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Nm extends ih{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bf extends Ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Nm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fm extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Om{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function xu(n,t,e,i){const s=zm(i);switch(e){case xf:return n*t;case Vc:return n*t/s.components*s.byteLength;case Hc:return n*t/s.components*s.byteLength;case yf:return n*t*2/s.components*s.byteLength;case Gc:return n*t*2/s.components*s.byteLength;case Mf:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case Wc:return n*t*4/s.components*s.byteLength;case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xo:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case jl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case Xl:return Math.max(n,8)*Math.max(t,8)/2;case Kl:case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gc:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(n){switch(n){case zn:case pf:return{byteLength:1,components:1};case Xr:case mf:case _s:return{byteLength:2,components:1};case Bc:case kc:return{byteLength:2,components:4};case vs:case zc:case jn:return{byteLength:4,components:1};case gf:case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);function kf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Bm(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cg=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
#endif`,Ig=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,zg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A1=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,T1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,j1=`#define DISTANCE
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
}`,K1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,iv=`#define MATCAP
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
}`,sv=`#define MATCAP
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
}`,rv=`#define NORMAL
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
}`,ov=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,av=`#define PHONG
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
}`,lv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,uv=`#define TOON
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
}`,fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dv=`uniform float size;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,gv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:km,alphahash_pars_fragment:Vm,alphamap_fragment:Hm,alphamap_pars_fragment:Gm,alphatest_fragment:Wm,alphatest_pars_fragment:qm,aomap_fragment:Xm,aomap_pars_fragment:jm,batching_pars_vertex:Km,batching_vertex:Ym,begin_vertex:Jm,beginnormal_vertex:Zm,bsdfs:Qm,iridescence_fragment:$m,bumpmap_pars_fragment:tg,clipping_planes_fragment:eg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:og,color_pars_vertex:ag,color_vertex:lg,common:cg,cube_uv_reflection_fragment:hg,defaultnormal_vertex:ug,displacementmap_pars_vertex:fg,displacementmap_vertex:dg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:vg,envmap_fragment:xg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:yg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Ig,envmap_vertex:Sg,fog_vertex:bg,fog_pars_vertex:Ag,fog_fragment:wg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Ug,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Fg,lights_physical_fragment:Og,lights_physical_pars_fragment:zg,lights_fragment_begin:Bg,lights_fragment_maps:kg,lights_fragment_end:Vg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:qg,map_fragment:Xg,map_pars_fragment:jg,map_particle_fragment:Kg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Qg,morphcolor_vertex:$g,morphnormal_vertex:t1,morphtarget_pars_vertex:e1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:o1,normal_vertex:a1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:f1,opaque_fragment:d1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:v1,dithering_pars_fragment:x1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:y1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:S1,shadowmap_vertex:b1,shadowmask_pars_fragment:A1,skinbase_vertex:w1,skinning_pars_vertex:E1,skinning_vertex:T1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:P1,tonemapping_fragment:U1,tonemapping_pars_fragment:I1,transmission_fragment:L1,transmission_pars_fragment:D1,uv_pars_fragment:N1,uv_pars_vertex:F1,uv_vertex:O1,worldpos_vertex:z1,background_vert:B1,background_frag:k1,backgroundCube_vert:V1,backgroundCube_frag:H1,cube_vert:G1,cube_frag:W1,depth_vert:q1,depth_frag:X1,distanceRGBA_vert:j1,distanceRGBA_frag:K1,equirect_vert:Y1,equirect_frag:J1,linedashed_vert:Z1,linedashed_frag:Q1,meshbasic_vert:$1,meshbasic_frag:tv,meshlambert_vert:ev,meshlambert_frag:nv,meshmatcap_vert:iv,meshmatcap_frag:sv,meshnormal_vert:rv,meshnormal_frag:ov,meshphong_vert:av,meshphong_frag:lv,meshphysical_vert:cv,meshphysical_frag:hv,meshtoon_vert:uv,meshtoon_frag:fv,points_vert:dv,points_frag:pv,shadow_vert:mv,shadow_frag:gv,sprite_vert:vv,sprite_frag:xv},at={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Zn={basic:{uniforms:sn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:sn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Pt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:sn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:sn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:sn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Pt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:sn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:sn([at.points,at.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:sn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:sn([at.common,at.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:sn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:sn([at.sprite,at.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:sn([at.common,at.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:sn([at.lights,at.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Zn.physical={uniforms:sn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Bo={r:0,b:0,g:0},ts=new fn,Mv=new Yt;function yv(n,t,e,i,s,r,o){const a=new Pt(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(A){let y=A.isScene===!0?A.background:null;return y&&y.isTexture&&(y=(A.backgroundBlurriness>0?e:t).get(y)),y}function v(A){let y=!1;const _=m(A);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,y){const _=m(y);_&&(_.isCubeTexture||_.mapping===Aa)?(u===void 0&&(u=new Me(new Dn(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:rr(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ts.copy(y.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(ts)),u.material.toneMapped=ne.getTransfer(_.colorSpace)!==ce,(h!==_||f!==_.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Me(new Ss(2,2),new Mi({name:"BackgroundMaterial",uniforms:rr(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,y){A.getRGB(Bo,Rf(n)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:v,addToRenderList:x,dispose:S}}function _v(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,b,R,L,N){let V=!1;const O=h(L,R,b);r!==O&&(r=O,c(r.object)),V=d(M,L,R,N),V&&m(M,L,R,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(M,b,R,L),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,b,R){const L=R.wireframe===!0;let N=i[M.id];N===void 0&&(N={},i[M.id]=N);let V=N[b.id];V===void 0&&(V={},N[b.id]=V);let O=V[L];return O===void 0&&(O=f(l()),V[L]=O),O}function f(M){const b=[],R=[],L=[];for(let N=0;N<e;N++)b[N]=0,R[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,b,R,L){const N=r.attributes,V=b.attributes;let O=0;const X=R.getAttributes();for(const z in X)if(X[z].location>=0){const nt=N[z];let ht=V[z];if(ht===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),nt===void 0||nt.attribute!==ht||ht&&nt.data!==ht.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function m(M,b,R,L){const N={},V=b.attributes;let O=0;const X=R.getAttributes();for(const z in X)if(X[z].location>=0){let nt=V[z];nt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));const ht={};ht.attribute=nt,nt&&nt.data&&(ht.data=nt.data),N[z]=ht,O++}r.attributes=N,r.attributesNum=O,r.index=L}function v(){const M=r.newAttributes;for(let b=0,R=M.length;b<R;b++)M[b]=0}function x(M){p(M,0)}function p(M,b){const R=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;R[M]=1,L[M]===0&&(n.enableVertexAttribArray(M),L[M]=1),N[M]!==b&&(n.vertexAttribDivisor(M,b),N[M]=b)}function S(){const M=r.newAttributes,b=r.enabledAttributes;for(let R=0,L=b.length;R<L;R++)b[R]!==M[R]&&(n.disableVertexAttribArray(R),b[R]=0)}function A(M,b,R,L,N,V,O){O===!0?n.vertexAttribIPointer(M,b,R,N,V):n.vertexAttribPointer(M,b,R,L,N,V)}function y(M,b,R,L){v();const N=L.attributes,V=R.getAttributes(),O=b.defaultAttributeValues;for(const X in V){const z=V[X];if(z.location>=0){let Q=N[X];if(Q===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const nt=Q.normalized,ht=Q.itemSize,Tt=t.get(Q);if(Tt===void 0)continue;const Ot=Tt.buffer,zt=Tt.type,Bt=Tt.bytesPerElement,K=zt===n.INT||zt===n.UNSIGNED_INT||Q.gpuType===zc;if(Q.isInterleavedBufferAttribute){const J=Q.data,dt=J.stride,Lt=Q.offset;if(J.isInstancedInterleavedBuffer){for(let yt=0;yt<z.locationSize;yt++)p(z.location+yt,J.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<z.locationSize;yt++)x(z.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let yt=0;yt<z.locationSize;yt++)A(z.location+yt,ht/z.locationSize,zt,nt,dt*Bt,(Lt+ht/z.locationSize*yt)*Bt,K)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)p(z.location+J,Q.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<z.locationSize;J++)x(z.location+J);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let J=0;J<z.locationSize;J++)A(z.location+J,ht/z.locationSize,zt,nt,ht*Bt,ht/z.locationSize*J*Bt,K)}}else if(O!==void 0){const nt=O[X];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(z.location,nt);break;case 3:n.vertexAttrib3fv(z.location,nt);break;case 4:n.vertexAttrib4fv(z.location,nt);break;default:n.vertexAttrib1fv(z.location,nt)}}}}S()}function _(){P();for(const M in i){const b=i[M];for(const R in b){const L=b[R];for(const N in L)u(L[N].object),delete L[N];delete b[R]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const b=i[M.id];for(const R in b){const L=b[R];for(const N in L)u(L[N].object),delete L[N];delete b[R]}delete i[M.id]}function C(M){for(const b in i){const R=i[b];if(R[M.id]===void 0)continue;const L=R[M.id];for(const N in L)u(L[N].object),delete L[N];delete R[M.id]}}function P(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:g,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function Sv(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==yn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===_s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==zn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==jn&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:y,vertexTextures:_,maxSamples:E}}function Av(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ii,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,v=h.clipIntersection,x=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{const S=r?0:i,A=S*4;let y=p.clippingState||null;l.value=y,y=u(m,f,A,d);for(let _=0;_!==A;++_)y[_]=e[_];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,m){const v=h!==null?h.length:0;let x=null;if(v!==0){if(x=l.value,m!==!0||x===null){const p=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let A=0,y=d;A!==v;++A,y+=4)o.copy(h[A]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}function wv(n){let t=new WeakMap;function e(o,a){return a===na?o.mapping=er:a===Gl&&(o.mapping=nr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===na||a===Gl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new $0(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ks=4,Mu=[.125,.215,.35,.446,.526,.582],ls=20,yl=new sh,yu=new Pt;let _l=null,Sl=0,bl=0,Al=!1;const is=(1+Math.sqrt(5))/2,Ws=1/is,_u=[new U(-is,Ws,0),new U(is,Ws,0),new U(-Ws,0,is),new U(Ws,0,is),new U(0,is,-Ws),new U(0,is,Ws),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ev=new U;class Su{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Ev}=r;_l=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_l,Sl,bl),this._renderer.xr.enabled=Al,t.scissorTest=!1,ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_l=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:_s,format:yn,colorSpace:ir,depthBuffer:!1},s=bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tv(r)),this._blurMaterial=Rv(r,t,e)}return s}_compileMaterial(t){const e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,yl)}_sceneToCubeUV(t,e,i,s,r){const l=new on(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(yu),h.toneMapping=Oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new fe({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new Me(new Dn,v);let p=!1;const S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,p=!0):(v.color.copy(yu),p=!0);for(let A=0;A<6;A++){const y=A%3;y===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[A],r.y,r.z)):y===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[A]));const _=this._cubeSize;ko(s,y*_,A>2?_:0,_,_),h.setRenderTarget(s),p&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ko(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,yl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_u[(s-r-1)%_u.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Me(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ls-1),v=r/m,x=isFinite(r)?1+Math.floor(u*v):ls;x>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ls}`);const p=[];let S=0;for(let C=0;C<ls;++C){const P=C/v,g=Math.exp(-P*P/2);p.push(g),C===0?S+=g:C<x&&(S+=2*g)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:A}=this;f.dTheta.value=m,f.mipInt.value=A-i;const y=this._sizeLods[s],_=3*y*(s>A-Ks?s-A+Ks:0),E=4*(this._cubeSize-y);ko(e,_,E,3*y,2*y),l.setRenderTarget(e),l.render(h,yl)}}function Tv(n){const t=[],e=[],i=[];let s=n;const r=n-Ks+1+Mu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ks?l=Mu[o-n+Ks-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,x=2,p=1,S=new Float32Array(v*m*d),A=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let E=0;E<d;E++){const C=E%3*2/3-1,P=E>2?0:-1,g=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];S.set(g,v*m*E),A.set(f,x*m*E);const M=[E,E,E,E,E,E];y.set(M,p*m*E)}const _=new De;_.setAttribute("position",new Se(S,v)),_.setAttribute("uv",new Se(A,x)),_.setAttribute("faceIndex",new Se(y,p)),t.push(_),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bu(n,t,e){const i=new Hi(n,t,e);return i.texture.mapping=Aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ko(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rv(n,t,e){const i=new Float32Array(ls),s=new U(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Au(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function wu(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function Cv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===na||l===Gl,u=l===er||l===nr;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Su(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Su(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Pv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Uv(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const S=d.array;v=d.version;for(let A=0,y=S.length;A<y;A+=3){const _=S[A+0],E=S[A+1],C=S[A+2];f.push(_,E,E,C,C,_)}}else if(m!==void 0){const S=m.array;v=m.version;for(let A=0,y=S.length/3-1;A<y;A+=3){const _=A+0,E=A+1,C=A+2;f.push(_,E,E,C,C,_)}}else return;const x=new(Sf(f)?Tf:Ef)(f,1);x.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,x)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Iv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,i,1)}function h(f,d,m,v){if(m===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*v[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Lv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dv(n,t,e){const i=new WeakMap,s=new te;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let M=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const C=new Float32Array(_*E*4*h),P=new bf(C,_,E,h);P.type=jn,P.needsUpdate=!0;const g=y*4;for(let b=0;b<h;b++){const R=p[b],L=S[b],N=A[b],V=_*E*4*b;for(let O=0;O<R.count;O++){const X=O*g;m===!0&&(s.fromBufferAttribute(R,O),C[V+X+0]=s.x,C[V+X+1]=s.y,C[V+X+2]=s.z,C[V+X+3]=0),v===!0&&(s.fromBufferAttribute(L,O),C[V+X+4]=s.x,C[V+X+5]=s.y,C[V+X+6]=s.z,C[V+X+7]=0),x===!0&&(s.fromBufferAttribute(N,O),C[V+X+8]=s.x,C[V+X+9]=s.y,C[V+X+10]=s.z,C[V+X+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new ct(_,E)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Nv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Vf=new Ye,Eu=new Df(1,1),Hf=new bf,Gf=new L0,Wf=new Kc,Tu=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Uu=new Float32Array(4);function mr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pa(n,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ov(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Bv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function kv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),He(e,i)}}function Vv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Pu.set(i),n.uniformMatrix3fv(this.addr,!1,Pu),He(e,i)}}function Hv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Cu.set(i),n.uniformMatrix4fv(this.addr,!1,Cu),He(e,i)}}function Gv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Xv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function jv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Zv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=_f,r=Eu):r=Vf,e.setTexture2D(t||r,s)}function Qv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gf,s)}function $v(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Wf,s)}function tx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hf,s)}function ex(n){switch(n){case 5126:return Fv;case 35664:return Ov;case 35665:return zv;case 35666:return Bv;case 35674:return kv;case 35675:return Vv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return qv;case 35669:case 35673:return Xv;case 5125:return jv;case 36294:return Kv;case 36295:return Yv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(n,t){n.uniform1fv(this.addr,t)}function ix(n,t){const e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function sx(n,t){const e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function rx(n,t){const e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function ox(n,t){const e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ax(n,t){const e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lx(n,t){const e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cx(n,t){n.uniform1iv(this.addr,t)}function hx(n,t){n.uniform2iv(this.addr,t)}function ux(n,t){n.uniform3iv(this.addr,t)}function fx(n,t){n.uniform4iv(this.addr,t)}function dx(n,t){n.uniform1uiv(this.addr,t)}function px(n,t){n.uniform2uiv(this.addr,t)}function mx(n,t){n.uniform3uiv(this.addr,t)}function gx(n,t){n.uniform4uiv(this.addr,t)}function vx(n,t,e){const i=this.cache,s=t.length,r=Pa(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vf,r[o])}function xx(n,t,e){const i=this.cache,s=t.length,r=Pa(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gf,r[o])}function Mx(n,t,e){const i=this.cache,s=t.length,r=Pa(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wf,r[o])}function yx(n,t,e){const i=this.cache,s=t.length,r=Pa(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hf,r[o])}function _x(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return yx}}class Sx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}}class bx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_x(e.type)}}class Ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function Iu(n,t){n.seq.push(t),n.map[t.id]=t}function wx(n,t,e){const i=n.name,s=i.length;for(wl.lastIndex=0;;){const r=wl.exec(i),o=wl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Iu(e,c===void 0?new Sx(a,n,t):new bx(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Ax(a),Iu(e,h)),e=h}}}class Ko{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Lu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Ex=37297;let Tx=0;function Rx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Du=new Wt;function Cx(n){ne._getMatrix(Du,ne.workingColorSpace,n);const t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case sa:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Rx(n.getShaderSource(t),a)}else return r}function Px(n,t){const e=Cx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ux(n,t){let e;switch(t){case Xp:e="Linear";break;case ff:e="Reinhard";break;case jp:e="Cineon";break;case Kp:e="ACESFilmic";break;case Jp:e="AgX";break;case Zp:e="Neutral";break;case Yp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vo=new U;function Ix(){ne.getLuminanceCoefficients(Vo);const n=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function Dx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Fr(n){return n!==""}function Fu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(Fx,zx)}const Ox=new Map;function zx(n,t){let e=jt[t];if(e===void 0){const i=Ox.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}const Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(n){return n.replace(Bx,kx)}function kx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function Hx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===nr&&(t="ENVMAP_MODE_REFRACTION"),t}function Wx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sa:t="ENVMAP_BLENDING_MULTIPLY";break;case qp:t="ENVMAP_BLENDING_MIX";break;case ba:t="ENVMAP_BLENDING_ADD";break}return t}function qx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Xx(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Vx(e),c=Hx(e),u=Gx(e),h=Wx(e),f=qx(e),d=Lx(e),m=Dx(r),v=s.createProgram();let x,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fr).join(`
`),p.length>0&&(p+=`
`)):(x=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),p=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Px("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=yc(o),o=Fu(o,e),o=Ou(o,e),a=yc(a),a=Fu(a,e),a=Ou(a,e),o=zu(o),a=zu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=S+x+o,y=S+p+a,_=Lu(s,s.VERTEX_SHADER,A),E=Lu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,_),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(b){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(E)||"",V=R.trim(),O=L.trim(),X=N.trim();let z=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,_,E);else{const nt=Nu(s,_,"vertex"),ht=Nu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+V+`
`+nt+`
`+ht)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||X==="")&&(Q=!1);Q&&(b.diagnostics={runnable:z,programLog:V,vertexShader:{log:O,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(_),s.deleteShader(E),P=new Ko(s,v),g=Nx(s,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let g;this.getAttributes=function(){return g===void 0&&C(this),g};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Ex)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=E,this}let jx=0;class Kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Yx(t),e.set(t,i)),i}}class Yx{constructor(t){this.id=jx++,this.code=t,this.usedTimes=0}}function Jx(n,t,e,i,s,r,o){const a=new Af,l=new Kx,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,M,b,R,L){const N=R.fog,V=L.geometry,O=g.isMeshStandardMaterial?R.environment:null,X=(g.isMeshStandardMaterial?e:t).get(g.envMap||O),z=X&&X.mapping===Aa?X.image.height:null,Q=m[g.type];g.precision!==null&&(d=s.getMaxPrecision(g.precision),d!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));const nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=nt!==void 0?nt.length:0;let Tt=0;V.morphAttributes.position!==void 0&&(Tt=1),V.morphAttributes.normal!==void 0&&(Tt=2),V.morphAttributes.color!==void 0&&(Tt=3);let Ot,zt,Bt,K;if(Q){const re=Zn[Q];Ot=re.vertexShader,zt=re.fragmentShader}else Ot=g.vertexShader,zt=g.fragmentShader,l.update(g),Bt=l.getVertexShaderID(g),K=l.getFragmentShaderID(g);const J=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Lt=L.isInstancedMesh===!0,yt=L.isBatchedMesh===!0,Jt=!!g.map,Ne=!!g.matcap,D=!!X,ye=!!g.aoMap,Ht=!!g.lightMap,Nt=!!g.bumpMap,xt=!!g.normalMap,_e=!!g.displacementMap,Mt=!!g.emissiveMap,Xt=!!g.metalnessMap,Ge=!!g.roughnessMap,Pe=g.anisotropy>0,I=g.clearcoat>0,w=g.dispersion>0,H=g.iridescence>0,Y=g.sheen>0,$=g.transmission>0,j=Pe&&!!g.anisotropyMap,At=I&&!!g.clearcoatMap,rt=I&&!!g.clearcoatNormalMap,_t=I&&!!g.clearcoatRoughnessMap,St=H&&!!g.iridescenceMap,it=H&&!!g.iridescenceThicknessMap,ft=Y&&!!g.sheenColorMap,Dt=Y&&!!g.sheenRoughnessMap,bt=!!g.specularMap,lt=!!g.specularColorMap,Gt=!!g.specularIntensityMap,F=$&&!!g.transmissionMap,st=$&&!!g.thicknessMap,ot=!!g.gradientMap,mt=!!g.alphaMap,tt=g.alphaTest>0,Z=!!g.alphaHash,vt=!!g.extensions;let kt=Oi;g.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(kt=n.toneMapping);const ge={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:Ot,fragmentShader:zt,defines:g.defines,customVertexShaderID:Bt,customFragmentShaderID:K,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:yt,batchingColor:yt&&L._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&L.instanceColor!==null,instancingMorph:Lt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ir,alphaToCoverage:!!g.alphaToCoverage,map:Jt,matcap:Ne,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:z,aoMap:ye,lightMap:Ht,bumpMap:Nt,normalMap:xt,displacementMap:f&&_e,emissiveMap:Mt,normalMapObjectSpace:xt&&g.normalMapType===n0,normalMapTangentSpace:xt&&g.normalMapType===wa,metalnessMap:Xt,roughnessMap:Ge,anisotropy:Pe,anisotropyMap:j,clearcoat:I,clearcoatMap:At,clearcoatNormalMap:rt,clearcoatRoughnessMap:_t,dispersion:w,iridescence:H,iridescenceMap:St,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:ft,sheenRoughnessMap:Dt,specularMap:bt,specularColorMap:lt,specularIntensityMap:Gt,transmission:$,transmissionMap:F,thicknessMap:st,gradientMap:ot,opaque:g.transparent===!1&&g.blending===us&&g.alphaToCoverage===!1,alphaMap:mt,alphaTest:tt,alphaHash:Z,combine:g.combine,mapUv:Jt&&v(g.map.channel),aoMapUv:ye&&v(g.aoMap.channel),lightMapUv:Ht&&v(g.lightMap.channel),bumpMapUv:Nt&&v(g.bumpMap.channel),normalMapUv:xt&&v(g.normalMap.channel),displacementMapUv:_e&&v(g.displacementMap.channel),emissiveMapUv:Mt&&v(g.emissiveMap.channel),metalnessMapUv:Xt&&v(g.metalnessMap.channel),roughnessMapUv:Ge&&v(g.roughnessMap.channel),anisotropyMapUv:j&&v(g.anisotropyMap.channel),clearcoatMapUv:At&&v(g.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&v(g.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(g.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(g.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(g.sheenRoughnessMap.channel),specularMapUv:bt&&v(g.specularMap.channel),specularColorMapUv:lt&&v(g.specularColorMap.channel),specularIntensityMapUv:Gt&&v(g.specularIntensityMap.channel),transmissionMapUv:F&&v(g.transmissionMap.channel),thicknessMapUv:st&&v(g.thicknessMap.channel),alphaMapUv:mt&&v(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xt||Pe),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Jt||mt),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Tt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:Jt&&g.map.isVideoTexture===!0&&ne.getTransfer(g.map.colorSpace)===ce,decodeVideoTextureEmissive:Mt&&g.emissiveMap.isVideoTexture===!0&&ne.getTransfer(g.emissiveMap.colorSpace)===ce,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ke,flipSided:g.side===un,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:vt&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&g.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function p(g){const M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(const b in g.defines)M.push(b),M.push(g.defines[b]);return g.isRawShaderMaterial===!1&&(S(M,g),A(M,g),M.push(n.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function S(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapCubeUVHeight),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.morphAttributeCount),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function A(g,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),g.push(a.mask)}function y(g){const M=m[g.type];let b;if(M){const R=Zn[M];b=Cf.clone(R.uniforms)}else b=g.uniforms;return b}function _(g,M){let b;for(let R=0,L=u.length;R<L;R++){const N=u[R];if(N.cacheKey===M){b=N,++b.usedTimes;break}}return b===void 0&&(b=new Xx(n,M,g,r),u.push(b)),b}function E(g){if(--g.usedTimes===0){const M=u.indexOf(g);u[M]=u[u.length-1],u.pop(),g.destroy()}}function C(g){l.remove(g)}function P(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:P}}function Zx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Qx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ku(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,m,v,x){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:x},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=x),t++,p}function a(h,f,d,m,v,x){const p=o(h,f,d,m,v,x);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,m,v,x){const p=o(h,f,d,m,v,x);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||Qx),i.length>1&&i.sort(f||ku),s.length>1&&s.sort(f||ku)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function $x(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Vu,n.set(i,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function t2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Pt};break;case"SpotLight":e={position:new U,direction:new U,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function e2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let n2=0;function i2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function s2(n){const t=new t2,e=e2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new Yt,o=new Yt;function a(c){let u=0,h=0,f=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let d=0,m=0,v=0,x=0,p=0,S=0,A=0,y=0,_=0,E=0,C=0;c.sort(i2);for(let g=0,M=c.length;g<M;g++){const b=c[g],R=b.color,L=b.intensity,N=b.distance,V=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=R.r*L,h+=R.g*L,f+=R.b*L;else if(b.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(b.sh.coefficients[O],L);C++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const X=b.shadow,z=e.get(b);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=b.shadow.matrix,S++}i.directional[d]=O,d++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(R).multiplyScalar(L),O.distance=N,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,i.spot[v]=O;const X=b.shadow;if(b.map&&(i.spotLightMap[_]=b.map,_++,X.updateMatrices(b),b.castShadow&&E++),i.spotLightMatrix[v]=X.matrix,b.castShadow){const z=e.get(b);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=V,y++}v++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(R).multiplyScalar(L),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),i.rectArea[x]=O,x++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const X=b.shadow,z=e.get(b);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=b.shadow.matrix,A++}i.point[m]=O,m++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(L),O.groundColor.copy(b.groundColor).multiplyScalar(L),i.hemi[p]=O,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==x||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==A||P.numSpotShadows!==y||P.numSpotMaps!==_||P.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=y+_-E,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,P.directionalLength=d,P.pointLength=m,P.spotLength=v,P.rectAreaLength=x,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=A,P.numSpotShadows=y,P.numSpotMaps=_,P.numLightProbes=C,i.version=n2++)}function l(c,u){let h=0,f=0,d=0,m=0,v=0;const x=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const A=c[p];if(A.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),h++}else if(A.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(A.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(A.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(A.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(x),f++}else if(A.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:i}}function Hu(n){const t=new s2(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function r2(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hu(n),t.set(s,[a])):r>=o.length?(a=new Hu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const o2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function l2(n,t,e){let i=new Jc;const s=new ct,r=new ct,o=new te,a=new Em({depthPacking:e0}),l=new Tm,c={},u=e.maxTextureSize,h={[xi]:un,[un]:xi,[Ke]:Ke},f=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:o2,fragmentShader:a2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new De;m.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Me(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let p=this.type;this.render=function(E,C,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;const g=n.getRenderTarget(),M=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Fi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=p!==ci&&this.type===ci,N=p===ci&&this.type!==ci;for(let V=0,O=E.length;V<O;V++){const X=E[V],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||L===!0||N===!0){const ht=this.type!==ci?{minFilter:bn,magFilter:bn}:{};z.map!==null&&z.map.dispose(),z.map=new Hi(s.x,s.y,ht),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const nt=z.getViewportCount();for(let ht=0;ht<nt;ht++){const Tt=z.getViewport(ht);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),R.viewport(o),z.updateMatrices(X,ht),i=z.getFrustum(),y(C,P,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===ci&&S(z,P),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(g,M,b)};function S(E,C){const P=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Hi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,P,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,P,d,v,null)}function A(E,C,P,g){let M=null;const b=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)M=b;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const R=M.uuid,L=C.uuid;let N=c[R];N===void 0&&(N={},c[R]=N);let V=N[L];V===void 0&&(V=M.clone(),N[L]=V,C.addEventListener("dispose",_)),M=V}if(M.visible=C.visible,M.wireframe=C.wireframe,g===ci?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=n.properties.get(M);R.light=P}return M}function y(E,C,P,g,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ci)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const L=t.update(E),N=E.material;if(Array.isArray(N)){const V=L.groups;for(let O=0,X=V.length;O<X;O++){const z=V[O],Q=N[z.materialIndex];if(Q&&Q.visible){const nt=A(E,Q,g,M);E.onBeforeShadow(n,E,C,P,L,nt,z),n.renderBufferDirect(P,null,L,nt,E,z),E.onAfterShadow(n,E,C,P,L,nt,z)}}}else if(N.visible){const V=A(E,N,g,M);E.onBeforeShadow(n,E,C,P,L,V,null),n.renderBufferDirect(P,null,L,V,E,null),E.onAfterShadow(n,E,C,P,L,V,null)}}const R=E.children;for(let L=0,N=R.length;L<N;L++)y(R[L],C,P,g,M)}function _(E){E.target.removeEventListener("dispose",_);for(const P in c){const g=c[P],M=E.target.uuid;M in g&&(g[M].dispose(),delete g[M])}}}const c2={[Fl]:Ol,[zl]:Vl,[Bl]:Hl,[tr]:kl,[Ol]:Fl,[Vl]:zl,[Hl]:Bl,[kl]:tr};function h2(n,t){function e(){let F=!1;const st=new te;let ot=null;const mt=new te(0,0,0,0);return{setMask:function(tt){ot!==tt&&!F&&(n.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){F=tt},setClear:function(tt,Z,vt,kt,ge){ge===!0&&(tt*=kt,Z*=kt,vt*=kt),st.set(tt,Z,vt,kt),mt.equals(st)===!1&&(n.clearColor(tt,Z,vt,kt),mt.copy(st))},reset:function(){F=!1,ot=null,mt.set(-1,0,0,0)}}}function i(){let F=!1,st=!1,ot=null,mt=null,tt=null;return{setReversed:function(Z){if(st!==Z){const vt=t.get("EXT_clip_control");Z?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),st=Z;const kt=tt;tt=null,this.setClear(kt)}},getReversed:function(){return st},setTest:function(Z){Z?J(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(Z){ot!==Z&&!F&&(n.depthMask(Z),ot=Z)},setFunc:function(Z){if(st&&(Z=c2[Z]),mt!==Z){switch(Z){case Fl:n.depthFunc(n.NEVER);break;case Ol:n.depthFunc(n.ALWAYS);break;case zl:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case Vl:n.depthFunc(n.GREATER);break;case Hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=Z}},setLocked:function(Z){F=Z},setClear:function(Z){tt!==Z&&(st&&(Z=1-Z),n.clearDepth(Z),tt=Z)},reset:function(){F=!1,ot=null,mt=null,tt=null,st=!1}}}function s(){let F=!1,st=null,ot=null,mt=null,tt=null,Z=null,vt=null,kt=null,ge=null;return{setTest:function(re){F||(re?J(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(re){st!==re&&!F&&(n.stencilMask(re),st=re)},setFunc:function(re,ii,Yn){(ot!==re||mt!==ii||tt!==Yn)&&(n.stencilFunc(re,ii,Yn),ot=re,mt=ii,tt=Yn)},setOp:function(re,ii,Yn){(Z!==re||vt!==ii||kt!==Yn)&&(n.stencilOp(re,ii,Yn),Z=re,vt=ii,kt=Yn)},setLocked:function(re){F=re},setClear:function(re){ge!==re&&(n.clearStencil(re),ge=re)},reset:function(){F=!1,st=null,ot=null,mt=null,tt=null,Z=null,vt=null,kt=null,ge=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,v=!1,x=null,p=null,S=null,A=null,y=null,_=null,E=null,C=new Pt(0,0,0),P=0,g=!1,M=null,b=null,R=null,L=null,N=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=X>=2);let Q=null,nt={};const ht=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),Ot=new te().fromArray(ht),zt=new te().fromArray(Tt);function Bt(F,st,ot,mt){const tt=new Uint8Array(4),Z=n.createTexture();n.bindTexture(F,Z),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<ot;vt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(st+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return Z}const K={};K[n.TEXTURE_2D]=Bt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(tr),Nt(!1),xt(Uh),J(n.CULL_FACE),ye(Fi);function J(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function dt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Lt(F,st){return h[F]!==st?(n.bindFramebuffer(F,st),h[F]=st,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=st),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=st),!0):!1}function yt(F,st){let ot=d,mt=!1;if(F){ot=f.get(st),ot===void 0&&(ot=[],f.set(st,ot));const tt=F.textures;if(ot.length!==tt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,vt=tt.length;Z<vt;Z++)ot[Z]=n.COLOR_ATTACHMENT0+Z;ot.length=tt.length,mt=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,mt=!0);mt&&n.drawBuffers(ot)}function Jt(F){return m!==F?(n.useProgram(F),m=F,!0):!1}const Ne={[as]:n.FUNC_ADD,[Rp]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};Ne[Pp]=n.MIN,Ne[Up]=n.MAX;const D={[Ip]:n.ZERO,[Lp]:n.ONE,[Dp]:n.SRC_COLOR,[Dl]:n.SRC_ALPHA,[kp]:n.SRC_ALPHA_SATURATE,[zp]:n.DST_COLOR,[Fp]:n.DST_ALPHA,[Np]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[Bp]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Vp]:n.CONSTANT_COLOR,[Hp]:n.ONE_MINUS_CONSTANT_COLOR,[Gp]:n.CONSTANT_ALPHA,[Wp]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(F,st,ot,mt,tt,Z,vt,kt,ge,re){if(F===Fi){v===!0&&(dt(n.BLEND),v=!1);return}if(v===!1&&(J(n.BLEND),v=!0),F!==Tp){if(F!==x||re!==g){if((p!==as||y!==as)&&(n.blendEquation(n.FUNC_ADD),p=as,y=as),re)switch(F){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,A=null,_=null,E=null,C.set(0,0,0),P=0,x=F,g=re}return}tt=tt||st,Z=Z||ot,vt=vt||mt,(st!==p||tt!==y)&&(n.blendEquationSeparate(Ne[st],Ne[tt]),p=st,y=tt),(ot!==S||mt!==A||Z!==_||vt!==E)&&(n.blendFuncSeparate(D[ot],D[mt],D[Z],D[vt]),S=ot,A=mt,_=Z,E=vt),(kt.equals(C)===!1||ge!==P)&&(n.blendColor(kt.r,kt.g,kt.b,ge),C.copy(kt),P=ge),x=F,g=!1}function Ht(F,st){F.side===Ke?dt(n.CULL_FACE):J(n.CULL_FACE);let ot=F.side===un;st&&(ot=!ot),Nt(ot),F.blending===us&&F.transparent===!1?ye(Fi):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const mt=F.stencilWrite;a.setTest(mt),mt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Mt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function xt(F){F!==wp?(J(n.CULL_FACE),F!==b&&(F===Uh?n.cullFace(n.BACK):F===Ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),b=F}function _e(F){F!==R&&(O&&n.lineWidth(F),R=F)}function Mt(F,st,ot){F?(J(n.POLYGON_OFFSET_FILL),(L!==st||N!==ot)&&(n.polygonOffset(st,ot),L=st,N=ot)):dt(n.POLYGON_OFFSET_FILL)}function Xt(F){F?J(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function Ge(F){F===void 0&&(F=n.TEXTURE0+V-1),Q!==F&&(n.activeTexture(F),Q=F)}function Pe(F,st,ot){ot===void 0&&(Q===null?ot=n.TEXTURE0+V-1:ot=Q);let mt=nt[ot];mt===void 0&&(mt={type:void 0,texture:void 0},nt[ot]=mt),(mt.type!==F||mt.texture!==st)&&(Q!==ot&&(n.activeTexture(ot),Q=ot),n.bindTexture(F,st||K[F]),mt.type=F,mt.texture=st)}function I(){const F=nt[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(F){Ot.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ot.copy(F))}function Dt(F){zt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),zt.copy(F))}function bt(F,st){let ot=c.get(st);ot===void 0&&(ot=new WeakMap,c.set(st,ot));let mt=ot.get(F);mt===void 0&&(mt=n.getUniformBlockIndex(st,F.name),ot.set(F,mt))}function lt(F,st){const mt=c.get(st).get(F);l.get(st)!==mt&&(n.uniformBlockBinding(st,mt,F.__bindingPointIndex),l.set(st,mt))}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,nt={},h={},f=new WeakMap,d=[],m=null,v=!1,x=null,p=null,S=null,A=null,y=null,_=null,E=null,C=new Pt(0,0,0),P=0,g=!1,M=null,b=null,R=null,L=null,N=null,Ot.set(0,0,n.canvas.width,n.canvas.height),zt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:dt,bindFramebuffer:Lt,drawBuffers:yt,useProgram:Jt,setBlending:ye,setMaterial:Ht,setFlipSided:Nt,setCullFace:xt,setLineWidth:_e,setPolygonOffset:Mt,setScissorTest:Xt,activeTexture:Ge,bindTexture:Pe,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:St,texImage3D:it,updateUBOMapping:bt,uniformBlockBinding:lt,texStorage2D:rt,texStorage3D:_t,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:j,compressedTexSubImage3D:At,scissor:ft,viewport:Dt,reset:Gt}}function u2(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return d?new OffscreenCanvas(I,w):Jr("canvas")}function v(I,w,H){let Y=1;const $=Pe(I);if(($.width>H||$.height>H)&&(Y=H/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const j=Math.floor(Y*$.width),At=Math.floor(Y*$.height);h===void 0&&(h=m(j,At));const rt=w?m(j,At):h;return rt.width=j,rt.height=At,rt.getContext("2d").drawImage(I,0,0,j,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+j+"x"+At+")."),rt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function x(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(I,w,H,Y,$=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=w;if(w===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),w===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){const At=$?sa:ne.getTransfer(Y);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=At===ce?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(I,w){let H;return I?w===null||w===vs||w===jr?H=n.DEPTH24_STENCIL8:w===jn?H=n.DEPTH32F_STENCIL8:w===Xr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===vs||w===jr?H=n.DEPTH_COMPONENT24:w===jn?H=n.DEPTH_COMPONENT32F:w===Xr&&(H=n.DEPTH_COMPONENT16),H}function _(I,w){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==bn&&I.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){const w=I.target;w.removeEventListener("dispose",E),P(w),w.isVideoTexture&&u.delete(w)}function C(I){const w=I.target;w.removeEventListener("dispose",C),M(w)}function P(I){const w=i.get(I);if(w.__webglInit===void 0)return;const H=I.source,Y=f.get(H);if(Y){const $=Y[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&g(I),Object.keys(Y).length===0&&f.delete(H)}i.remove(I)}function g(I){const w=i.get(I);n.deleteTexture(w.__webglTexture);const H=I.source,Y=f.get(H);delete Y[w.__cacheKey],o.memory.textures--}function M(I){const w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let $=0;$<w.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(w.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)n.deleteFramebuffer(w.__webglFramebuffer[Y]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=I.textures;for(let Y=0,$=H.length;Y<$;Y++){const j=i.get(H[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(H[Y])}i.remove(I)}let b=0;function R(){b=0}function L(){const I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function N(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function V(I,w){const H=i.get(I);if(I.isVideoTexture&&Xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){const Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,I,w);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function O(I,w){const H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){K(H,I,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function X(I,w){const H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){K(H,I,w);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function z(I,w){const H=i.get(I);if(I.version>0&&H.__version!==I.version){J(H,I,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}const Q={[gs]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[ia]:n.MIRRORED_REPEAT},nt={[bn]:n.NEAREST,[$p]:n.NEAREST_MIPMAP_NEAREST,[fo]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},ht={[i0]:n.NEVER,[c0]:n.ALWAYS,[s0]:n.LESS,[_f]:n.LEQUAL,[r0]:n.EQUAL,[l0]:n.GEQUAL,[o0]:n.GREATER,[a0]:n.NOTEQUAL};function Tt(I,w){if(w.type===jn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Mn||w.magFilter===Va||w.magFilter===fo||w.magFilter===$n||w.minFilter===Mn||w.minFilter===Va||w.minFilter===fo||w.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Q[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,nt[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==fo&&w.minFilter!==$n||w.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ot(I,w){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E));const Y=w.source;let $=f.get(Y);$===void 0&&($={},f.set(Y,$));const j=N(w);if(j!==I.__cacheKey){$[j]===void 0&&($[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),$[j].usedTimes++;const At=$[I.__cacheKey];At!==void 0&&($[I.__cacheKey].usedTimes--,At.usedTimes===0&&g(w)),I.__cacheKey=j,I.__webglTexture=$[j].texture}return H}function zt(I,w,H){return Math.floor(Math.floor(I/H)/w)}function Bt(I,w,H,Y){const j=I.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,H,Y,w.data);else{j.sort((it,ft)=>it.start-ft.start);let At=0;for(let it=1;it<j.length;it++){const ft=j[At],Dt=j[it],bt=ft.start+ft.count,lt=zt(Dt.start,w.width,4),Gt=zt(ft.start,w.width,4);Dt.start<=bt+1&&lt===Gt&&zt(Dt.start+Dt.count-1,w.width,4)===lt?ft.count=Math.max(ft.count,Dt.start+Dt.count-ft.start):(++At,j[At]=Dt)}j.length=At+1;const rt=n.getParameter(n.UNPACK_ROW_LENGTH),_t=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let it=0,ft=j.length;it<ft;it++){const Dt=j[it],bt=Math.floor(Dt.start/4),lt=Math.ceil(Dt.count/4),Gt=bt%w.width,F=Math.floor(bt/w.width),st=lt,ot=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,Gt,F,st,ot,H,Y,w.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,rt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function K(I,w,H){let Y=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=n.TEXTURE_3D);const $=Ot(I,w),j=w.source;e.bindTexture(Y,I.__webglTexture,n.TEXTURE0+H);const At=i.get(j);if(j.version!==At.__version||$===!0){e.activeTexture(n.TEXTURE0+H);const rt=ne.getPrimaries(ne.workingColorSpace),_t=w.colorSpace===Li?null:ne.getPrimaries(w.colorSpace),St=w.colorSpace===Li||rt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let it=v(w.image,!1,s.maxTextureSize);it=Ge(w,it);const ft=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type);let bt=A(w.internalFormat,ft,Dt,w.colorSpace,w.isVideoTexture);Tt(Y,w);let lt;const Gt=w.mipmaps,F=w.isVideoTexture!==!0,st=At.__version===void 0||$===!0,ot=j.dataReady,mt=_(w,it);if(w.isDepthTexture)bt=y(w.format===Yr,w.type),st&&(F?e.texStorage2D(n.TEXTURE_2D,1,bt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,bt,it.width,it.height,0,ft,Dt,null));else if(w.isDataTexture)if(Gt.length>0){F&&st&&e.texStorage2D(n.TEXTURE_2D,mt,bt,Gt[0].width,Gt[0].height);for(let tt=0,Z=Gt.length;tt<Z;tt++)lt=Gt[tt],F?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,Dt,lt.data):e.texImage2D(n.TEXTURE_2D,tt,bt,lt.width,lt.height,0,ft,Dt,lt.data);w.generateMipmaps=!1}else F?(st&&e.texStorage2D(n.TEXTURE_2D,mt,bt,it.width,it.height),ot&&Bt(w,it,ft,Dt)):e.texImage2D(n.TEXTURE_2D,0,bt,it.width,it.height,0,ft,Dt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,bt,Gt[0].width,Gt[0].height,it.depth);for(let tt=0,Z=Gt.length;tt<Z;tt++)if(lt=Gt[tt],w.format!==yn)if(ft!==null)if(F){if(ot)if(w.layerUpdates.size>0){const vt=xu(lt.width,lt.height,w.format,w.type);for(const kt of w.layerUpdates){const ge=lt.data.subarray(kt*vt/lt.data.BYTES_PER_ELEMENT,(kt+1)*vt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,kt,lt.width,lt.height,1,ft,ge)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,lt.width,lt.height,it.depth,ft,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,bt,lt.width,lt.height,it.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,lt.width,lt.height,it.depth,ft,Dt,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,bt,lt.width,lt.height,it.depth,0,ft,Dt,lt.data)}else{F&&st&&e.texStorage2D(n.TEXTURE_2D,mt,bt,Gt[0].width,Gt[0].height);for(let tt=0,Z=Gt.length;tt<Z;tt++)lt=Gt[tt],w.format!==yn?ft!==null?F?ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,bt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,Dt,lt.data):e.texImage2D(n.TEXTURE_2D,tt,bt,lt.width,lt.height,0,ft,Dt,lt.data)}else if(w.isDataArrayTexture)if(F){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,bt,it.width,it.height,it.depth),ot)if(w.layerUpdates.size>0){const tt=xu(it.width,it.height,w.format,w.type);for(const Z of w.layerUpdates){const vt=it.data.subarray(Z*tt/it.data.BYTES_PER_ELEMENT,(Z+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,ft,Dt,vt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Dt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,it.width,it.height,it.depth,0,ft,Dt,it.data);else if(w.isData3DTexture)F?(st&&e.texStorage3D(n.TEXTURE_3D,mt,bt,it.width,it.height,it.depth),ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Dt,it.data)):e.texImage3D(n.TEXTURE_3D,0,bt,it.width,it.height,it.depth,0,ft,Dt,it.data);else if(w.isFramebufferTexture){if(st)if(F)e.texStorage2D(n.TEXTURE_2D,mt,bt,it.width,it.height);else{let tt=it.width,Z=it.height;for(let vt=0;vt<mt;vt++)e.texImage2D(n.TEXTURE_2D,vt,bt,tt,Z,0,ft,Dt,null),tt>>=1,Z>>=1}}else if(Gt.length>0){if(F&&st){const tt=Pe(Gt[0]);e.texStorage2D(n.TEXTURE_2D,mt,bt,tt.width,tt.height)}for(let tt=0,Z=Gt.length;tt<Z;tt++)lt=Gt[tt],F?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,ft,Dt,lt):e.texImage2D(n.TEXTURE_2D,tt,bt,ft,Dt,lt);w.generateMipmaps=!1}else if(F){if(st){const tt=Pe(it);e.texStorage2D(n.TEXTURE_2D,mt,bt,tt.width,tt.height)}ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Dt,it)}else e.texImage2D(n.TEXTURE_2D,0,bt,ft,Dt,it);x(w)&&p(Y),At.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function J(I,w,H){if(w.image.length!==6)return;const Y=Ot(I,w),$=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);const j=i.get($);if($.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+H);const At=ne.getPrimaries(ne.workingColorSpace),rt=w.colorSpace===Li?null:ne.getPrimaries(w.colorSpace),_t=w.colorSpace===Li||At===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const St=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!St&&!it?ft[Z]=v(w.image[Z],!0,s.maxCubemapSize):ft[Z]=it?w.image[Z].image:w.image[Z],ft[Z]=Ge(w,ft[Z]);const Dt=ft[0],bt=r.convert(w.format,w.colorSpace),lt=r.convert(w.type),Gt=A(w.internalFormat,bt,lt,w.colorSpace),F=w.isVideoTexture!==!0,st=j.__version===void 0||Y===!0,ot=$.dataReady;let mt=_(w,Dt);Tt(n.TEXTURE_CUBE_MAP,w);let tt;if(St){F&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Gt,Dt.width,Dt.height);for(let Z=0;Z<6;Z++){tt=ft[Z].mipmaps;for(let vt=0;vt<tt.length;vt++){const kt=tt[vt];w.format!==yn?bt!==null?F?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,0,0,kt.width,kt.height,bt,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,Gt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,0,0,kt.width,kt.height,bt,lt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,Gt,kt.width,kt.height,0,bt,lt,kt.data)}}}else{if(tt=w.mipmaps,F&&st){tt.length>0&&mt++;const Z=Pe(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Gt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,bt,lt,ft[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,ft[Z].width,ft[Z].height,0,bt,lt,ft[Z].data);for(let vt=0;vt<tt.length;vt++){const ge=tt[vt].image[Z].image;F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,0,0,ge.width,ge.height,bt,lt,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,Gt,ge.width,ge.height,0,bt,lt,ge.data)}}else{F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,bt,lt,ft[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,bt,lt,ft[Z]);for(let vt=0;vt<tt.length;vt++){const kt=tt[vt];F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,0,0,bt,lt,kt.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,Gt,bt,lt,kt.image[Z])}}}x(w)&&p(n.TEXTURE_CUBE_MAP),j.__version=$.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function dt(I,w,H,Y,$,j){const At=r.convert(H.format,H.colorSpace),rt=r.convert(H.type),_t=A(H.internalFormat,At,rt,H.colorSpace),St=i.get(w),it=i.get(H);if(it.__renderTarget=w,!St.__hasExternalTextures){const ft=Math.max(1,w.width>>j),Dt=Math.max(1,w.height>>j);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,j,_t,ft,Dt,w.depth,0,At,rt,null):e.texImage2D($,j,_t,ft,Dt,0,At,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,it.__webglTexture,0,_e(w)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,it.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(I,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){const Y=w.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,j=y(w.stencilBuffer,$),At=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=_e(w);Mt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,j,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,I)}else{const Y=w.textures;for(let $=0;$<Y.length;$++){const j=Y[$],At=r.convert(j.format,j.colorSpace),rt=r.convert(j.type),_t=A(j.internalFormat,At,rt,j.colorSpace),St=_e(w);H&&Mt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,_t,w.width,w.height):Mt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,_t,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,_t,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const $=Y.__webglTexture,j=_e(w);if(w.depthTexture.format===Kr)Mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(w.depthTexture.format===Yr)Mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Jt(I){const w=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const Y=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=Y}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const Y=I.texture.mipmaps;Y&&Y.length>0?yt(w.__webglFramebuffer[0],I):yt(w.__webglFramebuffer,I)}else if(H){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=n.createRenderbuffer(),Lt(w.__webglDepthbuffer[Y],I,!1);else{const $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}else{const Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Lt(w.__webglDepthbuffer,I,!1);else{const $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(I,w,H){const Y=i.get(I);w!==void 0&&dt(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Jt(I)}function D(I){const w=I.texture,H=i.get(I),Y=i.get(w);I.addEventListener("dispose",C);const $=I.textures,j=I.isWebGLCubeRenderTarget===!0,At=$.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=w.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[rt]=[];for(let _t=0;_t<w.mipmaps.length;_t++)H.__webglFramebuffer[rt][_t]=n.createFramebuffer()}else H.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let rt=0;rt<w.mipmaps.length;rt++)H.__webglFramebuffer[rt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(At)for(let rt=0,_t=$.length;rt<_t;rt++){const St=i.get($[rt]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Mt(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let rt=0;rt<$.length;rt++){const _t=$[rt];H.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[rt]);const St=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),ft=A(_t.internalFormat,St,it,_t.colorSpace,I.isXRRenderTarget===!0),Dt=_e(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,ft,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,H.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Tt(n.TEXTURE_CUBE_MAP,w);for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)dt(H.__webglFramebuffer[rt][_t],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t);else dt(H.__webglFramebuffer[rt],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);x(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let rt=0,_t=$.length;rt<_t;rt++){const St=$[rt],it=i.get(St);let ft=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),Tt(ft,St),dt(H.__webglFramebuffer,I,St,n.COLOR_ATTACHMENT0+rt,ft,0),x(St)&&p(ft)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Tt(rt,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)dt(H.__webglFramebuffer[_t],I,w,n.COLOR_ATTACHMENT0,rt,_t);else dt(H.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,rt,0);x(w)&&p(rt),e.unbindTexture()}I.depthBuffer&&Jt(I)}function ye(I){const w=I.textures;for(let H=0,Y=w.length;H<Y;H++){const $=w[H];if(x($)){const j=S(I),At=i.get($).__webglTexture;e.bindTexture(j,At),p(j),e.unbindTexture()}}}const Ht=[],Nt=[];function xt(I){if(I.samples>0){if(Mt(I)===!1){const w=I.textures,H=I.width,Y=I.height;let $=n.COLOR_BUFFER_BIT;const j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(I),rt=w.length>1;if(rt)for(let St=0;St<w.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const _t=I.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<w.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const it=i.get(w[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,H,Y,0,0,H,Y,$,n.NEAREST),l===!0&&(Ht.length=0,Nt.length=0,Ht.push(n.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ht.push(j),Nt.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Nt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<w.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const it=i.get(w[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function _e(I){return Math.min(s.maxSamples,I.samples)}function Mt(I){const w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xt(I){const w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Ge(I,w){const H=I.colorSpace,Y=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==ir&&H!==Li&&(ne.getTransfer(H)===ce?(Y!==yn||$!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Ne,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Mt}function f2(n,t){function e(i,s=Li){let r;const o=ne.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pf)return n.BYTE;if(i===mf)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===zc)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===_s)return n.HALF_FLOAT;if(i===xf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===yn)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===Yr)return n.DEPTH_STENCIL;if(i===Vc)return n.RED;if(i===Hc)return n.RED_INTEGER;if(i===yf)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===Wc)return n.RGBA_INTEGER;if(i===Wo||i===qo||i===Xo||i===jo)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===ql||i===Xl||i===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Yl||i===Jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===Yl)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zl||i===Ql||i===$l||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ql)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===fc||i===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===mc||i===gc||i===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const d2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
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

}`;class m2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Nf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Mi({vertexShader:d2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g2 extends dr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",x=new m2,p={},S=e.getContextAttributes();let A=null,y=null;const _=[],E=[],C=new ct;let P=null;const g=new on;g.viewport=new te;const M=new on;M.viewport=new te;const b=[g,M],R=new Fm;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=_[K];return J===void 0&&(J=new ll,_[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=_[K];return J===void 0&&(J=new ll,_[K]=J),J.getGripSpace()},this.getHand=function(K){let J=_[K];return J===void 0&&(J=new ll,_[K]=J),J.getHandSpace()};function V(K){const J=E.indexOf(K.inputSource);if(J===-1)return;const dt=_[J];dt!==void 0&&(dt.update(K.inputSource,K.frame,c||o),dt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let K=0;K<_.length;K++){const J=E[K];J!==null&&(E[K]=null,_[K].disconnect(J))}L=null,N=null,x.reset();for(const K in p)delete p[K];t.setRenderTarget(A),d=null,f=null,h=null,s=null,y=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Lt=null,yt=null;S.depth&&(yt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=S.stencil?Yr:Kr,Lt=S.stencil?jr:vs);const Jt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Hi(f.textureWidth,f.textureHeight,{format:yn,type:zn,depthTexture:new Df(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Hi(d.framebufferWidth,d.framebufferHeight,{format:yn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(K){for(let J=0;J<K.removed.length;J++){const dt=K.removed[J],Lt=E.indexOf(dt);Lt>=0&&(E[Lt]=null,_[Lt].disconnect(dt))}for(let J=0;J<K.added.length;J++){const dt=K.added[J];let Lt=E.indexOf(dt);if(Lt===-1){for(let Jt=0;Jt<_.length;Jt++)if(Jt>=E.length){E.push(dt),Lt=Jt;break}else if(E[Jt]===null){E[Jt]=dt,Lt=Jt;break}if(Lt===-1)break}const yt=_[Lt];yt&&yt.connect(dt)}}const z=new U,Q=new U;function nt(K,J,dt){z.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(dt.matrixWorld);const Lt=z.distanceTo(Q),yt=J.projectionMatrix.elements,Jt=dt.projectionMatrix.elements,Ne=yt[14]/(yt[10]-1),D=yt[14]/(yt[10]+1),ye=(yt[9]+1)/yt[5],Ht=(yt[9]-1)/yt[5],Nt=(yt[8]-1)/yt[0],xt=(Jt[8]+1)/Jt[0],_e=Ne*Nt,Mt=Ne*xt,Xt=Lt/(-Nt+xt),Ge=Xt*-Nt;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ge),K.translateZ(Xt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),yt[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Pe=Ne+Xt,I=D+Xt,w=_e-Ge,H=Mt+(Lt-Ge),Y=ye*D/I*Pe,$=Ht*D/I*Pe;K.projectionMatrix.makePerspective(w,H,Y,$,Pe,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,dt=K.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),R.near=M.near=g.near=J,R.far=M.far=g.far=dt,(L!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,N=R.far),R.layers.mask=K.layers.mask|6,g.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;const Lt=K.parent,yt=R.cameras;ht(R,Lt);for(let Jt=0;Jt<yt.length;Jt++)ht(yt[Jt],Lt);yt.length===2?nt(R,g,M):R.projectionMatrix.copy(g.projectionMatrix),Tt(K,R,Lt)};function Tt(K,J,dt){dt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=sr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(K){return p[K]};let Ot=null;function zt(K,J){if(u=J.getViewerPose(c||o),m=J,u!==null){const dt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Lt=!1;dt.length!==R.cameras.length&&(R.cameras.length=0,Lt=!0);for(let D=0;D<dt.length;D++){const ye=dt[D];let Ht=null;if(d!==null)Ht=d.getViewport(ye);else{const xt=h.getViewSubImage(f,ye);Ht=xt.viewport,D===0&&(t.setRenderTargetTextures(y,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(y))}let Nt=b[D];Nt===void 0&&(Nt=new on,Nt.layers.enable(D),Nt.viewport=new te,b[D]=Nt),Nt.matrix.fromArray(ye.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(ye.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),D===0&&(R.matrix.copy(Nt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Lt===!0&&R.cameras.push(Nt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const D=h.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&x.init(D,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let D=0;D<dt.length;D++){const ye=dt[D].camera;if(ye){let Ht=p[ye];Ht||(Ht=new Nf,p[ye]=Ht);const Nt=h.getCameraImage(ye);Ht.sourceTexture=Nt}}}}for(let dt=0;dt<_.length;dt++){const Lt=E[dt],yt=_[dt];Lt!==null&&yt!==void 0&&yt.update(Lt,J,c||o)}Ot&&Ot(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}const Bt=new kf;Bt.setAnimationLoop(zt),this.setAnimationLoop=function(K){Ot=K},this.dispose=function(){}}}const es=new fn,v2=new Yt;function x2(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Rf(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,A,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),v(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,S,A):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===un&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===un&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=t.get(p),A=S.envMap,y=S.envMapRotation;A&&(x.envMap.value=A,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),x.envMapRotation.value.setFromMatrix4(v2.makeRotationFromEuler(es)),x.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,S,A){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=A*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){const S=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function M2(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,A){const y=A.program;i.uniformBlockBinding(S,y)}function c(S,A){let y=s[S.id];y===void 0&&(m(S),y=u(S),s[S.id]=y,S.addEventListener("dispose",x));const _=A.program;i.updateUBOMapping(S,_);const E=t.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function u(S){const A=h();S.__bindingPointIndex=A;const y=n.createBuffer(),_=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const A=s[S.id],y=S.uniforms,_=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,C=y.length;E<C;E++){const P=Array.isArray(y[E])?y[E]:[y[E]];for(let g=0,M=P.length;g<M;g++){const b=P[g];if(d(b,E,g,_)===!0){const R=b.__offset,L=Array.isArray(b.value)?b.value:[b.value];let N=0;for(let V=0;V<L.length;V++){const O=L[V],X=v(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+N,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,A,y,_){const E=S.value,C=A+"_"+y;if(_[C]===void 0)return typeof E=="number"||typeof E=="boolean"?_[C]=E:_[C]=E.clone(),!0;{const P=_[C];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return _[C]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(S){const A=S.uniforms;let y=0;const _=16;for(let C=0,P=A.length;C<P;C++){const g=Array.isArray(A[C])?A[C]:[A[C]];for(let M=0,b=g.length;M<b;M++){const R=g[M],L=Array.isArray(R.value)?R.value:[R.value];for(let N=0,V=L.length;N<V;N++){const O=L[N],X=v(O),z=y%_,Q=z%X.boundary,nt=z+Q;y+=Q,nt!==0&&_-nt<X.storage&&(y+=_-nt),R.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=X.storage}}}const E=y%_;return E>0&&(y+=_-E),S.__size=y,S.__cache={},this}function v(S){const A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),A}function x(S){const A=S.target;A.removeEventListener("dispose",x);const y=o.indexOf(A.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class y2{constructor(t={}){const{canvas:e=E0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let x=null,p=null;const S=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let _=!1;this._outputColorSpace=Le;let E=0,C=0,P=null,g=-1,M=null;const b=new te,R=new te;let L=null;const N=new Pt(0);let V=0,O=e.width,X=e.height,z=1,Q=null,nt=null;const ht=new te(0,0,O,X),Tt=new te(0,0,O,X);let Ot=!1;const zt=new Jc;let Bt=!1,K=!1;const J=new Yt,dt=new U,Lt=new te,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Ne(){return P===null?z:1}let D=i;function ye(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),D===null){const B="webgl2";if(D=ye(B,T),D===null)throw ye(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ht,Nt,xt,_e,Mt,Xt,Ge,Pe,I,w,H,Y,$,j,At,rt,_t,St,it,ft,Dt,bt,lt,Gt;function F(){Ht=new Pv(D),Ht.init(),bt=new f2(D,Ht),Nt=new bv(D,Ht,t,bt),xt=new h2(D,Ht),Nt.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),_e=new Lv(D),Mt=new Zx,Xt=new u2(D,Ht,xt,Mt,Nt,bt,_e),Ge=new wv(y),Pe=new Cv(y),I=new Bm(D),lt=new _v(D,I),w=new Uv(D,I,_e,lt),H=new Nv(D,w,I,_e),it=new Dv(D,Nt,Xt),rt=new Av(Mt),Y=new Jx(y,Ge,Pe,Ht,Nt,lt,rt),$=new x2(y,Mt),j=new $x,At=new r2(Ht),St=new yv(y,Ge,Pe,xt,H,d,l),_t=new l2(y,H,Nt),Gt=new M2(D,_e,Nt,xt),ft=new Sv(D,Ht,_e),Dt=new Iv(D,Ht,_e),_e.programs=Y.programs,y.capabilities=Nt,y.extensions=Ht,y.properties=Mt,y.renderLists=j,y.shadowMap=_t,y.state=xt,y.info=_e}F();const st=new g2(y,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(O,X,!1))},this.getSize=function(T){return T.set(O,X)},this.setSize=function(T,B,W=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,X=B,e.width=Math.floor(T*z),e.height=Math.floor(B*z),W===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(O*z,X*z).floor()},this.setDrawingBufferSize=function(T,B,W){O=T,X=B,z=W,e.width=Math.floor(T*W),e.height=Math.floor(B*W),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,B,W,q){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,B,W,q),xt.viewport(b.copy(ht).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(Tt)},this.setScissor=function(T,B,W,q){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,B,W,q),xt.scissor(R.copy(Tt).multiplyScalar(z).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(T){xt.setScissorTest(Ot=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,W=!0){let q=0;if(T){let k=!1;if(P!==null){const et=P.texture.format;k=et===Wc||et===Gc||et===Hc}if(k){const et=P.texture.type,ut=et===zn||et===vs||et===Xr||et===jr||et===Bc||et===kc,gt=St.getClearColor(),pt=St.getClearAlpha(),Ut=gt.r,Ft=gt.g,Rt=gt.b;ut?(m[0]=Ut,m[1]=Ft,m[2]=Rt,m[3]=pt,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=Ut,v[1]=Ft,v[2]=Rt,v[3]=pt,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}B&&(q|=D.DEPTH_BUFFER_BIT),W&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),St.dispose(),j.dispose(),At.dispose(),Mt.dispose(),Ge.dispose(),Pe.dispose(),H.dispose(),lt.dispose(),Gt.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",Yn),st.removeEventListener("sessionend",wh),Ki.stop()};function ot(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const T=_e.autoReset,B=_t.enabled,W=_t.autoUpdate,q=_t.needsUpdate,k=_t.type;F(),_e.autoReset=T,_t.enabled=B,_t.autoUpdate=W,_t.needsUpdate=q,_t.type=k}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Z(T){const B=T.target;B.removeEventListener("dispose",Z),vt(B)}function vt(T){kt(T),Mt.remove(T)}function kt(T){const B=Mt.get(T).programs;B!==void 0&&(B.forEach(function(W){Y.releaseProgram(W)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,W,q,k,et){B===null&&(B=yt);const ut=k.isMesh&&k.matrixWorld.determinant()<0,gt=dp(T,B,W,q,k);xt.setMaterial(q,ut);let pt=W.index,Ut=1;if(q.wireframe===!0){if(pt=w.getWireframeAttribute(W),pt===void 0)return;Ut=2}const Ft=W.drawRange,Rt=W.attributes.position;let Qt=Ft.start*Ut,le=(Ft.start+Ft.count)*Ut;et!==null&&(Qt=Math.max(Qt,et.start*Ut),le=Math.min(le,(et.start+et.count)*Ut)),pt!==null?(Qt=Math.max(Qt,0),le=Math.min(le,pt.count)):Rt!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,Rt.count));const Re=le-Qt;if(Re<0||Re===1/0)return;lt.setup(k,q,gt,W,pt);let ve,de=ft;if(pt!==null&&(ve=I.get(pt),de=Dt,de.setIndex(ve)),k.isMesh)q.wireframe===!0?(xt.setLineWidth(q.wireframeLinewidth*Ne()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(k.isLine){let Ct=q.linewidth;Ct===void 0&&(Ct=1),xt.setLineWidth(Ct*Ne()),k.isLineSegments?de.setMode(D.LINES):k.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else k.isPoints?de.setMode(D.POINTS):k.isSprite&&de.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ct=k._multiDrawStarts,Ae=k._multiDrawCounts,ee=k._multiDrawCount,dn=pt?I.get(pt).bytesPerElement:1,As=Mt.get(q).currentProgram.getUniforms();for(let pn=0;pn<ee;pn++)As.setValue(D,"_gl_DrawID",pn),de.render(Ct[pn]/dn,Ae[pn])}else if(k.isInstancedMesh)de.renderInstances(Qt,Re,k.count);else if(W.isInstancedBufferGeometry){const Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ae=Math.min(W.instanceCount,Ct);de.renderInstances(Qt,Re,Ae)}else de.render(Qt,Re)};function ge(T,B,W){T.transparent===!0&&T.side===Ke&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,uo(T,B,W),T.side=xi,T.needsUpdate=!0,uo(T,B,W),T.side=Ke):uo(T,B,W)}this.compile=function(T,B,W=null){W===null&&(W=T),p=At.get(W),p.init(B),A.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==W&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const q=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const et=k.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){const gt=et[ut];ge(gt,W,k),q.add(gt)}else ge(et,W,k),q.add(et)}),p=A.pop(),q},this.compileAsync=function(T,B,W=null){const q=this.compile(T,B,W);return new Promise(k=>{function et(){if(q.forEach(function(ut){Mt.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){k(T);return}setTimeout(et,10)}Ht.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let re=null;function ii(T){re&&re(T)}function Yn(){Ki.stop()}function wh(){Ki.start()}const Ki=new kf;Ki.setAnimationLoop(ii),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(T){re=T,st.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},st.addEventListener("sessionstart",Yn),st.addEventListener("sessionend",wh),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(B),B=st.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,P),p=At.get(T,A.length),p.init(B),A.push(p),J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),zt.setFromProjectionMatrix(J,ti,B.reversedDepth),K=this.localClippingEnabled,Bt=rt.init(this.clippingPlanes,K),x=j.get(T,S.length),x.init(),S.push(x),st.enabled===!0&&st.isPresenting===!0){const et=y.xr.getDepthSensingMesh();et!==null&&Ba(et,B,-1/0,y.sortObjects)}Ba(T,B,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Q,nt),Jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Jt&&St.addToRenderList(x,T),this.info.render.frame++,Bt===!0&&rt.beginShadows();const W=p.state.shadowsArray;_t.render(W,T,B),Bt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=x.opaque,k=x.transmissive;if(p.setupLights(),B.isArrayCamera){const et=B.cameras;if(k.length>0)for(let ut=0,gt=et.length;ut<gt;ut++){const pt=et[ut];Th(q,k,T,pt)}Jt&&St.render(T);for(let ut=0,gt=et.length;ut<gt;ut++){const pt=et[ut];Eh(x,T,pt,pt.viewport)}}else k.length>0&&Th(q,k,T,B),Jt&&St.render(T),Eh(x,T,B);P!==null&&C===0&&(Xt.updateMultisampleRenderTarget(P),Xt.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(y,T,B),lt.resetDefaultState(),g=-1,M=null,A.pop(),A.length>0?(p=A[A.length-1],Bt===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Ba(T,B,W,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||zt.intersectsSprite(T)){q&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(J);const ut=H.update(T),gt=T.material;gt.visible&&x.push(T,ut,gt,W,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||zt.intersectsObject(T))){const ut=H.update(T),gt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Lt.copy(ut.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){const pt=ut.groups;for(let Ut=0,Ft=pt.length;Ut<Ft;Ut++){const Rt=pt[Ut],Qt=gt[Rt.materialIndex];Qt&&Qt.visible&&x.push(T,ut,Qt,W,Lt.z,Rt)}}else gt.visible&&x.push(T,ut,gt,W,Lt.z,null)}}const et=T.children;for(let ut=0,gt=et.length;ut<gt;ut++)Ba(et[ut],B,W,q)}function Eh(T,B,W,q){const k=T.opaque,et=T.transmissive,ut=T.transparent;p.setupLightsView(W),Bt===!0&&rt.setGlobalState(y.clippingPlanes,W),q&&xt.viewport(b.copy(q)),k.length>0&&ho(k,B,W),et.length>0&&ho(et,B,W),ut.length>0&&ho(ut,B,W),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Th(T,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Hi(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?_s:zn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const et=p.state.transmissionRenderTarget[q.id],ut=q.viewport||b;et.setSize(ut.z*y.transmissionResolutionScale,ut.w*y.transmissionResolutionScale);const gt=y.getRenderTarget(),pt=y.getActiveCubeFace(),Ut=y.getActiveMipmapLevel();y.setRenderTarget(et),y.getClearColor(N),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Jt&&St.render(W);const Ft=y.toneMapping;y.toneMapping=Oi;const Rt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Bt===!0&&rt.setGlobalState(y.clippingPlanes,q),ho(T,W,q),Xt.updateMultisampleRenderTarget(et),Xt.updateRenderTargetMipmap(et),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let le=0,Re=B.length;le<Re;le++){const ve=B[le],de=ve.object,Ct=ve.geometry,Ae=ve.material,ee=ve.group;if(Ae.side===Ke&&de.layers.test(q.layers)){const dn=Ae.side;Ae.side=un,Ae.needsUpdate=!0,Rh(de,W,q,Ct,Ae,ee),Ae.side=dn,Ae.needsUpdate=!0,Qt=!0}}Qt===!0&&(Xt.updateMultisampleRenderTarget(et),Xt.updateRenderTargetMipmap(et))}y.setRenderTarget(gt,pt,Ut),y.setClearColor(N,V),Rt!==void 0&&(q.viewport=Rt),y.toneMapping=Ft}function ho(T,B,W){const q=B.isScene===!0?B.overrideMaterial:null;for(let k=0,et=T.length;k<et;k++){const ut=T[k],gt=ut.object,pt=ut.geometry,Ut=ut.group;let Ft=ut.material;Ft.allowOverride===!0&&q!==null&&(Ft=q),gt.layers.test(W.layers)&&Rh(gt,B,W,pt,Ft,Ut)}}function Rh(T,B,W,q,k,et){T.onBeforeRender(y,B,W,q,k,et),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(y,B,W,q,T,et),k.transparent===!0&&k.side===Ke&&k.forceSinglePass===!1?(k.side=un,k.needsUpdate=!0,y.renderBufferDirect(W,B,q,k,T,et),k.side=xi,k.needsUpdate=!0,y.renderBufferDirect(W,B,q,k,T,et),k.side=Ke):y.renderBufferDirect(W,B,q,k,T,et),T.onAfterRender(y,B,W,q,k,et)}function uo(T,B,W){B.isScene!==!0&&(B=yt);const q=Mt.get(T),k=p.state.lights,et=p.state.shadowsArray,ut=k.state.version,gt=Y.getParameters(T,k.state,et,B,W),pt=Y.getProgramCacheKey(gt);let Ut=q.programs;q.environment=T.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(T.isMeshStandardMaterial?Pe:Ge).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Z),Ut=new Map,q.programs=Ut);let Ft=Ut.get(pt);if(Ft!==void 0){if(q.currentProgram===Ft&&q.lightsStateVersion===ut)return Ph(T,gt),Ft}else gt.uniforms=Y.getUniforms(T),T.onBeforeCompile(gt,y),Ft=Y.acquireProgram(gt,pt),Ut.set(pt,Ft),q.uniforms=gt.uniforms;const Rt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),Ph(T,gt),q.needsLights=mp(T),q.lightsStateVersion=ut,q.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Ft,q.uniformsList=null,Ft}function Ch(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Ko.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Ph(T,B){const W=Mt.get(T);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function dp(T,B,W,q,k){B.isScene!==!0&&(B=yt),Xt.resetTextureUnits();const et=B.fog,ut=q.isMeshStandardMaterial?B.environment:null,gt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ir,pt=(q.isMeshStandardMaterial?Pe:Ge).get(q.envMap||ut),Ut=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ft=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Rt=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,le=!!W.morphAttributes.color;let Re=Oi;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Re=y.toneMapping);const ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,de=ve!==void 0?ve.length:0,Ct=Mt.get(q),Ae=p.state.lights;if(Bt===!0&&(K===!0||T!==M)){const en=T===M&&q.id===g;rt.setState(q,T,en)}let ee=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ae.state.version||Ct.outputColorSpace!==gt||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==pt||q.fog===!0&&Ct.fog!==et||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==Ut||Ct.vertexTangents!==Ft||Ct.morphTargets!==Rt||Ct.morphNormals!==Qt||Ct.morphColors!==le||Ct.toneMapping!==Re||Ct.morphTargetsCount!==de)&&(ee=!0):(ee=!0,Ct.__version=q.version);let dn=Ct.currentProgram;ee===!0&&(dn=uo(q,B,k));let As=!1,pn=!1,Mr=!1;const we=dn.getUniforms(),En=Ct.uniforms;if(xt.useProgram(dn.program)&&(As=!0,pn=!0,Mr=!0),q.id!==g&&(g=q.id,pn=!0),As||M!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(D,"projectionMatrix",T.projectionMatrix),we.setValue(D,"viewMatrix",T.matrixWorldInverse);const an=we.map.cameraPosition;an!==void 0&&an.setValue(D,dt.setFromMatrixPosition(T.matrixWorld)),Nt.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,pn=!0,Mr=!0)}if(k.isSkinnedMesh){we.setOptional(D,k,"bindMatrix"),we.setOptional(D,k,"bindMatrixInverse");const en=k.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),we.setValue(D,"boneTexture",en.boneTexture,Xt))}k.isBatchedMesh&&(we.setOptional(D,k,"batchingTexture"),we.setValue(D,"batchingTexture",k._matricesTexture,Xt),we.setOptional(D,k,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",k._indirectTexture,Xt),we.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",k._colorsTexture,Xt));const Tn=W.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&it.update(k,W,dn),(pn||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,we.setValue(D,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(En.envMap.value=pt,En.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(En.envMapIntensity.value=B.environmentIntensity),pn&&(we.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&pp(En,Mr),et&&q.fog===!0&&$.refreshFogUniforms(En,et),$.refreshMaterialUniforms(En,q,z,X,p.state.transmissionRenderTarget[T.id]),Ko.upload(D,Ch(Ct),En,Xt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ko.upload(D,Ch(Ct),En,Xt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(D,"center",k.center),we.setValue(D,"modelViewMatrix",k.modelViewMatrix),we.setValue(D,"normalMatrix",k.normalMatrix),we.setValue(D,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const en=q.uniformsGroups;for(let an=0,ka=en.length;an<ka;an++){const Yi=en[an];Gt.update(Yi,dn),Gt.bind(Yi,dn)}}return dn}function pp(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function mp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,B,W){const q=Mt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Mt.get(T.texture).__webglTexture=B,Mt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const W=Mt.get(T);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const gp=D.createFramebuffer();this.setRenderTarget=function(T,B=0,W=0){P=T,E=B,C=W;let q=!0,k=null,et=!1,ut=!1;if(T){const pt=Mt.get(T);if(pt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(pt.__hasExternalTextures)Xt.rebindTextures(T,Mt.get(T.texture).__webglTexture,Mt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Rt=T.depthTexture;if(pt.__boundDepthTexture!==Rt){if(Rt!==null&&Mt.has(Rt)&&(T.width!==Rt.image.width||T.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}const Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ut=!0);const Ft=Mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[B])?k=Ft[B][W]:k=Ft[B],et=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?k=Mt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?k=Ft[W]:k=Ft,b.copy(T.viewport),R.copy(T.scissor),L=T.scissorTest}else b.copy(ht).multiplyScalar(z).floor(),R.copy(Tt).multiplyScalar(z).floor(),L=Ot;if(W!==0&&(k=gp),xt.bindFramebuffer(D.FRAMEBUFFER,k)&&q&&xt.drawBuffers(T,k),xt.viewport(b),xt.scissor(R),xt.setScissorTest(L),et){const pt=Mt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,pt.__webglTexture,W)}else if(ut){const pt=B;for(let Ut=0;Ut<T.textures.length;Ut++){const Ft=Mt.get(T.textures[Ut]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ut,Ft.__webglTexture,W,pt)}}else if(T!==null&&W!==0){const pt=Mt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pt.__webglTexture,W)}g=-1},this.readRenderTargetPixels=function(T,B,W,q,k,et,ut,gt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){xt.bindFramebuffer(D.FRAMEBUFFER,pt);try{const Ut=T.textures[gt],Ft=Ut.format,Rt=Ut.type;if(!Nt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&W>=0&&W<=T.height-k&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(B,W,q,k,bt.convert(Ft),bt.convert(Rt),et))}finally{const Ut=P!==null?Mt.get(P).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,B,W,q,k,et,ut,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(B>=0&&B<=T.width-q&&W>=0&&W<=T.height-k){xt.bindFramebuffer(D.FRAMEBUFFER,pt);const Ut=T.textures[gt],Ft=Ut.format,Rt=Ut.type;if(!Nt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Qt),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(B,W,q,k,bt.convert(Ft),bt.convert(Rt),0);const le=P!==null?Mt.get(P).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,le);const Re=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await T0(D,Re,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Qt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.deleteBuffer(Qt),D.deleteSync(Re),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,W=0){const q=Math.pow(2,-W),k=Math.floor(T.image.width*q),et=Math.floor(T.image.height*q),ut=B!==null?B.x:0,gt=B!==null?B.y:0;Xt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,ut,gt,k,et),xt.unbindTexture()};const vp=D.createFramebuffer(),xp=D.createFramebuffer();this.copyTextureToTexture=function(T,B,W=null,q=null,k=0,et=null){et===null&&(k!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=k,k=0):et=0);let ut,gt,pt,Ut,Ft,Rt,Qt,le,Re;const ve=T.isCompressedTexture?T.mipmaps[et]:T.image;if(W!==null)ut=W.max.x-W.min.x,gt=W.max.y-W.min.y,pt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Ft=W.min.y,Rt=W.isBox3?W.min.z:0;else{const Tn=Math.pow(2,-k);ut=Math.floor(ve.width*Tn),gt=Math.floor(ve.height*Tn),T.isDataArrayTexture?pt=ve.depth:T.isData3DTexture?pt=Math.floor(ve.depth*Tn):pt=1,Ut=0,Ft=0,Rt=0}q!==null?(Qt=q.x,le=q.y,Re=q.z):(Qt=0,le=0,Re=0);const de=bt.convert(B.format),Ct=bt.convert(B.type);let Ae;B.isData3DTexture?(Xt.setTexture3D(B,0),Ae=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xt.setTexture2DArray(B,0),Ae=D.TEXTURE_2D_ARRAY):(Xt.setTexture2D(B,0),Ae=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const ee=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),As=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),Mr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ut),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Rt);const we=T.isDataArrayTexture||T.isData3DTexture,En=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Tn=Mt.get(T),en=Mt.get(B),an=Mt.get(Tn.__renderTarget),ka=Mt.get(en.__renderTarget);xt.bindFramebuffer(D.READ_FRAMEBUFFER,an.__webglFramebuffer),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ka.__webglFramebuffer);for(let Yi=0;Yi<pt;Yi++)we&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(T).__webglTexture,k,Rt+Yi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(B).__webglTexture,et,Re+Yi)),D.blitFramebuffer(Ut,Ft,ut,gt,Qt,le,ut,gt,D.DEPTH_BUFFER_BIT,D.NEAREST);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||Mt.has(T)){const Tn=Mt.get(T),en=Mt.get(B);xt.bindFramebuffer(D.READ_FRAMEBUFFER,vp),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,xp);for(let an=0;an<pt;an++)we?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tn.__webglTexture,k,Rt+an):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tn.__webglTexture,k),En?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,et,Re+an):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,et),k!==0?D.blitFramebuffer(Ut,Ft,ut,gt,Qt,le,ut,gt,D.COLOR_BUFFER_BIT,D.NEAREST):En?D.copyTexSubImage3D(Ae,et,Qt,le,Re+an,Ut,Ft,ut,gt):D.copyTexSubImage2D(Ae,et,Qt,le,Ut,Ft,ut,gt);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else En?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ae,et,Qt,le,Re,ut,gt,pt,de,Ct,ve.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,et,Qt,le,Re,ut,gt,pt,de,ve.data):D.texSubImage3D(Ae,et,Qt,le,Re,ut,gt,pt,de,Ct,ve):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,et,Qt,le,ut,gt,de,Ct,ve.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,et,Qt,le,ve.width,ve.height,de,ve.data):D.texSubImage2D(D.TEXTURE_2D,et,Qt,le,ut,gt,de,Ct,ve);D.pixelStorei(D.UNPACK_ROW_LENGTH,ee),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,As),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Mr),et===0&&B.generateMipmaps&&D.generateMipmap(Ae),xt.unbindTexture()},this.initRenderTarget=function(T){Mt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){E=0,C=0,P=null,xt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const Ur=new U;function Cn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ur.copy(t),Ur[i]=0,Ur.normalize();const c=.5*o/(o+a),u=1-Ur.angleTo(n)/l;return Math.sign(Ur[e])===1?u*c:a/(o+a)+c+c*(1-u)}class oh extends Dn{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,u=new U(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,v=new U,x=.5/o;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[S+0]=Cn(v,c,"z","y",r,i),d[S+1]=1-Cn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[S+0]=1-Cn(v,c,"z","y",r,i),d[S+1]=1-Cn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[S+0]=1-Cn(v,c,"x","z",r,t),d[S+1]=Cn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[S+0]=1-Cn(v,c,"x","z",r,t),d[S+1]=1-Cn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[S+0]=1-Cn(v,c,"x","y",r,t),d[S+1]=1-Cn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[S+0]=Cn(v,c,"x","y",r,t),d[S+1]=1-Cn(v,c,"y","x",r,e);break}}static fromJSON(t){return new oh(t.width,t.height,t.depth,t.segments,t.radius)}}const _2=9,S2="NPC 09 • MIRA",b2=[-.22,.01,2.48,.14],A2=[-2.35,-9],w2=7,E2={mira:[["assets/d0090872-ead6-48b8-8bd2-953af8904452/026eeb26-d2e6-46c7-bf9b-8c45c0c61812.bin",75e4,"e7c430f87663"],["assets/d0090872-ead6-48b8-8bd2-953af8904452/adf1fedb-4a05-4025-9f59-da6817edbe9a.bin",577062,"32a504f5b3e6"]]},T2=[["Honey brown",11046],["Eyes",2304],["Skin",66228],["Ivory",21252],["Sand",14640],["Camel",19632],["Sash",3708],["Brass",10560],["Scarf",4524]],qf={id:_2,title:S2,spawn:b2,goal:A2,pause:w2,parts:E2,groups:T2},R2=8,C2="NPC 08 • NARA",P2=[.42,.009,3.34,-.055],U2=[-1.45,-9],I2=20,L2=6,D2={},N2={id:R2,title:C2,spawn:P2,goal:U2,pause:I2,sharedWith:L2,parts:D2},F2=7,O2="NPC 07 • ARIN",z2=[-2.14,.009,-1.05,.52],B2=[2.25,4.63],k2=2.1,V2=5,H2={},G2={id:F2,title:O2,spawn:z2,goal:B2,pause:k2,sharedWith:V2,parts:H2},W2=1,q2="NPC 01 • VOLT",X2=[-1.18,.006,2.76,.38],j2=[1.7,4.45],K2=2.6,Y2={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},J2={id:W2,title:q2,spawn:X2,goal:j2,pause:K2,parts:Y2},Z2=2,Q2="NPC 02 • PALM",$2=[1.47,.006,2.16,-.32],tM=[2.7,-6.1],eM=4.1,nM={},iM=1,sM={id:Z2,title:Q2,spawn:$2,goal:tM,pause:eM,parts:nM,sharedWith:iM},rM=3,oM="NPC 03 • IRIS",aM=[-.35,.006,-1.4,.22],lM=[-2.35,5.65],cM=1.65,hM={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},uM={id:rM,title:oM,spawn:aM,goal:lM,pause:cM,parts:hM},fM=4,dM="NPC 04 • MALI",pM=[2.63,.006,-2.65,-.65],mM=[.78,4.85],gM=3.25,vM={},xM=3,MM={id:fM,title:dM,spawn:pM,goal:mM,pause:gM,parts:vM,sharedWith:xM},yM=5,_M="NPC 05 • KAI",SM=[-2.72,.009,-4.9,.39],bM=[-1.5,5.4],AM=1.2,wM={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},EM={id:yM,title:_M,spawn:SM,goal:bM,pause:AM,parts:wM},TM=6,RM="NPC 06 • LIN",CM=[1.33,.009,-6.3,-.28],PM=[2.7,3.7],UM=2.8,IM={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},LM={id:TM,title:RM,spawn:CM,goal:PM,pause:UM,parts:IM};class gr extends Me{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new on;const i=this,s=e.color!==void 0?new Pt(e.color):new Pt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||gr.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Ii,h=new U,f=new U,d=new U,m=new Yt,v=new U(0,0,-1),x=new te,p=new U,S=new U,A=new te,y=new Yt,_=this.camera,E=new Hi(r,o,{samples:c,type:_s}),C=new Mi({name:l.name!==void 0?l.name:"unspecified",uniforms:Cf.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=E.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=y,this.material=C,this.onBeforeRender=function(P,g,M){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),m.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),m.extractRotation(M.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(d),S.subVectors(f,v),S.reflect(h).negate(),S.add(f),_.position.copy(p),_.up.set(0,1,0),_.up.applyMatrix4(m),_.up.reflect(h),_.lookAt(S),_.far=M.far,_.updateMatrixWorld(),_.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(_.projectionMatrix),y.multiply(_.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(_.matrixWorldInverse),x.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const R=_.projectionMatrix;A.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],A.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],A.z=-1,A.w=(1+R.elements[10])/R.elements[14],x.multiplyScalar(2/x.dot(A)),R.elements[2]=x.x,R.elements[6]=x.y,R.elements[10]=x.z+1-a,R.elements[14]=x.w,i.visible=!1;const L=P.getRenderTarget(),N=P.xr.enabled,V=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(E),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(g,_),P.xr.enabled=N,P.shadowMap.autoUpdate=V,P.setRenderTarget(L);const O=M.viewport;O!==void 0&&P.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}}gr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const DM="data:image/jpeg;base64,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",NM="data:image/jpeg;base64,/9j//gAQTGF2YzYxLjE5LjEwMQD/2wBDAAgGBgcGBwgICAgICAkJCQoKCgkJCQkKCgoKCgoMDAwKCgoKCgoKDAwMDA0ODQ0NDA0ODg8PDxISEREVFRUZGR//xADKAAABBQEBAAAAAAAAAAAAAAAFBgQCAQMABwEAAgMBAQEAAAAAAAAAAAAABAIFAQMABgcQAAIBAwIDBAQJBQsKBgMBAAIBAwAEESEFBjESYVFBE3EUgSKRsVJyQsGhMhWT0yOCB+GjkhZDsjNi0lREs8PRU4MlJJTj8EYX4tTENGPCVWQRAAEDAQUEBQgIBQMDBQEAAAEAAhEDElEhBDFB8GEFodGBE3EiYhRSwbHSkZLC8dMyQuEG4qIVgnLyw7KTYxYjcyRTM4P/wAARCACsAOYDARIAAhIAAxIA/9oADAMBAAIRAxEAPwBBWEjBGGF7+Hnx93Ontz9laAPTyo0pSUrRCYBbKOF80vTio1ypcuW5+riGI0ZH8p4SXsWXntzWFMqAXQmC6uq5XQuAVhXpVVyuFa5dXVS5crAlWlWoDXBb06YxlUrIIUENbdPZWOCK7oHf9VSrG5Z9Na9DVDQie5G/2q1wJuWfTU8UNC3dSTLgo1LFDEJ3thMFwVVdZlccE4CsFXirpSUpxTQrC5KpJV0qlUJhirVWqu0lK4BOArrqtUFQCZdXVa5cuKqrrlypdK5VMVVLiVyqQq6XTgY8qllLaC6FchYdLpz5TppSzK5cm2HWpLFOHJVypZ4qVMXKoWgCsBVipV0rtFwVwqSq65UrAXBdV1cpVcK1VXTSqCqEytVy51crkhanKzkWTXzX8aqR/fXofxqmBVBCVcCE1Zsx2oSh761xW2qsKNC4KPSqmlVLemySrhK8wFEYsuth9wgHDZG0IpJtkTeEkll5rMAqcy+Ua4CT2QePFdMIKvXFJpcdB+nBZlC0uVet8L8EbZHthX299DbETYmZRBbA8462mOTJYbT5aKoKYXc0pg1bLHRE4xM6XnZojw5A5HMtzclugi/bN4Fy8lt7Q55BDKHqJDl5wsvGXjXHozRnfLu0tr2eLa5CK3A35U/T0N9ofS0fJvDqx5RAQ1IOaB5V+wI4ugSlNMkkJrNw9ewSOPMJNY5EfjqtPLocc0shMzmmI3zblky/T71TtDlhONqZ4ePnISnzCszQ9DfhQNbm1OjqPfw8woqpyyjUHlN6XfEjMPC+9SjkbYMeD80Vnt1SdDQ3G+BYG7uBXZLJ/aqT9Fp0zBeOnrUc7mFV20/MdSgKn7yyrDBbHa/7pSLv2vk6hmy36Lj/ALiNrhHe1zig/Lr+zQkN53KPRXtz+Vk/tVJtZR9bocov0+px+Y6lFn96ZPbh/wBT7lSJ/aOROrWH+x33iKScKbz/AKuH8r/6aG/jW5l/jbj8of8AaqX7ujsdPz61FDmTxs6f4VGn96ZD1uir9ypEfs3l/qM+g77xOj4Z3sP5GJ+iUW/gxTN7puJaO9uvy0n9qpXuKbto6etRX9UeNAfpfwqNZ+8Mo44Hof8AdKXZ+0sg38jPoOH+4ti2XcQaRqMG+WWXx9NM3cXJPLuJ36ZZH8ZOjMxy11SzZMRNxu85BHm1bez8K7J8/wAvXwH1+P8A2xci6fIcrSMtAHha+NE3wrvaBGo4WL1/pRVNFul+v8XcvGmHKePjoTMMNHA76eKWvVNfXfTwuUpl6ZrjDfXwuWtCoaAgb6+N6lJs24RPBnbDz5yN8vmi6yd3Mb96SR+kzfxuhDmmDc9S45WnvPWj6XI8xUGH1fjVU+b5luhjsZ8C1DadzJe7HCfaEjfxinWSnnWozzh82U19dYVeYMbsn5/CrqcvpP1+t8SIH7ezDdXAfQ+8Wf8AW8363RT+BbfhG9f3I2u9YqKvr1f4y8/5iT/TWH9UoXn5P+Bd/RstcP5vjT/0aoDHeN/k+8Wf9XzG3H6HwLntu6jztiD537ma53V0X3rq6L0zn/prv6pSG7vhXDk9ATjr/l8aJHIartKgP0PvFm3nldv5elvwKA2t4WcjDnwXmYb9PuvFcpZRefNlz2nn461ZzGkR/q+Fc3l1Jgge34lbuQZkdn+H3izfzrMu4fQ+BEI+Gt8nS8m2jmb+jHMDfwEwrODedzt2vJvbqPHJjKSxTenUXaHod8KV2Spbz1oPNZGrlvxiPo8LnG9Vms1UzUWz7uFwFyK23A3E02P93lH8+aBeGf8AWPFVBxfxHHy3W5fzhhP7TjJ/bXem07/f1Iepy9j4h0RwJ+so51Qq30wE+XAPEsY59RRfNnhf2ddRD9ovEkWjvkfzre2+qJURaLk9OlYaBvql71Zlk6Yqv4pcQBz2u6foQv4idc/2n8R9YgM4GRPAiFpCZE+wUGaVhPilqvbSEudZ7JWnfhvHfwT0Mk6uYHs48Rcg+6bTum3Fm6sLmAXyIwwPw0c3bf8AiC/th/E5kEDNZh8mKMyTWq90X2aZTohkkwoOnzsPqQwWuMxs4sTNqAgE4D5qeyvIqNl3eOu2O43PSTradg5TcawLL3V2V6CcFjSJs4qOGK0qNDXEDfBY1KtSVSUBWqVXXKlysK6tLNWllVCYBdUsUyWVQCeFSqYjTKpSJ4WM2crHbWko4xTgpQ5CVsI7fYmrtmO32JuFoZfRpW7Xs1zuUwwW8eXp1H/Jgn8p+Gnw1t3gCDdac6yoJ9cMxjf5KLrd5UEBvSEmBsDWPcItcIRRNt9iSzXq0/4PwLYFLKKuL6QfdWR6yJJ/dTz0RrxdFv5hTpDEx8z9UqLzeR76mJOP6jiFP8uDc1UG0bdbneFyieW5g5RxbqXxtjQE3G9Jzb9u2nhqxLdt0kzdmkra1xk0m1oMZYyWmWT0DvpEbpuM+53B3FwTOQyZNt6LuEV4IVol3VP5XmxqthuA2nGYx4BRmQy3cU4mftPE3o393cndmaRpUTrtw1DqZ/M7hepKrmHVKYZp8r/BOt04kvt1LEshRwJJBbiT6FhvVr6RdroITqSzNQVS03TJvmFgV5zkPKavLaLmPOJs+rsLzsc71lPBSkLNZ5ppCSUrJG1Oqq65VKrVWrVcqaUkrmhO0K6unlJK5NC5VdPKWUqYhXXVxVTKoLgrqq5cmldKurxVLlUroVVLprlyYKwuq8UpXFWqldUkNUuVrhiuq8Vy5cuVVfKuSkrloKchWLqUUUk5IYw6ybS5pJZ8SbwkkubqnDBD183TpNJLsfVg3jbBWaPynL3Zh0HAX4cfOFy1RcqN7FdbJtdyyvRK8NAX6aMOqOI9EIwA2hMs5ychJDj3cvFaTZMFRTcxUzVS1ZsgcQdR4C5Qmbqd00GN8FNc25MA1rWuta4wRtb5xTjZOD7vfCw8W4adZSCXUKxnKFik8+Czjvaq934sub6P1a2zaWq5xibM5dPvTSt9RN92ccudSddxDMN8QtmuLmARHbxXjWZ9z3WWjxx/hR2W5AadRznVJ0ws64Ef/YU+3M9g4XTi2pjfXYvolkPLECX3ve5ZyuQadtIuQnq68s/L182+yXYeDbvEXL1bWBq9By3MtbTk+3HE8ELToupAiZ7P1W9xdzXcjlnkZm3nxSXzR5L2UxjjkuDQt9I9+aj8lyqhlGARaOMmXDafON6knFSdfmHeiy3DceaFFG0nWaJ7NtNhcXXlSyHLgOrQmP8ANeazGCR74Eopz5QrZLsUMotuVlbW7J24GAKToHJE/o55lnNPKHbUtIsLalTQtKtEq3lZykaFvYVJVr008pAUgamcICiA5pxBCUhIQEjItEIptt+hUyzcUhIQecrNpAY74cFmxxSu27gk1H63vE8dhaiPUSZipMduUxH7X2U5ICxe1zo2cUT3jN5XnBzAvxaMd72pGziySwuVKDfbvY244dqt5HFHznkMsyvVZ6XhpenHzVW4eL1H9w8HXoHWpysdIx19i7JvL6cv192JuS/3viHaOCbB21mIncte5AL6n1Nf0twWcpPn3vwVeFz3RzmRySFIZPJETbZPvbbeXUwabrVqEU90qBpsbZwMz7FplqApMAG+J4lPN23e53W5kurmRySyPLf0V3CA8kK5JUMIs0NB2rY4pKOTp0zajHt60YFzNvxqNIMFZCvVWuq6rVdouCsBdVqqKolWrAXVdcuXAJohUquqVqwrCtVyrlS5crq6tVK5cuVSSrlRK6FcrkOa1SriUsqoVyqQ1KrlUuhWF2KrqVXKpcArV4qk8uuJXaqiFcEnALWKEpH2Ue4f2i63pvyEEUEb6ZLmYkMQP5KfMpH4CqS0hPSWGpYBx7bpuQlfMilrvpwKH5rl6vd6dLb28UKG0zp4vkK5v0Lm6Xf4rsfBw9FtGtyvmmimk6egHz0SZfALXpoh1UNEkpTSaWmcZ7IWtLPNc4Dru/xUTkKFR7pdgR4bQbikYtinhh9Zv36jbE2hcgvzZS8BjieCy+91lue53e73R3V5J5spPTTAgvAQDkKSwtOfjUZm+bubhRHlfZ6zIvRVLl1IOL9vb4esvb5KhTqtLnHsg4YkYwQhKFY06YYMY6ybllPKi/Rwx+Tb8ul+8cmH96Unpl/JFJKsG6ByeQ9Jd31X8Q9sj8rgNlym4GxS+YzrqLWhnG7heCoqSZlWsVGqpsDBgmWjq762Lj7vYAshgp5qlXSuTQulSxmuF1dqUpCqJVqSHHLTtVaKrJSFJ3YT6J5aJW6knCYmQiOvR0PXmsZfKoQAyAx+UsL00jxIhWTHFI2ljKyq5xlL8WHz6iqmufPa6nyojY8H7xuaUkcQx2+vVPIXSKwsvCay9PHlWbGQsc1nBQgDX7OBR4fpghcnncvWk2rsIdOMjDAIKcwAuf7tFTt7Ha8gPReXKJ/pW2QRl/VXJtcu6iX+QJKhBUr5yQTAHBp6rkaJds6UY1zGQQJ+Y600g2+7uV5h4tYRess2ixjOi8cemruLue5JlKZF2eC9C5Kja3MqbIDfKJ8Rde1Xl8iynrrfjjr5yxZlS4+VhvwKapWc83b+CUW28S2WwwEO3Wg3F0XO7ufuj4PygT6scnq1l0mKqg6pVxcLPyN9yPwGxRvMOWtqPww+fC9yMIvxT3ctzu93l868nkmPwTf6MMvOI417orsVMVVBy4DVRdDlNOl49vHzipMhcbxyqiWa0auahu77vTanqbECarXyJcZ8qR+gCf2JN1IuCmRkDv8A6lAAWdsoP02kNXYbTDsOhY1q4pFzimXpikXxjUJCmjy90YD3fEjpQQz2XdpUk3WXfCs64Rmk+5b3J9owSNfDioQhbV6bqZgjpHBSAxVZUsrgFjp7Dxvi5dWjtrofvWtyPpjx8boUlYVqoZv+i1a1SOX5XWrCW4x/jxvcFFKpKOd8ref+B+7Wjigjnae89SDaxS45Jm/V6WfGqrb1K+Q9Ts7jHfgVp36lRYcg/TKe89SiiyFMjkmY2t6WfGsKonKP8iX8OJfGdHoRmep7z8KhC1TTuS5jY3pZ8akqjEruUmIWcxNY5dLWvbnFFrAZ6mdnv+FQsI6pyjMsBcWwBxZ8a1p/Fw9xBKsjs18/Qon/AJytlg/NUzH69Sj1nVD2Ejb2JoK0zRuLhHiN4/3TeL9TP2i2P21qVh6TTv8Af1LRCkv3hB8OlD/E/iJC3+E3f8EPrNVss25mnvPUikHaf4/JAOl4zR3hzhuTdb6WK9uAsoYE3MJpjJheCIkgT+c/RWkrBtS2HEbIRlqFE5ipVpvpwJm16oiAElyNskAJmT5CKZE/QlrXonEF1w/wiistihjm3DC6rrSUYst9TM3lFJjTpFpJYzV1aopiSY7P0UBmMjmc3UEvmntbDBOA2zIxC9BRompv48UuRqOYLTvl89oSUj2KeygG63O4GzjNNx2yXXcyY8BFPCzpz5UzknkupClnM5pSeWZkyfszol2KiMxzi0bFEW42/hu2OYjqHLaFKyQ2+RLuPnKRyeSEuLpwjwGupDkM7NVDoYHgOpPh3ecIXDbM7eH6K6mUgrXRE20PPXoQtvx5UOboXI5a0TUODvtF8KWLROAgLfONp1BZs4eJ4IK0e1TWfFt+lt1DqrmtwjVMFlTy7aZwwHb1rYFSdRzVAQmVWUylUc1StcuUqrNVCtcrAUs03anlkQRCRZ7qrRLUqd22V0pqeXOYqNYNTPQJvFyc5oqGzjZoSuiO6JjlW9vzz3Ga6kHtWeyqcQNTCjHZnNZolmWFs4WsWNjaPxgXFMxpdCP7vL5Ge8qWf7H+yb01sLSfcbgLeBZJvGfAdeZPwSp6cl3O+gICtoX/ACUEciFrvM2IkTxo9EqIzGcp0IEyTsxF3A3rJn7ZqsirWdJuhvh+Wp4IN2XLgTMRwn2pM3zrJOhtOrOs+RU4XsSritOG+HkITy/il8IoiihS8uN45E+rCee1kvk0m4LaeHrctvLGiBiuoCHOfHVU9OoamMQtTSayLJ7I6153M5epWfAGnhcOIuRtXN0i7WOwn2J3xFxHf7xiLrdvaPlbRPAvHgZDhnz5PTsoUQdOj8O/NZvyzKjrThpprdwKcOO1LyvJdzMm763ErVnMcuHCD0Pu/wAU3xU8jyyvhq2U2sPkhaUvKMKZY3BVRqNqNluz2lZeNadPo+FU0FEikVosnVAFHFbINNaGsrZzCFoSsDVCxSrboVYwnLJWsrA1JWTVakHKqC6LKuqYjtQ9arEb+xMC4jvNPICG1xn+h8+POfDATisdlCa9DU5tajT5dbVCheFpftdxnvazneLWD/i4L1thPZN73aQekr+48fpk+fz2dM6lv6pGwdgA+oopebp/taiwyX9lk+yovSHBO7feN0tlgL+6XokY8+wcKmqHNFZnOGud+HAXIIoXl+VbkWhrDgPbavLr0TKcHuF3M+qS6uTb5vzB+sHisMNUlWkHppUrR53VoNhrP5h7WG9RUythvroPu3Fwu/8ASvX0pYVYvlQhyDDp7fiRam//ACPMn8v/AA+7UNBuU5LqaX+kkkkw84kJmvgPqVY0F/Tm3+/4kbjf0KaH7izW9j7tQ8QtfXLtPS5kHsSjx/MrHNBjlwv6P4kcJvUz/wCSZkbs+7ULKMbTcyXN2Kvd0uIYlqyUiAspadJoHh5oP1UC7IWdu/0lICVLnnVas0tJw2iGj6guURK9Ji3izga6OIdwSX/+4fj8ivNU6jDlTv8AapKFpWdbMrIFerDxPZP/AMRX/wDzgfmK8r0qM9FO5/VSUKrIuHyTWl6pJxLZMWv4xXy9F4l9owp/bXldR7cuRv8AqpCEtgHYE4clq7bhUjI3udx1E23/AMbLq37KRWaGggYCERCTuhtWtpLNWHB65XuP9tK/83SNrBtpu2Pkti2VowpA9LP1HhH+/fv0v5ukbWYK07tbarMVEsvUuEV/jv36X83SPFUkpi2FpCUPlLD1XhH++fv0v5ukjjsqgVwThUCld6pwp/eT/Kyfm6Sgjnwq5VaLQYpNUrPVOFP7wf5WX83SVQVa4FaQFlCVXqnCn94P8rL+bpL+XXLlu0BY6JWQw8KQl1eeb/2sv5ukmhxTspsfg7Tt9iSUXSqmg60zB249qFa6F6Ta8S7RaRKG33S5twFrApeYC70hK3LSvOaKp06FCe7p2Z18px/5TehS5Y5/I1OYuLn1onzBsi4tuRbXlLe94/3SC4NWF5HPbtLpc1rHnlhp4QZ15aUiPbWmZqmPJ8npu4IZ4tKFpft+nQJ8q12Ef7hU0QdSvQbX9om83bUZhZYFM2lBJqh16WlOuf8A2qRu0k/WC1/kZf5jrNumK1jCFF1eVd5GMRwn6yknYJZf+Y90WUe37eQvmLCb65GvspA5JUjiCNEyiGchE/i/l/jUyxKi933b9wk8ybZLDOf5IpYW/SxLH2Ul+p0rHWDICtNlKBosLZOMereeB962aYSrj3ThZpebw0s98e4z5+0V8dJdSOjPSSbh09SEiVF5vKVz+F09jcNLypa1KW1vufAyX6TYrsH2XJn/APIGkT5lEvrTtHyKHsSvPjLZkD/R1qcOC9AV9+z+XnZbhB6JJl/NuCrz/qrbvRvKx7pQfo+Z3sdambWK9CGLgGRN+df6Y0Mpi555ZTpAIsc61JD1zKUKCfSrNPlfVUvXeJEidfYh5W7Hmqf+ZwwnrbbtIu4rgcfY1Sd5C865vMX6EfOn8Cy7h2/2qZ9Mpeb8qnWmkVt5j8KKWm4cKwmurZr+QcrKK9934NK9Aa4xk7/JedGT5k8/jbG0TTx/kChamXcGzv71IZrMgsgFmPmPvF71GPbEw8Ph/dpUBxTwkMYjDw4kh5dUkWfb97Ptr0Ta4dv+iwylI0m+U2T4jjcvM16/dHysNxwQ3MaBzB383jwSVLbktUs0rh4x4fjXu8NW8nYcsX1wnW5qgJajC8QGx2ytqOcDyLOO54ILLZb0aDrH68TekBNChzSpveItsuGRR8MWAJ//AJSzj9WIV8CVd6SzeepebzGQzdslr4AiTZZcL3r0uWo1Ko093Hiq5dzJuDS5wPZx/wC2UjSHFKOSY9wDzItjtLWIGiImufSm8e8gymlrjnXqGVQ4ryNGu7KPk1bZusgbDt8q9E1co9jSerrU7lWekHyhI4keyztSXdOtxkti6CgjUTfUzFIkk208LPgtUseFezCHyVU1qQccJ6yLgvKOEGFI88o08vXDWe31WXk3ppWaOilwUYqJU81HNcqK5VjcrzVVysYq1UqadclVLUU0wKoFSzXJVlC0sK5VKVbWcFxuFzHa2sJzzyF0gALOX2vwXe3pWa07o6lMMVh3xAMDSOnsWSpeXHBG28P2RT7/ALkldscx2FoQs0TXuiTfvNPTJLpFd7rNUQXAwtzghBmrTmAjWdtw8EiIY2ZKju0btsdmWZ9mGchk6h67qfGjysisA13pprsriReh+7edvuRdqyLSxzTiS1rNMZ6L0MOFxrWlJf8AFOxXAtDwxYJ+DdxMv8mgdaEidUO+g9ov6PaiqTrYwWOXcQYkiPDjwSYpzNu1gbeNlswXyRuLz85Wxk6DBRVfJZ59Qmm6BhhFMxgNpcpCmwxK3y+baxkHfE+asKcxbns3V72xhj+rf3S+qpTygof0LmFPFzp7KQ9xWfdkor01h09vUm6FvSj1pufCw4I9muBa8Q3GQl8EotOpU1EFlKNVxh31eKCqUyxpcd8VH8zzlbMDu2jDxb5p2gXIJ6vN8h0ppd64YPUrC8FeOJYSf81UY2sN/sTV6FhoIGJnbxC1fmqdOJOumuzsXlncmzFV9qSAP8Noj1gksSY6NYdP9yv9nm/+hBdxpc+sQLv+TJTd83f7FHBlcTZbrxavZ06rYkY/Nbftw5XK0Xtr+UfJj8Y/M/1ZvCH5q4/JLLOecPRZ9Xx3CqQ70Hf9EB/8gfljtYmlpCl3V+XVPwjpq9SebU/+KXaEi/eyrfafUHdRD6zOpDkQD12hdPSWhN9Ehv7ucac6PlBNr1drelvUoKrKNzzKYbNLH53i9MJE+ql2ew8G503q6H0wF9cFGqqQt6oNjohefzWcqtIER9HhwSBw+6lruXD3Dsdujs97Zm3jEsWF8KAMeNdKCzeYNAw3HouvBXpO9A2dqjOWVO+PlnAcPG6EiXlUTu9rlylao7kUuo5BhmEB78kQIcDpl58aNBQuUrOqAlwu9vAKUbVnZ2qOzvMKVCuKVJ1rWcCI8kEag+9DMrOrxUBcLimch/pRJDHF0F7+WSImeekUOFjKy80cE1PFSL6zRuepRdSrb1VFdLl0pduct9vgqzXlpG+nXGnY8p69+mlOGp0W/MAY7+5R+qdORHbg/HzDz/BDH100U4JCHgx8z2vT6qtoVgp6tW2d+pYOMJkuqnEMPWaSfP8A78cViqe4M1TJm0u8NkFYoTdKew2J35DHbQnPJplrQB+cX3fZmuMIV2Ya/TD59SQygc/nTkXhjmzO2Y2A3OvQQF7qpbbpwnY7DaDc7rf24Fj3bOAn5srz91ZSJrxeEku+iDCis/UqMgNHSMdL1LMy5qARv0p+QcxpVqgY7ybW3E2YDzsbjKS20Ws243gwwMFj+klP7kIvxLtfgudN73ejnHyoYxtbVfdgj8eSzIXMm8VtnM/ToNEGZ4EaR5pvQWX5S6r5VR0XCAR0OF21O/k1dzC6Olt/+am8zz9lAAMp96SILrVmIIOhpm/YvRZb7hbhUBkjuo92u+nRgQSG3hJ94xa5xlZVeTM06k8rYzFImZ+d58LkRl6LaLYA9/HiV82zuRzmXzIjT/8An6ovcb16bNZo5l9oiJ2TOwC4XJScScY7hxEfTOxC1AsxWsXuAPcya1N0mW6BHK6JdPxfEpUBYZDOV6DT5Uk6myy88CliFZvqdUPOlpUxTaGjZ1rRbOrGo4uccd7gsCiNtbW7iTMTZdWXhiK6e5c3ntdZwkXJOlOCezK2tCDihS5Gp7Paxs1JHbRxl5f+u6pOp/KSYrK8cJ9lDpIpOjVaUEbRdHUpKll53/VTdAU+6c4m7YbyvP1s+2g0g7fHZ/ab0xQ55UX27h7dNx96O3UMC1K5nfRH0+LDRs8d2lZspEjBHty59aOyfaj+9D3Hf2LzdP8AcWUp1LJxJ/z2D/20OCDOnN+CXN+ilNabnt/C8xHYjHul6IsfWblfoID59UUfT7xLvrmZawLTjrvsKvMFxYGWvZtBXpgUmVzFPMsJAsxG044ngLlVlwJeS2/ru6TBs1gtXJcvE8i+THC11J6aM8Z8E6E7rve47xJ519dyXMi5ZwIBnwjjHAivQvTVHMZdmFm2eBcEI1zWiLPTC1BxWPhgnX49DtzKPZYvVYsMXdFl3M39dHzDPdzpPt1Ivr0HUnNGpjHysMfBRdpGVTRLIbqdfxXoOVrNOcplJJIUshPJGZMjJ95E8tv002J5pHjyjjKfVZtohhv38U5ctXIqxrKBd0rWymaYMpQVp5lZ1kQDs6VrZWoOMpJU+qoUqaytLZCzmVPNUNIYuTEJ7ZKSYU0T73VpVlEEcExC1aVmHK8k+2tQizisy2dcVuKaI7xCudiBergyqIWVqMkiF5fLCSy237ftrBojBHMyT3Nc71Yu2nxRBeAo+vXFPDfZwWQRs3ypWjbWO3h1XUoQp6YEROX9Yk2I+xN47qBc4AwQgqr3OqlobpxG0Sju/aNfb1KCqV3n8Ps6kD2yH1e+tpSaQjKJF2JU+l3rbp5wt7e0QuUxjG4MjRPP0iDOBxy6llpeGaL7tt3vSsYcZXoW13O8hjrVrhERjtGMqEyNStTeScfo3FYzX0inIPWQ6VjLw2vbjRe10P3YlZyFPiEjVw2k2bFJPAiMaJJIca5JFR+VbTMk7PHHVBtYRo6OxE56k9ph2Py4IjM1e/1G+HAIot52a2TclrcX5I1hTz+VBpn3vJjSJp+CIk8c0s0ipr1yP3nmuzeWpveHDZ43DitQFHU6b3gNBgYzgEWPJCObxxRuO8fopZAithaY21sJRQrp+77iIsta6vvpMFM26xpUGCZMTF/Wt4CDoZAU6xM72T5yMtJ6cwqmMQSTGgBMifJLn8FdZGxO0BaudBIWGKdqcpM4zp3Ub2+SXbLfy4lEMhpM5ugSkHP0BIk0lyzprhVVlawntpAEIgAxLJC17uFnsfbTsykmnk80iMx5kTy3msiE7gnJVEohFs0wA5twf4fapLDL+ml15DGkySxrl/BT/ettv99uCub7d7ApXjx6YwFchjjHAr7X315LmHNXPhlFpe47NPVOpapGlkqLXWrOPi7rXrsjy2jRbae60bocIxI2OKiGGr3Qp2/w8BtMrcf2h3e2Wqstpiigtx+7LKHVK8/T97TL7yTdBf4oZ571tr/XL+3QPKaGakPe4eAs3OGuHuU+KuEK+fZLJV/KtY+FTzOIQpyh2mej2oVebjcbhMU9zKc0hfSMmb9GX4dlFXwphY/GNs/h/wDVp3MDtTCRtSFD5fLMoPDmYcMbjeTepj0PfcoBmjv8Vl471tY+3/rKtQ2eKz71B2pRfoe+5QKji4ZiXPftsfYsfXPWsG7pSNqShBhtRRy1nf8AVA6PLhq2/wD7e3+n3P8A3NPBuSmpCHwO1ENy4O2N/FAlSkDhrbRaZ8QbdnK0ZQ40aeMetZ15c6cA3JBVKGLZ0KL9EbfJ8D1ppsm3Xm4mlBbkQJ+9O/diDHPJY1aWuFS3W/W0dsrODcuHYokmhhhspOlZ8fd3B6+PvZoimwlZekluzf5LzfNuZMyLSCMe3zfNN6I5n+16edeHOqWuFkjY26qLlklw3sYC7iZ7hdL6CS6E/wCavaydDL7i2XbpihG12G/QCAqWTbDy+lYeWrt696xRmDAgHVe83/ReOq1q/NKg8qy0ea06jwadWr2FHk7cgIiZ8Rp/e69Y7lv91umQ8xhDr+jFdKL57yyePDLfOtrf9o5RChLYeHix8myMfjkKtnZ0jDf3KNOWe7b0DrUTkf2vQb5b32j4OF42VV6QYDRBTtPNWjSpSj+00fpcO7E/RBj/APV0XUzZv3+SHblnbfcOtZsYKIDW4b8ZWkpKSbeaTeU6VUn7SrMlg+FtjNdziH64arv99wuOVO/2qw9VJuSFMWLw6ObjxfY3jPo4X2OLP0hU4mvQ4zjXwKiaT7avK0+7OO+q0tLFxMaJP41xTqPc9t62UuzQPuUd1dAs+Geojys0WzLuO461J0s3TA06T1LS0FFZmlmDHdmL8G8L03QUXHd+H8Lq2F5/q38uP8m6EbkXnb0D4kf6eBoR9EnqUl6QLt/kvLVsnzF2jgOykhPQ6MFuXDpjptFxGXcG5EA5/WhfwqgDknDb0DrRxz4P5m/QfPvXrBVBXlqWX5jTaQTPH/0UGY0UGfasdX4dcoPB/iAtrsbcOaialIsRear03gR7eHBeqtgoLlxqM/8A2HhiPO9XsQ+KIjawm6KXUUUOSDbr23EB6ic854XUsi+hxwk0XZ4PKqOsl2i4OgyMUa82RK1zLmuZAHSbwnFrtPXroTWG0PvFq8LRa61gPEV9FaO2tyhsoieScQH5hvCz1SuXra05ZwqErZg0iBZmeMRpwKV9BznlxPuu8VHZjN93pvpwVPoB7YJ3+aIXFvYWsS885UecqODocndgvM0TzzS8FzoJcX+3GxJxXNwbgJSlLcIV6w5CakjQxdXloOldBk22udZszLy7SO0XeCLFKEVy7MNqVBbGBm/DB1wxlYU2CmIW5blIGY4cQxvUWEcAy5f9dDl+1ugfrBisCl87XPx1KszRbSi/XsPgo8Ohb80pMqVRYOAnYccG3pAns89xjqZIk86kSbeuNddOXjQ1spHjm6R4FsuiJ17BCt2KqnSA3/VbNKKbXeo90scpClcRp6+DNd+KvaNlujnjuJBcUcZiQ5xkmmsaVWqrRcArKlxHrul4OqEZ5ML9Z044hjXrvX9KWNGT7yZEm/sq10rnxsSoC48046FXKpVK4lNvLVOCHpWqpwqCVO6nZErbbR8pyS+KXSvbzfwVhb3HlSPq1B6P/T7KdpXBsrNdqE8kvJoC0w0vB1M4PMt48MZCSwzEtC7njRpvx0rSUuisFUEN9clOeWTOGbz8NaeqdD1eviq4lVKtUmChAdUKT9FOwgZJvHJZfozil7ll3v61ziKZbO2U/pD7+gdSHfUa0T1rBQ51xSmsNjmuV5cIuSRjnpEW9H391cKQu6f1R2WDKmuHz4rfvnnb0DqXnM5zunQnGI8eHmG9JtRDnHSvgpS7nwyO1Qs7q8jjleGEEY+ZJzT9/wB4eldvvUG2gDs6f1R9eiKYBB3+a9Gcw5v5ugdS8vyjnbeY1zSaC4H83lANhrnbabZmL8EFisjk5AnR+w33are3CKXZLWYxz1S+dKmbfi0+rHw0AaAu3+aLp1GiZ7NV6gZmfzx/b+i8vzDlufrvHcushszhSMyBH4nCIgpPSWvlPBDj2UpJt/2KRdL4di9Kvpw/yYa+3lQgocN/mj+8adF6n0jzp7I9i85yjl+dyr39+63asxhTEQHT+Em8JNjb9XIVSlst84cAuqfYJjfZut18WMUGyhfv0rd77l6kOICp9QODWx+Gcb5Sd9Ua+gqV1xxFwWQtBw/uQF4EN/49vUb+ylbQG/2qhVeNrfonrTd6VkklFH0TRY099UYV7w7McSHbd4EikHqJbjbdCx44dsy+1+yrdlgd/wBVZrHHSPD2rdr3nQx2BKzVNNzjJ3lwK1wboluf4RGU3lx7rHdi1qc1vPAbL7zL3ITHTXQW8qhu7CcFVVc7aZ7AlzOze5BQsyLkte6lptdzwSUSK7/G4J9E+goJQf8AWEvKHn3Y0rOdQqqEg4QhjUSNaSkgrGX5D+CvQmfAr1d1vmfmW/5l1YKytngm70hI8EaCV5nNaSjn3HXoM9twHM21f74PZ5UBf5mtSSsTWsjfqWgqyup5WrVEsbroZbjfqQvNWHfSz3LhXZ4rWK4tL+9k6yaxdR24e705ziJDjXC1rYIIZnfcJ7QO3oUQa1VmZbTreTrH4T+SfyzwSK6HRArX3yAMmxzyXgvF1IkxosGOJCmCVmzHFM0DqblEdK0LilWlpUMFOGA5zGMCjRFy8yWOIOWdZJSAB9rVNykTdXaVLoN8K5U50waFsCbES/RmMg+8KLHUORbWcPHJ5rF4riZXLgJjhPSqVlJK9esm+9vL+F5dctaQMTpnFIVHrMvvNup4rhTCsFUrWRZxpWnUA/e0VVZhWSlhOFUI5xmtQmg8C1pVypgTjBG7G42yyj6vJGSXLy9Or2Z0S9FCExN+6tXVFcVbRCsYo9Jv8j0iiSXaWfqVNIdquTDq6owT+VIC+HJKlKtcU0LHcbia6lCSYED8tJJfJy38bdKKz4SjlgcxbnZdXNgiZdP1Uq5xSQtmslJiGNyEhVGb3a1aJl6wEnd0r/tUpdCW0ny2XNUkabniiRQfTbaB93hemu6wxQ2saKQesReB0T9mFr7aHEkRZNt+mtGPVNC7PZQ0WsDj+KeiOJQlWo+oRaMxpgPYh2ep0/6Q7K3YVmEO5uy5OQmaT5U89xd1auKzlZQtIUI28Voul8qaUspLKaISgtYrCG1lj3VXtldIU44Faouv3lgWfmikiXPKWO+gAxih00oJmY7xwDh4GeHgrIhw32LDnHK69JjS03+re29yJr1XuDgTOmwcEprzjMxidrtdsNnCAoBkfS5Swkm20seH7tJhDmpKnWsaIJpK8UP2w/M1rVV5sjZDccOFSdi9es5ZZZiZTSFIfyibbq2s6Ua7MF+u/QhGkoHJcroZEEMAtYeUAWxrstEaFHLGpNUUDKyalATKq6t9FkuAVhWqnhVrKzamLkpWeK0arTBKdFdpUFcK98fSvjpzt8YnPHn5Y/HSucsXrZmoSyQE63kercrru8zC9CS0o7Lbx3C3W5NPrthlkERIkJksY8zXqx2CQ1TnwsHaJnhzjCIy3lVXzsj3FJmCzmuJQjhApTMkKCJER5bwl0inzdaw39xJYshPyBRB+jhSAXnLyTX6Qn2kTeKY1uO/yQ8YqjlKwbPd4f5Nv8V6Nzj6O8eH/JFZ9mPaTjC/lgDrSbgG4ErkcrPvxgMgh+tIuTzh0nDupXzbL5zJ/GVEuBImVdNeIyvMmVcz3Jp2Y1NonVhdpZ9qKFGnTqhzRBOuJ2DiUXKUQbIRceOS6kWV6cPWgbvJu9L0ZT+FPNYd0524RYC9Ozm+WybA1rPDyn38WG9eZc90aold7jPNhM30rvfL0N4xrrQ53kpySEvLj8zQhCONDhAl7qYvp72xw861hSoga79KIAT80qNz+Y76LPCZ/K1uvk3XLFSudzuZQCIp5Sjj6ukOt9K6vvPHbjxpgfOnY2FbVRIuhUVbkzWdXCtdKVTRVQ1UK00pVqq5UpVlMCuC7qxUwSdUuVrlSfVW4pLwrlypcsRwnqJP2U56niqXKwuWLKJYzGS9lSJ9eM99cuTBcFKKSNEmKYtdlTQCvCqK5MFS0Kbxyva6aXgLproTBNKVP4N2GHQgEv4X1PH2UJtQR886OsnBMVs1yzalFJuYXcfSMaj9Dz8OipgIDGXSPLFY2VoQjvSXOZZ318EKCpers1W8beKoLl1klaAlN/VmlTznTSqWRYVu0lCpR6c06ugWKuUqHLSFrW0TGGQU3l1g1humXIdcF//Z",FM="data:image/jpeg;base64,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",be=new Uf,wt=new on(70,1,.045,155),Je=new y2({antialias:!0});document.body.append(Je.domElement);const Te=matchMedia("(pointer: coarse)").matches,ah=Je.extensions.has("EXT_color_buffer_float")||Je.extensions.has("EXT_color_buffer_half_float");Je.shadowMap.enabled=!0;Je.shadowMap.type=uf;Je.toneMapping=ff;Je.toneMappingExposure=1.08;let $e=!1;function lh(){const n=Te&&innerHeight>innerWidth;n!==$e&&($e=n,kn());const t=$e?innerHeight:innerWidth,e=$e?innerWidth:innerHeight;Te&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:$e?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",$e));const i=Math.min(devicePixelRatio,2,Math.sqrt((Te?14e5:4147200)/(innerWidth*innerHeight)));Je.setPixelRatio(i),Je.setSize(t,e),wt.aspect=t/e,wt.updateProjectionMatrix()}be.fog=null;be.add(new zf(16773624,13350619,1.54));const An=new Bf(11913983,1.62);An.castShadow=!0;An.shadow.mapSize.setScalar(Te?1024:2048);Object.assign(An.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});An.shadow.camera.updateProjectionMatrix();An.shadow.bias=-22e-5;An.shadow.normalBias=.028;An.shadow.autoUpdate=!1;be.add(An,An.target);let Gu=1/0;function Xf(n){const t=Math.round(n/6)*6;Gu!==t&&(Gu=t,An.position.set(8,28,t+13),An.target.position.set(0,0,t),An.shadow.needsUpdate=!0)}Xf(6);function Ce(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new cm(i);return s.colorSpace=Le,s}const OM=document.querySelector("#loading"),jf=document.querySelector("#stage"),zM=document.querySelector("#meter"),BM=document.querySelector("#percent"),ch=!Te&&Je.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,Kf=ch?"8K":"4K",Yf=[];let On=!1;const ha=[J2,sM,uM,MM,EM,LM,G2,N2,qf],Ua={};function Jf(n,t){if(n==="harpy")return Fc.parts[t].map(i=>i[0]);const e=ha[n-1].sharedWith||n;return ha[e-1].parts[t].map(i=>i[0])}for(const n of[...ha,Fc])for(const[t,e]of Object.entries(n.parts))if(t!==(ch?"skin":"ultra"))for(const[i,s,r]of e)Ua[i]=[s,r];const hh=Object.keys(Ua),Wu=hh.reduce((n,t)=>n+Ua[t][0],0);let El=0,Tl=0;function ua(n,t){zM.value=n,BM.textContent=n+"%",jf.textContent=t}const Zf=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),kM=Zf.then(async n=>{const t=new Map;if(n)try{for(const e of await n.keys()){const i=new URL(e.url);i.pathname.endsWith(".dat")&&t.set(i.searchParams.get("v"),e)}}catch{}return t});async function VM(n){const[t,e]=Ua[n],i="./"+n+"?v="+e,s=await Zf;let r=await s?.match(i).catch(()=>null);const o=(await kM).get(e);!r&&o&&(r=await s.match(o).catch(()=>null));let a=r&&await r.text();if(a?.length===t){if(Tl++,o)try{await s.put(i,new Response(a)),await s.delete(o)}catch{}}else{if(r=await fetch(i,{cache:"no-cache"}),!r.ok)throw Error(n+" "+r.status);if(a=await r.text(),a.length!==t)throw Error("Incomplete "+n);s&&await s.put(i,new Response(a)).catch(()=>{})}return El+=t,ua(Math.floor(El/Wu*90),(Tl===0?"Downloading assets":Tl===hh.length?"Loaded from cache":"Loading assets")+" · "+Kf+" · "+(El/1e6).toFixed(1)+" / "+(Wu/1e6).toFixed(1)+" MB"),a}const fa=new Map(hh.map(n=>[n,VM(n)]));async function Ho(n,t=3){const e=Jf(t,n);return(await Promise.all(e.map(i=>fa.get(i)))).join("")}function Gi(n,t=1,e=1){let i,s;Yf.push(new Promise((o,a)=>{i=o,s=a}));const r=new nh().load(n,i,void 0,s);return r.colorSpace=Le,r.wrapS=r.wrapT=ia,r.repeat.set(t,e),r.anisotropy=4,r}const Qr=new Dn,HM=new Ss;let zi=new Map;const ze=new me;let Qf,xe=new me;function G(n,t,e,i,s,r,o,a=!1){ze.position.set(n,t,e),ze.scale.set(i,s,r),ze.updateMatrix(),zi.has(a)||zi.set(a,[]),zi.get(a).push([ze.matrix.clone().premultiply(xe.matrix),o])}function Kt(n,t,e,i,s,r,o=0){const a=new Me(HM,new fe({map:r,side:Ke}));return a.position.set(n,t,e),a.scale.set(i,s,1),a.rotation.x=o,o===0&&t>1&&r!==Qf&&(a.layers.enable(1),a.material.color.multiplyScalar(t>3?1.38:.92)),xe.add(a),a}be.add(xe);let Rl=671;function lr(){return Rl=1664525*Rl+1013904223>>>0,Rl/4294967296}const Wi=Ce(1024,1024,n=>{n.fillStyle="#47404e",n.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let i=-1;i<16;i++){const s=64*i+32*(e%2),r=e*32,o=92+Math.floor(lr()*14);n.fillStyle="rgb("+o+","+(o-6)+","+(o+9)+")",n.fillRect(s+1,r+1,63,31),n.fillStyle="#ffffff28",n.fillRect(s+1,r+1,62,1),n.fillStyle="#130c232b",n.fillRect(s+1,r+31,63,1)}const t=n.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const i=(lr()-.5)*24;for(let s=0;s<3;s++)t.data[e+s]+=i}n.putImageData(t,0,0)});Wi.wrapS=Wi.wrapT=gs;Wi.repeat.set(2,19.2);Wi.anisotropy=8;const $f=Kt(0,0,-36,10,96,Wi,-Math.PI/2);$f.material=new oe({map:Wi,bumpMap:Wi,bumpScale:.009,specular:4207432,shininess:14});const td=Kt(0,.001,-36,10,96,Gi(FM,2,16),-Math.PI/2);Object.assign(td.material,{transparent:!0,opacity:.17,depthWrite:!1});td.renderOrder=-2;$f.receiveShadow=!0;const GM={name:"PaverReflection",uniforms:{...gr.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
  uniform mat4 textureMatrix;
  varying vec4 projected;
  varying vec2 pavement;
  varying vec3 eye;
  void main(){
   projected=textureMatrix*vec4(position,1.);
   pavement=uv*vec2(2.,19.2);
   eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`
  uniform sampler2D blocks;
  uniform sampler2D tDiffuse;
  varying vec4 projected;
  varying vec2 pavement;
  varying vec3 eye;
  void main(){
   float d=length(eye);
   vec2 p=projected.xy/projected.w;
   float grain=texture2D(blocks,pavement).r;
   float joint=smoothstep(.047,.11,grain);
   float noise=texture2D(blocks,pavement.yx*.43).g;
   p+=vec2(noise-.09,grain-.13)*vec2(.067,.24);
   vec2 dy=vec2(0.,.004+.009*joint);
   vec2 dx=vec2(.004,0.);
   vec3 light=texture2D(tDiffuse,p).rgb*.24;
   light+=(texture2D(tDiffuse,p+dy).rgb+texture2D(tDiffuse,p-dy).rgb)*.20;
   light+=(texture2D(tDiffuse,p+dx+dy*2.).rgb+texture2D(tDiffuse,p-dx-dy*2.).rgb)*.12;
   light+=(texture2D(tDiffuse,p+dx).rgb+texture2D(tDiffuse,p-dx).rgb)*.06;
   float fresnel=pow(1.-clamp(eye.y/max(d,.01),0.,1.),2.);
   float mask=(.012+.068*fresnel)*joint*(1.-smoothstep(9.,29.,d));
   gl_FragColor=vec4(min(max(light-.16,vec3(0.)),vec3(2.4))*mask,1.);
   #include <colorspace_fragment>
  }`},Bn=new gr(new Ss(10,96),{textureWidth:Te?320:576,textureHeight:Te?224:384,shader:GM,multisample:0,clipBias:2e-4});Bn.position.set(0,.003,-36);Bn.rotation.x=-Math.PI/2;Bn.material.uniforms.blocks.value=Wi;Object.assign(Bn.material,{transparent:!0,depthWrite:!1,blending:ki});Bn.renderOrder=-1;ah||(Bn.getRenderTarget().texture.type=zn);Bn.camera.layers.set(1);be.add(Bn);const WM=Bn.onBeforeRender,qu=new U(0,-100,0),Xu=new Vi;let ju=0;Bn.onBeforeRender=function(...n){wt.position.distanceToSquared(qu)<1e-5&&Xu.angleTo(wt.quaternion)<.001&&ju===wt.aspect||(WM.apply(this,n),qu.copy(wt.position),Xu.copy(wt.quaternion),ju=wt.aspect)};const qM=Ce(256,256,n=>{n.fillStyle="#302d37",n.beginPath(),n.arc(128,128,126,0,Math.PI*2),n.fill(),n.strokeStyle="#827c87",n.lineWidth=3;for(let t of[102,118,124])n.beginPath(),n.arc(128,128,t,0,Math.PI*2),n.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(n.fillStyle="#605a63",n.fillRect(124+t,125+e,9,5))});for(let n=0;n<6;n++){const t=Kt(n%2?2.6:-1.6,.006,-n*13,.83,.83,qM,-Math.PI/2);t.material.alphaTest=.5}const XM=Ce(16,512,n=>{const t=n.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),n.fillStyle=t,n.fillRect(0,0,16,512)});be.background=XM;const Ia=Ce(256,256,n=>{const t=n.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),n.fillStyle=t,n.fillRect(0,0,256,256)});Qf=Ia;function hs(n,t,e,i,s,r,o=!1){const a=Kt(n,t,e,i,s,Ia,o?-Math.PI/2:0);Object.assign(a.material,{transparent:!0,depthWrite:!1,fog:!1,blending:ki,opacity:o?.052:.026}),a.material.color.set(r)}const ed=new ar(.5,40);function Ys(n,t,e,i,s,r){const o=new fe({color:0,alphaMap:Ia,transparent:!0,opacity:r,depthWrite:!1,blending:us,toneMapped:!1,fog:!1}),a=new Me(ed,o);a.position.set(n,t,e),a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.renderOrder=1,xe.add(a)}for(let n=0;n<10;n++)for(const t of[-4.18,4.18])Ys(t,.008,4-n*8,1.15,10,.46);const jM=new bs(.21,14,10),nd=new fe({color:16730419});nd.color.multiplyScalar(3.6);const KM=new fe({color:16758585}),YM=new Si(.1,.1,.06,12);for(const n of[-18,-39,-58]){const t=[];for(let i=-5;i<=5;i++){const s=5.47+.045*i*i;if(t.push(new U(i,s,n)),i%2!==0)continue;const r=new Me(jM,nd);r.layers.enable(1),r.position.set(i,s-.28,n),r.scale.y=1.26,be.add(r);for(const o of[-.53,-.03]){const a=new Me(YM,KM);a.position.set(i,s+o,n),be.add(a)}hs(i,s-.29,n+.01,1.52,1.52,"#ff5019")}const e=new ao(new Ea(t),28,.014,5);be.add(new Me(e,new fe({color:1380122})))}const Qs=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],Yo=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function Bi(n,t,e=0){return Ce(768,256,i=>{const s=i.createLinearGradient(0,0,0,256);if(s.addColorStop(0,"#393046"),s.addColorStop(.6,"#100e20"),s.addColorStop(1,"#211527"),i.fillStyle=s,i.fillRect(0,0,768,256),i.shadowColor=i.strokeStyle=t,i.lineWidth=5,i.shadowBlur=8,e%3===0&&i.strokeRect(10,10,748,236),e%3===1)for(let r=0;r<28;r++)for(const o of[13,243])i.fillStyle="#fff3cd",i.fillRect(16+r*27,o-4,8,8);i.textAlign="center",i.fillStyle=e%3===2?t:"white",i.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let r=0;r<3;r++)i.fillText(n,384,164,700);i.fillStyle="#fff3ea",i.font="bold 29px sans-serif",i.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function JM(n,t){return Ce(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(n,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const ZM=Gi(NM,3,1),QM=Gi(DM,2,1),$M=Gi("data:image/jpeg;base64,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"),ty=Gi("data:image/jpeg;base64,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"),Ee=[],ey=Ce(512,512,n=>{n.fillStyle="#110e24",n.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const i=Qs[Math.floor(lr()*Qs.length)];n.shadowBlur=7,n.shadowColor=i,n.strokeStyle=i,n.lineWidth=2,n.strokeRect(t+3,e+3,58,58),n.fillStyle=i+"42",n.fillRect(t+4,e+4,56,56)}}),yi=Ce(512,512,n=>{n.fillStyle="#231624",n.fillRect(0,0,512,512);for(let t=0;t<22;t++)n.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],n.fillRect(0,t*24,512,23),n.fillStyle="#1d1725",n.fillRect(lr()*512,t*24,2,24)});yi.wrapS=yi.wrapT=gs;yi.repeat.set(2,2);const rn=new Ca(16764074,0,8,1.7);be.add(rn);const id=[],ny=new Pt(16770008),Gr=Array.from({length:4},()=>{const n=new Ca(16777215,0,7,1.7);return be.add(n),n}),se=new Lm(16764566,0,7,1.13,.68,1.65);se.castShadow=!Te;se.shadow.mapSize.setScalar(512);se.shadow.normalBias=.017;se.shadow.bias=-45e-5;se.shadow.camera.near=.18;se.shadow.autoUpdate=!1;se.position.set(0,3,0);se.shadow.needsUpdate=!0;let Ku=null;be.add(se,se.target);function iy(n,t,e){Xf(n.z);const i=Math.floor((4-n.z)/8);for(let r=0;r<4;r++){const o=Gr[r],a=(i+Math.floor(r/2))*2+r%2,l=Ee[a];if(!l){o.intensity=0;continue}const c=1-Vt.smoothstep(Math.abs(n.z-l.z),3.6,8);o.position.set(3.92*l.side,1.58,l.z),o.color.set(l.name==="XS"?"#ff1336":l.name==="WOOD BALL"?"#54c6ff":l.color),o.intensity=c*9.5,o.color.lerp(ny,.19)}const s=e>0&&t;if(se.intensity=s?16*Vt.smoothstep(e,0,2):0,s){se.position.set(t.side*10.58,3.08,t.z+.62);const r=t.club?Math.sin(he*.93+t.z)*1.48:0;se.target.position.set(t.side*9.12,.3,t.z+r),!Te&&(t!==Ku||t.club)&&(se.shadow.needsUpdate=!0),se.color.set(t.club?15059199:16764309)}Ku=s?t:null,Bn.visible=e<2.5}function sy(){const t=new Uint8Array(1048576);let e=12917;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=[8,32,128,256].map(a=>({size:a,values:Float32Array.from({length:a*a},i)}));function r({size:a,values:l},c,u){const h=c*a/512,f=u*a/512,d=h|0,m=f|0,v=(p,S)=>l[p%a+a*(S%a)],x=Vt.lerp;return x(x(v(d,m),v(d+1,m),h-d),x(v(d,m+1),v(d+1,m+1),h-d),f-m)}for(let a=0;a<512;a++)for(let l=0;l<512;l++){const c=Math.min(l,a,511-l,511-a),u=Math.min(l,512-l)<Math.min(a,512-a)?a:l,h=r(s[2],l,a)*.65+r(s[3],l,a)*.35;let f=161+29*r(s[0],l,a)+20*r(s[1],l,a)+32*h+13*i();f-=Math.max(0,.38-h)*130,f-=72*Math.exp(-(((c-24)/3)**2))+35*Math.exp(-c/11),c>=15&&c<=17&&u%15<10&&(f=255);const d=(l+a*512)*4;t[d]=t[d+1]=t[d+2]=Math.min(255,f),t[d+3]=255}const o=new pr(t,512,512);return o.colorSpace=Le,o.generateMipmaps=!0,o.minFilter=$n,o.magFilter=Mn,o.anisotropy=4,o.needsUpdate=!0,o}const Yu=sy(),Jn=new _n({map:Yu,bumpMap:Yu,bumpScale:.0025,roughness:.47}),Cl=new _n({map:yi,roughness:.39}),fi=new _n({metalness:.42,roughness:.25}),Oe=new oh(1,1,1,2,.105),Ue=new Si(.5,.5,1,20),$r=[];function uh(n){const t=new Map;function e(s,r,o,a,l,c,u,h){t.has(s)||t.set(s,[]),ze.position.set(r,o,a),ze.scale.set(l,c,u),ze.updateMatrix(),t.get(s).push([ze.matrix.clone(),h])}function i(){for(const[s,r]of t){const o=new or(s===fi?Ue:Oe,s,r.length);r.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,new Pt(l))}),o.receiveShadow=!0,n.add(o)}}return{place:e,finish:i}}const pe=-3.41,sd=9.4;function da(n){const t=Vt.clamp((n-sd)/.36,0,20),e=Vt.clamp((n-24.1)/.35,0,3);return .19-t*.18+e*.14}function fh(n,t){return t>27.45||n<-3.52||n>3.5?!1:t<17.15?n>=1.81&&n<=3.15:!(t>24.91&&t<26.15&&Math.abs(n)<1.62||Math.abs(t-26.23)<.42&&Math.abs(Math.abs(n)-.67)<.4||n<-2.46&&t>18.25&&t<23.52||Math.abs(n)>2.06&&t>23.82)}const ry=["Roulette","Blackjack","Slots","Baccarat","High Low","Three Card","Lucky 7","Wheel"],wn=2.48,to=40,ss=(n,t)=>({x:wn+t*Math.sin(n),d:to-t*Math.cos(n)}),pa=ry.map((n,t)=>{const[e,i]=[[-3.65,33.4],[3.65,33.4],[-8,38],[8,38],[-7,45],[7,45],[-3.4,49],[3.4,49]][t];return{x:wn+e,d:i,name:n,i:t}}),dh=[],rd=[],od=[],rs=[];function ad(n,t){return t<17.25?fh(n,t):t<28.5?Math.abs(n-wn)<1.24:Math.abs(n-wn)>12.68||t>54.44||Math.hypot(n-wn,t-to)<4.41?!1:!rd.some(e=>Math.hypot(n-e.x,t-e.d)<.83)&&!pa.some(e=>Math.hypot(n-e.x,t-e.d)<1.48)&&!od.some(e=>Math.hypot(n-e.x,t-e.d)<.49)&&!dh.some(e=>Math.abs(n-e.x)<.71&&Math.abs(t-e.d)<.73)}function oy(n){const t=pe,e=wn,i=to,s=15183201,r=3282459,o=1642262,{place:a,finish:l}=uh(n),c=(g,M,b,R,L,N)=>a(fi,g,t+M,-b,2*R,L,2*R,N),u=(g,M,b,R=.022)=>{const L=It(n,new Fn(g,R,6,96),new fe({color:b}),e,t+M,-i);L.rotation.x=Math.PI/2},h=(g,M=1,b=1)=>Gi("./assets/nova/"+g+".webp",M,b),f=h("carpet",10,10),d=h("marble",2,11),m=h("amber",14,1),v=["blue","ruby","plum"].map(g=>h(g)),x=new oe({map:yi,color:8471081,shininess:49,specular:14792842}),p=Ce(1024,180,g=>{g.fillStyle="#241213",g.fillRect(0,0,1024,180),g.fillStyle="#ffdf98",g.textAlign="center",g.font="600 112px sans-serif",g.fillText("N O V A",512,130),g.strokeStyle="#ffcb71",g.lineWidth=4;for(const M of[-1,1])for(let b=0;b<4;b++)g.beginPath(),g.moveTo(512+M*250,140),g.lineTo(512+M*(302+b*34),42+b*16),g.lineTo(512+M*500,42+b*16),g.stroke()});G(e,t-.095,-22.5,3.3,.19,12,r),G(e,t+3.46,-22.55,3.3,.19,11.86,o);for(const g of[-1,1]){G(e+g*1.57,t+1.7,-22.5,.14,3.4,11.88,r);for(let M=0;M<8;M++)G(e+g*1.48,t+1.72,-17.4-M*1.42,.035,3.32,.035,s,!0),G(e+g*1.43,t+1.79,-17.4-M*1.42,.12,.62,.13,16767124,!0);G(e+g*7.38,t+2.88,-28.13,11.72,5.85,.21,r),G(e+g*13.27,t+2.89,-41.48,.22,5.85,26.87,r)}G(e,t+4.62,-28.12,3.08,2.44,.2,r),Kt(e,t+2.51,-28.28,2.74,.56,Bi("EXIT ↑","#ffdd88",2)).rotation.y=Math.PI,G(e,t+2.88,-54.94,26.6,5.86,.22,o),G(e,t-.1,-41.5,26.6,.2,27,r),G(e,t+5.91,-41.5,26.6,.2,27,4399652),Kt(e,t+.008,-41.5,26.5,26.86,f,-Math.PI/2);const S=Kt(e,t+.019,-26.39,2.91,19.53,d,-Math.PI/2);S.material=new oe({map:d,specular:13346955,shininess:49,emissive:6374967,emissiveMap:d});for(const g of[-1,1])G(e+g*1.44,t+.022,-26.42,.04,.01,19.46,s,!0);for(let g=0;g<15;g++)G(e,t+.021,-17.32-g*1.28,2.83,.006,.012,11242610);for(let g=-3;g<=3;g++){const M=e+g*4.1,b=41.5+g*4.1;G(M,t+5.68,-41.5,.24,.24,26.6,r),G(M+.13,t+5.74,-41.5,.033,.028,26.6,16764291,!0),G(e,t+5.66,-b,26.4,.23,.23,r),G(e,t+5.74,-b-.13,26.4,.025,.035,16764291,!0)}for(const g of[-1,1])for(const M of[29.6,35.2,42.1,48.6,53.7]){const b=e+9.48*g;rd.push({x:b,d:M}),It(n,Ue,x,b,t+2.84,-M).scale.set(.82,5.66,.82);for(const R of[.19,.37,4.95,5.15,5.4])c(b,R,M,R>5?.6:.48,.11,s);G(b-g*.43,t+2.26,-M,.14,.72,.25,16763512,!0)}const A=(g,M,b,R)=>It(n,new Si(g,g,b,96,1,!0),R,e,t+M,-i);c(e,.64,i,2.89,1.28,r),c(e,1.3,i,2.92,.07,s),c(e,1.36,i,2.91,.07,5253705),A(4.01,.54,.97,new fe({map:m}));const y=It(n,new $c(3.64,4.13,96),new oe({map:d,color:3809316,specular:16762010,shininess:39,side:Ke}),e,t+1.11,-i);y.rotation.x=-Math.PI/2,A(4.13,1.07,.083,x);for(const g of[.09,.19,.98,1.035])u(4.017,g,16763492);u(2.93,1.35,16759422);for(let g=0;g<88;g++){const{x:M,d:b}=ss(g*Math.PI/44,2.99),R=[3438932,12805906,8724763,16044181][g%4];c(M,1.075,b,.049,.225,R),c(M,1.225,b,.023,.105,R),c(M,1.074,b,.051,.084,16770737)}for(const[g,M]of[[4.41,4.81],[3.55,4.49],[2.68,4.21],[1.69,3.99]]){A(g,M,.22,x);for(const b of[-.117,.117])u(g,M+b,16764534,.033);for(let b=0;b<Math.ceil(g*53);b++){const R=ss(b*Math.PI*2/Math.ceil(g*53),g-.07),L=.22+.24*(.5+.5*Math.sin(b*2.37));G(R.x,t+M-.12-L/2,-R.d,.043,L,.043,[16763528,16775144,11364667,16769459][b%4],!0)}}A(4.39,5.29,.74,new fe({map:p,side:Ke})).material.map.repeat.set(5,1),p.wrapS=gs,p.offset.x=.5,u(4.4,5.66,16768146);for(let g=0;g<24;g++){const{x:M,d:b}=ss(g*Math.PI/12,4.49);c(M,4.56,b,.115,.24,o),G(M,t+4.436,-b,.135,.018,.135,[16746685,9471741,16767634][g%3],!0)}function _(g,M,b,R=.76){od.push({x:g,d:M}),c(g,.055,M,.285,.095,s),c(g,R*.5,M,.052,R,s),c(g,R-.093,M,.305,.065,s),c(g,R-.025,M,.313,.12,9444665);const L=It(n,Oe,Jn.clone(),g-.273*Math.sin(b),t+R+.247,-M-.273*Math.cos(b));L.material.color.set(7868717),L.scale.set(.56,.48,.105),L.rotation.y=b}for(let g=0;g<28;g++){if(g===0||g===1||g===27||g%7===0)continue;const M=g*Math.PI/14,{x:b,d:R}=ss(M,4.79);_(b,R,M+Math.PI),g%3!==0?rs.push({x:b,d:R,yaw:M+Math.PI,kind:"seated"}):$r.push({sofa:!1,x:5+R,z:Ee[7].z+b,top:t+.795,yaw:M+Math.PI,angle:0,range:1.12,nova:!0})}function E(g,M,b,R){const L=Math.sin(b),N=Math.cos(b);dh.push({x:g,d:M,i:2,name:"Slots"});const V=(z,Q,nt,ht,Tt,Ot,zt,Bt=!1)=>{G(g+L*nt+N*z,t+Q,-M+N*nt-L*z,Math.abs(N)<.1?Ot:ht,Tt,Math.abs(N)<.1?ht:Ot,zt,Bt)};V(0,1.24,0,1.01,2.48,.69,o),V(0,.88,.39,1,.17,.39,5318969),V(0,.98,.51,.94,.025,.117,s,!0);for(let z=0;z<5;z++)V((z-2)*.152,1.005,.49,.094,.025,.092,[14489415,2444027,16764226][z%3],!0);for(const z of[-.47,.47])V(z,1.74,.35,.027,1.51,.032,[5544959,16719972,12544767][R%3],!0);V(0,2.49,0,1.02,.055,.69,s),V(0,2.57,0,.19,.12,.12,16746542,!0),Kt(g+L*.352,t+1.735,-M+N*.352,.897,1.49,v[R%3]).rotation.y=b;const O=g+L*1.02,X=M-N*1.02;_(O,X,b+Math.PI,.65),R%3===1&&rs.push({x:O,d:X,yaw:b+Math.PI,kind:"seated"})}for(const g of[-1,1])for(let M=0;M<19;M++)E(e+g*12.55,30+M*1.24,-g*Math.PI/2,M+(g+1));for(let g=0;g<18;g++)E(e+(g-8.5)*1.19,54.26,0,g);const C=Ce(768,768,g=>{g.fillStyle="#075344",g.fillRect(0,0,768,768),g.strokeStyle="#eec77b",g.lineWidth=4,g.beginPath(),g.arc(384,384,346,0,7),g.stroke(),g.fillStyle="#ffd88b",g.textAlign="center",g.font="bold 59px serif",g.fillText("N O V A",384,350);for(let M=-2;M<=2;M++)g.strokeRect(346+118*M,456-15*M*M,77,117)}),P=Ce(512,512,g=>{for(let M=0;M<37;M++){const b=M*2*Math.PI/37;g.save(),g.translate(256,256),g.rotate(b),g.fillStyle=M===0?"#006944":M%2?"#b70e26":"#141019",g.fillRect(-19,-255,38,120),g.fillStyle="white",g.font="bold 23px serif",g.textAlign="center",g.fillText(String(M),0,-211),g.restore()}});for(const{x:g,d:M,name:b,i:R}of pa){c(g,.1,M,.77,.17,r),c(g,.46,M,.42,.78,s),c(g,.87,M,1.21,.21,r),c(g,.98,M,1.205,.034,s);const L=It(n,new ar(1.17,48),new fe({map:C}),g,t+1.002,-M);L.rotation.x=-Math.PI/2;const N=It(n,new Fn(1.19,.07,8,48),Jn.clone(),g,t+.99,-M);N.material.color.set(4464679),N.rotation.x=Math.PI/2;for(let O=0;O<15;O++){const X=O*.138-1,z=g+.94*Math.sin(X),Q=M+.94*Math.cos(X),nt=.04+O%5*.027;c(z,1.006+nt/2,Q,.051,nt,[15541059,1651302,16771532,3252834][O%4]),c(z,1.01+nt,Q,.031,.007,16768407)}if(R===0||R===7){c(g,1.08,M,.626,.14,r),c(g,1.16,M,.607,.025,s);const O=It(n,new ar(.58,60),new fe({map:P}),g,t+1.18,-M);O.rotation.x=-Math.PI/2,c(g,1.185,M,.32,.035,r),c(g,1.31,M,.054,.29,s),c(g,1.44,M,.16,.031,s)}else if(R===2){G(g,t+1.45,-M,.42,.88,1.04,o);for(let O=-1;O<=1;O++)Kt(g+.217,t+1.46,-M+O*.318,.308,.84,v[O+1]).rotation.y=Math.PI/2}else for(let O=0;O<4;O++)G(g-.315+O*.21,t+1.01,-M,.18,.012,.29,16774115),c(g-.315+O*.21,1.02,M,.039,.008,O%2?1381653:13439540);const V=Ce(512,112,O=>{O.fillStyle="#27151a",O.fillRect(0,0,512,112),O.strokeStyle="#ffc968",O.strokeRect(4,4,504,104),O.fillStyle="#ffe09a",O.textAlign="center",O.font="bold 54px serif",O.fillText(b.toUpperCase(),256,76,478)});Kt(g,t+1.2,-M+.78,.91,.201,V),rs.push({x:g,d:M+1.56,yaw:0,kind:"dealer"});for(const O of[-1.62,1.62,-.78,.78]){const X=g+1.68*Math.sin(O),z=M-1.68*Math.cos(O);_(X,z,O+Math.PI,.57),O!==.78&&rs.push({x:X,d:z,yaw:O+Math.PI,kind:"player"})}}for(let g=0;g<6;g++){const M=(g+.5)*Math.PI/3;rs.push({...ss(M,3.37),yaw:M,kind:"staff"})}for(let g=0;g<18;g++){const M=g*2.4,b=ss(M,6.3+g%4*.67);Math.abs(b.x-e)>1.5&&ad(b.x,b.d)&&!pa.some(R=>Math.hypot(R.x-b.x,R.d-b.d)<2.38)&&rs.push({...b,yaw:M+1.1,kind:"guest"})}if(l(),!Te){n.traverse(M=>{M.isMesh&&M.layers.enable(2)});const g=new gr(new Ss(2.8,18.7),{textureWidth:512,textureHeight:320,color:10066329,multisample:0});ah||(g.getRenderTarget().texture.type=zn),g.camera.layers.set(2),g.rotation.x=-Math.PI/2,g.position.set(e,t+.027,-26.78),Object.assign(g.material,{transparent:!0,opacity:.24,depthWrite:!1}),g.material.fragmentShader=g.material.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","gl_FragColor = vec4( blendOverlay( base.rgb, color ), 0.23 );"),n.add(g)}}const ph=[[1.66,19],[2.18,21.35],[1.52,23.3]];function ay(n,t){return t<17.15?fh(n,t):Math.abs(n)>3.48||t>27.46||n<-1.63&&t>18.1&&t<23.7||t>23.82&&Math.abs(n)>2.14||t>24.98&&t<26.97&&Math.abs(Math.abs(n)-1.06)<.86?!1:!ph.some(([e,i])=>Math.abs(n-e)<1.07&&Math.abs(t-i)<.65)}function ly(n,t){const e=pe,i=1058122,s=13472326,r=10621755,{place:o,finish:a}=uh(n),l=(f,d,m,v,x,p)=>o(fi,f,e+d,-m,v,x,v,p);for(const f of[-1,1])G(f*3.94,e+2,-22.29,.15,4.1,11.42,i),G(f*3.84,e+3.47,-22.29,.12,1.08,11.4,1249826),G(f*3.81,e+.11,-22.29,.08,.2,11.4,s);for(let f=0;f<9;f++)G(0,e+3.91,-17.25-f*1.25,7.8,.16,.12,1051927);for(let f=0;f<12;f++)for(let d=0;d<18;d++)G((f-5.5)*.65,e+.006,-16.95-d*.621,.645,.014,.616,(f+d)%2?15129546:11893321);G(-2.99,e+.53,-20.9,.73,1.06,5.16,6499868),G(-2.97,e+1.11,-20.9,.97,.12,5.28,3547698);for(let f=0;f<55;f++)l(-2.6,.54,18.41+f*.092,.046,1.03,s);for(const f of[.12,1.04])G(-2.56,e+f,-20.9,.04,.034,5.13,16750634,!0);for(const f of[19.56,22.24]){const d=It(n,new Fn(.9,.036,8,40,Math.PI),ga,-3.55,e+1.99,-f);d.rotation.y=Math.PI/2;for(let m=0;m<3;m++){const v=1.24+m*.46;G(-3.68,e+v,-f,.34,.04,1.82,s),G(-3.5,e+v,-f,.02,.015,1.8,16756306,!0);for(let x=0;x<10;x++){const p=f+(x-4.5)*.166,S=.95+.11*((x+m)%3),A=[4663308,1593653,9781518,2373465][(x+m)%4];l(-3.65,v+.115*S,p,.094,.2*S,A),l(-3.65,v+.25*S,p,.041,.1*S,A),l(-3.65,v+.303*S,p,.045,.023,s),l(-3.65,v+.104*S,p,.097,.083,x%2?16765590:r)}}}Kt(-3.47,e+2,-20.9,.74,.55,Bi("VELVET","#ffbd62",0)).rotation.y=Math.PI/2;function c(f,d,m){l(f,.76,d,.455,.07,s),l(f,.83,d,.45,.115,r);for(const x of[-1,1])for(const p of[-1,1])l(f+x*.135,.38,d+p*.135,.031,.76,s);const v=It(n,mh,ga,f,e+.28,-d);v.scale.setScalar(3.55),v.rotation.x=Math.PI/2,$r.push({sofa:!1,x:5+d,z:t.z+f,top:e+.89,yaw:m,angle:-.52,range:.93})}for(let f=0;f<6;f++)c(-2.04,18.91+f*.79,Math.PI);for(const[f,d]of ph){l(f,.035,d,.55,.05,s),l(f,.54,d,.087,1.06,s),l(f,1.065,d,.87,.05,s),l(f,1.1,d,.86,.04,2168364);for(const m of[-1,1])c(f+m*.65,d,m>0?Math.PI:0)}for(let f=0;f<3;f++){const d=24.1+f*.35;G(0,e+.07+f*.14,-(d+27.9)/2,5.15,.14,27.9-d,3478563),G(0,e+.114+f*.14,-d,5.12,.024,.021,16717622,!0)}const u=new fe({color:16714537});for(let f=0;f<53;f++)l((f-26)*.136,2.16,27.69,.18,3.54,f%2?7343912:4327457);for(const f of[2.36,2.53]){It(n,new Fn(f,.027,8,64,Math.PI),u,0,e+1.34,-27.41);for(const d of[-1,1])G(d*f,e+.88,-27.41,.05,.94,.05,16716842,!0)}Kt(0,e+2.98,-27.34,2.36,.66,Bi("VELVET","#ffae69",2));const h=new oe({color:14541809,envMap:qi,reflectivity:.55,shininess:105});for(const f of[-1,1]){const d=f*1.06;It(n,Ue,h,d,e+2.2,-26).scale.set(.052,3.56,.052),l(d,.44,26,.25,.04,s);for(const m of[19,22,25])l(d,3.68,m,.25,.32,1643813),It(n,Ue,new fe({color:m===25?16748718:16767650}),d,e+3.51,-m).scale.set(.19,.019,.19)}a()}function cy(n,t){if(n.lower.visible)for(const{n:e,x:i,variant:s,rest:r}of n.troupe){const o=t+s*2.4,a=.96*t+.52*Math.sin(o*1.57)+s*Math.PI,l=e.resident,c=e.limbs[1],u=.5+.5*Math.sin(o*2.2);l.rotation.y=a,l.position.set(i-.4*Math.cos(a),pe+.43,-26+.4*Math.sin(a)),e.idleNPC(o);for(let _=0;_<2;_++){const E=e.limbs[_],C=_?.23+.96*u:.08;E.hip.rotation.x=-C*.67,E.knee.rotation.x=C,E.ankle.rotation.x=-C*.33,E.hip.rotation.z=_?.13:-.1-.23*u}const h=e.limbs[0];h.arm.rotation.z=r[0]-.84-.74*Math.sin(o*1.58),h.arm.rotation.x=-.43*Math.cos(o*1.34),h.elbow.rotation.x=-.4;const{arm:f,elbow:d}=c,m=e.reach.clone(),v=f.parent.worldToLocal(n.lower.localToWorld(new U(i,pe+2.12+.105*u,-26))).sub(f.position),x=d.position.length(),p=m.length(),S=Math.min(v.length(),x+p-.001),A=(S*S+x*x-p*p)/(2*S);v.normalize();const y=new U(0,0,-1);y.addScaledVector(v,-y.dot(v)).normalize().multiplyScalar(Math.sqrt(Math.max(0,x*x-A*A))).addScaledVector(v,A),f.quaternion.setFromUnitVectors(d.position.clone().normalize(),y.clone().normalize()),d.quaternion.setFromUnitVectors(m.normalize(),v.multiplyScalar(S).sub(y).normalize().applyQuaternion(f.quaternion.clone().invert()))}}function hy(n){const s=Ce(768,200,h=>{h.fillStyle="#100e21",h.fillRect(0,0,768,200),h.strokeStyle=4479743,h.lineWidth=8,h.strokeRect(6,6,756,188),h.textAlign="center",h.fillStyle="white",h.font="900 81px sans-serif",h.fillText("UNDERGROUND",384,99,698),h.fillStyle=4479743,h.font="bold 45px sans-serif",h.fillText(n.casino?"↓   B1   •   CASINO   ↓":n.velvet?"↓   B1   •   LIVE STAGE   ↓":"↓   B1   •   PARTY   ↓",384,163)});n.casino&&Kt(0,2.49,.15,2.19,.51,Bi("CASINO ↓","#ffcc55",2)),Kt(2.48,2.765,-8.73,2.25,.56,s),Kt(2.46,2.76,-6.24,2.13,.54,s);for(const h of[-1,1]){const f=2.48+h*1.035;G(f,1.46,-8.82,.125,2.6,.16,2234671),G(f,1.46,-8.725,.041,2.54,.025,4479743,!0);for(let d=0;d<7;d++)G(f,1.28,-8.61+d*.142,.033,2.15,.033,9991249);for(const d of[.26,1.18,2.34])G(f,d,-8.25,.055,.068,1.03,11831897);G(f-h*.06,.2,-7.07,.036,.014,3.4,4479743,!0)}G(2.48,.09,-9.13,2.24,.2,.58,4995920),G(2.48,2.85,-8.99,2.2,.71,.24,2234671);const r=new je;n.front.add(r);const o=xe,a=zi;xe=r,zi=new Map;for(let h=0;h<20;h++){const f=.19-(h+1)*.18,d=sd+(h+.5)*.36;G(2.48,f-.12,-d,2.3,.24,.362,h%2?4405588:3419205),G(2.48,f-.014,-d+.171,2.12,.032,.021,h%4?4479743:16713561,!0);for(const m of[-1,1])G(2.48+m*.977,f+.007,-d,.056,.017,.34,4479743,!0),h%3===0&&G(2.48+m*.96,f+.47,-d,.045,.94,.045,12226634)}for(const h of[-1,1]){G(2.48+h*1.14,-.27,-12.96,.14,6.65,8.02,2234671);const f=It(r,Oe,ga,2.48+h*.96,-.71,-13);f.scale.set(.074,.074,8.14),f.rotation.x=-Math.atan(.5);for(let d=0;d<6;d++){const m=9.65+1.24*d;G(2.48+h*1.06,da(m)+1.6,-m,.04,.69,.045,d%2?16713561:4479743,!0)}}const l=It(r,Qr,new th({color:2234671}),2.48,1.2,-13);l.scale.set(2.37,.17,8.81),l.rotation.x=-Math.atan(.5);const c=pe;n.casino||G(0,c-.115,-22.25,8,.23,11.32,2235186),G(-1.32,c+1.98,-16.7,5.36,4,.2,2234671),n.casino||G(0,c+4.11,-22.27,8,.19,11.5,1577763),n.casino||G(0,c+2,-27.98,8.05,4.12,.2,2234671),G(2.48,c+3.54,-16.92,2.31,1.04,.16,2234671);const u=Ce(512,128,h=>{h.fillStyle="#101626",h.fillRect(0,0,512,128),h.textAlign="center",h.fillStyle=4479743,h.font="bold 68px sans-serif",h.fillText("↑  STREET",256,89)});if(Kt(2.48,c+3.48,-17.02,1.94,.62,u).rotation.y=Math.PI,n.casino)oy(r);else if(n.velvet)ly(r,n);else{const h=Kt(0,c+.006,-22.23,7.78,11.2,yi,-Math.PI/2);h.material=new oe({map:yi,shininess:35,specular:7427191}),h.material.color.set(4792376);for(const m of[-1,1]){G(3.94*m,c+2,-22.29,.15,4.1,11.42,2234671);for(let v=0;v<13;v++){const x=17.34+v*.831;G(m*3.82,c+2,-x,.12,3.99,.21,4534603),v%3===0&&G(m*3.73,c+3.54,-x,.13,.048,.14,13505117,!0)}G(m*3.69,c+.09,-22.25,.056,.038,11.24,16713561,!0);for(let v=0;v<3;v++)G(m*2.97,c+.46+v*.91,-25.07,1.06,.9,.94,1183515),Kt(m*2.97,c+.46+v*.91,-24.588,.87,.87,Sd);hs(m*2,c+.028,-23.51,4,5,m>0?16713561:4479743,!0)}for(let m=0;m<3;m++){const v=24.1+m*.35;G(0,c+.07+m*.14,-(v+27.9)/2,5.08,.14,27.9-v,4335417),G(0,c+.11+m*.14,-v,5.05,.028,.016,m===1?16713561:4479743,!0)}Kt(0,c+2.43,-27.84,4.77,1.61,Bi("WOOD BALL   B1",4479743,0));for(let m=0;m<17;m++){const v=.33+Math.abs(Math.sin(m*1.34))*1.53;G((m-8)*.415,c+.45+v/2,-27.87,.2,v,.037,m%3?16713561:4479743,!0)}G(0,c+.925,-25.54,2.68,1.01,.69,1445666),G(0,c+1.442,-25.54,2.78,.074,.77,2364973);for(const m of[.5,1.38])G(0,c+m,-25.18,2.69,.029,.022,16713561,!0);const f=Ce(512,288,m=>{m.fillStyle="#091124",m.fillRect(0,0,512,288);for(let v=0;v<160;v++)for(let x=0;x<2;x++){m.fillStyle=x?"#ff4080":"#36ebff";const p=4+32*Math.abs(Math.sin(v*.93+x)*Math.cos(v*.21));m.fillRect(14+v*3,54+x*86-p,2,p*2)}for(let v=0;v<7;v++)m.fillStyle=v===3?"#368bba":"#607290",m.fillRect(14,191+v*13,280+100*Math.cos(v*3),6);m.fillStyle="#fff",m.font="bold 32px monospace",m.fillText("128",417,260)});for(const m of[-1,1]){const v=.94*m;G(m*1.44,c+1.4,-25.58,.19,.16,.91,2363162),G(m*1.44,c+1.49,-25.58,.035,.02,.91,16711718,!0),G(m*.675,c+1.53,-25.145,1.35,.025,.031,16713013,!0);for(let S=0;S<6;S++)for(let A=0;A<4;A++)G(m*(.27+.05*A),c+1.51,-25.82+.061*S,.038,.02,.043,[16713561,4479743,16749335,1572780][A],!0);G(v,c+1.512,-25.59,.86,.064,.55,526610),It(r,Ue,fi,v,c+1.558,-25.59).scale.set(.325,.036,.325);const p=It(r,mh,new fe({color:m<0?4479743:16713561}),v,c+1.575,-25.59);p.rotation.x=Math.PI/2,p.scale.setScalar(2.47);for(let S=0;S<4;S++)for(let A=0;A<3;A++)G(v+m*(.202+S*.047),c+1.554,-25.78+A*.057,.036,.013,.044,[4479743,16713561,16759368][A],!0);G(v,c+1.63,-25.28,.052,.3,.045,1119004),G(v,c+1.833,-25.29,.56,.33,.035,1316390),Kt(v,c+1.833,-25.312,.536,.303,f).rotation.y=Math.PI;for(let S=0;S<5;S++){const A=m*(.03+S*.043);G(A,c+1.49,-25.6,.014,.016,.34,6710392),G(A,c+1.512,-25.64+.09*Math.cos(S*4),.031,.022,.061,15855342);for(let y=0;y<4;y++)G(A,c+1.5,-25.34-y*.034,.024,.014,.02,y<3?4479743:16713561,!0)}}for(const m of[-1,1])Kt(3.42*m,c+3.14,-20.78,1.2,.81,Bi("DJ",16713561,2)).rotation.y=-m*2.39;G(-.74,c+2.62,-17.02,4.1,.13,.51,2166810),G(-.74,c+2.68,-17.29,4.1,.025,.025,10229313,!0);for(let m=0;m<13;m++)G(-2.72+m*.33,c+3,-17.22,.035,.65,.035,2234671);G(-.74,c+3.32,-17.22,4.1,.045,.05,2234671),G(-3.22,c+.55,-20.88,.86,1.1,4.5,5714246),G(-3.22,c+1.14,-20.88,1,.08,4.64,12817e3),G(-2.773,c+1.02,-20.88,.045,.045,4.5,4479743,!0);for(let m=0;m<3;m++)G(-3.68,c+1.53+m*.52,-20.88,.27,.042,4.51,7872838,!0);n.beams=[];const d=Ce(64,128,m=>{const v=m.createLinearGradient(0,0,0,128);v.addColorStop(0,"#fff"),v.addColorStop(.73,"#ddd"),v.addColorStop(1,"#000"),m.fillStyle=v,m.fillRect(0,0,64,128)});for(let m=0;m<12;m++){const v=m<8?4743167:16715855,x=new je;x.position.set(m<8?(m-3.5)*.91:(m-9.5)*2.12,c+3.97,m<8?-21.28:-19.53),r.add(x),n.beams.push(x);for(const p of[.035,.078,.166])It(x,new Si(p,p*1.55,3.48,12,1,!0),new fe({color:v,map:d,transparent:!0,opacity:p<.04?.54:p<.1?.2:.064,blending:ki,depthWrite:!1}),0,-1.74,0)}}va(r),xe=o,zi=a,n.lower=r}function uy(n,t,e,i,s,r){const o=t%3===0||t===2,a=!o&&t%2===0,l=o?.44:.19,c=[],{place:u,finish:h}=uh(xe),f=o?12669799:a?3639171:12415046,d=n===7,m=n===5,v=n===3||m||d,x={casino:d,underground:v,velvet:m,front:xe,instances:new je,side:s,z:r,name:Yo[t],club:o,pool:a,color:e,obstacles:c};Ee.push(x),be.add(x.instances);function p(y,_,E,C){c.push([y-E/2-.24,y+E/2+.24,_-C/2-.24,_+C/2+.24])}function S(y,_,E,C,P,g,M){G(y,l+_,-E,C,P,g,M),p(y,E,C,g),Ys(y,l+.01,-E,C*1.58,g*1.5,.68)}G(0,l/2,o?-5:-6.5,8,l,o?8.14:5.1,3219762),G(0,3.32,-6.5,8,.3,5,3682379),v?(G(-1.31,1.66,-9.02,5.38,3.32,.2,4798803),G(3.79,1.66,-9.02,.42,3.32,.2,4798803),hy(x)):G(0,1.66,-9.02,8,3.32,.2,4798803);const A=Kt(0,l+.004,-5,7.78,7.88,yi,-Math.PI/2);A.material=new oe({map:yi,specular:4994885,shininess:24}),A.receiveShadow=!0;for(const y of[-1,1]){G(y*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const E of[l+.09,3.03])G(y*3.84,E,-4.48,.044,.036,8.8,e,!0);for(let E=0;E<6;E++)G(y*3.83,1.79,-2-E*1.24,.085,2.45,.09,7229527);p(y*2.63,0,2.7,.4),o&&p(y*2.65,1.15,2.78,.4);const _=o?4.35:3.33;p(y*3.22,_,1.08,2.76),Ys(y*3.22,l+.01,-_,1.68,3.5,.72),u(Cl,y*3.21,l+.14,-_,1,.26,2.72,11964791),u(Jn,y*3.21,l+.31,-_,1.06,.21,2.76,f);for(let E=-1;E<=1;E++){const C=_+E*.87;u(Jn,y*3.11,l+.46,-C,.84,.15,.85,f),u(Jn,y*3.63,l+.8,-C,.23,.88,.86,f);for(const P of[.74,1.04])for(const g of[-.21,.21])u(Jn,y*3.516,l+P,-C+g,.025,.045,.045,5452344);$r.push({sofa:!0,x:s*(5+C),z:r+s*y*3.14,top:l+.535,yaw:s*y>0?Math.PI:0,range:1.98})}for(const E of[-1,1])u(Jn,y*3.2,l+.56,-_+E*1.34,1,.49,.11,f);G(y*2.05,l+.39,-_,.095,.78,.095,13476976),p(y*2.05,_,.79,1.26),u(Cl,y*2.05,l+.8,-_,.79,.075,1.26,16772570),Oy(x,y*2.05,l+.8375,_),G(y*2.05,2.84,-_,.026,.62,.026,5391443),G(y*2.05,2.52,-_,.46,.09,.46,16766358,!0)}if(o){const y=Kt(0,l+.014,-4.22,3.04,4.04,ey,-Math.PI/2);id.push({tile:y,venue:x});for(let _=0;_<6;_++)G(0,3.11,-2.32-_*.88,3.35-_*.19,.036,.046,_%2?e:16766461,!0);S(0,.61,7.32,4.2,1.22,1.14,4272972),G(0,l+1.25,-7.32,4.32,.07,1.24,6374507);for(let _=-8;_<=8;_++){const E=.18+lr()*.72;G(_*.22,l+.13+E/2,-6.73,.13,E,.035,_%2?e:16749275,!0)}for(const _ of[-1,1]){S(_*2.92,1,7.38,1.08,2,1.14,1052183);for(const E of[.56,1.44])Kt(_*2.92,l+E,-6.798,.79,.79,Sd).material.alphaTest=.4;G(_*.74,l+1.32,-7.25,1.03,.1,.62,1512486);for(let E=0;E<6;E++)G(_*(.4+.12*E),l+1.39,-7.14,.05,.03,.16,Qs[E],!0)}Kt(0,2.35,-8.88,4.63,1.43,i)}else{const y=v?-1.23:0,_=v?2.46:0;Kt(y,1.72,-8.9,7.73-_,2.87,ty),S(y,.58,7.12,7.4-_,1.16,.78,5714246),G(y,1.38,-7.12,7.57-_,.1,.98,11835267),G(y,1.27,-6.71,7.42-_,.042,.04,e,!0);const E=v?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:a?[-3,-2,2,3]:[-3,-2,-1,1,2,3];for(const C of E){p(C,5.96,.56,.57),Ys(C,l+.012,-5.96,.94,.82,.72),u(fi,C,l+.038,-5.96,.51,.076,.51,5854305),u(fi,C,l+.39,-5.96,.085,.72,.085,13873290),u(fi,C,l+.24,-6.14,.36,.035,.36,11573632),u(Cl,C,l+.7,-5.96,.54,.09,.52,11897446),u(Jn,C,l+.79,-5.96,.56,.14,.53,f);for(const P of[-.18,.18])u(fi,C+P,l+.89,-5.725,.035,.42,.035,14729102);u(Jn,C,l+1.12,-5.71,.55,.39,.115,f),$r.push({sofa:!1,x:s*10.96,z:r+s*C,top:l+.86,yaw:s*Math.PI/2,angle:Math.PI-Math.sign(C)*.73,range:1.38})}a&&(p(0,4.75,1.34,2.36),Ys(0,l+.01,-4.75,1.93,3.1,.78),vy(x,l))}h()}const cr=1.07,vi=.535,Xe=.019,ld=[-cr,0,cr].flatMap(n=>[-vi,vi].map(t=>({x:n,z:t}))),fy=["White","Red","Yellow","Green","Brown","Blue","Pink","Black"],dy=[16774876,13961761,16764169,33600,9388060,1199831,16742828,1118233],py=dy.map(n=>new oe({color:n,shininess:95,specular:16777215})),cd=new bs(Xe,24,16);function hd(n){const e=new Uint8Array(4194304);let i=701;const s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:2048},s);for(let a=0;a<1024;a++)for(let l=0;l<1024;l++){const c=a+7*Math.sin(l*.008+a*.017)+4*Math.sin(l*.015-a*.013),u=17*Math.sin(c*.12)+9*Math.sin(c*.8)+23*r[(c+1024|0)%2048]+12*s(),h=35*s()+6*Math.sin(l*2.1+a*1.4)+4*Math.sin(a*.09)+3*Math.sin(l*.03+a*.017),f=(a*1024+l)*4;e[f]=n?119+u:17+h*.5,e[f+1]=n?53+u*.59:121+h,e[f+2]=n?26+u*.33:80+h*.72,e[f+3]=255}const o=new pr(e,1024,1024);return o.colorSpace=Le,o.generateMipmaps=!0,o.minFilter=$n,o.magFilter=Mn,o.anisotropy=4,o.needsUpdate=!0,new oe({map:o,bumpMap:o,bumpScale:n?7e-4:.0012,shininess:n?35:4,specular:n?7361862:395527})}const Pl=hd(!1),Ir=hd(!0),Lr=new oe({color:14332534,specular:16772559,shininess:48}),my=new fe({color:525833}),ud=new fe({color:15727317,transparent:!0,opacity:.68}),gy=new fe({color:5393,transparent:!0,opacity:.49,depthWrite:!1}),mh=new Fn(.055,.007,8,32),fd=new ar(1,32);function It(n,t,e,i,s,r){const o=new Me(t,e);return o.position.set(i,s,r),n.add(o),o}function Ul(n,t,e,i,s,r){const o=It(n,fd,t,e,i,s);return o.rotation.x=-Math.PI/2,o.scale.setScalar(r),o}function _c(n,t,e){const i=new lm(new De().setFromPoints(t),e);return n.add(i),i}function vy(n,t){const e=new je;e.position.set(0,t+.92,-4.75),e.rotation.y=Math.PI/2,n.front.add(e);const i=(a,l,c,u,h,f,d)=>It(e,Oe,a,l,c,u).scale.set(h,f,d);i(Ir,0,-.153,0,2.34,.22,1.26),i(Lr,0,-.223,0,2.345,.014,1.265),i(Pl,0,-.04,0,2.21,.08,1.14);for(const a of[-1,1]){for(const l of[-1,1]){for(const[c,u,h,f]of[[-.57,.67,.091,Ir],[-.87,.1,.12,Lr],[-.37,.043,.112,Lr],[-.31,.09,.124,Ir]])It(e,Ue,f,a*.93,c,l*.43).scale.set(h*2,u,h*2);i(Pl,a*.532,.009,l*(vi+.018),.96,.038,.036),i(Ir,a*.545,-.014,l*.606,1.016,.091,.085),i(Lr,a*.545,.033,l*.606,.995,.003,.004);for(const c of[.264,.533,.803])Ul(e,ud,a*c,.034,l*.606,.007)}i(Pl,a*(cr+.018),.009,0,.036,.038,.965),i(Ir,a*1.142,-.014,0,.086,.091,1.04),i(Lr,a*1.142,.033,0,.004,.003,.99)}for(const{x:a,z:l}of ld)Ul(e,my,a,.012,l,.056),It(e,mh,Jn,a,.017,l).rotation.x=Math.PI/2;const s=new Zc({color:14937558,transparent:!0,opacity:.68});_c(e,[new U(-.65,.001,-vi),new U(-.65,.001,vi)],s),_c(e,Array.from({length:65},(a,l)=>new U(-.65-.17*Math.sin(l*Math.PI/64),.001,.17*Math.cos(l*Math.PI/64))),s);const r=[];function o(a,l,c){const u=It(e,cd,py[a],l,Xe,c),h=Ul(e,gy,l,.002,c,Xe*1.15);r.push({value:a,mesh:u,shade:h,x:l,z:c,hx:l,hz:c,vx:0,vz:0,out:!1})}o(0,-.736,.08),o(2,-.65,.17),o(3,-.65,-.17),o(4,-.65,0),o(5,0,0),o(6,.525,0),o(7,.877,0);for(let a=0;a<5;a++)for(let l=0;l<=a;l++)o(1,.569+a*.0335,(l-a/2)*.0386);n.table={root:e,balls:r,venue:n,score:0,target:1,shots:0,message:"Drag to aim"}}function dd(n){for(const t of n.balls)t.mesh.visible=t.shade.visible=!t.out,t.mesh.position.set(t.x,Xe,t.z),t.shade.position.set(t.x,.002,t.z)}function xy(n,t){const e=(r,o)=>!n.balls.some(a=>!a.out&&a!==t&&Math.hypot(r-a.x,o-a.z)<2*Xe+1e-4);let i=t.hx,s=t.hz;if(!e(i,s)){const r=t.value&&n.balls.slice(1,7).reverse().find(o=>e(o.hx,o.hz));if(r)i=r.hx,s=r.hz;else for(let o=0;o<100;o++){const a=t.value?-.99+o*.02:-.68-.02*(o%5),l=t.value?s:((o/5|0)-10)*.012;if((t.value||Math.hypot(a+.65,l)<.17)&&e(a,l)){i=a,s=l;break}}}Object.assign(t,{x:i,z:s,out:!1,vx:0,vz:0})}function My(n){const t=n.balls.some(r=>r.value===1&&!r.out),e=r=>n.target===0?r>=2:r===n.target,i=!n.first||!e(n.first)||n.pots.some(r=>!e(r.value))||n.target!==1&&n.pots.length>1,s=i?-Math.max(4,n.target,n.first,...n.pots.map(r=>r.value)):n.pots.reduce((r,o)=>r+o.value,0);for(const r of n.pots)(!r.value||r.value>1&&(i||n.target===0))&&xy(n,r);n.score+=s,n.message=i?"Foul  "+s:s?"Potted  +"+s:"Miss",!i&&s&&n.target===1?n.target=0:t?n.target=1:n.target=n.balls.slice(1,7).find(r=>!r.out)?.value??8,n.target===8&&(n.message="Table cleared"),n.rolling=!1}function yy(n,t){const e=n.balls;for(const i of e){if(i.out)continue;if(i.x+=i.vx*t,i.z+=i.vz*t,Math.abs(i.z)>vi-.055&&ld.some(r=>Math.hypot(i.x-r.x,i.z-r.z)<.049)){i.out=!0,i.vx=i.vz=0,n.pots.push(i);continue}Math.abs(i.x)>cr-Xe&&(i.x=Math.sign(i.x)*(cr-Xe),i.vx=-Math.sign(i.x)*Math.abs(i.vx)*.82),Math.abs(i.z)>vi-Xe&&(i.z=Math.sign(i.z)*(vi-Xe),i.vz=-Math.sign(i.z)*Math.abs(i.vz)*.82);const s=Math.hypot(i.vx,i.vz);if(s){const r=Math.max(0,1-t*(.38/s+.19));i.vx*=r,i.vz*=r}}for(let i=0;i<e.length;i++){const s=e[i];if(!s.out)for(let r=i+1;r<e.length;r++){const o=e[r];if(o.out)continue;const a=o.x-s.x,l=o.z-s.z,c=a*a+l*l;if(c>=4*Xe*Xe)continue;const u=Math.sqrt(c)||1e-8,h=a/u,f=l/u,d=Xe-u/2;s.x-=d*h,s.z-=d*f,o.x+=d*h,o.z+=d*f;const m=.975*((s.vx-o.vx)*h+(s.vz-o.vz)*f);m<=0||(!i&&!n.first&&(n.first=o.value),s.vx-=m*h,s.vz-=m*f,o.vx+=m*h,o.vz+=m*f)}}e.some(i=>i.vx||i.vz)||My(n)}const xs=[["Singha","LAGER","#fff0c2","#8c5418",10375966,15967783,0],["Chang","LAGER","#115741","#f9e6a7",1800251,16756261,0],["Leo","BEER","#a42018","#ffe6b0",9258007,14783e3,0],["Heineken","LAGER","#107248","#fff5da",2467144,15381295,0],["Guinness","STOUT","#161519","#ebc577",5253654,3347721,0],["Jameson","WHISKEY","#f6e4b8","#7a2f24",2253638,13071388,1],["Bacardi","RUM","#f6ede1","#92252b",15203327,14874623,1],["Absolut","VODKA","#e7f4fa","#164395",11197934,14874879,2],["Gordon’s","GIN","#19462d","#ffd986",3507784,13102010,2],["Patrón","TEQUILA","#ebddbf","#372414",14873070,16509127,2],["Chivas","SCOTCH","#481626","#fbd285",14861208,12870153,2],["Merlot","RED WINE","#412437","#fce7bf",3492644,7343664,1],["Draught","PINT","#ffeac4","#643921",15990783,16029966,3],["Whisky","ON ICE","#ffeac4","#643921",15990783,13000722,4],["Water","SPARKLING","#c6efff","#074364",13168127,12840191,1]],Sc=Ce(2048,1024,n=>{xs.forEach(([t,e,i,s],r)=>{n.save(),n.translate(r%4*512,Math.floor(r/4)*256),n.fillStyle=i,n.fillRect(0,0,512,256),n.textAlign="center",n.strokeStyle=n.fillStyle=s,n.lineWidth=5,n.strokeRect(10,10,492,236),n.lineWidth=1,n.strokeRect(19,19,474,218),n.font="bold 29px Georgia",n.fillText("◆",256,60),n.font="bold 78px Georgia",n.fillText(t,256,142,405),n.font="bold 24px system-ui",n.fillText(e.split("").join(" "),256,191,420),n.font="16px system-ui",n.fillText("•   PATTAYA   /   06   •",256,224),n.restore()})});Sc.anisotropy=4;const qi=new Kc(Array.from({length:6},(n,t)=>Ce(128,128,e=>{e.fillStyle=t===2?"#c4a787":"#16132b",e.fillRect(0,0,128,128);for(const[i,s,r]of[[9,4,"#61eaff"],[32,12,"#fff4e1"],[48,2,"#ffffff"],[98,7,"#fc5898"]])e.fillStyle=r,e.fillRect(i,9,s,94);e.fillStyle="#fff4d2",e.fillRect(0,12,128,6)}).image));qi.colorSpace=Le;qi.needsUpdate=!0;const pd=[[[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],[[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],[[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],[[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],[[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]],md=[.256,.299,.252,.165,.102],gd=[.034,.042,.049,.046,.045],vr=(n,t=36)=>new Ta(n.map(([e,i])=>new ct(e,i)),t),_y=pd.map(n=>vr(n)),vd=new oe({map:Sc,emissiveMap:Sc,emissive:6710886,shininess:22}),Sy=xs.map((n,t)=>{const e=gd[n[6]]+7e-4,i=new Si(e,e,.087,24,1,!0,-1.29,2.58),s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t%4+.007+s.getX(r)*.986)/4,(3-Math.floor(t/4)+.007+s.getY(r)*.986)/4);return i}),La=(n,t)=>new oe({color:n,transparent:!0,opacity:t,envMap:qi,combine:ba,reflectivity:.76,shininess:115,specular:16777215,depthWrite:!1}),by=La(15335423,.64),Ju=new oe({color:16773067}),xd=La(16777215,.61),Md=new Fn(1,.038,6,36),Ay=new oe({color:3612970,specular:8938571}),ma=xs.map((n,t)=>{const e=n[6],i=gd[e],s=md[e],r=e>=3,o=new je,a=It(o,_y[e],La(n[4],r?.19:.42),0,0,0);a.renderOrder=4;const l=It(o,Md,xd,0,s,0);l.rotation.x=Math.PI/2,l.scale.setScalar(r?i-.001:e===0?.013:.016),l.renderOrder=5;const c=new je;o.add(c),c.position.y=r?.014:.009;const u=[.166,.199,.164,.136,.052][e],h=It(c,new Si(i-.005,e===3?.031:i-.005,u,32),new oe({color:n[5],emissive:n[5],emissiveIntensity:.16,shininess:70,transparent:!0,opacity:t===14?.36:.89}),0,u/2,0);if(h.renderOrder=2,!r)It(o,Sy[t],vd,0,.084,0),It(o,Ue,new oe({color:n[3],shininess:75}),0,s-.034,0).scale.set(e===0?.027:.034,.012,e===0?.027:.034);else if(e===3){It(c,Ue,Ju,0,u+.005,0).scale.set(.083,.012,.083);for(let f=0;f<12;f++){const d=f*2.4,m=It(c,cd,Ju,.035*Math.sin(d),.05+f*.007,.035*Math.cos(d));m.scale.setScalar(.05+f%3*.024),m.renderOrder=3}}else for(let f=0;f<3;f++){const d=It(c,Oe,by,.018*Math.cos(f*2.1),.054+f*.004,.018*Math.sin(f*2.1));d.scale.setScalar(.028),d.rotation.set(.3*f,.5*f,.18),d.renderOrder=3}return{group:o,liquid:o.children.indexOf(c)}}),wy=vr(pd[0],12),Ey=new oe({envMap:qi,combine:ba,reflectivity:.35,shininess:85});function Ty(n,t){const e=new je;n.front.add(e);const i=new or(wy,Ey,44),s=new or(Ue,fi,44),r=[],o=[],a=[];e.add(i,s);for(let u=0;u<(n.club?0:2);u++){G(n.underground?-1.23:0,1.42+u*.48,-8.76,n.underground?5.04:7.5,.048,.44,16759671,!0);for(let h=0;h<22;h++){const f=u*22+h,d=(t+h+u*5)%12,m=xs[d],v=-3.34+h*(n.underground?.21:.31),x=1.444+u*.48,p=1.15+d%4*.11,S=.047*p;ze.position.set(v,x,-8.74),ze.scale.set(p*1.5,p,p*1.5),ze.updateMatrix(),i.setMatrixAt(f,ze.matrix),i.setColorAt(f,new Pt(m[4])),ze.position.y+=.256*p,ze.scale.set(.052,.021,.052),ze.updateMatrix(),s.setMatrixAt(f,ze.matrix),s.setColorAt(f,new Pt(m[3]));const A=r.length/3;for(let y=0;y<=6;y++){const _=(y-3)*.38;for(const C of[0,1])r.push(v+(S+.005)*Math.sin(_),x+p*(.034+.093*C),-8.74+(S+.005)*Math.cos(_)),o.push((d%4+.01+.98*y/6)/4,(3-Math.floor(d/4)+.01+.98*C)/4);const E=A+2*y;y<6&&a.push(E,E+2,E+1,E+1,E+2,E+3)}}}const l=new De;l.setAttribute("position",new ie(r,3)),l.setAttribute("uv",new ie(o,2)),l.setIndex(a),l.computeVertexNormals(),n.club?e.clear():e.add(new Me(l,vd)),n.stock=e,n.servings=[];function c(u,h,f,d){const m=ma[u].group.clone();m.position.set(h,f+.007,-d),n.front.add(m);const v=It(n.front,Ue,Ay,h,f+.003,-d);v.scale.set(.132,.006,.132),v.visible=m.visible=!1,n.servings.push({id:u,item:m,base:v,x:n.side*(5+d),z:n.z+n.side*h,remaining:3})}for(const u of[-1,1]){const h=n.club?4.35:3.33,f=(n.club?.44:.19)+.8375;c(12,u*2.05,f,h-.36),c((t+(u+1)*3)%12,u*1.82,f,h),c(13,u*2.05,f,h+.36)}if(!n.club)for(let u=0;u<xs.length;u++)c(u,n.underground?-3.4+u*.32:(u-7)*.43,1.43,6.78);if(n.casino)for(let u=0;u<32;u++){const{x:h,d:f}=ss(u*Math.PI/16,3.975);c(u%14,h,pe+1.11,f)}if(n.velvet)for(const[u,h]of ph)c(12,u,pe+1.12,h);if(n.velvet)for(let u=0;u<10;u++)c(u,-2.72,pe+1.17,18.77+u*.47);if(t===3)for(let u=0;u<12;u++)c(u,-2.92,pe+1.18,18.98+u*.345)}const bc=[],Jo=new Ca(16753748,0,.82,2);be.add(Jo);const yd=La(16768939,.19);yd.reflectivity=.44;const Ry=vr([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]]),Cy=vr([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]]),ga=new oe({color:11495205,specular:16768672,shininess:72,envMap:qi,reflectivity:.32,combine:ba}),Py=vr([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]]),Uy=new oe({color:16768941,emissive:9061654,shininess:17}),Iy=new fe({color:2627591}),Zu=vr([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16),Ly=new fe({color:16750635,toneMapped:!1,transparent:!0,opacity:.8,depthWrite:!1}),Dy=new fe({color:16774588,toneMapped:!1}),_d=Ce(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,203,115,.85)"),t.addColorStop(.28,"rgba(255,135,39,.32)"),t.addColorStop(1,"rgba(255,92,8,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}),Ny=new fe({map:_d,transparent:!0,blending:ki,opacity:.48,depthWrite:!1}),Fy=new Yc({map:_d,transparent:!0,blending:ki,opacity:.54,depthWrite:!1});function Oy(n,t,e,i){const s=new je;s.position.set(t,e,-i),n.front.add(s),It(s,Cy,ga,0,0,0),It(s,Py,Uy,0,.011,0),It(s,Ue,Iy,0,.09,0).scale.set(.003,.015,.003),It(s,Ry,yd,0,0,0).renderOrder=4;const r=It(s,Md,xd,0,.156,0);r.scale.setScalar(.055),r.rotation.x=Math.PI/2,r.renderOrder=5;const o=It(s,Zu,Ly,0,.094,0);o.renderOrder=2,It(o,Zu,Dy,0,.001,0).scale.set(.58,.67,.58);const a=new Lf(Fy);a.position.y=.11,a.renderOrder=3,s.add(a);const l=It(s,fd,Ny,0,.001,0);l.rotation.x=-Math.PI/2,bc.push({holder:s,flame:o,halo:a,spill:l,x:n.side*(5+i),z:n.z+n.side*t,phase:bc.length*2.31})}function zy(n,t){let e=2.7;Jo.intensity=0;for(const i of bc){const s=Math.hypot(i.x-n.x,i.z-n.z);if(i.holder.visible=s<12,!i.holder.visible)continue;const r=t+i.phase,o=1+.071*Math.sin(r*12.7)+.046*Math.sin(r*19.1)+.038*Math.sin(r*5.3);i.flame.scale.y=o,i.flame.rotation.z=.12*Math.sin(r*4.2)+.055*Math.sin(r*16),i.halo.scale.setScalar(.18*o),i.spill.scale.setScalar(.34*o),s<e&&(e=s,Jo.position.set(i.x,i.holder.position.y+.117,i.z),Jo.intensity=.042*o*(1-Vt.smoothstep(s,1.35,2.7)))}}const Sd=Ce(128,128,n=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])n.fillStyle=e,n.beginPath(),n.arc(64,64,t,0,Math.PI*2),n.fill()});for(let n=0;n<20;n++){const t=n%2?1:-1,e=4-8*Math.floor(n/2);xe=new me,xe.position.set(t*5,0,e),xe.rotation.y=-t*Math.PI/2,xe.updateMatrix(),be.add(xe);const i=n<2?n+2:n===2?0:n===3?1:n,s=i===0?"#ffb933":i===2?"#ff162b":Qs[i%6],r=8+n*7%5;G(0,r/2+(n===3||n===5||n===7?3.23:1),-10.6,8,r,3.2,3482424),G(0,0,-2,8,.38,4.8,5523803),G(0,.09,.54,8,.18,.3,7365752),G(0,.191,.406,8,.035,.04,s,!0);const o=i===1?2.05:.24+i%4*.28;G(0,3.3,(o-4)/2,8,.26,4+o,4800599),G(0,3.3,o+.01,8,.08,.06,s,!0),G(0,(r+3.43)/2,-2,7.98,r-3.43,4,[6509427,6640742,4670812][n%3]);for(let h=-3;h<4;h+=2)G(h,7.32,.02,1.53,1.66,.09,2169137),G(h,7.32,.08,1.34,1.49,.04,(n+h)%4?2371654:16758884,!0),G(h,7.32,.12,.055,1.5,.06,1512225),G(h,6.45,.18,1.75,.1,.48,8680836);for(const h of[-3.84,3.84])G(h,1.7,.01,.24,3.3,.32,5325659);if(G(0,r,.1,8,.24,.44,9734032),G(0,6.34,.12,8,.14,.42,2367541),n%3!==0){G(0,6.43,.51,7.62,.16,1.04,8550787),G(0,7.33,1,7.65,.058,.06,11645102);for(let h=0;h<33;h++)G(-3.78+h*.236,6.9,1,.033,.86,.038,5261656)}if(r>9)for(let h=-3;h<=3;h+=2){G(h,9,.07,1.45,1.16,.16,2367280);for(let f=0;f<6;f++)G(h,8.54+f*.176,.17,1.44,.047,.1,7431026)}const a=Bi(Yo[i],s,i);uy(n,i,s,a,t,e),Ty(Ee[n],n);const l=JM(i===1?"WB":Yo[i],i===0?"#00fdff":s);if(i===0){Kt(0,4.88,.07,7.96,2.93,QM);for(let h=0;h<15;h++){const f=3.52+h*.19;for(let d=-3;d<=3;d++){const m=.15+.15*lr();G(1.12*d,f,m,1.1,.06,m,9920546),G(1.12*d,f+.027,m*1.5+.01,1.1,.024,.025,h%3?16768869:16775646,!0)}}for(const h of[-2,2])Kt(h,4.95,.51,2.54,2.54,l).material.alphaTest=.3}else if(i===2){G(0,4.9,.14,7.98,2.94,.24,3421514);for(let h=0;h<5;h++)for(const f of[-1,1]){const d=new Me(Qr,new fe({color:h%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+h*.54,4.89+f*.48,.36),d.rotation.z=-f*.8,d.scale.set(1.38,.15,.16),xe.add(d)}Kt(1.65,4.87,.29,4.35,1.93,a)}else{const h=i%3*.24;if(Kt(0,4.63+h,.15,i%2?7.8:5.8,i%2?2.28:1.83,a),i%2===0)for(let f=0;f<9;f++)G(-3.87+f*.96,4.93,.064,.08,2.85,.12,s,!0)}if(i%3===1){const h=Kt(0,3.155,o-1.93,7.9,3.8,ZM,Math.PI/2);h.material.color.multiplyScalar(1.55),h.layers.enable(1);for(let f=-3;f<4;f+=2)for(let d=0;d<2;d++){const m=o-.95-d*1.88;for(let v=0;v<8;v++)for(const x of[-1,1])G(f-.7+v*.2,3.13,m+x*.8,.201,.028,.035,Qs[(v+d+3)%6],!0),G(f+x*.8,3.13,m-.7+v*.2,.035,.028,.2,Qs[(v+f+5)%6],!0)}}const c=t*(2.7-.4*(i%4)),u=Kt(c,4.55+i%3*.43,1.39,i%2?1.96:2.48,i%2?1.96:1.16,i%2?l:a);if(u.material.alphaTest=.35,u.rotation.y=t*Math.PI/2,G(c,5.64+i%3*.43,1.29,.08,.09,2.58,1052184),G(c,5.22+i%3*.43,1.39,.07,.85,.07,1052696),hs(0,.014,1.48,11,8,i===0?"#ff1625":s,!0),i%3===0||i===2){for(let f=0;f<3;f++)G(0,.22+f*.09,-.15-f*.32,7.64,.08,.35,5326422),G(0,.244+f*.09,.032-f*.32,7.61,.028,.018,f===1?16768648:16716860,!0);const h=Ce(768,432,f=>{const d=f.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),f.fillStyle=d,f.fillRect(0,0,768,432),f.strokeStyle=s;for(let m=0;m<11;m++)f.lineWidth=3+m*.34,f.globalAlpha=.18+m*.065,f.beginPath(),f.moveTo(0,12+m*8),f.lineTo(768,12+m*4),f.stroke(),f.beginPath(),f.moveTo(0,420-m*4),f.lineTo(768,420-m*8),f.stroke();f.globalAlpha=1,f.fillStyle="#ede8ff",f.textAlign="center",f.font="italic 900 142px sans-serif",f.fillText(Yo[i],384,245,658),f.fillStyle=s,f.font="bold 28px sans-serif",f.fillText("P A T T A Y A    /    N I G H T S",384,316)});h.anisotropy=4;for(const f of[-1,1]){G(f*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])G(f*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),hs(f*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)G(f*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);Kt(f*2.64,1.94,-1.02,2.38,1.35,h);for(let d=0;d<4;d++)G(f*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);G(f*2.62,1.36,.1,2.34,.05,.05,16764531,!0),G(f*1.31,1.75,-1,.068,2.63,.08,s,!0)}hs(0,.024,.88,8,2.7,"#ff0022",!0),va(Ee[n].instances);continue}for(let h of[-2.55,2.55])G(h,2.48,-7.9,1.68,.99,.14,1052440),Kt(h,2.48,-7.81,1.56,.87,$M);for(let h of[-2,2])G(h,2.95,-.26,.025,.54,.025,2299938),G(h,2.67,-.26,.34,.12,.34,16771771,!0),hs(h,2.66,-.21,1.54,1.34,"#ffaf55");if(i%3!==0){for(let h=-3.6;h<=3.61;h+=.9)Math.abs(h)>1.2&&G(h,.82,.18,.046,1.26,.046,1841704);for(let h of[.6,1.4])for(const f of[-1,1])G(f*2.48,h,.18,2.3,.053,.06,11183278)}va(Ee[n].instances)}function va(n){for(const[t,e]of zi){const i=new or(Qr,t?new fe:new th({emissive:1117720}),e.length);e.forEach(([s,r],o)=>{i.setMatrixAt(o,s),i.setColorAt(o,new Pt(r))}),t?(i.material.color.multiplyScalar(1.92),i.layers.enable(1)):(i.castShadow=!0,i.receiveShadow=!0),n.add(i)}zi.clear()}for(let n=0;n<12;n++){const t=5-n*7,e=new Ea([new U(-5,8,t),new U(0,6.4,t+.6),new U(5,8,t+1)]);be.add(new Me(new ao(e,24,.027,5),new fe({color:1248800})))}for(const n of[-74])xe=new me,be.add(xe),xe.position.z=n,xe.rotation.y=n>0?Math.PI:0,Kt(0,4,0,15,9,Bi("PATTAYA","#f369aa"));const ln=new je,Da=3.84,bd=[],Ad=[],gh=[],wd=[],fs=document.querySelector("#spaButton"),ni=document.querySelector("#spaMenu"),By=document.querySelector("#spaTitle"),ky=[0,1,2,3,4].map(n=>document.querySelector("#spa"+n));let os=null,Sn=null,lo=!1,hr=0,Or=[],Ac,Zo,Qo;const wc=n=>Vt.clamp((n-8)*.48,0,Da);function Ed(n,t){const e=Math.abs(n);return t<16.36?e<1.13:t>36.55||e>6.13||t>26.7&&e<.34||Math.abs(t-26.8)<.36&&(Math.abs(e-2.08)>.59||hr===Math.sign(n))?!1:!bd.some(([i,s,r,o])=>n>i&&n<s&&t>r&&t<o)}function Vy(){be.add(ln);const n=xe;xe=ln;const t=Da,e=12683847,i=16773076,s=5857341,r=(g,M=1,b=1)=>Gi("./assets/spa/"+g+".webp",M,b),o=new oe({map:r("teak",2,1),shininess:32,specular:9791300}),a=new _n({color:i,roughness:.87}),l=new oe({map:r("silk",2,1)}),c=r("night"),u=r("lotus"),h=new fe({map:r("lamp")}),f=new oe({transparent:!0,opacity:.37,color:14742772,shininess:92,depthWrite:!1}),d=new oe({color:e,envMap:qi,reflectivity:.23,shininess:85}),m=new Map;function v(g,M,b,R,L,N,V,O=0,X=Qr){const z=new me;z.position.set(M,t+b,R),z.scale.set(L,N,V),z.rotation.y=O,z.updateMatrix(),m.has(g)||m.set(g,new Map);const Q=m.get(g);Q.has(X)||Q.set(X,[]),Q.get(X).push(z.matrix)}function x(g,M,b,R){bd.push([g-b/2-.21,g+b/2+.21,M-R/2-.21,M+R/2+.21])}function p(g,M,b,R,L=o){v(L,g,1.78,M,b,3.56,R),x(g,M,b,R)}const S=(g,M,b,R,L=1.42)=>wd.push({x:g,z:M,label:b,type:R,range:L});function A(g,M,b){v(d,g,(3.55+b)/2,M,.027,3.55-b,.027),v(h,g,b,M,.51,.59,.51,0,Ue);for(const R of[-1,1])v(d,g,b+R*.28,M,.535,.03,.535,0,Ue);hs(g,t+.03,M,2.7,2.7,16759381,!0)}function y(g,M){v(o,g,.285,M,.49,.56,.49,0,Ue);const b=new bs(1,8,6),R=new oe({color:4548152});for(let L=0;L<11;L++){const N=L*2.4,V=It(ln,b,R,g+Math.sin(N)*.18,t+.91,M+Math.cos(N)*.18);V.scale.set(.093,.55+L%4*.077,.039),V.rotation.set(0,N,.25+.65*L/11,"YXZ")}}function _(g,M,b,R,L,N=!1){const V=Ce(768,162,O=>{O.fillStyle="#39251b",O.fillRect(0,0,768,162),O.strokeStyle="#ffcd81",O.lineWidth=5,O.strokeRect(8,8,752,146),O.textAlign="center",O.fillStyle="#ffe1a1",O.font="bold 84px serif",O.fillText(L,384,112,706)});Kt(g,t+M,b,R,R*.211,V).rotation.y=N?0:Math.PI}for(let g=0;g<24;g++){const M=(g+1)*.16,b=8+(g+.5)/3;if(v(o,0,M-t-.095,b,2.84,.19,.338),G(0,M-.025,b-.166,2.76,.023,.016,16759896,!0),g%3===0)for(const R of[-1,1])v(d,1.26*R,M-t+.47,b,.055,.94,.055)}for(const g of[-1,1]){const M=It(ln,Oe,d,g*1.26,2.94,12);M.rotation.x=-Math.atan(.48),M.scale.set(.077,.077,8.86),v(o,g*1.57,-1.79,12,.2,4.21,8.12),v(o,g*4.05,1.78,16,4.94,3.56,.2),v(o,g*1.55,-.43,8.25,.24,6.95,.24);for(let b=1;b<5;b++)G(g*1.55,b,8.1,.29,.43,.2,16760946,!0);y(5.7*g,17.15)}_(0,-.64,8.11,3.14,"BAAN MALI"),_(0,-1.12,8.12,2.43,"THAI SPA  ↑"),v(o,0,-.14,26.48,12.96,.28,21),v(o,0,3.64,26.48,13,.17,21.1);for(let g=0;g<43;g++)v(o,g*.3-6.3,3.49,26.48,.238,.09,21);p(0,36.96,13,.16),p(0,31.87,.17,10.18);for(const g of[-1,1]){p(g*6.44,26.5,.16,21,a),v(o,g*4.63,1.78,26.8,3.5,3.56,.17),v(o,g*.63,1.78,26.8,1.26,3.56,.17),v(o,g*2.08,3,26.8,1.67,1.11,.18);const M=It(ln,Qr,o,g*2.08,t+1.22,26.69);M.scale.set(1.68,2.44,.1),Ad.push({door:M,s:g}),_(g*2.08,2.82,26.68,1.51,g===1?"SUITE 01":"SUITE 02"),S(g*2.08,27.47,"Privacy lock","lock",1.05)}Kt(0,t+1.86,25.61,2.59,3.14,u).rotation.y=Math.PI,p(0,25.74,2.61,.14),v(o,0,.5,23.92,2.54,1,.74,0,Oe),x(0,23.92,2.54,.74),v(a,0,1.04,23.92,2.59,.08,.8,0,Oe),_(0,.62,23.536,1.77,"BAAN MALI"),S(0,23.08,"Reception","desk",1.61);for(const g of[-1,1])y(g*1.66,24.66),A(g*1.68,22.88,2.73);for(let g=0;g<3;g++){const M=18.31+g*2.03;A(4.31,M,2.76);const b=new oe({color:s});v(b,5.11,.48,M,1.15,.43,1.13,0,Oe),v(b,5.58,1.02,M,.3,1.18,1.13,0,Oe),v(b,4.1,.32,M,.63,.62,.97,0,Oe);for(const L of[-1,1])v(b,5.06,.79,M+L*.51,1.03,.23,.166,0,Oe);x(4.83,M,2.1,1.26),S(3.48,M,"Foot massage","foot",1.18),v(o,3.23,.21,M,.48,.4,.48,0,Ue);const R=new oe({color:2306633,specular:12692868,shininess:54});v(R,6.326,1.89,M,.046,2.66,1.92),Kt(6.289,t+1.91,M,1.863,2.59,c).rotation.y=-Math.PI/2,v(d,6.26,1.91,M-.41,.04,2.62,.036),v(o,4.36,.29,M-.77,.61,.57,.39,0,Oe),v(h,4.36,.7,M-.77,.19,.25,.19,0,Ue);for(let L=0;L<3;L++)v(a,3.99,.636+L*.066,M,.4,.065,.66,0,Oe);for(let L=0;L<10;L++)v(o,6.26,3.14-L*.057,M,.087,.046,1.94);v(o,-4.62,.1,M,3.39,.19,1.9),x(-4.62,M,3.39,1.9),E(-4.57,M,.2,Math.PI/2),S(-2.8,M,"Thai massage","thai",1.23),A(-4.6,M,2.82);for(let L=0;L<12;L++)v(a,-6.12+L*.197,1.77,M+.95,.23,3.31,.065,L%2?.39:-.39);G(-2.91,t+.132,M,.017,.032,1.87,16758087,!0)}function E(g,M,b,R){v(a,g,b+.11,M,1.04,.218,2.23,R,Oe),v(l,g-.67*Math.sin(R),b+.225,M-.67*Math.cos(R),1.052,.021,.58,R),v(a,g+.85*Math.sin(R),b+.28,M+.85*Math.cos(R),.69,.128,.4,R,Oe)}const C=new oe({color:8833987,transparent:!0,opacity:.77,envMap:qi,reflectivity:.19,shininess:97}),P=new oe({map:Gi("./assets/nova/marble.webp",3,3),shininess:39});for(const g of[-1,1]){const M=N=>g*N;v(o,M(.57),1.04,29.24,.82,2.07,1.85),x(M(.57),29.24,.82,1.85);for(const N of[-.09,.09])v(d,M(1.01),1.17,29.24+N,.052,.46,.041);S(M(1.22),29.24,"Wardrobe","change",1.58),p(M(3),28.02,.13,2.44,a),p(M(3),31.1,.13,1.03,a),p(M(4.71),31.55,3.42,.16),Kt(M(4.72),t+1.89,31.454,2.44,2.64,u).rotation.y=Math.PI,v(o,M(4.72),.33,29.6,1,.66,2.18),x(M(4.72),29.6,1.1,2.29),E(M(4.72),29.6,.66,0),S(M(4.03),29.6,"Private massage","private",1.62),y(M(5.91),30.89),A(M(4.72),29.42,2.94),v(P,M(3.25),.012,34.27,6.22,.024,5.18),p(M(2.71),35.37,.14,3.06),p(M(.47),33.85,.85,.12),v(f,M(2.315),1.39,33.85,.76,2.75,.085),x(M(2.315),33.85,.76,.085);for(let N=0;N<2;N++)v(o,M(1.41),.23+N*.26,35.79+N*.64,2.48,.44+N*.52,.65),G(M(1.41),t+.39+N*.52,35.45+N*.64,2.39,.029,.023,16752938,!0);x(M(1.41),36.11,2.48,1.36);for(let N=0;N<13;N++)v(o,M(.21+.195*N),1.54,36.79,.184,3.27,.09);v(o,M(2.29),.4,34.36,.54,.77,.57);for(let N=0;N<8;N++)v(Hy,M(2.16+N%3*.13),.81,34.21+.135*Math.floor(N/3),.149,.145,.15,N,Oe);S(M(1.42),35.19,"Sauna","sauna",1.26),A(M(1.45),34.74,2.84);const b=It(ln,new Ta([[0,.05],[.42,.05],[.56,.61],[.55,.65],[.48,.65],[.38,.19],[0,.19]].map(([N,V])=>new ct(N,V)),48),a,M(4.8),t,32.94);b.scale.x=1.97,x(M(4.8),32.94,2.14,1.12),S(M(3.58),32.94,"Soaking bath","bath",1.43);const R=It(ln,Ue,C,M(4.8),t+.51,32.94);R.scale.set(1.79,.015,.899),v(d,M(5.88),.5,32.94,.047,.93,.047),v(d,M(5.73),.941,32.94,.35,.042,.042),v(f,M(3.78),1.29,36.07,.066,2.55,1.54),x(M(3.78),36.07,.066,1.54),v(f,M(5.75),1.29,34.68,1.23,2.55,.08),x(M(5.75),34.68,1.23,.08),v(d,M(4.95),3.01,35.83,.041,.99,.041),v(d,M(4.95),2.53,35.83,.55,.055,.55,0,Ue),S(M(4.95),35.83,"Rain shower","shower",1.55);for(let N=0;N<3;N++){const V=M(4.48+N*.37),O=32.91+.135*Math.cos(N*4);for(let X=0;X<5;X++)v(a,V+.045*Math.sin(1.257*X),.536,O+.045*Math.cos(1.257*X),.043,.017,.074,1.257*X,Oe);v(d,V,.547,O,.041,.022,.04)}v(o,M(5.91),.172,28.12,.67,.34,.55);for(let N=0;N<2;N++)v(a,M(6.19),1.49,28.7+N*.23,.16,1.09,.265,0,Oe),v(d,M(6.14),2.04,28.7+N*.23,.055,.085,.048);v(l,M(6.075),1.423,28.814,.082,.073,.526);const L=new or(Ue,C,62);L.visible=!1,ln.add(L),gh.push({rain:L,water:R,s:g});for(let N=0;N<3;N++)v(a,M(5.91),.39+N*.138,28.12,.57,.13,.4,0,Oe),v(d,M(5.29+N*.18),.24,36.62,.096,.31,.096,0,Ue);A(M(3.3),32.76,2.79)}for(const[g,M]of m)for(const[b,R]of M){const L=new or(b,g,R.length);R.forEach((N,V)=>L.setMatrixAt(V,N)),L.receiveShadow=!0,ln.add(L)}va(ln),xe=n}const Hy=new th({color:3748402});Vy();const xa=It(ln,new bs(.087,16,12),new oe({color:14004072}),0,0,0);xa.visible=!1;const Td=Array.from({length:10},()=>{const n=new Lf(new Yc({map:Ia,transparent:!0,blending:ki,depthWrite:!1,opacity:.08,color:16770746}));return n.visible=!1,ln.add(n),n});let Rd="Choose a treatment";function Gy(){Ac=$t.resident.children.find(n=>n.name==="arin-kai"),Zo=Ac.material,Qo=Zo.clone(),Qo.customProgramCacheKey=()=>"mali-spa-wrap",Qo.onBeforeCompile=n=>{Zo.onBeforeCompile(n),n.fragmentShader=n.fragmentShader.replace("vec3 dye=h>0.985?jacket:charcoal;",`
   float belt=abs(h-1.084);
   vec3 dye=(belt<.028 || abs(h-.623)<.012 || abs(ax-.625)<.014 || (frontPanel>.5 && abs(vCut.x-.41*(h-1.18))<.013 && h>1.1))?vec3(.17,.19,.23):vec3(.97,.89,.72);
   if(h<.61 || ax>.64)coverage=0.;
  `).replace("if(h<0.138)","if(h<0.0)")};for(let n=0;n<5;n++){const t=hn[5].resident.children.filter(i=>i.isSkinnedMesh).map(i=>{const s=i.material.clone();if(i.name==="lin"){cp(s,!0);const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-staff",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("float hem=0.80;","float hem=0.075;").replace("vec3(0.93,0.09,0.055)","vec3(.18,.235,.116)").replace("vec3(0.021,0.078,0.18)","vec3(.092,.114,.074)")}}if(/hair/i.test(i.name)&&s.color.set([2561298,3875096,1643285,9064746,1248782][n]),n>=3&&i.name==="lin"){const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-guest",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("vec3(.18,.235,.116)","vec3(.79,.59,.46)").replace("vec3(.092,.114,.074)","vec3(.44,.32,.29)")}}const r=new gi(i.geometry,s);return r.name=i.name,r.frustumCulled=!1,r}),e=Wn(t,!1,!0,!1,Di[1]);ln.add(e.resident),Or.push(e),e.resident.position.set(n===0?0:n===1?3.23:-4.1,Da,n===0?24.83:n===1?18.31:21.23),e.resident.rotation.y=n===0?Math.PI:n===1?Math.PI/2:-Math.PI/2,e.walkPose(0,0)}}function Na(n){lo=n,Ac.material=n?Qo:Zo}function $o(){const n=Et;if(n.z<16||Zt||Be||Nn){os=null,fs.hidden=!0;return}let t=1/0;os=null;for(const e of wd){if(n.z>26.8!=e.z>26.8||e.z>26.8&&e.x*n.x<0||e.type==="lock"&&n.z<27.18||e.type==="sauna"&&n.z<33.82)continue;const i=Math.hypot(n.x-e.x,n.z-e.z);i<e.range&&i<t&&(t=i,os=e)}if(fs.hidden=!os||!ni.hidden,os){const e=os,i=e.type==="lock"?hr?"Unlock suite":"Lock suite":e.type==="change"?lo?"Wear street clothes":"Change into spa wrap":e.label;fs.textContent=i+(Te?"":" [E]")}}function vh(){if(ni.hidden=!0,kn(),!Sn)return;const{saved:n,angle:t,wasDressed:e,wet:i}=Sn;$t.resident.rotation.set(0,t,0),Et.copy(n),wt.rotation.copy(Sn.view),i&&Na(e),Sn=null,xa.visible=!1;for(const s of Td)s.visible=!1;for(const s of gh)s.rain.visible=!1;yh.style.display="",$t.walkPose(0,0),xr(0,0,0)}function Cd(){if(Sn||!ni.hidden){vh();return}$o();const n=os;if(!n)return;if(n.type==="lock"){hr=hr?0:Math.sign(n.x),$o();return}if(n.type==="change"){Na(!lo),$o();return}const t=n.type==="desk"?["Thai • right mats","Foot • left chairs","Oil • private suites","Bath & sauna • suites"]:n.type==="private"?["Oil massage","Aromatherapy","Herbal compress","Head & shoulders"]:n.type==="thai"?["Traditional Thai","Back & shoulders","Leg massage"]:n.type==="foot"?["Foot massage","Reflexology"]:null;if(kn(),document.pointerLockElement===xn&&document.exitPointerLock(),!t){Qu(n,n.label);return}By.textContent=n.type==="desk"?"BAAN MALI  •  Treatment guide":n.label,fs.hidden=!0,ni.hidden=!1,ky.forEach((e,i)=>{e.hidden=i>=t.length,e.textContent=t[i]||"",e.onclick=()=>{ni.hidden=!0,n.type==="desk"?Rd=t[i]:Qu(n,t[i])}})}function Qu(n,t){const e=["bath","shower","sauna"].includes(n.type);Sn={...n,name:t,wet:e,wasDressed:lo,saved:Et.clone(),view:wt.rotation.clone(),angle:$t.resident.rotation.y,start:he},e&&Na(!0),yh.style.display="none",fs.hidden=!1,fs.textContent="Finish • "+t}fs.onclick=Cd;document.querySelector("#spaClose").onclick=vh;function $u(n,t,e){const{arm:i,elbow:s}=n.limbs[t],r=t?1:-1,o=n.reach.clone();o.x*=r;const a=i.parent.worldToLocal(e).sub(i.position),l=s.position.length(),c=o.length(),u=Vt.clamp(a.length(),.14,l+c-.001);a.normalize();const h=(u*u+l*l-c*c)/(2*u),f=new U(r,-.3,0);f.addScaledVector(a,-f.dot(a)).normalize().multiplyScalar(Math.sqrt(Math.max(0,l*l-h*h))).addScaledVector(a,h),i.quaternion.setFromUnitVectors(s.position.clone().normalize(),f.clone().normalize()),s.quaternion.setFromUnitVectors(o.normalize(),a.multiplyScalar(u).sub(f).normalize().applyQuaternion(i.quaternion.clone().invert()))}function Wy(){const n=Et,t=Da;if(ln.visible=n.z>-18,n.z<7.5)return;const e=Sn;n.z<26.4&&lo&&Na(!1);for(const{s:u,door:h}of Ad){const f=hr!==u&&Math.abs(n.z-26.8)<1.72&&Math.abs(n.x-u*2.08)<1.48;h.position.x=u*(f?3.86:2.08)}Ms.textContent=Zt?"BAAN MALI  /  Return drink to use spa":e?"BAAN MALI  /  "+e.name:n.z<16?"BAAN MALI  /  SPA ↑":n.z<26.8?"BAAN MALI  /  "+Rd:"SUITE 0"+(n.x>0?1:2)+(hr?"  •  Locked":""),Bn.visible=!1,rn.position.set(n.x,n.y+.92,n.z),rn.color.set(16768942),rn.intensity=4,Gr.forEach((u,h)=>{u.position.set(h%2?3.45:-3.45,t+2.79,[19.4,22.5,29.8,34][h]),u.color.set(16760952),u.intensity=9}),se.intensity=0;for(const{s:u,water:h,rain:f}of gh)if(h.position.y=t+.51+.008*Math.sin(he*2.7),f.visible=e?.type==="shower"&&Math.sign(e.x)===u,f.visible){for(let d=0;d<f.count;d++)ze.position.set(u*4.95+.213*Math.sin(d*23),t+2.45-(he*3.72+d*.357)%2.35,35.83+.211*Math.cos(d*3.45)),ze.scale.set(.009,.15,.009),ze.updateMatrix(),f.setMatrixAt(d,ze.matrix);f.instanceMatrix.needsUpdate=!0,f.frustumCulled=!1}for(let u=0;u<Or.length;u++){const h=Or[u];if(h.idleNPC(he+u),u>=3){const f=u===3;if(h.resident.visible=n.z<26.7&&(!e||(f?e.type!=="foot":e.type!=="thai")),!h.resident.visible)continue;const d=h.resident;if(h.footShadow&&(h.footShadow.visible=!1),f){d.position.set(5.19,t-.24,18.31),d.rotation.set(0,-Math.PI/2,0),h.sitPose();for(const m of h.limbs)m.knee.rotation.x=.31,m.hip.rotation.x=-1.56}else d.position.set(-5.52,t+.564,20.34),d.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ");for(let m=0;m<2;m++){const v=.073*Math.cos(he*2+m);$u(Or[u-2],m,f?new U(4.13+v,t+.74,18.31+.08*(m?1:-1)):d.localToWorld(new U(m?.08:-.08,1.23+v,-.14)))}continue}if(u){if(h.resident.visible=n.z<26.7,h.resident.position.set(u===1?3.23:-4.17,t+(u===1?-.47:0),u===1?18.31:20.88),h.resident.rotation.set(0,u===1?Math.PI/2:-Math.PI/2,0),h.walkPose(0,0),u===1&&h.sitPose(),h.footShadow&&(h.footShadow.visible=!1),u===2){h.resident.position.y=t-.42;for(const f of h.limbs)f.hip.rotation.x=-.92,f.knee.rotation.x=2.18}for(const[f,d]of h.limbs.entries())d.arm.rotation.z=f?-1.36:1.36,d.elbow.rotation.z=f?-.112:.112}}if(!e)return;const{type:i,name:s}=e,r=Math.sign(e.x),o=e.z,a=he-e.start;e.wet&&Td.forEach((u,h)=>{const f=(a*.34+h*.179)%1;u.visible=!0,u.position.set(r*((i==="bath"?4.59:i==="sauna"?2.3:4.94)+.27*Math.sin(h*4+a)),t+(i==="bath"?.52:i==="sauna"?.89:.08)+f*1.22,i==="sauna"?34.37:i==="bath"?32.94:35.81),u.scale.setScalar(.27+.69*f),u.material.opacity=.12*Math.sin(f*Math.PI)});const l=$t.resident;l.visible=!0,$t.footShadow.visible=!1,$t.walkPose(0,0);const c=(u,h,f,d,m,v)=>{wt.position.set(u,t+h,f),wt.lookAt(d,t+m,v)};if(i==="shower"){l.position.set(r*4.95,t+.03,35.83),l.rotation.set(0,Math.PI,0);for(const u of $t.limbs)u.arm.rotation.x=-1.5+.25*Math.sin(a*2),u.elbow.rotation.x=-1.23;c(r*4.47,1.73,33.65,r*4.95,1.15,35.82)}else if(i==="bath"||i==="sauna"){const u=i==="bath";if($t.sitPose(),l.position.set(r*(u?5.26:1.44),t+(u?-.69:-.44),u?32.94:35.79),l.rotation.set(0,u?-r*Math.PI/2:Math.PI,0),u){for(const h of $t.limbs)h.knee.rotation.x=.35,h.hip.rotation.x=-1.73;c(r*3.14,1.91,34.15,r*4.9,.65,32.94)}else c(r*1.27,1.77,33.95,r*1.39,.78,35.67)}else{const u=i==="foot",h=i==="private",f=Or[u?1:2];if(f.resident.visible=!0,f.walkPose(0,0),u){f.sitPose(),l.position.set(5.19,t-.21,o),l.rotation.set(0,-Math.PI/2,0),$t.sitPose();for(const d of $t.limbs)d.knee.rotation.x=.29,d.hip.rotation.x=-1.55;f.resident.position.set(3.23,t-.47,o),c(3.25,1.74,o-1.56,4.33,.91,o)}else{const d=h?.89:.428,m=s.includes("Leg")?-.46:s.includes("Head")?.55:.23;if(l.position.set(h?r*4.72:-5.52,t+d+.142,h?28.65:o),l.rotation.set(Math.PI/2,h?0:Math.PI/2,0,"YXZ"),f.resident.position.set(h?r*4.23:-4.57+m,t+(h?0:-.42),h?29.6+m:o+.49),f.resident.rotation.set(0,h?r*Math.PI/2:Math.PI,0),!h)for(const v of f.limbs)v.hip.rotation.x=-.92,v.knee.rotation.x=2.18;h?c(r*3.26,2.26,28.12,r*4.6,1.11,29.6):c(-2.78,1.88,o-.86,-4.55,.86,o)}for(let d=0;d<2;d++){const m=s.includes("Oil")?1.5:s.includes("Aroma")?1.13:s.includes("Herbal")?1.94:s.includes("Reflex")?4.1:2.85,v=Math.sin(a*m+d*(s.includes("Thai")?.28:2.4)),x=u?.09:s.includes("Leg")?.53:s.includes("Head")?1.51:1.2,p=new U((d?1:-1)*.086,x+.095*v,u?.08:-.139-.02*v);s==="Herbal compress"&&d===0&&(xa.visible=!0,p.z-=.09,xa.position.copy(l.localToWorld(p.clone()))),$u(f,d,u?new U(4.13+.06*v,t+.74,o+(d?1:-1)*.09):l.localToWorld(p))}}}const Pd=document.querySelector("#pad"),xh=document.querySelector("i"),ds=new ct,di=new Set;let eo=-1,no=-1,Ec=0,Tc=0;const Et=new U,Rc=document.querySelector("#viewMode"),tf=document.querySelector("#jump"),ps=document.querySelector("#sprint");let $t,Xn=!1,Be=0,Nn=0,zr=3.05,Mh=-1;const Wr=document.querySelector("#seat"),yh=document.querySelector("#actions");let ue=null;const ef=new U,nf=new fn;function Ud(){if(Be||Nn)return null;let n=null,t=1/0;for(const e of $r){const i=e.x-Et.x,s=e.z-Et.z,r=i*i+s*s;r>e.range*e.range||r>=t||e.sofa&&s*Math.cos(e.yaw)>0||!e.nova&&!e.sofa&&i*Math.sin(e.yaw)<0||(t=r,n=e)}return n}const co=new Uf;co.background=new Pt(464152);const Un=new sh(-1,1,1,-1,.01,5);Un.position.y=2;Un.up.set(0,0,-1);Un.lookAt(0,0,0);const Id=new Ca(16774109,5.2,5);Id.position.set(-.28,1.45,-.24);const Ld=new Bf(14282495,1.1);Ld.position.set(1,2,.45);co.add(Id,Ld,new zf(16775922,11714244,1.34));const pi=new je;co.add(pi);const qy=new oe({color:15121272}),Cc=It(pi,new Si(.006,.014,.97,16),qy,-.53,.052,0);Cc.rotation.z=-Math.PI/2;const Dd=It(pi,Ue,new fe({color:7458798}),-.039,.052,0);Dd.scale.set(.012,.013,.012);const Nd=_c(pi,[new U(0,.043,0),new U(1,.043,0)],new Rm({color:16775646,dashSize:.024,gapSize:.015}));Nd.computeLineDistances();const Fd=It(pi,new Fn(Xe,.0017,6,32),ud,0,.043,0);Fd.rotation.x=Math.PI/2;const Od=document.querySelector("#snooker"),_h=document.querySelector("#playCue"),Fa=document.querySelector("#power"),zd=document.querySelector("#strike"),Xy=document.querySelector("#score"),jy=document.querySelector("#notice");let ke=null,Kn=0,ur=-1;function Bd(){const n=Qn(Et.x,Et.z);if(!n?.table||Zt||ue||Be||Nn)return null;const t=Math.max(0,Math.abs(Math.abs(Et.x)-9.75)-1.18),e=Math.max(0,Math.abs(Et.z-n.z)-.67);return Math.hypot(t,e)<.87?n.table:null}function kd(){if(!On||ke)return;const n=Bd();n&&(kn(),document.pointerLockElement===xn&&document.exitPointerLock(),ke=n,n.saved=n.root.position.clone(),co.add(n.root),n.root.position.set(0,0,0),n.root.rotation.y=0,Kn=-.03,Fa.value="65",document.body.classList.add("atTable"),Od.hidden=!1,Ms.style.display="none",Oa())}function Vd(){if(!ke)return;const n=ke;n.venue.front.add(n.root),n.root.position.copy(n.saved),n.root.rotation.y=Math.PI/2,ke=null,ur=-1,kn(),document.body.classList.remove("atTable"),Od.hidden=!0,Ms.style.display=""}function Oa(){const n=ke;Xy.textContent="Score "+n.score+"   ·   Shots "+n.shots+"   ·   "+(n.target===8?"Finished":"On "+(n.target?fy[n.target]:"any colour")),jy.textContent=n.rolling?"Balls in motion":n.message,zd.disabled=n.rolling||n.target===8}function Hd(){const n=ke;if(!n||n.rolling||n.target===8)return;const t=.16+Number(Fa.value)*.037;Object.assign(n,{first:0,pots:[],rolling:!0,remainder:0}),n.shots++,n.balls[0].vx=Math.cos(Kn)*t,n.balls[0].vz=Math.sin(Kn)*t,Oa()}function Ky(){const n=ke;if(n){for(const t of n.balls)Object.assign(t,{x:t.hx,z:t.hz,vx:0,vz:0,out:!1});Object.assign(n,{target:1,score:0,shots:0,rolling:!1,message:"Drag to aim"}),Kn=-.03,dd(n),Oa()}}document.querySelector("#ccw").onclick=()=>{Kn-=.004};document.querySelector("#cw").onclick=()=>{Kn+=.004};Te&&(_h.textContent="Play snooker");_h.onclick=kd;zd.onclick=Hd;document.querySelector("#rack").onclick=Ky;document.querySelector("#leaveCue").onclick=Vd;function Gd(n){if(!ke||ke.rolling)return;const t=$e?n.clientY:n.clientX,e=$e?innerWidth-n.clientX:n.clientY,i=$e?innerHeight:innerWidth,s=$e?innerWidth:innerHeight,r=ke.balls[0],o=(2*t/i-1)*Un.right-r.x,a=(2*e/s-1)*Un.top-r.z;Math.hypot(o,a)>.012&&(Kn=Math.atan2(a,o))}function Yy(n){const t=ke,e=$e?innerHeight:innerWidth,i=$e?innerWidth:innerHeight,s=Math.max(2.48*i/e,1.35*i/Math.max(100,i-112));if(Un.top=s/2,Un.bottom=-s/2,Un.right=s*e/i/2,Un.left=-Un.right,Un.updateProjectionMatrix(),t.rolling){for(t.remainder+=n;t.rolling&&t.remainder>=1/300;)yy(t,1/300),t.remainder-=1/300;dd(t),t.rolling||Oa()}if(pi.visible=!t.rolling&&t.target!==8,pi.visible){Cc.position.x=-.533-Number(Fa.value)*.0012,Dd.position.x=Cc.position.x+.49;const r=t.balls[0],o=Math.cos(Kn),a=Math.sin(Kn);pi.position.set(r.x,0,r.z),pi.rotation.y=-Kn;let l=Math.min((cr-Xe-Math.sign(o)*r.x)/Math.abs(o),(vi-Xe-Math.sign(a)*r.z)/Math.abs(a));for(const c of t.balls){if(c===r||c.out)continue;const u=c.x-r.x,h=c.z-r.z,f=u*o+h*a,d=u*a-h*o;f>0&&Math.abs(d)<2*Xe&&(l=Math.min(l,f-Math.sqrt(4*Xe*Xe-d*d)))}Nd.scale.x=Fd.position.x=Math.max(.001,l)}Je.render(co,Un)}const Wd=document.querySelector("#drinks"),ta=document.querySelector("#grab"),qd=document.querySelector("#cycleDrink"),Pc=document.querySelector("#putBack"),qe=new je;be.add(qe);let Zt=null,In=[],ms=null,cn=0,Go=null;function io(){const n=Qn(Et.x,Et.z);if(Go!==n){if(Go)for(const s of Go.servings)s.item.visible=s===Zt,s.base.visible=!1;Go=n}if(In=[],n)for(const s of n.servings){const r=Math.hypot(Et.x-s.x,Et.z-s.z);s.base.visible=r<7,s.item.visible=s===Zt||r<7,r<1.56&&!Be&&!Nn&&(s.dist=r,In.push(s))}In.sort((s,r)=>s.dist-r.dist),In.includes(ms)||(ms=null);const t=Zt||ms||In[0];if(Wd.hidden=!t,!t)return;const e=xs[t.id][0],i=(Zt?cn?"Drinking…":Zt.remaining?"Drink · "+e+"  "+Zt.remaining+"/3":"Empty · "+e:"Pick up · "+e)+(Te?"":" [G]");ta.textContent!==i&&(ta.textContent=i),ta.disabled=!!Zt&&(!Zt.remaining||!!cn),qd.hidden=!!Zt||In.length<2,Pc.hidden=!Zt,Pc.disabled=!!cn}function Xd(){if(!(!On||ke||cn)){if(Zt)Zt.remaining&&(cn=1.48);else{if(io(),Zt=ms||In[0],!Zt)return;Zt.item.visible=!1,qe.add(Zt.item),Zt.item.visible=!0,Zt.item.position.set(0,0,0),ms=null,Yd(0)}io(),Zt&&(Zt.item.visible=!0)}}function jd(){if(!Zt||cn||ke)return;const n=Zt;n.base.parent.add(n.item),n.item.position.copy(n.base.position),n.item.position.y+=.004,n.item.rotation.set(0,0,0),n.remaining=3,n.item.children[ma[n.id].liquid].scale.y=1,n.item.children[ma[n.id].liquid].visible=!0;const{arm:t,elbow:e}=$t.limbs[0];t.rotation.set(0,0,1.37),e.rotation.set(0,0,.112),n.item.visible=n.base.visible,Zt=null,qe.visible=!1,io()}function Kd(){!Zt&&In.length>1&&(ms=In[(In.indexOf(ms||In[0])+1)%In.length],io())}ta.onclick=Xd;qd.onclick=Kd;Pc.onclick=jd;function Yd(n){if(!Zt)return;const t=xs[Zt.id][6],e=md[t],i=cn;cn=Math.max(0,cn-n),i>.58&&cn<=.58&&Zt.remaining--;const s=Vt.smoothstep,r=s(1.48-cn,0,.55)*s(cn,0,.5),o=Zt.item.children[ma[Zt.id].liquid];o.scale.y=Vt.damp(o.scale.y,Zt.remaining/3,12,n),o.visible=o.scale.y>.018,qe.visible=!0,Zt.item.visible=!0;const{resident:a,limbs:l}=$t,c=-r*(t>=3?1.08:1.4),u=e*.38;if(Xn||!a.visible){qe.position.set(.176-.15*r,-.236+(.17-e*Math.cos(c*.82))*r-.04*Math.sin(r*Math.PI),-.39+(.267-e*Math.sin(-c*.82))*r),qe.position.applyQuaternion(wt.quaternion).add(wt.position),qe.quaternion.copy(wt.quaternion),qe.rotateX(-c*.82),qe.rotateY(-.25*(1-r));return}const{arm:h,elbow:f}=l[0],d=h.parent,m=new U(-.26,ue?1.27:1.136,.315),v=new U(-.01,1.558,.114);m.lerp(v.add(new U(0,-e*Math.cos(c),-e*Math.sin(c))),r);const p=m.clone().add(new U(-.024,u*Math.cos(c),u*Math.sin(c))).sub(h.position),S=p.length(),A=f.position.length(),y=.338;p.normalize();const _=(A*A+S*S-y*y)/(2*S),E=new U(-.65,-1,0);E.addScaledVector(p,-p.dot(E)).normalize();const C=E.multiplyScalar(Math.sqrt(Math.max(0,A*A-_*_))).addScaledVector(p,_);h.quaternion.setFromUnitVectors(f.position.clone().normalize(),C.clone().normalize());const P=p.multiplyScalar(S).sub(C).normalize().applyQuaternion(h.quaternion.clone().invert());f.quaternion.setFromUnitVectors(new U(-1,0,0),P),qe.position.copy(m).add(d.position).multiply(a.scale).applyQuaternion(a.quaternion).add(a.position),qe.quaternion.copy(a.quaternion),qe.rotateX(c),qe.rotateY(.36)}function Jd(){io(),_h.hidden=!Bd();const n=ue||Ud();if(Wr.hidden=!n,!n)return;const t=(ue?"Stand up":n.sofa?"Sit on sofa":"Sit on chair")+(Te?"":"  [E]");Wr.textContent!==t&&(Wr.textContent=t)}function Zd(){if(On){if(ue)ue=null,Et.copy(ef),wt.rotation.copy(nf),$t.resident.rotation.y=wt.rotation.y+Math.PI;else{const n=Ud();if(!n)return;ef.copy(Et),nf.copy(wt.rotation),ue=n,zr=3.05,Et.set(n.x,n.top+1.6-.88,n.z),$t.resident.rotation.y=n.yaw,wt.rotation.set(Xn?-.08:-.22,n.yaw+(Xn?Math.PI:n.sofa?-.72:n.angle),0,"YXZ")}yh.style.display=ue?"none":"",kn(),Jd(),xr(0,0,0)}}Wr.onclick=()=>{Wr.blur(),Zd()};function Qd(){tn&&za(),On&&(Xn=!Xn,ue&&(wt.rotation.y=ue.yaw+(Xn?Math.PI:ue.sofa?-.72:ue.angle)),Rc.textContent=Xn?"Third person":"First person",wt.rotation.x=Vt.clamp(wt.rotation.x,-1.1,Xn?1.3:.34),xr(0,0,0))}function $d(){On&&!Sn&&ni.hidden&&!ue&&Be===0&&Nn===0&&(Nn=4.85)}Rc.onclick=()=>{Rc.blur(),Qd()};tf.onclick=()=>{tf.blur(),$d()};ps.onpointerdown=n=>{On&&(ps.setPointerCapture(n.pointerId),Mh=n.pointerId,ps.classList.add("active"))};function tp(){Mh=-1,ps.classList.remove("active")}ps.onlostpointercapture=ps.onpointercancel=ps.onpointerup=tp;const Dr=new U,qs=new U;function xr(n,t,e){ys&&fp(ys);const{resident:i,walkPose:s,idleNPC:r,footShadow:o}=$t,a=Math.hypot(t,e),l=a/Math.max(.001,n);if(a>1e-5){const u=Math.atan2(t,e)-i.rotation.y;i.rotation.y+=Math.atan2(Math.sin(u),Math.cos(u))*(1-Math.exp(-18*n))}if((Nn||Be)&&(Be+=n*(Nn-7.5*n),Nn-=15*n,Be<=0&&(Nn=Be=0)),i.position.set(Et.x,Et.y-1.6+Be,Et.z),o.position.y=.009-Be/i.scale.y,o.material.opacity=.81-.39*Be,o.visible=!ue,ue?$t.sitPose():s(a,l,Be),r(he),Xn){i.visible=!1,wt.position.copy(Et),wt.position.y+=Be;return}qs.copy(Et),qs.y+=Be*.68-.42,Dr.set(0,0,1).applyQuaternion(wt.quaternion);let c=3.05;for(let u=.12;u<=3.12;u+=.1){const h=qs.x+Dr.x*u,f=qs.y+Dr.y*u,d=qs.z+Dr.z*u;if(ue?.nova){if(Math.hypot(h-45,d-Ee[7].z-wn)<4.25||f>pe+5.5){c=Math.max(0,u-.12);break}continue}if(ue&&ue.top<0){if(Math.abs(d-Qn(ue.x,ue.z).z)>3.45||h<22||h>32.4||f>pe+3.8){c=Math.max(0,u-.12);break}continue}if(ue){if(Math.abs(h)>13.6||Math.abs(d-Qn(ue.x,ue.z).z)>3.55||f<.65||f>3.05){c=Math.max(0,u-.12);break}continue}if(h>13.55&&Qn(h,d)?.underground){const m=h-5,v=Qn(h,d)?.casino&&m>28.5?pe+5.58:m<17?da(m)+2.77:pe+3.87;if(!Nc(h,d)||f<(Qn(h,d)?.casino&&m>=17?pe:da(m))+.16||f>v){c=Math.max(0,u-.17);break}continue}if(Et.z>7.5){if(!Ed(h,d)||f>wc(d)+3.34||f<wc(d)+.1){c=Math.max(0,u-.12);break}continue}if(d>9.8||d<-73.8||f<Et.y-1.28||Math.abs(h)>4.55&&(f>3.02||!Nc(h,d))){c=Math.max(0,u-.16);break}}zr=Math.min(c,Vt.damp(zr,c,9,n)),i.visible=zr>.76,wt.position.copy(qs).addScaledVector(Dr,zr)}wt.rotation.order="YXZ";function kn(){tp(),di.clear(),no=eo=-1,ds.set(0,0),xh.style.transform=""}function ep(){kn(),Et.set(.25,1.61,6.78),wt.position.copy(Et),wt.rotation.set(-.16,.064,0,"YXZ"),Be=Nn=0,$t&&($t.resident.rotation.y=Math.PI+.064,xr(0,0,0))}ep();const xn=Je.domElement,Jy=document.querySelector("footer");let Ma=!xn.requestPointerLock;function Sh(){const n=document.pointerLockElement===xn?"Mouse to look　 /　 Esc to release":Ma?"Drag to look":"Click to enable mouse look";Jy.textContent="WASD to walk　 /　 "+n+"　 /　 Shift to run　 /　 Space to jump　 /　 V for view"}function np(n,t,e){tn||Sn||!ni.hidden||(wt.rotation.y-=n*e,wt.rotation.x=Vt.clamp(wt.rotation.x-t*e,-1.3,Xn?1.3:.34))}function Uc(){Ma=!0,Sh()}document.addEventListener("pointerlockchange",()=>{kn(),Sh()});document.addEventListener("pointerlockerror",Uc);document.addEventListener("mousemove",n=>{document.pointerLockElement===xn&&np(n.movementX,n.movementY,.0023)});Sh();lh();window.onresize=lh;if(Te){let n=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),i()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const i=()=>requestAnimationFrame(lh);document.addEventListener("fullscreenchange",n),document.addEventListener("webkitfullscreenchange",n),t?.addEventListener?.("change",i),window.visualViewport?.addEventListener("resize",i),e()}window.onblur=()=>{kn(),document.pointerLockElement===xn&&document.exitPointerLock()};const Zy=document.querySelector("#novaReels"),Qy=[0,1,2].map(n=>document.querySelector("#reel"+n));function ip(n){Qy.forEach((t,e)=>{t.textContent="♦♣♥♠7"[n[e]],t.style.color=["#a30d26","#1d3155","#b51d35","#132544","#ae5511"][n[e]],t.animate?.([{transform:"translateY(-12%)",filter:"blur(7px)"},{transform:"translateY(5%)",offset:.8},{transform:"none",filter:"none"}],240+125*e)})}const so=document.querySelector("#pitPlay"),sp=document.querySelector("#casinoUI"),ya=document.querySelector("#pitResult"),$y=document.querySelector("#balance"),rp=document.querySelector("#betA"),Ic=document.querySelector("#betB");let fr=200,Ie=-1,ro=[],vn=[],Xs=[],$s=0;const sf=[["Red","Black"],["Deal"],["Spin"],["Player","Banker"],["Higher","Lower"],["Deal"],["Seven","Other"],["Spin"]],Js=n=>n%13+1,hi=n=>"A23456789TJQK"[n%13]+"♠♥♦♣"[Math.floor(n/13)],Pn=()=>ro.splice(Math.floor(Math.random()*ro.length),1)[0],ns=n=>Math.floor(Math.random()*n);function js(n){let t=n.reduce((e,i)=>e+Math.min(10,Js(i)),0);return t<=11&&n.some(e=>Js(e)===1)&&(t+=10),t}function ea(n,t=""){rp.textContent=n,Ic.hidden=!t,Ic.textContent=t,$y.textContent=fr+" chips  •  Free play"}function bh(){if(fr<10){ea("Refill 200 free chips");return}Ie===4?($s=Pn(),ea("Higher than "+hi($s),"Lower than "+hi($s))):ea(sf[Ie][0],sf[Ie][1])}function Pi(n,t){fr+=t,ya.textContent=n+"  ·  "+(t>0?"+"+t:t===0?"Push":t),vn=[],bh()}function op(n){if(Ie<0)return;if(fr<10){fr=200,ya.textContent="Free refill",bh();return}const t=(e,i)=>Pi(e,i?10:-10);if(vn.length||(ro=Array.from({length:52},(e,i)=>i)),Ie===0){const e=ns(37),i=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(e);t(e+(e?i?" Red":" Black":" Green"),e!==0&&i!==n)}else if(Ie===1){if(vn.length?n||vn.push(Pn()):(vn=[Pn(),Pn()],Xs=[Pn(),Pn()]),!n&&js(vn)<21){ya.textContent=vn.map(hi).join(" ")+" ("+js(vn)+")  •  Dealer "+hi(Xs[0]),ea("Hit","Stand");return}for(;js(Xs)<17&&js(vn)<=21;)Xs.push(Pn());const e=js(vn),i=js(Xs);Pi(vn.map(hi).join(" ")+" ("+e+") vs "+Xs.map(hi).join(" ")+" ("+i+")",e>21?-10:i>21?10:10*Math.sign(e-i))}else if(Ie===2){const e=[ns(5),ns(5),ns(5)];ip(e),Pi(e.map(i=>"♦♣♥♠7"[i]).join("   "),[0,70,5,-10][new Set(e).size])}else if(Ie===3){const e=()=>{const r=Js(Pn());return r<10?r:0};let i=(e()+e())%10,s=(e()+e())%10;if(Math.max(i,s)<8){const r=i<=5?e():-1;r>=0&&(i=(i+r)%10),(r<0?s<=5:s<=2||s===3&&r!==8||s===4&&r>=2&&r<=7||s===5&&r>=4&&r<=7||s===6&&r>=6&&r<=7)&&(s=(s+e())%10)}Pi("Player "+i+"  /  Banker "+s,10*Math.sign(i-s)*(n?-1:1))}else if(Ie===4){ro.splice($s,1);const e=Pn();Pi(hi($s)+" → "+hi(e),10*Math.sign(Js(e)-Js($s))*(n?-1:1))}else if(Ie===5){const e=[Pn(),Pn(),Pn()],i=e.map(Js).sort((o,a)=>o-a),s=e.every(o=>Math.floor(o/13)===Math.floor(e[0]/13)),r=new Set(i).size===3&&(i[2]-i[0]===2||i.join()==="1,12,13");Pi(e.map(hi).join("  "),r&&s?400:i[0]===i[2]?300:r?60:s?30:new Set(i).size===2?10:-10)}else if(Ie===6){const e=ns(6)+1,i=ns(6)+1;Pi(e+" + "+i+" = "+(e+i),e+i===7?n?-10:50:n?2:-10)}else{const e=[0,5,0,10,0,15,0,50][ns(8)];Pi("Wheel landed on "+e,e-10)}}function Ah(){if(Et.x<22.2||ue||Be)return;const n=t=>Math.hypot(Et.x-5-t.d,Et.z-Ee[7].z-t.x)<2.45;return pa.find(n)||dh.find(n)}function ap(){const n=Ah();!n||Ie>=0||(kn(),document.pointerLockElement===xn&&document.exitPointerLock(),Ie=n.i,Zy.hidden=Ie!==2,Ie===2&&ip([4,4,4]),sp.hidden=!1,so.hidden=!0,document.querySelector("#pitName").textContent=n.name,ya.textContent=["Pick a colour • zero loses","Reach 21 without going over","Pair +5 • triple +70","Closest to nine wins","Ace low • ties push","Pair or better wins","Seven +50 • Other +2","Spin for up to 50 chips"][Ie],ro=Array.from({length:52},(t,e)=>e),bh())}function lp(){vn.length&&(fr-=10),Ie=-1,vn=[],sp.hidden=!0,kn()}rp.onclick=()=>op(!1);Ic.onclick=()=>op(!0);so.onclick=ap;document.querySelector("#pitExit").onclick=lp;window.onkeydown=n=>{if(Sn||!ni.hidden){!n.repeat&&(n.code==="Escape"||n.code==="KeyE")&&vh();return}if(On&&Et.z>16&&n.code==="KeyE"&&!n.repeat){Cd();return}if(Ie>=0){n.code==="Escape"&&lp();return}if(On&&n.code==="KeyP"&&!n.repeat&&Ah()){ap();return}if(!(!On||n.altKey||n.ctrlKey||n.metaKey)){if(ke){if(n.code==="Escape")Vd();else{if(n.target===Fa)return;n.code==="Space"&&n.target?.tagName!=="BUTTON"?(n.preventDefault(),n.repeat||Hd()):(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(Kn+=n.code==="ArrowLeft"?-.004:.004)}return}if(n.code==="KeyG"||n.code==="KeyB"||n.code==="KeyR"){n.repeat||(n.code==="KeyG"?Xd:n.code==="KeyB"?Kd:jd)();return}if(n.code==="KeyC"&&!n.repeat){za();return}if(n.code==="KeyP"){n.repeat||kd();return}if(n.code==="KeyE"){n.repeat||Zd();return}if(n.code==="Space"){if(n.target?.tagName==="BUTTON"&&document.pointerLockElement!==xn)return;n.preventDefault(),n.repeat||$d()}else n.code==="KeyV"?n.repeat||Qd():di.add(n.code)}};window.onkeyup=n=>di.delete(n.code);window.onpointerdown=n=>{if(!(Sn||!ni.hidden)&&!(Ie>=0)){if(ke){n.target===xn&&(ur=n.pointerId,xn.setPointerCapture(ur),Gd(n));return}if(On&&!n.target.closest("button")){if(n.pointerType==="mouse"&&n.target===xn&&!Ma){if(n.button!==0||document.pointerLockElement===xn)return;try{Promise.resolve(xn.requestPointerLock()).catch(Uc)}catch{Uc()}if(!Ma)return}Pd.contains(n.target)?no=n.pointerId:(eo=n.pointerId,Ec=n.clientX,Tc=n.clientY),n.target.setPointerCapture(n.pointerId)}}};window.onpointermove=n=>{if(ke){n.pointerId===ur&&Gd(n);return}if(n.pointerId===eo){const t=n.clientX-Ec,e=n.clientY-Tc;np($e?e:t,$e?-t:e,.005),Ec=n.clientX,Tc=n.clientY}if(n.pointerId===no){const t=Pd.getBoundingClientRect(),e=n.clientX-t.x-54,i=n.clientY-t.y-54;ds.set($e?i:e,$e?-e:i).divideScalar(42).clampLength(0,1),xh.style.transform="translate("+ds.x*42+"px,"+ds.y*42+"px)"}};window.onpointercancel=window.onpointerup=n=>{n.pointerId===ur&&(ur=-1),n.pointerId===eo&&(eo=-1),n.pointerId===no&&(no=-1,ds.set(0,0),xh.style.transform="")};const Ms=document.createElement("div");Ms.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(Ms);function Qn(n,t){if(n>=33.1&&t<-3.7&&t>-31.3||n>=22.15&&t<-16.01&&t>-24)return Ee[7];if(Math.abs(n)<4.3)return null;const e=Math.floor((8-t)/8);return Ee[e*2+(n>0?1:0)]}async function rf(n){const[t,e]=(await fa.get(Jf(1,"base")[n])).trim().split("."),i=Uint8Array.from(atob(t),_=>_.charCodeAt(0)),s=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(s).arrayBuffer()),o=new DataView(r.buffer),a=o.getUint32(0,!0),l=o.getUint32(4,!0);if(8+13*a+l*2!==r.length||a>65535)throw Error("Invalid NPC data");const c=new De,u=new Float32Array(a*3),h=new Float32Array(a*3),f=new Float32Array(a*2),d=new Float32Array(a*3),m=new Float32Array(a*3),v=(_,E)=>r[8+_*a+E]+256*r[8+(_+1)*a+E],x=(_,E)=>_>=2**(E-1)?_-2**E:_;for(let _=0;_<a;_++){const E=_*3;for(let R=0;R<3;R++)u[E+R]=x(v(2*R,_),16)/12e3,h[E+R]=x(r[8+(10+R)*a+_],8)/127;f[_*2]=v(6,_)/65535,f[_*2+1]=v(8,_)/65535;const C=u[E],P=u[E+1],g=u[E+2],M=Vt.smoothstep(P,1.43,1.53),b=Vt.smoothstep(P,1.02,1.4);d[E+1]=.005*b,d[E+2]=.006*b*(1-M),m[E]=M*(.12*g-.0072*C),m[E+2]=M*(-.12*C-.0072*g)}const p=new Uint16Array(l);let S=0;for(let _=0;_<l;_++){if(S=S+o.getUint16(8+a*13+_*2,!0)&65535,S>=a)throw Error("NPC triangle outside vertex range");p[_]=S}c.setIndex(new Se(p,1)),c.setAttribute("position",new Se(u,3)),c.setAttribute("normal",new Se(h,3)),c.setAttribute("uv",new Se(f,2)),c.morphTargetsRelative=!0,c.morphAttributes.position=[new Se(d,3),new Se(m,3)];const A=await new nh().loadAsync("data:image/webp;base64,"+e);A.colorSpace=Le;const y=new Me(c,new _n({map:A,side:n?Ke:xi,alphaTest:n?.42:0,roughness:.78,emissiveMap:A,emissive:7630968}));return y.receiveShadow=!0,y}function t_(n,t){const e=n.geometry.clone(),{position:i,uv:s,normal:r}=e.attributes,o=Vt.smoothstep;for(let a=0;a<i.count;a++){const l=i.getX(a),c=i.getY(a),u=i.getZ(a),h=o(c,1.485,1.545),f=Math.exp(-(((c-1.59)/.04)**2));i.setXYZ(a,l*(1+h*(.035+.09*f)),c-.012*h,u*(1-.052*h))}if(!t){let a=function(x,p,S){const A=f.length/3,y=24;p.forEach(([_,E,C,P,g],M)=>{for(let b=0;b<=y;b++){const R=b/y*Math.PI*2,L=Math.sin(R),N=Math.cos(R);if(f.push(x*E+P*L,_,C+g*N),m.push(L,0,N),d.push(S?.3+.04*L:.776+.02*L,S?.31+(_-l)*.8:.14+(_-.06)*.093),b<y&&M>0){const V=A+M*(y+1)+b;c.push(V-y-1,V-y,V,V-y,V+1,V)}}})};const l=.689,c=[],u=new Set,h=e.index.array;for(let x=0;x<h.length;x+=3){const p=[h[x],h[x+1],h[x+2]];if(p.every(S=>S<4500)){if(p.every(S=>i.getY(S)<.689))continue;for(const S of p)i.getY(S)<.689&&u.add(S)}c.push(...p)}for(const x of u)i.setY(x,.689);const f=Array.from(i.array),d=Array.from(s.array),m=Array.from(r.array),v=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const x of[-1,1])a(x,v,!1),a(x,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(c);for(const[x,p,S]of[["position",f,3],["uv",d,2],["normal",m,3]])e.setAttribute(x,new ie(p,S));e.morphAttributes.position=e.morphAttributes.position.map(x=>{const p=new Float32Array(f.length);return p.set(x.array),new Se(p,3)})}return new Me(e,n.material)}function e_(n,t){const e=new _n({color:15316848,metalness:.35,roughness:.38}),i=new _n({color:1475718,roughness:.63}),s=new _n({color:3153434,roughness:.63}),r=new _n({color:1384748});function o(u,h,f,d,m,v){const x=new Me(h,f);return x.position.set(d,m,v),u.add(x),x}o(n,new bs(.067,24,16),s,0,1.758,-.023).scale.set(1.06,.84,.96),o(n,new Fn(.048,.008,8,32),i,0,1.719,-.016).rotation.x=Math.PI/2;for(let u=0;u<6;u++){const h=o(n,new Fn(.059,.009,7,28),s,0,1.758,-.023);h.rotation.y=u*.53,h.scale.y=.84}for(const u of[-1,1])o(n,new Fn(.031,.0028,8,32),r,u*.037,1.619,.153).scale.y=.87,o(n,new Dn(.004,.004,.137),e,u*.071,1.622,.089).rotation.y=-u*.15;o(n,new Dn(.015,.003,.003),e,0,1.626,.155);const l=new Ea([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(u=>new U(...u)));o(t,new ao(l,48,.013,8),r,0,0,0);const c=o(t,new Dn(.179,.143,.07),i,-.088,1.018,.146);o(c,new Dn(.18,.066,.012),i,0,.033,.041),o(c,new Dn(.033,.023,.012),e,0,.002,.052),c.rotation.z=.14}const hn=[];function n_(){const e=new Uint16Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=2*Math.PI*(r/256-.5),a=Math.PI*(s/128-.5),l=(d,m,v,x)=>Math.exp(-(((o-d)/v)**2+((a-m)/x)**2)),c=l(-2.7,.19,.13,.53)*6,u=l(.25,.27,.14,.46)*5,h=l(1.98,.52,.32,.15)*7+l(-.9,.65,.4,.1)*4,f=[h+c+.14*u,h*.89+c*.14+u*.73,h*.8+.4*c+u,1];for(let d=0;d<4;d++)e[(s*256+r)*4+d]=q0.toHalfFloat(f[d])}const i=new pr(e,256,128,yn,_s);return i.mapping=na,i.needsUpdate=!0,i}const Nr=ah?n_():null;async function Ui(n,t=3,e=null){const[i,s,r]=(await Ho(n,t)).split("."),o=Uint8Array.from(atob(i),A=>A.charCodeAt(0)),a=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),l=await new Response(a).arrayBuffer(),[c,u]=new Uint32Array(l,0,2);if(c>65535||8+c*21+u*2!==l.byteLength)throw Error("Invalid FBX part "+n);const h=new Uint8Array(l,8),f=new De;let d=0;function m(A,y,_,E=1,C=!1){const P=new _(c*y);for(let g=0;g<y;g++){const M=d*c;for(let b=0;b<c;b++){let R=h[M+b];_===Float32Array&&(R+=256*h[M+c+b],A==="position"&&R>=32768&&(R-=65536)),P[b*y+g]=R/E}d+=_===Float32Array?2:1}f.setAttribute(A,new Se(P,y,C))}m("position",3,Float32Array,16e3),m("uv",2,Float32Array,65535),m("normal",3,Int8Array,1,!0),m("skinIndex",4,Uint8Array),m("skinWeight",4,Uint8Array,1,!0),f.setIndex(new Se(new Uint16Array(l.slice(8+c*21)),1));const v=async A=>{const y=await new nh().loadAsync("data:image/webp;base64,"+A);return y.anisotropy=Te?2:4,y};if(t==="harpy"){const[A,y]=await Promise.all([v(s),v(r)]);A.colorSpace=Le;const _=new gi(f,new _n({map:A,normalMap:y,normalScale:new ct(.48,.48),side:Ke,roughness:.57,envMap:Nr,envMapIntensity:.54}));return _.name="harpy",_.receiveShadow=!0,_.frustumCulled=!1,_}if(t===9){const[A,y]=await Promise.all([v(s),v(r)]);A.colorSpace=y.colorSpace=Le;const _={Skin:{map:e[0].material.map,normalMap:e[0].material.normalMap,normalScale:new ct(.5,.5)},Eyes:{map:e[1].material.map,roughness:.21},"Honey brown":{color:8737586},Ivory:{map:A,roughness:.39},Sand:{map:y,roughness:.72},Camel:{color:10844245,roughness:.32},Sash:{color:7357222},Brass:{color:16235878,metalness:.78,roughness:.23},Scarf:{color:15911835}};let E=0;const C=qf.groups.map(([g,M],b)=>(f.addGroup(E,M,b),E+=M,new _n({side:Ke,roughness:.55,envMap:Nr,envMapIntensity:.5,..._[g]})));if(E!==u)throw Error("Invalid Mira material groups");const P=new gi(f,C);return P.name="mira",P.receiveShadow=!0,P.frustumCulled=!1,P}const x=await v(n==="body"?await Ho(ch?"ultra":"skin"):s);x.colorSpace=Le;const p=n==="body"?new wm({map:x,normalMap:await v(await Ho("normal")),normalScale:new ct(.85,.85),roughnessMap:await v(await Ho("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:Nr,envMapIntensity:.86,side:Ke}):new _n({map:x,roughness:n==="eyes"?.24:.76,side:Ke});r&&(p.normalMap=await v(r),p.normalScale.setScalar(.55)),(n==="eyes"||n==="hair")&&(p.envMap=Nr,p.envMapIntensity=n==="eyes"?1.1:.35,p.roughness=n==="eyes"?.16:.42),n==="hair"&&(p.alphaTest=.37,p.alphaToCoverage=!0),t!==3&&(p.envMap=Nr,p.envMapIntensity=.43,p.roughness=.52,n==="kai"||n==="lin"?cp(p,t===6):n==="brown"||n==="hazel"?p.roughness=.16:(p.alphaTest=.32,p.color.set(t===5?4731178:6564150)));const S=new gi(f,p);return S.name=n,S.receiveShadow=!0,S.frustumCulled=!1,S}function i_(n){return n.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",i=e?t.geometry.clone():t.geometry,s=t.material.clone();if(t.name==="hair"&&s.color.set(4597046),e){const o=i.attributes.position,a=new Float32Array(o.count),l=Vt.smoothstep;for(let c=0;c<o.count;c++){const u=Math.abs(o.getX(c)),h=o.getY(c),f=o.getZ(c),d=l(f,-.05,.09),m=1.334+d*(.076+.03*l(u,0,.078))-.075*l(u,.115,.18),v=Math.min(h-1.229,m-h,.184-u),x=Math.min(h-1.292,1.517-h,.013-Math.abs(u-.092-.019*l(h,1.32,1.5))),p=1.043+.033*l(u,.04,.175),S=.802+(.136+.044*d)*l(u,.032,.192),A=Math.min(p-h,h-S,.218-u);if(a[c]=Math.max(v,x,A),v>0&&f>.17){const y=l(v,0,.028);o.setZ(c,f+y*(.003-.84*Math.max(0,f-.246)))}h>1.505&&h<1.623&&o.setX(c,o.getX(c)*(1-.084*Math.sin((h-1.505)*Math.PI/.118)))}i.setAttribute("fabricDistance",new Se(a,1)),s.color.set(16769743),s.customProgramCacheKey=()=>"mali-swimwear-v1",s.onBeforeCompile=c=>{c.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
`+c.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vFit=fabricDistance;
     vWeave=position.xy;
    `),c.fragmentShader=`varying float vFit; varying vec2 vWeave;
`+c.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float seamWidth=clamp(fwidth(vFit)*0.55,0.0004,0.003);
      float fabric=smoothstep(-seamWidth,seamWidth,vFit);
      float piping=1.0-smoothstep(0.006-seamWidth,0.006+seamWidth,vFit);
      float stripe=0.5+0.5*cos(171.0*(vWeave.y-abs(vWeave.x)*0.46));
      vec3 teal=mix(vec3(0.003,0.17,0.19),vec3(0.005,0.43,0.38),stripe);
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(teal,vec3(0.97,0.56,0.13),piping),fabric);
     `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,mix(0.56,0.29,piping),fabric);
     `).replace("#include <normal_fragment_maps>",`
      vec3 fabricNormal=normal;
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,fabricNormal,fabric));
     `)}}const r=new gi(i,s);return r.name=t.name,r.receiveShadow=!0,r.frustumCulled=!1,r})}const Di=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function cp(n,t){n.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vGarment=position;
  `),e.fragmentShader=`varying vec3 vGarment;
`+e.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   float across=abs(vGarment.x);
   float high=vGarment.y;
   float collar=${t?"1.395":"1.478"}+0.052*smoothstep(0.0,0.093,across);
   float sleeve=${t?"0.208":"0.342"};
   float hem=${t?"0.80":"0.635"};
   float waist=${t?"1.101":"1.036"};
   float edge=min(min(high-hem,collar-high),sleeve-across);
   float cloth=smoothstep(-0.003,0.003,edge);
   vec3 topDye=${t?"vec3(0.93,0.09,0.055)":"vec3(0.012,0.044,0.14)"};
   vec3 shortsDye=${t?"vec3(0.021,0.078,0.18)":"vec3(0.42,0.29,0.16)"};
   vec3 dye=high>waist?topDye:shortsDye;
   float trim=min(abs(high-waist),min(abs(high-hem-0.021),abs(collar-high-0.009)));
   dye=mix(vec3(0.96,0.78,0.51),dye,smoothstep(0.004,0.007,trim));
   diffuseColor.rgb=mix(diffuseColor.rgb,dye,cloth);
  `)}}function hp(n){const t=n.getAttribute("normal");n.deleteAttribute("normal"),n.computeVertexNormals();const e=n.getAttribute("normal"),i=new U;for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),i.lengthSq()<.5&&(i.fromBufferAttribute(t,s),i.lengthSq()<.5&&i.set(0,1,0),i.normalize(),e.setXYZ(s,i.x,i.y,i.z))}function up(n){const e=new Uint8Array(262144);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(s*256+r)*4,a=(r*157+s*97+r*s*17)%113/113,l=n?(r+s)%8<4:(r>>2^s>>2)&1,c=n?r%64<3||s%64<3:(r+s)%128<3,u=Math.floor(180+l*38+a*30-(c?43:0));e[o]=e[o+1]=e[o+2]=u,e[o+3]=255}const i=new pr(e,256,256);return i.wrapS=i.wrapT=gs,i.generateMipmaps=!0,i.minFilter=$n,i.magFilter=Mn,i.needsUpdate=!0,i}function s_(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Vt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),u=s.getZ(a);const h=r(c,1.535,1.58)*(1-r(c,1.595,1.67));if(l*=1+.135*h,u+=.008*h*r(u,.01,.06),t.name==="parted"){const f=r(c,1.71,1.8);c+=f*(.03+.012*Math.cos(72*l)),l+=.026*f,u+=.021*f}if(t.name==="kai"){const f=r(c,.89,1.04)*(1-r(c,1.43,1.52))*(1-r(Math.abs(l),.17,.24));l*=1+.115*f,u*=1+.15*f;const d=r(c,.095,.2)*(1-r(c,.73,.92));if(l+=(l-Math.sign(l)*.082)*d*.17,u*=1+.15*d,c<.15){const m=1-r(c,.085,.15);l+=(l-Math.sign(l)*.082)*m*.17,u*=1+m*.095,c+=.012*m*r(c,.014,.045)}}s.setXYZ(a,l,c,u)}if(hp(e),t.name==="parted"&&i.color.set(16768957),t.name==="kai"){i.color.set(16777215);const a=up(!1);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"arin-woven-2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vCut;
`+l.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vCut=position;
    `),l.fragmentShader=`uniform sampler2D uTextile; varying vec3 vCut;
`+l.fragmentShader.replace("#include <map_fragment>",`
     #include <map_fragment>
     float h=vCut.y;
     float ax=abs(vCut.x);
     float collar=1.474+0.07*smoothstep(0.0,0.079,ax);
     float coverage=1.0-smoothstep(-0.002,0.002,max(h-collar,ax-0.704));
     float opening=0.034+0.054*smoothstep(1.1,1.5,h);
     float frontPanel=step(0.0,vCut.z);
     float zipper=abs(ax-opening);
     vec3 trim=vec3(0.95,0.48,0.11);
     vec3 charcoal=vec3(0.115,0.153,0.24);
     vec3 jacket=vec3(0.65,0.065,0.08);
     if(ax>0.25)jacket*=0.69;
     if(ax>0.65||h<1.03)jacket=charcoal;
     if(abs(ax-0.672)<0.006||abs(h-1.012)<0.005)jacket=trim;
     if(frontPanel>0.5){
      if(ax<opening)jacket=vec3(0.82,0.74,0.60);
      if(zipper<0.004)jacket=trim;
      if(length(vec2(vCut.x-0.112,h-1.343))<0.021)jacket=trim;
     }
     vec3 dye=h>0.985?jacket:charcoal;
     if(h<0.138)dye=h<0.024?vec3(0.67,0.59,0.48):vec3(0.047,0.022,0.017);
     vec2 clothUV=vec2(vCut.x+vCut.z*.37,vCut.y+vCut.z*.19);
     float weave=texture2D(uTextile,clothUV*4.0).r;
     vec3 baseSkin=pow(max(diffuseColor.rgb,vec3(0.0)),vec3(0.89));
     diffuseColor.rgb=mix(baseSkin,dye*(0.42+0.79*weave),coverage);
    `).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(roughnessFactor,h<0.138?0.31:(h>0.985?0.46:0.78),coverage);
    `)}}const o=new gi(e,i);return o.name="arin-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function r_(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Vt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),u=s.getZ(a);const h=r(c,1.46,1.52)*(1-r(c,1.53,1.59));if(l*=1+.09*h,u+=h*.006*r(u,-.04,.01),t.name==="longhair"){const f=r(c,1.64,1.735);l-=.022*f,c+=.018*f;const d=1-r(u,-.115,-.06);c+=d*.055*(1-r(c,1.49,1.64)),u-=.018*d}if(t.name==="lin"){const f=r(c,.96,1.09)*(1-r(c,1.4,1.49))*(1-r(Math.abs(l),.13,.21));l*=1+.105*f,u+=.12*f*(u+.065);const d=r(c,.085,.19)*(1-r(c,.68,.92));l+=(l-Math.sign(l)*.082)*.24*d,u+=(u+.05)*.25*d;const m=1-r(c,.06,.13);l+=(l-Math.sign(l)*.082)*.135*m,u+=.012*m*r(u,-.025,.05)}s.setXYZ(a,l,c,u)}if(hp(e),t.name==="longhair"&&i.color.set(16762018),t.name==="lin"){i.color.set(16777215);const a=up(!0);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"nara-teal-twill-v2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vTailor;
`+l.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vTailor=position;
    `),l.fragmentShader=`uniform sampler2D uTextile; varying vec3 vTailor;
`+l.fragmentShader.replace("#include <map_fragment>",`
     #include <map_fragment>
     float h=vTailor.y;
     float ax=abs(vTailor.x);
     float neckEdge=1.398+0.067*smoothstep(0.0,0.086,ax);
     float fabric=1.0-smoothstep(-0.002,0.002,max(h-neckEdge,ax-0.54));
     vec3 brass=vec3(0.94,0.5,0.12);
     vec3 jacket=vec3(0.022,0.42,0.38);
     float lapel=0.035+0.048*smoothstep(1.18,1.46,h);
     if(vTailor.z> -0.052){
      if(ax<lapel)jacket=vec3(0.85,0.72,0.53);
      else if(ax<lapel+0.017)jacket=vec3(0.012,0.18,0.215);
      if(abs(ax-lapel)<0.0025||length(vec2(vTailor.x+0.098,h-1.329))<0.012)jacket=brass;
     }
     if(abs(ax-0.521)<0.004)jacket=brass;
     vec2 plaid=vTailor.xy*45.0;
     vec2 lines=smoothstep(vec2(0.35),vec2(0.47),abs(fract(plaid)-0.5));
     float fade=1.0-smoothstep(0.14,0.55,max(fwidth(plaid.x),fwidth(plaid.y)));
     vec3 suit=vec3(0.43,0.48,0.57)*(1.0-0.24*fade*(lines.x+lines.y));
     vec3 dye=h>1.056?jacket:suit;
     if(abs(h-1.044)<0.014)dye=ax<0.022&&vTailor.z>0.0?brass:vec3(0.03,0.016,0.021);
     if(h<0.14)dye=h<0.025?vec3(0.011):vec3(0.078,0.025,0.026);
     vec2 clothUV=vec2(vTailor.x+vTailor.z*.37,vTailor.y+vTailor.z*.19);
     float weave=texture2D(uTextile,clothUV*4.0).r;
     vec3 baseSkin=pow(max(diffuseColor.rgb,vec3(0.0)),vec3(0.89));
     diffuseColor.rgb=mix(baseSkin,dye*(0.42+0.79*weave),fabric);
    `).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(roughnessFactor,h<0.14?0.27:(h>1.056?0.48:0.79),fabric);
    `)}}const o=new gi(e,i);return o.name="nara-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function Wn(n,t,e=!1,i=!1,s=null){const r=new je,o=s?.profile??ha[(s?.id??(i?4:e?3:t?2:1))-1];r.name=o.title,r.visible=!1,be.add(r);const a=[],l=new je;r.add(l);const c=new Mc,u=[];function h(P,g,M,b){const R=new Mc;return R.position.set(g,M,b),P.add(R),R}const f=[c];for(const P of[-1,1]){const g=h(c,P*.09,.94,0),M=h(g,0,-.42,0),b=h(M,0,-.42,0),R=h(c,P*.156,1.406,0),L=h(R,P*.064,-.25,-.025);u.push({hip:g,knee:M,ankle:b,arm:R,elbow:L}),f.push(g,M,b,R,L)}let d;if(e){for(const[P,g]of[-1,1].entries()){const{hip:M,knee:b,ankle:R,arm:L,elbow:N}=u[P];if(s){M.position.set(g*.082,...s.hip),b.position.set(0,...s.knee),R.position.set(0,...s.foot),L.position.set(g*s.shoulder[0],s.shoulder[1],s.shoulder[2]),N.position.set(g*s.elbow[0],0,s.elbow[1]);continue}M.position.set(g*.055,.961,-.003),b.position.set(g*.061,-.46,.015),R.position.set(g*.011,-.395,-.019),L.position.set(g*.162,1.404,.02),N.position.set(g*.143,-.21,-.008)}d=h(c,0,...s?s.neck:[1.5,.008]),f.push(d)}function m(P){const g=P.geometry,M=g.attributes.position,b=new Uint16Array(M.count*4),R=new Float32Array(M.count*4),L=Vt.smoothstep;for(let V=0;V<M.count;V++){const O=M.getX(V),X=M.getY(V),z=4*V,Q=O<0?1:6,nt=L(Math.abs(O),.149,.172)*L(X,t?.72:.65,t?.748:.72)*(1-L(X,1.32,1.47)),ht=(1-nt)*(1-L(X,.83,1.03))*L(Math.abs(O),0,.05),Tt=1-L(X,.45,.58),Ot=1-L(X,.065,.15),zt=1-L(X,1.1,1.21);b[z+1]=Q,b[z+2]=Q+1,b[z+3]=Q+2,R[z]=1-ht,R[z+1]=ht*(1-Tt),R[z+2]=ht*(Tt-Ot),R[z+3]=ht*Ot,nt>0&&(b[z+2]=Q+3,b[z+3]=Q+4,R[z]=1-nt-ht,R[z+2]=nt*(1-zt),R[z+3]=nt*zt)}g.setAttribute("skinIndex",new Se(b,4)),g.setAttribute("skinWeight",new Se(R,4));const N=new gi(g,P.material);return N.add(c),N.bind(new aa(f)),N.receiveShadow=!0,N.frustumCulled=!1,N}const v={phase:0,speed:0,pause:o.pause,goal:new U(o.goal[0],0,o.goal[1]),pace:1.04,blocked:0};function x(){const P=r.position,g=v.goal;do g.set((Math.random()-.5)*7.3,0,Vt.clamp(P.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(g.x-P.x,g.z-P.z)<4);v.pace=(t?.77:.86)+Math.random()*.4}function p(P,g,M=0){const b=s?.id===7?Vt.smoothstep(g,2.4,5):0,R=s?.id===7?1.48+.92*b:t?.99:1.08;v.phase=(v.phase+P/R)%1;const L=Vt.smoothstep(g,0,.79),N=Math.sin(v.phase*Math.PI*2),V=L*(.012+.037*(1-N*N));c.position.set(.021*N*L,-V,0);for(let O=0;O<2;O++){const{hip:X,knee:z,ankle:Q,arm:nt,elbow:ht}=u[O],Tt=(v.phase+O*.5)%1,Ot=Math.max(0,Tt*2-1),zt=L*Math.min(.405,R*.25)*(Tt<.5?1-4*Tt:-Math.cos(Math.PI*Ot)),Bt=L*(.096+.085*b)*Math.sin(Math.PI*Ot)**2,K=.84-V-Bt,J=Math.acos(Math.min(1,Math.hypot(K,zt)/.84));X.rotation.x=-Math.atan2(zt,K)-J,z.rotation.x=2*J,Q.rotation.x=-X.rotation.x-z.rotation.x,nt.rotation.x=zt*.94,ht.rotation.x=-L*.13-zt*.23-b*.55,M>0&&(X.rotation.x-=M*(O?.34:.67),z.rotation.x+=M*.8,nt.rotation.x+=M*(O?-.4:.4))}l.position.copy(c.position)}function S(){c.position.set(0,0,0);for(const{hip:P,knee:g,ankle:M,arm:b,elbow:R}of u)P.rotation.x=-1.52,g.rotation.x=1.66,M.rotation.x=-.14,b.rotation.x=-.32,R.rotation.x=-.91}function A(P){if(!r.visible)return;const g=r.position,M=v,b=M.goal,R=b.x-g.x,L=b.z-g.z,N=Math.hypot(R,L);if(M.pause>0){M.pause-=P,M.pause<=0&&N<.35&&x(),p(0,0);return}if(N<.05){M.pause=1+Math.random()*3,M.speed=0,p(0,0);return}const V=Et.x-g.x,O=Et.z-g.z,X=(V*R+O*L)/N,z=(V*L-O*R)/N;let Q=Math.atan2(R,L);if(X>0&&X<1.75&&Math.abs(z)<.98){const J=Math.abs(g.x)>2.9?-Math.sign(g.x*L||1):z>=0?-1:1;Q+=J*1.29*(1-Math.abs(z))*(1-X/2.4)}for(const J of hn){if(J.resident===r)continue;const dt=J.resident.position,Lt=dt.x-g.x,yt=dt.z-g.z,Jt=(Lt*R+yt*L)/N,Ne=(Lt*L-yt*R)/N;Jt>0&&Jt<2&&Math.abs(Ne)<.94&&(Q+=(Ne>.04?-1:1)*1.38*(1-Math.abs(Ne))*(1-Jt/2.5))}const nt=Q-r.rotation.y,ht=Math.atan2(Math.sin(nt),Math.cos(nt));r.rotation.y+=Vt.clamp(ht,-P*3.3,P*3.3);const Tt=Math.min(M.pace,N*2.6)*Math.max(0,Math.cos(ht));M.speed+=Vt.clamp(Tt-M.speed,-P*3,P*1.8);const Ot=Vt.clamp(g.x+Math.sin(r.rotation.y)*P*M.speed,-3.88,3.88),zt=Vt.clamp(g.z+Math.cos(r.rotation.y)*P*M.speed,-71,7);let Bt=Math.hypot(Ot-g.x,zt-g.z);const K=Math.hypot(Ot-Et.x,zt-Et.z);K<.66&&K<Math.hypot(V,O)&&(Bt=0);for(const J of hn){if(J.resident===r)continue;const dt=J.resident.position;Math.hypot(Ot-dt.x,zt-dt.z)<.76&&(Bt=0)}Bt>0&&g.set(Ot,g.y,zt),M.blocked=Bt<P*.08?M.blocked+P:0,M.blocked>1.15&&(x(),M.blocked=0),p(Bt,Bt/Math.max(P,1e-4))}if(e){r.add(c),c.updateMatrixWorld(!0);const P=new aa(f);for(const g of n)g.bind(P),r.add(g);for(const[g,M]of[-1,1].entries())if(s?.id!=="harpy"){if(s){u[g].arm.rotation.z=-M*(s.id===9?1.24:s.id===8?1.32:s.id===6?1.36:s.id===7?1.37:1.43),u[g].elbow.rotation.z=-M*.112;continue}u[g].arm.rotation.z=-M*.352,u[g].elbow.rotation.z=-M*.15}s?.id===8&&r.scale.set(1.035,.987,1.06),s?.id===7&&r.scale.set(1.055,1.032,1.055),i&&(r.scale.set(.965,.943,.97),v.pace=.94)}else{const P=m(n[0]);a.push(P,n[1]),r.add(P),l.add(n[1])}r.position.set(...o.spawn.slice(0,3)),r.rotation.y=o.spawn[3],r.visible=!0,An.shadow.needsUpdate=!0;const y=xe;xe=r,Ys(0,.009,0,.83,.62,.81),xe=y;function _(P){if(e){s&&(P+=o.pause*2),i&&(P+=3.4),d.rotation.y=Math.sin(P*.67)*.16,d.rotation.x=Math.cos(P*1.52)*.024;return}t&&(P+=2.19);for(const g of a)g.morphTargetInfluences[0]=Math.sin(P*1.78)*.5+.5,g.morphTargetInfluences[1]=Math.sin(P*.64)*.65+.18*Math.sin(P*1.17)}const E=new je;t&&(r.scale.set(.98,.916,.97),l.add(E),e_(E,l));const C=s?.id==="harpy"?[1.517,.088]:e?s?s.id===5?[1.645,.106]:[1.568,.063]:[1.616,.144]:[1.562,.15];return{resident:r,limbs:u,walker:l,lip:new U(0,...C),reach:h_(s?.id??(e?3:1)),stroll:v,animatedParts:a,roam:A,idleNPC:_,head:E,walkPose:p,sitPose:S,footShadow:r.children.find(P=>P.geometry===ed)}}async function o_(){const n=await Ui("harpy","harpy"),e=Wn([n],!1,!0,!1,{id:"harpy",profile:Fc,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]});hn.push(e)}const Il=new WeakMap;function a_(n){if(n.index.count<4500)return n;if(Il.has(n))return Il.get(n);const{position:t,uv:e}=n.attributes,i=new Map,s=new Uint32Array(t.count),r=[];for(let l=0;l<t.count;l++){const c=t.getY(l)>1.48?.018:.034,u=Math.round(t.getX(l)/c)+128*Math.round(t.getZ(l)/c)+16384*Math.round(t.getY(l)/c);let h=i.get(u);h===void 0&&(i.set(u,l),h=l),s[l]=Math.abs(e.getX(l)-e.getX(h))+Math.abs(e.getY(l)-e.getY(h))<.072?h:l}const o=n.index.array;for(let l=0;l<o.length;l+=3){const c=s[o[l]],u=s[o[l+1]],h=s[o[l+2]];c!==u&&c!==h&&u!==h&&r.push(c,u,h)}const a=new De;for(const[l,c]of Object.entries(n.attributes))a.setAttribute(l,c);return a.setIndex(r),Il.set(n,a),a}function Ll(n){const t=[],e=[16777215,16748203,8760063,14263039,16764816,9306111];function i(a,l,c,u,h){const d=hn[a].resident.children.filter(S=>S.isSkinnedMesh).map(S=>{const A=S.material.clone();if(A.onBeforeCompile=S.material.onBeforeCompile,A.customProgramCacheKey=S.material.customProgramCacheKey,/body|eye|kai|lin|hair/i.test(S.name)||A.color.multiply(new Pt(e[h%6])),n.casino&&a>=4){const _=u==="staff"||u==="dealer",E=u==="dancer",C=A.onBeforeCompile,P=A.customProgramCacheKey(),g=[".022,.04,.095",".123,.014,.033",".018,.014,.017",".7,.59,.41",".06,.23,.23",".23,.11,.32"][h%6];A.customProgramCacheKey=()=>P+"-nova-"+(_?"vest":E?"ruby":g),A.onBeforeCompile=function(M,b){C.call(this,M,b);const R=_?"(high>waist && (across>.205 || (high>1.25 && across<(high-1.25)*.31)) ? vec3(.91,.82,.7) : vec3(.017,.011,.02))":E?"vec3(.58,.008,.035)*(0.78+1.7*pow(abs(sin(278.*vGarment.x)*cos(311.*vGarment.y)),9.))":"high>waist?vec3("+g+"):vec3(.025,.021,.034)";M.fragmentShader=M.fragmentShader.replace("high>waist?topDye:shortsDye",R).replace("h>1.056?jacket:suit",E?"vec3(.65,.006,.038)*(0.88+2.1*pow(abs(sin(220.*vTailor.x)*cos(310.*vTailor.y)),8.))":"h>1.056?jacket:suit").replace("float hem=0.635;","float hem=0.105;")},E&&/hair/i.test(S.name)&&A.color.set([3938322,2626596,2168865,10906696,4595481][h-1]),E&&(A.roughness=.32,A.metalness=.13)}else if(u==="dj"){const _=A.onBeforeCompile,E=A.customProgramCacheKey();A.customProgramCacheKey=()=>E+"-b1-shirt",A.onBeforeCompile=function(C,P){_.call(this,C,P),C.fragmentShader=C.fragmentShader.replace("vec3(0.012,0.044,0.14)","vec3(.012,.009,.016)")}}else!n.casino&&u==="dancer"&&A.emissive&&A.map&&(A.emissiveMap=A.map,A.emissive.set(10686520));const y=new gi(S.geometry,A);return y.name=S.name,y.frustumCulled=!1,y.userData.detail=S.geometry,y.userData.far=u==="dj"?S.geometry:a_(S.geometry),y}),m=a===4?Di[0]:a===5?Di[1]:a===6?{...Di[1],id:8}:null,v=Wn(d,!1,!0,a===3,m);n.lower.add(v.resident),v.resident.position.set(l,pe+(u==="dj"?.428:.023),-c);const x=h*2.39996;v.resident.scale.multiplyScalar(u==="dj"?h===1?.94:1:.98+.063*Math.sin(x));const p=u==="dj"?0:Math.PI+.52*Math.cos(x);v.resident.rotation.y=p,v.resident.name="B1 "+u+" "+h,t.push({n:v,x:l,d:c,yaw:p,phase:x,kind:u,variant:h,rest:v.limbs.map(S=>S.arm.rotation.z)})}if(n.casino){for(let a=0;a<5;a++){const l=wn+(a-2)*1.048,c=to-.77+.27*Math.abs(a-2);i(a%2?6:5,l,c,"dancer",a+1);const u=t[a];u.yaw=(a-2)*.19,u.n.resident.position.y=pe+1.41,u.n.resident.scale.setScalar(1+.025*Math.sin(a*7)),u.n.resident.traverse(h=>{h.isSkinnedMesh&&h.layers.enable(2)})}rs.forEach(({x:a,d:l,kind:c,yaw:u},h)=>{if(Te&&c==="seated"&&h%3===0)return;i(c==="dealer"||c==="staff"?4:[4,5,6,4,4,5,6][h%7],a,l,c,7+h);const d=t[t.length-1];d.yaw=u,(c==="seated"||c==="player")&&(d.n.resident.position.y=pe+(c==="player"?.615:Math.hypot(a-wn,l-to)<5?.81:.705)-d.n.limbs[0].hip.position.y*d.n.resident.scale.y+.09,d.n.sitPose(),d.n.footShadow&&(d.n.footShadow.visible=!1))}),n.troupe=t;return}if(n.velvet){i(5,-1.06,26,"performer",1),i(6,1.06,26,"performer",2),n.troupe=t;return}i(4,-.44,26.15,"dj",1),i(4,.44,26.14,"dj",2);const s=[5,4,6,3,4,5,6,4,5,2,6,4,5],r=Te?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27],o=Te?7:9;for(let a=0;a<o;a++)for(let l=0;l<r.length;l++){const c=a*r.length+l,u=17.87+a*(5.98/(o-1))+.11*Math.sin(c*2.47);!a&&r[l]>1.4||i(s[(c+4*a)%s.length],r[l]-(l===0?.17:0)+.085*Math.cos(c*1.84),u,"dancer",c+3)}n.troupe=t}function Lc(n,t,e){const i=n.lower.visible&&e.x>18,s=t*2*Math.PI*128/60;for(const{n:r,x:o,d:a,yaw:l,phase:c,kind:u,variant:h,rest:f}of n.troupe){const d=r.resident;if(d.visible=i,!i)continue;if(n.casino&&u!=="dancer"){const _=5+a-e.x,E=n.z+o-e.z;if(!tn&&_*Math.sin(wt.rotation.y)+E*Math.cos(wt.rotation.y)>3.6){d.visible=!1;continue}}const m=u==="dj",v=s+c,x=Math.sin(v*.5+c),p=.5+.5*Math.sin(v),S=r.limbs[0].hip.parent,A=Math.hypot(e.x-5-a,e.z-n.z-o);for(const _ of d.children)_.isSkinnedMesh&&(_.geometry=!tn&&A<1.65?_.userData.detail:_.userData.far);if(n.casino&&u!=="dancer"){if(d.visible=A>.45,!d.visible)continue;const _=u==="staff"||u==="dealer";d.rotation.y=l+.058*x,r.idleNPC(t+c),S.rotation.z=.018*x;for(let E=0;E<2;E++){const{arm:C,elbow:P}=r.limbs[E];C.rotation.z=f[E]+(2*E-1)*.09,C.rotation.x=_?-.48+.33*Math.sin(t*1.6+c+E):-.22+.08*x,P.rotation.x=_?-.78+.24*x:-.74+.24*Math.cos(t+c+E)}continue}const y=m||tn?0:Math.sign(n.z+o-e.z)*.43*(1-Vt.smoothstep(A,.18,.7));if(d.position.x=o+y,!tn&&!m&&Math.hypot(e.x-5-a,e.z-n.z-d.position.x)<.36){d.visible=!1;continue}if(d.rotation.y=l+.17*x,n.casino){const _=Vt.smoothstep((t+h*.56)%8,6.4,7.95);d.rotation.y+=2*Math.PI*_+.15*Math.sin(t*2.4)}S.position.set(.033*x,-(m?.016:.044)*p,0),S.rotation.z=.042*x,r.idleNPC(t+c);for(let _=0;_<2;_++){const{arm:E,elbow:C,hip:P,knee:g,ankle:M}=r.limbs[_],b=2*_-1,R=m?0:Vt.smoothstep(Math.sin(.164*v+b*2+c),-.22,.67),L=.08+(m?.1:.24)*p;P.rotation.x=-L+.043*x*b,g.rotation.x=L*2,M.rotation.x=-L,E.rotation.z=f[_]+b*(m?.04:.16+.13*R),E.rotation.x=m?-.59+.16*Math.sin(v*.43+b):-.17-R*2.36+.13*x*b,C.rotation.x=m?-.85+.21*Math.cos(v*.43+b):-.84+.51*R+.17*Math.cos(v+b)}}}const Ni=document.querySelector("#djView");let tn=!1;const of=new fn;function za(){!tn&&Ni.hidden||(tn?(wt.rotation.copy(of),wt.fov=70,wt.updateProjectionMatrix()):of.copy(wt.rotation),tn=!tn,Ni.textContent=tn?"Exit DJ view":"DJ view",Ni.blur())}Ni.onclick=za;function l_(n){const t=Ee[3],e=Qn(Et.x,Et.z),i=e?.casino&&Et.x>32&&!ue&&so.hidden&&(Wd.hidden||!!Zt);Ni.hidden=!i&&(Et.x<22.1||e!==t),tn&&(n||Ni.hidden||Be)&&za();const s=i?tn?"Exit casino view":"Casino view":tn?"Exit DJ view":"DJ view";if(Ni.textContent!==s&&(Ni.textContent=s),!tn)return;if($t.resident.visible=!1,qe.visible=!1,i){wt.fov=Math.max(55,2*Math.atan(.86/wt.aspect)*180/Math.PI),wt.updateProjectionMatrix(),wt.position.set(34.15,pe+2.48,e.z+wn),wt.rotation.set(.012,-Math.PI/2,0,"YXZ");return}const r=Math.max(52,2*Math.atan(.73/wt.aspect)*180/Math.PI);wt.fov!==r&&(wt.fov=r,wt.updateProjectionMatrix()),wt.position.set(32.77,pe+2.55,t.z),wt.rotation.set(-.23,Math.PI/2,0,"YXZ")}const c_=Promise.all([...fa.values(),...Yf]).then(async()=>{ua(92,"Preparing characters · "+Kf);const n=await Promise.all([rf(0),rf(1)]),t=n.map((a,l)=>t_(a,l===1));hn.push(Wn(n,!1),Wn(t,!0));const e=await Promise.all([Ui("body"),Ui("jean"),Ui("shirt"),Ui("eyes"),Ui("hair")]);hn.push(Wn(e,!1,!0),Wn(i_(e),!1,!0,!0));let i,s,r;for(const a of Di){const l=await Promise.all(a.parts.map(c=>Ui(c,a.id)));a.id===5&&(i=s_(l)),a.id===6&&(r=l,s=r_(l)),hn.push(Wn(l,!1,!0,!1,a))}$t=Wn(i,!1,!0,!1,{...Di[0],id:7}),ep(),hn.push(Wn(s,!1,!0,!1,{...Di[1],id:8}));const o=await Ui("mira",9,r);hn.push(Wn([o],!1,!0,!1,{...Di[1],id:9})),await o_(),Ll(Ee[3]),Ll(Ee[5]),Ll(Ee[7]),Gy(),typeof location<"u"&&location.hash==="#spa"&&(Et.set(0,1.61,5.01),wt.rotation.set(.065,Math.PI,0,"YXZ"),$t.resident.rotation.y=0,xr(0,0,0)),fa.clear()});function h_(n){return n==="harpy"?new U(.069,-.264,-.024):n<=2?new U(.012,-.362,.152):n<=4?new U(.198,-.345,0):n===5?new U(.441,0,.061):new U(.36,0,.057)}const Dc=1.55,af=.52;let ys=null;function u_(n){if(!n.bag.length){n.bag=["hand","arm","shoulder"];for(let t=2;t>0;t--){const e=Math.floor(Math.random()*(t+1));[n.bag[t],n.bag[e]]=[n.bag[e],n.bag[t]]}n.bag[2]===n.spot&&([n.bag[0],n.bag[2]]=[n.bag[2],n.bag[0]])}n.spot=n.bag.pop(),n.from=n.to??0,n.to=n.spot==="hand"?1:n.spot==="arm"?.26+Math.random()*.24:0,n.start=n.tap,n.next=n.tap+2.1+Math.random()*.85}function oo(n,t,e,i){const s=n.limbs[0].arm.parent,r=n.limbs[0].hip.position.y;s.quaternion.setFromAxisAngle(t,e),s.position.set(0,-r,0).applyQuaternion(s.quaternion),s.position.y+=r-i;const o=Math.acos(Math.max(0,1-i/.91));for(const a of n.limbs)a.hip.quaternion.copy(s.quaternion).invert(),a.hip.rotateX(-o),a.knee.rotation.x=2*o,a.ankle.rotation.x=-o;n.walker.position.copy(s.position),n.walker.quaternion.copy(s.quaternion)}const _a=new U(1,0,0);function fp(n){n.leaning&&(oo(n.npc,_a,0,0),oo($t,_a,0,0),n.leaning=!1)}function f_(n,t){const e=n.npc.resident,i=$t.resident,s=n.npc.lip,r=new U(.081*n.sign,1.635,.043);i.localToWorld(r);const o=e.position.clone().sub(r);o.y=0;const a=o.length();o.normalize().applyQuaternion(i.quaternion.clone().invert());const l=new U(o.z,0,-o.x),c=n.npc.limbs[0].hip.position.y,u=s.y-c,h=a-s.z*e.scale.z-.008,f=Math.min(.42,Math.max(0,h*.64)),d=(u*Math.sin(f)+s.z*Math.cos(f))*e.scale.z,m=new U(.081*n.sign,0,.043).dot(o);let v=Math.asin(Vt.clamp((a-d-.005)/.69,0,.58));for(let _=0;_<2;_++){const E=.665*Math.sin(v)+m*(1-Math.cos(v));v+=Vt.clamp((a-d-.005)/i.scale.x-E,-.035,.035)}const x=Math.atan2(r.x-e.position.x,r.z-e.position.z),p=Math.atan2(i.position.x-e.position.x,i.position.z-e.position.z),S=x-p;e.rotation.y=p+t*Math.atan2(Math.sin(S),Math.cos(S));const A=(c+u*Math.cos(f)-s.z*Math.sin(f))*e.scale.y,y=r.y-i.scale.y*(.665*(1-Math.cos(v))+m*Math.sin(v))-A;if(oo(n.npc,_a,f*t,Math.max(0,-y)*t),oo($t,l,v*t,Vt.clamp(y/$t.resident.scale.y,0,.23)*t),Zt&&i.visible&&!Xn){const _=$t.limbs[0].arm.parent;i.worldToLocal(qe.position),qe.position.applyQuaternion(_.quaternion).add(_.position),i.localToWorld(qe.position),qe.quaternion.premultiply(i.quaternion.clone().invert()).premultiply(_.quaternion).premultiply(i.quaternion)}n.leaning=!0}function d_(n){n.tap>=n.next&&u_(n);const t=$t.limbs[n.sign>0?1:0],e=t.arm.getWorldPosition(new U),i=t.elbow.getWorldPosition(new U),s=t.elbow.localToWorld(new U(.345*n.sign,0,.045)),r=Vt.smoothstep(n.tap-n.start,0,.72);let o=Vt.lerp(n.from,n.to,r);Zt&&n.sign<0&&cn&&(o=Math.min(o,.42));const a=o<.5?e.lerp(i,o*2):i.lerp(s,2*o-1),l=n.npc.resident.position.clone().sub(a);return l.y=0,a.addScaledVector(l.normalize(),.077-.038*o),a.y+=.035*(1-o),a}function lf(n){n.limb.arm.quaternion.copy(n.restArm),n.limb.elbow.quaternion.copy(n.restElbow),n.npc.stroll.speed=0,n.npc.stroll.pause=.25,n.npc.stroll.blocked=0,n.npc.passed=n.tap>0&&Math.hypot(Et.x-n.npc.resident.position.x,Et.z-n.npc.resident.position.z)<=Dc,n.npc.retry=n.npc.passed?0:1.25,ys=null}function p_(n){const e=n.resident.position.clone().sub($t.resident.position),i=new U(1,0,0).applyQuaternion($t.resident.quaternion),s=i.dot(e)>=0?1:-1,o=new U(-e.z,0,e.x).dot(i)*s>=0?1:-1,a=n.limbs[o===1?1:0],l=a.arm.quaternion.clone(),c=a.elbow.quaternion.clone(),u=n.reach.clone();u.x*=o,ys={npc:n,limb:a,restArm:l,restElbow:c,side:o,sign:s,reach:u,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}}function m_(n,t,e){const{npc:i,limb:s,restArm:r,restElbow:o,side:a,sign:l,reach:c}=n,u=i.resident,h=u.position,{arm:f,elbow:d}=s,m=Et.x-h.x,v=Et.z-h.z,x=Math.hypot(m,v);if(fp(n),n.age+=t,!n.withdraw&&(!e||x>1.92||!n.tap&&n.age>4||n.tap&&(x>.79||Math.hypot(Et.x-n.anchor.x,Et.z-n.anchor.z)>.018))&&(n.withdraw=1),n.withdraw){const z=1-Math.exp(-18*t);f.quaternion.slerp(r,z),d.quaternion.slerp(o,z),n.withdraw+=t,n.withdraw>=1.27&&lf(n);return}const p=Math.atan2(m,v)-u.rotation.y,S=Math.atan2(Math.sin(p),Math.cos(p));if(u.rotation.y+=Vt.clamp(S,-t*5,t*5),!n.tap){const z=Math.min(Math.max(0,x-.66),t*.94*Math.max(0,Math.cos(S))),Q=l*(-m*Math.cos($t.resident.rotation.y)+v*Math.sin($t.resident.rotation.y)),nt=Q<.54&&x<1.28&&Math.abs(S)<.42,ht=nt?Math.min(z,.36*t):z,Tt=nt?Math.min(.72*t,.55-Q)*a:0,Ot=h.x+(m*ht+v*Tt)/(x||1),zt=h.z+(v*ht-m*Tt)/(x||1);if((z>0||Tt)&&(Math.abs(Ot)>3.88||zt>7||zt<-71||hn.some(K=>{const J=K.resident.position;return K!==i&&Math.hypot(J.x-Ot,J.z-zt)<.76}))){lf(n);return}h.set(Ot,h.y,zt);const Bt=Math.hypot(ht,Tt);if(i.walkPose(Bt,Bt/Math.max(t,.001)),nt||x>.674||Math.abs(S)>.12)return;n.anchor=Et.clone(),i.walkPose(0,0),r.copy(f.quaternion),o.copy(d.quaternion)}n.tap+=t,n.tap>=af+10.1&&n.kiss<2.25&&(n.kiss||!cn)&&(n.kiss+=t);const A=Vt.smoothstep(n.kiss,0,.85)*(1-Vt.smoothstep(n.kiss,1.35,2.2)),y=d_(n);u.worldToLocal(y);const _=y.sub(f.position),E=d.position.length(),C=c.length(),P=Math.sqrt(Math.max(0,(E+C-.006)**2-_.x**2-_.z**2)),g=Vt.clamp(-_.y-P,0,.195);A>0?f_(n,A):g>0&&(oo(i,_a,0,g),n.leaning=!0,_.y+=g);const M=_.length();_.normalize();const b=Math.min(E+C-.002,Math.max(.16,M)),R=(b*b+E*E-C*C)/(2*b),L=new U(a*.68,-1,0);L.addScaledVector(_,-L.dot(_)).normalize(),L.multiplyScalar(Math.sqrt(Math.max(0,E*E-R*R))).addScaledVector(_,R);const N=new Vi().setFromUnitVectors(d.position.clone().normalize(),L.clone().normalize()),V=_.multiplyScalar(b).sub(L).normalize().applyQuaternion(N.clone().invert()),O=new Vi().setFromUnitVectors(c.clone().normalize(),V),X=Vt.smoothstep(n.tap,.07,af)*(1-.98*A);f.quaternion.copy(r).slerp(N,X),d.quaternion.copy(o).slerp(O,X)}function g_(n){const t=Et.z<7.5&&On&&!!$t&&!ke&&!ue&&!Be&&!Nn&&Math.abs(Et.x)<4.12;let e=null,i=Dc;for(const s of hn){const r=s.resident.position,o=Math.hypot(Et.x-r.x,Et.z-r.z);if(o>Dc&&(s.passed=!1,s.retry=0),s.retry>0){s.retry-=n;continue}!t||ys||s.passed||!s.resident.visible||o>i||(e=s,i=o)}return e&&p_(e),t}function v_(n,t){const e=g_(n);for(const i of hn)ys?.npc===i?m_(ys,n,e):i.roam(n),i.idleNPC(t),i.animatedParts.length&&(i.head.rotation.y=.12*i.animatedParts[1].morphTargetInfluences[1],i.head.position.y=.005*i.animatedParts[1].morphTargetInfluences[0])}function cf(n,t){for(const{resident:e}of hn)if(Math.hypot(n-e.position.x,t-e.position.z)<.49)return!1;return Nc(n,t)}function Nc(n,t){if(t>7.5)return Ed(n,t);if(t<-71.5)return!1;const e=Qn(n,t);if(!e)return!0;const i=Math.abs(n)-5,s=e.side*(t-e.z);return i<-.46?!0:e.underground&&i>8.55?e.casino?ad(s,i):e.velvet?ay(s,i):fh(s,i):i>8.58||Math.abs(s)>3.52?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l)}let he=0;function x_(n){he+=n;const t=Et,e=ue||Sn||!ni.hidden?0:n*(Mh!==-1||di.has("ShiftLeft")||di.has("ShiftRight")?5:2.4),i=Math.ceil(e/.09)||1;for(let f=0;f<i;f++){const d=t.x+qr.x*e/i,m=t.z+qr.z*e/i;cf(d,t.z)&&(t.x=d),cf(t.x,m)&&(t.z=m)}for(const f of Ee){const d=Math.abs(t.z-f.z)<85&&(Math.abs(t.x)<6.5||f.side===Math.sign(t.x)||Math.abs(t.z-f.z)<26);f.stock.visible=Math.abs(t.z-f.z)<18,f.front.visible=f.instances.visible=d}const s=Qn(t.x,t.z),r=Math.abs(t.x)-5,o=.19*Vt.smoothstep(r,-.7,-.24)+(s?.club?.25*Vt.smoothstep(r,-.09,.95):0),a=s?.underground&&r>8.55;ue||(t.z>7.5?t.y=1.61+wc(t.z):a?t.y=1.61+(s.casino&&r>=17?pe:da(r)):t.y=Vt.damp(t.y,1.61+o,13,n));const l=Ee[3];l.lower.visible=s===l&&r>0,l.lower.visible&&l.beams.forEach((f,d)=>{f.rotation.x=.11+.16*Math.sin(he*.87+d*.73),f.rotation.z=(d<8?-.184*(d-3.5):-.48*(d-9.5))+.14*Math.sin(he*1.23+d*.47)}),Lc(l,he,t),Ee[5].lower.visible=s===Ee[5]&&r>0,cy(Ee[5],he),Ee[7].lower.visible=s===Ee[7]&&r>0,Lc(Ee[7],he,t);const c=Ie<0&&Ah();so.hidden=!c,c&&(so.textContent="Play "+c.name+(Te?"":" [P]"));const u=s&&r>0,h=s?.casino&&u?a?r<16.6?"NOVA  /  CASINO STAIRS":"NOVA  /  CASINO   •   ROUND BAR":"NOVA  /  CASINO → BACK RIGHT":s?.velvet&&u?a?r<16.6?"VELVET  /  B1 STAIRS":"VELVET  /  LIVE STAGE":"VELVET  /  B1 → BACK RIGHT":a?r<16.6?"WOOD BALL  /  B1 STAIRS":"WOOD BALL  /  UNDERGROUND PARTY":s?.underground&&u?"WOOD BALL  /  B1 → BACK RIGHT":u?s.name+"  /  "+(s.club?"DJ CLUB":s.pool?"SNOOKER LOUNGE":"SPORTS BAR"):"";if(Ms.textContent!==h&&(Ms.textContent=h),iy(t,s,r),zy(t,he),rn.intensity=u?Math.min(1,r/3)*9:0,u&&(rn.position.set(s.side*9.3,2.8,s.z+(s.club?Math.cos(he*.93)*.86:0)),rn.color.set(s.club?s.color:16764315)),a){const f=r>16.55;rn.position.set(t.x,t.y+1.01,t.z),rn.color.set(f?16725622:16765357),rn.intensity=f?20:8,se.intensity=f?65+9*Math.sin(he*13.4):0,f&&s.casino?(rn.color.set(16769202),rn.intensity=5,Gr.forEach((d,m)=>{const v=m*Math.PI/2+he*.19;d.position.set(45+2.6*Math.cos(v),pe+3.96,s.z+wn+2.6*Math.sin(v)),d.color.set([16746666,11314175,16763794,16768681][m]),d.intensity=17}),se.position.set(42.2,1.11,s.z+wn),se.target.position.set(45,pe+1.35,s.z+wn+.6*Math.cos(he)),se.color.set(16772047),se.intensity=27,se.shadow.needsUpdate=!Te):f&&s.velvet?(rn.color.set(16768693),rn.intensity=6,Gr.forEach((d,m)=>{d.position.set(m<2?24.5+m*3:30.37,pe+2.75,s.z+[-1.8,1.4,-1.22,1.22][m]),d.color.set([16755529,16772558,16728679,8490239][m]),d.intensity=m<2?13:9+2*Math.sin(he*1.82+m)}),se.position.set(29,.19,s.z),se.target.position.set(31,pe+.65,s.z+.82*Math.sin(he)),se.color.set(16768959),se.intensity=28,se.shadow.needsUpdate=!Te):f&&(tn&&rn.position.set(27,pe+2.93,s.z),Gr.forEach((d,m)=>{d.position.set(m<2?25.3:28.8,pe+2.63,s.z+(m%2?1.67:-1.67)),d.color.set([16711745,16717641,16713266,6638335][m]),d.intensity=18+4*Math.sin(he*6.7+m)}),se.position.set(29.9,.22,s.z),se.target.position.set(27.6+1.6*Math.sin(he),pe,s.z+2.2*Math.sin(he*1.3)),se.color.set(16716890),se.shadow.needsUpdate=!Te)}for(const{tile:f,venue:d}of id){const m=1.65+.27*Math.sin(he*2.2+d.z);f.material.color.setRGB(m,m,m)}}const M_=new Om,qr=new U;c_.then(async()=>{ua(96,"Preparing lights and reflections"),await new Promise(n=>requestAnimationFrame(()=>n())),await Je.compileAsync?.(be,wt),Je.render(be,wt),ua(100,"Ready"),requestAnimationFrame(()=>{OM.remove(),kn(),On=!0,Je.setAnimationLoop(y_)})}).catch(n=>{console.error(n),jf.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function y_(){const n=Math.min(M_.getDelta(),.06);if(ke){Yy(n);return}if(Ie>=0){he+=n,Lc(Ee[7],he,Et),Je.render(be,wt);return}qr.set(ds.x+Number(di.has("KeyD"))-Number(di.has("KeyA")),0,ds.y+Number(di.has("KeyS"))-Number(di.has("KeyW"))),qr.clampLength(0,1).applyAxisAngle(wt.up,wt.rotation.y);const t=Et.x,e=Et.z;x_(n),xr(n,Et.x-t,Et.z-e),Yd(n),Jd(),v_(n,he),l_(qr.lengthSq()>.001),Sn||$o(),Wy(),Je.render(be,wt)}
