(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const wp="harpy",Ep="HARPY",Tp=[1.52,.009,.78,-.42],Rp=[2.18,-8.25],Cp=5,Pp={harpy:[["assets/aa38a955-543f-468d-85a6-46c63e0085d9/4b3b807e-6440-4df5-9d62-0db2326f0550.bin",7e5,"1f08f6c5935d"],["assets/aa38a955-543f-468d-85a6-46c63e0085d9/d75c22a7-eb91-4a0f-97a5-102cb04d2010.bin",392274,"019946ea4f8f"]]},Hc={id:wp,title:Ep,spawn:Tp,goal:Rp,pause:Cp,parts:Pp};const Gc="180",Up=0,Fh=1,Ip=2,mf=1,gf=2,pi=3,Si=0,fn=1,Je=2,ki=0,ms=1,bi=2,Oh=3,zh=4,Lp=5,hs=100,Dp=101,Np=102,Fp=103,Op=104,zp=200,Bp=201,kp=202,Vp=203,Hl=204,Gl=205,Hp=206,Gp=207,Wp=208,qp=209,Xp=210,jp=211,Kp=212,Yp=213,Jp=214,Wl=0,ql=1,Xl=2,or=3,jl=4,Kl=5,Yl=6,Jl=7,Ca=0,Zp=1,Pa=2,Vi=0,Qp=1,vf=2,$p=3,t0=4,e0=5,n0=6,i0=7,Bh="attached",s0="detached",xf=300,ar=301,lr=302,ua=303,Zl=304,Ua=306,ys=1e3,ds=1001,fa=1002,An=1003,r0=1004,yo=1005,_n=1006,Ja=1007,ii=1008,Rn=1009,Mf=1010,yf=1011,$r=1012,Wc=1013,_s=1014,Yn=1015,Rs=1016,qc=1017,Xc=1018,to=1020,_f=35902,Sf=35899,bf=1021,Af=1022,Sn=1023,eo=1026,no=1027,jc=1028,Kc=1029,wf=1030,Yc=1031,Jc=1033,Zo=33776,Qo=33777,$o=33778,ta=33779,Ql=35840,$l=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,vc=37820,xc=37821,Mc=36492,yc=36494,_c=36495,Sc=36283,bc=36284,Ac=36285,wc=36286,o0=3200,a0=3201,Ia=0,l0=1,Oi="",De="srgb",cr="srgb-linear",da="linear",fe="srgb",Us=7680,kh=519,c0=512,h0=513,u0=514,Ef=515,f0=516,d0=517,p0=518,m0=519,Ec=35044,Vh="300 es",si=2e3,pa=2001;class Mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hh=1234567;const Xr=Math.PI/180,hr=180/Math.PI;function ri(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function Xt(n,t,e){return Math.max(t,Math.min(e,n))}function Zc(n,t){return(n%t+t)%t}function g0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function v0(n,t,e){return n!==t?(e-n)/(t-n):0}function jr(n,t,e){return(1-e)*n+e*t}function x0(n,t,e,i){return jr(n,t,1-Math.exp(-e*i))}function M0(n,t=1){return t-Math.abs(Zc(n,t*2)-t)}function y0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function S0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function b0(n,t){return n+Math.random()*(t-n)}function A0(n){return n*(.5-Math.random())}function w0(n){n!==void 0&&(Hh=n);let t=Hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function E0(n){return n*Xr}function T0(n){return n*hr}function R0(n){return(n&n-1)===0&&n!==0}function C0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function P0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function U0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function he(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Vt={DEG2RAD:Xr,RAD2DEG:hr,generateUUID:ri,clamp:Xt,euclideanModulo:Zc,mapLinear:g0,inverseLerp:v0,lerp:jr,damp:x0,pingpong:M0,smoothstep:y0,smootherstep:_0,randInt:S0,randFloat:b0,randFloatSpread:A0,seededRandom:w0,degToRad:E0,radToDeg:T0,isPowerOfTwo:R0,ceilPowerOfTwo:C0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:U0,normalize:he,denormalize:jn};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let M=1-a;const m=l*f+c*d+u*g+h*x,_=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const E=Math.sqrt(b),A=Math.atan2(E,m*_);M=Math.sin(M*A)/E,a=Math.sin(a*A)/E}const S=a*_;if(l=l*M+f*S,c=c*M+d*S,u=u*M+g*S,h=h*M+x*S,M===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Za.copy(this).projectOnVector(t),this.sub(Za)}reflect(t){return this.sub(Za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Za=new U,Gh=new Wi;class qt{constructor(t,e,i,s,r,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],M=s[3],m=s[6],_=s[1],b=s[4],S=s[7],E=s[2],A=s[5],P=s[8];return r[0]=o*x+a*_+l*E,r[3]=o*M+a*b+l*A,r[6]=o*m+a*S+l*P,r[1]=c*x+u*_+h*E,r[4]=c*M+u*b+h*A,r[7]=c*m+u*S+h*P,r[2]=f*x+d*_+g*E,r[5]=f*M+d*b+g*A,r[8]=f*m+d*S+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qa=new qt;function Tf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function I0(){const n=io("canvas");return n.style.display="block",n}const Wh={};function so(n){n in Wh||(Wh[n]=!0,console.warn(n))}function L0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const qh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){const n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:da,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),n}const oe=D0();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Is;class N0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Is===void 0&&(Is=io("canvas")),Is.width=t.width,Is.height=t.height;const s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Is}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=io("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let F0=0;class Qc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($a(s[o].image)):r.push($a(s[o]))}else r=$a(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function $a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?N0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let O0=0;const tl=new U;class Ze extends Mr{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,i=ds,s=ds,r=_n,o=ii,a=Sn,l=Rn,c=Ze.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ri(),this.name="",this.source=new Qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=xf;Ze.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,i=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],M=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-M)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+M)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,S=(d+1)/2,E=(m+1)/2,A=(u+f)/4,P=(h+x)/4,C=(g+M)/4;return b>S&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=P/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=C/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=P/r,s=C/r),this.set(i,s,r,e),this}let _=Math.sqrt((M-g)*(M-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(M-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class z0 extends Mr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Ze(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends z0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Rf extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class B0 extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),So.subVectors(this.max,wr),Ls.subVectors(t.a,wr),Ds.subVectors(t.b,wr),Ns.subVectors(t.c,wr),Ri.subVectors(Ds,Ls),Ci.subVectors(Ns,Ds),$i.subVectors(Ls,Ns);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return!el(e,Ls,Ds,Ns,So)||(e=[1,0,0,0,1,0,0,0,1],!el(e,Ls,Ds,Ns,So))?!1:(bo.crossVectors(Ri,Ci),e=[bo.x,bo.y,bo.z],el(e,Ls,Ds,Ns,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new U,new U,new U,new U,new U,new U,new U,new U],Gn=new U,_o=new ji,Ls=new U,Ds=new U,Ns=new U,Ri=new U,Ci=new U,$i=new U,wr=new U,So=new U,bo=new U,ts=new U;function el(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ts.fromArray(n,r);const a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),u=i.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const k0=new ji,Er=new U,nl=new U;class Ki{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):k0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);const e=Er.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(nl)),this.expandByPoint(Er.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const hi=new U,il=new U,Ao=new U,Pi=new U,sl=new U,wo=new U,rl=new U;class $c{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){il.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(il);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ao),a=Pi.dot(this.direction),l=-Pi.dot(Ao),c=Pi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(il).addScaledVector(Ao,f),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);const i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,s,r){sl.subVectors(e,t),wo.subVectors(i,t),rl.crossVectors(sl,wo);let o=this.direction.dot(rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);const l=a*this.direction.dot(wo.crossVectors(Pi,wo));if(l<0)return null;const c=a*this.direction.dot(sl.cross(Pi));if(c<0||l+c>o)return null;const u=-a*Pi.dot(rl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,i,s,r,o,a,l,c,u,h,f,d,g,x,M){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,d,g,x,M)}set(t,e,i,s,r,o,a,l,c,u,h,f,d,g,x,M){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V0,t,H0)}lookAt(t,e,i){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ui.crossVectors(i,gn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ui.crossVectors(i,gn)),Ui.normalize(),Eo.crossVectors(gn,Ui),s[0]=Ui.x,s[4]=Eo.x,s[8]=gn.x,s[1]=Ui.y,s[5]=Eo.y,s[9]=gn.y,s[2]=Ui.z,s[6]=Eo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],M=i[10],m=i[14],_=i[3],b=i[7],S=i[11],E=i[15],A=s[0],P=s[4],C=s[8],p=s[12],v=s[1],y=s[5],T=s[9],I=s[13],D=s[2],V=s[6],O=s[10],X=s[14],z=s[3],Q=s[7],nt=s[11],ht=s[15];return r[0]=o*A+a*v+l*D+c*z,r[4]=o*P+a*y+l*V+c*Q,r[8]=o*C+a*T+l*O+c*nt,r[12]=o*p+a*I+l*X+c*ht,r[1]=u*A+h*v+f*D+d*z,r[5]=u*P+h*y+f*V+d*Q,r[9]=u*C+h*T+f*O+d*nt,r[13]=u*p+h*I+f*X+d*ht,r[2]=g*A+x*v+M*D+m*z,r[6]=g*P+x*y+M*V+m*Q,r[10]=g*C+x*T+M*O+m*nt,r[14]=g*p+x*I+M*X+m*ht,r[3]=_*A+b*v+S*D+E*z,r[7]=_*P+b*y+S*V+E*Q,r[11]=_*C+b*T+S*O+E*nt,r[15]=_*p+b*I+S*X+E*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],M=t[11],m=t[15];return g*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+M*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+m*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],M=t[14],m=t[15],_=h*M*c-x*f*c+x*l*d-a*M*d-h*l*m+a*f*m,b=g*f*c-u*M*c-g*l*d+o*M*d+u*l*m-o*f*m,S=u*x*c-g*h*c+g*a*d-o*x*d-u*a*m+o*h*m,E=g*h*l-u*x*l-g*a*f+o*x*f+u*a*M-o*h*M,A=e*_+i*b+s*S+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=_*P,t[1]=(x*f*r-h*M*r-x*s*d+i*M*d+h*s*m-i*f*m)*P,t[2]=(a*M*r-x*l*r+x*s*c-i*M*c-a*s*m+i*l*m)*P,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*P,t[4]=b*P,t[5]=(u*M*r-g*f*r+g*s*d-e*M*d-u*s*m+e*f*m)*P,t[6]=(g*l*r-o*M*r-g*s*c+e*M*c+o*s*m-e*l*m)*P,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*P,t[8]=S*P,t[9]=(g*h*r-u*x*r-g*i*d+e*x*d+u*i*m-e*h*m)*P,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*m+e*a*m)*P,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*d-e*a*d)*P,t[12]=E*P,t[13]=(u*x*s-g*h*s+g*i*f-e*x*f-u*i*M+e*h*M)*P,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*M-e*a*M)*P,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,M=o*h,m=a*h,_=l*c,b=l*u,S=l*h,E=i.x,A=i.y,P=i.z;return s[0]=(1-(x+m))*E,s[1]=(d+S)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(d-S)*A,s[5]=(1-(f+m))*A,s[6]=(M+_)*A,s[7]=0,s[8]=(g+b)*P,s[9]=(M-_)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Fs.set(s[0],s[1],s[2]).length();const o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);const c=1/r,u=1/o,h=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,e.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=si,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=si,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===si)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===pa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Fs=new U,Wn=new Jt,V0=new U(0,0,0),H0=new U(1,1,1),Ui=new U,Eo=new U,gn=new U,jh=new Jt,Kh=new Wi;class dn{constructor(t=0,e=0,i=0,s=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Cf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let G0=0;const Yh=new U,Os=new Wi,ui=new Jt,To=new U,Tr=new U,W0=new U,q0=new Wi,Jh=new U(1,0,0),Zh=new U(0,1,0),Qh=new U(0,0,1),$h={type:"added"},X0={type:"removed"},zs={type:"childadded",child:null},ol={type:"childremoved",child:null};class ge extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new U,e=new dn,i=new Wi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new qt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?To.copy(t):To.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Tr,To,this.up):ui.lookAt(To,Tr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(ui),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(X0),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,W0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ge.DEFAULT_UP=new U(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new U,fi=new U,al=new U,di=new U,Bs=new U,ks=new U,tu=new U,ll=new U,cl=new U,hl=new U,ul=new se,fl=new se,dl=new se;class Fn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),fi.subVectors(i,e),al.subVectors(t,e);const o=qn.dot(qn),a=qn.dot(fi),l=qn.dot(al),c=fi.dot(fi),u=fi.dot(al),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ul.setScalar(0),fl.setScalar(0),dl.setScalar(0),ul.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,i),dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ul,r.x),o.addScaledVector(fl,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),fi.subVectors(t,e),qn.cross(fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),qn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Bs.subVectors(s,i),ks.subVectors(r,i),ll.subVectors(t,i);const l=Bs.dot(ll),c=ks.dot(ll);if(l<=0&&c<=0)return e.copy(i);cl.subVectors(t,s);const u=Bs.dot(cl),h=ks.dot(cl);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Bs,o);hl.subVectors(t,r);const d=Bs.dot(hl),g=ks.dot(hl);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ks,a);const M=u*g-d*h;if(M<=0&&h-u>=0&&d-g>=0)return tu.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(tu,a);const m=1/(M+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Bs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ut{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Zc(t,1),e=Xt(e,0,1),i=Xt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pl(o,r,t+1/3),this.g=pl(o,r,t),this.b=pl(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const i=Pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return oe.workingToColorSpace(tn.copy(this),t),Math.round(Xt(tn.r*255,0,255))*65536+Math.round(Xt(tn.g*255,0,255))*256+Math.round(Xt(tn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(tn.copy(this),e);const i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=De){oe.workingToColorSpace(tn.copy(this),t);const e=tn.r,i=tn.g,s=tn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Ro);const i=jr(Ii.h,Ro.h,e),s=jr(Ii.s,Ro.s,e),r=jr(Ii.l,Ro.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ut;Ut.NAMES=Pf;let j0=0;class Ei extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=ms,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Gl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ae extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gi=K0();function K0(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Y0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Xt(n,-65504,65504),gi.floatView[0]=n;const t=gi.uint32View[0],e=t>>23&511;return gi.baseTable[e]+((t&8388607)>>gi.shiftTable[e])}function J0(n){const t=n>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[t]+(n&1023)]+gi.exponentTable[t],gi.floatView[0]}class Z0{static toHalfFloat(t){return Y0(t)}static fromHalfFloat(t){return J0(t)}}const ze=new U,Co=new ct;let Q0=0;class Ee{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ec,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ec&&(t.usage=this.usage),t}}class Uf extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class If extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class le extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}}let $0=0;const Un=new Jt,ml=new ge,Vs=new U,vn=new ji,Rr=new ji,je=new U;class Fe extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?If:Uf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(vn.min,Rr.min),vn.expandByPoint(je),je.addVectors(vn.max,Rr.max),vn.expandByPoint(je)):(vn.expandByPoint(Rr.min),vn.expandByPoint(Rr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)je.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),je.add(Vs)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;const c=new U,u=new U,h=new U,f=new ct,d=new ct,g=new ct,x=new U,M=new U;function m(C,p,v){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,p),h.fromBufferAttribute(i,v),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,p),g.fromBufferAttribute(r,v),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const y=1/(d.x*g.y-g.x*d.y);isFinite(y)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(y),M.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(y),a[C].add(x),a[p].add(x),a[v].add(x),l[C].add(M),l[p].add(M),l[v].add(M))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,p=_.length;C<p;++C){const v=_[C],y=v.start,T=v.count;for(let I=y,D=y+T;I<D;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const b=new U,S=new U,E=new U,A=new U;function P(C){E.fromBufferAttribute(s,C),A.copy(E);const p=a[C];b.copy(p),b.sub(E.multiplyScalar(E.dot(p))).normalize(),S.crossVectors(A,p);const y=S.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,y)}for(let C=0,p=_.length;C<p;++C){const v=_[C],y=v.start,T=v.count;for(let I=y,D=y+T;I<D;I+=3)P(t.getX(I+0)),P(t.getX(I+1)),P(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),M=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,M),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,M),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(M,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let x=0,M=l.length;x<M;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Ee(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eu=new Jt,es=new $c,Po=new Ki,nu=new U,Uo=new U,Io=new U,Lo=new U,gl=new U,Do=new U,iu=new U,No=new U;class _e extends ge{constructor(t=new Fe,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Do.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(gl.fromBufferAttribute(h,t),o?Do.addScaledVector(gl,u):Do.addScaledVector(gl.sub(e),u))}e.add(Do)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Po.containsPoint(es.origin)===!1&&(es.intersectSphere(Po,nu)===null||es.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),es.copy(t.ray).applyMatrix4(eu),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const M=f[g],m=o[M.materialIndex],_=Math.max(M.start,d.start),b=Math.min(a.count,Math.min(M.start+M.count,d.start+d.count));for(let S=_,E=b;S<E;S+=3){const A=a.getX(S),P=a.getX(S+1),C=a.getX(S+2);s=Fo(this,m,t,i,c,u,h,A,P,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let M=g,m=x;M<m;M+=3){const _=a.getX(M),b=a.getX(M+1),S=a.getX(M+2);s=Fo(this,o,t,i,c,u,h,_,b,S),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const M=f[g],m=o[M.materialIndex],_=Math.max(M.start,d.start),b=Math.min(l.count,Math.min(M.start+M.count,d.start+d.count));for(let S=_,E=b;S<E;S+=3){const A=S,P=S+1,C=S+2;s=Fo(this,m,t,i,c,u,h,A,P,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let M=g,m=x;M<m;M+=3){const _=M,b=M+1,S=M+2;s=Fo(this,o,t,i,c,u,h,_,b,S),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}}}function tm(n,t,e,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;No.copy(a),No.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(No);return c<e.near||c>e.far?null:{distance:c,point:No.clone(),object:n}}function Fo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Uo),n.getVertexPosition(l,Io),n.getVertexPosition(c,Lo);const u=tm(n,t,e,i,Uo,Io,Lo,iu);if(u){const h=new U;Fn.getBarycoord(iu,Uo,Io,Lo,h),s&&(u.uv=Fn.getInterpolatedAttribute(s,a,l,c,h,new ct)),r&&(u.uv1=Fn.getInterpolatedAttribute(r,a,l,c,h,new ct)),o&&(u.normal=Fn.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};Fn.getNormal(Uo,Io,Lo,f.normal),u.face=f,u.barycoord=h}return u}class On extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(h,2));function g(x,M,m,_,b,S,E,A,P,C,p){const v=S/P,y=E/C,T=S/2,I=E/2,D=A/2,V=P+1,O=C+1;let X=0,z=0;const Q=new U;for(let nt=0;nt<O;nt++){const ht=nt*y-I;for(let Rt=0;Rt<V;Rt++){const zt=Rt*v-T;Q[x]=zt*_,Q[M]=ht*b,Q[m]=D,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[M]=0,Q[m]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Rt/P),h.push(1-nt/C),X+=1}}for(let nt=0;nt<C;nt++)for(let ht=0;ht<P;ht++){const Rt=f+ht+V*nt,zt=f+ht+V*(nt+1),Bt=f+(ht+1)+V*(nt+1),kt=f+(ht+1)+V*nt;l.push(Rt,zt,kt),l.push(zt,Bt,kt),z+=6}a.addGroup(d,z,p),d+=z,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ur(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){const t={};for(let e=0;e<n.length;e++){const i=ur(n[e]);for(const s in i)t[s]=i[s]}return t}function em(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Lf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Df={clone:ur,merge:on};var nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Nf extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new U,su=new ct,ru=new ct;class an extends Nf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hs=-90,Gs=1;class sm extends ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Hs,Gs,t,e);s.layers=this.layers,this.add(s);const r=new an(Hs,Gs,t,e);r.layers=this.layers,this.add(r);const o=new an(Hs,Gs,t,e);o.layers=this.layers,this.add(o);const a=new an(Hs,Gs,t,e);a.layers=this.layers,this.add(a);const l=new an(Hs,Gs,t,e);l.layers=this.layers,this.add(l);const c=new an(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class th extends Ze{constructor(t=[],e=ar,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rm extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new th(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:ki});r.uniforms.tEquirect.value=e;const o=new _e(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=_n),new sm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Ne extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const om={type:"move"};class vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const M=e.getJointPose(x,i),m=this._getHandJoint(c,x);M!==null&&(m.matrix.fromArray(M.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=M.radius),m.visible=M!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(om)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ff extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class am{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ec,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new U;class ma{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class eh extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ws;const Cr=new U,qs=new U,Xs=new U,js=new ct,Pr=new ct,Of=new Jt,Oo=new U,Ur=new U,zo=new U,ou=new ct,xl=new ct,au=new ct;class zf extends ge{constructor(t=new eh){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new am(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new ma(i,3,0,!1)),Ws.setAttribute("uv",new ma(i,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Of.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Xs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Bo(Oo.set(-.5,-.5,0),Xs,o,qs,s,r),Bo(Ur.set(.5,-.5,0),Xs,o,qs,s,r),Bo(zo.set(.5,.5,0),Xs,o,qs,s,r),ou.set(0,0),xl.set(1,0),au.set(1,1);let a=t.ray.intersectTriangle(Oo,Ur,zo,!1,Cr);if(a===null&&(Bo(Ur.set(-.5,.5,0),Xs,o,qs,s,r),xl.set(0,1),a=t.ray.intersectTriangle(Oo,zo,Ur,!1,Cr),a===null))return;const l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:Fn.getInterpolation(Cr,Oo,Ur,zo,ou,xl,au,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Bo(n,t,e,i,s,r){js.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pr.x=r*js.x-s*js.y,Pr.y=s*js.x+r*js.y):Pr.copy(js),n.copy(t),n.x+=Pr.x,n.y+=Pr.y,n.applyMatrix4(Of)}const lu=new U,cu=new se,hu=new se,lm=new U,uu=new Jt,ko=new U,Ml=new Ki,fu=new Jt,yl=new $c;class yi extends _e{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bh,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ji),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ki),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ko),this.boundingSphere.expandByPoint(ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(s),t.ray.intersectsSphere(Ml)!==!1&&(fu.copy(s).invert(),yl.copy(t.ray).applyMatrix4(fu),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new se,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;cu.fromBufferAttribute(s.attributes.skinIndex,t),hu.fromBufferAttribute(s.attributes.skinWeight,t),lu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=hu.getComponent(r);if(o!==0){const a=cu.getComponent(r);uu.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(lm.copy(lu).applyMatrix4(uu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Tc extends ge{constructor(){super(),this.isBone=!0,this.type="Bone"}}class yr extends Ze{constructor(t=null,e=1,i=1,s,r,o,a,l,c=An,u=An,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const du=new Jt,cm=new Jt;class ga{constructor(t=[],e=[]){this.uuid=ri(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Jt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:cm;du.multiplyMatrices(a,e[r]),du.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new ga(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new yr(e,t,t,Sn,Yn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Tc),this.bones.push(o),this.boneInverses.push(new Jt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=i[s];t.boneInverses.push(a.toArray())}return t}}class pu extends Ee{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ks=new Jt,mu=new Jt,Vo=[],gu=new ji,hm=new Jt,Ir=new _e,Lr=new Ki;class fr extends _e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ks),gu.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(gu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ks),Lr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),mu.multiplyMatrices(i,Ks),Ir.matrixWorld=mu,Ir.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){const l=Vo[o];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,jc,Yn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _l=new U,um=new U,fm=new qt;class Fi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=_l.subVectors(i,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(_l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||fm.getNormalMatrix(t),s=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new Ki,dm=new ct(.5,.5),Ho=new U;class nh{constructor(t=new Fi,e=new Fi,i=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],M=r[10],m=r[11],_=r[12],b=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,m-g,E-_).normalize(),s[1].setComponents(c+o,d+u,m+g,E+_).normalize(),s[2].setComponents(c+a,d+h,m+x,E+b).normalize(),s[3].setComponents(c-a,d-h,m-x,E-b).normalize(),i)s[4].setComponents(l,f,M,S).normalize(),s[5].setComponents(c-l,d-f,m-M,E-S).normalize();else if(s[4].setComponents(c-l,d-f,m-M,E-S).normalize(),e===si)s[5].setComponents(c+l,d+f,m+M,E+S).normalize();else if(e===pa)s[5].setComponents(l,f,M,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);const e=dm.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ih extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const va=new U,xa=new U,vu=new Jt,Dr=new $c,Go=new Ki,Sl=new U,xu=new U;class pm extends ge{constructor(t=new Fe,e=new ih){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)va.fromBufferAttribute(e,s-1),xa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=va.distanceTo(xa);t.setAttribute("lineDistance",new le(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;vu.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(vu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,M=g-1;x<M;x+=c){const m=u.getX(x),_=u.getX(x+1),b=Wo(this,t,Dr,l,m,_,x);b&&e.push(b)}if(this.isLineLoop){const x=u.getX(g-1),M=u.getX(d),m=Wo(this,t,Dr,l,x,M,g-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,M=g-1;x<M;x+=c){const m=Wo(this,t,Dr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Wo(this,t,Dr,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wo(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(va.fromBufferAttribute(a,s),xa.fromBufferAttribute(a,r),e.distanceSqToSegment(va,xa,Sl,xu)>i)return;Sl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Sl);if(!(c<t.near||c>t.far))return{distance:c,point:xu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class mm extends Ze{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bf extends Ze{constructor(t,e,i=_s,s,r,o,a=An,l=An,c,u=eo,h=1){if(u!==eo&&u!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class kf extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class dr extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,u=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bn extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const x=[],M=i/2;let m=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function _(){const S=new U,E=new U;let A=0;const P=(e-t)/i;for(let C=0;C<=r;C++){const p=[],v=C/r,y=v*(e-t)+t;for(let T=0;T<=s;T++){const I=T/s,D=I*l+a,V=Math.sin(D),O=Math.cos(D);E.x=y*V,E.y=-v*i+M,E.z=y*O,h.push(E.x,E.y,E.z),S.set(V,P,O).normalize(),f.push(S.x,S.y,S.z),d.push(I,1-v),p.push(g++)}x.push(p)}for(let C=0;C<s;C++)for(let p=0;p<r;p++){const v=x[p][C],y=x[p+1][C],T=x[p+1][C+1],I=x[p][C+1];(t>0||p!==0)&&(u.push(v,y,I),A+=3),(e>0||p!==r-1)&&(u.push(y,T,I),A+=3)}c.addGroup(m,A,0),m+=A}function b(S){const E=g,A=new ct,P=new U;let C=0;const p=S===!0?t:e,v=S===!0?1:-1;for(let T=1;T<=s;T++)h.push(0,M*v,0),f.push(0,v,0),d.push(.5,.5),g++;const y=g;for(let T=0;T<=s;T++){const D=T/s*l+a,V=Math.cos(D),O=Math.sin(D);P.x=p*O,P.y=M*v,P.z=p*V,h.push(P.x,P.y,P.z),f.push(0,v,0),A.x=V*.5+.5,A.y=O*.5*v+.5,d.push(A.x,A.y),g++}for(let T=0;T<s;T++){const I=E+T,D=y+T;S===!0?u.push(D,D+1,I):u.push(D+1,D,I),C+=3}c.addGroup(m,C,S===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,s=[],r=[],o=[],a=new U,l=new Jt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Vf extends Ti{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gm extends Vf{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const qo=new U,bl=new sh,Al=new sh,wl=new sh;class La extends Ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),M<1e-4&&(M=x),bl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,M),Al.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,M),wl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,M)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Al.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),wl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(bl.calc(l),Al.calc(l),wl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Mu(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function vm(n,t){const e=1-n;return e*e*t}function xm(n,t){return 2*(1-n)*n*t}function Mm(n,t){return n*n*t}function Kr(n,t,e,i){return vm(n,t)+xm(n,e)+Mm(n,i)}function ym(n,t){const e=1-n;return e*e*e*t}function _m(n,t){const e=1-n;return 3*e*e*n*t}function Sm(n,t){return 3*(1-n)*n*n*t}function bm(n,t){return n*n*n*t}function Yr(n,t,e,i,s){return ym(n,t)+_m(n,e)+Sm(n,i)+bm(n,s)}class Am extends Ti{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Yr(t,s.x,r.x,o.x,a.x),Yr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wm extends Ti{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Yr(t,s.x,r.x,o.x,a.x),Yr(t,s.y,r.y,o.y,a.y),Yr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Em extends Ti{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tm extends Ti{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rm extends Ti{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends Ti{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cm extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Mu(a,l.x,c.x,u.x,h.x),Mu(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Pm=Object.freeze({__proto__:null,ArcCurve:gm,CatmullRomCurve3:La,CubicBezierCurve:Am,CubicBezierCurve3:wm,EllipseCurve:Vf,LineCurve:Em,LineCurve3:Tm,QuadraticBezierCurve:Rm,QuadraticBezierCurve3:Hf,SplineCurve:Cm});class Da extends Fe{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new U,f=new ct,d=new U,g=new U,x=new U;let M=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:M=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-M,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:M=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-M,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){const b=i+_*u*s,S=Math.sin(b),E=Math.cos(b);for(let A=0;A<=t.length-1;A++){h.x=t[A].x*S,h.y=t[A].y,h.z=t[A].x*E,o.push(h.x,h.y,h.z),f.x=_/e,f.y=A/(t.length-1),a.push(f.x,f.y);const P=l[3*A+0]*S,C=l[3*A+1],p=l[3*A+0]*E;c.push(P,C,p)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){const S=b+_*t.length,E=S,A=S+t.length,P=S+t.length+1,C=S+1;r.push(E,A,C),r.push(P,C,A)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.points,t.segments,t.phiStart,t.phiLength)}}class Yi extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],x=[],M=[];for(let m=0;m<u;m++){const _=m*f-o;for(let b=0;b<c;b++){const S=b*h-r;g.push(S,-_,0),x.push(0,0,1),M.push(b/a),M.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const b=_+c*m,S=_+c*(m+1),E=_+1+c*(m+1),A=_+1+c*m;d.push(b,S,A),d.push(S,E,A)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.width,t.height,t.widthSegments,t.heightSegments)}}class rh extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,d=new U,g=new ct;for(let x=0;x<=s;x++){for(let M=0;M<=i;M++){const m=r+M/i*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){const M=x*(i+1);for(let m=0;m<i;m++){const _=m+M,b=_,S=_+i+1,E=_+i+2,A=_+1;a.push(b,S,A),a.push(S,E,A)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ji extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new U,f=new U,d=[],g=[],x=[],M=[];for(let m=0;m<=i;m++){const _=[],b=m/i;let S=0;m===0&&o===0?S=.5/e:m===i&&l===Math.PI&&(S=-.5/e);for(let E=0;E<=e;E++){const A=E/e;h.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),h.y=t*Math.cos(o+b*a),h.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),M.push(A+S,1-b),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){const b=u[m][_+1],S=u[m][_],E=u[m+1][_],A=u[m+1][_+1];(m!==0||o>0)&&d.push(b,S,A),(m!==i-1||l<Math.PI)&&d.push(S,E,A)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wn extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new U,h=new U,f=new U;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const x=g/s*r,M=d/i*Math.PI*2;h.x=(t+e*Math.cos(M))*Math.cos(x),h.y=(t+e*Math.cos(M))*Math.sin(x),h.z=e*Math.sin(M),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,M=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,M,_),o.push(M,m,_)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class po extends Fe{constructor(t=new Hf(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new ct;let u=new U;const h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function x(){for(let b=0;b<e;b++)M(b);M(r===!1?e:0),_(),m()}function M(b){u=t.getPointAt(b/e,u);const S=o.normals[b],E=o.binormals[b];for(let A=0;A<=s;A++){const P=A/s*Math.PI*2,C=Math.sin(P),p=-Math.cos(P);l.x=p*S.x+C*E.x,l.y=p*S.y+C*E.y,l.z=p*S.z+C*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let S=1;S<=s;S++){const E=(s+1)*(b-1)+(S-1),A=(s+1)*b+(S-1),P=(s+1)*b+S,C=(s+1)*(b-1)+S;g.push(E,A,C),g.push(A,P,C)}}function _(){for(let b=0;b<=e;b++)for(let S=0;S<=s;S++)c.x=b/e,c.y=S/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new po(new Pm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class un extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Um extends un{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ne extends Ei{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ut(16777215),this.specular=new Ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class oh extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Im extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lm extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Dm extends ih{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}const El={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Nm{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Fm=new Nm;class ah{constructor(t){this.manager=t!==void 0?t:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}ah.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ys=new WeakMap;class Om extends ah{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=El.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Ys.get(o);h===void 0&&(h=[],Ys.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=io("img");function l(){u(),e&&e(this);const h=Ys.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),El.remove(`image:${t}`);const f=Ys.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(h)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),El.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class lh extends ah{constructor(t){super(t)}load(t,e,i,s){const r=new Ze,o=new Om(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Na extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gf extends Na{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tl=new Jt,yu=new U,_u=new U;class ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nh,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zm extends ch{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=hr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Bm extends Na{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Su=new Jt,Nr=new U,Rl=new U;class km extends ch{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Nr),Rl.copy(i.position),Rl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Rl),i.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Su.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su,i.coordinateSystem,i.reversedDepth)}}class Fa extends Na{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new km}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hh extends Nf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vm extends ch{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wf extends Na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Vm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hm extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Gm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function bu(n,t,e,i){const s=Wm(i);switch(e){case bf:return n*t;case jc:return n*t/s.components*s.byteLength;case Kc:return n*t/s.components*s.byteLength;case wf:return n*t*2/s.components*s.byteLength;case Yc:return n*t*2/s.components*s.byteLength;case Af:return n*t*3/s.components*s.byteLength;case Sn:return n*t*4/s.components*s.byteLength;case Jc:return n*t*4/s.components*s.byteLength;case Zo:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $o:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case ec:return Math.max(n,16)*Math.max(t,8)/4;case Ql:case tc:return Math.max(n,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mc:case yc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ac:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wm(n){switch(n){case Rn:case Mf:return{byteLength:1,components:1};case $r:case yf:case Rs:return{byteLength:2,components:1};case qc:case Xc:return{byteLength:2,components:4};case _s:case Wc:case Yn:return{byteLength:4,components:1};case _f:case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);function qf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function qm(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t1=`#ifdef USE_BATCHING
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
#endif`,e1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S1="gl_FragColor = linearToOutputTexel( gl_FragColor );",b1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L1=`#ifdef USE_GRADIENTMAP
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
}`,D1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O1=`uniform bool receiveShadow;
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
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,B1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,W1=`struct PhysicalMaterial {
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
}`,q1=`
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,pv=`#define PHONG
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
}`,mv=`#define STANDARD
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
}`,gv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,xv=`#define TOON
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
}`,Mv=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Xm,alphahash_pars_fragment:jm,alphamap_fragment:Km,alphamap_pars_fragment:Ym,alphatest_fragment:Jm,alphatest_pars_fragment:Zm,aomap_fragment:Qm,aomap_pars_fragment:$m,batching_pars_vertex:t1,batching_vertex:e1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:o1,clipping_planes_fragment:a1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:h1,color_fragment:u1,color_pars_fragment:f1,color_pars_vertex:d1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:v1,displacementmap_pars_vertex:x1,displacementmap_vertex:M1,emissivemap_fragment:y1,emissivemap_pars_fragment:_1,colorspace_fragment:S1,colorspace_pars_fragment:b1,envmap_fragment:A1,envmap_common_pars_fragment:w1,envmap_pars_fragment:E1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:z1,envmap_vertex:R1,fog_vertex:C1,fog_pars_vertex:P1,fog_fragment:U1,fog_pars_fragment:I1,gradientmap_pars_fragment:L1,lightmap_pars_fragment:D1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:F1,lights_pars_begin:O1,lights_toon_fragment:B1,lights_toon_pars_fragment:k1,lights_phong_fragment:V1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:W1,lights_fragment_begin:q1,lights_fragment_maps:X1,lights_fragment_end:j1,logdepthbuf_fragment:K1,logdepthbuf_pars_fragment:Y1,logdepthbuf_pars_vertex:J1,logdepthbuf_vertex:Z1,map_fragment:Q1,map_pars_fragment:$1,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:fg,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:xg,opaque_fragment:Mg,packing:yg,premultiplied_alpha_fragment:_g,project_vertex:Sg,dithering_fragment:bg,dithering_pars_fragment:Ag,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Pg,skinbase_vertex:Ug,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Fg,tonemapping_fragment:Og,tonemapping_pars_fragment:zg,transmission_fragment:Bg,transmission_pars_fragment:kg,uv_pars_fragment:Vg,uv_pars_vertex:Hg,uv_vertex:Gg,worldpos_vertex:Wg,background_vert:qg,background_frag:Xg,backgroundCube_vert:jg,backgroundCube_frag:Kg,cube_vert:Yg,cube_frag:Jg,depth_vert:Zg,depth_frag:Qg,distanceRGBA_vert:$g,distanceRGBA_frag:tv,equirect_vert:ev,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:rv,meshbasic_frag:ov,meshlambert_vert:av,meshlambert_frag:lv,meshmatcap_vert:cv,meshmatcap_frag:hv,meshnormal_vert:uv,meshnormal_frag:fv,meshphong_vert:dv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:gv,meshtoon_vert:vv,meshtoon_frag:xv,points_vert:Mv,points_frag:yv,shadow_vert:_v,shadow_frag:Sv,sprite_vert:bv,sprite_frag:Av},at={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},ei={basic:{uniforms:on([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:on([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:on([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:on([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:on([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:on([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:on([at.points,at.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:on([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:on([at.common,at.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:on([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:on([at.sprite,at.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:on([at.common,at.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:on([at.lights,at.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ei.physical={uniforms:on([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Xo={r:0,b:0,g:0},is=new dn,wv=new Jt;function Ev(n,t,e,i,s,r,o){const a=new Ut(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function x(b){let S=!1;const E=g(b);E===null?m(a,l):E&&E.isColor&&(m(E,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(b,S){const E=g(S);E&&(E.isCubeTexture||E.mapping===Ua)?(u===void 0&&(u=new _e(new On(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:ur(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),is.copy(S.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(is)),u.material.toneMapped=oe.getTransfer(E.colorSpace)!==fe,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new _e(new Yi(2,2),new Ai({name:"BackgroundMaterial",uniforms:ur(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=oe.getTransfer(E.colorSpace)!==fe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,S){b.getRGB(Xo,Lf(n)),i.buffers.color.setClear(Xo.r,Xo.g,Xo.b,S,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:M,dispose:_}}function Tv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(v,y,T,I,D){let V=!1;const O=h(I,T,y);r!==O&&(r=O,c(r.object)),V=d(v,I,T,D),V&&g(v,I,T,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(v,y,T,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,y,T){const I=T.wireframe===!0;let D=i[v.id];D===void 0&&(D={},i[v.id]=D);let V=D[y.id];V===void 0&&(V={},D[y.id]=V);let O=V[I];return O===void 0&&(O=f(l()),V[I]=O),O}function f(v){const y=[],T=[],I=[];for(let D=0;D<e;D++)y[D]=0,T[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:T,attributeDivisors:I,object:v,attributes:{},index:null}}function d(v,y,T,I){const D=r.attributes,V=y.attributes;let O=0;const X=T.getAttributes();for(const z in X)if(X[z].location>=0){const nt=D[z];let ht=V[z];if(ht===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),nt===void 0||nt.attribute!==ht||ht&&nt.data!==ht.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function g(v,y,T,I){const D={},V=y.attributes;let O=0;const X=T.getAttributes();for(const z in X)if(X[z].location>=0){let nt=V[z];nt===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor));const ht={};ht.attribute=nt,nt&&nt.data&&(ht.data=nt.data),D[z]=ht,O++}r.attributes=D,r.attributesNum=O,r.index=I}function x(){const v=r.newAttributes;for(let y=0,T=v.length;y<T;y++)v[y]=0}function M(v){m(v,0)}function m(v,y){const T=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;T[v]=1,I[v]===0&&(n.enableVertexAttribArray(v),I[v]=1),D[v]!==y&&(n.vertexAttribDivisor(v,y),D[v]=y)}function _(){const v=r.newAttributes,y=r.enabledAttributes;for(let T=0,I=y.length;T<I;T++)y[T]!==v[T]&&(n.disableVertexAttribArray(T),y[T]=0)}function b(v,y,T,I,D,V,O){O===!0?n.vertexAttribIPointer(v,y,T,D,V):n.vertexAttribPointer(v,y,T,I,D,V)}function S(v,y,T,I){x();const D=I.attributes,V=T.getAttributes(),O=y.defaultAttributeValues;for(const X in V){const z=V[X];if(z.location>=0){let Q=D[X];if(Q===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){const nt=Q.normalized,ht=Q.itemSize,Rt=t.get(Q);if(Rt===void 0)continue;const zt=Rt.buffer,Bt=Rt.type,kt=Rt.bytesPerElement,K=Bt===n.INT||Bt===n.UNSIGNED_INT||Q.gpuType===Wc;if(Q.isInterleavedBufferAttribute){const J=Q.data,dt=J.stride,Lt=Q.offset;if(J.isInstancedInterleavedBuffer){for(let St=0;St<z.locationSize;St++)m(z.location+St,J.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<z.locationSize;St++)M(z.location+St);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let St=0;St<z.locationSize;St++)b(z.location+St,ht/z.locationSize,Bt,nt,dt*kt,(Lt+ht/z.locationSize*St)*kt,K)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)m(z.location+J,Q.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<z.locationSize;J++)M(z.location+J);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let J=0;J<z.locationSize;J++)b(z.location+J,ht/z.locationSize,Bt,nt,ht*kt,ht/z.locationSize*J*kt,K)}}else if(O!==void 0){const nt=O[X];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(z.location,nt);break;case 3:n.vertexAttrib3fv(z.location,nt);break;case 4:n.vertexAttrib4fv(z.location,nt);break;default:n.vertexAttrib1fv(z.location,nt)}}}}_()}function E(){C();for(const v in i){const y=i[v];for(const T in y){const I=y[T];for(const D in I)u(I[D].object),delete I[D];delete y[T]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;const y=i[v.id];for(const T in y){const I=y[T];for(const D in I)u(I[D].object),delete I[D];delete y[T]}delete i[v.id]}function P(v){for(const y in i){const T=i[y];if(T[v.id]===void 0)continue;const I=T[v.id];for(const D in I)u(I[D].object),delete I[D];delete T[v.id]}}function C(){p(),o=!0,r!==s&&(r=s,c(r.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:p,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:M,disableUnusedAttributes:_}}function Rv(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Sn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const C=P===Rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Rn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Yn&&!C)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),M=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:M,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:E,maxSamples:A}}function Pv(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Fi,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,M=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!M)r?u(null):c();else{const _=r?0:i,b=_*4;let S=m.clippingState||null;l.value=S,S=u(g,f,b,d);for(let E=0;E!==b;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const x=h!==null?h.length:0;let M=null;if(x!==0){if(M=l.value,g!==!0||M===null){const m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(M===null||M.length<m)&&(M=new Float32Array(m));for(let b=0,S=d;b!==x;++b,S+=4)o.copy(h[b]).applyMatrix4(_,a),o.normal.toArray(M,S),M[S+3]=o.constant}l.value=M,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,M}}function Uv(n){let t=new WeakMap;function e(o,a){return a===ua?o.mapping=ar:a===Zl&&(o.mapping=lr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ua||a===Zl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new rm(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const tr=4,Au=[.125,.215,.35,.446,.526,.582],us=20,Cl=new hh,wu=new Ut;let Pl=null,Ul=0,Il=0,Ll=!1;const os=(1+Math.sqrt(5))/2,Js=1/os,Eu=[new U(-os,Js,0),new U(os,Js,0),new U(-Js,0,os),new U(Js,0,os),new U(0,os,-Js),new U(0,os,Js),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Iv=new U;class Tu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Iv}=r;Pl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pl,Ul,Il),this._renderer.xr.enabled=Ll,t.scissorTest=!1,jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Rs,format:Sn,colorSpace:cr,depthBuffer:!1},s=Ru(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lv(r)),this._blurMaterial=Dv(r,t,e)}return s}_compileMaterial(t){const e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,Cl)}_sceneToCubeUV(t,e,i,s,r){const l=new an(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(wu),h.toneMapping=Vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const x=new ae({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),M=new _e(new On,x);let m=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(wu),m=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));const E=this._cubeSize;jo(s,S*E,b>2?E:0,E,E),h.setRenderTarget(s),m&&h.render(M,l),h.render(t,l)}M.geometry.dispose(),M.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ar||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;jo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Cl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eu[(s-r-1)%Eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new _e(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),x=r/g,M=isFinite(r)?1+Math.floor(u*x):us;M>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${us}`);const m=[];let _=0;for(let P=0;P<us;++P){const C=P/x,p=Math.exp(-C*C/2);m.push(p),P===0?_+=p:P<M&&(_+=2*p)}for(let P=0;P<m.length;P++)m[P]=m[P]/_;f.envMap.value=t.texture,f.samples.value=M,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const S=this._sizeLods[s],E=3*S*(s>b-tr?s-b+tr:0),A=4*(this._cubeSize-S);jo(e,E,A,3*S,2*S),l.setRenderTarget(e),l.render(h,Cl)}}function Lv(n){const t=[],e=[],i=[];let s=n;const r=n-tr+1+Au.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-tr?l=Au[o-n+tr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,M=2,m=1,_=new Float32Array(x*g*d),b=new Float32Array(M*g*d),S=new Float32Array(m*g*d);for(let A=0;A<d;A++){const P=A%3*2/3-1,C=A>2?0:-1,p=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];_.set(p,x*g*A),b.set(f,M*g*A);const v=[A,A,A,A,A,A];S.set(v,m*g*A)}const E=new Fe;E.setAttribute("position",new Ee(_,x)),E.setAttribute("uv",new Ee(b,M)),E.setAttribute("faceIndex",new Ee(S,m)),t.push(E),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ru(n,t,e){const i=new qi(n,t,e);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dv(n,t,e){const i=new Float32Array(us),s=new U(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Cu(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Pu(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function Nv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ua||l===Zl,u=l===ar||l===lr;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Tu(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Tu(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Fv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&so("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ov(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,g=h.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let b=0,S=_.length;b<S;b+=3){const E=_[b+0],A=_[b+1],P=_[b+2];f.push(E,A,A,P,P,E)}}else if(g!==void 0){const _=g.array;x=g.version;for(let b=0,S=_.length/3-1;b<S;b+=3){const E=b+0,A=b+1,P=b+2;f.push(E,A,A,P,P,E)}}else return;const M=new(Tf(f)?If:Uf)(f,1);M.version=x;const m=r.get(h);m&&t.remove(m),r.set(h,M)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function zv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let M=0;for(let m=0;m<g;m++)M+=d[m];e.update(M,i,1)}function h(f,d,g,x){if(g===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{M.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*x[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Bv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function kv(n,t,e){const i=new WeakMap,s=new se;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let v=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var d=v;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),x===!0&&(S=2),M===!0&&(S=3);let E=a.attributes.position.count*S,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const P=new Float32Array(E*A*4*h),C=new Rf(P,E,A,h);C.type=Yn,C.needsUpdate=!0;const p=S*4;for(let y=0;y<h;y++){const T=m[y],I=_[y],D=b[y],V=E*A*4*y;for(let O=0;O<T.count;O++){const X=O*p;g===!0&&(s.fromBufferAttribute(T,O),P[V+X+0]=s.x,P[V+X+1]=s.y,P[V+X+2]=s.z,P[V+X+3]=0),x===!0&&(s.fromBufferAttribute(I,O),P[V+X+4]=s.x,P[V+X+5]=s.y,P[V+X+6]=s.z,P[V+X+7]=0),M===!0&&(s.fromBufferAttribute(D,O),P[V+X+8]=s.x,P[V+X+9]=s.y,P[V+X+10]=s.z,P[V+X+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new ct(E,A)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Vv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Xf=new Ze,Uu=new Bf(1,1),jf=new Rf,Kf=new B0,Yf=new th,Iu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Fu=new Float32Array(4);function _r(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oa(n,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Hv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Gv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function Wv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function Xv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;Fu.set(i),n.uniformMatrix2fv(this.addr,!1,Fu),qe(e,i)}}function jv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),qe(e,i)}}function Kv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),qe(e,i)}}function Yv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function Zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function Qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function $v(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function t2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function e2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function n2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function i2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Uu.compareFunction=Ef,r=Uu):r=Xf,e.setTexture2D(t||r,s)}function s2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kf,s)}function r2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Yf,s)}function o2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jf,s)}function a2(n){switch(n){case 5126:return Hv;case 35664:return Gv;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Yv;case 35667:case 35671:return Jv;case 35668:case 35672:return Zv;case 35669:case 35673:return Qv;case 5125:return $v;case 36294:return t2;case 36295:return e2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return r2;case 36289:case 36303:case 36311:case 36292:return o2}}function l2(n,t){n.uniform1fv(this.addr,t)}function c2(n,t){const e=_r(t,this.size,2);n.uniform2fv(this.addr,e)}function h2(n,t){const e=_r(t,this.size,3);n.uniform3fv(this.addr,e)}function u2(n,t){const e=_r(t,this.size,4);n.uniform4fv(this.addr,e)}function f2(n,t){const e=_r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function d2(n,t){const e=_r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function p2(n,t){const e=_r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function m2(n,t){n.uniform1iv(this.addr,t)}function g2(n,t){n.uniform2iv(this.addr,t)}function v2(n,t){n.uniform3iv(this.addr,t)}function x2(n,t){n.uniform4iv(this.addr,t)}function M2(n,t){n.uniform1uiv(this.addr,t)}function y2(n,t){n.uniform2uiv(this.addr,t)}function _2(n,t){n.uniform3uiv(this.addr,t)}function S2(n,t){n.uniform4uiv(this.addr,t)}function b2(n,t,e){const i=this.cache,s=t.length,r=Oa(e,s);We(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xf,r[o])}function A2(n,t,e){const i=this.cache,s=t.length,r=Oa(e,s);We(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kf,r[o])}function w2(n,t,e){const i=this.cache,s=t.length,r=Oa(e,s);We(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yf,r[o])}function E2(n,t,e){const i=this.cache,s=t.length,r=Oa(e,s);We(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jf,r[o])}function T2(n){switch(n){case 5126:return l2;case 35664:return c2;case 35665:return h2;case 35666:return u2;case 35674:return f2;case 35675:return d2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return v2;case 35669:case 35673:return x2;case 5125:return M2;case 36294:return y2;case 36295:return _2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return E2}}class R2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=a2(e.type)}}class C2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T2(e.type)}}class P2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Dl=/(\w+)(\])?(\[|\.)?/g;function Ou(n,t){n.seq.push(t),n.map[t.id]=t}function U2(n,t,e){const i=n.name,s=i.length;for(Dl.lastIndex=0;;){const r=Dl.exec(i),o=Dl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ou(e,c===void 0?new R2(a,n,t):new C2(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new P2(a),Ou(e,h)),e=h}}}class ea{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);U2(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function zu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const I2=37297;let L2=0;function D2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Bu=new qt;function N2(n){oe._getMatrix(Bu,oe.workingColorSpace,n);const t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case da:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ku(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+D2(n.getShaderSource(t),a)}else return r}function F2(n,t){const e=N2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function O2(n,t){let e;switch(t){case Qp:e="Linear";break;case vf:e="Reinhard";break;case $p:e="Cineon";break;case t0:e="ACESFilmic";break;case n0:e="AgX";break;case i0:e="Neutral";break;case e0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ko=new U;function z2(){oe.getLuminanceCoefficients(Ko);const n=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function k2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Gr(n){return n!==""}function Vu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(n){return n.replace(H2,W2)}const G2=new Map;function W2(n,t){let e=Kt[t];if(e===void 0){const i=G2.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}const q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(n){return n.replace(q2,X2)}function X2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function j2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function K2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case lr:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Y2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lr&&(t="ENVMAP_MODE_REFRACTION"),t}function J2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ca:t="ENVMAP_BLENDING_MULTIPLY";break;case Zp:t="ENVMAP_BLENDING_MIX";break;case Pa:t="ENVMAP_BLENDING_ADD";break}return t}function Z2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Q2(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=j2(e),c=K2(e),u=Y2(e),h=J2(e),f=Z2(e),d=B2(e),g=k2(r),x=s.createProgram();let M,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(M=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?O2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,F2("linearToOutputTexel",e.outputColorSpace),z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=Rc(o),o=Vu(o,e),o=Hu(o,e),a=Rc(a),a=Vu(a,e),a=Hu(a,e),o=Gu(o),a=Gu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=_+M+o,S=_+m+a,E=zu(s,s.VERTEX_SHADER,b),A=zu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(y){if(n.debug.checkShaderErrors){const T=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(A)||"",V=T.trim(),O=I.trim(),X=D.trim();let z=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{const nt=ku(s,E,"vertex"),ht=ku(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+V+`
`+nt+`
`+ht)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||X==="")&&(Q=!1);Q&&(y.diagnostics={runnable:z,programLog:V,vertexShader:{log:O,prefix:M},fragmentShader:{log:X,prefix:m}})}s.deleteShader(E),s.deleteShader(A),C=new ea(s,x),p=V2(s,x)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let p;this.getAttributes=function(){return p===void 0&&P(this),p};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,I2)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}let $2=0;class tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ex(t),e.set(t,i)),i}}class ex{constructor(t){this.id=$2++,this.code=t,this.usedTimes=0}}function nx(n,t,e,i,s,r,o){const a=new Cf,l=new tx,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return c.add(p),p===0?"uv":`uv${p}`}function M(p,v,y,T,I){const D=T.fog,V=I.geometry,O=p.isMeshStandardMaterial?T.environment:null,X=(p.isMeshStandardMaterial?e:t).get(p.envMap||O),z=X&&X.mapping===Ua?X.image.height:null,Q=g[p.type];p.precision!==null&&(d=s.getMaxPrecision(p.precision),d!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));const nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=nt!==void 0?nt.length:0;let Rt=0;V.morphAttributes.position!==void 0&&(Rt=1),V.morphAttributes.normal!==void 0&&(Rt=2),V.morphAttributes.color!==void 0&&(Rt=3);let zt,Bt,kt,K;if(Q){const ce=ei[Q];zt=ce.vertexShader,Bt=ce.fragmentShader}else zt=p.vertexShader,Bt=p.fragmentShader,l.update(p),kt=l.getVertexShaderID(p),K=l.getFragmentShaderID(p);const J=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,St=I.isBatchedMesh===!0,Zt=!!p.map,Oe=!!p.matcap,N=!!X,Ae=!!p.aoMap,Gt=!!p.lightMap,Ft=!!p.bumpMap,yt=!!p.normalMap,we=!!p.displacementMap,_t=!!p.emissiveMap,jt=!!p.metalnessMap,Xe=!!p.roughnessMap,Ie=p.anisotropy>0,L=p.clearcoat>0,w=p.dispersion>0,G=p.iridescence>0,Y=p.sheen>0,$=p.transmission>0,j=Ie&&!!p.anisotropyMap,Tt=L&&!!p.clearcoatMap,rt=L&&!!p.clearcoatNormalMap,bt=L&&!!p.clearcoatRoughnessMap,wt=G&&!!p.iridescenceMap,it=G&&!!p.iridescenceThicknessMap,ft=Y&&!!p.sheenColorMap,Dt=Y&&!!p.sheenRoughnessMap,Et=!!p.specularMap,lt=!!p.specularColorMap,Wt=!!p.specularIntensityMap,F=$&&!!p.transmissionMap,st=$&&!!p.thicknessMap,ot=!!p.gradientMap,gt=!!p.alphaMap,tt=p.alphaTest>0,Z=!!p.alphaHash,Mt=!!p.extensions;let Ht=Vi;p.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ht=n.toneMapping);const ve={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:zt,fragmentShader:Bt,defines:p.defines,customVertexShaderID:kt,customFragmentShaderID:K,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:St,batchingColor:St&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:cr,alphaToCoverage:!!p.alphaToCoverage,map:Zt,matcap:Oe,envMap:N,envMapMode:N&&X.mapping,envMapCubeUVHeight:z,aoMap:Ae,lightMap:Gt,bumpMap:Ft,normalMap:yt,displacementMap:f&&we,emissiveMap:_t,normalMapObjectSpace:yt&&p.normalMapType===l0,normalMapTangentSpace:yt&&p.normalMapType===Ia,metalnessMap:jt,roughnessMap:Xe,anisotropy:Ie,anisotropyMap:j,clearcoat:L,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:bt,dispersion:w,iridescence:G,iridescenceMap:wt,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:ft,sheenRoughnessMap:Dt,specularMap:Et,specularColorMap:lt,specularIntensityMap:Wt,transmission:$,transmissionMap:F,thicknessMap:st,gradientMap:ot,opaque:p.transparent===!1&&p.blending===ms&&p.alphaToCoverage===!1,alphaMap:gt,alphaTest:tt,alphaHash:Z,combine:p.combine,mapUv:Zt&&x(p.map.channel),aoMapUv:Ae&&x(p.aoMap.channel),lightMapUv:Gt&&x(p.lightMap.channel),bumpMapUv:Ft&&x(p.bumpMap.channel),normalMapUv:yt&&x(p.normalMap.channel),displacementMapUv:we&&x(p.displacementMap.channel),emissiveMapUv:_t&&x(p.emissiveMap.channel),metalnessMapUv:jt&&x(p.metalnessMap.channel),roughnessMapUv:Xe&&x(p.roughnessMap.channel),anisotropyMapUv:j&&x(p.anisotropyMap.channel),clearcoatMapUv:Tt&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(p.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(p.sheenRoughnessMap.channel),specularMapUv:Et&&x(p.specularMap.channel),specularColorMapUv:lt&&x(p.specularColorMap.channel),specularIntensityMapUv:Wt&&x(p.specularIntensityMap.channel),transmissionMapUv:F&&x(p.transmissionMap.channel),thicknessMapUv:st&&x(p.thicknessMap.channel),alphaMapUv:gt&&x(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(yt||Ie),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(Zt||gt),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.flatShading===!0&&p.wireframe===!1,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Rt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Zt&&p.map.isVideoTexture===!0&&oe.getTransfer(p.map.colorSpace)===fe,decodeVideoTextureEmissive:_t&&p.emissiveMap.isVideoTexture===!0&&oe.getTransfer(p.emissiveMap.colorSpace)===fe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Je,flipSided:p.side===fn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Mt&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&p.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function m(p){const v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(const y in p.defines)v.push(y),v.push(p.defines[y]);return p.isRawShaderMaterial===!1&&(_(v,p),b(v,p),v.push(n.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function _(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapCubeUVHeight),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.morphAttributeCount),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function b(p,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),p.push(a.mask)}function S(p){const v=g[p.type];let y;if(v){const T=ei[v];y=Df.clone(T.uniforms)}else y=p.uniforms;return y}function E(p,v){let y;for(let T=0,I=u.length;T<I;T++){const D=u[T];if(D.cacheKey===v){y=D,++y.usedTimes;break}}return y===void 0&&(y=new Q2(n,v,p,r),u.push(y)),y}function A(p){if(--p.usedTimes===0){const v=u.indexOf(p);u[v]=u[u.length-1],u.pop(),p.destroy()}}function P(p){l.remove(p)}function C(){l.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:C}}function ix(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function sx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function qu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,g,x,M){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:M},n[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=M),t++,m}function a(h,f,d,g,x,M){const m=o(h,f,d,g,x,M);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(h,f,d,g,x,M){const m=o(h,f,d,g,x,M);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||sx),i.length>1&&i.sort(f||qu),s.length>1&&s.sort(f||qu)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function rx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Xu,n.set(i,[o])):s>=r.length?(o=new Xu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ox(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ut};break;case"SpotLight":e={position:new U,direction:new U,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function ax(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let lx=0;function cx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hx(n){const t=new ox,e=ax(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new Jt,o=new Jt;function a(c){let u=0,h=0,f=0;for(let p=0;p<9;p++)i.probe[p].set(0,0,0);let d=0,g=0,x=0,M=0,m=0,_=0,b=0,S=0,E=0,A=0,P=0;c.sort(cx);for(let p=0,v=c.length;p<v;p++){const y=c[p],T=y.color,I=y.intensity,D=y.distance,V=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)u+=T.r*I,h+=T.g*I,f+=T.b*I;else if(y.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(y.sh.coefficients[O],I);P++}else if(y.isDirectionalLight){const O=t.get(y);if(O.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const X=y.shadow,z=e.get(y);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=y.shadow.matrix,_++}i.directional[d]=O,d++}else if(y.isSpotLight){const O=t.get(y);O.position.setFromMatrixPosition(y.matrixWorld),O.color.copy(T).multiplyScalar(I),O.distance=D,O.coneCos=Math.cos(y.angle),O.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),O.decay=y.decay,i.spot[x]=O;const X=y.shadow;if(y.map&&(i.spotLightMap[E]=y.map,E++,X.updateMatrices(y),y.castShadow&&A++),i.spotLightMatrix[x]=X.matrix,y.castShadow){const z=e.get(y);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=V,S++}x++}else if(y.isRectAreaLight){const O=t.get(y);O.color.copy(T).multiplyScalar(I),O.halfWidth.set(y.width*.5,0,0),O.halfHeight.set(0,y.height*.5,0),i.rectArea[M]=O,M++}else if(y.isPointLight){const O=t.get(y);if(O.color.copy(y.color).multiplyScalar(y.intensity),O.distance=y.distance,O.decay=y.decay,y.castShadow){const X=y.shadow,z=e.get(y);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=y.shadow.matrix,b++}i.point[g]=O,g++}else if(y.isHemisphereLight){const O=t.get(y);O.skyColor.copy(y.color).multiplyScalar(I),O.groundColor.copy(y.groundColor).multiplyScalar(I),i.hemi[m]=O,m++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==M||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==b||C.numSpotShadows!==S||C.numSpotMaps!==E||C.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=M,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=M,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=b,C.numSpotShadows=S,C.numSpotMaps=E,C.numLightProbes=P,i.version=lx++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0;const M=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const b=c[m];if(b.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(M),h++}else if(b.isSpotLight){const S=i.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(M),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(M),d++}else if(b.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(M),o.identity(),r.copy(b.matrixWorld),r.premultiply(M),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(M),f++}else if(b.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(M),x++}}}return{setup:a,setupView:l,state:i}}function ju(n){const t=new hx(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ux(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ju(n),t.set(s,[a])):r>=o.length?(a=new ju(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
}`;function px(n,t,e){let i=new nh;const s=new ct,r=new ct,o=new se,a=new Im({depthPacking:a0}),l=new Lm,c={},u=e.maxTextureSize,h={[Si]:fn,[fn]:Si,[Je]:Je},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:fx,fragmentShader:dx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new _e(g,f),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let m=this.type;this.render=function(A,P,C){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||A.length===0)return;const p=n.getRenderTarget(),v=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),T=n.state;T.setBlending(ki),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);const I=m!==pi&&this.type===pi,D=m===pi&&this.type!==pi;for(let V=0,O=A.length;V<O;V++){const X=A[V],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||I===!0||D===!0){const ht=this.type!==pi?{minFilter:An,magFilter:An}:{};z.map!==null&&z.map.dispose(),z.map=new qi(s.x,s.y,ht),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const nt=z.getViewportCount();for(let ht=0;ht<nt;ht++){const Rt=z.getViewport(ht);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),T.viewport(o),z.updateMatrices(X,ht),i=z.getFrustum(),S(P,C,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===pi&&_(z,C),z.needsUpdate=!1}m=this.type,M.needsUpdate=!1,n.setRenderTarget(p,v,y)};function _(A,P){const C=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,C,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,C,d,x,null)}function b(A,P,C,p){let v=null;const y=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(y!==void 0)v=y;else if(v=C.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const T=v.uuid,I=P.uuid;let D=c[T];D===void 0&&(D={},c[T]=D);let V=D[I];V===void 0&&(V=v.clone(),D[I]=V,P.addEventListener("dispose",E)),v=V}if(v.visible=P.visible,v.wireframe=P.wireframe,p===pi?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:h[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const T=n.properties.get(v);T.light=C}return v}function S(A,P,C,p,v){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===pi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const I=t.update(A),D=A.material;if(Array.isArray(D)){const V=I.groups;for(let O=0,X=V.length;O<X;O++){const z=V[O],Q=D[z.materialIndex];if(Q&&Q.visible){const nt=b(A,Q,p,v);A.onBeforeShadow(n,A,P,C,I,nt,z),n.renderBufferDirect(C,null,I,nt,A,z),A.onAfterShadow(n,A,P,C,I,nt,z)}}}else if(D.visible){const V=b(A,D,p,v);A.onBeforeShadow(n,A,P,C,I,V,null),n.renderBufferDirect(C,null,I,V,A,null),A.onAfterShadow(n,A,P,C,I,V,null)}}const T=A.children;for(let I=0,D=T.length;I<D;I++)S(T[I],P,C,p,v)}function E(A){A.target.removeEventListener("dispose",E);for(const C in c){const p=c[C],v=A.target.uuid;v in p&&(p[v].dispose(),delete p[v])}}}const mx={[Wl]:ql,[Xl]:Yl,[jl]:Jl,[or]:Kl,[ql]:Wl,[Yl]:Xl,[Jl]:jl,[Kl]:or};function gx(n,t){function e(){let F=!1;const st=new se;let ot=null;const gt=new se(0,0,0,0);return{setMask:function(tt){ot!==tt&&!F&&(n.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){F=tt},setClear:function(tt,Z,Mt,Ht,ve){ve===!0&&(tt*=Ht,Z*=Ht,Mt*=Ht),st.set(tt,Z,Mt,Ht),gt.equals(st)===!1&&(n.clearColor(tt,Z,Mt,Ht),gt.copy(st))},reset:function(){F=!1,ot=null,gt.set(-1,0,0,0)}}}function i(){let F=!1,st=!1,ot=null,gt=null,tt=null;return{setReversed:function(Z){if(st!==Z){const Mt=t.get("EXT_clip_control");Z?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),st=Z;const Ht=tt;tt=null,this.setClear(Ht)}},getReversed:function(){return st},setTest:function(Z){Z?J(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(Z){ot!==Z&&!F&&(n.depthMask(Z),ot=Z)},setFunc:function(Z){if(st&&(Z=mx[Z]),gt!==Z){switch(Z){case Wl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Xl:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case jl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=Z}},setLocked:function(Z){F=Z},setClear:function(Z){tt!==Z&&(st&&(Z=1-Z),n.clearDepth(Z),tt=Z)},reset:function(){F=!1,ot=null,gt=null,tt=null,st=!1}}}function s(){let F=!1,st=null,ot=null,gt=null,tt=null,Z=null,Mt=null,Ht=null,ve=null;return{setTest:function(ce){F||(ce?J(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(ce){st!==ce&&!F&&(n.stencilMask(ce),st=ce)},setFunc:function(ce,li,ti){(ot!==ce||gt!==li||tt!==ti)&&(n.stencilFunc(ce,li,ti),ot=ce,gt=li,tt=ti)},setOp:function(ce,li,ti){(Z!==ce||Mt!==li||Ht!==ti)&&(n.stencilOp(ce,li,ti),Z=ce,Mt=li,Ht=ti)},setLocked:function(ce){F=ce},setClear:function(ce){ve!==ce&&(n.clearStencil(ce),ve=ce)},reset:function(){F=!1,st=null,ot=null,gt=null,tt=null,Z=null,Mt=null,Ht=null,ve=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,x=!1,M=null,m=null,_=null,b=null,S=null,E=null,A=null,P=new Ut(0,0,0),C=0,p=!1,v=null,y=null,T=null,I=null,D=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=X>=2);let Q=null,nt={};const ht=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),zt=new se().fromArray(ht),Bt=new se().fromArray(Rt);function kt(F,st,ot,gt){const tt=new Uint8Array(4),Z=n.createTexture();n.bindTexture(F,Z),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<ot;Mt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(st+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return Z}const K={};K[n.TEXTURE_2D]=kt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(or),Ft(!1),yt(Fh),J(n.CULL_FACE),Ae(ki);function J(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function dt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Lt(F,st){return h[F]!==st?(n.bindFramebuffer(F,st),h[F]=st,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=st),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=st),!0):!1}function St(F,st){let ot=d,gt=!1;if(F){ot=f.get(st),ot===void 0&&(ot=[],f.set(st,ot));const tt=F.textures;if(ot.length!==tt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,Mt=tt.length;Z<Mt;Z++)ot[Z]=n.COLOR_ATTACHMENT0+Z;ot.length=tt.length,gt=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,gt=!0);gt&&n.drawBuffers(ot)}function Zt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const Oe={[hs]:n.FUNC_ADD,[Dp]:n.FUNC_SUBTRACT,[Np]:n.FUNC_REVERSE_SUBTRACT};Oe[Fp]=n.MIN,Oe[Op]=n.MAX;const N={[zp]:n.ZERO,[Bp]:n.ONE,[kp]:n.SRC_COLOR,[Hl]:n.SRC_ALPHA,[Xp]:n.SRC_ALPHA_SATURATE,[Wp]:n.DST_COLOR,[Hp]:n.DST_ALPHA,[Vp]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[qp]:n.ONE_MINUS_DST_COLOR,[Gp]:n.ONE_MINUS_DST_ALPHA,[jp]:n.CONSTANT_COLOR,[Kp]:n.ONE_MINUS_CONSTANT_COLOR,[Yp]:n.CONSTANT_ALPHA,[Jp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(F,st,ot,gt,tt,Z,Mt,Ht,ve,ce){if(F===ki){x===!0&&(dt(n.BLEND),x=!1);return}if(x===!1&&(J(n.BLEND),x=!0),F!==Lp){if(F!==M||ce!==p){if((m!==hs||S!==hs)&&(n.blendEquation(n.FUNC_ADD),m=hs,S=hs),ce)switch(F){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bi:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,b=null,E=null,A=null,P.set(0,0,0),C=0,M=F,p=ce}return}tt=tt||st,Z=Z||ot,Mt=Mt||gt,(st!==m||tt!==S)&&(n.blendEquationSeparate(Oe[st],Oe[tt]),m=st,S=tt),(ot!==_||gt!==b||Z!==E||Mt!==A)&&(n.blendFuncSeparate(N[ot],N[gt],N[Z],N[Mt]),_=ot,b=gt,E=Z,A=Mt),(Ht.equals(P)===!1||ve!==C)&&(n.blendColor(Ht.r,Ht.g,Ht.b,ve),P.copy(Ht),C=ve),M=F,p=!1}function Gt(F,st){F.side===Je?dt(n.CULL_FACE):J(n.CULL_FACE);let ot=F.side===fn;st&&(ot=!ot),Ft(ot),F.blending===ms&&F.transparent===!1?Ae(ki):Ae(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const gt=F.stencilWrite;a.setTest(gt),gt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(F){v!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),v=F)}function yt(F){F!==Up?(J(n.CULL_FACE),F!==y&&(F===Fh?n.cullFace(n.BACK):F===Ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),y=F}function we(F){F!==T&&(O&&n.lineWidth(F),T=F)}function _t(F,st,ot){F?(J(n.POLYGON_OFFSET_FILL),(I!==st||D!==ot)&&(n.polygonOffset(st,ot),I=st,D=ot)):dt(n.POLYGON_OFFSET_FILL)}function jt(F){F?J(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function Xe(F){F===void 0&&(F=n.TEXTURE0+V-1),Q!==F&&(n.activeTexture(F),Q=F)}function Ie(F,st,ot){ot===void 0&&(Q===null?ot=n.TEXTURE0+V-1:ot=Q);let gt=nt[ot];gt===void 0&&(gt={type:void 0,texture:void 0},nt[ot]=gt),(gt.type!==F||gt.texture!==st)&&(Q!==ot&&(n.activeTexture(ot),Q=ot),n.bindTexture(F,st||K[F]),gt.type=F,gt.texture=st)}function L(){const F=nt[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(F){zt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),zt.copy(F))}function Dt(F){Bt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Bt.copy(F))}function Et(F,st){let ot=c.get(st);ot===void 0&&(ot=new WeakMap,c.set(st,ot));let gt=ot.get(F);gt===void 0&&(gt=n.getUniformBlockIndex(st,F.name),ot.set(F,gt))}function lt(F,st){const gt=c.get(st).get(F);l.get(st)!==gt&&(n.uniformBlockBinding(st,gt,F.__bindingPointIndex),l.set(st,gt))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,nt={},h={},f=new WeakMap,d=[],g=null,x=!1,M=null,m=null,_=null,b=null,S=null,E=null,A=null,P=new Ut(0,0,0),C=0,p=!1,v=null,y=null,T=null,I=null,D=null,zt.set(0,0,n.canvas.width,n.canvas.height),Bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:dt,bindFramebuffer:Lt,drawBuffers:St,useProgram:Zt,setBlending:Ae,setMaterial:Gt,setFlipSided:Ft,setCullFace:yt,setLineWidth:we,setPolygonOffset:_t,setScissorTest:jt,activeTexture:Xe,bindTexture:Ie,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:wt,texImage3D:it,updateUBOMapping:Et,uniformBlockBinding:lt,texStorage2D:rt,texStorage3D:bt,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:j,compressedTexSubImage3D:Tt,scissor:ft,viewport:Dt,reset:Wt}}function vx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return d?new OffscreenCanvas(L,w):io("canvas")}function x(L,w,G){let Y=1;const $=Ie(L);if(($.width>G||$.height>G)&&(Y=G/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor(Y*$.width),Tt=Math.floor(Y*$.height);h===void 0&&(h=g(j,Tt));const rt=w?g(j,Tt):h;return rt.width=j,rt.height=Tt,rt.getContext("2d").drawImage(L,0,0,j,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+j+"x"+Tt+")."),rt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function M(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,w,G,Y,$=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=w;if(w===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),w===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){const Tt=$?da:oe.getTransfer(Y);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=Tt===fe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function S(L,w){let G;return L?w===null||w===_s||w===to?G=n.DEPTH24_STENCIL8:w===Yn?G=n.DEPTH32F_STENCIL8:w===$r&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_s||w===to?G=n.DEPTH_COMPONENT24:w===Yn?G=n.DEPTH_COMPONENT32F:w===$r&&(G=n.DEPTH_COMPONENT16),G}function E(L,w){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function A(L){const w=L.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&u.delete(w)}function P(L){const w=L.target;w.removeEventListener("dispose",P),v(w)}function C(L){const w=i.get(L);if(w.__webglInit===void 0)return;const G=L.source,Y=f.get(G);if(Y){const $=Y[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&p(L),Object.keys(Y).length===0&&f.delete(G)}i.remove(L)}function p(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const G=L.source,Y=f.get(G);delete Y[w.__cacheKey],o.memory.textures--}function v(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let $=0;$<w.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(w.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)n.deleteFramebuffer(w.__webglFramebuffer[Y]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=L.textures;for(let Y=0,$=G.length;Y<$;Y++){const j=i.get(G[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(G[Y])}i.remove(L)}let y=0;function T(){y=0}function I(){const L=y;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),y+=1,L}function D(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function V(L,w){const G=i.get(L);if(L.isVideoTexture&&jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,L,w);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function O(L,w){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){K(G,L,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function X(L,w){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){K(G,L,w);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function z(L,w){const G=i.get(L);if(L.version>0&&G.__version!==L.version){J(G,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const Q={[ys]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[fa]:n.MIRRORED_REPEAT},nt={[An]:n.NEAREST,[r0]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[Ja]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},ht={[c0]:n.NEVER,[m0]:n.ALWAYS,[h0]:n.LESS,[Ef]:n.LEQUAL,[u0]:n.EQUAL,[p0]:n.GEQUAL,[f0]:n.GREATER,[d0]:n.NOTEQUAL};function Rt(L,w){if(w.type===Yn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===_n||w.magFilter===Ja||w.magFilter===yo||w.magFilter===ii||w.minFilter===_n||w.minFilter===Ja||w.minFilter===yo||w.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Q[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,nt[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===An||w.minFilter!==yo&&w.minFilter!==ii||w.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function zt(L,w){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",A));const Y=w.source;let $=f.get(Y);$===void 0&&($={},f.set(Y,$));const j=D(w);if(j!==L.__cacheKey){$[j]===void 0&&($[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),$[j].usedTimes++;const Tt=$[L.__cacheKey];Tt!==void 0&&($[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&p(w)),L.__cacheKey=j,L.__webglTexture=$[j].texture}return G}function Bt(L,w,G){return Math.floor(Math.floor(L/G)/w)}function kt(L,w,G,Y){const j=L.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,Y,w.data);else{j.sort((it,ft)=>it.start-ft.start);let Tt=0;for(let it=1;it<j.length;it++){const ft=j[Tt],Dt=j[it],Et=ft.start+ft.count,lt=Bt(Dt.start,w.width,4),Wt=Bt(ft.start,w.width,4);Dt.start<=Et+1&&lt===Wt&&Bt(Dt.start+Dt.count-1,w.width,4)===lt?ft.count=Math.max(ft.count,Dt.start+Dt.count-ft.start):(++Tt,j[Tt]=Dt)}j.length=Tt+1;const rt=n.getParameter(n.UNPACK_ROW_LENGTH),bt=n.getParameter(n.UNPACK_SKIP_PIXELS),wt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let it=0,ft=j.length;it<ft;it++){const Dt=j[it],Et=Math.floor(Dt.start/4),lt=Math.ceil(Dt.count/4),Wt=Et%w.width,F=Math.floor(Et/w.width),st=lt,ot=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,Wt,F,st,ot,G,Y,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,rt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function K(L,w,G){let Y=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=n.TEXTURE_3D);const $=zt(L,w),j=w.source;e.bindTexture(Y,L.__webglTexture,n.TEXTURE0+G);const Tt=i.get(j);if(j.version!==Tt.__version||$===!0){e.activeTexture(n.TEXTURE0+G);const rt=oe.getPrimaries(oe.workingColorSpace),bt=w.colorSpace===Oi?null:oe.getPrimaries(w.colorSpace),wt=w.colorSpace===Oi||rt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let it=x(w.image,!1,s.maxTextureSize);it=Xe(w,it);const ft=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type);let Et=b(w.internalFormat,ft,Dt,w.colorSpace,w.isVideoTexture);Rt(Y,w);let lt;const Wt=w.mipmaps,F=w.isVideoTexture!==!0,st=Tt.__version===void 0||$===!0,ot=j.dataReady,gt=E(w,it);if(w.isDepthTexture)Et=S(w.format===no,w.type),st&&(F?e.texStorage2D(n.TEXTURE_2D,1,Et,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Et,it.width,it.height,0,ft,Dt,null));else if(w.isDataTexture)if(Wt.length>0){F&&st&&e.texStorage2D(n.TEXTURE_2D,gt,Et,Wt[0].width,Wt[0].height);for(let tt=0,Z=Wt.length;tt<Z;tt++)lt=Wt[tt],F?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,Dt,lt.data):e.texImage2D(n.TEXTURE_2D,tt,Et,lt.width,lt.height,0,ft,Dt,lt.data);w.generateMipmaps=!1}else F?(st&&e.texStorage2D(n.TEXTURE_2D,gt,Et,it.width,it.height),ot&&kt(w,it,ft,Dt)):e.texImage2D(n.TEXTURE_2D,0,Et,it.width,it.height,0,ft,Dt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Et,Wt[0].width,Wt[0].height,it.depth);for(let tt=0,Z=Wt.length;tt<Z;tt++)if(lt=Wt[tt],w.format!==Sn)if(ft!==null)if(F){if(ot)if(w.layerUpdates.size>0){const Mt=bu(lt.width,lt.height,w.format,w.type);for(const Ht of w.layerUpdates){const ve=lt.data.subarray(Ht*Mt/lt.data.BYTES_PER_ELEMENT,(Ht+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,Ht,lt.width,lt.height,1,ft,ve)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,lt.width,lt.height,it.depth,ft,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Et,lt.width,lt.height,it.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,lt.width,lt.height,it.depth,ft,Dt,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,Et,lt.width,lt.height,it.depth,0,ft,Dt,lt.data)}else{F&&st&&e.texStorage2D(n.TEXTURE_2D,gt,Et,Wt[0].width,Wt[0].height);for(let tt=0,Z=Wt.length;tt<Z;tt++)lt=Wt[tt],w.format!==Sn?ft!==null?F?ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,Et,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,Dt,lt.data):e.texImage2D(n.TEXTURE_2D,tt,Et,lt.width,lt.height,0,ft,Dt,lt.data)}else if(w.isDataArrayTexture)if(F){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Et,it.width,it.height,it.depth),ot)if(w.layerUpdates.size>0){const tt=bu(it.width,it.height,w.format,w.type);for(const Z of w.layerUpdates){const Mt=it.data.subarray(Z*tt/it.data.BYTES_PER_ELEMENT,(Z+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,ft,Dt,Mt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Dt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,it.width,it.height,it.depth,0,ft,Dt,it.data);else if(w.isData3DTexture)F?(st&&e.texStorage3D(n.TEXTURE_3D,gt,Et,it.width,it.height,it.depth),ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Dt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Et,it.width,it.height,it.depth,0,ft,Dt,it.data);else if(w.isFramebufferTexture){if(st)if(F)e.texStorage2D(n.TEXTURE_2D,gt,Et,it.width,it.height);else{let tt=it.width,Z=it.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Et,tt,Z,0,ft,Dt,null),tt>>=1,Z>>=1}}else if(Wt.length>0){if(F&&st){const tt=Ie(Wt[0]);e.texStorage2D(n.TEXTURE_2D,gt,Et,tt.width,tt.height)}for(let tt=0,Z=Wt.length;tt<Z;tt++)lt=Wt[tt],F?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,ft,Dt,lt):e.texImage2D(n.TEXTURE_2D,tt,Et,ft,Dt,lt);w.generateMipmaps=!1}else if(F){if(st){const tt=Ie(it);e.texStorage2D(n.TEXTURE_2D,gt,Et,tt.width,tt.height)}ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Dt,it)}else e.texImage2D(n.TEXTURE_2D,0,Et,ft,Dt,it);M(w)&&m(Y),Tt.__version=j.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function J(L,w,G){if(w.image.length!==6)return;const Y=zt(L,w),$=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);const j=i.get($);if($.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);const Tt=oe.getPrimaries(oe.workingColorSpace),rt=w.colorSpace===Oi?null:oe.getPrimaries(w.colorSpace),bt=w.colorSpace===Oi||Tt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const wt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!wt&&!it?ft[Z]=x(w.image[Z],!0,s.maxCubemapSize):ft[Z]=it?w.image[Z].image:w.image[Z],ft[Z]=Xe(w,ft[Z]);const Dt=ft[0],Et=r.convert(w.format,w.colorSpace),lt=r.convert(w.type),Wt=b(w.internalFormat,Et,lt,w.colorSpace),F=w.isVideoTexture!==!0,st=j.__version===void 0||Y===!0,ot=$.dataReady;let gt=E(w,Dt);Rt(n.TEXTURE_CUBE_MAP,w);let tt;if(wt){F&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Wt,Dt.width,Dt.height);for(let Z=0;Z<6;Z++){tt=ft[Z].mipmaps;for(let Mt=0;Mt<tt.length;Mt++){const Ht=tt[Mt];w.format!==Sn?Et!==null?F?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,0,0,Ht.width,Ht.height,Et,Ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,Wt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,0,0,Ht.width,Ht.height,Et,lt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,Wt,Ht.width,Ht.height,0,Et,lt,Ht.data)}}}else{if(tt=w.mipmaps,F&&st){tt.length>0&&gt++;const Z=Ie(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Wt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,Et,lt,ft[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,ft[Z].width,ft[Z].height,0,Et,lt,ft[Z].data);for(let Mt=0;Mt<tt.length;Mt++){const ve=tt[Mt].image[Z].image;F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,0,0,ve.width,ve.height,Et,lt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,Wt,ve.width,ve.height,0,Et,lt,ve.data)}}else{F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Et,lt,ft[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,Et,lt,ft[Z]);for(let Mt=0;Mt<tt.length;Mt++){const Ht=tt[Mt];F?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,0,0,Et,lt,Ht.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,Wt,Et,lt,Ht.image[Z])}}}M(w)&&m(n.TEXTURE_CUBE_MAP),j.__version=$.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function dt(L,w,G,Y,$,j){const Tt=r.convert(G.format,G.colorSpace),rt=r.convert(G.type),bt=b(G.internalFormat,Tt,rt,G.colorSpace),wt=i.get(w),it=i.get(G);if(it.__renderTarget=w,!wt.__hasExternalTextures){const ft=Math.max(1,w.width>>j),Dt=Math.max(1,w.height>>j);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,j,bt,ft,Dt,w.depth,0,Tt,rt,null):e.texImage2D($,j,bt,ft,Dt,0,Tt,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),_t(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,it.__webglTexture,0,we(w)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,it.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(L,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const Y=w.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,j=S(w.stencilBuffer,$),Tt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=we(w);_t(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,j,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,L)}else{const Y=w.textures;for(let $=0;$<Y.length;$++){const j=Y[$],Tt=r.convert(j.format,j.colorSpace),rt=r.convert(j.type),bt=b(j.internalFormat,Tt,rt,j.colorSpace),wt=we(w);G&&_t(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,bt,w.width,w.height):_t(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,bt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,bt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const $=Y.__webglTexture,j=we(w);if(w.depthTexture.format===eo)_t(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(w.depthTexture.format===no)_t(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Zt(L){const w=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const Y=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=Y}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=L.texture.mipmaps;Y&&Y.length>0?St(w.__webglFramebuffer[0],L):St(w.__webglFramebuffer,L)}else if(G){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=n.createRenderbuffer(),Lt(w.__webglDepthbuffer[Y],L,!1);else{const $=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}else{const Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Lt(w.__webglDepthbuffer,L,!1);else{const $=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(L,w,G){const Y=i.get(L);w!==void 0&&dt(Y.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Zt(L)}function N(L){const w=L.texture,G=i.get(L),Y=i.get(w);L.addEventListener("dispose",P);const $=L.textures,j=L.isWebGLCubeRenderTarget===!0,Tt=$.length>1;if(Tt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=w.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[rt]=[];for(let bt=0;bt<w.mipmaps.length;bt++)G.__webglFramebuffer[rt][bt]=n.createFramebuffer()}else G.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let rt=0;rt<w.mipmaps.length;rt++)G.__webglFramebuffer[rt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let rt=0,bt=$.length;rt<bt;rt++){const wt=i.get($[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&_t(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let rt=0;rt<$.length;rt++){const bt=$[rt];G.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[rt]);const wt=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),ft=b(bt.internalFormat,wt,it,bt.colorSpace,L.isXRRenderTarget===!0),Dt=we(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,ft,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,G.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,w);for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)dt(G.__webglFramebuffer[rt][bt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt);else dt(G.__webglFramebuffer[rt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);M(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,bt=$.length;rt<bt;rt++){const wt=$[rt],it=i.get(wt);let ft=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),Rt(ft,wt),dt(G.__webglFramebuffer,L,wt,n.COLOR_ATTACHMENT0+rt,ft,0),M(wt)&&m(ft)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Rt(rt,w),w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)dt(G.__webglFramebuffer[bt],L,w,n.COLOR_ATTACHMENT0,rt,bt);else dt(G.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,rt,0);M(w)&&m(rt),e.unbindTexture()}L.depthBuffer&&Zt(L)}function Ae(L){const w=L.textures;for(let G=0,Y=w.length;G<Y;G++){const $=w[G];if(M($)){const j=_(L),Tt=i.get($).__webglTexture;e.bindTexture(j,Tt),m(j),e.unbindTexture()}}}const Gt=[],Ft=[];function yt(L){if(L.samples>0){if(_t(L)===!1){const w=L.textures,G=L.width,Y=L.height;let $=n.COLOR_BUFFER_BIT;const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(L),rt=w.length>1;if(rt)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const bt=L.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);const it=i.get(w[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,$,n.NEAREST),l===!0&&(Gt.length=0,Ft.length=0,Gt.push(n.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Gt.push(j),Ft.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ft)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);const it=i.get(w[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function we(L){return Math.min(s.maxSamples,L.samples)}function _t(L){const w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function jt(L){const w=o.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function Xe(L,w){const G=L.colorSpace,Y=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==cr&&G!==Oi&&(oe.getTransfer(G)===fe?(Y!==Sn||$!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=T,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Oe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=_t}function xx(n,t){function e(i,s=Oi){let r;const o=oe.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_f)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mf)return n.BYTE;if(i===yf)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===_s)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===Rs)return n.HALF_FLOAT;if(i===bf)return n.ALPHA;if(i===Af)return n.RGB;if(i===Sn)return n.RGBA;if(i===eo)return n.DEPTH_COMPONENT;if(i===no)return n.DEPTH_STENCIL;if(i===jc)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===wf)return n.RG;if(i===Yc)return n.RG_INTEGER;if(i===Jc)return n.RGBA_INTEGER;if(i===Zo||i===Qo||i===$o||i===ta)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ql||i===$l||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===vc||i===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mc||i===yc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mc)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===bc||i===Ac||i===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`;class _x{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new kf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ai({vertexShader:Mx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sx extends Mr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",M=new _x,m={},_=e.getContextAttributes();let b=null,S=null;const E=[],A=[],P=new ct;let C=null;const p=new an;p.viewport=new se;const v=new an;v.viewport=new se;const y=[p,v],T=new Hm;let I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=E[K];return J===void 0&&(J=new vl,E[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=E[K];return J===void 0&&(J=new vl,E[K]=J),J.getGripSpace()},this.getHand=function(K){let J=E[K];return J===void 0&&(J=new vl,E[K]=J),J.getHandSpace()};function V(K){const J=A.indexOf(K.inputSource);if(J===-1)return;const dt=E[J];dt!==void 0&&(dt.update(K.inputSource,K.frame,c||o),dt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let K=0;K<E.length;K++){const J=A[K];J!==null&&(A[K]=null,E[K].disconnect(J))}I=null,D=null,M.reset();for(const K in m)delete m[K];t.setRenderTarget(b),d=null,f=null,h=null,s=null,S=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Lt=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=_.stencil?no:eo,Lt=_.stencil?to:_s);const Zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new qi(f.textureWidth,f.textureHeight,{format:Sn,type:Rn,depthTexture:new Bf(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new qi(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function X(K){for(let J=0;J<K.removed.length;J++){const dt=K.removed[J],Lt=A.indexOf(dt);Lt>=0&&(A[Lt]=null,E[Lt].disconnect(dt))}for(let J=0;J<K.added.length;J++){const dt=K.added[J];let Lt=A.indexOf(dt);if(Lt===-1){for(let Zt=0;Zt<E.length;Zt++)if(Zt>=A.length){A.push(dt),Lt=Zt;break}else if(A[Zt]===null){A[Zt]=dt,Lt=Zt;break}if(Lt===-1)break}const St=E[Lt];St&&St.connect(dt)}}const z=new U,Q=new U;function nt(K,J,dt){z.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(dt.matrixWorld);const Lt=z.distanceTo(Q),St=J.projectionMatrix.elements,Zt=dt.projectionMatrix.elements,Oe=St[14]/(St[10]-1),N=St[14]/(St[10]+1),Ae=(St[9]+1)/St[5],Gt=(St[9]-1)/St[5],Ft=(St[8]-1)/St[0],yt=(Zt[8]+1)/Zt[0],we=Oe*Ft,_t=Oe*yt,jt=Lt/(-Ft+yt),Xe=jt*-Ft;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Xe),K.translateZ(jt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),St[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ie=Oe+jt,L=N+jt,w=we-Xe,G=_t+(Lt-Xe),Y=Ae*N/L*Ie,$=Gt*N/L*Ie;K.projectionMatrix.makePerspective(w,G,Y,$,Ie,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,dt=K.far;M.texture!==null&&(M.depthNear>0&&(J=M.depthNear),M.depthFar>0&&(dt=M.depthFar)),T.near=v.near=p.near=J,T.far=v.far=p.far=dt,(I!==T.near||D!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,D=T.far),T.layers.mask=K.layers.mask|6,p.layers.mask=T.layers.mask&3,v.layers.mask=T.layers.mask&5;const Lt=K.parent,St=T.cameras;ht(T,Lt);for(let Zt=0;Zt<St.length;Zt++)ht(St[Zt],Lt);St.length===2?nt(T,p,v):T.projectionMatrix.copy(p.projectionMatrix),Rt(K,T,Lt)};function Rt(K,J,dt){dt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(T)},this.getCameraTexture=function(K){return m[K]};let zt=null;function Bt(K,J){if(u=J.getViewerPose(c||o),g=J,u!==null){const dt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Lt=!1;dt.length!==T.cameras.length&&(T.cameras.length=0,Lt=!0);for(let N=0;N<dt.length;N++){const Ae=dt[N];let Gt=null;if(d!==null)Gt=d.getViewport(Ae);else{const yt=h.getViewSubImage(f,Ae);Gt=yt.viewport,N===0&&(t.setRenderTargetTextures(S,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(S))}let Ft=y[N];Ft===void 0&&(Ft=new an,Ft.layers.enable(N),Ft.viewport=new se,y[N]=Ft),Ft.matrix.fromArray(Ae.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Ae.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),N===0&&(T.matrix.copy(Ft.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Lt===!0&&T.cameras.push(Ft)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const N=h.getDepthInformation(dt[0]);N&&N.isValid&&N.texture&&M.init(N,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<dt.length;N++){const Ae=dt[N].camera;if(Ae){let Gt=m[Ae];Gt||(Gt=new kf,m[Ae]=Gt);const Ft=h.getCameraImage(Ae);Gt.sourceTexture=Ft}}}}for(let dt=0;dt<E.length;dt++){const Lt=A[dt],St=E[dt];Lt!==null&&St!==void 0&&St.update(Lt,J,c||o)}zt&&zt(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const kt=new qf;kt.setAnimationLoop(Bt),this.setAnimationLoop=function(K){zt=K},this.dispose=function(){}}}const ss=new dn,bx=new Jt;function Ax(n,t){function e(M,m){M.matrixAutoUpdate===!0&&M.updateMatrix(),m.value.copy(M.matrix)}function i(M,m){m.color.getRGB(M.fogColor.value,Lf(n)),m.isFog?(M.fogNear.value=m.near,M.fogFar.value=m.far):m.isFogExp2&&(M.fogDensity.value=m.density)}function s(M,m,_,b,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(M,m):m.isMeshToonMaterial?(r(M,m),h(M,m)):m.isMeshPhongMaterial?(r(M,m),u(M,m)):m.isMeshStandardMaterial?(r(M,m),f(M,m),m.isMeshPhysicalMaterial&&d(M,m,S)):m.isMeshMatcapMaterial?(r(M,m),g(M,m)):m.isMeshDepthMaterial?r(M,m):m.isMeshDistanceMaterial?(r(M,m),x(M,m)):m.isMeshNormalMaterial?r(M,m):m.isLineBasicMaterial?(o(M,m),m.isLineDashedMaterial&&a(M,m)):m.isPointsMaterial?l(M,m,_,b):m.isSpriteMaterial?c(M,m):m.isShadowMaterial?(M.color.value.copy(m.color),M.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(M,m){M.opacity.value=m.opacity,m.color&&M.diffuse.value.copy(m.color),m.emissive&&M.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(M.map.value=m.map,e(m.map,M.mapTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,e(m.alphaMap,M.alphaMapTransform)),m.bumpMap&&(M.bumpMap.value=m.bumpMap,e(m.bumpMap,M.bumpMapTransform),M.bumpScale.value=m.bumpScale,m.side===fn&&(M.bumpScale.value*=-1)),m.normalMap&&(M.normalMap.value=m.normalMap,e(m.normalMap,M.normalMapTransform),M.normalScale.value.copy(m.normalScale),m.side===fn&&M.normalScale.value.negate()),m.displacementMap&&(M.displacementMap.value=m.displacementMap,e(m.displacementMap,M.displacementMapTransform),M.displacementScale.value=m.displacementScale,M.displacementBias.value=m.displacementBias),m.emissiveMap&&(M.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,M.emissiveMapTransform)),m.specularMap&&(M.specularMap.value=m.specularMap,e(m.specularMap,M.specularMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest);const _=t.get(m),b=_.envMap,S=_.envMapRotation;b&&(M.envMap.value=b,ss.copy(S),ss.x*=-1,ss.y*=-1,ss.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),M.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(ss)),M.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=m.reflectivity,M.ior.value=m.ior,M.refractionRatio.value=m.refractionRatio),m.lightMap&&(M.lightMap.value=m.lightMap,M.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,M.lightMapTransform)),m.aoMap&&(M.aoMap.value=m.aoMap,M.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,M.aoMapTransform))}function o(M,m){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,m.map&&(M.map.value=m.map,e(m.map,M.mapTransform))}function a(M,m){M.dashSize.value=m.dashSize,M.totalSize.value=m.dashSize+m.gapSize,M.scale.value=m.scale}function l(M,m,_,b){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,M.size.value=m.size*_,M.scale.value=b*.5,m.map&&(M.map.value=m.map,e(m.map,M.uvTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,e(m.alphaMap,M.alphaMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest)}function c(M,m){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,M.rotation.value=m.rotation,m.map&&(M.map.value=m.map,e(m.map,M.mapTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,e(m.alphaMap,M.alphaMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest)}function u(M,m){M.specular.value.copy(m.specular),M.shininess.value=Math.max(m.shininess,1e-4)}function h(M,m){m.gradientMap&&(M.gradientMap.value=m.gradientMap)}function f(M,m){M.metalness.value=m.metalness,m.metalnessMap&&(M.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,M.metalnessMapTransform)),M.roughness.value=m.roughness,m.roughnessMap&&(M.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,M.roughnessMapTransform)),m.envMap&&(M.envMapIntensity.value=m.envMapIntensity)}function d(M,m,_){M.ior.value=m.ior,m.sheen>0&&(M.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),M.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(M.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,M.sheenColorMapTransform)),m.sheenRoughnessMap&&(M.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,M.sheenRoughnessMapTransform))),m.clearcoat>0&&(M.clearcoat.value=m.clearcoat,M.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(M.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,M.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(M.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&M.clearcoatNormalScale.value.negate())),m.dispersion>0&&(M.dispersion.value=m.dispersion),m.iridescence>0&&(M.iridescence.value=m.iridescence,M.iridescenceIOR.value=m.iridescenceIOR,M.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(M.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,M.iridescenceMapTransform)),m.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),m.transmission>0&&(M.transmission.value=m.transmission,M.transmissionSamplerMap.value=_.texture,M.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(M.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,M.transmissionMapTransform)),M.thickness.value=m.thickness,m.thicknessMap&&(M.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=m.attenuationDistance,M.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(M.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(M.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=m.specularIntensity,M.specularColor.value.copy(m.specularColor),m.specularColorMap&&(M.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,M.specularColorMapTransform)),m.specularIntensityMap&&(M.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,M.specularIntensityMapTransform))}function g(M,m){m.matcap&&(M.matcap.value=m.matcap)}function x(M,m){const _=t.get(m).light;M.referencePosition.value.setFromMatrixPosition(_.matrixWorld),M.nearDistance.value=_.shadow.camera.near,M.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wx(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){const S=b.program;i.uniformBlockBinding(_,S)}function c(_,b){let S=s[_.id];S===void 0&&(g(_),S=u(_),s[_.id]=S,_.addEventListener("dispose",M));const E=b.program;i.updateUBOMapping(_,E);const A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function u(_){const b=h();_.__bindingPointIndex=b;const S=n.createBuffer(),E=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const b=s[_.id],S=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,P=S.length;A<P;A++){const C=Array.isArray(S[A])?S[A]:[S[A]];for(let p=0,v=C.length;p<v;p++){const y=C[p];if(d(y,A,p,E)===!0){const T=y.__offset,I=Array.isArray(y.value)?y.value:[y.value];let D=0;for(let V=0;V<I.length;V++){const O=I[V],X=x(O);typeof O=="number"||typeof O=="boolean"?(y.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,T+D,y.__data)):O.isMatrix3?(y.__data[0]=O.elements[0],y.__data[1]=O.elements[1],y.__data[2]=O.elements[2],y.__data[3]=0,y.__data[4]=O.elements[3],y.__data[5]=O.elements[4],y.__data[6]=O.elements[5],y.__data[7]=0,y.__data[8]=O.elements[6],y.__data[9]=O.elements[7],y.__data[10]=O.elements[8],y.__data[11]=0):(O.toArray(y.__data,D),D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,b,S,E){const A=_.value,P=b+"_"+S;if(E[P]===void 0)return typeof A=="number"||typeof A=="boolean"?E[P]=A:E[P]=A.clone(),!0;{const C=E[P];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return E[P]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){const b=_.uniforms;let S=0;const E=16;for(let P=0,C=b.length;P<C;P++){const p=Array.isArray(b[P])?b[P]:[b[P]];for(let v=0,y=p.length;v<y;v++){const T=p[v],I=Array.isArray(T.value)?T.value:[T.value];for(let D=0,V=I.length;D<V;D++){const O=I[D],X=x(O),z=S%E,Q=z%X.boundary,nt=z+Q;S+=Q,nt!==0&&E-nt<X.storage&&(S+=E-nt),T.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=S,S+=X.storage}}}const A=S%E;return A>0&&(S+=E-A),_.__size=S,_.__cache={},this}function x(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function M(_){const b=_.target;b.removeEventListener("dispose",M);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Ex{constructor(t={}){const{canvas:e=I0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let M=null,m=null;const _=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let E=!1;this._outputColorSpace=De;let A=0,P=0,C=null,p=-1,v=null;const y=new se,T=new se;let I=null;const D=new Ut(0);let V=0,O=e.width,X=e.height,z=1,Q=null,nt=null;const ht=new se(0,0,O,X),Rt=new se(0,0,O,X);let zt=!1;const Bt=new nh;let kt=!1,K=!1;const J=new Jt,dt=new U,Lt=new se,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Oe(){return C===null?z:1}let N=i;function Ae(R,k){return e.getContext(R,k)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),N===null){const k="webgl2";if(N=Ae(k,R),N===null)throw Ae(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Gt,Ft,yt,we,_t,jt,Xe,Ie,L,w,G,Y,$,j,Tt,rt,bt,wt,it,ft,Dt,Et,lt,Wt;function F(){Gt=new Fv(N),Gt.init(),Et=new xx(N,Gt),Ft=new Cv(N,Gt,t,Et),yt=new gx(N,Gt),Ft.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),we=new Bv(N),_t=new ix,jt=new vx(N,Gt,yt,_t,Ft,Et,we),Xe=new Uv(S),Ie=new Nv(S),L=new qm(N),lt=new Tv(N,L),w=new Ov(N,L,we,lt),G=new Vv(N,w,L,we),it=new kv(N,Ft,jt),rt=new Pv(_t),Y=new nx(S,Xe,Ie,Gt,Ft,lt,rt),$=new Ax(S,_t),j=new rx,Tt=new ux(Gt),wt=new Ev(S,Xe,Ie,yt,G,d,l),bt=new px(S,G,Ft),Wt=new wx(N,we,Ft,yt),ft=new Rv(N,Gt,we),Dt=new zv(N,Gt,we),we.programs=Y.programs,S.capabilities=Ft,S.extensions=Gt,S.properties=_t,S.renderLists=j,S.shadowMap=bt,S.state=yt,S.info=we}F();const st=new Sx(S,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=Gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(O,X,!1))},this.getSize=function(R){return R.set(O,X)},this.setSize=function(R,k,W=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,X=k,e.width=Math.floor(R*z),e.height=Math.floor(k*z),W===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(O*z,X*z).floor()},this.setDrawingBufferSize=function(R,k,W){O=R,X=k,z=W,e.width=Math.floor(R*W),e.height=Math.floor(k*W),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(y)},this.getViewport=function(R){return R.copy(ht)},this.setViewport=function(R,k,W,q){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,k,W,q),yt.viewport(y.copy(ht).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(Rt)},this.setScissor=function(R,k,W,q){R.isVector4?Rt.set(R.x,R.y,R.z,R.w):Rt.set(R,k,W,q),yt.scissor(T.copy(Rt).multiplyScalar(z).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(R){yt.setScissorTest(zt=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,W=!0){let q=0;if(R){let H=!1;if(C!==null){const et=C.texture.format;H=et===Jc||et===Yc||et===Kc}if(H){const et=C.texture.type,ut=et===Rn||et===_s||et===$r||et===to||et===qc||et===Xc,xt=wt.getClearColor(),mt=wt.getClearAlpha(),It=xt.r,Ot=xt.g,Ct=xt.b;ut?(g[0]=It,g[1]=Ot,g[2]=Ct,g[3]=mt,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=It,x[1]=Ot,x[2]=Ct,x[3]=mt,N.clearBufferiv(N.COLOR,0,x))}else q|=N.COLOR_BUFFER_BIT}k&&(q|=N.DEPTH_BUFFER_BIT),W&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),wt.dispose(),j.dispose(),Tt.dispose(),_t.dispose(),Xe.dispose(),Ie.dispose(),G.dispose(),lt.dispose(),Wt.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",ti),st.removeEventListener("sessionend",Ph),Zi.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=we.autoReset,k=bt.enabled,W=bt.autoUpdate,q=bt.needsUpdate,H=bt.type;F(),we.autoReset=R,bt.enabled=k,bt.autoUpdate=W,bt.needsUpdate=q,bt.type=H}function tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Z(R){const k=R.target;k.removeEventListener("dispose",Z),Mt(k)}function Mt(R){Ht(R),_t.remove(R)}function Ht(R){const k=_t.get(R).programs;k!==void 0&&(k.forEach(function(W){Y.releaseProgram(W)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,W,q,H,et){k===null&&(k=St);const ut=H.isMesh&&H.matrixWorld.determinant()<0,xt=Mp(R,k,W,q,H);yt.setMaterial(q,ut);let mt=W.index,It=1;if(q.wireframe===!0){if(mt=w.getWireframeAttribute(W),mt===void 0)return;It=2}const Ot=W.drawRange,Ct=W.attributes.position;let te=Ot.start*It,ue=(Ot.start+Ot.count)*It;et!==null&&(te=Math.max(te,et.start*It),ue=Math.min(ue,(et.start+et.count)*It)),mt!==null?(te=Math.max(te,0),ue=Math.min(ue,mt.count)):Ct!=null&&(te=Math.max(te,0),ue=Math.min(ue,Ct.count));const Pe=ue-te;if(Pe<0||Pe===1/0)return;lt.setup(H,q,xt,W,mt);let xe,pe=ft;if(mt!==null&&(xe=L.get(mt),pe=Dt,pe.setIndex(xe)),H.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*Oe()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(H.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),yt.setLineWidth(Pt*Oe()),H.isLineSegments?pe.setMode(N.LINES):H.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else H.isPoints?pe.setMode(N.POINTS):H.isSprite&&pe.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Pt=H._multiDrawStarts,Re=H._multiDrawCounts,re=H._multiDrawCount,pn=mt?L.get(mt).bytesPerElement:1,Ps=_t.get(q).currentProgram.getUniforms();for(let mn=0;mn<re;mn++)Ps.setValue(N,"_gl_DrawID",mn),pe.render(Pt[mn]/pn,Re[mn])}else if(H.isInstancedMesh)pe.renderInstances(te,Pe,H.count);else if(W.isInstancedBufferGeometry){const Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,Pt);pe.renderInstances(te,Pe,Re)}else pe.render(te,Pe)};function ve(R,k,W){R.transparent===!0&&R.side===Je&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Mo(R,k,W),R.side=Si,R.needsUpdate=!0,Mo(R,k,W),R.side=Je):Mo(R,k,W)}this.compile=function(R,k,W=null){W===null&&(W=R),m=Tt.get(W),m.init(k),b.push(m),W.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),R!==W&&R.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const q=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const et=H.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){const xt=et[ut];ve(xt,W,H),q.add(xt)}else ve(et,W,H),q.add(et)}),m=b.pop(),q},this.compileAsync=function(R,k,W=null){const q=this.compile(R,k,W);return new Promise(H=>{function et(){if(q.forEach(function(ut){_t.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){H(R);return}setTimeout(et,10)}Gt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let ce=null;function li(R){ce&&ce(R)}function ti(){Zi.stop()}function Ph(){Zi.start()}const Zi=new qf;Zi.setAnimationLoop(li),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(R){ce=R,st.setAnimationLoop(R),R===null?Zi.stop():Zi.start()},st.addEventListener("sessionstart",ti),st.addEventListener("sessionend",Ph),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(k),k=st.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,k,C),m=Tt.get(R,b.length),m.init(k),b.push(m),J.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Bt.setFromProjectionMatrix(J,si,k.reversedDepth),K=this.localClippingEnabled,kt=rt.init(this.clippingPlanes,K),M=j.get(R,_.length),M.init(),_.push(M),st.enabled===!0&&st.isPresenting===!0){const et=S.xr.getDepthSensingMesh();et!==null&&Ka(et,k,-1/0,S.sortObjects)}Ka(R,k,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(Q,nt),Zt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Zt&&wt.addToRenderList(M,R),this.info.render.frame++,kt===!0&&rt.beginShadows();const W=m.state.shadowsArray;bt.render(W,R,k),kt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=M.opaque,H=M.transmissive;if(m.setupLights(),k.isArrayCamera){const et=k.cameras;if(H.length>0)for(let ut=0,xt=et.length;ut<xt;ut++){const mt=et[ut];Ih(q,H,R,mt)}Zt&&wt.render(R);for(let ut=0,xt=et.length;ut<xt;ut++){const mt=et[ut];Uh(M,R,mt,mt.viewport)}}else H.length>0&&Ih(q,H,R,k),Zt&&wt.render(R),Uh(M,R,k);C!==null&&P===0&&(jt.updateMultisampleRenderTarget(C),jt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(S,R,k),lt.resetDefaultState(),p=-1,v=null,b.pop(),b.length>0?(m=b[b.length-1],kt===!0&&rt.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?M=_[_.length-1]:M=null};function Ka(R,k,W,q){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Bt.intersectsSprite(R)){q&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(J);const ut=G.update(R),xt=R.material;xt.visible&&M.push(R,ut,xt,W,Lt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Bt.intersectsObject(R))){const ut=G.update(R),xt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Lt.copy(ut.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(J)),Array.isArray(xt)){const mt=ut.groups;for(let It=0,Ot=mt.length;It<Ot;It++){const Ct=mt[It],te=xt[Ct.materialIndex];te&&te.visible&&M.push(R,ut,te,W,Lt.z,Ct)}}else xt.visible&&M.push(R,ut,xt,W,Lt.z,null)}}const et=R.children;for(let ut=0,xt=et.length;ut<xt;ut++)Ka(et[ut],k,W,q)}function Uh(R,k,W,q){const H=R.opaque,et=R.transmissive,ut=R.transparent;m.setupLightsView(W),kt===!0&&rt.setGlobalState(S.clippingPlanes,W),q&&yt.viewport(y.copy(q)),H.length>0&&xo(H,k,W),et.length>0&&xo(et,k,W),ut.length>0&&xo(ut,k,W),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ih(R,k,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new qi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Rs:Rn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const et=m.state.transmissionRenderTarget[q.id],ut=q.viewport||y;et.setSize(ut.z*S.transmissionResolutionScale,ut.w*S.transmissionResolutionScale);const xt=S.getRenderTarget(),mt=S.getActiveCubeFace(),It=S.getActiveMipmapLevel();S.setRenderTarget(et),S.getClearColor(D),V=S.getClearAlpha(),V<1&&S.setClearColor(16777215,.5),S.clear(),Zt&&wt.render(W);const Ot=S.toneMapping;S.toneMapping=Vi;const Ct=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),kt===!0&&rt.setGlobalState(S.clippingPlanes,q),xo(R,W,q),jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ue=0,Pe=k.length;ue<Pe;ue++){const xe=k[ue],pe=xe.object,Pt=xe.geometry,Re=xe.material,re=xe.group;if(Re.side===Je&&pe.layers.test(q.layers)){const pn=Re.side;Re.side=fn,Re.needsUpdate=!0,Lh(pe,W,q,Pt,Re,re),Re.side=pn,Re.needsUpdate=!0,te=!0}}te===!0&&(jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et))}S.setRenderTarget(xt,mt,It),S.setClearColor(D,V),Ct!==void 0&&(q.viewport=Ct),S.toneMapping=Ot}function xo(R,k,W){const q=k.isScene===!0?k.overrideMaterial:null;for(let H=0,et=R.length;H<et;H++){const ut=R[H],xt=ut.object,mt=ut.geometry,It=ut.group;let Ot=ut.material;Ot.allowOverride===!0&&q!==null&&(Ot=q),xt.layers.test(W.layers)&&Lh(xt,k,W,mt,Ot,It)}}function Lh(R,k,W,q,H,et){R.onBeforeRender(S,k,W,q,H,et),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(S,k,W,q,R,et),H.transparent===!0&&H.side===Je&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,S.renderBufferDirect(W,k,q,H,R,et),H.side=Si,H.needsUpdate=!0,S.renderBufferDirect(W,k,q,H,R,et),H.side=Je):S.renderBufferDirect(W,k,q,H,R,et),R.onAfterRender(S,k,W,q,H,et)}function Mo(R,k,W){k.isScene!==!0&&(k=St);const q=_t.get(R),H=m.state.lights,et=m.state.shadowsArray,ut=H.state.version,xt=Y.getParameters(R,H.state,et,k,W),mt=Y.getProgramCacheKey(xt);let It=q.programs;q.environment=R.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(R.isMeshStandardMaterial?Ie:Xe).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,It===void 0&&(R.addEventListener("dispose",Z),It=new Map,q.programs=It);let Ot=It.get(mt);if(Ot!==void 0){if(q.currentProgram===Ot&&q.lightsStateVersion===ut)return Nh(R,xt),Ot}else xt.uniforms=Y.getUniforms(R),R.onBeforeCompile(xt,S),Ot=Y.acquireProgram(xt,mt),It.set(mt,Ot),q.uniforms=xt.uniforms;const Ct=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),Nh(R,xt),q.needsLights=_p(R),q.lightsStateVersion=ut,q.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.lightProbe.value=H.state.probe,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.directionalShadowMap.value=H.state.directionalShadowMap,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotShadowMap.value=H.state.spotShadowMap,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMap.value=H.state.pointShadowMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Ot,q.uniformsList=null,Ot}function Dh(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=ea.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Nh(R,k){const W=_t.get(R);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Mp(R,k,W,q,H){k.isScene!==!0&&(k=St),jt.resetTextureUnits();const et=k.fog,ut=q.isMeshStandardMaterial?k.environment:null,xt=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:cr,mt=(q.isMeshStandardMaterial?Ie:Xe).get(q.envMap||ut),It=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color;let Pe=Vi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pe=S.toneMapping);const xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=xe!==void 0?xe.length:0,Pt=_t.get(q),Re=m.state.lights;if(kt===!0&&(K===!0||R!==v)){const sn=R===v&&q.id===p;rt.setState(q,R,sn)}let re=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Re.state.version||Pt.outputColorSpace!==xt||H.isBatchedMesh&&Pt.batching===!1||!H.isBatchedMesh&&Pt.batching===!0||H.isBatchedMesh&&Pt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Pt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Pt.instancing===!1||!H.isInstancedMesh&&Pt.instancing===!0||H.isSkinnedMesh&&Pt.skinning===!1||!H.isSkinnedMesh&&Pt.skinning===!0||H.isInstancedMesh&&Pt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pt.instancingMorph===!1&&H.morphTexture!==null||Pt.envMap!==mt||q.fog===!0&&Pt.fog!==et||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==It||Pt.vertexTangents!==Ot||Pt.morphTargets!==Ct||Pt.morphNormals!==te||Pt.morphColors!==ue||Pt.toneMapping!==Pe||Pt.morphTargetsCount!==pe)&&(re=!0):(re=!0,Pt.__version=q.version);let pn=Pt.currentProgram;re===!0&&(pn=Mo(q,k,H));let Ps=!1,mn=!1,Ar=!1;const Ce=pn.getUniforms(),Cn=Pt.uniforms;if(yt.useProgram(pn.program)&&(Ps=!0,mn=!0,Ar=!0),q.id!==p&&(p=q.id,mn=!0),Ps||v!==R){yt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(N,"projectionMatrix",R.projectionMatrix),Ce.setValue(N,"viewMatrix",R.matrixWorldInverse);const ln=Ce.map.cameraPosition;ln!==void 0&&ln.setValue(N,dt.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&Ce.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,mn=!0,Ar=!0)}if(H.isSkinnedMesh){Ce.setOptional(N,H,"bindMatrix"),Ce.setOptional(N,H,"bindMatrixInverse");const sn=H.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ce.setValue(N,"boneTexture",sn.boneTexture,jt))}H.isBatchedMesh&&(Ce.setOptional(N,H,"batchingTexture"),Ce.setValue(N,"batchingTexture",H._matricesTexture,jt),Ce.setOptional(N,H,"batchingIdTexture"),Ce.setValue(N,"batchingIdTexture",H._indirectTexture,jt),Ce.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Ce.setValue(N,"batchingColorTexture",H._colorsTexture,jt));const Pn=W.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&it.update(H,W,pn),(mn||Pt.receiveShadow!==H.receiveShadow)&&(Pt.receiveShadow=H.receiveShadow,Ce.setValue(N,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Cn.envMap.value=mt,Cn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(Cn.envMapIntensity.value=k.environmentIntensity),mn&&(Ce.setValue(N,"toneMappingExposure",S.toneMappingExposure),Pt.needsLights&&yp(Cn,Ar),et&&q.fog===!0&&$.refreshFogUniforms(Cn,et),$.refreshMaterialUniforms(Cn,q,z,X,m.state.transmissionRenderTarget[R.id]),ea.upload(N,Dh(Pt),Cn,jt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ea.upload(N,Dh(Pt),Cn,jt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(N,"center",H.center),Ce.setValue(N,"modelViewMatrix",H.modelViewMatrix),Ce.setValue(N,"normalMatrix",H.normalMatrix),Ce.setValue(N,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const sn=q.uniformsGroups;for(let ln=0,Ya=sn.length;ln<Ya;ln++){const Qi=sn[ln];Wt.update(Qi,pn),Wt.bind(Qi,pn)}}return pn}function yp(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function _p(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,k,W){const q=_t.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_t.get(R.texture).__webglTexture=k,_t.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const W=_t.get(R);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};const Sp=N.createFramebuffer();this.setRenderTarget=function(R,k=0,W=0){C=R,A=k,P=W;let q=!0,H=null,et=!1,ut=!1;if(R){const mt=_t.get(R);if(mt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(mt.__webglFramebuffer===void 0)jt.setupRenderTarget(R);else if(mt.__hasExternalTextures)jt.rebindTextures(R,_t.get(R.texture).__webglTexture,_t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ct=R.depthTexture;if(mt.__boundDepthTexture!==Ct){if(Ct!==null&&_t.has(Ct)&&(R.width!==Ct.image.width||R.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(R)}}const It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ut=!0);const Ot=_t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?H=Ot[k][W]:H=Ot[k],et=!0):R.samples>0&&jt.useMultisampledRTT(R)===!1?H=_t.get(R).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[W]:H=Ot,y.copy(R.viewport),T.copy(R.scissor),I=R.scissorTest}else y.copy(ht).multiplyScalar(z).floor(),T.copy(Rt).multiplyScalar(z).floor(),I=zt;if(W!==0&&(H=Sp),yt.bindFramebuffer(N.FRAMEBUFFER,H)&&q&&yt.drawBuffers(R,H),yt.viewport(y),yt.scissor(T),yt.setScissorTest(I),et){const mt=_t.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,mt.__webglTexture,W)}else if(ut){const mt=k;for(let It=0;It<R.textures.length;It++){const Ot=_t.get(R.textures[It]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+It,Ot.__webglTexture,W,mt)}}else if(R!==null&&W!==0){const mt=_t.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,W)}p=-1},this.readRenderTargetPixels=function(R,k,W,q,H,et,ut,xt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(mt=mt[ut]),mt){yt.bindFramebuffer(N.FRAMEBUFFER,mt);try{const It=R.textures[xt],Ot=It.format,Ct=It.type;if(!Ft.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-q&&W>=0&&W<=R.height-H&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt),N.readPixels(k,W,q,H,Et.convert(Ot),Et.convert(Ct),et))}finally{const It=C!==null?_t.get(C).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,k,W,q,H,et,ut,xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(mt=mt[ut]),mt)if(k>=0&&k<=R.width-q&&W>=0&&W<=R.height-H){yt.bindFramebuffer(N.FRAMEBUFFER,mt);const It=R.textures[xt],Ot=It.format,Ct=It.type;if(!Ft.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,te),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt),N.readPixels(k,W,q,H,Et.convert(Ot),Et.convert(Ct),0);const ue=C!==null?_t.get(C).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,ue);const Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await L0(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,te),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(te),N.deleteSync(Pe),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,W=0){const q=Math.pow(2,-W),H=Math.floor(R.image.width*q),et=Math.floor(R.image.height*q),ut=k!==null?k.x:0,xt=k!==null?k.y:0;jt.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,ut,xt,H,et),yt.unbindTexture()};const bp=N.createFramebuffer(),Ap=N.createFramebuffer();this.copyTextureToTexture=function(R,k,W=null,q=null,H=0,et=null){et===null&&(H!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=H,H=0):et=0);let ut,xt,mt,It,Ot,Ct,te,ue,Pe;const xe=R.isCompressedTexture?R.mipmaps[et]:R.image;if(W!==null)ut=W.max.x-W.min.x,xt=W.max.y-W.min.y,mt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Ot=W.min.y,Ct=W.isBox3?W.min.z:0;else{const Pn=Math.pow(2,-H);ut=Math.floor(xe.width*Pn),xt=Math.floor(xe.height*Pn),R.isDataArrayTexture?mt=xe.depth:R.isData3DTexture?mt=Math.floor(xe.depth*Pn):mt=1,It=0,Ot=0,Ct=0}q!==null?(te=q.x,ue=q.y,Pe=q.z):(te=0,ue=0,Pe=0);const pe=Et.convert(k.format),Pt=Et.convert(k.type);let Re;k.isData3DTexture?(jt.setTexture3D(k,0),Re=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(jt.setTexture2DArray(k,0),Re=N.TEXTURE_2D_ARRAY):(jt.setTexture2D(k,0),Re=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const re=N.getParameter(N.UNPACK_ROW_LENGTH),pn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ps=N.getParameter(N.UNPACK_SKIP_PIXELS),mn=N.getParameter(N.UNPACK_SKIP_ROWS),Ar=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,xe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,It),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ot),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ct);const Ce=R.isDataArrayTexture||R.isData3DTexture,Cn=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const Pn=_t.get(R),sn=_t.get(k),ln=_t.get(Pn.__renderTarget),Ya=_t.get(sn.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,ln.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let Qi=0;Qi<mt;Qi++)Ce&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(R).__webglTexture,H,Ct+Qi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(k).__webglTexture,et,Pe+Qi)),N.blitFramebuffer(It,Ot,ut,xt,te,ue,ut,xt,N.DEPTH_BUFFER_BIT,N.NEAREST);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||_t.has(R)){const Pn=_t.get(R),sn=_t.get(k);yt.bindFramebuffer(N.READ_FRAMEBUFFER,bp),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ap);for(let ln=0;ln<mt;ln++)Ce?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pn.__webglTexture,H,Ct+ln):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pn.__webglTexture,H),Cn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,et,Pe+ln):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,et),H!==0?N.blitFramebuffer(It,Ot,ut,xt,te,ue,ut,xt,N.COLOR_BUFFER_BIT,N.NEAREST):Cn?N.copyTexSubImage3D(Re,et,te,ue,Pe+ln,It,Ot,ut,xt):N.copyTexSubImage2D(Re,et,te,ue,It,Ot,ut,xt);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Cn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Re,et,te,ue,Pe,ut,xt,mt,pe,Pt,xe.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,et,te,ue,Pe,ut,xt,mt,pe,xe.data):N.texSubImage3D(Re,et,te,ue,Pe,ut,xt,mt,pe,Pt,xe):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,et,te,ue,ut,xt,pe,Pt,xe.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,et,te,ue,xe.width,xe.height,pe,xe.data):N.texSubImage2D(N.TEXTURE_2D,et,te,ue,ut,xt,pe,Pt,xe);N.pixelStorei(N.UNPACK_ROW_LENGTH,re),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ps),N.pixelStorei(N.UNPACK_SKIP_ROWS,mn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ar),et===0&&k.generateMipmaps&&N.generateMipmap(Re),yt.unbindTexture()},this.initRenderTarget=function(R){_t.get(R).__webglFramebuffer===void 0&&jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?jt.setTextureCube(R,0):R.isData3DTexture?jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?jt.setTexture2DArray(R,0):jt.setTexture2D(R,0),yt.unbindTexture()},this.resetState=function(){A=0,P=0,C=null,yt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Fr=new U;function In(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Fr.copy(t),Fr[i]=0,Fr.normalize();const c=.5*o/(o+a),u=1-Fr.angleTo(n)/l;return Math.sign(Fr[e])===1?u*c:a/(o+a)+c+c*(1-u)}class fh extends On{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,u=new U(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new U,M=.5/o;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),d[_+0]=In(x,c,"z","y",r,i),d[_+1]=1-In(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-In(x,c,"z","y",r,i),d[_+1]=1-In(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-In(x,c,"x","z",r,t),d[_+1]=In(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-In(x,c,"x","z",r,t),d[_+1]=1-In(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-In(x,c,"x","y",r,t),d[_+1]=1-In(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=In(x,c,"x","y",r,t),d[_+1]=1-In(x,c,"y","x",r,e);break}}static fromJSON(t){return new fh(t.width,t.height,t.depth,t.segments,t.radius)}}const Tx=9,Rx="NPC 09 • MIRA",Cx=[-.22,.01,2.48,.14],Px=[-2.35,-9],Ux=7,Ix={mira:[["assets/d0090872-ead6-48b8-8bd2-953af8904452/026eeb26-d2e6-46c7-bf9b-8c45c0c61812.bin",75e4,"e7c430f87663"],["assets/d0090872-ead6-48b8-8bd2-953af8904452/adf1fedb-4a05-4025-9f59-da6817edbe9a.bin",577062,"32a504f5b3e6"]]},Lx=[["Honey brown",11046],["Eyes",2304],["Skin",66228],["Ivory",21252],["Sand",14640],["Camel",19632],["Sash",3708],["Brass",10560],["Scarf",4524]],Jf={id:Tx,title:Rx,spawn:Cx,goal:Px,pause:Ux,parts:Ix,groups:Lx},Dx=8,Nx="NPC 08 • NARA",Fx=[.42,.009,3.34,-.055],Ox=[-1.45,-9],zx=20,Bx=6,kx={},Vx={id:Dx,title:Nx,spawn:Fx,goal:Ox,pause:zx,sharedWith:Bx,parts:kx},Hx=7,Gx="NPC 07 • ARIN",Wx=[-2.14,.009,-1.05,.52],qx=[2.25,4.63],Xx=2.1,jx=5,Kx={},Yx={id:Hx,title:Gx,spawn:Wx,goal:qx,pause:Xx,sharedWith:jx,parts:Kx},Jx=1,Zx="NPC 01 • VOLT",Qx=[-1.18,.006,2.76,.38],$x=[1.7,4.45],tM=2.6,eM={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},nM={id:Jx,title:Zx,spawn:Qx,goal:$x,pause:tM,parts:eM},iM=2,sM="NPC 02 • PALM",rM=[1.47,.006,2.16,-.32],oM=[2.7,-6.1],aM=4.1,lM={},cM=1,hM={id:iM,title:sM,spawn:rM,goal:oM,pause:aM,parts:lM,sharedWith:cM},uM=3,fM="NPC 03 • IRIS",dM=[-.35,.006,-1.4,.22],pM=[-2.35,5.65],mM=1.65,gM={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},vM={id:uM,title:fM,spawn:dM,goal:pM,pause:mM,parts:gM},xM=4,MM="NPC 04 • MALI",yM=[2.63,.006,-2.65,-.65],_M=[.78,4.85],SM=3.25,bM={},AM=3,wM={id:xM,title:MM,spawn:yM,goal:_M,pause:SM,parts:bM,sharedWith:AM},EM=5,TM="NPC 05 • KAI",RM=[-2.72,.009,-4.9,.39],CM=[-1.5,5.4],PM=1.2,UM={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},IM={id:EM,title:TM,spawn:RM,goal:CM,pause:PM,parts:UM},LM=6,DM="NPC 06 • LIN",NM=[1.33,.009,-6.3,-.28],FM=[2.7,3.7],OM=2.8,zM={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},BM={id:LM,title:DM,spawn:NM,goal:FM,pause:OM,parts:zM};class Cs extends _e{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new an;const i=this,s=e.color!==void 0?new Ut(e.color):new Ut(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Cs.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Fi,h=new U,f=new U,d=new U,g=new Jt,x=new U(0,0,-1),M=new se,m=new U,_=new U,b=new se,S=new Jt,E=this.camera,A=new qi(r,o,{samples:c,type:Rs}),P=new Ai({name:l.name!==void 0?l.name:"unspecified",uniforms:Df.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});P.uniforms.tDiffuse.value=A.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=S,this.material=P,this.onBeforeRender=function(C,p,v){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(f,d),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(f),g.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),_.subVectors(f,x),_.reflect(h).negate(),_.add(f),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(h),E.lookAt(_),E.far=v.far,E.updateMatrixWorld(),E.projectionMatrix.copy(v.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(E.projectionMatrix),S.multiply(E.matrixWorldInverse),S.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(E.matrixWorldInverse),M.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const T=E.projectionMatrix;b.x=(Math.sign(M.x)+T.elements[8])/T.elements[0],b.y=(Math.sign(M.y)+T.elements[9])/T.elements[5],b.z=-1,b.w=(1+T.elements[10])/T.elements[14],M.multiplyScalar(2/M.dot(b)),T.elements[2]=M.x,T.elements[6]=M.y,T.elements[10]=M.z+1-a,T.elements[14]=M.w,i.visible=!1;const I=C.getRenderTarget(),D=C.xr.enabled,V=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(A),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(p,E),C.xr.enabled=D,C.shadowMap.autoUpdate=V,C.setRenderTarget(I);const O=v.viewport;O!==void 0&&C.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),i.material.dispose()}}}Cs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const kM="data:image/jpeg;base64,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",VM="data:image/jpeg;base64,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",HM="data:image/jpeg;base64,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",be=new Ff,At=new an(70,1,.045,155),Qe=new Ex({antialias:!0});document.body.append(Qe.domElement);const Se=matchMedia("(pointer: coarse)").matches,za=Qe.extensions.has("EXT_color_buffer_float")||Qe.extensions.has("EXT_color_buffer_half_float");Qe.shadowMap.enabled=!0;Qe.shadowMap.type=gf;Qe.toneMapping=vf;Qe.toneMappingExposure=1.08;let en=!1;function dh(){const n=Se&&innerHeight>innerWidth;n!==en&&(en=n,Hn());const t=en?innerHeight:innerWidth,e=en?innerWidth:innerHeight;Se&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:en?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",en));const i=Math.min(devicePixelRatio,2,Math.sqrt((Se?14e5:4147200)/(innerWidth*innerHeight)));Qe.setPixelRatio(i),Qe.setSize(t,e),At.aspect=t/e,At.updateProjectionMatrix()}be.fog=null;be.add(new Gf(16773624,13350619,1.54));const En=new Wf(11913983,1.62);En.castShadow=!0;En.shadow.mapSize.setScalar(Se?1024:2048);Object.assign(En.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});En.shadow.camera.updateProjectionMatrix();En.shadow.bias=-22e-5;En.shadow.normalBias=.028;En.shadow.autoUpdate=!1;be.add(En,En.target);let Ku=1/0;function Zf(n){const t=Math.round(n/6)*6;Ku!==t&&(Ku=t,En.position.set(8,28,t+13),En.target.position.set(0,0,t),En.shadow.needsUpdate=!0)}Zf(6);function Te(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new mm(i);return s.colorSpace=De,s}const GM=document.querySelector("#loading"),Qf=document.querySelector("#stage"),WM=document.querySelector("#meter"),qM=document.querySelector("#percent"),ph=!Se&&Qe.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,$f=ph?"8K":"4K",td=[];let kn=!1;const Ma=[nM,hM,vM,wM,IM,BM,Yx,Vx,Jf],Ba={};function ed(n,t){if(n==="harpy")return Hc.parts[t].map(i=>i[0]);const e=Ma[n-1].sharedWith||n;return Ma[e-1].parts[t].map(i=>i[0])}for(const n of[...Ma,Hc])for(const[t,e]of Object.entries(n.parts))if(t!==(ph?"skin":"ultra"))for(const[i,s,r]of e)Ba[i]=[s,r];const mh=Object.keys(Ba),Yu=mh.reduce((n,t)=>n+Ba[t][0],0);let Nl=0,Fl=0;function ya(n,t){WM.value=n,qM.textContent=n+"%",Qf.textContent=t}const nd=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),XM=nd.then(async n=>{const t=new Map;if(n)try{for(const e of await n.keys()){const i=new URL(e.url);i.pathname.endsWith(".dat")&&t.set(i.searchParams.get("v"),e)}}catch{}return t});async function jM(n){const[t,e]=Ba[n],i="./"+n+"?v="+e,s=await nd;let r=await s?.match(i).catch(()=>null);const o=(await XM).get(e);!r&&o&&(r=await s.match(o).catch(()=>null));let a=r&&await r.text();if(a?.length===t){if(Fl++,o)try{await s.put(i,new Response(a)),await s.delete(o)}catch{}}else{if(r=await fetch(i,{cache:"no-cache"}),!r.ok)throw Error(n+" "+r.status);if(a=await r.text(),a.length!==t)throw Error("Incomplete "+n);s&&await s.put(i,new Response(a)).catch(()=>{})}return Nl+=t,ya(Math.floor(Nl/Yu*90),(Fl===0?"Downloading assets":Fl===mh.length?"Loaded from cache":"Loading assets")+" · "+$f+" · "+(Nl/1e6).toFixed(1)+" / "+(Yu/1e6).toFixed(1)+" MB"),a}const _a=new Map(mh.map(n=>[n,jM(n)]));async function Yo(n,t=3){const e=ed(t,n);return(await Promise.all(e.map(i=>_a.get(i)))).join("")}function ai(n,t=1,e=1){let i,s;td.push(new Promise((o,a)=>{i=o,s=a}));const r=new lh().load(n,i,void 0,s);return r.colorSpace=De,r.wrapS=r.wrapT=fa,r.repeat.set(t,e),r.anisotropy=4,r}const Ss=new On,KM=new Yi;let Hi=new Map;const Be=new ge;let id,ye=new ge;function B(n,t,e,i,s,r,o,a=!1){Be.position.set(n,t,e),Be.scale.set(i,s,r),Be.updateMatrix(),Hi.has(a)||Hi.set(a,[]),Hi.get(a).push([Be.matrix.clone().premultiply(ye.matrix),o])}function Nt(n,t,e,i,s,r,o=0){const a=new _e(KM,new ae({map:r,side:Je}));return a.position.set(n,t,e),a.scale.set(i,s,1),a.rotation.x=o,o===0&&t>1&&r!==id&&(a.layers.enable(1),a.material.color.multiplyScalar(t>3?1.38:.92)),ye.add(a),a}be.add(ye);let Ol=671;function pr(){return Ol=1664525*Ol+1013904223>>>0,Ol/4294967296}const Xi=Te(1024,1024,n=>{n.fillStyle="#47404e",n.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let i=-1;i<16;i++){const s=64*i+32*(e%2),r=e*32,o=92+Math.floor(pr()*14);n.fillStyle="rgb("+o+","+(o-6)+","+(o+9)+")",n.fillRect(s+1,r+1,63,31),n.fillStyle="#ffffff28",n.fillRect(s+1,r+1,62,1),n.fillStyle="#130c232b",n.fillRect(s+1,r+31,63,1)}const t=n.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const i=(pr()-.5)*24;for(let s=0;s<3;s++)t.data[e+s]+=i}n.putImageData(t,0,0)});Xi.wrapS=Xi.wrapT=ys;Xi.repeat.set(2,19.2);Xi.anisotropy=8;const sd=Nt(0,0,-36,10,96,Xi,-Math.PI/2);sd.material=new ne({map:Xi,bumpMap:Xi,bumpScale:.009,specular:4207432,shininess:14});const rd=Nt(0,.001,-36,10,96,ai(HM,2,16),-Math.PI/2);Object.assign(rd.material,{transparent:!0,opacity:.17,depthWrite:!1});rd.renderOrder=-2;sd.receiveShadow=!0;const YM={name:"PaverReflection",uniforms:{...Cs.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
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
  }`},Vn=new Cs(new Yi(10,96),{textureWidth:Se?320:576,textureHeight:Se?224:384,shader:YM,multisample:0,clipBias:2e-4});Vn.position.set(0,.003,-36);Vn.rotation.x=-Math.PI/2;Vn.material.uniforms.blocks.value=Xi;Object.assign(Vn.material,{transparent:!0,depthWrite:!1,blending:bi});Vn.renderOrder=-1;za||(Vn.getRenderTarget().texture.type=Rn);Vn.camera.layers.set(1);be.add(Vn);const JM=Vn.onBeforeRender,Ju=new U(0,-100,0),Zu=new Wi;let Qu=0;Vn.onBeforeRender=function(...n){At.position.distanceToSquared(Ju)<1e-5&&Zu.angleTo(At.quaternion)<.001&&Qu===At.aspect||(JM.apply(this,n),Ju.copy(At.position),Zu.copy(At.quaternion),Qu=At.aspect)};const ZM=Te(256,256,n=>{n.fillStyle="#302d37",n.beginPath(),n.arc(128,128,126,0,Math.PI*2),n.fill(),n.strokeStyle="#827c87",n.lineWidth=3;for(let t of[102,118,124])n.beginPath(),n.arc(128,128,t,0,Math.PI*2),n.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(n.fillStyle="#605a63",n.fillRect(124+t,125+e,9,5))});for(let n=0;n<6;n++){const t=Nt(n%2?2.6:-1.6,.006,-n*13,.83,.83,ZM,-Math.PI/2);t.material.alphaTest=.5}const QM=Te(16,512,n=>{const t=n.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),n.fillStyle=t,n.fillRect(0,0,16,512)});be.background=QM;const ka=Te(256,256,n=>{const t=n.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),n.fillStyle=t,n.fillRect(0,0,256,256)});id=ka;function ps(n,t,e,i,s,r,o=!1){const a=Nt(n,t,e,i,s,ka,o?-Math.PI/2:0);Object.assign(a.material,{transparent:!0,depthWrite:!1,fog:!1,blending:bi,opacity:o?.052:.026}),a.material.color.set(r)}const od=new dr(.5,40);function er(n,t,e,i,s,r){const o=new ae({color:0,alphaMap:ka,transparent:!0,opacity:r,depthWrite:!1,blending:ms,toneMapped:!1,fog:!1}),a=new _e(od,o);a.position.set(n,t,e),a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.renderOrder=1,ye.add(a)}for(let n=0;n<10;n++)for(const t of[-4.18,4.18])er(t,.008,4-n*8,1.15,10,.46);const $M=new Ji(.21,14,10),ad=new ae({color:16730419});ad.color.multiplyScalar(3.6);const ty=new ae({color:16758585}),ey=new Bn(.1,.1,.06,12);for(const n of[-18,-39,-58]){const t=[];for(let i=-5;i<=5;i++){const s=5.47+.045*i*i;if(t.push(new U(i,s,n)),i%2!==0)continue;const r=new _e($M,ad);r.layers.enable(1),r.position.set(i,s-.28,n),r.scale.y=1.26,be.add(r);for(const o of[-.53,-.03]){const a=new _e(ey,ty);a.position.set(i,s+o,n),be.add(a)}ps(i,s-.29,n+.01,1.52,1.52,"#ff5019")}const e=new po(new La(t),28,.014,5);be.add(new _e(e,new ae({color:1380122})))}const sr=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],na=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function Zn(n,t,e=0){return Te(768,256,i=>{const s=i.createLinearGradient(0,0,0,256);if(s.addColorStop(0,"#393046"),s.addColorStop(.6,"#100e20"),s.addColorStop(1,"#211527"),i.fillStyle=s,i.fillRect(0,0,768,256),i.shadowColor=i.strokeStyle=t,i.lineWidth=5,i.shadowBlur=8,e%3===0&&i.strokeRect(10,10,748,236),e%3===1)for(let r=0;r<28;r++)for(const o of[13,243])i.fillStyle="#fff3cd",i.fillRect(16+r*27,o-4,8,8);i.textAlign="center",i.fillStyle=e%3===2?t:"white",i.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let r=0;r<3;r++)i.fillText(n,384,164,700);i.fillStyle="#fff3ea",i.font="bold 29px sans-serif",i.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function ny(n,t){return Te(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(n,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const iy=ai(VM,3,1),sy=ai(kM,2,1),ry=ai("data:image/jpeg;base64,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"),oy=ai("data:image/jpeg;base64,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"),ie=[],ay=Te(512,512,n=>{n.fillStyle="#110e24",n.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const i=sr[Math.floor(pr()*sr.length)];n.shadowBlur=7,n.shadowColor=i,n.strokeStyle=i,n.lineWidth=2,n.strokeRect(t+3,e+3,58,58),n.fillStyle=i+"42",n.fillRect(t+4,e+4,56,56)}}),wi=Te(512,512,n=>{n.fillStyle="#231624",n.fillRect(0,0,512,512);for(let t=0;t<22;t++)n.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],n.fillRect(0,t*24,512,23),n.fillStyle="#1d1725",n.fillRect(pr()*512,t*24,2,24)});wi.wrapS=wi.wrapT=ys;wi.repeat.set(2,2);const ke=new Fa(16764074,0,8,1.7);be.add(ke);const ld=[],ly=new Ut(16770008),fs=Array.from({length:4},()=>{const n=new Fa(16777215,0,7,1.7);return be.add(n),n}),Yt=new Bm(16764566,0,7,1.13,.68,1.65);Yt.castShadow=!Se;Yt.shadow.mapSize.setScalar(512);Yt.shadow.normalBias=.017;Yt.shadow.bias=-45e-5;Yt.shadow.camera.near=.18;Yt.shadow.autoUpdate=!1;Yt.position.set(0,3,0);Yt.shadow.needsUpdate=!0;let $u=null;be.add(Yt,Yt.target);function cy(n,t,e){Zf(n.z);const i=Math.floor((4-n.z)/8);for(let r=0;r<4;r++){const o=fs[r],a=(i+Math.floor(r/2))*2+r%2,l=ie[a];if(!l){o.intensity=0;continue}const c=1-Vt.smoothstep(Math.abs(n.z-l.z),3.6,8);o.position.set(3.92*l.side,1.58,l.z),o.color.set(l.name==="XS"?"#ff1336":l.name==="WOOD BALL"?"#54c6ff":l.color),o.intensity=c*9.5,o.color.lerp(ly,.19)}const s=e>0&&t;if(Yt.intensity=s?16*Vt.smoothstep(e,0,2):0,s){Yt.position.set(t.side*10.58,3.08,t.z+.62);const r=t.club?Math.sin(ee*.93+t.z)*1.48:0;Yt.target.position.set(t.side*9.12,.3,t.z+r),!Se&&(t!==$u||t.club)&&(Yt.shadow.needsUpdate=!0),Yt.color.set(t.club?15059199:16764309)}$u=s?t:null,Vn.visible=e<2.5}function hy(){const t=new Uint8Array(1048576);let e=12917;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=[8,32,128,256].map(a=>({size:a,values:Float32Array.from({length:a*a},i)}));function r({size:a,values:l},c,u){const h=c*a/512,f=u*a/512,d=h|0,g=f|0,x=(m,_)=>l[m%a+a*(_%a)],M=Vt.lerp;return M(M(x(d,g),x(d+1,g),h-d),M(x(d,g+1),x(d+1,g+1),h-d),f-g)}for(let a=0;a<512;a++)for(let l=0;l<512;l++){const c=Math.min(l,a,511-l,511-a),u=Math.min(l,512-l)<Math.min(a,512-a)?a:l,h=r(s[2],l,a)*.65+r(s[3],l,a)*.35;let f=161+29*r(s[0],l,a)+20*r(s[1],l,a)+32*h+13*i();f-=Math.max(0,.38-h)*130,f-=72*Math.exp(-(((c-24)/3)**2))+35*Math.exp(-c/11),c>=15&&c<=17&&u%15<10&&(f=255);const d=(l+a*512)*4;t[d]=t[d+1]=t[d+2]=Math.min(255,f),t[d+3]=255}const o=new yr(t,512,512);return o.colorSpace=De,o.generateMipmaps=!0,o.minFilter=ii,o.magFilter=_n,o.anisotropy=4,o.needsUpdate=!0,o}const tf=hy(),Mn=new un({map:tf,bumpMap:tf,bumpScale:.0025,roughness:.47}),zl=new un({map:wi,roughness:.39}),Jn=new un({metalness:.42,roughness:.25}),Ue=new fh(1,1,1,2,.105),Me=new Bn(.5,.5,1,20),bs=[];function Va(n){const t=new Map;function e(s,r,o,a,l,c,u,h){t.has(s)||t.set(s,[]),Be.position.set(r,o,a),Be.scale.set(l,c,u),Be.updateMatrix(),t.get(s).push([Be.matrix.clone(),h])}function i(){for(const[s,r]of t){const o=new fr(s===Jn?Me:Ue,s,r.length);r.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,new Ut(l))}),o.receiveShadow=!0,n.add(o)}}return{place:e,finish:i}}const me=-3.41,cd=9.4;function Sa(n){const t=Vt.clamp((n-cd)/.36,0,20),e=Vt.clamp((n-24.1)/.35,0,3);return .19-t*.18+e*.14}function gh(n,t){return t>27.45||n<-3.52||n>3.5?!1:t<17.15?n>=1.81&&n<=3.15:!(t>24.91&&t<26.15&&Math.abs(n)<1.62||Math.abs(t-26.23)<.42&&Math.abs(Math.abs(n)-.67)<.4||n<-2.46&&t>18.25&&t<23.52||Math.abs(n)>2.06&&t>23.82)}const uy=["Roulette","Blackjack","Slots","Baccarat","High Low","Three Card","Lucky 7","Wheel"],Tn=2.48,ro=40,as=(n,t)=>({x:Tn+t*Math.sin(n),d:ro-t*Math.cos(n)}),ba=uy.map((n,t)=>{const[e,i]=[[-3.65,33.4],[3.65,33.4],[-8,38],[8,38],[-7,45],[7,45],[-3.4,49],[3.4,49]][t];return{x:Tn+e,d:i,name:n,i:t}}),vh=[],hd=[],ud=[],ls=[];function fd(n,t){return t<17.25?gh(n,t):t<28.5?Math.abs(n-Tn)<1.24:Math.abs(n-Tn)>12.68||t>54.44||Math.hypot(n-Tn,t-ro)<4.41?!1:!hd.some(e=>Math.hypot(n-e.x,t-e.d)<.83)&&!ba.some(e=>Math.hypot(n-e.x,t-e.d)<1.48)&&!ud.some(e=>Math.hypot(n-e.x,t-e.d)<.49)&&!vh.some(e=>Math.abs(n-e.x)<.71&&Math.abs(t-e.d)<.73)}function fy(n){const t=me,e=Tn,i=ro,s=15183201,r=3282459,o=1642262,{place:a,finish:l}=Va(n),c=(p,v,y,T,I,D)=>a(Jn,p,t+v,-y,2*T,I,2*T,D),u=(p,v,y,T=.022)=>{const I=vt(n,new wn(p,T,6,96),new ae({color:y}),e,t+v,-i);I.rotation.x=Math.PI/2},h=(p,v=1,y=1)=>ai("./assets/nova/"+p+".webp",v,y),f=h("carpet",10,10),d=h("marble",2,11),g=h("amber",14,1),x=["blue","ruby","plum"].map(p=>h(p)),M=new ne({map:wi,color:8471081,shininess:49,specular:14792842}),m=Te(1024,180,p=>{p.fillStyle="#241213",p.fillRect(0,0,1024,180),p.fillStyle="#ffdf98",p.textAlign="center",p.font="600 112px sans-serif",p.fillText("N O V A",512,130),p.strokeStyle="#ffcb71",p.lineWidth=4;for(const v of[-1,1])for(let y=0;y<4;y++)p.beginPath(),p.moveTo(512+v*250,140),p.lineTo(512+v*(302+y*34),42+y*16),p.lineTo(512+v*500,42+y*16),p.stroke()});B(e,t-.095,-22.5,3.3,.19,12,r),B(e,t+3.46,-22.55,3.3,.19,11.86,o);for(const p of[-1,1]){B(e+p*1.57,t+1.7,-22.5,.14,3.4,11.88,r);for(let v=0;v<8;v++)B(e+p*1.48,t+1.72,-17.4-v*1.42,.035,3.32,.035,s,!0),B(e+p*1.43,t+1.79,-17.4-v*1.42,.12,.62,.13,16767124,!0);B(e+p*7.38,t+2.88,-28.13,11.72,5.85,.21,r),B(e+p*13.27,t+2.89,-41.48,.22,5.85,26.87,r)}B(e,t+4.62,-28.12,3.08,2.44,.2,r),Nt(e,t+2.51,-28.28,2.74,.56,Zn("EXIT ↑","#ffdd88",2)).rotation.y=Math.PI,B(e,t+2.88,-54.94,26.6,5.86,.22,o),B(e,t-.1,-41.5,26.6,.2,27,r),B(e,t+5.91,-41.5,26.6,.2,27,4399652),Nt(e,t+.008,-41.5,26.5,26.86,f,-Math.PI/2);const _=Nt(e,t+.019,-26.39,2.91,19.53,d,-Math.PI/2);_.material=new ne({map:d,specular:13346955,shininess:49,emissive:6374967,emissiveMap:d});for(const p of[-1,1])B(e+p*1.44,t+.022,-26.42,.04,.01,19.46,s,!0);for(let p=0;p<15;p++)B(e,t+.021,-17.32-p*1.28,2.83,.006,.012,11242610);for(let p=-3;p<=3;p++){const v=e+p*4.1,y=41.5+p*4.1;B(v,t+5.68,-41.5,.24,.24,26.6,r),B(v+.13,t+5.74,-41.5,.033,.028,26.6,16764291,!0),B(e,t+5.66,-y,26.4,.23,.23,r),B(e,t+5.74,-y-.13,26.4,.025,.035,16764291,!0)}for(const p of[-1,1])for(const v of[29.6,35.2,42.1,48.6,53.7]){const y=e+9.48*p;hd.push({x:y,d:v}),vt(n,Me,M,y,t+2.84,-v).scale.set(.82,5.66,.82);for(const T of[.19,.37,4.95,5.15,5.4])c(y,T,v,T>5?.6:.48,.11,s);B(y-p*.43,t+2.26,-v,.14,.72,.25,16763512,!0)}const b=(p,v,y,T)=>vt(n,new Bn(p,p,y,96,1,!0),T,e,t+v,-i);c(e,.64,i,2.89,1.28,r),c(e,1.3,i,2.92,.07,s),c(e,1.36,i,2.91,.07,5253705),b(4.01,.54,.97,new ae({map:g}));const S=vt(n,new rh(3.64,4.13,96),new ne({map:d,color:3809316,specular:16762010,shininess:39,side:Je}),e,t+1.11,-i);S.rotation.x=-Math.PI/2,b(4.13,1.07,.083,M);for(const p of[.09,.19,.98,1.035])u(4.017,p,16763492);u(2.93,1.35,16759422);for(let p=0;p<88;p++){const{x:v,d:y}=as(p*Math.PI/44,2.99),T=[3438932,12805906,8724763,16044181][p%4];c(v,1.075,y,.049,.225,T),c(v,1.225,y,.023,.105,T),c(v,1.074,y,.051,.084,16770737)}for(const[p,v]of[[4.41,4.81],[3.55,4.49],[2.68,4.21],[1.69,3.99]]){b(p,v,.22,M);for(const y of[-.117,.117])u(p,v+y,16764534,.033);for(let y=0;y<Math.ceil(p*53);y++){const T=as(y*Math.PI*2/Math.ceil(p*53),p-.07),I=.22+.24*(.5+.5*Math.sin(y*2.37));B(T.x,t+v-.12-I/2,-T.d,.043,I,.043,[16763528,16775144,11364667,16769459][y%4],!0)}}b(4.39,5.29,.74,new ae({map:m,side:Je})).material.map.repeat.set(5,1),m.wrapS=ys,m.offset.x=.5,u(4.4,5.66,16768146);for(let p=0;p<24;p++){const{x:v,d:y}=as(p*Math.PI/12,4.49);c(v,4.56,y,.115,.24,o),B(v,t+4.436,-y,.135,.018,.135,[16746685,9471741,16767634][p%3],!0)}function E(p,v,y,T=.76){ud.push({x:p,d:v}),c(p,.055,v,.285,.095,s),c(p,T*.5,v,.052,T,s),c(p,T-.093,v,.305,.065,s),c(p,T-.025,v,.313,.12,9444665);const I=vt(n,Ue,Mn.clone(),p-.273*Math.sin(y),t+T+.247,-v-.273*Math.cos(y));I.material.color.set(7868717),I.scale.set(.56,.48,.105),I.rotation.y=y}for(let p=0;p<28;p++){if(p===0||p===1||p===27||p%7===0)continue;const v=p*Math.PI/14,{x:y,d:T}=as(v,4.79);E(y,T,v+Math.PI),p%3!==0?ls.push({x:y,d:T,yaw:v+Math.PI,kind:"seated"}):bs.push({sofa:!1,x:5+T,z:ie[7].z+y,top:t+.795,yaw:v+Math.PI,angle:0,range:1.12,nova:!0})}function A(p,v,y,T){const I=Math.sin(y),D=Math.cos(y);vh.push({x:p,d:v,i:2,name:"Slots"});const V=(z,Q,nt,ht,Rt,zt,Bt,kt=!1)=>{B(p+I*nt+D*z,t+Q,-v+D*nt-I*z,Math.abs(D)<.1?zt:ht,Rt,Math.abs(D)<.1?ht:zt,Bt,kt)};V(0,1.24,0,1.01,2.48,.69,o),V(0,.88,.39,1,.17,.39,5318969),V(0,.98,.51,.94,.025,.117,s,!0);for(let z=0;z<5;z++)V((z-2)*.152,1.005,.49,.094,.025,.092,[14489415,2444027,16764226][z%3],!0);for(const z of[-.47,.47])V(z,1.74,.35,.027,1.51,.032,[5544959,16719972,12544767][T%3],!0);V(0,2.49,0,1.02,.055,.69,s),V(0,2.57,0,.19,.12,.12,16746542,!0),Nt(p+I*.352,t+1.735,-v+D*.352,.897,1.49,x[T%3]).rotation.y=y;const O=p+I*1.02,X=v-D*1.02;E(O,X,y+Math.PI,.65),T%3===1&&ls.push({x:O,d:X,yaw:y+Math.PI,kind:"seated"})}for(const p of[-1,1])for(let v=0;v<19;v++)A(e+p*12.55,30+v*1.24,-p*Math.PI/2,v+(p+1));for(let p=0;p<18;p++)A(e+(p-8.5)*1.19,54.26,0,p);const P=Te(768,768,p=>{p.fillStyle="#075344",p.fillRect(0,0,768,768),p.strokeStyle="#eec77b",p.lineWidth=4,p.beginPath(),p.arc(384,384,346,0,7),p.stroke(),p.fillStyle="#ffd88b",p.textAlign="center",p.font="bold 59px serif",p.fillText("N O V A",384,350);for(let v=-2;v<=2;v++)p.strokeRect(346+118*v,456-15*v*v,77,117)}),C=Te(512,512,p=>{for(let v=0;v<37;v++){const y=v*2*Math.PI/37;p.save(),p.translate(256,256),p.rotate(y),p.fillStyle=v===0?"#006944":v%2?"#b70e26":"#141019",p.fillRect(-19,-255,38,120),p.fillStyle="white",p.font="bold 23px serif",p.textAlign="center",p.fillText(String(v),0,-211),p.restore()}});for(const{x:p,d:v,name:y,i:T}of ba){c(p,.1,v,.77,.17,r),c(p,.46,v,.42,.78,s),c(p,.87,v,1.21,.21,r),c(p,.98,v,1.205,.034,s);const I=vt(n,new dr(1.17,48),new ae({map:P}),p,t+1.002,-v);I.rotation.x=-Math.PI/2;const D=vt(n,new wn(1.19,.07,8,48),Mn.clone(),p,t+.99,-v);D.material.color.set(4464679),D.rotation.x=Math.PI/2;for(let O=0;O<15;O++){const X=O*.138-1,z=p+.94*Math.sin(X),Q=v+.94*Math.cos(X),nt=.04+O%5*.027;c(z,1.006+nt/2,Q,.051,nt,[15541059,1651302,16771532,3252834][O%4]),c(z,1.01+nt,Q,.031,.007,16768407)}if(T===0||T===7){c(p,1.08,v,.626,.14,r),c(p,1.16,v,.607,.025,s);const O=vt(n,new dr(.58,60),new ae({map:C}),p,t+1.18,-v);O.rotation.x=-Math.PI/2,c(p,1.185,v,.32,.035,r),c(p,1.31,v,.054,.29,s),c(p,1.44,v,.16,.031,s)}else if(T===2){B(p,t+1.45,-v,.42,.88,1.04,o);for(let O=-1;O<=1;O++)Nt(p+.217,t+1.46,-v+O*.318,.308,.84,x[O+1]).rotation.y=Math.PI/2}else for(let O=0;O<4;O++)B(p-.315+O*.21,t+1.01,-v,.18,.012,.29,16774115),c(p-.315+O*.21,1.02,v,.039,.008,O%2?1381653:13439540);const V=Te(512,112,O=>{O.fillStyle="#27151a",O.fillRect(0,0,512,112),O.strokeStyle="#ffc968",O.strokeRect(4,4,504,104),O.fillStyle="#ffe09a",O.textAlign="center",O.font="bold 54px serif",O.fillText(y.toUpperCase(),256,76,478)});Nt(p,t+1.2,-v+.78,.91,.201,V),ls.push({x:p,d:v+1.56,yaw:0,kind:"dealer"});for(const O of[-1.62,1.62,-.78,.78]){const X=p+1.68*Math.sin(O),z=v-1.68*Math.cos(O);E(X,z,O+Math.PI,.57),O!==.78&&ls.push({x:X,d:z,yaw:O+Math.PI,kind:"player"})}}for(let p=0;p<6;p++){const v=(p+.5)*Math.PI/3;ls.push({...as(v,3.37),yaw:v,kind:"staff"})}for(let p=0;p<18;p++){const v=p*2.4,y=as(v,6.3+p%4*.67);Math.abs(y.x-e)>1.5&&fd(y.x,y.d)&&!ba.some(T=>Math.hypot(T.x-y.x,T.d-y.d)<2.38)&&ls.push({...y,yaw:v+1.1,kind:"guest"})}if(l(),!Se){n.traverse(v=>{v.isMesh&&v.layers.enable(2)});const p=new Cs(new Yi(2.8,18.7),{textureWidth:512,textureHeight:320,color:10066329,multisample:0});za||(p.getRenderTarget().texture.type=Rn),p.camera.layers.set(2),p.rotation.x=-Math.PI/2,p.position.set(e,t+.027,-26.78),Object.assign(p.material,{transparent:!0,opacity:.24,depthWrite:!1}),p.material.fragmentShader=p.material.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","gl_FragColor = vec4( blendOverlay( base.rgb, color ), 0.23 );"),n.add(p)}}const xh=[[1.66,19],[2.18,21.35],[1.52,23.3]];function dy(n,t){return t<17.15?gh(n,t):Math.abs(n)>3.48||t>27.46||n<-1.63&&t>18.1&&t<23.7||t>23.82&&Math.abs(n)>2.14||t>24.98&&t<26.97&&Math.abs(Math.abs(n)-1.06)<.86?!1:!xh.some(([e,i])=>Math.abs(n-e)<1.07&&Math.abs(t-i)<.65)}function py(n,t){const e=me,i=1058122,s=13472326,r=10621755,{place:o,finish:a}=Va(n),l=(f,d,g,x,M,m)=>o(Jn,f,e+d,-g,x,M,x,m);for(const f of[-1,1])B(f*3.94,e+2,-22.29,.15,4.1,11.42,i),B(f*3.84,e+3.47,-22.29,.12,1.08,11.4,1249826),B(f*3.81,e+.11,-22.29,.08,.2,11.4,s);for(let f=0;f<9;f++)B(0,e+3.91,-17.25-f*1.25,7.8,.16,.12,1051927);for(let f=0;f<12;f++)for(let d=0;d<18;d++)B((f-5.5)*.65,e+.006,-16.95-d*.621,.645,.014,.616,(f+d)%2?15129546:11893321);B(-2.99,e+.53,-20.9,.73,1.06,5.16,6499868),B(-2.97,e+1.11,-20.9,.97,.12,5.28,3547698);for(let f=0;f<55;f++)l(-2.6,.54,18.41+f*.092,.046,1.03,s);for(const f of[.12,1.04])B(-2.56,e+f,-20.9,.04,.034,5.13,16750634,!0);for(const f of[19.56,22.24]){const d=vt(n,new wn(.9,.036,8,40,Math.PI),Aa,-3.55,e+1.99,-f);d.rotation.y=Math.PI/2;for(let g=0;g<3;g++){const x=1.24+g*.46;B(-3.68,e+x,-f,.34,.04,1.82,s),B(-3.5,e+x,-f,.02,.015,1.8,16756306,!0);for(let M=0;M<10;M++){const m=f+(M-4.5)*.166,_=.95+.11*((M+g)%3),b=[4663308,1593653,9781518,2373465][(M+g)%4];l(-3.65,x+.115*_,m,.094,.2*_,b),l(-3.65,x+.25*_,m,.041,.1*_,b),l(-3.65,x+.303*_,m,.045,.023,s),l(-3.65,x+.104*_,m,.097,.083,M%2?16765590:r)}}}Nt(-3.47,e+2,-20.9,.74,.55,Zn("VELVET","#ffbd62",0)).rotation.y=Math.PI/2;function c(f,d,g){l(f,.76,d,.455,.07,s),l(f,.83,d,.45,.115,r);for(const M of[-1,1])for(const m of[-1,1])l(f+M*.135,.38,d+m*.135,.031,.76,s);const x=vt(n,Mh,Aa,f,e+.28,-d);x.scale.setScalar(3.55),x.rotation.x=Math.PI/2,bs.push({sofa:!1,x:5+d,z:t.z+f,top:e+.89,yaw:g,angle:-.52,range:.93})}for(let f=0;f<6;f++)c(-2.04,18.91+f*.79,Math.PI);for(const[f,d]of xh){l(f,.035,d,.55,.05,s),l(f,.54,d,.087,1.06,s),l(f,1.065,d,.87,.05,s),l(f,1.1,d,.86,.04,2168364);for(const g of[-1,1])c(f+g*.65,d,g>0?Math.PI:0)}for(let f=0;f<3;f++){const d=24.1+f*.35;B(0,e+.07+f*.14,-(d+27.9)/2,5.15,.14,27.9-d,3478563),B(0,e+.114+f*.14,-d,5.12,.024,.021,16717622,!0)}const u=new ae({color:16714537});for(let f=0;f<53;f++)l((f-26)*.136,2.16,27.69,.18,3.54,f%2?7343912:4327457);for(const f of[2.36,2.53]){vt(n,new wn(f,.027,8,64,Math.PI),u,0,e+1.34,-27.41);for(const d of[-1,1])B(d*f,e+.88,-27.41,.05,.94,.05,16716842,!0)}Nt(0,e+2.98,-27.34,2.36,.66,Zn("VELVET","#ffae69",2));const h=new ne({color:14541809,envMap:Qn,reflectivity:.55,shininess:105});for(const f of[-1,1]){const d=f*1.06;vt(n,Me,h,d,e+2.2,-26).scale.set(.052,3.56,.052),l(d,.44,26,.25,.04,s);for(const g of[19,22,25])l(d,3.68,g,.25,.32,1643813),vt(n,Me,new ae({color:g===25?16748718:16767650}),d,e+3.51,-g).scale.set(.19,.019,.19)}a()}function my(n,t){if(n.lower.visible)for(const{n:e,x:i,variant:s,rest:r}of n.troupe){const o=t+s*2.4,a=.96*t+.52*Math.sin(o*1.57)+s*Math.PI,l=e.resident,c=e.limbs[1],u=.5+.5*Math.sin(o*2.2);l.rotation.y=a,l.position.set(i-.4*Math.cos(a),me+.43,-26+.4*Math.sin(a)),e.idleNPC(o);for(let E=0;E<2;E++){const A=e.limbs[E],P=E?.23+.96*u:.08;A.hip.rotation.x=-P*.67,A.knee.rotation.x=P,A.ankle.rotation.x=-P*.33,A.hip.rotation.z=E?.13:-.1-.23*u}const h=e.limbs[0];h.arm.rotation.z=r[0]-.84-.74*Math.sin(o*1.58),h.arm.rotation.x=-.43*Math.cos(o*1.34),h.elbow.rotation.x=-.4;const{arm:f,elbow:d}=c,g=e.reach.clone(),x=f.parent.worldToLocal(n.lower.localToWorld(new U(i,me+2.12+.105*u,-26))).sub(f.position),M=d.position.length(),m=g.length(),_=Math.min(x.length(),M+m-.001),b=(_*_+M*M-m*m)/(2*_);x.normalize();const S=new U(0,0,-1);S.addScaledVector(x,-S.dot(x)).normalize().multiplyScalar(Math.sqrt(Math.max(0,M*M-b*b))).addScaledVector(x,b),f.quaternion.setFromUnitVectors(d.position.clone().normalize(),S.clone().normalize()),d.quaternion.setFromUnitVectors(g.normalize(),x.multiplyScalar(_).sub(S).normalize().applyQuaternion(f.quaternion.clone().invert()))}}function gy(n){const s=Te(768,200,h=>{h.fillStyle="#100e21",h.fillRect(0,0,768,200),h.strokeStyle=4479743,h.lineWidth=8,h.strokeRect(6,6,756,188),h.textAlign="center",h.fillStyle="white",h.font="900 81px sans-serif",h.fillText("UNDERGROUND",384,99,698),h.fillStyle=4479743,h.font="bold 45px sans-serif",h.fillText(n.casino?"↓   B1   •   CASINO   ↓":n.velvet?"↓   B1   •   LIVE STAGE   ↓":"↓   B1   •   PARTY   ↓",384,163)});n.casino&&Nt(0,2.49,.15,2.19,.51,Zn("CASINO ↓","#ffcc55",2)),Nt(2.48,2.765,-8.73,2.25,.56,s),Nt(2.46,2.76,-6.24,2.13,.54,s);for(const h of[-1,1]){const f=2.48+h*1.035;B(f,1.46,-8.82,.125,2.6,.16,2234671),B(f,1.46,-8.725,.041,2.54,.025,4479743,!0);for(let d=0;d<7;d++)B(f,1.28,-8.61+d*.142,.033,2.15,.033,9991249);for(const d of[.26,1.18,2.34])B(f,d,-8.25,.055,.068,1.03,11831897);B(f-h*.06,.2,-7.07,.036,.014,3.4,4479743,!0)}B(2.48,.09,-9.13,2.24,.2,.58,4995920),B(2.48,2.85,-8.99,2.2,.71,.24,2234671);const r=new Ne;n.front.add(r);const o=ye,a=Hi;ye=r,Hi=new Map;for(let h=0;h<20;h++){const f=.19-(h+1)*.18,d=cd+(h+.5)*.36;B(2.48,f-.12,-d,2.3,.24,.362,h%2?4405588:3419205),B(2.48,f-.014,-d+.171,2.12,.032,.021,h%4?4479743:16713561,!0);for(const g of[-1,1])B(2.48+g*.977,f+.007,-d,.056,.017,.34,4479743,!0),h%3===0&&B(2.48+g*.96,f+.47,-d,.045,.94,.045,12226634)}for(const h of[-1,1]){B(2.48+h*1.14,-.27,-12.96,.14,6.65,8.02,2234671);const f=vt(r,Ue,Aa,2.48+h*.96,-.71,-13);f.scale.set(.074,.074,8.14),f.rotation.x=-Math.atan(.5);for(let d=0;d<6;d++){const g=9.65+1.24*d;B(2.48+h*1.06,Sa(g)+1.6,-g,.04,.69,.045,d%2?16713561:4479743,!0)}}const l=vt(r,Ss,new oh({color:2234671}),2.48,1.2,-13);l.scale.set(2.37,.17,8.81),l.rotation.x=-Math.atan(.5);const c=me;n.casino||B(0,c-.115,-22.25,8,.23,11.32,2235186),B(-1.32,c+1.98,-16.7,5.36,4,.2,2234671),n.casino||B(0,c+4.11,-22.27,8,.19,11.5,1577763),n.casino||B(0,c+2,-27.98,8.05,4.12,.2,2234671),B(2.48,c+3.54,-16.92,2.31,1.04,.16,2234671);const u=Te(512,128,h=>{h.fillStyle="#101626",h.fillRect(0,0,512,128),h.textAlign="center",h.fillStyle=4479743,h.font="bold 68px sans-serif",h.fillText("↑  STREET",256,89)});if(Nt(2.48,c+3.48,-17.02,1.94,.62,u).rotation.y=Math.PI,n.casino)fy(r);else if(n.velvet)py(r,n);else{const h=Nt(0,c+.006,-22.23,7.78,11.2,wi,-Math.PI/2);h.material=new ne({map:wi,shininess:35,specular:7427191}),h.material.color.set(4792376);for(const g of[-1,1]){B(3.94*g,c+2,-22.29,.15,4.1,11.42,2234671);for(let x=0;x<13;x++){const M=17.34+x*.831;B(g*3.82,c+2,-M,.12,3.99,.21,4534603),x%3===0&&B(g*3.73,c+3.54,-M,.13,.048,.14,13505117,!0)}B(g*3.69,c+.09,-22.25,.056,.038,11.24,16713561,!0);for(let x=0;x<3;x++)B(g*2.97,c+.46+x*.91,-25.07,1.06,.9,.94,1183515),Nt(g*2.97,c+.46+x*.91,-24.588,.87,.87,yh);ps(g*2,c+.028,-23.51,4,5,g>0?16713561:4479743,!0)}for(let g=0;g<3;g++){const x=24.1+g*.35;B(0,c+.07+g*.14,-(x+27.9)/2,5.08,.14,27.9-x,4335417),B(0,c+.11+g*.14,-x,5.05,.028,.016,g===1?16713561:4479743,!0)}Nt(0,c+2.43,-27.84,4.77,1.61,Zn("WOOD BALL   B1",4479743,0));for(let g=0;g<17;g++){const x=.33+Math.abs(Math.sin(g*1.34))*1.53;B((g-8)*.415,c+.45+x/2,-27.87,.2,x,.037,g%3?16713561:4479743,!0)}B(0,c+.925,-25.54,2.68,1.01,.69,1445666),B(0,c+1.442,-25.54,2.78,.074,.77,2364973);for(const g of[.5,1.38])B(0,c+g,-25.18,2.69,.029,.022,16713561,!0);const f=Te(512,288,g=>{g.fillStyle="#091124",g.fillRect(0,0,512,288);for(let x=0;x<160;x++)for(let M=0;M<2;M++){g.fillStyle=M?"#ff4080":"#36ebff";const m=4+32*Math.abs(Math.sin(x*.93+M)*Math.cos(x*.21));g.fillRect(14+x*3,54+M*86-m,2,m*2)}for(let x=0;x<7;x++)g.fillStyle=x===3?"#368bba":"#607290",g.fillRect(14,191+x*13,280+100*Math.cos(x*3),6);g.fillStyle="#fff",g.font="bold 32px monospace",g.fillText("128",417,260)});for(const g of[-1,1]){const x=.94*g;B(g*1.44,c+1.4,-25.58,.19,.16,.91,2363162),B(g*1.44,c+1.49,-25.58,.035,.02,.91,16711718,!0),B(g*.675,c+1.53,-25.145,1.35,.025,.031,16713013,!0);for(let _=0;_<6;_++)for(let b=0;b<4;b++)B(g*(.27+.05*b),c+1.51,-25.82+.061*_,.038,.02,.043,[16713561,4479743,16749335,1572780][b],!0);B(x,c+1.512,-25.59,.86,.064,.55,526610),vt(r,Me,Jn,x,c+1.558,-25.59).scale.set(.325,.036,.325);const m=vt(r,Mh,new ae({color:g<0?4479743:16713561}),x,c+1.575,-25.59);m.rotation.x=Math.PI/2,m.scale.setScalar(2.47);for(let _=0;_<4;_++)for(let b=0;b<3;b++)B(x+g*(.202+_*.047),c+1.554,-25.78+b*.057,.036,.013,.044,[4479743,16713561,16759368][b],!0);B(x,c+1.63,-25.28,.052,.3,.045,1119004),B(x,c+1.833,-25.29,.56,.33,.035,1316390),Nt(x,c+1.833,-25.312,.536,.303,f).rotation.y=Math.PI;for(let _=0;_<5;_++){const b=g*(.03+_*.043);B(b,c+1.49,-25.6,.014,.016,.34,6710392),B(b,c+1.512,-25.64+.09*Math.cos(_*4),.031,.022,.061,15855342);for(let S=0;S<4;S++)B(b,c+1.5,-25.34-S*.034,.024,.014,.02,S<3?4479743:16713561,!0)}}for(const g of[-1,1])Nt(3.42*g,c+3.14,-20.78,1.2,.81,Zn("DJ",16713561,2)).rotation.y=-g*2.39;B(-.74,c+2.62,-17.02,4.1,.13,.51,2166810),B(-.74,c+2.68,-17.29,4.1,.025,.025,10229313,!0);for(let g=0;g<13;g++)B(-2.72+g*.33,c+3,-17.22,.035,.65,.035,2234671);B(-.74,c+3.32,-17.22,4.1,.045,.05,2234671),B(-3.22,c+.55,-20.88,.86,1.1,4.5,5714246),B(-3.22,c+1.14,-20.88,1,.08,4.64,12817e3),B(-2.773,c+1.02,-20.88,.045,.045,4.5,4479743,!0);for(let g=0;g<3;g++)B(-3.68,c+1.53+g*.52,-20.88,.27,.042,4.51,7872838,!0);n.beams=[];const d=Te(64,128,g=>{const x=g.createLinearGradient(0,0,0,128);x.addColorStop(0,"#fff"),x.addColorStop(.73,"#ddd"),x.addColorStop(1,"#000"),g.fillStyle=x,g.fillRect(0,0,64,128)});for(let g=0;g<12;g++){const x=g<8?4743167:16715855,M=new Ne;M.position.set(g<8?(g-3.5)*.91:(g-9.5)*2.12,c+3.97,g<8?-21.28:-19.53),r.add(M),n.beams.push(M);for(const m of[.035,.078,.166])vt(M,new Bn(m,m*1.55,3.48,12,1,!0),new ae({color:x,map:d,transparent:!0,opacity:m<.04?.54:m<.1?.2:.064,blending:bi,depthWrite:!1}),0,-1.74,0)}}Jr(r),ye=o,Hi=a,n.lower=r}function vy(n,t){const e=n.front;n.lounge=!0;const i=n.volt,s=i?4:3,r=10.36;i&&(n.roundStage={d:r,r:1.63}),n.lower=new Ne,e.add(n.lower);const{place:o,finish:a}=Va(e),l=15117669,c=1249563,u=8983601,h=(p,v,y,T,I,D)=>o(Jn,p,v,-y,2*T,I,2*T,D),f=new ne({color:l,envMap:Qn,reflectivity:.3,shininess:85}),d=new ae({color:16764536}),g=(p,v=1,y=1)=>ai("./assets/"+(i&&p!=="shelf"&&p!=="wall"?"volt":"xs")+"/"+p+".webp",v,y),x=g("stone",3,5),M=i?g("glass",6,1):g("wall",3,1),m=g("shelf",2,1),_=new ne({map:x,specular:9997738,shininess:64});B(0,.219,-7.98,8,.44,14.14,c),B(0,5.19,-9.5,8,.22,11.1,c),B(0,2.6,-15,8,5.2,.16,c);for(const p of[-1,1]){B(p*2.78,1.7,-.1,2.01,2.96,.27,c),B(p*1.774,1.7,-.1,.04,2.96,.31,l,!0),B(p*3.945,2.54,-7.49,.11,5.1,15,c);const v=Nt(p*3.88,2.66,-8,13.94,4.41,M);v.rotation.y=-p*Math.PI/2,i&&v.material.color.multiplyScalar(.19);for(let y=0;y<6;y++){const T=1.6+y*2.39;B(p*3.82,2.47,-T,.1,4,.14,c),B(p*3.754,2.43,-T,.03,3.91,.033,l,!0)}}const b=Nt(0,.445,-7.9,7.81,13.98,x,-Math.PI/2);b.material=_,b.receiveShadow=!0,Nt(-3.744,1.99,-4.76,6.82,2.52,m).rotation.y=Math.PI/2;for(let p=0;p<3;p++){const v=1.33+p*.62;B(-3.62,v,-4.76,.28,.039,6.83,c),B(-3.46,v-.025,-4.76,.022,.022,6.8,l,!0);for(let y=0;y<36;y++){const T=1.52+y*.184,I=.19+.034*((p+y)%4),D=[9852195,1324586,6759704,4620145][(y+2*p)%4];h(-3.602,v+.018+I/2,T,.056,I,D),h(-3.602,v+.071+I,T,.025,.112,D),h(-3.602,v+.128+I,T,.028,.022,l),h(-3.602,v+.136,T,.057,.086,y%3?15059869:3677992)}}B(-2.27,.958,-4.75,.57,1.016,6.65,c);const S=Nt(-1.974,.968,-4.75,6.65,.92,i?g("glass",6,1):ai("./assets/nova/amber.webp",4,1));S.rotation.y=Math.PI/2,vt(e,Ue,_,-2.25,1.49,-4.75).scale.set(.815,.102,6.8);for(const p of[.54,1.422])B(-1.96,p,-4.75,.035,.027,6.72,l,!0);t(-2.93,4.69,2.14,7.06),Ic(n,-2.16,1.541,4.35);for(let p=0;p<6;p++){const v=2.02+1.04*p;h(-1.54,.486,v,.25,.064,l),h(-1.54,.84,v,.047,.72,l),h(-1.54,1.164,v,.277,.084,l),h(-1.54,1.232,v,.28,.11,c),o(Mn,-1.275,1.399,-v,.091,.42,.49,3351850),t(-1.54,v,.44,.49),p%2===0&&bs.push({lounge:!0,sofa:!0,x:-5-v,z:n.z+1.54,top:1.29,yaw:0,range:1.21})}B(2.67,.531,-5,2.43,.17,7.21,4862003),B(1.45,.566,-5,.022,.038,7.22,l,!0);const E=i?new un({map:g("velvet"),roughness:.86}):Mn;for(const p of[2.62,5,7.38]){if(i&&p<7){const v=new ne({color:9721924,transparent:!0,opacity:.52,shininess:97});vt(e,Ue,v,2.97,2,-p-1.12).scale.set(1.52,1.84,.055);for(const y of[2.21,3.73])B(y,2,-p-1.12,.036,1.84,.06,l);B(2.97,2.92,-p-1.12,1.54,.04,.06,l);for(let y=0;y<20;y++)h(2.25+.075*y,2,p+1.12,.007,1.78,10779481)}o(Mn,3.09,.885,-p,1.13,.53,2.16,u);for(let v=-4;v<=4;v++){const y=v*.325;o(E,2.69+.91*Math.cos(y),1.32,-p+.98*Math.sin(y),.235,1.07,.353,i?16772846:v%2?u:7607341)}for(const v of[-.39,.39])o(E,3.04,1.135,-p+v,.887,.124,.775,i?16777215:10360884);t(3.18,p,1.29,2.15),h(2.084,.66,p,.356,.072,l),h(2.084,1.032,p,.067,.74,l),h(2.084,1.41,p,.473,.069,l),h(2.084,1.454,p,.468,.03,4204857),t(2.084,p,.87,.87),bs.push({lounge:!0,sofa:!0,x:-5-p+.375,z:n.z-3.016,top:1.2,yaw:0,range:2.12}),!(i&&p>7)&&(h(1.58,1.08,p+.97,.029,.98,l),h(2.51,1.08,p+.97,.029,.98,l),B(2.045,1.56,-p-.97,.966,.034,.034,l))}Ic(n,2.23,1.469,5),B(0,.834,-13.571,7.66,.776,2.713,c),B(0,1.191,-12.202,7.68,.035,.031,l,!0),t(0,13.55,7.9,2.76),Nt(0,3.196,-14.847,6.58,3.59,g("led")).material.color.multiplyScalar(1.36),B(0,1.751,-13.255,3.19,1.045,.72,c),B(0,2.29,-13.255,3.22,.066,.804,4341076),B(0,2.27,-12.844,3.23,.02,.019,i?16717874:4968447,!0);for(const p of[-1,1]){i||h(p*2.22,1.36,12.61,.694,.278,l),i||h(p*2.22,1.513,12.61,.677,.046,c);for(let v=0;v<4;v++)B(p*3.335,1.601+v*.794,-13.44,.94,.775,1,526352),Nt(p*3.335,1.601+v*.794,-12.93,.704,.704,yh);B(p*.995,2.51,-13.065,.54,.34,.038,3420995),B(p*.995,2.52,-13.04,.072,.056,.005,12447487,!0),h(p*.55,2.337,13.295,.195,.04,1382176);for(let v=0;v<6;v++)for(let y=0;y<4;y++)B(p*(.03+.043*v),2.36,-13.115-y*.068,.027,.034,.039,[l,1436671,12470509,15144e3][y],!0)}if(i){let p=function(T,I){const D=vt(e,new wn(T,.018,8,96),y,0,I,-r);D.rotation.x=Math.PI/2};const v=new ne({color:14475759,specular:16777215,shininess:105,envMap:Qn,reflectivity:.57}),y=new ae({color:16715810});y.color.multiplyScalar(2);for(const[T,I]of[[n.roundStage.r,.545],[1.49,.745]])vt(e,new Bn(T,T,.2,96),_,0,I,-r).receiveShadow=!0,p(T,I+.071),p(T,I-.073);for(const T of[-1,1])vt(e,Me,v,T*.96,2.65,-r).scale.set(.046,3.61,.046),h(T*.96,.862,r,.1,.033,12500670);for(let T=0;T<5;T++){const I=1.12+.53*T,D=4.45+.075*T;vt(e,new Bn(I,I,.36,96,1,!0),new ne({color:6685717,side:Je,shininess:47}),0,D+.18,-r),p(I,D)}for(const T of[3.1,4.8,6.5])B(0,T<4?3.14:4.94,-T,6.6,.028,.038,16715814,!0)}else{for(let v=0;v<4;v++){const y=new Ne;e.add(y),y.position.set(0,4.88-.105*v,-8.05),y.rotation.y=.18*(v-1.5);const T=5.55-.84*v,I=6.7-.95*v;for(const D of[-1,1])for(const V of[0,1]){const O=V?D*T/2:0,X=V?0:D*I/2;vt(y,Ss,f,O,0,X).scale.set(V?.106:T,.141,V?I:.106),vt(y,Ss,d,O,-.074,X).scale.set(V?.052:T,.018,V?I:.052)}}const p=Te(512,256,v=>{for(let y=0;y<64;y++)for(let T=0;T<32;T++)v.fillStyle=["#544775","#fff2c3","#8297d7","#392e51","#dddafa","#655875","#fdd37f"][Math.floor(Math.random()*7)],v.fillRect(y*8,T*8,7,7)});n.ball=vt(e,new Ji(.438,48,32),new ne({map:p,envMap:Qn,reflectivity:.3,shininess:64,emissiveMap:p,emissive:8681355}),0,3.966,-7.95),h(0,4.73,7.95,.02,.68,c)}n.beams=[];const P=Te(16,128,p=>{const v=p.createLinearGradient(0,0,0,128);v.addColorStop(0,"white"),v.addColorStop(1,"black"),p.fillStyle=v,p.fillRect(0,0,16,128)});for(let p=0;p<8;p++){const v=p%2?1:-1,y=5.25+Math.floor(p/2)*2.36,T=i?p%3?16714779:14805759:p%4===0||p%4===3?122879:11416319,I=new Ne;e.add(I),I.position.set(v*2.79,4.67,-y),vt(I,Me,f,0,0,0).scale.set(.253,.29,.253),vt(I,Me,new ae({color:T}),0,-.158,0).scale.set(.211,.026,.211);for(const D of[.18,.37])vt(I,new Bn(.049,D,5.9,12,1,!0),new ae({map:P,color:T,transparent:!0,blending:bi,opacity:D<.2?.245:.082,depthWrite:!1}),0,-3.1,0);n.beams.push(I)}a(),e.traverse(p=>{p.isMesh&&p.layers.enable(s)});const C=new Cs(new Yi(7.73,13.7),{textureWidth:Se?256:512,textureHeight:Se?144:288,multisample:0});C.camera.layers.set(s),za||(C.getRenderTarget().texture.type=Rn),C.rotation.x=-Math.PI/2,C.position.set(0,.449,-7.85),C.material.transparent=!0,C.material.depthWrite=!1,C.material.fragmentShader=C.material.fragmentShader.replace("color ), 1.0 );","color ), 0.24 );"),C.visible=!1,e.add(C),n.mirror=C}function xy(n,t,e,i,s,r){const o=t%3===0||t===2,a=!o&&t%2===0,l=o?.44:.19,c=[],{place:u,finish:h}=Va(ye),f=o?12669799:a?3639171:12415046,d=n===7,g=n===5,x=n===3||g||d,M=x||n===19,m={rearPassage:M,casino:d,underground:x,velvet:g,front:ye,instances:new Ne,side:s,z:r,name:na[t],club:o,pool:a,color:e,obstacles:c};ie.push(m),be.add(m.instances);function _(E,A,P,C){c.push([E-P/2-.24,E+P/2+.24,A-C/2-.24,A+C/2+.24])}function b(E,A,P,C,p,v,y){B(E,l+A,-P,C,p,v,y),_(E,P,C,v),er(E,l+.01,-P,C*1.58,v*1.5,.68)}if(t===0||t===2){m.volt=t===2,vy(m,_);return}B(0,l/2,o?-5:-6.5,8,l,o?8.14:5.1,3219762),B(0,3.32,-6.5,8,.3,5,3682379),M?(B(-1.31,1.66,-9.02,5.38,3.32,.2,4798803),B(3.79,1.66,-9.02,.42,3.32,.2,4798803),x?gy(m):(Nt(2.47,2.68,-8.74,2.12,.52,Zn("SPA ↑","#ffd390",2)),Nt(2.47,2.63,-6.12,2.1,.5,Zn("BAAN MALI ↑","#ffd390",2)),Nt(0,2.57,.19,2.34,.54,Zn("SPA INSIDE ↑","#ffd390",2)))):B(0,1.66,-9.02,8,3.32,.2,4798803);const S=Nt(0,l+.004,-5,7.78,7.88,wi,-Math.PI/2);S.material=new ne({map:wi,specular:4994885,shininess:24}),S.receiveShadow=!0;for(const E of[-1,1]){B(E*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const P of[l+.09,3.03])B(E*3.84,P,-4.48,.044,.036,8.8,e,!0);for(let P=0;P<6;P++)B(E*3.83,1.79,-2-P*1.24,.085,2.45,.09,7229527);_(E*2.63,0,2.7,.4),o&&_(E*2.65,1.15,2.78,.4);const A=o?4.35:3.33;_(E*3.22,A,1.08,2.76),er(E*3.22,l+.01,-A,1.68,3.5,.72),u(zl,E*3.21,l+.14,-A,1,.26,2.72,11964791),u(Mn,E*3.21,l+.31,-A,1.06,.21,2.76,f);for(let P=-1;P<=1;P++){const C=A+P*.87;u(Mn,E*3.11,l+.46,-C,.84,.15,.85,f),u(Mn,E*3.63,l+.8,-C,.23,.88,.86,f);for(const p of[.74,1.04])for(const v of[-.21,.21])u(Mn,E*3.516,l+p,-C+v,.025,.045,.045,5452344);bs.push({sofa:!0,x:s*(5+C),z:r+s*E*3.14,top:l+.535,yaw:s*E>0?Math.PI:0,range:1.98})}for(const P of[-1,1])u(Mn,E*3.2,l+.56,-A+P*1.34,1,.49,.11,f);B(E*2.05,l+.39,-A,.095,.78,.095,13476976),_(E*2.05,A,.79,1.26),u(zl,E*2.05,l+.8,-A,.79,.075,1.26,16772570),Ic(m,E*2.05,l+.8375,A),B(E*2.05,2.84,-A,.026,.62,.026,5391443),B(E*2.05,2.52,-A,.46,.09,.46,16766358,!0)}if(o){const E=Nt(0,l+.014,-4.22,3.04,4.04,ay,-Math.PI/2);ld.push({tile:E,venue:m});for(let A=0;A<6;A++)B(0,3.11,-2.32-A*.88,3.35-A*.19,.036,.046,A%2?e:16766461,!0);b(0,.61,7.32,4.2,1.22,1.14,4272972),B(0,l+1.25,-7.32,4.32,.07,1.24,6374507);for(let A=-8;A<=8;A++){const P=.18+pr()*.72;B(A*.22,l+.13+P/2,-6.73,.13,P,.035,A%2?e:16749275,!0)}for(const A of[-1,1]){b(A*2.92,1,7.38,1.08,2,1.14,1052183);for(const P of[.56,1.44])Nt(A*2.92,l+P,-6.798,.79,.79,yh).material.alphaTest=.4;B(A*.74,l+1.32,-7.25,1.03,.1,.62,1512486);for(let P=0;P<6;P++)B(A*(.4+.12*P),l+1.39,-7.14,.05,.03,.16,sr[P],!0)}Nt(0,2.35,-8.88,4.63,1.43,i)}else{const E=M?-1.23:0,A=M?2.46:0;Nt(E,1.72,-8.9,7.73-A,2.87,oy),b(E,.58,7.12,7.4-A,1.16,.78,5714246),B(E,1.38,-7.12,7.57-A,.1,.98,11835267),B(E,1.27,-6.71,7.42-A,.042,.04,e,!0);const P=M?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:a?[-3,-2,2,3]:[-3,-2,-1,1,2,3];for(const C of P){_(C,5.96,.56,.57),er(C,l+.012,-5.96,.94,.82,.72),u(Jn,C,l+.038,-5.96,.51,.076,.51,5854305),u(Jn,C,l+.39,-5.96,.085,.72,.085,13873290),u(Jn,C,l+.24,-6.14,.36,.035,.36,11573632),u(zl,C,l+.7,-5.96,.54,.09,.52,11897446),u(Mn,C,l+.79,-5.96,.56,.14,.53,f);for(const p of[-.18,.18])u(Jn,C+p,l+.89,-5.725,.035,.42,.035,14729102);u(Mn,C,l+1.12,-5.71,.55,.39,.115,f),bs.push({sofa:!1,x:s*10.96,z:r+s*C,top:l+.86,yaw:s*Math.PI/2,angle:Math.PI-Math.sign(C)*.73,range:1.38})}a&&(_(0,4.75,1.34,2.36),er(0,l+.01,-4.75,1.93,3.1,.78),Ay(m,l))}h()}const mr=1.07,_i=.535,Ye=.019,dd=[-mr,0,mr].flatMap(n=>[-_i,_i].map(t=>({x:n,z:t}))),My=["White","Red","Yellow","Green","Brown","Blue","Pink","Black"],yy=[16774876,13961761,16764169,33600,9388060,1199831,16742828,1118233],_y=yy.map(n=>new ne({color:n,shininess:95,specular:16777215})),pd=new Ji(Ye,24,16);function md(n){const e=new Uint8Array(4194304);let i=701;const s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:2048},s);for(let a=0;a<1024;a++)for(let l=0;l<1024;l++){const c=a+7*Math.sin(l*.008+a*.017)+4*Math.sin(l*.015-a*.013),u=17*Math.sin(c*.12)+9*Math.sin(c*.8)+23*r[(c+1024|0)%2048]+12*s(),h=35*s()+6*Math.sin(l*2.1+a*1.4)+4*Math.sin(a*.09)+3*Math.sin(l*.03+a*.017),f=(a*1024+l)*4;e[f]=n?119+u:17+h*.5,e[f+1]=n?53+u*.59:121+h,e[f+2]=n?26+u*.33:80+h*.72,e[f+3]=255}const o=new yr(e,1024,1024);return o.colorSpace=De,o.generateMipmaps=!0,o.minFilter=ii,o.magFilter=_n,o.anisotropy=4,o.needsUpdate=!0,new ne({map:o,bumpMap:o,bumpScale:n?7e-4:.0012,shininess:n?35:4,specular:n?7361862:395527})}const Bl=md(!1),Or=md(!0),zr=new ne({color:14332534,specular:16772559,shininess:48}),Sy=new ae({color:525833}),gd=new ae({color:15727317,transparent:!0,opacity:.68}),by=new ae({color:5393,transparent:!0,opacity:.49,depthWrite:!1}),Mh=new wn(.055,.007,8,32),vd=new dr(1,32);function vt(n,t,e,i,s,r){const o=new _e(t,e);return o.position.set(i,s,r),n.add(o),o}function kl(n,t,e,i,s,r){const o=vt(n,vd,t,e,i,s);return o.rotation.x=-Math.PI/2,o.scale.setScalar(r),o}function Cc(n,t,e){const i=new pm(new Fe().setFromPoints(t),e);return n.add(i),i}function Ay(n,t){const e=new Ne;e.position.set(0,t+.92,-4.75),e.rotation.y=Math.PI/2,n.front.add(e);const i=(a,l,c,u,h,f,d)=>vt(e,Ue,a,l,c,u).scale.set(h,f,d);i(Or,0,-.153,0,2.34,.22,1.26),i(zr,0,-.223,0,2.345,.014,1.265),i(Bl,0,-.04,0,2.21,.08,1.14);for(const a of[-1,1]){for(const l of[-1,1]){for(const[c,u,h,f]of[[-.57,.67,.091,Or],[-.87,.1,.12,zr],[-.37,.043,.112,zr],[-.31,.09,.124,Or]])vt(e,Me,f,a*.93,c,l*.43).scale.set(h*2,u,h*2);i(Bl,a*.532,.009,l*(_i+.018),.96,.038,.036),i(Or,a*.545,-.014,l*.606,1.016,.091,.085),i(zr,a*.545,.033,l*.606,.995,.003,.004);for(const c of[.264,.533,.803])kl(e,gd,a*c,.034,l*.606,.007)}i(Bl,a*(mr+.018),.009,0,.036,.038,.965),i(Or,a*1.142,-.014,0,.086,.091,1.04),i(zr,a*1.142,.033,0,.004,.003,.99)}for(const{x:a,z:l}of dd)kl(e,Sy,a,.012,l,.056),vt(e,Mh,Mn,a,.017,l).rotation.x=Math.PI/2;const s=new ih({color:14937558,transparent:!0,opacity:.68});Cc(e,[new U(-.65,.001,-_i),new U(-.65,.001,_i)],s),Cc(e,Array.from({length:65},(a,l)=>new U(-.65-.17*Math.sin(l*Math.PI/64),.001,.17*Math.cos(l*Math.PI/64))),s);const r=[];function o(a,l,c){const u=vt(e,pd,_y[a],l,Ye,c),h=kl(e,by,l,.002,c,Ye*1.15);r.push({value:a,mesh:u,shade:h,x:l,z:c,hx:l,hz:c,vx:0,vz:0,out:!1})}o(0,-.736,.08),o(2,-.65,.17),o(3,-.65,-.17),o(4,-.65,0),o(5,0,0),o(6,.525,0),o(7,.877,0);for(let a=0;a<5;a++)for(let l=0;l<=a;l++)o(1,.569+a*.0335,(l-a/2)*.0386);n.table={root:e,balls:r,venue:n,score:0,target:1,shots:0,message:"Drag to aim"}}function xd(n){for(const t of n.balls)t.mesh.visible=t.shade.visible=!t.out,t.mesh.position.set(t.x,Ye,t.z),t.shade.position.set(t.x,.002,t.z)}function wy(n,t){const e=(r,o)=>!n.balls.some(a=>!a.out&&a!==t&&Math.hypot(r-a.x,o-a.z)<2*Ye+1e-4);let i=t.hx,s=t.hz;if(!e(i,s)){const r=t.value&&n.balls.slice(1,7).reverse().find(o=>e(o.hx,o.hz));if(r)i=r.hx,s=r.hz;else for(let o=0;o<100;o++){const a=t.value?-.99+o*.02:-.68-.02*(o%5),l=t.value?s:((o/5|0)-10)*.012;if((t.value||Math.hypot(a+.65,l)<.17)&&e(a,l)){i=a,s=l;break}}}Object.assign(t,{x:i,z:s,out:!1,vx:0,vz:0})}function Ey(n){const t=n.balls.some(r=>r.value===1&&!r.out),e=r=>n.target===0?r>=2:r===n.target,i=!n.first||!e(n.first)||n.pots.some(r=>!e(r.value))||n.target!==1&&n.pots.length>1,s=i?-Math.max(4,n.target,n.first,...n.pots.map(r=>r.value)):n.pots.reduce((r,o)=>r+o.value,0);for(const r of n.pots)(!r.value||r.value>1&&(i||n.target===0))&&wy(n,r);n.score+=s,n.message=i?"Foul  "+s:s?"Potted  +"+s:"Miss",!i&&s&&n.target===1?n.target=0:t?n.target=1:n.target=n.balls.slice(1,7).find(r=>!r.out)?.value??8,n.target===8&&(n.message="Table cleared"),n.rolling=!1}function Ty(n,t){const e=n.balls;for(const i of e){if(i.out)continue;if(i.x+=i.vx*t,i.z+=i.vz*t,Math.abs(i.z)>_i-.055&&dd.some(r=>Math.hypot(i.x-r.x,i.z-r.z)<.049)){i.out=!0,i.vx=i.vz=0,n.pots.push(i);continue}Math.abs(i.x)>mr-Ye&&(i.x=Math.sign(i.x)*(mr-Ye),i.vx=-Math.sign(i.x)*Math.abs(i.vx)*.82),Math.abs(i.z)>_i-Ye&&(i.z=Math.sign(i.z)*(_i-Ye),i.vz=-Math.sign(i.z)*Math.abs(i.vz)*.82);const s=Math.hypot(i.vx,i.vz);if(s){const r=Math.max(0,1-t*(.38/s+.19));i.vx*=r,i.vz*=r}}for(let i=0;i<e.length;i++){const s=e[i];if(!s.out)for(let r=i+1;r<e.length;r++){const o=e[r];if(o.out)continue;const a=o.x-s.x,l=o.z-s.z,c=a*a+l*l;if(c>=4*Ye*Ye)continue;const u=Math.sqrt(c)||1e-8,h=a/u,f=l/u,d=Ye-u/2;s.x-=d*h,s.z-=d*f,o.x+=d*h,o.z+=d*f;const g=.975*((s.vx-o.vx)*h+(s.vz-o.vz)*f);g<=0||(!i&&!n.first&&(n.first=o.value),s.vx-=g*h,s.vz-=g*f,o.vx+=g*h,o.vz+=g*f)}}e.some(i=>i.vx||i.vz)||Ey(n)}const As=[["Singha","LAGER","#fff0c2","#8c5418",10375966,15967783,0],["Chang","LAGER","#115741","#f9e6a7",1800251,16756261,0],["Leo","BEER","#a42018","#ffe6b0",9258007,14783e3,0],["Heineken","LAGER","#107248","#fff5da",2467144,15381295,0],["Guinness","STOUT","#161519","#ebc577",5253654,3347721,0],["Jameson","WHISKEY","#f6e4b8","#7a2f24",2253638,13071388,1],["Bacardi","RUM","#f6ede1","#92252b",15203327,14874623,1],["Absolut","VODKA","#e7f4fa","#164395",11197934,14874879,2],["Gordon’s","GIN","#19462d","#ffd986",3507784,13102010,2],["Patrón","TEQUILA","#ebddbf","#372414",14873070,16509127,2],["Chivas","SCOTCH","#481626","#fbd285",14861208,12870153,2],["Merlot","RED WINE","#412437","#fce7bf",3492644,7343664,1],["Draught","PINT","#ffeac4","#643921",15990783,16029966,3],["Whisky","ON ICE","#ffeac4","#643921",15990783,13000722,4],["Water","SPARKLING","#c6efff","#074364",13168127,12840191,1]],Pc=Te(2048,1024,n=>{As.forEach(([t,e,i,s],r)=>{n.save(),n.translate(r%4*512,Math.floor(r/4)*256),n.fillStyle=i,n.fillRect(0,0,512,256),n.textAlign="center",n.strokeStyle=n.fillStyle=s,n.lineWidth=5,n.strokeRect(10,10,492,236),n.lineWidth=1,n.strokeRect(19,19,474,218),n.font="bold 29px Georgia",n.fillText("◆",256,60),n.font="bold 78px Georgia",n.fillText(t,256,142,405),n.font="bold 24px system-ui",n.fillText(e.split("").join(" "),256,191,420),n.font="16px system-ui",n.fillText("•   PATTAYA   /   06   •",256,224),n.restore()})});Pc.anisotropy=4;const Qn=new th(Array.from({length:6},(n,t)=>Te(128,128,e=>{e.fillStyle=t===2?"#c4a787":"#16132b",e.fillRect(0,0,128,128);for(const[i,s,r]of[[9,4,"#61eaff"],[32,12,"#fff4e1"],[48,2,"#ffffff"],[98,7,"#fc5898"]])e.fillStyle=r,e.fillRect(i,9,s,94);e.fillStyle="#fff4d2",e.fillRect(0,12,128,6)}).image));Qn.colorSpace=De;Qn.needsUpdate=!0;const Md=[[[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],[[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],[[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],[[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],[[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]],yd=[.256,.299,.252,.165,.102],_d=[.034,.042,.049,.046,.045],Sr=(n,t=36)=>new Da(n.map(([e,i])=>new ct(e,i)),t),Ry=Md.map(n=>Sr(n)),Sd=new ne({map:Pc,emissiveMap:Pc,emissive:6710886,shininess:22}),Cy=As.map((n,t)=>{const e=_d[n[6]]+7e-4,i=new Bn(e,e,.087,24,1,!0,-1.29,2.58),s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t%4+.007+s.getX(r)*.986)/4,(3-Math.floor(t/4)+.007+s.getY(r)*.986)/4);return i}),Ha=(n,t)=>new ne({color:n,transparent:!0,opacity:t,envMap:Qn,combine:Pa,reflectivity:.76,shininess:115,specular:16777215,depthWrite:!1}),Py=Ha(15335423,.64),ef=new ne({color:16773067}),bd=Ha(16777215,.61),Ad=new wn(1,.038,6,36),Uy=new ne({color:3612970,specular:8938571}),oo=As.map((n,t)=>{const e=n[6],i=_d[e],s=yd[e],r=e>=3,o=new Ne,a=vt(o,Ry[e],Ha(n[4],r?.19:.42),0,0,0);a.renderOrder=4;const l=vt(o,Ad,bd,0,s,0);l.rotation.x=Math.PI/2,l.scale.setScalar(r?i-.001:e===0?.013:.016),l.renderOrder=5;const c=new Ne;o.add(c),c.position.y=r?.014:.009;const u=[.166,.199,.164,.136,.052][e],h=vt(c,new Bn(i-.005,e===3?.031:i-.005,u,32),new ne({color:n[5],emissive:n[5],emissiveIntensity:.16,shininess:70,transparent:!0,opacity:t===14?.36:.89}),0,u/2,0);if(h.renderOrder=2,!r)vt(o,Cy[t],Sd,0,.084,0),vt(o,Me,new ne({color:n[3],shininess:75}),0,s-.034,0).scale.set(e===0?.027:.034,.012,e===0?.027:.034);else if(e===3){vt(c,Me,ef,0,u+.005,0).scale.set(.083,.012,.083);for(let f=0;f<12;f++){const d=f*2.4,g=vt(c,pd,ef,.035*Math.sin(d),.05+f*.007,.035*Math.cos(d));g.scale.setScalar(.05+f%3*.024),g.renderOrder=3}}else for(let f=0;f<3;f++){const d=vt(c,Ue,Py,.018*Math.cos(f*2.1),.054+f*.004,.018*Math.sin(f*2.1));d.scale.setScalar(.028),d.rotation.set(.3*f,.5*f,.18),d.renderOrder=3}return{group:o,liquid:o.children.indexOf(c)}}),Iy=Sr(Md[0],12),Ly=new ne({envMap:Qn,combine:Pa,reflectivity:.35,shininess:85});function Dy(n,t){const e=new Ne;n.front.add(e);const i=new fr(Iy,Ly,44),s=new fr(Me,Jn,44),r=[],o=[],a=[];e.add(i,s);for(let u=0;u<(n.club?0:2);u++){B(n.rearPassage?-1.23:0,1.42+u*.48,-8.76,n.rearPassage?5.04:7.5,.048,.44,16759671,!0);for(let h=0;h<22;h++){const f=u*22+h,d=(t+h+u*5)%12,g=As[d],x=-3.34+h*(n.rearPassage?.21:.31),M=1.444+u*.48,m=1.15+d%4*.11,_=.047*m;Be.position.set(x,M,-8.74),Be.scale.set(m*1.5,m,m*1.5),Be.updateMatrix(),i.setMatrixAt(f,Be.matrix),i.setColorAt(f,new Ut(g[4])),Be.position.y+=.256*m,Be.scale.set(.052,.021,.052),Be.updateMatrix(),s.setMatrixAt(f,Be.matrix),s.setColorAt(f,new Ut(g[3]));const b=r.length/3;for(let S=0;S<=6;S++){const E=(S-3)*.38;for(const P of[0,1])r.push(x+(_+.005)*Math.sin(E),M+m*(.034+.093*P),-8.74+(_+.005)*Math.cos(E)),o.push((d%4+.01+.98*S/6)/4,(3-Math.floor(d/4)+.01+.98*P)/4);const A=b+2*S;S<6&&a.push(A,A+2,A+1,A+1,A+2,A+3)}}}const l=new Fe;l.setAttribute("position",new le(r,3)),l.setAttribute("uv",new le(o,2)),l.setIndex(a),l.computeVertexNormals(),n.club?e.clear():e.add(new _e(l,Sd)),n.stock=e,n.servings=[];function c(u,h,f,d){const g=oo[u].group.clone();g.position.set(h,f+.007,-d),n.front.add(g);const x=vt(n.front,Me,Uy,h,f+.003,-d);x.scale.set(.132,.006,.132),x.visible=g.visible=!1,n.servings.push({id:u,item:g,base:x,x:n.side*(5+d),z:n.z+n.side*h,remaining:3})}if(n.lounge){for(let u=0;u<12;u++)c(u,-2.028,1.541,1.96+u*.505);for(const u of[2.62,5,7.38])for(const h of[-1,1])c(h===1?12:13,2.013,1.47,u+h*.196);return}for(const u of[-1,1]){const h=n.club?4.35:3.33,f=(n.club?.44:.19)+.8375;c(12,u*2.05,f,h-.36),c((t+(u+1)*3)%12,u*1.82,f,h),c(13,u*2.05,f,h+.36)}if(!n.club)for(let u=0;u<As.length;u++)c(u,n.rearPassage?-3.4+u*.32:(u-7)*.43,1.43,6.78);if(n.casino)for(let u=0;u<32;u++){const{x:h,d:f}=as(u*Math.PI/16,3.975);c(u%14,h,me+1.11,f)}if(n.velvet)for(const[u,h]of xh)c(12,u,me+1.12,h);if(n.velvet)for(let u=0;u<10;u++)c(u,-2.72,me+1.17,18.77+u*.47);if(t===3)for(let u=0;u<12;u++)c(u,-2.92,me+1.18,18.98+u*.345)}const Uc=[],ia=new Fa(16753748,0,.82,2);be.add(ia);const wd=Ha(16768939,.19);wd.reflectivity=.44;const Ny=Sr([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]]),Fy=Sr([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]]),Aa=new ne({color:11495205,specular:16768672,shininess:72,envMap:Qn,reflectivity:.32,combine:Pa}),Oy=Sr([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]]),zy=new ne({color:16768941,emissive:9061654,shininess:17}),By=new ae({color:2627591}),nf=Sr([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16),ky=new ae({color:16750635,toneMapped:!1,transparent:!0,opacity:.8,depthWrite:!1}),Vy=new ae({color:16774588,toneMapped:!1}),Ed=Te(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,203,115,.85)"),t.addColorStop(.28,"rgba(255,135,39,.32)"),t.addColorStop(1,"rgba(255,92,8,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}),Hy=new ae({map:Ed,transparent:!0,blending:bi,opacity:.48,depthWrite:!1}),Gy=new eh({map:Ed,transparent:!0,blending:bi,opacity:.54,depthWrite:!1});function Ic(n,t,e,i){const s=new Ne;s.position.set(t,e,-i),n.front.add(s),vt(s,Fy,Aa,0,0,0),vt(s,Oy,zy,0,.011,0),vt(s,Me,By,0,.09,0).scale.set(.003,.015,.003),vt(s,Ny,wd,0,0,0).renderOrder=4;const r=vt(s,Ad,bd,0,.156,0);r.scale.setScalar(.055),r.rotation.x=Math.PI/2,r.renderOrder=5;const o=vt(s,nf,ky,0,.094,0);o.renderOrder=2,vt(o,nf,Vy,0,.001,0).scale.set(.58,.67,.58);const a=new zf(Gy);a.position.y=.11,a.renderOrder=3,s.add(a);const l=vt(s,vd,Hy,0,.001,0);l.rotation.x=-Math.PI/2,Uc.push({holder:s,flame:o,halo:a,spill:l,x:n.side*(5+i),z:n.z+n.side*t,phase:Uc.length*2.31})}function Wy(n,t){let e=2.7;ia.intensity=0;for(const i of Uc){const s=Math.hypot(i.x-n.x,i.z-n.z);if(i.holder.visible=s<12,!i.holder.visible)continue;const r=t+i.phase,o=1+.071*Math.sin(r*12.7)+.046*Math.sin(r*19.1)+.038*Math.sin(r*5.3);i.flame.scale.y=o,i.flame.rotation.z=.12*Math.sin(r*4.2)+.055*Math.sin(r*16),i.halo.scale.setScalar(.18*o),i.spill.scale.setScalar(.34*o),s<e&&(e=s,ia.position.set(i.x,i.holder.position.y+.117,i.z),ia.intensity=.042*o*(1-Vt.smoothstep(s,1.35,2.7)))}}const yh=Te(128,128,n=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])n.fillStyle=e,n.beginPath(),n.arc(64,64,t,0,Math.PI*2),n.fill()});for(let n=0;n<20;n++){const t=n%2?1:-1,e=4-8*Math.floor(n/2);ye=new ge,ye.position.set(t*5,0,e),ye.rotation.y=-t*Math.PI/2,ye.updateMatrix(),be.add(ye);const i=n<2?n+2:n===2?0:n===3?1:n,s=i===0?"#ffb933":i===2?"#ff162b":sr[i%6],r=8+n*7%5;i!==0&&i!==2&&B(0,r/2+(n===19?7.6:n===3||n===5||n===7?3.23:1),-10.6,8,r,3.2,3482424),B(0,0,-2,8,.38,4.8,5523803),B(0,.09,.54,8,.18,.3,7365752),B(0,.191,.406,8,.035,.04,s,!0);const o=i===1?2.05:.24+i%4*.28;B(0,3.3,(o-4)/2,8,.26,4+o,4800599),B(0,3.3,o+.01,8,.08,.06,s,!0),B(0,(r+3.43)/2,-2,7.98,r-3.43,4,[6509427,6640742,4670812][n%3]);for(let h=-3;h<4;h+=2)B(h,7.32,.02,1.53,1.66,.09,2169137),B(h,7.32,.08,1.34,1.49,.04,(n+h)%4?2371654:16758884,!0),B(h,7.32,.12,.055,1.5,.06,1512225),B(h,6.45,.18,1.75,.1,.48,8680836);for(const h of[-3.84,3.84])B(h,1.7,.01,.24,3.3,.32,5325659);if(B(0,r,.1,8,.24,.44,9734032),B(0,6.34,.12,8,.14,.42,2367541),n%3!==0){B(0,6.43,.51,7.62,.16,1.04,8550787),B(0,7.33,1,7.65,.058,.06,11645102);for(let h=0;h<33;h++)B(-3.78+h*.236,6.9,1,.033,.86,.038,5261656)}if(r>9)for(let h=-3;h<=3;h+=2){B(h,9,.07,1.45,1.16,.16,2367280);for(let f=0;f<6;f++)B(h,8.54+f*.176,.17,1.44,.047,.1,7431026)}const a=Zn(na[i],s,i);xy(n,i,s,a,t,e),Dy(ie[n],n);const l=ny(i===1?"WB":na[i],i===0?"#00fdff":s);if(i===0){Nt(0,4.88,.07,7.96,2.93,sy);for(let h=0;h<15;h++){const f=3.52+h*.19;for(let d=-3;d<=3;d++){const g=.15+.15*pr();B(1.12*d,f,g,1.1,.06,g,9920546),B(1.12*d,f+.027,g*1.5+.01,1.1,.024,.025,h%3?16768869:16775646,!0)}}for(const h of[-2,2])Nt(h,4.95,.51,2.54,2.54,l).material.alphaTest=.3}else if(i===2){B(0,4.9,.14,7.98,2.94,.24,3421514);for(let h=0;h<5;h++)for(const f of[-1,1]){const d=new _e(Ss,new ae({color:h%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+h*.54,4.89+f*.48,.36),d.rotation.z=-f*.8,d.scale.set(1.38,.15,.16),ye.add(d)}Nt(1.65,4.87,.29,4.35,1.93,a)}else{const h=i%3*.24;if(Nt(0,4.63+h,.15,i%2?7.8:5.8,i%2?2.28:1.83,a),i%2===0)for(let f=0;f<9;f++)B(-3.87+f*.96,4.93,.064,.08,2.85,.12,s,!0)}if(i%3===1){const h=Nt(0,3.155,o-1.93,7.9,3.8,iy,Math.PI/2);h.material.color.multiplyScalar(1.55),h.layers.enable(1);for(let f=-3;f<4;f+=2)for(let d=0;d<2;d++){const g=o-.95-d*1.88;for(let x=0;x<8;x++)for(const M of[-1,1])B(f-.7+x*.2,3.13,g+M*.8,.201,.028,.035,sr[(x+d+3)%6],!0),B(f+M*.8,3.13,g-.7+x*.2,.035,.028,.2,sr[(x+f+5)%6],!0)}}const c=t*(2.7-.4*(i%4)),u=Nt(c,4.55+i%3*.43,1.39,i%2?1.96:2.48,i%2?1.96:1.16,i%2?l:a);if(u.material.alphaTest=.35,u.rotation.y=t*Math.PI/2,B(c,5.64+i%3*.43,1.29,.08,.09,2.58,1052184),B(c,5.22+i%3*.43,1.39,.07,.85,.07,1052696),ps(0,.014,1.48,11,8,i===0?"#ff1625":s,!0),i%3===0||i===2){for(let f=0;f<3;f++)B(0,.22+f*.09,-.15-f*.32,7.64,.08,.35,5326422),B(0,.244+f*.09,.032-f*.32,7.61,.028,.018,i===0||f===1?16768648:16716860,!0);if(i===0||i===2){Jr(ie[n].instances),ie[n].instances.children.forEach(f=>f.layers.enable(i===2?4:3));continue}const h=Te(768,432,f=>{const d=f.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),f.fillStyle=d,f.fillRect(0,0,768,432),f.strokeStyle=s;for(let g=0;g<11;g++)f.lineWidth=3+g*.34,f.globalAlpha=.18+g*.065,f.beginPath(),f.moveTo(0,12+g*8),f.lineTo(768,12+g*4),f.stroke(),f.beginPath(),f.moveTo(0,420-g*4),f.lineTo(768,420-g*8),f.stroke();f.globalAlpha=1,f.fillStyle="#ede8ff",f.textAlign="center",f.font="italic 900 142px sans-serif",f.fillText(na[i],384,245,658),f.fillStyle=s,f.font="bold 28px sans-serif",f.fillText("P A T T A Y A    /    N I G H T S",384,316)});h.anisotropy=4;for(const f of[-1,1]){B(f*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])B(f*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),ps(f*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)B(f*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);Nt(f*2.64,1.94,-1.02,2.38,1.35,h);for(let d=0;d<4;d++)B(f*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);B(f*2.62,1.36,.1,2.34,.05,.05,16764531,!0),B(f*1.31,1.75,-1,.068,2.63,.08,s,!0)}ps(0,.024,.88,8,2.7,"#ff0022",!0),Jr(ie[n].instances);continue}for(let h of[-2.55,2.55])B(h,2.48,-7.9,1.68,.99,.14,1052440),Nt(h,2.48,-7.81,1.56,.87,ry);for(let h of[-2,2])B(h,2.95,-.26,.025,.54,.025,2299938),B(h,2.67,-.26,.34,.12,.34,16771771,!0),ps(h,2.66,-.21,1.54,1.34,"#ffaf55");if(i%3!==0){for(let h=-3.6;h<=3.61;h+=.9)Math.abs(h)>1.2&&B(h,.82,.18,.046,1.26,.046,1841704);for(let h of[.6,1.4])for(const f of[-1,1])B(f*2.48,h,.18,2.3,.053,.06,11183278)}Jr(ie[n].instances)}function Jr(n){for(const[t,e]of Hi){const i=new fr(Ss,t?new ae:new oh({emissive:1117720}),e.length);e.forEach(([s,r],o)=>{i.setMatrixAt(o,s),i.setColorAt(o,new Ut(r))}),t?(i.material.color.multiplyScalar(1.92),i.layers.enable(1)):(i.castShadow=!0,i.receiveShadow=!0),n.add(i)}Hi.clear()}for(let n=0;n<12;n++){const t=5-n*7,e=new La([new U(-5,8,t),new U(0,6.4,t+.6),new U(5,8,t+1)]);be.add(new _e(new po(e,24,.027,5),new ae({color:1248800})))}for(const n of[10,-74])ye=new ge,be.add(ye),ye.position.z=n,ye.rotation.y=n>0?Math.PI:0,Nt(0,4,0,15,9,Zn("PATTAYA","#f369aa"));const br=6.4,Ga=ie[19].z+2.48,ws=(n,t)=>n>13.55&&t<-58.9&&t>-72;function Td(n){return new U(Ga-n.z,n.y,n.x-br)}function Br(n,t,e){return new U(br+e,t,Ga-n)}const Ve=new Ne,mo=3.84,Rd=[],Cd=[],_h=[],Pd=[],gs=document.querySelector("#spaButton"),oi=document.querySelector("#spaMenu"),qy=document.querySelector("#spaTitle"),Xy=[0,1,2,3,4].map(n=>document.querySelector("#spa"+n));let cs=null,bn=null,go=!1,gr=0,Wr=[],Lc,sa,ra;const Ud=(mo-.19)/8,Id=n=>Vt.clamp(.19+(n-8)*Ud,.19,mo);function jy(n,t){const e=Math.abs(n);return t<16.36?e<(t<8.3?.8:1.1):t>36.55||e>6.13||t>26.7&&e<.34||Math.abs(t-26.8)<.36&&(Math.abs(e-2.08)>.59||gr===Math.sign(n))?!1:!Rd.some(([i,s,r,o])=>n>i&&n<s&&t>r&&t<o)}function Ky(){be.add(Ve);const n=ye;ye=Ve;const t=mo,e=12683847,i=16773076,s=5857341,r=(p,v=1,y=1)=>ai("./assets/spa/"+p+".webp",v,y),o=new ne({map:r("teak",2,1),shininess:32,specular:9791300}),a=new un({color:i,roughness:.87}),l=new ne({map:r("silk",2,1)}),c=r("night"),u=r("lotus"),h=new ae({map:r("lamp")}),f=new ne({transparent:!0,opacity:.37,color:14742772,shininess:92,depthWrite:!1}),d=new ne({color:e,envMap:Qn,reflectivity:.23,shininess:85}),g=new Map;function x(p,v,y,T,I,D,V,O=0,X=Ss){const z=new ge;z.position.set(v,t+y,T),z.scale.set(I,D,V),z.rotation.y=O,z.updateMatrix(),g.has(p)||g.set(p,new Map);const Q=g.get(p);Q.has(X)||Q.set(X,[]),Q.get(X).push(z.matrix)}function M(p,v,y,T){Rd.push([p-y/2-.21,p+y/2+.21,v-T/2-.21,v+T/2+.21])}function m(p,v,y,T,I=o){x(I,p,1.78,v,y,3.56,T),M(p,v,y,T)}const _=(p,v,y,T,I=1.42)=>Pd.push({x:p,z:v,label:y,type:T,range:I});function b(p,v,y){x(d,p,(3.55+y)/2,v,.027,3.55-y,.027),x(h,p,y,v,.51,.59,.51,0,Me);for(const T of[-1,1])x(d,p,y+T*.28,v,.535,.03,.535,0,Me);ps(p,t+.03,v,2.7,2.7,16759381,!0)}function S(p,v){x(o,p,.285,v,.49,.56,.49,0,Me);const y=new Ji(1,8,6),T=new ne({color:4548152});for(let I=0;I<11;I++){const D=I*2.4,V=vt(Ve,y,T,p+Math.sin(D)*.18,t+.91,v+Math.cos(D)*.18);V.scale.set(.093,.55+I%4*.077,.039),V.rotation.set(0,D,.25+.65*I/11,"YXZ")}}function E(p,v,y,T,I,D=!1){const V=Te(768,162,O=>{O.fillStyle="#39251b",O.fillRect(0,0,768,162),O.strokeStyle="#ffcd81",O.lineWidth=5,O.strokeRect(8,8,752,146),O.textAlign="center",O.fillStyle="#ffe1a1",O.font="bold 84px serif",O.fillText(I,384,112,706)});Nt(p,t+v,y,T,T*.211,V).rotation.y=D?0:Math.PI}x(o,3.99,-.085,11.76,4.68,7.49,8.44),x(o,-1.88,-.085,11.76,.46,7.49,8.44),x(o,0,-t+.092,7.56,2.82,.192,.92),x(o,0,-t/2-.055,26.5,12.94,t-.12,20.95),x(o,0,3.61,11.63,3.28,.2,8.94),x(o,0,1.33,7.61,3.22,4.49,.18),x(o,0,2.99,16,3.18,1.12,.16),E(0,2.84,16.12,2.48,"GLOW  ↓",!0);for(let p=0;p<24;p++){const v=.19+(p+1)*(t-.19)/24,y=8+(p+.5)/3;if(x(o,0,v-t-.095,y,2.84,.19,.338),B(0,v-.025,y-.166,2.76,.023,.016,16759896,!0),p%3===0)for(const T of[-1,1])x(d,1.26*T,v-t+.47,y,.055,.94,.055)}for(const p of[-1,1]){const v=vt(Ve,Ue,d,p*1.26,3.035,12);v.rotation.x=-Math.atan(Ud),v.scale.set(.077,.077,8.86),x(o,p*1.57,-.15,11.72,.2,7.53,8.64),x(o,p*4.05,1.78,16,4.94,3.56,.2),x(o,p*1.55,-.43,8.25,.24,6.95,.24);for(let y=1;y<5;y++)B(p*1.55,y,8.1,.29,.43,.2,16760946,!0);S(5.7*p,17.15)}E(0,-.64,8.11,3.14,"BAAN MALI"),E(0,-1.12,8.12,2.43,"THAI SPA  ↑"),x(o,0,-.14,26.48,12.96,.28,21),x(o,0,3.64,26.48,13,.17,21.1);for(let p=0;p<43;p++)x(o,p*.3-6.3,3.49,26.48,.238,.09,21);m(0,36.96,13,.16),m(0,31.87,.17,10.18);for(const p of[-1,1]){m(p*6.44,26.5,.16,21,a),x(o,p*4.63,1.78,26.8,3.5,3.56,.17),x(o,p*.63,1.78,26.8,1.26,3.56,.17),x(o,p*2.08,3,26.8,1.67,1.11,.18);const v=vt(Ve,Ss,o,p*2.08,t+1.22,26.69);v.scale.set(1.68,2.44,.1),Cd.push({door:v,s:p}),E(p*2.08,2.82,26.68,1.51,p===1?"SUITE 01":"SUITE 02"),_(p*2.08,27.47,"Privacy lock","lock",1.05)}Nt(0,t+1.86,25.61,2.59,3.14,u).rotation.y=Math.PI,m(0,25.74,2.61,.14),x(o,0,.5,23.92,2.54,1,.74,0,Ue),M(0,23.92,2.54,.74),x(a,0,1.04,23.92,2.59,.08,.8,0,Ue),E(0,.62,23.536,1.77,"BAAN MALI"),_(0,23.08,"Reception","desk",1.61);for(const p of[-1,1])S(p*1.66,24.66),b(p*1.68,22.88,2.73);for(let p=0;p<3;p++){const v=18.31+p*2.03;b(4.31,v,2.76);const y=new ne({color:s});x(y,5.11,.48,v,1.15,.43,1.13,0,Ue),x(y,5.58,1.02,v,.3,1.18,1.13,0,Ue),x(y,4.1,.32,v,.63,.62,.97,0,Ue);for(const I of[-1,1])x(y,5.06,.79,v+I*.51,1.03,.23,.166,0,Ue);M(4.83,v,2.1,1.26),_(3.48,v,"Foot massage","foot",1.18),x(o,3.23,.21,v,.48,.4,.48,0,Me);const T=new ne({color:2306633,specular:12692868,shininess:54});x(T,6.326,1.89,v,.046,2.66,1.92),Nt(6.289,t+1.91,v,1.863,2.59,c).rotation.y=-Math.PI/2,x(d,6.26,1.91,v-.41,.04,2.62,.036),x(o,4.36,.29,v-.77,.61,.57,.39,0,Ue),x(h,4.36,.7,v-.77,.19,.25,.19,0,Me);for(let I=0;I<3;I++)x(a,3.99,.636+I*.066,v,.4,.065,.66,0,Ue);for(let I=0;I<10;I++)x(o,6.26,3.14-I*.057,v,.087,.046,1.94);x(o,-4.62,.1,v,3.39,.19,1.9),M(-4.62,v,3.39,1.9),A(-4.57,v,.2,Math.PI/2),_(-2.8,v,"Thai massage","thai",1.23),b(-4.6,v,2.82);for(let I=0;I<12;I++)x(a,-6.12+I*.197,1.77,v+.95,.23,3.31,.065,I%2?.39:-.39);B(-2.91,t+.132,v,.017,.032,1.87,16758087,!0)}function A(p,v,y,T){x(a,p,y+.11,v,1.04,.218,2.23,T,Ue),x(l,p-.67*Math.sin(T),y+.225,v-.67*Math.cos(T),1.052,.021,.58,T),x(a,p+.85*Math.sin(T),y+.28,v+.85*Math.cos(T),.69,.128,.4,T,Ue)}const P=new ne({color:8833987,transparent:!0,opacity:.77,envMap:Qn,reflectivity:.19,shininess:97}),C=new ne({map:ai("./assets/nova/marble.webp",3,3),shininess:39});for(const p of[-1,1]){const v=D=>p*D;x(o,v(.57),1.04,29.24,.82,2.07,1.85),M(v(.57),29.24,.82,1.85);for(const D of[-.09,.09])x(d,v(1.01),1.17,29.24+D,.052,.46,.041);_(v(1.22),29.24,"Wardrobe","change",1.58),m(v(3),28.02,.13,2.44,a),m(v(3),31.1,.13,1.03,a),m(v(4.71),31.55,3.42,.16),Nt(v(4.72),t+1.89,31.454,2.44,2.64,u).rotation.y=Math.PI,x(o,v(4.72),.33,29.6,1,.66,2.18),M(v(4.72),29.6,1.1,2.29),A(v(4.72),29.6,.66,0),_(v(4.03),29.6,"Private massage","private",1.62),S(v(5.91),30.89),b(v(4.72),29.42,2.94),x(C,v(3.25),.012,34.27,6.22,.024,5.18),m(v(2.71),35.37,.14,3.06),m(v(.47),33.85,.85,.12),x(f,v(2.315),1.39,33.85,.76,2.75,.085),M(v(2.315),33.85,.76,.085);for(let D=0;D<2;D++)x(o,v(1.41),.23+D*.26,35.79+D*.64,2.48,.44+D*.52,.65),B(v(1.41),t+.39+D*.52,35.45+D*.64,2.39,.029,.023,16752938,!0);M(v(1.41),36.11,2.48,1.36);for(let D=0;D<13;D++)x(o,v(.21+.195*D),1.54,36.79,.184,3.27,.09);x(o,v(2.29),.4,34.36,.54,.77,.57);for(let D=0;D<8;D++)x(Yy,v(2.16+D%3*.13),.81,34.21+.135*Math.floor(D/3),.149,.145,.15,D,Ue);_(v(1.42),35.19,"Sauna","sauna",1.26),b(v(1.45),34.74,2.84);const y=vt(Ve,new Da([[0,.05],[.42,.05],[.56,.61],[.55,.65],[.48,.65],[.38,.19],[0,.19]].map(([D,V])=>new ct(D,V)),48),a,v(4.8),t,32.94);y.scale.x=1.97,M(v(4.8),32.94,2.14,1.12),_(v(3.58),32.94,"Soaking bath","bath",1.43);const T=vt(Ve,Me,P,v(4.8),t+.51,32.94);T.scale.set(1.79,.015,.899),x(d,v(5.88),.5,32.94,.047,.93,.047),x(d,v(5.73),.941,32.94,.35,.042,.042),x(f,v(3.78),1.29,36.07,.066,2.55,1.54),M(v(3.78),36.07,.066,1.54),x(f,v(5.75),1.29,34.68,1.23,2.55,.08),M(v(5.75),34.68,1.23,.08),x(d,v(4.95),3.01,35.83,.041,.99,.041),x(d,v(4.95),2.53,35.83,.55,.055,.55,0,Me),_(v(4.95),35.83,"Rain shower","shower",1.55);for(let D=0;D<3;D++){const V=v(4.48+D*.37),O=32.91+.135*Math.cos(D*4);for(let X=0;X<5;X++)x(a,V+.045*Math.sin(1.257*X),.536,O+.045*Math.cos(1.257*X),.043,.017,.074,1.257*X,Ue);x(d,V,.547,O,.041,.022,.04)}x(o,v(5.91),.172,28.12,.67,.34,.55);for(let D=0;D<2;D++)x(a,v(6.19),1.49,28.7+D*.23,.16,1.09,.265,0,Ue),x(d,v(6.14),2.04,28.7+D*.23,.055,.085,.048);x(l,v(6.075),1.423,28.814,.082,.073,.526);const I=new fr(Me,P,62);I.visible=!1,Ve.add(I),_h.push({rain:I,water:T,s:p});for(let D=0;D<3;D++)x(a,v(5.91),.39+D*.138,28.12,.57,.13,.4,0,Ue),x(d,v(5.29+D*.18),.24,36.62,.096,.31,.096,0,Me);b(v(3.3),32.76,2.79)}for(const[p,v]of g)for(const[y,T]of v){const I=new fr(y,p,T.length);T.forEach((D,V)=>I.setMatrixAt(V,D)),I.receiveShadow=!0,Ve.add(I)}Jr(Ve),ye=n,Ve.position.set(br,0,Ga),Ve.rotation.y=Math.PI/2,Ve.updateMatrixWorld(!0)}const Yy=new oh({color:3748402});Ky();const wa=vt(Ve,new Ji(.087,16,12),new ne({color:14004072}),0,0,0);wa.visible=!1;const Ld=Array.from({length:10},()=>{const n=new zf(new eh({map:ka,transparent:!0,blending:bi,depthWrite:!1,opacity:.08,color:16770746}));return n.visible=!1,Ve.add(n),n});let Dd="Choose a treatment";function Jy(){Lc=Qt.resident.children.find(n=>n.name==="arin-kai"),sa=Lc.material,ra=sa.clone(),ra.customProgramCacheKey=()=>"mali-spa-wrap",ra.onBeforeCompile=n=>{sa.onBeforeCompile(n),n.fragmentShader=n.fragmentShader.replace("vec3 dye=h>0.985?jacket:charcoal;",`
   float belt=abs(h-1.084);
   vec3 dye=(belt<.028 || abs(h-.623)<.012 || abs(ax-.625)<.014 || (frontPanel>.5 && abs(vCut.x-.41*(h-1.18))<.013 && h>1.1))?vec3(.17,.19,.23):vec3(.97,.89,.72);
   if(h<.61 || ax>.64)coverage=0.;
  `).replace("if(h<0.138)","if(h<0.0)")};for(let n=0;n<5;n++){const t=hn[5].resident.children.filter(i=>i.isSkinnedMesh).map(i=>{const s=i.material.clone();if(i.name==="lin"){mp(s,!0);const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-staff",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("float hem=0.80;","float hem=0.075;").replace("vec3(0.93,0.09,0.055)","vec3(.18,.235,.116)").replace("vec3(0.021,0.078,0.18)","vec3(.092,.114,.074)")}}if(/hair/i.test(i.name)&&s.color.set([2561298,3875096,1643285,9064746,1248782][n]),n>=3&&i.name==="lin"){const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-guest",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("vec3(.18,.235,.116)","vec3(.79,.59,.46)").replace("vec3(.092,.114,.074)","vec3(.44,.32,.29)")}}const r=new yi(i.geometry,s);return r.name=i.name,r.frustumCulled=!1,r}),e=Xn(t,!1,!0,!1,zi[1]);Ve.add(e.resident),Wr.push(e),e.resident.position.set(n===0?0:n===1?3.23:-4.1,mo,n===0?24.83:n===1?18.31:21.23),e.resident.rotation.y=n===0?Math.PI:n===1?Math.PI/2:-Math.PI/2,e.walkPose(0,0)}}function Wa(n){go=n,Lc.material=n?ra:sa}function oa(){const n=Td(pt);if(!ws(pt.x,pt.z)||n.z<16||$t||He||zn){cs=null,gs.hidden=!0;return}let t=1/0;cs=null;for(const e of Pd){if(n.z>26.8!=e.z>26.8||e.z>26.8&&e.x*n.x<0||e.type==="lock"&&n.z<27.18||e.type==="sauna"&&n.z<33.82)continue;const i=Math.hypot(n.x-e.x,n.z-e.z);i<e.range&&i<t&&(t=i,cs=e)}if(gs.hidden=!cs||!oi.hidden,cs){const e=cs,i=e.type==="lock"?gr?"Unlock suite":"Lock suite":e.type==="change"?go?"Wear street clothes":"Change into spa wrap":e.label;gs.textContent=i+(Se?"":" [E]")}}function Sh(){if(oi.hidden=!0,Hn(),!bn)return;const{saved:n,angle:t,wasDressed:e,wet:i}=bn;be.add(Qt.resident),Qt.resident.rotation.set(0,t,0),pt.copy(n),At.rotation.copy(bn.view),i&&Wa(e),bn=null,wa.visible=!1;for(const s of Ld)s.visible=!1;for(const s of _h)s.rain.visible=!1;wh.style.display="",Qt.walkPose(0,0),Gi(0,0,0)}function Nd(){if(bn||!oi.hidden){Sh();return}oa();const n=cs;if(!n)return;if(n.type==="lock"){gr=gr?0:Math.sign(n.x),oa();return}if(n.type==="change"){Wa(!go),oa();return}const t=n.type==="desk"?["Thai • right mats","Foot • left chairs","Oil • private suites","Bath & sauna • suites"]:n.type==="private"?["Oil massage","Aromatherapy","Herbal compress","Head & shoulders"]:n.type==="thai"?["Traditional Thai","Back & shoulders","Leg massage"]:n.type==="foot"?["Foot massage","Reflexology"]:null;if(Hn(),document.pointerLockElement===yn&&document.exitPointerLock(),!t){sf(n,n.label);return}qy.textContent=n.type==="desk"?"BAAN MALI  •  Treatment guide":n.label,gs.hidden=!0,oi.hidden=!1,Xy.forEach((e,i)=>{e.hidden=i>=t.length,e.textContent=t[i]||"",e.onclick=()=>{oi.hidden=!0,n.type==="desk"?Dd=t[i]:sf(n,t[i])}})}function sf(n,t){const e=["bath","shower","sauna"].includes(n.type);bn={...n,name:t,wet:e,wasDressed:go,saved:pt.clone(),view:At.rotation.clone(),angle:Qt.resident.rotation.y,start:ee},Ve.add(Qt.resident),e&&Wa(!0),wh.style.display="none",gs.hidden=!1,gs.textContent="Finish • "+t}gs.onclick=Nd;document.querySelector("#spaClose").onclick=Sh;function rf(n,t,e){const{arm:i,elbow:s}=n.limbs[t],r=t?1:-1,o=n.reach.clone();o.x*=r;const a=i.parent.worldToLocal(e).sub(i.position),l=s.position.length(),c=o.length(),u=Vt.clamp(a.length(),.14,l+c-.001);a.normalize();const h=(u*u+l*l-c*c)/(2*u),f=new U(r,-.3,0);f.addScaledVector(a,-f.dot(a)).normalize().multiplyScalar(Math.sqrt(Math.max(0,l*l-h*h))).addScaledVector(a,h),i.quaternion.setFromUnitVectors(s.position.clone().normalize(),f.clone().normalize()),s.quaternion.setFromUnitVectors(o.normalize(),a.multiplyScalar(u).sub(f).normalize().applyQuaternion(i.quaternion.clone().invert()))}function Zy(){const n=Td(pt),t=mo;if(Ve.visible=pt.z<-42,!ws(pt.x,pt.z))return;const e=bn;n.z<26.4&&go&&Wa(!1);for(const{s:u,door:h}of Cd){const f=gr!==u&&Math.abs(n.z-26.8)<1.72&&Math.abs(n.x-u*2.08)<1.48;h.position.x=u*(f?3.86:2.08)}Es.textContent=$t?"BAAN MALI  /  Return drink to use spa":e?"BAAN MALI  /  "+e.name:n.z<16?"BAAN MALI  /  SPA ↑":n.z<26.8?"BAAN MALI  /  "+Dd:"SUITE 0"+(n.x>0?1:2)+(gr?"  •  Locked":""),Vn.visible=!1,ke.position.set(pt.x,n.y+.92,pt.z),ke.color.set(16768942),ke.intensity=4,fs.forEach((u,h)=>{u.position.copy(Br(h%2?3.45:-3.45,t+2.79,[19.4,22.5,29.8,34][h])),u.color.set(16760952),u.intensity=9}),Yt.intensity=0;for(const{s:u,water:h,rain:f}of _h)if(h.position.y=t+.51+.008*Math.sin(ee*2.7),f.visible=e?.type==="shower"&&Math.sign(e.x)===u,f.visible){for(let d=0;d<f.count;d++)Be.position.set(u*4.95+.213*Math.sin(d*23),t+2.45-(ee*3.72+d*.357)%2.35,35.83+.211*Math.cos(d*3.45)),Be.scale.set(.009,.15,.009),Be.updateMatrix(),f.setMatrixAt(d,Be.matrix);f.instanceMatrix.needsUpdate=!0,f.frustumCulled=!1}for(let u=0;u<Wr.length;u++){const h=Wr[u];if(h.idleNPC(ee+u),u>=3){const f=u===3;if(h.resident.visible=n.z<26.7&&(!e||(f?e.type!=="foot":e.type!=="thai")),!h.resident.visible)continue;const d=h.resident;if(h.footShadow&&(h.footShadow.visible=!1),f){d.position.set(5.19,t-.24,18.31),d.rotation.set(0,-Math.PI/2,0),h.sitPose();for(const g of h.limbs)g.knee.rotation.x=.31,g.hip.rotation.x=-1.56}else d.position.set(-5.52,t+.564,20.34),d.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ");for(let g=0;g<2;g++){const x=.073*Math.cos(ee*2+g);rf(Wr[u-2],g,f?Br(4.13+x,t+.74,18.31+.08*(g?1:-1)):d.localToWorld(new U(g?.08:-.08,1.23+x,-.14)))}continue}if(u){if(h.resident.visible=n.z<26.7,h.resident.position.set(u===1?3.23:-4.17,t+(u===1?-.47:0),u===1?18.31:20.88),h.resident.rotation.set(0,u===1?Math.PI/2:-Math.PI/2,0),h.walkPose(0,0),u===1&&h.sitPose(),h.footShadow&&(h.footShadow.visible=!1),u===2){h.resident.position.y=t-.42;for(const f of h.limbs)f.hip.rotation.x=-.92,f.knee.rotation.x=2.18}for(const[f,d]of h.limbs.entries())d.arm.rotation.z=f?-1.36:1.36,d.elbow.rotation.z=f?-.112:.112}}if(!e)return;const{type:i,name:s}=e,r=Math.sign(e.x),o=e.z,a=ee-e.start;e.wet&&Ld.forEach((u,h)=>{const f=(a*.34+h*.179)%1;u.visible=!0,u.position.set(r*((i==="bath"?4.59:i==="sauna"?2.3:4.94)+.27*Math.sin(h*4+a)),t+(i==="bath"?.52:i==="sauna"?.89:.08)+f*1.22,i==="sauna"?34.37:i==="bath"?32.94:35.81),u.scale.setScalar(.27+.69*f),u.material.opacity=.12*Math.sin(f*Math.PI)});const l=Qt.resident;l.visible=!0,Qt.footShadow.visible=!1,Qt.walkPose(0,0);const c=(u,h,f,d,g,x)=>{At.position.copy(Br(u,t+h,f)),At.lookAt(Br(d,t+g,x))};if(i==="shower"){l.position.set(r*4.95,t+.03,35.83),l.rotation.set(0,Math.PI,0);for(const u of Qt.limbs)u.arm.rotation.x=-1.5+.25*Math.sin(a*2),u.elbow.rotation.x=-1.23;c(r*4.47,1.73,33.65,r*4.95,1.15,35.82)}else if(i==="bath"||i==="sauna"){const u=i==="bath";if(Qt.sitPose(),l.position.set(r*(u?5.26:1.44),t+(u?-.69:-.44),u?32.94:35.79),l.rotation.set(0,u?-r*Math.PI/2:Math.PI,0),u){for(const h of Qt.limbs)h.knee.rotation.x=.35,h.hip.rotation.x=-1.73;c(r*3.14,1.91,34.15,r*4.9,.65,32.94)}else c(r*1.27,1.77,33.95,r*1.39,.78,35.67)}else{const u=i==="foot",h=i==="private",f=Wr[u?1:2];if(f.resident.visible=!0,f.walkPose(0,0),u){f.sitPose(),l.position.set(5.19,t-.21,o),l.rotation.set(0,-Math.PI/2,0),Qt.sitPose();for(const d of Qt.limbs)d.knee.rotation.x=.29,d.hip.rotation.x=-1.55;f.resident.position.set(3.23,t-.47,o),c(3.25,1.74,o-1.56,4.33,.91,o)}else{const d=h?.89:.428,g=s.includes("Leg")?-.46:s.includes("Head")?.55:.23;if(l.position.set(h?r*4.72:-5.52,t+d+.142,h?28.65:o),l.rotation.set(Math.PI/2,h?0:Math.PI/2,0,"YXZ"),f.resident.position.set(h?r*4.23:-4.57+g,t+(h?0:-.42),h?29.6+g:o+.49),f.resident.rotation.set(0,h?r*Math.PI/2:Math.PI,0),!h)for(const x of f.limbs)x.hip.rotation.x=-.92,x.knee.rotation.x=2.18;h?c(r*3.26,2.26,28.12,r*4.6,1.11,29.6):c(-2.78,1.88,o-.86,-4.55,.86,o)}for(let d=0;d<2;d++){const g=s.includes("Oil")?1.5:s.includes("Aroma")?1.13:s.includes("Herbal")?1.94:s.includes("Reflex")?4.1:2.85,x=Math.sin(a*g+d*(s.includes("Thai")?.28:2.4)),M=u?.09:s.includes("Leg")?.53:s.includes("Head")?1.51:1.2,m=new U((d?1:-1)*.086,M+.095*x,u?.08:-.139-.02*x);s==="Herbal compress"&&d===0&&(wa.visible=!0,m.z-=.09,wa.position.copy(Ve.worldToLocal(l.localToWorld(m.clone())))),rf(f,d,u?Br(4.13+.06*x,t+.74,o+(d?1:-1)*.09):l.localToWorld(m))}}}const Fd=document.querySelector("#pad"),bh=document.querySelector("i"),vs=new ct,vi=new Set;let ao=-1,lo=-1,Dc=0,Nc=0;const pt=new U,Fc=document.querySelector("#viewMode"),of=document.querySelector("#jump"),xs=document.querySelector("#sprint");let Qt,Kn=!1,He=0,zn=0,qr=3.05,Ah=-1;const Zr=document.querySelector("#seat"),wh=document.querySelector("#actions");let de=null;const af=new U,lf=new dn;function Od(){if(He||zn)return null;let n=null,t=1/0;for(const e of bs){const i=e.x-pt.x,s=e.z-pt.z,r=i*i+s*s;r>e.range*e.range||r>=t||!e.lounge&&e.sofa&&s*Math.cos(e.yaw)>0||!e.nova&&!e.sofa&&i*Math.sin(e.yaw)<0||(t=r,n=e)}return n}const vo=new Ff;vo.background=new Ut(464152);const Dn=new hh(-1,1,1,-1,.01,5);Dn.position.y=2;Dn.up.set(0,0,-1);Dn.lookAt(0,0,0);const zd=new Fa(16774109,5.2,5);zd.position.set(-.28,1.45,-.24);const Bd=new Wf(14282495,1.1);Bd.position.set(1,2,.45);vo.add(zd,Bd,new Gf(16775922,11714244,1.34));const xi=new Ne;vo.add(xi);const Qy=new ne({color:15121272}),Oc=vt(xi,new Bn(.006,.014,.97,16),Qy,-.53,.052,0);Oc.rotation.z=-Math.PI/2;const kd=vt(xi,Me,new ae({color:7458798}),-.039,.052,0);kd.scale.set(.012,.013,.012);const Vd=Cc(xi,[new U(0,.043,0),new U(1,.043,0)],new Dm({color:16775646,dashSize:.024,gapSize:.015}));Vd.computeLineDistances();const Hd=vt(xi,new wn(Ye,.0017,6,32),gd,0,.043,0);Hd.rotation.x=Math.PI/2;const Gd=document.querySelector("#snooker"),Eh=document.querySelector("#playCue"),qa=document.querySelector("#power"),Wd=document.querySelector("#strike"),$y=document.querySelector("#score"),t_=document.querySelector("#notice");let Ge=null,$n=0,vr=-1;function qd(){const n=ni(pt.x,pt.z);if(!n?.table||$t||de||He||zn)return null;const t=Math.max(0,Math.abs(Math.abs(pt.x)-9.75)-1.18),e=Math.max(0,Math.abs(pt.z-n.z)-.67);return Math.hypot(t,e)<.87?n.table:null}function Xd(){if(!kn||Ge)return;const n=qd();n&&(Hn(),document.pointerLockElement===yn&&document.exitPointerLock(),Ge=n,n.saved=n.root.position.clone(),vo.add(n.root),n.root.position.set(0,0,0),n.root.rotation.y=0,$n=-.03,qa.value="65",document.body.classList.add("atTable"),Gd.hidden=!1,Es.style.display="none",Xa())}function jd(){if(!Ge)return;const n=Ge;n.venue.front.add(n.root),n.root.position.copy(n.saved),n.root.rotation.y=Math.PI/2,Ge=null,vr=-1,Hn(),document.body.classList.remove("atTable"),Gd.hidden=!0,Es.style.display=""}function Xa(){const n=Ge;$y.textContent="Score "+n.score+"   ·   Shots "+n.shots+"   ·   "+(n.target===8?"Finished":"On "+(n.target?My[n.target]:"any colour")),t_.textContent=n.rolling?"Balls in motion":n.message,Wd.disabled=n.rolling||n.target===8}function Kd(){const n=Ge;if(!n||n.rolling||n.target===8)return;const t=.16+Number(qa.value)*.037;Object.assign(n,{first:0,pots:[],rolling:!0,remainder:0}),n.shots++,n.balls[0].vx=Math.cos($n)*t,n.balls[0].vz=Math.sin($n)*t,Xa()}function e_(){const n=Ge;if(n){for(const t of n.balls)Object.assign(t,{x:t.hx,z:t.hz,vx:0,vz:0,out:!1});Object.assign(n,{target:1,score:0,shots:0,rolling:!1,message:"Drag to aim"}),$n=-.03,xd(n),Xa()}}document.querySelector("#ccw").onclick=()=>{$n-=.004};document.querySelector("#cw").onclick=()=>{$n+=.004};Se&&(Eh.textContent="Play snooker");Eh.onclick=Xd;Wd.onclick=Kd;document.querySelector("#rack").onclick=e_;document.querySelector("#leaveCue").onclick=jd;function Yd(n){if(!Ge||Ge.rolling)return;const t=en?n.clientY:n.clientX,e=en?innerWidth-n.clientX:n.clientY,i=en?innerHeight:innerWidth,s=en?innerWidth:innerHeight,r=Ge.balls[0],o=(2*t/i-1)*Dn.right-r.x,a=(2*e/s-1)*Dn.top-r.z;Math.hypot(o,a)>.012&&($n=Math.atan2(a,o))}function n_(n){const t=Ge,e=en?innerHeight:innerWidth,i=en?innerWidth:innerHeight,s=Math.max(2.48*i/e,1.35*i/Math.max(100,i-112));if(Dn.top=s/2,Dn.bottom=-s/2,Dn.right=s*e/i/2,Dn.left=-Dn.right,Dn.updateProjectionMatrix(),t.rolling){for(t.remainder+=n;t.rolling&&t.remainder>=1/300;)Ty(t,1/300),t.remainder-=1/300;xd(t),t.rolling||Xa()}if(xi.visible=!t.rolling&&t.target!==8,xi.visible){Oc.position.x=-.533-Number(qa.value)*.0012,kd.position.x=Oc.position.x+.49;const r=t.balls[0],o=Math.cos($n),a=Math.sin($n);xi.position.set(r.x,0,r.z),xi.rotation.y=-$n;let l=Math.min((mr-Ye-Math.sign(o)*r.x)/Math.abs(o),(_i-Ye-Math.sign(a)*r.z)/Math.abs(a));for(const c of t.balls){if(c===r||c.out)continue;const u=c.x-r.x,h=c.z-r.z,f=u*o+h*a,d=u*a-h*o;f>0&&Math.abs(d)<2*Ye&&(l=Math.min(l,f-Math.sqrt(4*Ye*Ye-d*d)))}Vd.scale.x=Hd.position.x=Math.max(.001,l)}Qe.render(vo,Dn)}const Jd=document.querySelector("#drinks"),aa=document.querySelector("#grab"),Zd=document.querySelector("#cycleDrink"),zc=document.querySelector("#putBack"),Ke=new Ne;be.add(Ke);let $t=null,Nn=[],Ms=null,cn=0,Jo=null;function co(){const n=ni(pt.x,pt.z);if(Jo!==n){if(Jo)for(const s of Jo.servings)s.item.visible=s===$t,s.base.visible=!1;Jo=n}if(Nn=[],n)for(const s of n.servings){const r=Math.hypot(pt.x-s.x,pt.z-s.z);s.base.visible=r<7,s.item.visible=s===$t||r<7,r<1.56&&!He&&!zn&&(s.dist=r,Nn.push(s))}Nn.sort((s,r)=>s.dist-r.dist),Nn.includes(Ms)||(Ms=null);const t=$t||Ms||Nn[0];if(Jd.hidden=!t,!t)return;const e=As[t.id][0],i=($t?cn?"Drinking…":$t.remaining?"Drink · "+e+"  "+$t.remaining+"/3":"Empty · "+e:"Pick up · "+e)+(Se?"":" [G]");aa.textContent!==i&&(aa.textContent=i),aa.disabled=!!$t&&(!$t.remaining||!!cn),Zd.hidden=!!$t||Nn.length<2,zc.hidden=!$t,zc.disabled=!!cn}function Qd(){if(!(!kn||Ge||cn)){if($t)$t.remaining&&(cn=1.48);else{if(co(),$t=Ms||Nn[0],!$t)return;$t.item.visible=!1,Ke.add($t.item),$t.item.visible=!0,$t.item.position.set(0,0,0),Ms=null,ep(0)}co(),$t&&($t.item.visible=!0)}}function $d(){if(!$t||cn||Ge)return;const n=$t;n.base.parent.add(n.item),n.item.position.copy(n.base.position),n.item.position.y+=.004,n.item.rotation.set(0,0,0),n.remaining=3,n.item.children[oo[n.id].liquid].scale.y=1,n.item.children[oo[n.id].liquid].visible=!0;const{arm:t,elbow:e}=Qt.limbs[0];t.rotation.set(0,0,1.37),e.rotation.set(0,0,.112),n.item.visible=n.base.visible,$t=null,Ke.visible=!1,co()}function tp(){!$t&&Nn.length>1&&(Ms=Nn[(Nn.indexOf(Ms||Nn[0])+1)%Nn.length],co())}aa.onclick=Qd;Zd.onclick=tp;zc.onclick=$d;function ep(n){if(!$t)return;const t=As[$t.id][6],e=yd[t],i=cn;cn=Math.max(0,cn-n),i>.58&&cn<=.58&&$t.remaining--;const s=Vt.smoothstep,r=s(1.48-cn,0,.55)*s(cn,0,.5),o=$t.item.children[oo[$t.id].liquid];o.scale.y=Vt.damp(o.scale.y,$t.remaining/3,12,n),o.visible=o.scale.y>.018,Ke.visible=!0,$t.item.visible=!0;const{resident:a,limbs:l}=Qt,c=-r*(t>=3?1.08:1.4),u=e*.38;if(Kn||!a.visible){Ke.position.set(.176-.15*r,-.236+(.17-e*Math.cos(c*.82))*r-.04*Math.sin(r*Math.PI),-.39+(.267-e*Math.sin(-c*.82))*r),Ke.position.applyQuaternion(At.quaternion).add(At.position),Ke.quaternion.copy(At.quaternion),Ke.rotateX(-c*.82),Ke.rotateY(-.25*(1-r));return}const{arm:h,elbow:f}=l[0],d=h.parent,g=new U(-.26,de?1.27:1.136,.315),x=new U(-.01,1.558,.114);g.lerp(x.add(new U(0,-e*Math.cos(c),-e*Math.sin(c))),r);const m=g.clone().add(new U(-.024,u*Math.cos(c),u*Math.sin(c))).sub(h.position),_=m.length(),b=f.position.length(),S=.338;m.normalize();const E=(b*b+_*_-S*S)/(2*_),A=new U(-.65,-1,0);A.addScaledVector(m,-m.dot(A)).normalize();const P=A.multiplyScalar(Math.sqrt(Math.max(0,b*b-E*E))).addScaledVector(m,E);h.quaternion.setFromUnitVectors(f.position.clone().normalize(),P.clone().normalize());const C=m.multiplyScalar(_).sub(P).normalize().applyQuaternion(h.quaternion.clone().invert());f.quaternion.setFromUnitVectors(new U(-1,0,0),C),Ke.position.copy(g).add(d.position).multiply(a.scale).applyQuaternion(a.quaternion).add(a.position),Ke.quaternion.copy(a.quaternion),Ke.rotateX(c),Ke.rotateY(.36)}function np(){co(),Eh.hidden=!qd();const n=de||Od();if(Zr.hidden=!n,!n)return;const t=(de?"Stand up":n.sofa?"Sit on sofa":"Sit on chair")+(Se?"":"  [E]");Zr.textContent!==t&&(Zr.textContent=t)}function ip(){if(kn){if(de)de=null,pt.copy(af),At.rotation.copy(lf),Qt.resident.rotation.y=At.rotation.y+Math.PI;else{const n=Od();if(!n)return;af.copy(pt),lf.copy(At.rotation),de=n,qr=3.05,pt.set(n.x,n.top+1.6-.88,n.z),Qt.resident.rotation.y=n.yaw,At.rotation.set(Kn?-.08:-.22,n.yaw+(Kn?Math.PI:n.sofa?-.72:n.angle),0,"YXZ")}wh.style.display=de?"none":"",Hn(),np(),Gi(0,0,0)}}Zr.onclick=()=>{Zr.blur(),ip()};function sp(){nn&&ja(),kn&&(Kn=!Kn,de&&(At.rotation.y=de.yaw+(Kn?Math.PI:de.sofa?-.72:de.angle)),Fc.textContent=Kn?"Third person":"First person",At.rotation.x=Vt.clamp(At.rotation.x,-1.1,Kn?1.3:.34),Gi(0,0,0))}function rp(){kn&&!bn&&oi.hidden&&!de&&He===0&&zn===0&&(zn=4.85)}Fc.onclick=()=>{Fc.blur(),sp()};of.onclick=()=>{of.blur(),rp()};xs.onpointerdown=n=>{kn&&(xs.setPointerCapture(n.pointerId),Ah=n.pointerId,xs.classList.add("active"))};function op(){Ah=-1,xs.classList.remove("active")}xs.onlostpointercapture=xs.onpointercancel=xs.onpointerup=op;const kr=new U,Zs=new U;function Gi(n,t,e){Ts&&xp(Ts);const{resident:i,walkPose:s,idleNPC:r,footShadow:o}=Qt,a=Math.hypot(t,e),l=a/Math.max(.001,n);if(a>1e-5){const u=Math.atan2(t,e)-i.rotation.y;i.rotation.y+=Math.atan2(Math.sin(u),Math.cos(u))*(1-Math.exp(-18*n))}if((zn||He)&&(He+=n*(zn-7.5*n),zn-=15*n,He<=0&&(zn=He=0)),i.position.set(pt.x,pt.y-1.6+He,pt.z),o.position.y=.009-He/i.scale.y,o.material.opacity=.81-.39*He,o.visible=!de,de?Qt.sitPose():s(a,l,He),r(ee),Kn){i.visible=!1,At.position.copy(pt),At.position.y+=He;return}Zs.copy(pt),Zs.y+=He*.68-.42,kr.set(0,0,1).applyQuaternion(At.quaternion);let c=3.05;for(let u=.12;u<=3.12;u+=.1){const h=Zs.x+kr.x*u,f=Zs.y+kr.y*u,d=Zs.z+kr.z*u;if(de?.nova){if(Math.hypot(h-45,d-ie[7].z-Tn)<4.25||f>me+5.5){c=Math.max(0,u-.12);break}continue}if(de&&de.top<0){if(Math.abs(d-ni(de.x,de.z).z)>3.45||h<22||h>32.4||f>me+3.8){c=Math.max(0,u-.12);break}continue}if(de){if(Math.abs(h)>13.6||Math.abs(d-ni(de.x,de.z).z)>3.55||f<.65||f>3.05){c=Math.max(0,u-.12);break}continue}if(h>13.55&&ni(h,d)?.underground){const g=h-5,x=ni(h,d)?.casino&&g>28.5?me+5.58:g<17?Sa(g)+2.77:me+3.87;if(!ha(h,d)||f<(ni(h,d)?.casino&&g>=17?me:Sa(g))+.16||f>x){c=Math.max(0,u-.17);break}continue}if(ws(h,d)||ws(pt.x,pt.z)){const g=Id(h-br);if(!ha(h,d)||f>g+3.34||f<g+.1){c=Math.max(0,u-.12);break}continue}if(d>9.8||d<-73.8||f<pt.y-1.28||Math.abs(h)>4.55&&(f>3.02||!ha(h,d))){c=Math.max(0,u-.16);break}}qr=Math.min(c,Vt.damp(qr,c,9,n)),i.visible=qr>.76,At.position.copy(Zs).addScaledVector(kr,qr)}At.rotation.order="YXZ";function Hn(){op(),vi.clear(),lo=ao=-1,vs.set(0,0),bh.style.transform=""}function ap(){Hn(),pt.set(.25,1.61,6.78),At.position.copy(pt),At.rotation.set(-.16,.064,0,"YXZ"),He=zn=0,Qt&&(Qt.resident.rotation.y=Math.PI+.064,Gi(0,0,0))}ap();const yn=Qe.domElement,i_=document.querySelector("footer");let Ea=!yn.requestPointerLock;function Th(){const n=document.pointerLockElement===yn?"Mouse to look　 /　 Esc to release":Ea?"Drag to look":"Click to enable mouse look";i_.textContent="WASD to walk　 /　 "+n+"　 /　 Shift to run　 /　 Space to jump　 /　 V for view"}function lp(n,t,e){nn||bn||!oi.hidden||(At.rotation.y-=n*e,At.rotation.x=Vt.clamp(At.rotation.x-t*e,-1.3,Kn?1.3:.34))}function Bc(){Ea=!0,Th()}document.addEventListener("pointerlockchange",()=>{Hn(),Th()});document.addEventListener("pointerlockerror",Bc);document.addEventListener("mousemove",n=>{document.pointerLockElement===yn&&lp(n.movementX,n.movementY,.0023)});Th();dh();window.onresize=dh;if(Se){let n=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),i()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const i=()=>requestAnimationFrame(dh);document.addEventListener("fullscreenchange",n),document.addEventListener("webkitfullscreenchange",n),t?.addEventListener?.("change",i),window.visualViewport?.addEventListener("resize",i),e()}window.onblur=()=>{Hn(),document.pointerLockElement===yn&&document.exitPointerLock()};const s_=document.querySelector("#novaReels"),r_=[0,1,2].map(n=>document.querySelector("#reel"+n));function cp(n){r_.forEach((t,e)=>{t.textContent="♦♣♥♠7"[n[e]],t.style.color=["#a30d26","#1d3155","#b51d35","#132544","#ae5511"][n[e]],t.animate?.([{transform:"translateY(-12%)",filter:"blur(7px)"},{transform:"translateY(5%)",offset:.8},{transform:"none",filter:"none"}],240+125*e)})}const ho=document.querySelector("#pitPlay"),hp=document.querySelector("#casinoUI"),Ta=document.querySelector("#pitResult"),o_=document.querySelector("#balance"),up=document.querySelector("#betA"),kc=document.querySelector("#betB");let xr=200,Le=-1,uo=[],xn=[],Qs=[],rr=0;const cf=[["Red","Black"],["Deal"],["Spin"],["Player","Banker"],["Higher","Lower"],["Deal"],["Seven","Other"],["Spin"]],nr=n=>n%13+1,mi=n=>"A23456789TJQK"[n%13]+"♠♥♦♣"[Math.floor(n/13)],Ln=()=>uo.splice(Math.floor(Math.random()*uo.length),1)[0],rs=n=>Math.floor(Math.random()*n);function $s(n){let t=n.reduce((e,i)=>e+Math.min(10,nr(i)),0);return t<=11&&n.some(e=>nr(e)===1)&&(t+=10),t}function la(n,t=""){up.textContent=n,kc.hidden=!t,kc.textContent=t,o_.textContent=xr+" chips  •  Free play"}function Rh(){if(xr<10){la("Refill 200 free chips");return}Le===4?(rr=Ln(),la("Higher than "+mi(rr),"Lower than "+mi(rr))):la(cf[Le][0],cf[Le][1])}function Di(n,t){xr+=t,Ta.textContent=n+"  ·  "+(t>0?"+"+t:t===0?"Push":t),xn=[],Rh()}function fp(n){if(Le<0)return;if(xr<10){xr=200,Ta.textContent="Free refill",Rh();return}const t=(e,i)=>Di(e,i?10:-10);if(xn.length||(uo=Array.from({length:52},(e,i)=>i)),Le===0){const e=rs(37),i=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(e);t(e+(e?i?" Red":" Black":" Green"),e!==0&&i!==n)}else if(Le===1){if(xn.length?n||xn.push(Ln()):(xn=[Ln(),Ln()],Qs=[Ln(),Ln()]),!n&&$s(xn)<21){Ta.textContent=xn.map(mi).join(" ")+" ("+$s(xn)+")  •  Dealer "+mi(Qs[0]),la("Hit","Stand");return}for(;$s(Qs)<17&&$s(xn)<=21;)Qs.push(Ln());const e=$s(xn),i=$s(Qs);Di(xn.map(mi).join(" ")+" ("+e+") vs "+Qs.map(mi).join(" ")+" ("+i+")",e>21?-10:i>21?10:10*Math.sign(e-i))}else if(Le===2){const e=[rs(5),rs(5),rs(5)];cp(e),Di(e.map(i=>"♦♣♥♠7"[i]).join("   "),[0,70,5,-10][new Set(e).size])}else if(Le===3){const e=()=>{const r=nr(Ln());return r<10?r:0};let i=(e()+e())%10,s=(e()+e())%10;if(Math.max(i,s)<8){const r=i<=5?e():-1;r>=0&&(i=(i+r)%10),(r<0?s<=5:s<=2||s===3&&r!==8||s===4&&r>=2&&r<=7||s===5&&r>=4&&r<=7||s===6&&r>=6&&r<=7)&&(s=(s+e())%10)}Di("Player "+i+"  /  Banker "+s,10*Math.sign(i-s)*(n?-1:1))}else if(Le===4){uo.splice(rr,1);const e=Ln();Di(mi(rr)+" → "+mi(e),10*Math.sign(nr(e)-nr(rr))*(n?-1:1))}else if(Le===5){const e=[Ln(),Ln(),Ln()],i=e.map(nr).sort((o,a)=>o-a),s=e.every(o=>Math.floor(o/13)===Math.floor(e[0]/13)),r=new Set(i).size===3&&(i[2]-i[0]===2||i.join()==="1,12,13");Di(e.map(mi).join("  "),r&&s?400:i[0]===i[2]?300:r?60:s?30:new Set(i).size===2?10:-10)}else if(Le===6){const e=rs(6)+1,i=rs(6)+1;Di(e+" + "+i+" = "+(e+i),e+i===7?n?-10:50:n?2:-10)}else{const e=[0,5,0,10,0,15,0,50][rs(8)];Di("Wheel landed on "+e,e-10)}}function Ch(){if(pt.x<22.2||de||He)return;const n=t=>Math.hypot(pt.x-5-t.d,pt.z-ie[7].z-t.x)<2.45;return ba.find(n)||vh.find(n)}function dp(){const n=Ch();!n||Le>=0||(Hn(),document.pointerLockElement===yn&&document.exitPointerLock(),Le=n.i,s_.hidden=Le!==2,Le===2&&cp([4,4,4]),hp.hidden=!1,ho.hidden=!0,document.querySelector("#pitName").textContent=n.name,Ta.textContent=["Pick a colour • zero loses","Reach 21 without going over","Pair +5 • triple +70","Closest to nine wins","Ace low • ties push","Pair or better wins","Seven +50 • Other +2","Spin for up to 50 chips"][Le],uo=Array.from({length:52},(t,e)=>e),Rh())}function pp(){xn.length&&(xr-=10),Le=-1,xn=[],hp.hidden=!0,Hn()}up.onclick=()=>fp(!1);kc.onclick=()=>fp(!0);ho.onclick=dp;document.querySelector("#pitExit").onclick=pp;window.onkeydown=n=>{if(bn||!oi.hidden){!n.repeat&&(n.code==="Escape"||n.code==="KeyE")&&Sh();return}if(kn&&ws(pt.x,pt.z)&&n.code==="KeyE"&&!n.repeat){Nd();return}if(Le>=0){n.code==="Escape"&&pp();return}if(kn&&n.code==="KeyP"&&!n.repeat&&Ch()){dp();return}if(!(!kn||n.altKey||n.ctrlKey||n.metaKey)){if(Ge){if(n.code==="Escape")jd();else{if(n.target===qa)return;n.code==="Space"&&n.target?.tagName!=="BUTTON"?(n.preventDefault(),n.repeat||Kd()):(n.code==="ArrowLeft"||n.code==="ArrowRight")&&($n+=n.code==="ArrowLeft"?-.004:.004)}return}if(n.code==="KeyG"||n.code==="KeyB"||n.code==="KeyR"){n.repeat||(n.code==="KeyG"?Qd:n.code==="KeyB"?tp:$d)();return}if(n.code==="KeyC"&&!n.repeat){ja();return}if(n.code==="KeyP"){n.repeat||Xd();return}if(n.code==="KeyE"){n.repeat||ip();return}if(n.code==="Space"){if(n.target?.tagName==="BUTTON"&&document.pointerLockElement!==yn)return;n.preventDefault(),n.repeat||rp()}else n.code==="KeyV"?n.repeat||sp():vi.add(n.code)}};window.onkeyup=n=>vi.delete(n.code);window.onpointerdown=n=>{if(!(bn||!oi.hidden)&&!(Le>=0)){if(Ge){n.target===yn&&(vr=n.pointerId,yn.setPointerCapture(vr),Yd(n));return}if(kn&&!n.target.closest("button")){if(n.pointerType==="mouse"&&n.target===yn&&!Ea){if(n.button!==0||document.pointerLockElement===yn)return;try{Promise.resolve(yn.requestPointerLock()).catch(Bc)}catch{Bc()}if(!Ea)return}Fd.contains(n.target)?lo=n.pointerId:(ao=n.pointerId,Dc=n.clientX,Nc=n.clientY),n.target.setPointerCapture(n.pointerId)}}};window.onpointermove=n=>{if(Ge){n.pointerId===vr&&Yd(n);return}if(n.pointerId===ao){const t=n.clientX-Dc,e=n.clientY-Nc;lp(en?e:t,en?-t:e,.005),Dc=n.clientX,Nc=n.clientY}if(n.pointerId===lo){const t=Fd.getBoundingClientRect(),e=n.clientX-t.x-54,i=n.clientY-t.y-54;vs.set(en?i:e,en?-e:i).divideScalar(42).clampLength(0,1),bh.style.transform="translate("+vs.x*42+"px,"+vs.y*42+"px)"}};window.onpointercancel=window.onpointerup=n=>{n.pointerId===vr&&(vr=-1),n.pointerId===ao&&(ao=-1),n.pointerId===lo&&(lo=-1,vs.set(0,0),bh.style.transform="")};const Es=document.createElement("div");Es.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(Es);function ni(n,t){if(n>=33.1&&t<-3.7&&t>-31.3||n>=22.15&&t<-16.01&&t>-24)return ie[7];if(Math.abs(n)<4.3)return null;const e=Math.floor((8-t)/8);return ie[e*2+(n>0?1:0)]}async function hf(n){const[t,e]=(await _a.get(ed(1,"base")[n])).trim().split("."),i=Uint8Array.from(atob(t),E=>E.charCodeAt(0)),s=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(s).arrayBuffer()),o=new DataView(r.buffer),a=o.getUint32(0,!0),l=o.getUint32(4,!0);if(8+13*a+l*2!==r.length||a>65535)throw Error("Invalid NPC data");const c=new Fe,u=new Float32Array(a*3),h=new Float32Array(a*3),f=new Float32Array(a*2),d=new Float32Array(a*3),g=new Float32Array(a*3),x=(E,A)=>r[8+E*a+A]+256*r[8+(E+1)*a+A],M=(E,A)=>E>=2**(A-1)?E-2**A:E;for(let E=0;E<a;E++){const A=E*3;for(let T=0;T<3;T++)u[A+T]=M(x(2*T,E),16)/12e3,h[A+T]=M(r[8+(10+T)*a+E],8)/127;f[E*2]=x(6,E)/65535,f[E*2+1]=x(8,E)/65535;const P=u[A],C=u[A+1],p=u[A+2],v=Vt.smoothstep(C,1.43,1.53),y=Vt.smoothstep(C,1.02,1.4);d[A+1]=.005*y,d[A+2]=.006*y*(1-v),g[A]=v*(.12*p-.0072*P),g[A+2]=v*(-.12*P-.0072*p)}const m=new Uint16Array(l);let _=0;for(let E=0;E<l;E++){if(_=_+o.getUint16(8+a*13+E*2,!0)&65535,_>=a)throw Error("NPC triangle outside vertex range");m[E]=_}c.setIndex(new Ee(m,1)),c.setAttribute("position",new Ee(u,3)),c.setAttribute("normal",new Ee(h,3)),c.setAttribute("uv",new Ee(f,2)),c.morphTargetsRelative=!0,c.morphAttributes.position=[new Ee(d,3),new Ee(g,3)];const b=await new lh().loadAsync("data:image/webp;base64,"+e);b.colorSpace=De;const S=new _e(c,new un({map:b,side:n?Je:Si,alphaTest:n?.42:0,roughness:.78,emissiveMap:b,emissive:7630968}));return S.receiveShadow=!0,S}function a_(n,t){const e=n.geometry.clone(),{position:i,uv:s,normal:r}=e.attributes,o=Vt.smoothstep;for(let a=0;a<i.count;a++){const l=i.getX(a),c=i.getY(a),u=i.getZ(a),h=o(c,1.485,1.545),f=Math.exp(-(((c-1.59)/.04)**2));i.setXYZ(a,l*(1+h*(.035+.09*f)),c-.012*h,u*(1-.052*h))}if(!t){let a=function(M,m,_){const b=f.length/3,S=24;m.forEach(([E,A,P,C,p],v)=>{for(let y=0;y<=S;y++){const T=y/S*Math.PI*2,I=Math.sin(T),D=Math.cos(T);if(f.push(M*A+C*I,E,P+p*D),g.push(I,0,D),d.push(_?.3+.04*I:.776+.02*I,_?.31+(E-l)*.8:.14+(E-.06)*.093),y<S&&v>0){const V=b+v*(S+1)+y;c.push(V-S-1,V-S,V,V-S,V+1,V)}}})};const l=.689,c=[],u=new Set,h=e.index.array;for(let M=0;M<h.length;M+=3){const m=[h[M],h[M+1],h[M+2]];if(m.every(_=>_<4500)){if(m.every(_=>i.getY(_)<.689))continue;for(const _ of m)i.getY(_)<.689&&u.add(_)}c.push(...m)}for(const M of u)i.setY(M,.689);const f=Array.from(i.array),d=Array.from(s.array),g=Array.from(r.array),x=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const M of[-1,1])a(M,x,!1),a(M,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(c);for(const[M,m,_]of[["position",f,3],["uv",d,2],["normal",g,3]])e.setAttribute(M,new le(m,_));e.morphAttributes.position=e.morphAttributes.position.map(M=>{const m=new Float32Array(f.length);return m.set(M.array),new Ee(m,3)})}return new _e(e,n.material)}function l_(n,t){const e=new un({color:15316848,metalness:.35,roughness:.38}),i=new un({color:1475718,roughness:.63}),s=new un({color:3153434,roughness:.63}),r=new un({color:1384748});function o(u,h,f,d,g,x){const M=new _e(h,f);return M.position.set(d,g,x),u.add(M),M}o(n,new Ji(.067,24,16),s,0,1.758,-.023).scale.set(1.06,.84,.96),o(n,new wn(.048,.008,8,32),i,0,1.719,-.016).rotation.x=Math.PI/2;for(let u=0;u<6;u++){const h=o(n,new wn(.059,.009,7,28),s,0,1.758,-.023);h.rotation.y=u*.53,h.scale.y=.84}for(const u of[-1,1])o(n,new wn(.031,.0028,8,32),r,u*.037,1.619,.153).scale.y=.87,o(n,new On(.004,.004,.137),e,u*.071,1.622,.089).rotation.y=-u*.15;o(n,new On(.015,.003,.003),e,0,1.626,.155);const l=new La([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(u=>new U(...u)));o(t,new po(l,48,.013,8),r,0,0,0);const c=o(t,new On(.179,.143,.07),i,-.088,1.018,.146);o(c,new On(.18,.066,.012),i,0,.033,.041),o(c,new On(.033,.023,.012),e,0,.002,.052),c.rotation.z=.14}const hn=[];function c_(){const e=new Uint16Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=2*Math.PI*(r/256-.5),a=Math.PI*(s/128-.5),l=(d,g,x,M)=>Math.exp(-(((o-d)/x)**2+((a-g)/M)**2)),c=l(-2.7,.19,.13,.53)*6,u=l(.25,.27,.14,.46)*5,h=l(1.98,.52,.32,.15)*7+l(-.9,.65,.4,.1)*4,f=[h+c+.14*u,h*.89+c*.14+u*.73,h*.8+.4*c+u,1];for(let d=0;d<4;d++)e[(s*256+r)*4+d]=Z0.toHalfFloat(f[d])}const i=new yr(e,256,128,Sn,Rs);return i.mapping=ua,i.needsUpdate=!0,i}const Vr=za?c_():null;async function Ni(n,t=3,e=null){const[i,s,r]=(await Yo(n,t)).split("."),o=Uint8Array.from(atob(i),b=>b.charCodeAt(0)),a=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),l=await new Response(a).arrayBuffer(),[c,u]=new Uint32Array(l,0,2);if(c>65535||8+c*21+u*2!==l.byteLength)throw Error("Invalid FBX part "+n);const h=new Uint8Array(l,8),f=new Fe;let d=0;function g(b,S,E,A=1,P=!1){const C=new E(c*S);for(let p=0;p<S;p++){const v=d*c;for(let y=0;y<c;y++){let T=h[v+y];E===Float32Array&&(T+=256*h[v+c+y],b==="position"&&T>=32768&&(T-=65536)),C[y*S+p]=T/A}d+=E===Float32Array?2:1}f.setAttribute(b,new Ee(C,S,P))}g("position",3,Float32Array,16e3),g("uv",2,Float32Array,65535),g("normal",3,Int8Array,1,!0),g("skinIndex",4,Uint8Array),g("skinWeight",4,Uint8Array,1,!0),f.setIndex(new Ee(new Uint16Array(l.slice(8+c*21)),1));const x=async b=>{const S=await new lh().loadAsync("data:image/webp;base64,"+b);return S.anisotropy=Se?2:4,S};if(t==="harpy"){const[b,S]=await Promise.all([x(s),x(r)]);b.colorSpace=De;const E=new yi(f,new un({map:b,normalMap:S,normalScale:new ct(.48,.48),side:Je,roughness:.57,envMap:Vr,envMapIntensity:.54}));return E.name="harpy",E.receiveShadow=!0,E.frustumCulled=!1,E}if(t===9){const[b,S]=await Promise.all([x(s),x(r)]);b.colorSpace=S.colorSpace=De;const E={Skin:{map:e[0].material.map,normalMap:e[0].material.normalMap,normalScale:new ct(.5,.5)},Eyes:{map:e[1].material.map,roughness:.21},"Honey brown":{color:8737586},Ivory:{map:b,roughness:.39},Sand:{map:S,roughness:.72},Camel:{color:10844245,roughness:.32},Sash:{color:7357222},Brass:{color:16235878,metalness:.78,roughness:.23},Scarf:{color:15911835}};let A=0;const P=Jf.groups.map(([p,v],y)=>(f.addGroup(A,v,y),A+=v,new un({side:Je,roughness:.55,envMap:Vr,envMapIntensity:.5,...E[p]})));if(A!==u)throw Error("Invalid Mira material groups");const C=new yi(f,P);return C.name="mira",C.receiveShadow=!0,C.frustumCulled=!1,C}const M=await x(n==="body"?await Yo(ph?"ultra":"skin"):s);M.colorSpace=De;const m=n==="body"?new Um({map:M,normalMap:await x(await Yo("normal")),normalScale:new ct(.85,.85),roughnessMap:await x(await Yo("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:Vr,envMapIntensity:.86,side:Je}):new un({map:M,roughness:n==="eyes"?.24:.76,side:Je});r&&(m.normalMap=await x(r),m.normalScale.setScalar(.55)),(n==="eyes"||n==="hair")&&(m.envMap=Vr,m.envMapIntensity=n==="eyes"?1.1:.35,m.roughness=n==="eyes"?.16:.42),n==="hair"&&(m.alphaTest=.37,m.alphaToCoverage=!0),t!==3&&(m.envMap=Vr,m.envMapIntensity=.43,m.roughness=.52,n==="kai"||n==="lin"?mp(m,t===6):n==="brown"||n==="hazel"?m.roughness=.16:(m.alphaTest=.32,m.color.set(t===5?4731178:6564150)));const _=new yi(f,m);return _.name=n,_.receiveShadow=!0,_.frustumCulled=!1,_}function h_(n){return n.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",i=e?t.geometry.clone():t.geometry,s=t.material.clone();if(t.name==="hair"&&s.color.set(4597046),e){const o=i.attributes.position,a=new Float32Array(o.count),l=Vt.smoothstep;for(let c=0;c<o.count;c++){const u=Math.abs(o.getX(c)),h=o.getY(c),f=o.getZ(c),d=l(f,-.05,.09),g=1.334+d*(.076+.03*l(u,0,.078))-.075*l(u,.115,.18),x=Math.min(h-1.229,g-h,.184-u),M=Math.min(h-1.292,1.517-h,.013-Math.abs(u-.092-.019*l(h,1.32,1.5))),m=1.043+.033*l(u,.04,.175),_=.802+(.136+.044*d)*l(u,.032,.192),b=Math.min(m-h,h-_,.218-u);if(a[c]=Math.max(x,M,b),x>0&&f>.17){const S=l(x,0,.028);o.setZ(c,f+S*(.003-.84*Math.max(0,f-.246)))}h>1.505&&h<1.623&&o.setX(c,o.getX(c)*(1-.084*Math.sin((h-1.505)*Math.PI/.118)))}i.setAttribute("fabricDistance",new Ee(a,1)),s.color.set(16769743),s.customProgramCacheKey=()=>"mali-swimwear-v1",s.onBeforeCompile=c=>{c.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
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
     `)}}const r=new yi(i,s);return r.name=t.name,r.receiveShadow=!0,r.frustumCulled=!1,r})}const zi=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function mp(n,t){n.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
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
  `)}}function gp(n){const t=n.getAttribute("normal");n.deleteAttribute("normal"),n.computeVertexNormals();const e=n.getAttribute("normal"),i=new U;for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),i.lengthSq()<.5&&(i.fromBufferAttribute(t,s),i.lengthSq()<.5&&i.set(0,1,0),i.normalize(),e.setXYZ(s,i.x,i.y,i.z))}function vp(n){const e=new Uint8Array(262144);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(s*256+r)*4,a=(r*157+s*97+r*s*17)%113/113,l=n?(r+s)%8<4:(r>>2^s>>2)&1,c=n?r%64<3||s%64<3:(r+s)%128<3,u=Math.floor(180+l*38+a*30-(c?43:0));e[o]=e[o+1]=e[o+2]=u,e[o+3]=255}const i=new yr(e,256,256);return i.wrapS=i.wrapT=ys,i.generateMipmaps=!0,i.minFilter=ii,i.magFilter=_n,i.needsUpdate=!0,i}function u_(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Vt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),u=s.getZ(a);const h=r(c,1.535,1.58)*(1-r(c,1.595,1.67));if(l*=1+.135*h,u+=.008*h*r(u,.01,.06),t.name==="parted"){const f=r(c,1.71,1.8);c+=f*(.03+.012*Math.cos(72*l)),l+=.026*f,u+=.021*f}if(t.name==="kai"){const f=r(c,.89,1.04)*(1-r(c,1.43,1.52))*(1-r(Math.abs(l),.17,.24));l*=1+.115*f,u*=1+.15*f;const d=r(c,.095,.2)*(1-r(c,.73,.92));if(l+=(l-Math.sign(l)*.082)*d*.17,u*=1+.15*d,c<.15){const g=1-r(c,.085,.15);l+=(l-Math.sign(l)*.082)*g*.17,u*=1+g*.095,c+=.012*g*r(c,.014,.045)}}s.setXYZ(a,l,c,u)}if(gp(e),t.name==="parted"&&i.color.set(16768957),t.name==="kai"){i.color.set(16777215);const a=vp(!1);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"arin-woven-2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vCut;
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
    `)}}const o=new yi(e,i);return o.name="arin-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function f_(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Vt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),u=s.getZ(a);const h=r(c,1.46,1.52)*(1-r(c,1.53,1.59));if(l*=1+.09*h,u+=h*.006*r(u,-.04,.01),t.name==="longhair"){const f=r(c,1.64,1.735);l-=.022*f,c+=.018*f;const d=1-r(u,-.115,-.06);c+=d*.055*(1-r(c,1.49,1.64)),u-=.018*d}if(t.name==="lin"){const f=r(c,.96,1.09)*(1-r(c,1.4,1.49))*(1-r(Math.abs(l),.13,.21));l*=1+.105*f,u+=.12*f*(u+.065);const d=r(c,.085,.19)*(1-r(c,.68,.92));l+=(l-Math.sign(l)*.082)*.24*d,u+=(u+.05)*.25*d;const g=1-r(c,.06,.13);l+=(l-Math.sign(l)*.082)*.135*g,u+=.012*g*r(u,-.025,.05)}s.setXYZ(a,l,c,u)}if(gp(e),t.name==="longhair"&&i.color.set(16762018),t.name==="lin"){i.color.set(16777215);const a=vp(!0);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"nara-teal-twill-v2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vTailor;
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
    `)}}const o=new yi(e,i);return o.name="nara-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function Xn(n,t,e=!1,i=!1,s=null){const r=new Ne,o=s?.profile??Ma[(s?.id??(i?4:e?3:t?2:1))-1];r.name=o.title,r.visible=!1,be.add(r);const a=[],l=new Ne;r.add(l);const c=new Tc,u=[];function h(C,p,v,y){const T=new Tc;return T.position.set(p,v,y),C.add(T),T}const f=[c];for(const C of[-1,1]){const p=h(c,C*.09,.94,0),v=h(p,0,-.42,0),y=h(v,0,-.42,0),T=h(c,C*.156,1.406,0),I=h(T,C*.064,-.25,-.025);u.push({hip:p,knee:v,ankle:y,arm:T,elbow:I}),f.push(p,v,y,T,I)}let d;if(e){for(const[C,p]of[-1,1].entries()){const{hip:v,knee:y,ankle:T,arm:I,elbow:D}=u[C];if(s){v.position.set(p*.082,...s.hip),y.position.set(0,...s.knee),T.position.set(0,...s.foot),I.position.set(p*s.shoulder[0],s.shoulder[1],s.shoulder[2]),D.position.set(p*s.elbow[0],0,s.elbow[1]);continue}v.position.set(p*.055,.961,-.003),y.position.set(p*.061,-.46,.015),T.position.set(p*.011,-.395,-.019),I.position.set(p*.162,1.404,.02),D.position.set(p*.143,-.21,-.008)}d=h(c,0,...s?s.neck:[1.5,.008]),f.push(d)}function g(C){const p=C.geometry,v=p.attributes.position,y=new Uint16Array(v.count*4),T=new Float32Array(v.count*4),I=Vt.smoothstep;for(let V=0;V<v.count;V++){const O=v.getX(V),X=v.getY(V),z=4*V,Q=O<0?1:6,nt=I(Math.abs(O),.149,.172)*I(X,t?.72:.65,t?.748:.72)*(1-I(X,1.32,1.47)),ht=(1-nt)*(1-I(X,.83,1.03))*I(Math.abs(O),0,.05),Rt=1-I(X,.45,.58),zt=1-I(X,.065,.15),Bt=1-I(X,1.1,1.21);y[z+1]=Q,y[z+2]=Q+1,y[z+3]=Q+2,T[z]=1-ht,T[z+1]=ht*(1-Rt),T[z+2]=ht*(Rt-zt),T[z+3]=ht*zt,nt>0&&(y[z+2]=Q+3,y[z+3]=Q+4,T[z]=1-nt-ht,T[z+2]=nt*(1-Bt),T[z+3]=nt*Bt)}p.setAttribute("skinIndex",new Ee(y,4)),p.setAttribute("skinWeight",new Ee(T,4));const D=new yi(p,C.material);return D.add(c),D.bind(new ga(f)),D.receiveShadow=!0,D.frustumCulled=!1,D}const x={phase:0,speed:0,pause:o.pause,goal:new U(o.goal[0],0,o.goal[1]),pace:1.04,blocked:0};function M(){const C=r.position,p=x.goal;do p.set((Math.random()-.5)*7.3,0,Vt.clamp(C.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(p.x-C.x,p.z-C.z)<4);x.pace=(t?.77:.86)+Math.random()*.4}function m(C,p,v=0){const y=s?.id===7?Vt.smoothstep(p,2.4,5):0,T=s?.id===7?1.48+.92*y:t?.99:1.08;x.phase=(x.phase+C/T)%1;const I=Vt.smoothstep(p,0,.79),D=Math.sin(x.phase*Math.PI*2),V=I*(.012+.037*(1-D*D));c.position.set(.021*D*I,-V,0);for(let O=0;O<2;O++){const{hip:X,knee:z,ankle:Q,arm:nt,elbow:ht}=u[O],Rt=(x.phase+O*.5)%1,zt=Math.max(0,Rt*2-1),Bt=I*Math.min(.405,T*.25)*(Rt<.5?1-4*Rt:-Math.cos(Math.PI*zt)),kt=I*(.096+.085*y)*Math.sin(Math.PI*zt)**2,K=.84-V-kt,J=Math.acos(Math.min(1,Math.hypot(K,Bt)/.84));X.rotation.x=-Math.atan2(Bt,K)-J,z.rotation.x=2*J,Q.rotation.x=-X.rotation.x-z.rotation.x,nt.rotation.x=Bt*.94,ht.rotation.x=-I*.13-Bt*.23-y*.55,v>0&&(X.rotation.x-=v*(O?.34:.67),z.rotation.x+=v*.8,nt.rotation.x+=v*(O?-.4:.4))}l.position.copy(c.position)}function _(){c.position.set(0,0,0);for(const{hip:C,knee:p,ankle:v,arm:y,elbow:T}of u)C.rotation.x=-1.52,p.rotation.x=1.66,v.rotation.x=-.14,y.rotation.x=-.32,T.rotation.x=-.91}function b(C){if(!r.visible)return;const p=r.position,v=x,y=v.goal,T=y.x-p.x,I=y.z-p.z,D=Math.hypot(T,I);if(v.pause>0){v.pause-=C,v.pause<=0&&D<.35&&M(),m(0,0);return}if(D<.05){v.pause=1+Math.random()*3,v.speed=0,m(0,0);return}const V=pt.x-p.x,O=pt.z-p.z,X=(V*T+O*I)/D,z=(V*I-O*T)/D;let Q=Math.atan2(T,I);if(X>0&&X<1.75&&Math.abs(z)<.98){const J=Math.abs(p.x)>2.9?-Math.sign(p.x*I||1):z>=0?-1:1;Q+=J*1.29*(1-Math.abs(z))*(1-X/2.4)}for(const J of hn){if(J.resident===r)continue;const dt=J.resident.position,Lt=dt.x-p.x,St=dt.z-p.z,Zt=(Lt*T+St*I)/D,Oe=(Lt*I-St*T)/D;Zt>0&&Zt<2&&Math.abs(Oe)<.94&&(Q+=(Oe>.04?-1:1)*1.38*(1-Math.abs(Oe))*(1-Zt/2.5))}const nt=Q-r.rotation.y,ht=Math.atan2(Math.sin(nt),Math.cos(nt));r.rotation.y+=Vt.clamp(ht,-C*3.3,C*3.3);const Rt=Math.min(v.pace,D*2.6)*Math.max(0,Math.cos(ht));v.speed+=Vt.clamp(Rt-v.speed,-C*3,C*1.8);const zt=Vt.clamp(p.x+Math.sin(r.rotation.y)*C*v.speed,-3.88,3.88),Bt=Vt.clamp(p.z+Math.cos(r.rotation.y)*C*v.speed,-71,7);let kt=Math.hypot(zt-p.x,Bt-p.z);const K=Math.hypot(zt-pt.x,Bt-pt.z);K<.66&&K<Math.hypot(V,O)&&(kt=0);for(const J of hn){if(J.resident===r)continue;const dt=J.resident.position;Math.hypot(zt-dt.x,Bt-dt.z)<.76&&(kt=0)}kt>0&&p.set(zt,p.y,Bt),v.blocked=kt<C*.08?v.blocked+C:0,v.blocked>1.15&&(M(),v.blocked=0),m(kt,kt/Math.max(C,1e-4))}if(e){r.add(c),c.updateMatrixWorld(!0);const C=new ga(f);for(const p of n)p.bind(C),r.add(p);for(const[p,v]of[-1,1].entries())if(s?.id!=="harpy"){if(s){u[p].arm.rotation.z=-v*(s.id===9?1.24:s.id===8?1.32:s.id===6?1.36:s.id===7?1.37:1.43),u[p].elbow.rotation.z=-v*.112;continue}u[p].arm.rotation.z=-v*.352,u[p].elbow.rotation.z=-v*.15}s?.id===8&&r.scale.set(1.035,.987,1.06),s?.id===7&&r.scale.set(1.055,1.032,1.055),i&&(r.scale.set(.965,.943,.97),x.pace=.94)}else{const C=g(n[0]);a.push(C,n[1]),r.add(C),l.add(n[1])}r.position.set(...o.spawn.slice(0,3)),r.rotation.y=o.spawn[3],r.visible=!0,En.shadow.needsUpdate=!0;const S=ye;ye=r,er(0,.009,0,.83,.62,.81),ye=S;function E(C){if(e){s&&(C+=o.pause*2),i&&(C+=3.4),d.rotation.y=Math.sin(C*.67)*.16,d.rotation.x=Math.cos(C*1.52)*.024;return}t&&(C+=2.19);for(const p of a)p.morphTargetInfluences[0]=Math.sin(C*1.78)*.5+.5,p.morphTargetInfluences[1]=Math.sin(C*.64)*.65+.18*Math.sin(C*1.17)}const A=new Ne;t&&(r.scale.set(.98,.916,.97),l.add(A),l_(A,l));const P=s?.id==="harpy"?[1.517,.088]:e?s?s.id===5?[1.645,.106]:[1.568,.063]:[1.616,.144]:[1.562,.15];return{resident:r,limbs:u,walker:l,lip:new U(0,...P),reach:v_(s?.id??(e?3:1)),stroll:x,animatedParts:a,roam:b,idleNPC:E,head:A,walkPose:m,sitPose:_,footShadow:r.children.find(C=>C.geometry===od)}}async function d_(){const n=await Ni("harpy","harpy"),e=Xn([n],!1,!0,!1,{id:"harpy",profile:Hc,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]});hn.push(e)}const Vl=new WeakMap;function p_(n){if(n.index.count<4500)return n;if(Vl.has(n))return Vl.get(n);const{position:t,uv:e}=n.attributes,i=new Map,s=new Uint32Array(t.count),r=[];for(let l=0;l<t.count;l++){const c=t.getY(l)>1.48?.018:.034,u=Math.round(t.getX(l)/c)+128*Math.round(t.getZ(l)/c)+16384*Math.round(t.getY(l)/c);let h=i.get(u);h===void 0&&(i.set(u,l),h=l),s[l]=Math.abs(e.getX(l)-e.getX(h))+Math.abs(e.getY(l)-e.getY(h))<.072?h:l}const o=n.index.array;for(let l=0;l<o.length;l+=3){const c=s[o[l]],u=s[o[l+1]],h=s[o[l+2]];c!==u&&c!==h&&u!==h&&r.push(c,u,h)}const a=new Fe;for(const[l,c]of Object.entries(n.attributes))a.setAttribute(l,c);return a.setIndex(r),Vl.set(n,a),a}function Hr(n){const t=[],e=[16777215,16748203,8760063,14263039,16764816,9306111];function i(a,l,c,u,h){const d=hn[a].resident.children.filter(_=>_.isSkinnedMesh).map(_=>{const b=_.material.clone();if(b.onBeforeCompile=_.material.onBeforeCompile,b.customProgramCacheKey=_.material.customProgramCacheKey,/body|eye|kai|lin|hair/i.test(_.name)||b.color.multiply(new Ut(e[h%6])),(n.casino||n.lounge)&&a>=4){const E=u==="staff"||u==="dealer",A=n.lounge?u==="performer":u==="dancer",P=b.onBeforeCompile,C=b.customProgramCacheKey(),p=[".022,.04,.095",".123,.014,.033",".018,.014,.017",".7,.59,.41",".06,.23,.23",".23,.11,.32"][h%6];b.customProgramCacheKey=()=>C+(n.lounge?"-xs-":"-nova-")+(E?"vest":A?n.volt&&h===4?"red":"glitter":p),b.onBeforeCompile=function(v,y){P.call(this,v,y);const T=E?"(high>waist && (across>.205 || (high>1.25 && across<(high-1.25)*.31)) ? vec3(.91,.82,.7) : vec3(.017,.011,.02))":A?"vec3(.58,.008,.035)*(0.78+1.7*pow(abs(sin(278.*vGarment.x)*cos(311.*vGarment.y)),9.))":"high>waist?vec3("+p+"):vec3(.025,.021,.034)";v.fragmentShader=v.fragmentShader.replace("high>waist?topDye:shortsDye",T).replace("h>1.056?jacket:suit",A?"vec3(.65,.006,.038)*(0.88+2.1*pow(abs(sin(220.*vTailor.x)*cos(310.*vTailor.y)),8.))":"h>1.056?jacket:suit").replace("float hem=0.635;","float hem=0.105;"),n.lounge&&A&&(!n.volt||h===2)&&(v.fragmentShader=v.fragmentShader.replace("vec3(.58,.008,.035)","vec3(.75,.8,.92)"))},A&&/hair/i.test(_.name)&&b.color.set([3938322,2626596,2168865,10906696,4595481][h-1]),A&&(b.roughness=.32,b.metalness=.13)}else if(u==="dj"){const E=b.onBeforeCompile,A=b.customProgramCacheKey();b.customProgramCacheKey=()=>A+"-b1-shirt",b.onBeforeCompile=function(P,C){E.call(this,P,C),P.fragmentShader=P.fragmentShader.replace("vec3(0.012,0.044,0.14)","vec3(.012,.009,.016)")}}else!n.lounge&&!n.casino&&u==="dancer"&&b.emissive&&b.map&&(b.emissiveMap=b.map,b.emissive.set(10686520));const S=new yi(_.geometry,b);return S.name=_.name,S.frustumCulled=!1,S.userData.detail=_.geometry,S.userData.far=u==="dj"?_.geometry:p_(_.geometry),S}),g=a===4?zi[0]:a===5?zi[1]:a===6?{...zi[1],id:8}:null,x=Xn(d,!1,!0,a===3,g);n.lower.add(x.resident),x.resident.position.set(l,me+(u==="dj"?.428:.023),-c);const M=h*2.39996;x.resident.scale.multiplyScalar(u==="dj"?h===1?.94:1:.98+.063*Math.sin(M));const m=u==="dj"?0:Math.PI+.52*Math.cos(M);x.resident.rotation.y=m,x.resident.name="B1 "+u+" "+h,t.push({n:x,x:l,d:c,yaw:m,phase:M,kind:u,variant:h,rest:x.limbs.map(_=>_.arm.rotation.z)})}if(n.lounge){let a=function(u,h,f,d,g,x,M){i(u,h,f,x,M);const m=t[t.length-1],_=m.n;return m.yaw=g,(x==="performer"||x==="dj")&&_.resident.traverse(b=>{b.isSkinnedMesh&&b.layers.enable(n.volt?4:3)}),_.resident.position.y=d,_.resident.rotation.y=g,x==="seated"&&(_.resident.position.y+=.09-_.limbs[0].hip.position.y*_.resident.scale.y,_.sitPose(),_.footShadow&&(_.footShadow.visible=!1)),_};a(4,0,13.91,1.23,0,"dj",2);for(const u of[-1,1])a(5,u*(n.volt?.65:2.22),n.roundStage?.d??12.61,n.volt?.85:1.54,0,"performer",u+3);a(n.volt?4:5,-3.05,4.78,.45,Math.PI/2,"staff",3);const l=a(5,1.1,5,.45,0,"server",4);vt(l.resident,Me,Jn,0,1.12,.33).scale.set(.41,.014,.41);const c=oo[12].group.clone();c.position.set(0,1.128,.33),l.resident.add(c);for(let u=0;u<3;u++)a(4+u,-1.54,3.06+u*2.08,1.29,-Math.PI/2,"seated",u),a(6-u,3.016,3.01+u*2.38,1.2,-Math.PI/2,"seated",u+3);if(n.volt){for(const u of[-1,1])for(let h=0;h<4;h++)for(let f=0;f<2;f++){const d=h*2+f+(u>0?8:0);a([4,6,3,5,2][d%5],u*(2.24+.85*f+.08*Math.sin(d)),8.98+h*.885+.09*Math.cos(d),.455,-u*1.5+.79*Math.sin(d*4),"dancer",d)}for(let u=0;u<2;u++)a([6,4][u],(u-.5)*3.28,11.77,.455,.65*Math.cos(u*4),"dancer",16+u)}else for(let u=0;u<4;u++)for(let h=0;h<7;h++){if(h===3&&u%2===0||h===6&&u===0)continue;const f=u*7+h;a([4,5,6,3,2][f%5],(h-3)*.94+.126*Math.sin(f*5),8.63+u*.91+.13*Math.cos(f*3),.455,Math.PI+1.74*Math.sin(f*7),"dancer",f)}n.troupe=t;return}if(n.casino){for(let a=0;a<5;a++){const l=Tn+(a-2)*1.048,c=ro-.77+.27*Math.abs(a-2);i(a%2?6:5,l,c,"dancer",a+1);const u=t[a];u.yaw=(a-2)*.19,u.n.resident.position.y=me+1.41,u.n.resident.scale.setScalar(1+.025*Math.sin(a*7)),u.n.resident.traverse(h=>{h.isSkinnedMesh&&h.layers.enable(2)})}ls.forEach(({x:a,d:l,kind:c,yaw:u},h)=>{if(Se&&c==="seated"&&h%3===0)return;i(c==="dealer"||c==="staff"?4:[4,5,6,4,4,5,6][h%7],a,l,c,7+h);const d=t[t.length-1];d.yaw=u,(c==="seated"||c==="player")&&(d.n.resident.position.y=me+(c==="player"?.615:Math.hypot(a-Tn,l-ro)<5?.81:.705)-d.n.limbs[0].hip.position.y*d.n.resident.scale.y+.09,d.n.sitPose(),d.n.footShadow&&(d.n.footShadow.visible=!1))}),n.troupe=t;return}if(n.velvet){i(5,-1.06,26,"performer",1),i(6,1.06,26,"performer",2),n.troupe=t;return}i(4,-.44,26.15,"dj",1),i(4,.44,26.14,"dj",2);const s=[5,4,6,3,4,5,6,4,5,2,6,4,5],r=Se?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27],o=Se?7:9;for(let a=0;a<o;a++)for(let l=0;l<r.length;l++){const c=a*r.length+l,u=17.87+a*(5.98/(o-1))+.11*Math.sin(c*2.47);!a&&r[l]>1.4||i(s[(c+4*a)%s.length],r[l]-(l===0?.17:0)+.085*Math.cos(c*1.84),u,"dancer",c+3)}n.troupe=t}function ca(n,t,e){const i=n.lower.visible&&(n.lounge||e.x>18),s=t*2*Math.PI*128/60;for(const{n:r,x:o,d:a,yaw:l,phase:c,kind:u,variant:h,rest:f}of n.troupe){const d=r.resident;if(d.visible=i,!i)continue;if(n.casino&&u!=="dancer"){const A=5+a-e.x,P=n.z+o-e.z;if(!nn&&A*Math.sin(At.rotation.y)+P*Math.cos(At.rotation.y)>3.6){d.visible=!1;continue}}const g=u==="dj",x=s+c,M=Math.sin(x*.5+c),m=.5+.5*Math.sin(x),_=r.limbs[0].hip.parent,b=u==="server"?2.16*Math.sin(t*.54):0,S=Math.hypot(e.x-n.side*(5+a+b),e.z-n.z-n.side*o);for(const A of d.children)A.isSkinnedMesh&&(A.geometry=!nn&&S<1.65?A.userData.detail:A.userData.far);if(n.lounge&&u==="server"){d.position.z=-a-b,d.rotation.y=Math.PI/2+1.57*Math.tanh(5*Math.cos(t*.54)),d.visible=S>.55,r.walkPose(Math.abs(d.position.z-(r.lastZ??d.position.z)),1.17*Math.abs(Math.cos(t*.54))),r.lastZ=d.position.z;for(const{arm:A,elbow:P}of r.limbs)A.rotation.x=-.36,P.rotation.x=-1.19;continue}if(n.casino&&u!=="dancer"||n.lounge&&(u==="staff"||u==="seated")){if(d.visible=S>.45,!d.visible)continue;const A=u==="staff"||u==="dealer";d.rotation.y=l+.058*M,r.idleNPC(t+c),_.rotation.z=.018*M;for(let P=0;P<2;P++){const{arm:C,elbow:p}=r.limbs[P];C.rotation.z=f[P]+(2*P-1)*.09,C.rotation.x=A?-.48+.33*Math.sin(t*1.6+c+P):-.22+.08*M,p.rotation.x=A?-.78+.24*M:-.74+.24*Math.cos(t+c+P)}continue}const E=g||nn?0:Math.sign(o-n.side*(e.z-n.z))*.43*(1-Vt.smoothstep(S,.18,.7));if(d.position.x=o+E,!nn&&!g&&Math.hypot(e.x-n.side*(5+a),e.z-n.z-n.side*d.position.x)<.36){d.visible=!1;continue}if(d.rotation.y=l+.17*M,n.casino||u==="performer"){const A=Vt.smoothstep((t+h*.56)%8,6.4,7.95);d.rotation.y+=2*Math.PI*A+.15*Math.sin(t*2.4)}_.position.set(.033*M,-(g?.016:.044)*m,0),_.rotation.z=.042*M,r.idleNPC(t+c);for(let A=0;A<2;A++){const{arm:P,elbow:C,hip:p,knee:v,ankle:y}=r.limbs[A],T=2*A-1,I=g?0:Vt.smoothstep(Math.sin(.164*x+T*2+c),-.22,.67),D=.08+(g?.1:.24)*m;p.rotation.x=-D+.043*M*T,v.rotation.x=D*2,y.rotation.x=-D,P.rotation.z=f[A]+T*(g?.04:.16+.13*I),P.rotation.x=g?-.59+.16*Math.sin(x*.43+T):-.17-I*2.36+.13*M*T,C.rotation.x=g?-.85+.21*Math.cos(x*.43+T):-.84+.51*I+.17*Math.cos(x+T)}}}const Bi=document.querySelector("#djView");let nn=!1;const uf=new dn;function ja(){!nn&&Bi.hidden||(nn?(At.rotation.copy(uf),At.fov=70,At.updateProjectionMatrix()):uf.copy(At.rotation),nn=!nn,Bi.textContent=nn?"Exit DJ view":"DJ view",Bi.blur())}Bi.onclick=ja;function m_(n){const t=ie[3],e=ni(pt.x,pt.z),i=e?.casino&&pt.x>32&&!de&&ho.hidden&&(Jd.hidden||!!$t);Bi.hidden=!i&&(pt.x<22.1||e!==t),nn&&(n||Bi.hidden||He)&&ja();const s=i?nn?"Exit casino view":"Casino view":nn?"Exit DJ view":"DJ view";if(Bi.textContent!==s&&(Bi.textContent=s),!nn)return;if(Qt.resident.visible=!1,Ke.visible=!1,i){At.fov=Math.max(55,2*Math.atan(.86/At.aspect)*180/Math.PI),At.updateProjectionMatrix(),At.position.set(34.15,me+2.48,e.z+Tn),At.rotation.set(.012,-Math.PI/2,0,"YXZ");return}const r=Math.max(52,2*Math.atan(.73/At.aspect)*180/Math.PI);At.fov!==r&&(At.fov=r,At.updateProjectionMatrix()),At.position.set(32.77,me+2.55,t.z),At.rotation.set(-.23,Math.PI/2,0,"YXZ")}const g_=Promise.all([..._a.values(),...td]).then(async()=>{ya(92,"Preparing characters · "+$f);const n=await Promise.all([hf(0),hf(1)]),t=n.map((a,l)=>a_(a,l===1));hn.push(Xn(n,!1),Xn(t,!0));const e=await Promise.all([Ni("body"),Ni("jean"),Ni("shirt"),Ni("eyes"),Ni("hair")]);hn.push(Xn(e,!1,!0),Xn(h_(e),!1,!0,!0));let i,s,r;for(const a of zi){const l=await Promise.all(a.parts.map(c=>Ni(c,a.id)));a.id===5&&(i=u_(l)),a.id===6&&(r=l,s=f_(l)),hn.push(Xn(l,!1,!0,!1,a))}Qt=Xn(i,!1,!0,!1,{...zi[0],id:7}),ap(),hn.push(Xn(s,!1,!0,!1,{...zi[1],id:8}));const o=await Ni("mira",9,r);hn.push(Xn([o],!1,!0,!1,{...zi[1],id:9})),await d_(),Hr(ie[0]),typeof location<"u"&&location.hash==="#volt"&&(pt.set(-1,1.61,ie[0].z),At.rotation.set(-.02,Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=-Math.PI/2,Gi(0,0,0)),Hr(ie[2]),typeof location<"u"&&location.hash==="#xs"&&(pt.set(-1,1.61,ie[2].z),At.rotation.set(-.02,Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=-Math.PI/2,Gi(0,0,0)),Hr(ie[3]),Hr(ie[5]),Hr(ie[7]),Jy(),typeof location<"u"&&location.hash==="#spa"&&(pt.set(1.05,1.61,ie[19].z),At.rotation.set(-.055,-Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=Math.PI/2,Gi(0,0,0)),_a.clear()});function v_(n){return n==="harpy"?new U(.069,-.264,-.024):n<=2?new U(.012,-.362,.152):n<=4?new U(.198,-.345,0):n===5?new U(.441,0,.061):new U(.36,0,.057)}const Vc=1.55,ff=.52;let Ts=null;function x_(n){if(!n.bag.length){n.bag=["hand","arm","shoulder"];for(let t=2;t>0;t--){const e=Math.floor(Math.random()*(t+1));[n.bag[t],n.bag[e]]=[n.bag[e],n.bag[t]]}n.bag[2]===n.spot&&([n.bag[0],n.bag[2]]=[n.bag[2],n.bag[0]])}n.spot=n.bag.pop(),n.from=n.to??0,n.to=n.spot==="hand"?1:n.spot==="arm"?.26+Math.random()*.24:0,n.start=n.tap,n.next=n.tap+2.1+Math.random()*.85}function fo(n,t,e,i){const s=n.limbs[0].arm.parent,r=n.limbs[0].hip.position.y;s.quaternion.setFromAxisAngle(t,e),s.position.set(0,-r,0).applyQuaternion(s.quaternion),s.position.y+=r-i;const o=Math.acos(Math.max(0,1-i/.91));for(const a of n.limbs)a.hip.quaternion.copy(s.quaternion).invert(),a.hip.rotateX(-o),a.knee.rotation.x=2*o,a.ankle.rotation.x=-o;n.walker.position.copy(s.position),n.walker.quaternion.copy(s.quaternion)}const Ra=new U(1,0,0);function xp(n){n.leaning&&(fo(n.npc,Ra,0,0),fo(Qt,Ra,0,0),n.leaning=!1)}function M_(n,t){const e=n.npc.resident,i=Qt.resident,s=n.npc.lip,r=new U(.081*n.sign,1.635,.043);i.localToWorld(r);const o=e.position.clone().sub(r);o.y=0;const a=o.length();o.normalize().applyQuaternion(i.quaternion.clone().invert());const l=new U(o.z,0,-o.x),c=n.npc.limbs[0].hip.position.y,u=s.y-c,h=a-s.z*e.scale.z-.008,f=Math.min(.42,Math.max(0,h*.64)),d=(u*Math.sin(f)+s.z*Math.cos(f))*e.scale.z,g=new U(.081*n.sign,0,.043).dot(o);let x=Math.asin(Vt.clamp((a-d-.005)/.69,0,.58));for(let E=0;E<2;E++){const A=.665*Math.sin(x)+g*(1-Math.cos(x));x+=Vt.clamp((a-d-.005)/i.scale.x-A,-.035,.035)}const M=Math.atan2(r.x-e.position.x,r.z-e.position.z),m=Math.atan2(i.position.x-e.position.x,i.position.z-e.position.z),_=M-m;e.rotation.y=m+t*Math.atan2(Math.sin(_),Math.cos(_));const b=(c+u*Math.cos(f)-s.z*Math.sin(f))*e.scale.y,S=r.y-i.scale.y*(.665*(1-Math.cos(x))+g*Math.sin(x))-b;if(fo(n.npc,Ra,f*t,Math.max(0,-S)*t),fo(Qt,l,x*t,Vt.clamp(S/Qt.resident.scale.y,0,.23)*t),$t&&i.visible&&!Kn){const E=Qt.limbs[0].arm.parent;i.worldToLocal(Ke.position),Ke.position.applyQuaternion(E.quaternion).add(E.position),i.localToWorld(Ke.position),Ke.quaternion.premultiply(i.quaternion.clone().invert()).premultiply(E.quaternion).premultiply(i.quaternion)}n.leaning=!0}function y_(n){n.tap>=n.next&&x_(n);const t=Qt.limbs[n.sign>0?1:0],e=t.arm.getWorldPosition(new U),i=t.elbow.getWorldPosition(new U),s=t.elbow.localToWorld(new U(.345*n.sign,0,.045)),r=Vt.smoothstep(n.tap-n.start,0,.72);let o=Vt.lerp(n.from,n.to,r);$t&&n.sign<0&&cn&&(o=Math.min(o,.42));const a=o<.5?e.lerp(i,o*2):i.lerp(s,2*o-1),l=n.npc.resident.position.clone().sub(a);return l.y=0,a.addScaledVector(l.normalize(),.077-.038*o),a.y+=.035*(1-o),a}function df(n){n.limb.arm.quaternion.copy(n.restArm),n.limb.elbow.quaternion.copy(n.restElbow),n.npc.stroll.speed=0,n.npc.stroll.pause=.25,n.npc.stroll.blocked=0,n.npc.passed=n.tap>0&&Math.hypot(pt.x-n.npc.resident.position.x,pt.z-n.npc.resident.position.z)<=Vc,n.npc.retry=n.npc.passed?0:1.25,Ts=null}function __(n){const e=n.resident.position.clone().sub(Qt.resident.position),i=new U(1,0,0).applyQuaternion(Qt.resident.quaternion),s=i.dot(e)>=0?1:-1,o=new U(-e.z,0,e.x).dot(i)*s>=0?1:-1,a=n.limbs[o===1?1:0],l=a.arm.quaternion.clone(),c=a.elbow.quaternion.clone(),u=n.reach.clone();u.x*=o,Ts={npc:n,limb:a,restArm:l,restElbow:c,side:o,sign:s,reach:u,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}}function S_(n,t,e){const{npc:i,limb:s,restArm:r,restElbow:o,side:a,sign:l,reach:c}=n,u=i.resident,h=u.position,{arm:f,elbow:d}=s,g=pt.x-h.x,x=pt.z-h.z,M=Math.hypot(g,x);if(xp(n),n.age+=t,!n.withdraw&&(!e||M>1.92||!n.tap&&n.age>4||n.tap&&(M>.79||Math.hypot(pt.x-n.anchor.x,pt.z-n.anchor.z)>.018))&&(n.withdraw=1),n.withdraw){const z=1-Math.exp(-18*t);f.quaternion.slerp(r,z),d.quaternion.slerp(o,z),n.withdraw+=t,n.withdraw>=1.27&&df(n);return}const m=Math.atan2(g,x)-u.rotation.y,_=Math.atan2(Math.sin(m),Math.cos(m));if(u.rotation.y+=Vt.clamp(_,-t*5,t*5),!n.tap){const z=Math.min(Math.max(0,M-.66),t*.94*Math.max(0,Math.cos(_))),Q=l*(-g*Math.cos(Qt.resident.rotation.y)+x*Math.sin(Qt.resident.rotation.y)),nt=Q<.54&&M<1.28&&Math.abs(_)<.42,ht=nt?Math.min(z,.36*t):z,Rt=nt?Math.min(.72*t,.55-Q)*a:0,zt=h.x+(g*ht+x*Rt)/(M||1),Bt=h.z+(x*ht-g*Rt)/(M||1);if((z>0||Rt)&&(Math.abs(zt)>3.88||Bt>7||Bt<-71||hn.some(K=>{const J=K.resident.position;return K!==i&&Math.hypot(J.x-zt,J.z-Bt)<.76}))){df(n);return}h.set(zt,h.y,Bt);const kt=Math.hypot(ht,Rt);if(i.walkPose(kt,kt/Math.max(t,.001)),nt||M>.674||Math.abs(_)>.12)return;n.anchor=pt.clone(),i.walkPose(0,0),r.copy(f.quaternion),o.copy(d.quaternion)}n.tap+=t,n.tap>=ff+10.1&&n.kiss<2.25&&(n.kiss||!cn)&&(n.kiss+=t);const b=Vt.smoothstep(n.kiss,0,.85)*(1-Vt.smoothstep(n.kiss,1.35,2.2)),S=y_(n);u.worldToLocal(S);const E=S.sub(f.position),A=d.position.length(),P=c.length(),C=Math.sqrt(Math.max(0,(A+P-.006)**2-E.x**2-E.z**2)),p=Vt.clamp(-E.y-C,0,.195);b>0?M_(n,b):p>0&&(fo(i,Ra,0,p),n.leaning=!0,E.y+=p);const v=E.length();E.normalize();const y=Math.min(A+P-.002,Math.max(.16,v)),T=(y*y+A*A-P*P)/(2*y),I=new U(a*.68,-1,0);I.addScaledVector(E,-I.dot(E)).normalize(),I.multiplyScalar(Math.sqrt(Math.max(0,A*A-T*T))).addScaledVector(E,T);const D=new Wi().setFromUnitVectors(d.position.clone().normalize(),I.clone().normalize()),V=E.multiplyScalar(y).sub(I).normalize().applyQuaternion(D.clone().invert()),O=new Wi().setFromUnitVectors(c.clone().normalize(),V),X=Vt.smoothstep(n.tap,.07,ff)*(1-.98*b);f.quaternion.copy(r).slerp(D,X),d.quaternion.copy(o).slerp(O,X)}function b_(n){const t=pt.z<7.5&&kn&&!!Qt&&!Ge&&!de&&!He&&!zn&&Math.abs(pt.x)<4.12;let e=null,i=Vc;for(const s of hn){const r=s.resident.position,o=Math.hypot(pt.x-r.x,pt.z-r.z);if(o>Vc&&(s.passed=!1,s.retry=0),s.retry>0){s.retry-=n;continue}!t||Ts||s.passed||!s.resident.visible||o>i||(e=s,i=o)}return e&&__(e),t}function A_(n,t){const e=b_(n);for(const i of hn)Ts?.npc===i?S_(Ts,n,e):i.roam(n),i.idleNPC(t),i.animatedParts.length&&(i.head.rotation.y=.12*i.animatedParts[1].morphTargetInfluences[1],i.head.position.y=.005*i.animatedParts[1].morphTargetInfluences[0])}function pf(n,t){for(const{resident:e}of hn)if(Math.hypot(n-e.position.x,t-e.position.z)<.49)return!1;return ha(n,t)}function ha(n,t){if(ws(n,t))return jy(Ga-t,n-br);if(t>7.5||t<-71.5)return!1;const e=ni(n,t);if(!e)return!0;const i=Math.abs(n)-5,s=e.side*(t-e.z);return i<-.46?!0:e.underground&&i>8.55?e.casino?fd(s,i):e.velvet?dy(s,i):gh(s,i):e.roundStage&&Math.hypot(s,i-e.roundStage.d)<e.roundStage.r+.26||e.lounge&&i<.56&&Math.abs(s)>1.53||i>(e.lounge?12:8.58)||Math.abs(s)>3.52?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l)}let ee=0;function w_(n){ee+=n;const t=pt,e=de||bn||!oi.hidden?0:n*(Ah!==-1||vi.has("ShiftLeft")||vi.has("ShiftRight")?5:2.4),i=Math.ceil(e/.09)||1;for(let d=0;d<i;d++){const g=t.x+Qr.x*e/i,x=t.z+Qr.z*e/i;pf(g,t.z)&&(t.x=g),pf(t.x,x)&&(t.z=x)}for(const d of ie){const g=Math.abs(t.z-d.z)<85&&(Math.abs(t.x)<6.5||d.side===Math.sign(t.x)||Math.abs(t.z-d.z)<26);d.stock.visible=Math.abs(t.z-d.z)<18,d.front.visible=d.instances.visible=g}const s=ni(t.x,t.z),r=Math.abs(t.x)-5,a=(s?.lounge&&r>1.4&&r<8.6?.17*Vt.smoothstep(s.z-t.z,1.25,1.55):0)+.19*Vt.smoothstep(r,-.7,-.24)+(s?.club?.25*Vt.smoothstep(r,-.09,.95):0),l=s?.underground&&r>8.55;de||(ws(t.x,t.z)?t.y=1.61+Id(t.x-br):l?t.y=1.61+(s.casino&&r>=17?me:Sa(r)):t.y=Vt.damp(t.y,1.61+a,13,n));for(const d of[ie[0],ie[2]])d.lower.visible=s===d||Math.abs(t.z-d.z)<5.5&&t.x>=-5&&t.x<4,d.mirror.visible=s===d&&r>0,d.lower.visible&&(d.ball&&(d.ball.rotation.y=ee*.63),d.beams.forEach((g,x)=>{g.rotation.z=(x%2?-1:1)*(.54+.24*Math.sin(ee*1.5+x*.76)),g.rotation.x=.35*Math.sin(ee*1.1+x)}),ca(d,ee,t));const c=ie[3];c.lower.visible=s===c&&r>0,c.lower.visible&&c.beams.forEach((d,g)=>{d.rotation.x=.11+.16*Math.sin(ee*.87+g*.73),d.rotation.z=(g<8?-.184*(g-3.5):-.48*(g-9.5))+.14*Math.sin(ee*1.23+g*.47)}),ca(c,ee,t),ie[5].lower.visible=s===ie[5]&&r>0,my(ie[5],ee),ie[7].lower.visible=s===ie[7]&&r>0,ca(ie[7],ee,t);const u=Le<0&&Ch();ho.hidden=!u,u&&(ho.textContent="Play "+u.name+(Se?"":" [P]"));const h=s&&r>0,f=s===ie[19]&&h?"GLOW  /  BAAN MALI ↑ BACK RIGHT":s?.casino&&h?l?r<16.6?"NOVA  /  CASINO STAIRS":"NOVA  /  CASINO   •   ROUND BAR":"NOVA  /  CASINO → BACK RIGHT":s?.velvet&&h?l?r<16.6?"VELVET  /  B1 STAIRS":"VELVET  /  LIVE STAGE":"VELVET  /  B1 → BACK RIGHT":l?r<16.6?"WOOD BALL  /  B1 STAIRS":"WOOD BALL  /  UNDERGROUND PARTY":s?.underground&&h?"WOOD BALL  /  B1 → BACK RIGHT":h?s.name+"  /  "+(s.club?"DJ CLUB":s.pool?"SNOOKER LOUNGE":"SPORTS BAR"):"";if(Es.textContent!==f&&(Es.textContent=f),cy(t,s,r),Wy(t,ee),ke.intensity=h?Math.min(1,r/3)*9:0,h&&(ke.position.set(s.side*9.3,2.8,s.z+(s.club?Math.cos(ee*.93)*.86:0)),ke.color.set(s.club?s.color:16764315)),s?.volt&&h&&(ke.position.set(-9.6,2.74,s.z+2),ke.color.set(16763790),Yt.position.set(-12.65,4.72,s.z),Yt.target.position.set(-15.36,1.53,s.z+.53*Math.sin(ee)),Yt.color.set(16772325),Yt.intensity=31,fs.forEach((d,g)=>{d.position.set(g<2?-14.77:g===2?-10:-17.1,g<2?2.9:3.2,s.z+[2.43,-2.43,-2.3,0][g]),d.color.set(g===2?16755833:g===3?16768967:16716329),d.intensity=g<2?13+3*Math.sin(ee*5+g):8})),s===ie[2]&&h){const d=s;ke.position.set(-10,2.73,d.z+1.68),ke.color.set(16763783),Yt.position.set(-15,4.75,d.z),Yt.target.position.set(-17.5,1.45,d.z+1.1*Math.sin(ee)),Yt.color.set(16772576),Yt.intensity=35,fs.forEach((g,x)=>{g.position.set(-14.45-2.9*(x>>1),3.63,d.z+(x%2?-2.1:2.1)),g.color.set(x%2?10046207:2612991),g.intensity=10+3*Math.sin(ee*6+x)})}if(l){const d=r>16.55;ke.position.set(t.x,t.y+1.01,t.z),ke.color.set(d?16725622:16765357),ke.intensity=d?20:8,Yt.intensity=d?65+9*Math.sin(ee*13.4):0,d&&s.casino?(ke.color.set(16769202),ke.intensity=5,fs.forEach((g,x)=>{const M=x*Math.PI/2+ee*.19;g.position.set(45+2.6*Math.cos(M),me+3.96,s.z+Tn+2.6*Math.sin(M)),g.color.set([16746666,11314175,16763794,16768681][x]),g.intensity=17}),Yt.position.set(42.2,1.11,s.z+Tn),Yt.target.position.set(45,me+1.35,s.z+Tn+.6*Math.cos(ee)),Yt.color.set(16772047),Yt.intensity=27,Yt.shadow.needsUpdate=!Se):d&&s.velvet?(ke.color.set(16768693),ke.intensity=6,fs.forEach((g,x)=>{g.position.set(x<2?24.5+x*3:30.37,me+2.75,s.z+[-1.8,1.4,-1.22,1.22][x]),g.color.set([16755529,16772558,16728679,8490239][x]),g.intensity=x<2?13:9+2*Math.sin(ee*1.82+x)}),Yt.position.set(29,.19,s.z),Yt.target.position.set(31,me+.65,s.z+.82*Math.sin(ee)),Yt.color.set(16768959),Yt.intensity=28,Yt.shadow.needsUpdate=!Se):d&&(nn&&ke.position.set(27,me+2.93,s.z),fs.forEach((g,x)=>{g.position.set(x<2?25.3:28.8,me+2.63,s.z+(x%2?1.67:-1.67)),g.color.set([16711745,16717641,16713266,6638335][x]),g.intensity=18+4*Math.sin(ee*6.7+x)}),Yt.position.set(29.9,.22,s.z),Yt.target.position.set(27.6+1.6*Math.sin(ee),me,s.z+2.2*Math.sin(ee*1.3)),Yt.color.set(16716890),Yt.shadow.needsUpdate=!Se)}for(const{tile:d,venue:g}of ld){const x=1.65+.27*Math.sin(ee*2.2+g.z);d.material.color.setRGB(x,x,x)}}const E_=new Gm,Qr=new U;g_.then(async()=>{ya(96,"Preparing lights and reflections"),await new Promise(n=>requestAnimationFrame(()=>n())),await Qe.compileAsync?.(be,At),Qe.render(be,At),ya(100,"Ready"),requestAnimationFrame(()=>{GM.remove(),Hn(),kn=!0,Qe.setAnimationLoop(T_)})}).catch(n=>{console.error(n),Qf.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function T_(){const n=Math.min(E_.getDelta(),.06);if(Ge){n_(n);return}if(Le>=0){ee+=n,ca(ie[7],ee,pt),Qe.render(be,At);return}Qr.set(vs.x+Number(vi.has("KeyD"))-Number(vi.has("KeyA")),0,vs.y+Number(vi.has("KeyS"))-Number(vi.has("KeyW"))),Qr.clampLength(0,1).applyAxisAngle(At.up,At.rotation.y);const t=pt.x,e=pt.z;w_(n),Gi(n,pt.x-t,pt.z-e),ep(n),np(),A_(n,ee),m_(Qr.lengthSq()>.001),bn||oa(),Zy(),Qe.render(be,At)}
