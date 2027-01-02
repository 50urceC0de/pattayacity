(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Rp="harpy",Cp="HARPY",Pp=[1.52,.009,.78,-.42],Ip=[2.18,-8.25],Up=5,Lp={harpy:[["assets/aa38a955-543f-468d-85a6-46c63e0085d9/4b3b807e-6440-4df5-9d62-0db2326f0550.bin",7e5,"1f08f6c5935d"],["assets/aa38a955-543f-468d-85a6-46c63e0085d9/d75c22a7-eb91-4a0f-97a5-102cb04d2010.bin",392274,"019946ea4f8f"]]},Wc={id:Rp,title:Cp,spawn:Pp,goal:Ip,pause:Up,parts:Lp};const qc="180",Dp=0,Bh=1,Np=2,xf=1,Mf=2,vi=3,Ei=0,dn=1,Ve=2,qi=0,vs=1,li=2,kh=3,Vh=4,Fp=5,ds=100,Op=101,zp=102,Bp=103,kp=104,Vp=200,Hp=201,Gp=202,Wp=203,Wl=204,ql=205,qp=206,Xp=207,jp=208,Kp=209,Yp=210,Jp=211,Zp=212,Qp=213,$p=214,Xl=0,jl=1,Kl=2,lr=3,Yl=4,Jl=5,Zl=6,Ql=7,La=0,t0=1,Da=2,Xi=0,e0=1,yf=2,n0=3,i0=4,s0=5,r0=6,o0=7,Hh="attached",a0="detached",_f=300,cr=301,hr=302,pa=303,$l=304,Na=306,Ss=1e3,ms=1001,ma=1002,En=1003,l0=1004,Ao=1005,Sn=1006,Qa=1007,si=1008,pn=1009,Sf=1010,bf=1011,eo=1012,Xc=1013,bs=1014,$n=1015,Ps=1016,jc=1017,Kc=1018,no=1020,Af=35902,wf=35899,Ef=1021,Tf=1022,bn=1023,io=1026,so=1027,Yc=1028,Jc=1029,Rf=1030,Zc=1031,Qc=1033,ea=33776,na=33777,ia=33778,sa=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37808,lc=37809,cc=37810,hc=37811,uc=37812,fc=37813,dc=37814,pc=37815,mc=37816,gc=37817,vc=37818,xc=37819,Mc=37820,yc=37821,_c=36492,Sc=36494,bc=36495,Ac=36283,wc=36284,Ec=36285,Tc=36286,c0=3200,h0=3201,Fa=0,u0=1,Hi="",ze="srgb",ur="srgb-linear",ga="linear",de="srgb",Us=7680,Gh=519,f0=512,d0=513,p0=514,Cf=515,m0=516,g0=517,v0=518,x0=519,Rc=35044,Wh="300 es",ri=2e3,va=2001;class yr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qh=1234567;const Kr=Math.PI/180,fr=180/Math.PI;function oi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function $c(n,t){return(n%t+t)%t}function M0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function y0(n,t,e){return n!==t?(e-n)/(t-n):0}function Yr(n,t,e){return(1-e)*n+e*t}function _0(n,t,e,i){return Yr(n,t,1-Math.exp(-e*i))}function S0(n,t=1){return t-Math.abs($c(n,t*2)-t)}function b0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function A0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function w0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function E0(n,t){return n+Math.random()*(t-n)}function T0(n){return n*(.5-Math.random())}function R0(n){n!==void 0&&(qh=n);let t=qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function C0(n){return n*Kr}function P0(n){return n*fr}function I0(n){return(n&n-1)===0&&n!==0}function U0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function L0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function D0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),M=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*M,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*M,a*c);break;case"ZYZ":n.set(l*M,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function he(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Bt={DEG2RAD:Kr,RAD2DEG:fr,generateUUID:oi,clamp:jt,euclideanModulo:$c,mapLinear:M0,inverseLerp:y0,lerp:Yr,damp:_0,pingpong:S0,smoothstep:b0,smootherstep:A0,randInt:w0,randFloat:E0,randFloatSpread:T0,seededRandom:R0,degToRad:C0,radToDeg:P0,isPowerOfTwo:I0,ceilPowerOfTwo:U0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:D0,normalize:he,denormalize:Zn};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ki{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],M=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=M,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==M){let x=1-a;const m=l*f+c*d+h*M+u*v,y=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const w=Math.sqrt(b),A=Math.atan2(w,m*y);x=Math.sin(x*A)/w,a=Math.sin(a*A)/w}const _=a*y;if(l=l*x+f*_,c=c*x+d*_,h=h*x+M*_,u=u*x+v*_,x===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],M=r[o+3];return t[e]=a*M+h*u+l*d-c*f,t[e+1]=l*M+h*f+c*u-a*d,t[e+2]=c*M+h*d+a*f-l*u,t[e+3]=h*M-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),M=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*M,this._y=c*d*u-f*h*M,this._z=c*h*M+f*d*u,this._w=c*h*u-f*d*M;break;case"YXZ":this._x=f*h*u+c*d*M,this._y=c*d*u-f*h*M,this._z=c*h*M-f*d*u,this._w=c*h*u+f*d*M;break;case"ZXY":this._x=f*h*u-c*d*M,this._y=c*d*u+f*h*M,this._z=c*h*M+f*d*u,this._w=c*h*u-f*d*M;break;case"ZYX":this._x=f*h*u-c*d*M,this._y=c*d*u+f*h*M,this._z=c*h*M-f*d*u,this._w=c*h*u+f*d*M;break;case"YZX":this._x=f*h*u+c*d*M,this._y=c*d*u+f*h*M,this._z=c*h*M-f*d*u,this._w=c*h*u-f*d*M;break;case"XZY":this._x=f*h*u-c*d*M,this._y=c*d*u-f*h*M,this._z=c*h*M+f*d*u,this._w=c*h*u+f*d*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new U,Xh=new Ki;class Xt{constructor(t,e,i,s,r,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],M=i[8],v=s[0],x=s[3],m=s[6],y=s[1],b=s[4],_=s[7],w=s[2],A=s[5],P=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*x+a*b+l*A,r[6]=o*m+a*_+l*P,r[1]=c*v+h*y+u*w,r[4]=c*x+h*b+u*A,r[7]=c*m+h*_+u*P,r[2]=f*v+d*y+M*w,r[5]=f*x+d*b+M*A,r[8]=f*m+d*_+M*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,M=e*u+i*f+s*d;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/M;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tl.makeScale(t,e)),this}rotate(t){return this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tl=new Xt;function Pf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function N0(){const n=ro("canvas");return n.style.display="block",n}const jh={};function oo(n){n in jh||(jh[n]=!0,console.warn(n))}function F0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Kh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){const n={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ur]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:Kh,fromXYZ:Yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Kh,fromXYZ:Yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),n}const le=O0();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class z0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ls===void 0&&(Ls=ro("canvas")),Ls.width=t.width,Ls.height=t.height;const s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ro("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bi(e[i]/255)*255):e[i]=bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let B0=0;class th{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?z0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let k0=0;const nl=new U;class Ze extends yr{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,i=ms,s=ms,r=Sn,o=si,a=bn,l=pn,c=Ze.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=oi(),this.name="",this.source=new th(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=_f;Ze.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,i=0,s=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],M=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(M-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(M+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(d+1)/2,w=(m+1)/2,A=(h+f)/4,P=(u+v)/4,R=(M+x)/4;return b>_&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=P/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=P/r,s=R/r),this.set(i,s,r,e),this}let y=Math.sqrt((x-M)*(x-M)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(x-M)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class V0 extends yr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Ze(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new th(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends V0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class If extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class H0 extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),Eo.subVectors(this.max,Tr),Ds.subVectors(t.a,Tr),Ns.subVectors(t.b,Tr),Fs.subVectors(t.c,Tr),Ui.subVectors(Ns,Ds),Li.subVectors(Fs,Ns),ns.subVectors(Ds,Fs);let e=[0,-Ui.z,Ui.y,0,-Li.z,Li.y,0,-ns.z,ns.y,Ui.z,0,-Ui.x,Li.z,0,-Li.x,ns.z,0,-ns.x,-Ui.y,Ui.x,0,-Li.y,Li.x,0,-ns.y,ns.x,0];return!il(e,Ds,Ns,Fs,Eo)||(e=[1,0,0,0,1,0,0,0,1],!il(e,Ds,Ns,Fs,Eo))?!1:(To.crossVectors(Ui,Li),e=[To.x,To.y,To.z],il(e,Ds,Ns,Fs,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fi=[new U,new U,new U,new U,new U,new U,new U,new U],Xn=new U,wo=new Zi,Ds=new U,Ns=new U,Fs=new U,Ui=new U,Li=new U,ns=new U,Tr=new U,Eo=new U,To=new U,is=new U;function il(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){is.fromArray(n,r);const a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=i.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const G0=new Zi,Rr=new U,sl=new U;class Qi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):G0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);const e=Rr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(sl)),this.expandByPoint(Rr.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const di=new U,rl=new U,Ro=new U,Di=new U,ol=new U,Co=new U,al=new U;class eh{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rl.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(rl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Di.dot(this.direction),l=-Di.dot(Ro),c=Di.lengthSq(),h=Math.abs(1-o*o);let u,f,d,M;if(h>0)if(u=o*l-a,f=o*a-l,M=r*h,u>=0)if(f>=-M)if(f<=M){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-M?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=M?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rl).addScaledVector(Ro,f),d}intersectSphere(t,e){di.subVectors(t.center,this.origin);const i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,s,r){ol.subVectors(e,t),Co.subVectors(i,t),al.crossVectors(ol,Co);let o=this.direction.dot(al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);const l=a*this.direction.dot(Co.crossVectors(Di,Co));if(l<0)return null;const c=a*this.direction.dot(ol.cross(Di));if(c<0||l+c>o)return null;const h=-a*Di.dot(al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,M,v,x){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,M,v,x)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,M,v,x){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=M,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,M=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+M*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=M+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,M=c*h,v=c*u;e[0]=f+v*a,e[4]=M*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-M,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,M=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=M+d*a,e[1]=d+M*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,M=a*h,v=a*u;e[0]=l*h,e[4]=M*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-M,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,M=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=M*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+M,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,M=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-M,e[2]=M*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,q0)}lookAt(t,e,i){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ni.crossVectors(i,xn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ni.crossVectors(i,xn)),Ni.normalize(),Po.crossVectors(xn,Ni),s[0]=Ni.x,s[4]=Po.x,s[8]=xn.x,s[1]=Ni.y,s[5]=Po.y,s[9]=xn.y,s[2]=Ni.z,s[6]=Po.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],M=i[2],v=i[6],x=i[10],m=i[14],y=i[3],b=i[7],_=i[11],w=i[15],A=s[0],P=s[4],R=s[8],p=s[12],g=s[1],S=s[5],T=s[9],L=s[13],I=s[2],N=s[6],O=s[10],W=s[14],k=s[3],Z=s[7],tt=s[11],lt=s[15];return r[0]=o*A+a*g+l*I+c*k,r[4]=o*P+a*S+l*N+c*Z,r[8]=o*R+a*T+l*O+c*tt,r[12]=o*p+a*L+l*W+c*lt,r[1]=h*A+u*g+f*I+d*k,r[5]=h*P+u*S+f*N+d*Z,r[9]=h*R+u*T+f*O+d*tt,r[13]=h*p+u*L+f*W+d*lt,r[2]=M*A+v*g+x*I+m*k,r[6]=M*P+v*S+x*N+m*Z,r[10]=M*R+v*T+x*O+m*tt,r[14]=M*p+v*L+x*W+m*lt,r[3]=y*A+b*g+_*I+w*k,r[7]=y*P+b*S+_*N+w*Z,r[11]=y*R+b*T+_*O+w*tt,r[15]=y*p+b*L+_*W+w*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],M=t[3],v=t[7],x=t[11],m=t[15];return M*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+x*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],M=t[12],v=t[13],x=t[14],m=t[15],y=u*x*c-v*f*c+v*l*d-a*x*d-u*l*m+a*f*m,b=M*f*c-h*x*c-M*l*d+o*x*d+h*l*m-o*f*m,_=h*v*c-M*u*c+M*a*d-o*v*d-h*a*m+o*u*m,w=M*u*l-h*v*l-M*a*f+o*v*f+h*a*x-o*u*x,A=e*y+i*b+s*_+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=y*P,t[1]=(v*f*r-u*x*r-v*s*d+i*x*d+u*s*m-i*f*m)*P,t[2]=(a*x*r-v*l*r+v*s*c-i*x*c-a*s*m+i*l*m)*P,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*P,t[4]=b*P,t[5]=(h*x*r-M*f*r+M*s*d-e*x*d-h*s*m+e*f*m)*P,t[6]=(M*l*r-o*x*r-M*s*c+e*x*c+o*s*m-e*l*m)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*P,t[8]=_*P,t[9]=(M*u*r-h*v*r-M*i*d+e*v*d+h*i*m-e*u*m)*P,t[10]=(o*v*r-M*a*r+M*i*c-e*v*c-o*i*m+e*a*m)*P,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*P,t[12]=w*P,t[13]=(h*v*s-M*u*s+M*i*f-e*v*f-h*i*x+e*u*x)*P,t[14]=(M*a*s-o*v*s-M*i*l+e*v*l+o*i*x-e*a*x)*P,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,M=r*u,v=o*h,x=o*u,m=a*u,y=l*c,b=l*h,_=l*u,w=i.x,A=i.y,P=i.z;return s[0]=(1-(v+m))*w,s[1]=(d+_)*w,s[2]=(M-b)*w,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+m))*A,s[6]=(x+y)*A,s[7]=0,s[8]=(M+b)*P,s[9]=(x-y)*P,s[10]=(1-(f+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Os.set(s[0],s[1],s[2]).length();const o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);const c=1/r,h=1/o,u=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ri,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let M,v;if(l)M=r/(o-r),v=o*r/(o-r);else if(a===ri)M=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===va)M=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=M,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ri,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let M,v;if(l)M=1/(o-r),v=o/(o-r);else if(a===ri)M=-2/(o-r),v=-(o+r)/(o-r);else if(a===va)M=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=M,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Os=new U,jn=new $t,W0=new U(0,0,0),q0=new U(1,1,1),Ni=new U,Po=new U,xn=new U,Jh=new $t,Zh=new Ki;class mn{constructor(t=0,e=0,i=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Uf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let X0=0;const Qh=new U,zs=new Ki,pi=new $t,Io=new U,Cr=new U,j0=new U,K0=new Ki,$h=new U(1,0,0),tu=new U(0,1,0),eu=new U(0,0,1),nu={type:"added"},Y0={type:"removed"},Bs={type:"childadded",child:null},ll={type:"childremoved",child:null};class ve extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new U,e=new mn,i=new Ki,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Xt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Io.copy(t):Io.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Cr,Io,this.up):pi.lookAt(Io,Cr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(pi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y0),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,K0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),M=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),M.length>0&&(i.nodes=M)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ve.DEFAULT_UP=new U(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new U,mi=new U,cl=new U,gi=new U,ks=new U,Vs=new U,iu=new U,hl=new U,ul=new U,fl=new U,dl=new oe,pl=new oe,ml=new oe;class kn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),mi.subVectors(i,e),cl.subVectors(t,e);const o=Kn.dot(Kn),a=Kn.dot(mi),l=Kn.dot(cl),c=mi.dot(mi),h=mi.dot(cl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,M=(o*h-a*l)*f;return r.set(1-d-M,M,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return dl.setScalar(0),pl.setScalar(0),ml.setScalar(0),dl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,i),ml.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dl,r.x),o.addScaledVector(pl,r.y),o.addScaledVector(ml,r.z),o}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),mi.subVectors(t,e),Kn.cross(mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Kn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return kn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ks.subVectors(s,i),Vs.subVectors(r,i),hl.subVectors(t,i);const l=ks.dot(hl),c=Vs.dot(hl);if(l<=0&&c<=0)return e.copy(i);ul.subVectors(t,s);const h=ks.dot(ul),u=Vs.dot(ul);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ks,o);fl.subVectors(t,r);const d=ks.dot(fl),M=Vs.dot(fl);if(M>=0&&d<=M)return e.copy(r);const v=d*c-l*M;if(v<=0&&c>=0&&M<=0)return a=c/(c-M),e.copy(i).addScaledVector(Vs,a);const x=h*M-d*u;if(x<=0&&u-h>=0&&d-M>=0)return iu.subVectors(r,s),a=(u-h)/(u-h+(d-M)),e.copy(s).addScaledVector(iu,a);const m=1/(x+v+f);return o=v*m,a=f*m,e.copy(i).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Lt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=$c(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gl(o,r,t+1/3),this.g=gl(o,r,t),this.b=gl(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const i=Lf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return le.workingToColorSpace(tn.copy(this),t),Math.round(jt(tn.r*255,0,255))*65536+Math.round(jt(tn.g*255,0,255))*256+Math.round(jt(tn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(tn.copy(this),e);const i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=ze){le.workingToColorSpace(tn.copy(this),t);const e=tn.r,i=tn.g,s=tn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Uo);const i=Yr(Fi.h,Uo.h,e),s=Yr(Fi.s,Uo.s,e),r=Yr(Fi.l,Uo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Lt;Lt.NAMES=Lf;let J0=0;class Ci extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=vs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=ql,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wl&&(i.blendSrc=this.blendSrc),this.blendDst!==ql&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ie extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Mi=Z0();function Z0(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Q0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=jt(n,-65504,65504),Mi.floatView[0]=n;const t=Mi.uint32View[0],e=t>>23&511;return Mi.baseTable[e]+((t&8388607)>>Mi.shiftTable[e])}function $0(n){const t=n>>10;return Mi.uint32View[0]=Mi.mantissaTable[Mi.offsetTable[t]+(n&1023)]+Mi.exponentTable[t],Mi.floatView[0]}class tm{static toHalfFloat(t){return Q0(t)}static fromHalfFloat(t){return $0(t)}}const ke=new U,Lo=new at;let em=0;class Re{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rc&&(t.usage=this.usage),t}}class Df extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Nf extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class re extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}}let nm=0;const Nn=new $t,vl=new ve,Hs=new U,Mn=new Zi,Pr=new Zi,Ke=new U;class Ue extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pf(t)?Nf:Df)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Mn.min,Pr.min),Mn.expandByPoint(Ke),Ke.addVectors(Mn.max,Pr.max),Mn.expandByPoint(Ke)):(Mn.expandByPoint(Pr.min),Mn.expandByPoint(Pr.max))}Mn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(t,c),Ke.add(Hs)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new U,l[R]=new U;const c=new U,h=new U,u=new U,f=new at,d=new at,M=new at,v=new U,x=new U;function m(R,p,g){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,p),u.fromBufferAttribute(i,g),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,p),M.fromBufferAttribute(r,g),h.sub(c),u.sub(c),d.sub(f),M.sub(f);const S=1/(d.x*M.y-M.x*d.y);isFinite(S)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(u,-d.y).multiplyScalar(S),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-M.x).multiplyScalar(S),a[R].add(v),a[p].add(v),a[g].add(v),l[R].add(x),l[p].add(x),l[g].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,p=y.length;R<p;++R){const g=y[R],S=g.start,T=g.count;for(let L=S,I=S+T;L<I;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const b=new U,_=new U,w=new U,A=new U;function P(R){w.fromBufferAttribute(s,R),A.copy(w);const p=a[R];b.copy(p),b.sub(w.multiplyScalar(w.dot(p))).normalize(),_.crossVectors(A,p);const S=_.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,S)}for(let R=0,p=y.length;R<p;++R){const g=y[R],S=g.start,T=g.count;for(let L=S,I=S+T;L<I;L+=3)P(t.getX(L+0)),P(t.getX(L+1)),P(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const M=t.getX(f+0),v=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,M),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(M,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,M=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[M++]=c[d++]}return new Re(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const su=new $t,ss=new eh,Do=new Qi,ru=new U,No=new U,Fo=new U,Oo=new U,xl=new U,zo=new U,ou=new U,Bo=new U;class be extends ve{constructor(t=new Ue,e=new ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(xl.fromBufferAttribute(u,t),o?zo.addScaledVector(xl,h):zo.addScaledVector(xl.sub(e),h))}e.add(zo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Do.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Do,ru)===null||ss.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),ss.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,v=f.length;M<v;M++){const x=f[M],m=o[x.materialIndex],y=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let _=y,w=b;_<w;_+=3){const A=a.getX(_),P=a.getX(_+1),R=a.getX(_+2);s=ko(this,m,t,i,c,h,u,A,P,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const M=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=M,m=v;x<m;x+=3){const y=a.getX(x),b=a.getX(x+1),_=a.getX(x+2);s=ko(this,o,t,i,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let M=0,v=f.length;M<v;M++){const x=f[M],m=o[x.materialIndex],y=Math.max(x.start,d.start),b=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let _=y,w=b;_<w;_+=3){const A=_,P=_+1,R=_+2;s=ko(this,m,t,i,c,h,u,A,P,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const M=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let x=M,m=v;x<m;x+=3){const y=x,b=x+1,_=x+2;s=ko(this,o,t,i,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function im(n,t,e,i,s,r,o,a){let l;if(t.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:n}}function ko(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,No),n.getVertexPosition(l,Fo),n.getVertexPosition(c,Oo);const h=im(n,t,e,i,No,Fo,Oo,ou);if(h){const u=new U;kn.getBarycoord(ou,No,Fo,Oo,u),s&&(h.uv=kn.getInterpolatedAttribute(s,a,l,c,u,new at)),r&&(h.uv1=kn.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=kn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};kn.getNormal(No,Fo,Oo,f.normal),h.face=f,h.barycoord=u}return h}class Vn extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;M("z","y","x",-1,-1,i,e,t,o,r,0),M("z","y","x",1,-1,i,e,-t,o,r,1),M("x","z","y",1,1,t,i,e,s,o,2),M("x","z","y",1,-1,t,i,-e,s,o,3),M("x","y","z",1,-1,t,e,i,s,r,4),M("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function M(v,x,m,y,b,_,w,A,P,R,p){const g=_/P,S=w/R,T=_/2,L=w/2,I=A/2,N=P+1,O=R+1;let W=0,k=0;const Z=new U;for(let tt=0;tt<O;tt++){const lt=tt*S-L;for(let bt=0;bt<N;bt++){const It=bt*g-T;Z[v]=It*y,Z[x]=lt*b,Z[m]=I,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[x]=0,Z[m]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(bt/P),u.push(1-tt/R),W+=1}}for(let tt=0;tt<R;tt++)for(let lt=0;lt<P;lt++){const bt=f+lt+N*tt,It=f+lt+N*(tt+1),kt=f+(lt+1)+N*(tt+1),Vt=f+(lt+1)+N*tt;l.push(bt,It,Vt),l.push(It,kt,Vt),k+=6}a.addGroup(d,k,p),d+=k,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function dr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function an(n){const t={};for(let e=0;e<n.length;e++){const i=dr(n[e]);for(const s in i)t[s]=i[s]}return t}function sm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ff(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Of={clone:dr,merge:an};var rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class zf extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new U,au=new at,lu=new at;class ln extends zf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,au,lu),e.subVectors(lu,au)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Kr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gs=-90,Ws=1;class am extends ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Gs,Ws,t,e);s.layers=this.layers,this.add(s);const r=new ln(Gs,Ws,t,e);r.layers=this.layers,this.add(r);const o=new ln(Gs,Ws,t,e);o.layers=this.layers,this.add(o);const a=new ln(Gs,Ws,t,e);a.layers=this.layers,this.add(a);const l=new ln(Gs,Ws,t,e);l.layers=this.layers,this.add(l);const c=new ln(Gs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class nh extends Ze{constructor(t=[],e=cr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lm extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new nh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:qi});r.uniforms.tEquirect.value=e;const o=new be(s,r),a=e.minFilter;return e.minFilter===si&&(e.minFilter=Sn),new am(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Ie extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cm={type:"move"};class Ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const x=e.getJointPose(v,i),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,M=.005;c.inputState.pinching&&f>d+M?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-M&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Bf extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class hm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new U;class xa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ih extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qs;const Ir=new U,Xs=new U,js=new U,Ks=new at,Ur=new at,kf=new $t,Vo=new U,Lr=new U,Ho=new U,cu=new at,yl=new at,hu=new at;class Vf extends ve{constructor(t=new ih){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hm(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new xa(i,3,0,!1)),qs.setAttribute("uv",new xa(i,2,3,!1))}this.geometry=qs,this.material=t,this.center=new at(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),kf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-js.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Go(Vo.set(-.5,-.5,0),js,o,Xs,s,r),Go(Lr.set(.5,-.5,0),js,o,Xs,s,r),Go(Ho.set(.5,.5,0),js,o,Xs,s,r),cu.set(0,0),yl.set(1,0),hu.set(1,1);let a=t.ray.intersectTriangle(Vo,Lr,Ho,!1,Ir);if(a===null&&(Go(Lr.set(-.5,.5,0),js,o,Xs,s,r),yl.set(0,1),a=t.ray.intersectTriangle(Vo,Ho,Lr,!1,Ir),a===null))return;const l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:kn.getInterpolation(Ir,Vo,Lr,Ho,cu,yl,hu,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Go(n,t,e,i,s,r){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ur.x=r*Ks.x-s*Ks.y,Ur.y=s*Ks.x+r*Ks.y):Ur.copy(Ks),n.copy(t),n.x+=Ur.x,n.y+=Ur.y,n.applyMatrix4(kf)}const uu=new U,fu=new oe,du=new oe,um=new U,pu=new $t,Wo=new U,_l=new Qi,mu=new $t,Sl=new eh;class Ai extends be{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wo),this.boundingBox.expandByPoint(Wo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wo),this.boundingSphere.expandByPoint(Wo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(s),t.ray.intersectsSphere(_l)!==!1&&(mu.copy(s).invert(),Sl.copy(t.ray).applyMatrix4(mu),!(this.boundingBox!==null&&Sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Sl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new oe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;fu.fromBufferAttribute(s.attributes.skinIndex,t),du.fromBufferAttribute(s.attributes.skinWeight,t),uu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=du.getComponent(r);if(o!==0){const a=fu.getComponent(r);pu.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(um.copy(uu).applyMatrix4(pu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Cc extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}}class _r extends Ze{constructor(t=null,e=1,i=1,s,r,o,a,l,c=En,h=En,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gu=new $t,fm=new $t;class Ma{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:fm;gu.multiplyMatrices(a,e[r]),gu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ma(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new _r(e,t,t,bn,$n);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Cc),this.bones.push(o),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=i[s];t.boneInverses.push(a.toArray())}return t}}class vu extends Re{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ys=new $t,xu=new $t,qo=[],Mu=new Zi,dm=new $t,Dr=new be,Nr=new Qi;class As extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),Mu.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Mu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),Nr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(i),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),xu.multiplyMatrices(i,Ys),Dr.matrixWorld=xu,Dr.raycast(t,qo);for(let o=0,a=qo.length;o<a;o++){const l=qo[o];l.instanceId=r,l.object=this,e.push(l)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(s*this.count),s,this.count,Yc,$n));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bl=new U,pm=new U,mm=new Xt;class ki{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=bl.subVectors(i,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||mm.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new Qi,gm=new at(.5,.5),Xo=new U;class sh{constructor(t=new ki,e=new ki,i=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ri,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],M=r[8],v=r[9],x=r[10],m=r[11],y=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,m-M,w-y).normalize(),s[1].setComponents(c+o,d+h,m+M,w+y).normalize(),s[2].setComponents(c+a,d+u,m+v,w+b).normalize(),s[3].setComponents(c-a,d-u,m-v,w-b).normalize(),i)s[4].setComponents(l,f,x,_).normalize(),s[5].setComponents(c-l,d-f,m-x,w-_).normalize();else if(s[4].setComponents(c-l,d-f,m-x,w-_).normalize(),e===ri)s[5].setComponents(c+l,d+f,m+x,w+_).normalize();else if(e===va)s[5].setComponents(l,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);const e=gm.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rh extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ya=new U,_a=new U,yu=new $t,Fr=new eh,jo=new Qi,Al=new U,_u=new U;class vm extends ve{constructor(t=new Ue,e=new rh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ya.fromBufferAttribute(e,s-1),_a.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ya.distanceTo(_a);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;yu.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(yu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),M=Math.min(h.count,o.start+o.count);for(let v=d,x=M-1;v<x;v+=c){const m=h.getX(v),y=h.getX(v+1),b=Ko(this,t,Fr,l,m,y,v);b&&e.push(b)}if(this.isLineLoop){const v=h.getX(M-1),x=h.getX(d),m=Ko(this,t,Fr,l,v,x,M-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),M=Math.min(f.count,o.start+o.count);for(let v=d,x=M-1;v<x;v+=c){const m=Ko(this,t,Fr,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Ko(this,t,Fr,l,M-1,d,M-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ko(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(ya.fromBufferAttribute(a,s),_a.fromBufferAttribute(a,r),e.distanceSqToSegment(ya,_a,Al,_u)>i)return;Al.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Al);if(!(c<t.near||c>t.far))return{distance:c,point:_u.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class xm extends Ze{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hf extends Ze{constructor(t,e,i=bs,s,r,o,a=En,l=En,c,h=io,u=1){if(h!==io&&h!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new th(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Gf extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class pr extends Ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tn extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let M=0;const v=[],x=i/2;let m=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function y(){const _=new U,w=new U;let A=0;const P=(e-t)/i;for(let R=0;R<=r;R++){const p=[],g=R/r,S=g*(e-t)+t;for(let T=0;T<=s;T++){const L=T/s,I=L*l+a,N=Math.sin(I),O=Math.cos(I);w.x=S*N,w.y=-g*i+x,w.z=S*O,u.push(w.x,w.y,w.z),_.set(N,P,O).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-g),p.push(M++)}v.push(p)}for(let R=0;R<s;R++)for(let p=0;p<r;p++){const g=v[p][R],S=v[p+1][R],T=v[p+1][R+1],L=v[p][R+1];(t>0||p!==0)&&(h.push(g,S,L),A+=3),(e>0||p!==r-1)&&(h.push(S,T,L),A+=3)}c.addGroup(m,A,0),m+=A}function b(_){const w=M,A=new at,P=new U;let R=0;const p=_===!0?t:e,g=_===!0?1:-1;for(let T=1;T<=s;T++)u.push(0,x*g,0),f.push(0,g,0),d.push(.5,.5),M++;const S=M;for(let T=0;T<=s;T++){const I=T/s*l+a,N=Math.cos(I),O=Math.sin(I);P.x=p*O,P.y=x*g,P.z=p*N,u.push(P.x,P.y,P.z),f.push(0,g,0),A.x=N*.5+.5,A.y=O*.5*g+.5,d.push(A.x,A.y),M++}for(let T=0;T<s;T++){const L=w+T,I=S+T;_===!0?h.push(I,I+1,L):h.push(I+1,I,L),R+=3}c.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oh extends Ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new U,_=new U,w=new U;for(let A=0;A<e.length;A+=3)d(e[A+0],b),d(e[A+1],_),d(e[A+2],w),l(b,_,w,y)}function l(y,b,_,w){const A=w+1,P=[];for(let R=0;R<=A;R++){P[R]=[];const p=y.clone().lerp(_,R/A),g=b.clone().lerp(_,R/A),S=A-R;for(let T=0;T<=S;T++)T===0&&R===A?P[R][T]=p:P[R][T]=p.clone().lerp(g,T/S)}for(let R=0;R<A;R++)for(let p=0;p<2*(A-R)-1;p++){const g=Math.floor(p/2);p%2===0?(f(P[R][g+1]),f(P[R+1][g]),f(P[R][g])):(f(P[R][g+1]),f(P[R+1][g+1]),f(P[R+1][g]))}}function c(y){const b=new U;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){const y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const _=x(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(_,1-w)}M(),u()}function u(){for(let y=0;y<o.length;y+=6){const b=o[y+0],_=o[y+2],w=o[y+4],A=Math.max(b,_,w),P=Math.min(b,_,w);A>.9&&P<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){const _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function M(){const y=new U,b=new U,_=new U,w=new U,A=new at,P=new at,R=new at;for(let p=0,g=0;p<r.length;p+=9,g+=6){y.set(r[p+0],r[p+1],r[p+2]),b.set(r[p+3],r[p+4],r[p+5]),_.set(r[p+6],r[p+7],r[p+8]),A.set(o[g+0],o[g+1]),P.set(o[g+2],o[g+3]),R.set(o[g+4],o[g+5]),w.copy(y).add(b).add(_).divideScalar(3);const S=x(w);v(A,g+0,y,S),v(P,g+2,b,S),v(R,g+4,_,S)}}function v(y,b,_,w){w<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=w/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oh(t.vertices,t.indices,t.radius,t.details)}}class ah extends oh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ah(t.radius,t.detail)}}class Pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,s=[],r=[],o=[],a=new U,l=new $t;for(let d=0;d<=t;d++){const M=d/t;s[d]=this.getTangentAt(M,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const M=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,M))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let M=1;M<=t;M++)r[M].applyMatrix4(l.makeRotationAxis(s[M],d*M)),o[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wf extends Pi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mm extends Wf{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function lh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Yo=new U,wl=new lh,El=new lh,Tl=new lh;class go extends Pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Yo.subVectors(s[0],s[1]).add(s[0]),c=Yo);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let M=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),M<1e-4&&(M=v),x<1e-4&&(x=v),wl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,M,v,x),El.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,M,v,x),Tl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,M,v,x)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),El.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Tl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(wl.calc(l),El.calc(l),Tl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Su(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ym(n,t){const e=1-n;return e*e*t}function _m(n,t){return 2*(1-n)*n*t}function Sm(n,t){return n*n*t}function Jr(n,t,e,i){return ym(n,t)+_m(n,e)+Sm(n,i)}function bm(n,t){const e=1-n;return e*e*e*t}function Am(n,t){const e=1-n;return 3*e*e*n*t}function wm(n,t){return 3*(1-n)*n*n*t}function Em(n,t){return n*n*n*t}function Zr(n,t,e,i,s){return bm(n,t)+Am(n,e)+wm(n,i)+Em(n,s)}class Tm extends Pi{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rm extends Pi{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y),Zr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cm extends Pi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pm extends Pi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Im extends Pi{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends Pi{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y),Jr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Um extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Su(a,l.x,c.x,h.x,u.x),Su(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var Lm=Object.freeze({__proto__:null,ArcCurve:Mm,CatmullRomCurve3:go,CubicBezierCurve:Tm,CubicBezierCurve3:Rm,EllipseCurve:Wf,LineCurve:Cm,LineCurve3:Pm,QuadraticBezierCurve:Im,QuadraticBezierCurve3:qf,SplineCurve:Um});class Oa extends Ue{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,f=new at,d=new U,M=new U,v=new U;let x=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-x,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:x=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-x,d.z=m*0,M.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(M)}for(let y=0;y<=e;y++){const b=i+y*h*s,_=Math.sin(b),w=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*w,o.push(u.x,u.y,u.z),f.x=y/e,f.y=A/(t.length-1),a.push(f.x,f.y);const P=l[3*A+0]*_,R=l[3*A+1],p=l[3*A+0]*w;c.push(P,R,p)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){const _=b+y*t.length,w=_,A=_+t.length,P=_+t.length+1,R=_+1;r.push(w,A,R),r.push(P,R,A)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.points,t.segments,t.phiStart,t.phiLength)}}class hi extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],M=[],v=[],x=[];for(let m=0;m<h;m++){const y=m*f-o;for(let b=0;b<c;b++){const _=b*u-r;M.push(_,-y,0),v.push(0,0,1),x.push(b/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const b=y+c*m,_=y+c*(m+1),w=y+1+c*(m+1),A=y+1+c*m;d.push(b,_,A),d.push(_,w,A)}this.setIndex(d),this.setAttribute("position",new re(M,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ch extends Ue{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new U,M=new at;for(let v=0;v<=s;v++){for(let x=0;x<=i;x++){const m=r+x/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),M.x=(d.x/e+1)/2,M.y=(d.y/e+1)/2,h.push(M.x,M.y)}u+=f}for(let v=0;v<s;v++){const x=v*(i+1);for(let m=0;m<i;m++){const y=m+x,b=y,_=y+i+1,w=y+i+2,A=y+1;a.push(b,_,A),a.push(_,w,A)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ch(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ii extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,f=new U,d=[],M=[],v=[],x=[];for(let m=0;m<=i;m++){const y=[],b=m/i;let _=0;m===0&&o===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),M.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),x.push(A+_,1-b),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){const b=h[m][y+1],_=h[m][y],w=h[m+1][y],A=h[m+1][y+1];(m!==0||o>0)&&d.push(b,_,A),(m!==i-1||l<Math.PI)&&d.push(_,w,A)}this.setIndex(d),this.setAttribute("position",new re(M,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rn extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=i;d++)for(let M=0;M<=s;M++){const v=M/s*r,x=d/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(v),u.y=(t+e*Math.cos(x))*Math.sin(v),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(M/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let M=1;M<=s;M++){const v=(s+1)*d+M-1,x=(s+1)*(d-1)+M-1,m=(s+1)*(d-1)+M,y=(s+1)*d+M;o.push(v,x,y),o.push(x,m,y)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sr extends Ue{constructor(t=new qf(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new at;let h=new U;const u=[],f=[],d=[],M=[];v(),this.setIndex(M),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function v(){for(let b=0;b<e;b++)x(b);x(r===!1?e:0),y(),m()}function x(b){h=t.getPointAt(b/e,h);const _=o.normals[b],w=o.binormals[b];for(let A=0;A<=s;A++){const P=A/s*Math.PI*2,R=Math.sin(P),p=-Math.cos(P);l.x=p*_.x+R*w.x,l.y=p*_.y+R*w.y,l.z=p*_.z+R*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){const w=(s+1)*(b-1)+(_-1),A=(s+1)*b+(_-1),P=(s+1)*b+_,R=(s+1)*(b-1)+_;M.push(w,A,R),M.push(A,P,R)}}function y(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)c.x=b/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sr(new Lm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class fn extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dm extends fn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Zt extends Ci{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hh extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nm extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fm extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Om extends rh{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}const Rl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class zm{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],M=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return M}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Bm=new zm;class uh{constructor(t){this.manager=t!==void 0?t:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}uh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Js=new WeakMap;class km extends uh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Rl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Js.get(o);u===void 0&&(u=[],Js.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=ro("img");function l(){h(),e&&e(this);const u=Js.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Js.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Rl.remove(`image:${t}`);const f=Js.get(this)||[];for(let d=0;d<f.length;d++){const M=f[d];M.onError&&M.onError(u)}Js.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Rl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class fh extends uh{constructor(t){super(t)}load(t,e,i,s){const r=new Ze,o=new km(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class za extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xf extends za{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Cl=new $t,bu=new U,Au=new U;class dh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sh,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vm extends dh{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=fr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Hm extends za{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const wu=new $t,Or=new U,Pl=new U;class Gm extends dh{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),i.position.copy(Or),Pl.copy(i.position),Pl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Pl),i.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),wu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu,i.coordinateSystem,i.reversedDepth)}}class Ba extends za{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ph extends zf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wm extends dh{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jf extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Wm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qm extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Xm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Eu(n,t,e,i){const s=jm(i);switch(e){case Ef:return n*t;case Yc:return n*t/s.components*s.byteLength;case Jc:return n*t/s.components*s.byteLength;case Rf:return n*t*2/s.components*s.byteLength;case Zc:return n*t*2/s.components*s.byteLength;case Tf:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case Qc:return n*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(n,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(n,8)*Math.max(t,8)/2;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _c:case Sc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ac:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ec:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jm(n){switch(n){case pn:case Sf:return{byteLength:1,components:1};case eo:case bf:case Ps:return{byteLength:2,components:1};case jc:case Kc:return{byteLength:2,components:4};case bs:case Xc:case $n:return{byteLength:4,components:1};case Af:case wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);function Kf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Km(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,M)=>d.start-M.start);let f=0;for(let d=1;d<u.length;d++){const M=u[f],v=u[d];v.start<=M.start+M.count+1?M.count=Math.max(M.count,v.start+v.count-M.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,M=u.length;d<M;d++){const v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e1=`#ifdef USE_AOMAP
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
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
#endif`,s1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,c1=`#ifdef USE_BUMPMAP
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x1=`#define PI 3.141592653589793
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
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F1=`#ifdef USE_GRADIENTMAP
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
}`,O1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k1=`uniform bool receiveShadow;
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
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,j1=`struct PhysicalMaterial {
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
}`,K1=`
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`#include <common>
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
}`,e2=`#if DEPTH_PACKING == 3200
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
}`,n2=`#define DISTANCE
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
}`,i2=`#define DISTANCE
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,c2=`uniform vec3 diffuse;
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
}`,h2=`#define LAMBERT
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
}`,u2=`#define LAMBERT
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
}`,f2=`#define MATCAP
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
}`,d2=`#define MATCAP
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
}`,p2=`#define NORMAL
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
}`,m2=`#define NORMAL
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
}`,g2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,x2=`#define STANDARD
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
}`,M2=`#define STANDARD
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
}`,y2=`#define TOON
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
}`,_2=`#define TOON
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
}`,S2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,E2=`uniform float rotation;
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
}`,T2=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Ym,alphahash_pars_fragment:Jm,alphamap_fragment:Zm,alphamap_pars_fragment:Qm,alphatest_fragment:$m,alphatest_pars_fragment:t1,aomap_fragment:e1,aomap_pars_fragment:n1,batching_pars_vertex:i1,batching_vertex:s1,begin_vertex:r1,beginnormal_vertex:o1,bsdfs:a1,iridescence_fragment:l1,bumpmap_pars_fragment:c1,clipping_planes_fragment:h1,clipping_planes_pars_fragment:u1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:d1,color_fragment:p1,color_pars_fragment:m1,color_pars_vertex:g1,color_vertex:v1,common:x1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:y1,displacementmap_pars_vertex:_1,displacementmap_vertex:S1,emissivemap_fragment:b1,emissivemap_pars_fragment:A1,colorspace_fragment:w1,colorspace_pars_fragment:E1,envmap_fragment:T1,envmap_common_pars_fragment:R1,envmap_pars_fragment:C1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:V1,envmap_vertex:I1,fog_vertex:U1,fog_pars_vertex:L1,fog_fragment:D1,fog_pars_fragment:N1,gradientmap_pars_fragment:F1,lightmap_pars_fragment:O1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:B1,lights_pars_begin:k1,lights_toon_fragment:H1,lights_toon_pars_fragment:G1,lights_phong_fragment:W1,lights_phong_pars_fragment:q1,lights_physical_fragment:X1,lights_physical_pars_fragment:j1,lights_fragment_begin:K1,lights_fragment_maps:Y1,lights_fragment_end:J1,logdepthbuf_fragment:Z1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:$1,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:ag,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:_g,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:Ag,project_vertex:wg,dithering_fragment:Eg,dithering_pars_fragment:Tg,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Ug,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ng,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Bg,tonemapping_fragment:kg,tonemapping_pars_fragment:Vg,transmission_fragment:Hg,transmission_pars_fragment:Gg,uv_pars_fragment:Wg,uv_pars_vertex:qg,uv_vertex:Xg,worldpos_vertex:jg,background_vert:Kg,background_frag:Yg,backgroundCube_vert:Jg,backgroundCube_frag:Zg,cube_vert:Qg,cube_frag:$g,depth_vert:t2,depth_frag:e2,distanceRGBA_vert:n2,distanceRGBA_frag:i2,equirect_vert:s2,equirect_frag:r2,linedashed_vert:o2,linedashed_frag:a2,meshbasic_vert:l2,meshbasic_frag:c2,meshlambert_vert:h2,meshlambert_frag:u2,meshmatcap_vert:f2,meshmatcap_frag:d2,meshnormal_vert:p2,meshnormal_frag:m2,meshphong_vert:g2,meshphong_frag:v2,meshphysical_vert:x2,meshphysical_frag:M2,meshtoon_vert:y2,meshtoon_frag:_2,points_vert:S2,points_frag:b2,shadow_vert:A2,shadow_frag:w2,sprite_vert:E2,sprite_frag:T2},ct={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ii={basic:{uniforms:an([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:an([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:an([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:an([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:an([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:an([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:an([ct.points,ct.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:an([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:an([ct.common,ct.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:an([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:an([ct.sprite,ct.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:an([ct.common,ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:an([ct.lights,ct.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};ii.physical={uniforms:an([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Jo={r:0,b:0,g:0},os=new mn,R2=new $t;function C2(n,t,e,i,s,r,o){const a=new Lt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function M(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function v(b){let _=!1;const w=M(b);w===null?m(a,l):w&&w.isColor&&(m(w,1),_=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,_){const w=M(_);w&&(w.isCubeTexture||w.mapping===Na)?(h===void 0&&(h=new be(new Vn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:dr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),os.copy(_.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R2.makeRotationFromEuler(os)),h.material.toneMapped=le.getTransfer(w.colorSpace)!==de,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new be(new hi(2,2),new ci({name:"BackgroundMaterial",uniforms:dr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(w.colorSpace)!==de,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(Jo,Ff(n)),i.buffers.color.setClear(Jo.r,Jo.g,Jo.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:v,addToRenderList:x,dispose:y}}function P2(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(g,S,T,L,I){let N=!1;const O=u(L,T,S);r!==O&&(r=O,c(r.object)),N=d(g,L,T,I),N&&M(g,L,T,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(g,S,T,L),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function h(g){return n.deleteVertexArray(g)}function u(g,S,T){const L=T.wireframe===!0;let I=i[g.id];I===void 0&&(I={},i[g.id]=I);let N=I[S.id];N===void 0&&(N={},I[S.id]=N);let O=N[L];return O===void 0&&(O=f(l()),N[L]=O),O}function f(g){const S=[],T=[],L=[];for(let I=0;I<e;I++)S[I]=0,T[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:T,attributeDivisors:L,object:g,attributes:{},index:null}}function d(g,S,T,L){const I=r.attributes,N=S.attributes;let O=0;const W=T.getAttributes();for(const k in W)if(W[k].location>=0){const tt=I[k];let lt=N[k];if(lt===void 0&&(k==="instanceMatrix"&&g.instanceMatrix&&(lt=g.instanceMatrix),k==="instanceColor"&&g.instanceColor&&(lt=g.instanceColor)),tt===void 0||tt.attribute!==lt||lt&&tt.data!==lt.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function M(g,S,T,L){const I={},N=S.attributes;let O=0;const W=T.getAttributes();for(const k in W)if(W[k].location>=0){let tt=N[k];tt===void 0&&(k==="instanceMatrix"&&g.instanceMatrix&&(tt=g.instanceMatrix),k==="instanceColor"&&g.instanceColor&&(tt=g.instanceColor));const lt={};lt.attribute=tt,tt&&tt.data&&(lt.data=tt.data),I[k]=lt,O++}r.attributes=I,r.attributesNum=O,r.index=L}function v(){const g=r.newAttributes;for(let S=0,T=g.length;S<T;S++)g[S]=0}function x(g){m(g,0)}function m(g,S){const T=r.newAttributes,L=r.enabledAttributes,I=r.attributeDivisors;T[g]=1,L[g]===0&&(n.enableVertexAttribArray(g),L[g]=1),I[g]!==S&&(n.vertexAttribDivisor(g,S),I[g]=S)}function y(){const g=r.newAttributes,S=r.enabledAttributes;for(let T=0,L=S.length;T<L;T++)S[T]!==g[T]&&(n.disableVertexAttribArray(T),S[T]=0)}function b(g,S,T,L,I,N,O){O===!0?n.vertexAttribIPointer(g,S,T,I,N):n.vertexAttribPointer(g,S,T,L,I,N)}function _(g,S,T,L){v();const I=L.attributes,N=T.getAttributes(),O=S.defaultAttributeValues;for(const W in N){const k=N[W];if(k.location>=0){let Z=I[W];if(Z===void 0&&(W==="instanceMatrix"&&g.instanceMatrix&&(Z=g.instanceMatrix),W==="instanceColor"&&g.instanceColor&&(Z=g.instanceColor)),Z!==void 0){const tt=Z.normalized,lt=Z.itemSize,bt=t.get(Z);if(bt===void 0)continue;const It=bt.buffer,kt=bt.type,Vt=bt.bytesPerElement,K=kt===n.INT||kt===n.UNSIGNED_INT||Z.gpuType===Xc;if(Z.isInterleavedBufferAttribute){const J=Z.data,mt=J.stride,Nt=Z.offset;if(J.isInstancedInterleavedBuffer){for(let At=0;At<k.locationSize;At++)m(k.location+At,J.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let At=0;At<k.locationSize;At++)x(k.location+At);n.bindBuffer(n.ARRAY_BUFFER,It);for(let At=0;At<k.locationSize;At++)b(k.location+At,lt/k.locationSize,kt,tt,mt*Vt,(Nt+lt/k.locationSize*At)*Vt,K)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)m(k.location+J,Z.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<k.locationSize;J++)x(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,It);for(let J=0;J<k.locationSize;J++)b(k.location+J,lt/k.locationSize,kt,tt,lt*Vt,lt/k.locationSize*J*Vt,K)}}else if(O!==void 0){const tt=O[W];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(k.location,tt);break;case 3:n.vertexAttrib3fv(k.location,tt);break;case 4:n.vertexAttrib4fv(k.location,tt);break;default:n.vertexAttrib1fv(k.location,tt)}}}}y()}function w(){R();for(const g in i){const S=i[g];for(const T in S){const L=S[T];for(const I in L)h(L[I].object),delete L[I];delete S[T]}delete i[g]}}function A(g){if(i[g.id]===void 0)return;const S=i[g.id];for(const T in S){const L=S[T];for(const I in L)h(L[I].object),delete L[I];delete S[T]}delete i[g.id]}function P(g){for(const S in i){const T=i[S];if(T[g.id]===void 0)continue;const L=T[g.id];for(const I in L)h(L[I].object),delete L[I];delete T[g.id]}}function R(){p(),o=!0,r!==s&&(r=s,c(r.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:p,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:x,disableUnusedAttributes:y}}function I2(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let M=0;M<u;M++)d+=h[M];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let M=0;M<c.length;M++)o(c[M],h[M],f[M]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let M=0;for(let v=0;v<u;v++)M+=h[v]*f[v];e.update(M,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function U2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==bn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const R=P===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==pn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==$n&&!R)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=M>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:M,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:w,maxSamples:A}}function L2(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ki,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const M=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||M===null||M.length===0||r&&!x)r?h(null):c();else{const y=r?0:i,b=y*4;let _=m.clippingState||null;l.value=_,_=h(M,f,b,d);for(let w=0;w!==b;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,M){const v=u!==null?u.length:0;let x=null;if(v!==0){if(x=l.value,M!==!0||x===null){const m=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let b=0,_=d;b!==v;++b,_+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}function D2(n){let t=new WeakMap;function e(o,a){return a===pa?o.mapping=cr:a===$l&&(o.mapping=hr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===pa||a===$l)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new lm(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const nr=4,Tu=[.125,.215,.35,.446,.526,.582],ps=20,Il=new ph,Ru=new Lt;let Ul=null,Ll=0,Dl=0,Nl=!1;const cs=(1+Math.sqrt(5))/2,Zs=1/cs,Cu=[new U(-cs,Zs,0),new U(cs,Zs,0),new U(-Zs,0,cs),new U(Zs,0,cs),new U(0,cs,-Zs),new U(0,cs,Zs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],N2=new U;class Pu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=N2}=r;Ul=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ul,Ll,Dl),this._renderer.xr.enabled=Nl,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ul=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Ps,format:bn,colorSpace:ur,depthBuffer:!1},s=Iu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Iu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F2(r)),this._blurMaterial=O2(r,t,e)}return s}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Il)}_sceneToCubeUV(t,e,i,s,r){const l=new ln(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ru),u.toneMapping=Xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new ie({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),x=new be(new Vn,v);let m=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,m=!0):(v.color.copy(Ru),m=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const w=this._cubeSize;Zo(s,_*w,b>2?w:0,w,w),u.setRenderTarget(s),m&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===cr||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Zo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Il)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cu[(s-r-1)%Cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new be(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,M=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ps-1),v=r/M,x=isFinite(r)?1+Math.floor(h*v):ps;x>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ps}`);const m=[];let y=0;for(let P=0;P<ps;++P){const R=P/v,p=Math.exp(-R*R/2);m.push(p),P===0?y+=p:P<x&&(y+=2*p)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=M,f.mipInt.value=b-i;const _=this._sizeLods[s],w=3*_*(s>b-nr?s-b+nr:0),A=4*(this._cubeSize-_);Zo(e,w,A,3*_,2*_),l.setRenderTarget(e),l.render(u,Il)}}function F2(n){const t=[],e=[],i=[];let s=n;const r=n-nr+1+Tu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-nr?l=Tu[o-n+nr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,M=6,v=3,x=2,m=1,y=new Float32Array(v*M*d),b=new Float32Array(x*M*d),_=new Float32Array(m*M*d);for(let A=0;A<d;A++){const P=A%3*2/3-1,R=A>2?0:-1,p=[P,R,0,P+2/3,R,0,P+2/3,R+1,0,P,R,0,P+2/3,R+1,0,P,R+1,0];y.set(p,v*M*A),b.set(f,x*M*A);const g=[A,A,A,A,A,A];_.set(g,m*M*A)}const w=new Ue;w.setAttribute("position",new Re(y,v)),w.setAttribute("uv",new Re(b,x)),w.setAttribute("faceIndex",new Re(_,m)),t.push(w),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Iu(n,t,e){const i=new Yi(n,t,e);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function O2(n,t,e){const i=new Float32Array(ps),s=new U(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Uu(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Lu(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function z2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===pa||l===$l,h=l===cr||l===hr;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Pu(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Pu(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function B2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&oo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function k2(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const M in f.attributes)t.remove(f.attributes[M]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,M=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let b=0,_=y.length;b<_;b+=3){const w=y[b+0],A=y[b+1],P=y[b+2];f.push(w,A,A,P,P,w)}}else if(M!==void 0){const y=M.array;v=M.version;for(let b=0,_=y.length/3-1;b<_;b+=3){const w=b+0,A=b+1,P=b+2;f.push(w,A,A,P,P,w)}}else return;const x=new(Pf(f)?Nf:Df)(f,1);x.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function V2(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,M){M!==0&&(n.drawElementsInstanced(i,d,r,f*o,M),e.update(d,i,M))}function h(f,d,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,M);let x=0;for(let m=0;m<M;m++)x+=d[m];e.update(x,i,1)}function u(f,d,M,v){if(M===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,M);let m=0;for(let y=0;y<M;y++)m+=d[y]*v[y];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function H2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function G2(n,t,e){const i=new WeakMap,s=new oe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let g=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",g)};var d=g;f!==void 0&&f.texture.dispose();const M=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let _=0;M===!0&&(_=1),v===!0&&(_=2),x===!0&&(_=3);let w=a.attributes.position.count*_,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const P=new Float32Array(w*A*4*u),R=new If(P,w,A,u);R.type=$n,R.needsUpdate=!0;const p=_*4;for(let S=0;S<u;S++){const T=m[S],L=y[S],I=b[S],N=w*A*4*S;for(let O=0;O<T.count;O++){const W=O*p;M===!0&&(s.fromBufferAttribute(T,O),P[N+W+0]=s.x,P[N+W+1]=s.y,P[N+W+2]=s.z,P[N+W+3]=0),v===!0&&(s.fromBufferAttribute(L,O),P[N+W+4]=s.x,P[N+W+5]=s.y,P[N+W+6]=s.z,P[N+W+7]=0),x===!0&&(s.fromBufferAttribute(I,O),P[N+W+8]=s.x,P[N+W+9]=s.y,P[N+W+10]=s.z,P[N+W+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new at(w,A)},i.set(a,f),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let M=0;for(let x=0;x<c.length;x++)M+=c[x];const v=a.morphTargetsRelative?1:1-M;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function W2(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Yf=new Ze,Du=new Hf(1,1),Jf=new If,Zf=new H0,Qf=new nh,Nu=[],Fu=[],Ou=new Float32Array(16),zu=new Float32Array(9),Bu=new Float32Array(4);function br(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ka(n,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function q2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function X2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function j2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function K2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function Y2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,i))return;Bu.set(i),n.uniformMatrix2fv(this.addr,!1,Bu),Xe(e,i)}}function J2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,i))return;zu.set(i),n.uniformMatrix3fv(this.addr,!1,zu),Xe(e,i)}}function Z2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,i))return;Ou.set(i),n.uniformMatrix4fv(this.addr,!1,Ou),Xe(e,i)}}function Q2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function ev(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function nv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function sv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function rv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function ov(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Du.compareFunction=Cf,r=Du):r=Yf,e.setTexture2D(t||r,s)}function av(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zf,s)}function lv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Qf,s)}function cv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jf,s)}function hv(n){switch(n){case 5126:return q2;case 35664:return X2;case 35665:return j2;case 35666:return K2;case 35674:return Y2;case 35675:return J2;case 35676:return Z2;case 5124:case 35670:return Q2;case 35667:case 35671:return $2;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function uv(n,t){n.uniform1fv(this.addr,t)}function fv(n,t){const e=br(t,this.size,2);n.uniform2fv(this.addr,e)}function dv(n,t){const e=br(t,this.size,3);n.uniform3fv(this.addr,e)}function pv(n,t){const e=br(t,this.size,4);n.uniform4fv(this.addr,e)}function mv(n,t){const e=br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gv(n,t){const e=br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vv(n,t){const e=br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function xv(n,t){n.uniform1iv(this.addr,t)}function Mv(n,t){n.uniform2iv(this.addr,t)}function yv(n,t){n.uniform3iv(this.addr,t)}function _v(n,t){n.uniform4iv(this.addr,t)}function Sv(n,t){n.uniform1uiv(this.addr,t)}function bv(n,t){n.uniform2uiv(this.addr,t)}function Av(n,t){n.uniform3uiv(this.addr,t)}function wv(n,t){n.uniform4uiv(this.addr,t)}function Ev(n,t,e){const i=this.cache,s=t.length,r=ka(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Yf,r[o])}function Tv(n,t,e){const i=this.cache,s=t.length,r=ka(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zf,r[o])}function Rv(n,t,e){const i=this.cache,s=t.length,r=ka(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qf,r[o])}function Cv(n,t,e){const i=this.cache,s=t.length,r=ka(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jf,r[o])}function Pv(n){switch(n){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return vv;case 5124:case 35670:return xv;case 35667:case 35671:return Mv;case 35668:case 35672:return yv;case 35669:case 35673:return _v;case 5125:return Sv;case 36294:return bv;case 36295:return Av;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}class Iv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hv(e.type)}}class Uv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pv(e.type)}}class Lv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Fl=/(\w+)(\])?(\[|\.)?/g;function ku(n,t){n.seq.push(t),n.map[t.id]=t}function Dv(n,t,e){const i=n.name,s=i.length;for(Fl.lastIndex=0;;){const r=Fl.exec(i),o=Fl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ku(e,c===void 0?new Iv(a,n,t):new Uv(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Lv(a),ku(e,u)),e=u}}}class ra{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dv(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Vu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Nv=37297;let Fv=0;function Ov(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Hu=new Xt;function zv(n){le._getMatrix(Hu,le.workingColorSpace,n);const t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Gu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ov(n.getShaderSource(t),a)}else return r}function Bv(n,t){const e=zv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kv(n,t){let e;switch(t){case e0:e="Linear";break;case yf:e="Reinhard";break;case n0:e="Cineon";break;case i0:e="ACESFilmic";break;case r0:e="AgX";break;case o0:e="Neutral";break;case s0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qo=new U;function Vv(){le.getLuminanceCoefficients(Qo);const n=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Gv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Wr(n){return n!==""}function Wu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(n){return n.replace(qv,jv)}const Xv=new Map;function jv(n,t){let e=Yt[t];if(e===void 0){const i=Xv.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pc(e)}const Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(n){return n.replace(Kv,Yv)}function Yv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Jv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function Zv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case hr:t="ENVMAP_TYPE_CUBE";break;case Na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===hr&&(t="ENVMAP_MODE_REFRACTION"),t}function $v(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case La:t="ENVMAP_BLENDING_MULTIPLY";break;case t0:t="ENVMAP_BLENDING_MIX";break;case Da:t="ENVMAP_BLENDING_ADD";break}return t}function tx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ex(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Jv(e),c=Zv(e),h=Qv(e),u=$v(e),f=tx(e),d=Hv(e),M=Gv(r),v=s.createProgram();let x,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Wr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(x=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Xi?kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Bv("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),o=Pc(o),o=Wu(o,e),o=qu(o,e),a=Pc(a),a=Wu(a,e),a=qu(a,e),o=Xu(o),a=Xu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=y+x+o,_=y+m+a,w=Vu(s,s.VERTEX_SHADER,b),A=Vu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(S){if(n.debug.checkShaderErrors){const T=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(A)||"",N=T.trim(),O=L.trim(),W=I.trim();let k=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,A);else{const tt=Gu(s,w,"vertex"),lt=Gu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+N+`
`+tt+`
`+lt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||W==="")&&(Z=!1);Z&&(S.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(w),s.deleteShader(A),R=new ra(s,v),p=Wv(s,v)}let R;this.getUniforms=function(){return R===void 0&&P(this),R};let p;this.getAttributes=function(){return p===void 0&&P(this),p};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(v,Nv)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}let nx=0;class ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new sx(t),e.set(t,i)),i}}class sx{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}}function rx(n,t,e,i,s,r,o){const a=new Uf,l=new ix,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,g,S,T,L){const I=T.fog,N=L.geometry,O=p.isMeshStandardMaterial?T.environment:null,W=(p.isMeshStandardMaterial?e:t).get(p.envMap||O),k=W&&W.mapping===Na?W.image.height:null,Z=M[p.type];p.precision!==null&&(d=s.getMaxPrecision(p.precision),d!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));const tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,lt=tt!==void 0?tt.length:0;let bt=0;N.morphAttributes.position!==void 0&&(bt=1),N.morphAttributes.normal!==void 0&&(bt=2),N.morphAttributes.color!==void 0&&(bt=3);let It,kt,Vt,K;if(Z){const ce=ii[Z];It=ce.vertexShader,kt=ce.fragmentShader}else It=p.vertexShader,kt=p.fragmentShader,l.update(p),Vt=l.getVertexShaderID(p),K=l.getFragmentShaderID(p);const J=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Nt=L.isInstancedMesh===!0,At=L.isBatchedMesh===!0,te=!!p.map,Be=!!p.matcap,F=!!W,Ee=!!p.aoMap,Wt=!!p.lightMap,Ot=!!p.bumpMap,yt=!!p.normalMap,Te=!!p.displacementMap,_t=!!p.emissiveMap,Kt=!!p.metalnessMap,je=!!p.roughnessMap,Ne=p.anisotropy>0,D=p.clearcoat>0,E=p.dispersion>0,G=p.iridescence>0,Y=p.sheen>0,$=p.transmission>0,j=Ne&&!!p.anisotropyMap,Ct=D&&!!p.clearcoatMap,rt=D&&!!p.clearcoatNormalMap,wt=D&&!!p.clearcoatRoughnessMap,Tt=G&&!!p.iridescenceMap,it=G&&!!p.iridescenceThicknessMap,dt=Y&&!!p.sheenColorMap,Ft=Y&&!!p.sheenRoughnessMap,Rt=!!p.specularMap,ht=!!p.specularColorMap,qt=!!p.specularIntensityMap,B=$&&!!p.transmissionMap,st=$&&!!p.thicknessMap,ot=!!p.gradientMap,vt=!!p.alphaMap,et=p.alphaTest>0,Q=!!p.alphaHash,Mt=!!p.extensions;let Ht=Xi;p.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ht=n.toneMapping);const xe={shaderID:Z,shaderType:p.type,shaderName:p.name,vertexShader:It,fragmentShader:kt,defines:p.defines,customVertexShaderID:Vt,customFragmentShaderID:K,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:At,batchingColor:At&&L._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&L.instanceColor!==null,instancingMorph:Nt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ur,alphaToCoverage:!!p.alphaToCoverage,map:te,matcap:Be,envMap:F,envMapMode:F&&W.mapping,envMapCubeUVHeight:k,aoMap:Ee,lightMap:Wt,bumpMap:Ot,normalMap:yt,displacementMap:f&&Te,emissiveMap:_t,normalMapObjectSpace:yt&&p.normalMapType===u0,normalMapTangentSpace:yt&&p.normalMapType===Fa,metalnessMap:Kt,roughnessMap:je,anisotropy:Ne,anisotropyMap:j,clearcoat:D,clearcoatMap:Ct,clearcoatNormalMap:rt,clearcoatRoughnessMap:wt,dispersion:E,iridescence:G,iridescenceMap:Tt,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:dt,sheenRoughnessMap:Ft,specularMap:Rt,specularColorMap:ht,specularIntensityMap:qt,transmission:$,transmissionMap:B,thicknessMap:st,gradientMap:ot,opaque:p.transparent===!1&&p.blending===vs&&p.alphaToCoverage===!1,alphaMap:vt,alphaTest:et,alphaHash:Q,combine:p.combine,mapUv:te&&v(p.map.channel),aoMapUv:Ee&&v(p.aoMap.channel),lightMapUv:Wt&&v(p.lightMap.channel),bumpMapUv:Ot&&v(p.bumpMap.channel),normalMapUv:yt&&v(p.normalMap.channel),displacementMapUv:Te&&v(p.displacementMap.channel),emissiveMapUv:_t&&v(p.emissiveMap.channel),metalnessMapUv:Kt&&v(p.metalnessMap.channel),roughnessMapUv:je&&v(p.roughnessMap.channel),anisotropyMapUv:j&&v(p.anisotropyMap.channel),clearcoatMapUv:Ct&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(p.sheenRoughnessMap.channel),specularMapUv:Rt&&v(p.specularMap.channel),specularColorMapUv:ht&&v(p.specularColorMap.channel),specularIntensityMapUv:qt&&v(p.specularIntensityMap.channel),transmissionMapUv:B&&v(p.transmissionMap.channel),thicknessMapUv:st&&v(p.thicknessMap.channel),alphaMapUv:vt&&v(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(yt||Ne),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(te||vt),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.flatShading===!0&&p.wireframe===!1,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:bt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:te&&p.map.isVideoTexture===!0&&le.getTransfer(p.map.colorSpace)===de,decodeVideoTextureEmissive:_t&&p.emissiveMap.isVideoTexture===!0&&le.getTransfer(p.emissiveMap.colorSpace)===de,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ve,flipSided:p.side===dn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Mt&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&p.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function m(p){const g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(const S in p.defines)g.push(S),g.push(p.defines[S]);return p.isRawShaderMaterial===!1&&(y(g,p),b(g,p),g.push(n.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()}function y(p,g){p.push(g.precision),p.push(g.outputColorSpace),p.push(g.envMapMode),p.push(g.envMapCubeUVHeight),p.push(g.mapUv),p.push(g.alphaMapUv),p.push(g.lightMapUv),p.push(g.aoMapUv),p.push(g.bumpMapUv),p.push(g.normalMapUv),p.push(g.displacementMapUv),p.push(g.emissiveMapUv),p.push(g.metalnessMapUv),p.push(g.roughnessMapUv),p.push(g.anisotropyMapUv),p.push(g.clearcoatMapUv),p.push(g.clearcoatNormalMapUv),p.push(g.clearcoatRoughnessMapUv),p.push(g.iridescenceMapUv),p.push(g.iridescenceThicknessMapUv),p.push(g.sheenColorMapUv),p.push(g.sheenRoughnessMapUv),p.push(g.specularMapUv),p.push(g.specularColorMapUv),p.push(g.specularIntensityMapUv),p.push(g.transmissionMapUv),p.push(g.thicknessMapUv),p.push(g.combine),p.push(g.fogExp2),p.push(g.sizeAttenuation),p.push(g.morphTargetsCount),p.push(g.morphAttributeCount),p.push(g.numDirLights),p.push(g.numPointLights),p.push(g.numSpotLights),p.push(g.numSpotLightMaps),p.push(g.numHemiLights),p.push(g.numRectAreaLights),p.push(g.numDirLightShadows),p.push(g.numPointLightShadows),p.push(g.numSpotLightShadows),p.push(g.numSpotLightShadowsWithMaps),p.push(g.numLightProbes),p.push(g.shadowMapType),p.push(g.toneMapping),p.push(g.numClippingPlanes),p.push(g.numClipIntersection),p.push(g.depthPacking)}function b(p,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),g.gradientMap&&a.enable(22),p.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),p.push(a.mask)}function _(p){const g=M[p.type];let S;if(g){const T=ii[g];S=Of.clone(T.uniforms)}else S=p.uniforms;return S}function w(p,g){let S;for(let T=0,L=h.length;T<L;T++){const I=h[T];if(I.cacheKey===g){S=I,++S.usedTimes;break}}return S===void 0&&(S=new ex(n,g,p,r),h.push(S)),S}function A(p){if(--p.usedTimes===0){const g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}}function P(p){l.remove(p)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:R}}function ox(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ax(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ku(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,M,v,x){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:M,renderOrder:u.renderOrder,z:v,group:x},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=M,m.renderOrder=u.renderOrder,m.z=v,m.group=x),t++,m}function a(u,f,d,M,v,x){const m=o(u,f,d,M,v,x);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,M,v,x){const m=o(u,f,d,M,v,x);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||ax),i.length>1&&i.sort(f||Ku),s.length>1&&s.sort(f||Ku)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function lx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Yu,n.set(i,[o])):s>=r.length?(o=new Yu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function cx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Lt};break;case"SpotLight":e={position:new U,direction:new U,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function hx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ux=0;function fx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dx(n){const t=new cx,e=hx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new $t,o=new $t;function a(c){let h=0,u=0,f=0;for(let p=0;p<9;p++)i.probe[p].set(0,0,0);let d=0,M=0,v=0,x=0,m=0,y=0,b=0,_=0,w=0,A=0,P=0;c.sort(fx);for(let p=0,g=c.length;p<g;p++){const S=c[p],T=S.color,L=S.intensity,I=S.distance,N=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=T.r*L,u+=T.g*L,f+=T.b*L;else if(S.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(S.sh.coefficients[O],L);P++}else if(S.isDirectionalLight){const O=t.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const W=S.shadow,k=e.get(S);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=S.shadow.matrix,y++}i.directional[d]=O,d++}else if(S.isSpotLight){const O=t.get(S);O.position.setFromMatrixPosition(S.matrixWorld),O.color.copy(T).multiplyScalar(L),O.distance=I,O.coneCos=Math.cos(S.angle),O.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),O.decay=S.decay,i.spot[v]=O;const W=S.shadow;if(S.map&&(i.spotLightMap[w]=S.map,w++,W.updateMatrices(S),S.castShadow&&A++),i.spotLightMatrix[v]=W.matrix,S.castShadow){const k=e.get(S);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=N,_++}v++}else if(S.isRectAreaLight){const O=t.get(S);O.color.copy(T).multiplyScalar(L),O.halfWidth.set(S.width*.5,0,0),O.halfHeight.set(0,S.height*.5,0),i.rectArea[x]=O,x++}else if(S.isPointLight){const O=t.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity),O.distance=S.distance,O.decay=S.decay,S.castShadow){const W=S.shadow,k=e.get(S);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,i.pointShadow[M]=k,i.pointShadowMap[M]=N,i.pointShadowMatrix[M]=S.shadow.matrix,b++}i.point[M]=O,M++}else if(S.isHemisphereLight){const O=t.get(S);O.skyColor.copy(S.color).multiplyScalar(L),O.groundColor.copy(S.groundColor).multiplyScalar(L),i.hemi[m]=O,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==d||R.pointLength!==M||R.spotLength!==v||R.rectAreaLength!==x||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=x,i.point.length=M,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,R.directionalLength=d,R.pointLength=M,R.spotLength=v,R.rectAreaLength=x,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=P,i.version=ux++)}function l(c,h){let u=0,f=0,d=0,M=0,v=0;const x=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const b=c[m];if(b.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(b.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(b.isRectAreaLight){const _=i.rectArea[M];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),M++}else if(b.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:i}}function Ju(n){const t=new dx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function px(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ju(n),t.set(s,[a])):r>=o.length?(a=new Ju(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`;function vx(n,t,e){let i=new sh;const s=new at,r=new at,o=new oe,a=new Nm({depthPacking:h0}),l=new Fm,c={},h=e.maxTextureSize,u={[Ei]:dn,[dn]:Ei,[Ve]:Ve},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const M=new Ue;M.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new be(M,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xf;let m=this.type;this.render=function(A,P,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;const p=n.getRenderTarget(),g=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),T=n.state;T.setBlending(qi),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);const L=m!==vi&&this.type===vi,I=m===vi&&this.type!==vi;for(let N=0,O=A.length;N<O;N++){const W=A[N],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Z=k.getFrameExtents();if(s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y)),k.map===null||L===!0||I===!0){const lt=this.type!==vi?{minFilter:En,magFilter:En}:{};k.map!==null&&k.map.dispose(),k.map=new Yi(s.x,s.y,lt),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const tt=k.getViewportCount();for(let lt=0;lt<tt;lt++){const bt=k.getViewport(lt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),T.viewport(o),k.updateMatrices(W,lt),i=k.getFrustum(),_(P,R,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===vi&&y(k,R),k.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(p,g,S)};function y(A,P){const R=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,R,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,R,d,v,null)}function b(A,P,R,p){let g=null;const S=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)g=S;else if(g=R.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const T=g.uuid,L=P.uuid;let I=c[T];I===void 0&&(I={},c[T]=I);let N=I[L];N===void 0&&(N=g.clone(),I[L]=N,P.addEventListener("dispose",w)),g=N}if(g.visible=P.visible,g.wireframe=P.wireframe,p===vi?g.side=P.shadowSide!==null?P.shadowSide:P.side:g.side=P.shadowSide!==null?P.shadowSide:u[P.side],g.alphaMap=P.alphaMap,g.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,g.map=P.map,g.clipShadows=P.clipShadows,g.clippingPlanes=P.clippingPlanes,g.clipIntersection=P.clipIntersection,g.displacementMap=P.displacementMap,g.displacementScale=P.displacementScale,g.displacementBias=P.displacementBias,g.wireframeLinewidth=P.wireframeLinewidth,g.linewidth=P.linewidth,R.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const T=n.properties.get(g);T.light=R}return g}function _(A,P,R,p,g){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&g===vi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const L=t.update(A),I=A.material;if(Array.isArray(I)){const N=L.groups;for(let O=0,W=N.length;O<W;O++){const k=N[O],Z=I[k.materialIndex];if(Z&&Z.visible){const tt=b(A,Z,p,g);A.onBeforeShadow(n,A,P,R,L,tt,k),n.renderBufferDirect(R,null,L,tt,A,k),A.onAfterShadow(n,A,P,R,L,tt,k)}}}else if(I.visible){const N=b(A,I,p,g);A.onBeforeShadow(n,A,P,R,L,N,null),n.renderBufferDirect(R,null,L,N,A,null),A.onAfterShadow(n,A,P,R,L,N,null)}}const T=A.children;for(let L=0,I=T.length;L<I;L++)_(T[L],P,R,p,g)}function w(A){A.target.removeEventListener("dispose",w);for(const R in c){const p=c[R],g=A.target.uuid;g in p&&(p[g].dispose(),delete p[g])}}}const xx={[Xl]:jl,[Kl]:Zl,[Yl]:Ql,[lr]:Jl,[jl]:Xl,[Zl]:Kl,[Ql]:Yl,[Jl]:lr};function Mx(n,t){function e(){let B=!1;const st=new oe;let ot=null;const vt=new oe(0,0,0,0);return{setMask:function(et){ot!==et&&!B&&(n.colorMask(et,et,et,et),ot=et)},setLocked:function(et){B=et},setClear:function(et,Q,Mt,Ht,xe){xe===!0&&(et*=Ht,Q*=Ht,Mt*=Ht),st.set(et,Q,Mt,Ht),vt.equals(st)===!1&&(n.clearColor(et,Q,Mt,Ht),vt.copy(st))},reset:function(){B=!1,ot=null,vt.set(-1,0,0,0)}}}function i(){let B=!1,st=!1,ot=null,vt=null,et=null;return{setReversed:function(Q){if(st!==Q){const Mt=t.get("EXT_clip_control");Q?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),st=Q;const Ht=et;et=null,this.setClear(Ht)}},getReversed:function(){return st},setTest:function(Q){Q?J(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(Q){ot!==Q&&!B&&(n.depthMask(Q),ot=Q)},setFunc:function(Q){if(st&&(Q=xx[Q]),vt!==Q){switch(Q){case Xl:n.depthFunc(n.NEVER);break;case jl:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Yl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=Q}},setLocked:function(Q){B=Q},setClear:function(Q){et!==Q&&(st&&(Q=1-Q),n.clearDepth(Q),et=Q)},reset:function(){B=!1,ot=null,vt=null,et=null,st=!1}}}function s(){let B=!1,st=null,ot=null,vt=null,et=null,Q=null,Mt=null,Ht=null,xe=null;return{setTest:function(ce){B||(ce?J(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(ce){st!==ce&&!B&&(n.stencilMask(ce),st=ce)},setFunc:function(ce,ui,ni){(ot!==ce||vt!==ui||et!==ni)&&(n.stencilFunc(ce,ui,ni),ot=ce,vt=ui,et=ni)},setOp:function(ce,ui,ni){(Q!==ce||Mt!==ui||Ht!==ni)&&(n.stencilOp(ce,ui,ni),Q=ce,Mt=ui,Ht=ni)},setLocked:function(ce){B=ce},setClear:function(ce){xe!==ce&&(n.clearStencil(ce),xe=ce)},reset:function(){B=!1,st=null,ot=null,vt=null,et=null,Q=null,Mt=null,Ht=null,xe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],M=null,v=!1,x=null,m=null,y=null,b=null,_=null,w=null,A=null,P=new Lt(0,0,0),R=0,p=!1,g=null,S=null,T=null,L=null,I=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,W=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=W>=2);let Z=null,tt={};const lt=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),It=new oe().fromArray(lt),kt=new oe().fromArray(bt);function Vt(B,st,ot,vt){const et=new Uint8Array(4),Q=n.createTexture();n.bindTexture(B,Q),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<ot;Mt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(st+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return Q}const K={};K[n.TEXTURE_2D]=Vt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(lr),Ot(!1),yt(Bh),J(n.CULL_FACE),Ee(qi);function J(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function mt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Nt(B,st){return u[B]!==st?(n.bindFramebuffer(B,st),u[B]=st,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function At(B,st){let ot=d,vt=!1;if(B){ot=f.get(st),ot===void 0&&(ot=[],f.set(st,ot));const et=B.textures;if(ot.length!==et.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Mt=et.length;Q<Mt;Q++)ot[Q]=n.COLOR_ATTACHMENT0+Q;ot.length=et.length,vt=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,vt=!0);vt&&n.drawBuffers(ot)}function te(B){return M!==B?(n.useProgram(B),M=B,!0):!1}const Be={[ds]:n.FUNC_ADD,[Op]:n.FUNC_SUBTRACT,[zp]:n.FUNC_REVERSE_SUBTRACT};Be[Bp]=n.MIN,Be[kp]=n.MAX;const F={[Vp]:n.ZERO,[Hp]:n.ONE,[Gp]:n.SRC_COLOR,[Wl]:n.SRC_ALPHA,[Yp]:n.SRC_ALPHA_SATURATE,[jp]:n.DST_COLOR,[qp]:n.DST_ALPHA,[Wp]:n.ONE_MINUS_SRC_COLOR,[ql]:n.ONE_MINUS_SRC_ALPHA,[Kp]:n.ONE_MINUS_DST_COLOR,[Xp]:n.ONE_MINUS_DST_ALPHA,[Jp]:n.CONSTANT_COLOR,[Zp]:n.ONE_MINUS_CONSTANT_COLOR,[Qp]:n.CONSTANT_ALPHA,[$p]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(B,st,ot,vt,et,Q,Mt,Ht,xe,ce){if(B===qi){v===!0&&(mt(n.BLEND),v=!1);return}if(v===!1&&(J(n.BLEND),v=!0),B!==Fp){if(B!==x||ce!==p){if((m!==ds||_!==ds)&&(n.blendEquation(n.FUNC_ADD),m=ds,_=ds),ce)switch(B){case vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case li:n.blendFunc(n.ONE,n.ONE);break;case kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,b=null,w=null,A=null,P.set(0,0,0),R=0,x=B,p=ce}return}et=et||st,Q=Q||ot,Mt=Mt||vt,(st!==m||et!==_)&&(n.blendEquationSeparate(Be[st],Be[et]),m=st,_=et),(ot!==y||vt!==b||Q!==w||Mt!==A)&&(n.blendFuncSeparate(F[ot],F[vt],F[Q],F[Mt]),y=ot,b=vt,w=Q,A=Mt),(Ht.equals(P)===!1||xe!==R)&&(n.blendColor(Ht.r,Ht.g,Ht.b,xe),P.copy(Ht),R=xe),x=B,p=!1}function Wt(B,st){B.side===Ve?mt(n.CULL_FACE):J(n.CULL_FACE);let ot=B.side===dn;st&&(ot=!ot),Ot(ot),B.blending===vs&&B.transparent===!1?Ee(qi):Ee(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const vt=B.stencilWrite;a.setTest(vt),vt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),_t(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(B){g!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),g=B)}function yt(B){B!==Dp?(J(n.CULL_FACE),B!==S&&(B===Bh?n.cullFace(n.BACK):B===Np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),S=B}function Te(B){B!==T&&(O&&n.lineWidth(B),T=B)}function _t(B,st,ot){B?(J(n.POLYGON_OFFSET_FILL),(L!==st||I!==ot)&&(n.polygonOffset(st,ot),L=st,I=ot)):mt(n.POLYGON_OFFSET_FILL)}function Kt(B){B?J(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function je(B){B===void 0&&(B=n.TEXTURE0+N-1),Z!==B&&(n.activeTexture(B),Z=B)}function Ne(B,st,ot){ot===void 0&&(Z===null?ot=n.TEXTURE0+N-1:ot=Z);let vt=tt[ot];vt===void 0&&(vt={type:void 0,texture:void 0},tt[ot]=vt),(vt.type!==B||vt.texture!==st)&&(Z!==ot&&(n.activeTexture(ot),Z=ot),n.bindTexture(B,st||K[B]),vt.type=B,vt.texture=st)}function D(){const B=tt[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(B){It.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),It.copy(B))}function Ft(B){kt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),kt.copy(B))}function Rt(B,st){let ot=c.get(st);ot===void 0&&(ot=new WeakMap,c.set(st,ot));let vt=ot.get(B);vt===void 0&&(vt=n.getUniformBlockIndex(st,B.name),ot.set(B,vt))}function ht(B,st){const vt=c.get(st).get(B);l.get(st)!==vt&&(n.uniformBlockBinding(st,vt,B.__bindingPointIndex),l.set(st,vt))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,tt={},u={},f=new WeakMap,d=[],M=null,v=!1,x=null,m=null,y=null,b=null,_=null,w=null,A=null,P=new Lt(0,0,0),R=0,p=!1,g=null,S=null,T=null,L=null,I=null,It.set(0,0,n.canvas.width,n.canvas.height),kt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:mt,bindFramebuffer:Nt,drawBuffers:At,useProgram:te,setBlending:Ee,setMaterial:Wt,setFlipSided:Ot,setCullFace:yt,setLineWidth:Te,setPolygonOffset:_t,setScissorTest:Kt,activeTexture:je,bindTexture:Ne,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Tt,texImage3D:it,updateUBOMapping:Rt,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:wt,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:j,compressedTexSubImage3D:Ct,scissor:dt,viewport:Ft,reset:qt}}function yx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,E){return d?new OffscreenCanvas(D,E):ro("canvas")}function v(D,E,G){let Y=1;const $=Ne(D);if(($.width>G||$.height>G)&&(Y=G/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const j=Math.floor(Y*$.width),Ct=Math.floor(Y*$.height);u===void 0&&(u=M(j,Ct));const rt=E?M(j,Ct):u;return rt.width=j,rt.height=Ct,rt.getContext("2d").drawImage(D,0,0,j,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+j+"x"+Ct+")."),rt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),D;return D}function x(D){return D.generateMipmaps}function m(D){n.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(D,E,G,Y,$=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=E;if(E===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),E===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),E===n.RGBA){const Ct=$?ga:le.getTransfer(Y);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=Ct===de?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(D,E){let G;return D?E===null||E===bs||E===no?G=n.DEPTH24_STENCIL8:E===$n?G=n.DEPTH32F_STENCIL8:E===eo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bs||E===no?G=n.DEPTH_COMPONENT24:E===$n?G=n.DEPTH_COMPONENT32F:E===eo&&(G=n.DEPTH_COMPONENT16),G}function w(D,E){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==En&&D.minFilter!==Sn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function A(D){const E=D.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&h.delete(E)}function P(D){const E=D.target;E.removeEventListener("dispose",P),g(E)}function R(D){const E=i.get(D);if(E.__webglInit===void 0)return;const G=D.source,Y=f.get(G);if(Y){const $=Y[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&p(D),Object.keys(Y).length===0&&f.delete(G)}i.remove(D)}function p(D){const E=i.get(D);n.deleteTexture(E.__webglTexture);const G=D.source,Y=f.get(G);delete Y[E.__cacheKey],o.memory.textures--}function g(D){const E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(E.__webglFramebuffer[Y]))for(let $=0;$<E.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(E.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(E.__webglFramebuffer[Y]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Y])}else{if(Array.isArray(E.__webglFramebuffer))for(let Y=0;Y<E.__webglFramebuffer.length;Y++)n.deleteFramebuffer(E.__webglFramebuffer[Y]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Y=0;Y<E.__webglColorRenderbuffer.length;Y++)E.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Y]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=D.textures;for(let Y=0,$=G.length;Y<$;Y++){const j=i.get(G[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(G[Y])}i.remove(D)}let S=0;function T(){S=0}function L(){const D=S;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),S+=1,D}function I(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function N(D,E){const G=i.get(D);if(D.isVideoTexture&&Kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const Y=D.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,D,E);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function O(D,E){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){K(G,D,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function W(D,E){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){K(G,D,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function k(D,E){const G=i.get(D);if(D.version>0&&G.__version!==D.version){J(G,D,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}const Z={[Ss]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[ma]:n.MIRRORED_REPEAT},tt={[En]:n.NEAREST,[l0]:n.NEAREST_MIPMAP_NEAREST,[Ao]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[si]:n.LINEAR_MIPMAP_LINEAR},lt={[f0]:n.NEVER,[x0]:n.ALWAYS,[d0]:n.LESS,[Cf]:n.LEQUAL,[p0]:n.EQUAL,[v0]:n.GEQUAL,[m0]:n.GREATER,[g0]:n.NOTEQUAL};function bt(D,E){if(E.type===$n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Sn||E.magFilter===Qa||E.magFilter===Ao||E.magFilter===si||E.minFilter===Sn||E.minFilter===Qa||E.minFilter===Ao||E.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Z[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Z[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Z[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,tt[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===En||E.minFilter!==Ao&&E.minFilter!==si||E.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function It(D,E){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",A));const Y=E.source;let $=f.get(Y);$===void 0&&($={},f.set(Y,$));const j=I(E);if(j!==D.__cacheKey){$[j]===void 0&&($[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),$[j].usedTimes++;const Ct=$[D.__cacheKey];Ct!==void 0&&($[D.__cacheKey].usedTimes--,Ct.usedTimes===0&&p(E)),D.__cacheKey=j,D.__webglTexture=$[j].texture}return G}function kt(D,E,G){return Math.floor(Math.floor(D/G)/E)}function Vt(D,E,G,Y){const j=D.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,Y,E.data);else{j.sort((it,dt)=>it.start-dt.start);let Ct=0;for(let it=1;it<j.length;it++){const dt=j[Ct],Ft=j[it],Rt=dt.start+dt.count,ht=kt(Ft.start,E.width,4),qt=kt(dt.start,E.width,4);Ft.start<=Rt+1&&ht===qt&&kt(Ft.start+Ft.count-1,E.width,4)===ht?dt.count=Math.max(dt.count,Ft.start+Ft.count-dt.start):(++Ct,j[Ct]=Ft)}j.length=Ct+1;const rt=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let it=0,dt=j.length;it<dt;it++){const Ft=j[it],Rt=Math.floor(Ft.start/4),ht=Math.ceil(Ft.count/4),qt=Rt%E.width,B=Math.floor(Rt/E.width),st=ht,ot=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,qt,B,st,ot,G,Y,E.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,rt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function K(D,E,G){let Y=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=n.TEXTURE_3D);const $=It(D,E),j=E.source;e.bindTexture(Y,D.__webglTexture,n.TEXTURE0+G);const Ct=i.get(j);if(j.version!==Ct.__version||$===!0){e.activeTexture(n.TEXTURE0+G);const rt=le.getPrimaries(le.workingColorSpace),wt=E.colorSpace===Hi?null:le.getPrimaries(E.colorSpace),Tt=E.colorSpace===Hi||rt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let it=v(E.image,!1,s.maxTextureSize);it=je(E,it);const dt=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type);let Rt=b(E.internalFormat,dt,Ft,E.colorSpace,E.isVideoTexture);bt(Y,E);let ht;const qt=E.mipmaps,B=E.isVideoTexture!==!0,st=Ct.__version===void 0||$===!0,ot=j.dataReady,vt=w(E,it);if(E.isDepthTexture)Rt=_(E.format===so,E.type),st&&(B?e.texStorage2D(n.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,dt,Ft,null));else if(E.isDataTexture)if(qt.length>0){B&&st&&e.texStorage2D(n.TEXTURE_2D,vt,Rt,qt[0].width,qt[0].height);for(let et=0,Q=qt.length;et<Q;et++)ht=qt[et],B?ot&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,Ft,ht.data):e.texImage2D(n.TEXTURE_2D,et,Rt,ht.width,ht.height,0,dt,Ft,ht.data);E.generateMipmaps=!1}else B?(st&&e.texStorage2D(n.TEXTURE_2D,vt,Rt,it.width,it.height),ot&&Vt(E,it,dt,Ft)):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,dt,Ft,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Rt,qt[0].width,qt[0].height,it.depth);for(let et=0,Q=qt.length;et<Q;et++)if(ht=qt[et],E.format!==bn)if(dt!==null)if(B){if(ot)if(E.layerUpdates.size>0){const Mt=Eu(ht.width,ht.height,E.format,E.type);for(const Ht of E.layerUpdates){const xe=ht.data.subarray(Ht*Mt/ht.data.BYTES_PER_ELEMENT,(Ht+1)*Mt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Ht,ht.width,ht.height,1,dt,xe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,dt,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Rt,ht.width,ht.height,it.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,dt,Ft,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Rt,ht.width,ht.height,it.depth,0,dt,Ft,ht.data)}else{B&&st&&e.texStorage2D(n.TEXTURE_2D,vt,Rt,qt[0].width,qt[0].height);for(let et=0,Q=qt.length;et<Q;et++)ht=qt[et],E.format!==bn?dt!==null?B?ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Rt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ot&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,Ft,ht.data):e.texImage2D(n.TEXTURE_2D,et,Rt,ht.width,ht.height,0,dt,Ft,ht.data)}else if(E.isDataArrayTexture)if(B){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Rt,it.width,it.height,it.depth),ot)if(E.layerUpdates.size>0){const et=Eu(it.width,it.height,E.format,E.type);for(const Q of E.layerUpdates){const Mt=it.data.subarray(Q*et/it.data.BYTES_PER_ELEMENT,(Q+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,dt,Ft,Mt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,Ft,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,dt,Ft,it.data);else if(E.isData3DTexture)B?(st&&e.texStorage3D(n.TEXTURE_3D,vt,Rt,it.width,it.height,it.depth),ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,Ft,it.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,dt,Ft,it.data);else if(E.isFramebufferTexture){if(st)if(B)e.texStorage2D(n.TEXTURE_2D,vt,Rt,it.width,it.height);else{let et=it.width,Q=it.height;for(let Mt=0;Mt<vt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Rt,et,Q,0,dt,Ft,null),et>>=1,Q>>=1}}else if(qt.length>0){if(B&&st){const et=Ne(qt[0]);e.texStorage2D(n.TEXTURE_2D,vt,Rt,et.width,et.height)}for(let et=0,Q=qt.length;et<Q;et++)ht=qt[et],B?ot&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt,Ft,ht):e.texImage2D(n.TEXTURE_2D,et,Rt,dt,Ft,ht);E.generateMipmaps=!1}else if(B){if(st){const et=Ne(it);e.texStorage2D(n.TEXTURE_2D,vt,Rt,et.width,et.height)}ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ft,it)}else e.texImage2D(n.TEXTURE_2D,0,Rt,dt,Ft,it);x(E)&&m(Y),Ct.__version=j.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function J(D,E,G){if(E.image.length!==6)return;const Y=It(D,E),$=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);const j=i.get($);if($.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);const Ct=le.getPrimaries(le.workingColorSpace),rt=E.colorSpace===Hi?null:le.getPrimaries(E.colorSpace),wt=E.colorSpace===Hi||Ct===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Tt=E.isCompressedTexture||E.image[0].isCompressedTexture,it=E.image[0]&&E.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!Tt&&!it?dt[Q]=v(E.image[Q],!0,s.maxCubemapSize):dt[Q]=it?E.image[Q].image:E.image[Q],dt[Q]=je(E,dt[Q]);const Ft=dt[0],Rt=r.convert(E.format,E.colorSpace),ht=r.convert(E.type),qt=b(E.internalFormat,Rt,ht,E.colorSpace),B=E.isVideoTexture!==!0,st=j.__version===void 0||Y===!0,ot=$.dataReady;let vt=w(E,Ft);bt(n.TEXTURE_CUBE_MAP,E);let et;if(Tt){B&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,qt,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){et=dt[Q].mipmaps;for(let Mt=0;Mt<et.length;Mt++){const Ht=et[Mt];E.format!==bn?Rt!==null?B?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,Ht.width,Ht.height,Rt,Ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,qt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,Ht.width,Ht.height,Rt,ht,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,qt,Ht.width,Ht.height,0,Rt,ht,Ht.data)}}}else{if(et=E.mipmaps,B&&st){et.length>0&&vt++;const Q=Ne(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){B?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,Rt,ht,dt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,dt[Q].width,dt[Q].height,0,Rt,ht,dt[Q].data);for(let Mt=0;Mt<et.length;Mt++){const xe=et[Mt].image[Q].image;B?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,xe.width,xe.height,Rt,ht,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,qt,xe.width,xe.height,0,Rt,ht,xe.data)}}else{B?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Rt,ht,dt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,Rt,ht,dt[Q]);for(let Mt=0;Mt<et.length;Mt++){const Ht=et[Mt];B?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,Rt,ht,Ht.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,qt,Rt,ht,Ht.image[Q])}}}x(E)&&m(n.TEXTURE_CUBE_MAP),j.__version=$.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function mt(D,E,G,Y,$,j){const Ct=r.convert(G.format,G.colorSpace),rt=r.convert(G.type),wt=b(G.internalFormat,Ct,rt,G.colorSpace),Tt=i.get(E),it=i.get(G);if(it.__renderTarget=E,!Tt.__hasExternalTextures){const dt=Math.max(1,E.width>>j),Ft=Math.max(1,E.height>>j);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,j,wt,dt,Ft,E.depth,0,Ct,rt,null):e.texImage2D($,j,wt,dt,Ft,0,Ct,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),_t(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,it.__webglTexture,0,Te(E)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,it.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(D,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){const Y=E.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,j=_(E.stencilBuffer,$),Ct=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=Te(E);_t(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,j,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,D)}else{const Y=E.textures;for(let $=0;$<Y.length;$++){const j=Y[$],Ct=r.convert(j.format,j.colorSpace),rt=r.convert(j.type),wt=b(j.internalFormat,Ct,rt,j.colorSpace),Tt=Te(E);G&&_t(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,wt,E.width,E.height):_t(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,wt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,wt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(E.depthTexture);Y.__renderTarget=E,(!Y.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);const $=Y.__webglTexture,j=Te(E);if(E.depthTexture.format===io)_t(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(E.depthTexture.format===so)_t(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function te(D){const E=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const Y=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Y){const $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=Y}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=D.texture.mipmaps;Y&&Y.length>0?At(E.__webglFramebuffer[0],D):At(E.__webglFramebuffer,D)}else if(G){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]===void 0)E.__webglDepthbuffer[Y]=n.createRenderbuffer(),Nt(E.__webglDepthbuffer[Y],D,!1);else{const $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}else{const Y=D.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Nt(E.__webglDepthbuffer,D,!1);else{const $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(D,E,G){const Y=i.get(D);E!==void 0&&mt(Y.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&te(D)}function F(D){const E=D.texture,G=i.get(D),Y=i.get(E);D.addEventListener("dispose",P);const $=D.textures,j=D.isWebGLCubeRenderTarget===!0,Ct=$.length>1;if(Ct||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=E.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[rt]=[];for(let wt=0;wt<E.mipmaps.length;wt++)G.__webglFramebuffer[rt][wt]=n.createFramebuffer()}else G.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let rt=0;rt<E.mipmaps.length;rt++)G.__webglFramebuffer[rt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let rt=0,wt=$.length;rt<wt;rt++){const Tt=i.get($[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&_t(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let rt=0;rt<$.length;rt++){const wt=$[rt];G.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[rt]);const Tt=r.convert(wt.format,wt.colorSpace),it=r.convert(wt.type),dt=b(wt.internalFormat,Tt,it,wt.colorSpace,D.isXRRenderTarget===!0),Ft=Te(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,dt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,G.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),bt(n.TEXTURE_CUBE_MAP,E);for(let rt=0;rt<6;rt++)if(E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)mt(G.__webglFramebuffer[rt][wt],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt);else mt(G.__webglFramebuffer[rt],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);x(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let rt=0,wt=$.length;rt<wt;rt++){const Tt=$[rt],it=i.get(Tt);let dt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(dt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),bt(dt,Tt),mt(G.__webglFramebuffer,D,Tt,n.COLOR_ATTACHMENT0+rt,dt,0),x(Tt)&&m(dt)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),bt(rt,E),E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)mt(G.__webglFramebuffer[wt],D,E,n.COLOR_ATTACHMENT0,rt,wt);else mt(G.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,rt,0);x(E)&&m(rt),e.unbindTexture()}D.depthBuffer&&te(D)}function Ee(D){const E=D.textures;for(let G=0,Y=E.length;G<Y;G++){const $=E[G];if(x($)){const j=y(D),Ct=i.get($).__webglTexture;e.bindTexture(j,Ct),m(j),e.unbindTexture()}}}const Wt=[],Ot=[];function yt(D){if(D.samples>0){if(_t(D)===!1){const E=D.textures,G=D.width,Y=D.height;let $=n.COLOR_BUFFER_BIT;const j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(D),rt=E.length>1;if(rt)for(let Tt=0;Tt<E.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const wt=D.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<E.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);const it=i.get(E[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,$,n.NEAREST),l===!0&&(Wt.length=0,Ot.length=0,Wt.push(n.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Wt.push(j),Ot.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<E.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);const it=i.get(E[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Te(D){return Math.min(s.maxSamples,D.samples)}function _t(D){const E=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Kt(D){const E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function je(D,E){const G=D.colorSpace,Y=D.format,$=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==ur&&G!==Hi&&(le.getTransfer(G)===de?(Y!==bn||$!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=T,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=Be,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=_t}function _x(n,t){function e(i,s=Hi){let r;const o=le.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sf)return n.BYTE;if(i===bf)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===Xc)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===Ps)return n.HALF_FLOAT;if(i===Ef)return n.ALPHA;if(i===Tf)return n.RGB;if(i===bn)return n.RGBA;if(i===io)return n.DEPTH_COMPONENT;if(i===so)return n.DEPTH_STENCIL;if(i===Yc)return n.RED;if(i===Jc)return n.RED_INTEGER;if(i===Rf)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===ea||i===na||i===ia||i===sa)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===rc||i===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sc||i===rc)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===vc||i===xc||i===Mc||i===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ac)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===Sc||i===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ac||i===wc||i===Ec||i===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`;class Ax{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Gf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ci({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wx extends yr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,M=null;const v=typeof XRWebGLBinding<"u",x=new Ax,m={},y=e.getContextAttributes();let b=null,_=null;const w=[],A=[],P=new at;let R=null;const p=new ln;p.viewport=new oe;const g=new ln;g.viewport=new oe;const S=[p,g],T=new qm;let L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=w[K];return J===void 0&&(J=new Ml,w[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=w[K];return J===void 0&&(J=new Ml,w[K]=J),J.getGripSpace()},this.getHand=function(K){let J=w[K];return J===void 0&&(J=new Ml,w[K]=J),J.getHandSpace()};function N(K){const J=A.indexOf(K.inputSource);if(J===-1)return;const mt=w[J];mt!==void 0&&(mt.update(K.inputSource,K.frame,c||o),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let K=0;K<w.length;K++){const J=A[K];J!==null&&(A[K]=null,w[K].disconnect(J))}L=null,I=null,x.reset();for(const K in m)delete m[K];t.setRenderTarget(b),d=null,f=null,u=null,s=null,_=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Nt=null,At=null;y.depth&&(At=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?so:io,Nt=y.stencil?no:bs);const te={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Yi(f.textureWidth,f.textureHeight,{format:bn,type:pn,depthTexture:new Hf(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Yi(d.framebufferWidth,d.framebufferHeight,{format:bn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(K){for(let J=0;J<K.removed.length;J++){const mt=K.removed[J],Nt=A.indexOf(mt);Nt>=0&&(A[Nt]=null,w[Nt].disconnect(mt))}for(let J=0;J<K.added.length;J++){const mt=K.added[J];let Nt=A.indexOf(mt);if(Nt===-1){for(let te=0;te<w.length;te++)if(te>=A.length){A.push(mt),Nt=te;break}else if(A[te]===null){A[te]=mt,Nt=te;break}if(Nt===-1)break}const At=w[Nt];At&&At.connect(mt)}}const k=new U,Z=new U;function tt(K,J,mt){k.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(mt.matrixWorld);const Nt=k.distanceTo(Z),At=J.projectionMatrix.elements,te=mt.projectionMatrix.elements,Be=At[14]/(At[10]-1),F=At[14]/(At[10]+1),Ee=(At[9]+1)/At[5],Wt=(At[9]-1)/At[5],Ot=(At[8]-1)/At[0],yt=(te[8]+1)/te[0],Te=Be*Ot,_t=Be*yt,Kt=Nt/(-Ot+yt),je=Kt*-Ot;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(je),K.translateZ(Kt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ne=Be+Kt,D=F+Kt,E=Te-je,G=_t+(Nt-je),Y=Ee*F/D*Ne,$=Wt*F/D*Ne;K.projectionMatrix.makePerspective(E,G,Y,$,Ne,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function lt(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,mt=K.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),T.near=g.near=p.near=J,T.far=g.far=p.far=mt,(L!==T.near||I!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,I=T.far),T.layers.mask=K.layers.mask|6,p.layers.mask=T.layers.mask&3,g.layers.mask=T.layers.mask&5;const Nt=K.parent,At=T.cameras;lt(T,Nt);for(let te=0;te<At.length;te++)lt(At[te],Nt);At.length===2?tt(T,p,g):T.projectionMatrix.copy(p.projectionMatrix),bt(K,T,Nt)};function bt(K,J,mt){mt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(T)},this.getCameraTexture=function(K){return m[K]};let It=null;function kt(K,J){if(h=J.getViewerPose(c||o),M=J,h!==null){const mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Nt=!1;mt.length!==T.cameras.length&&(T.cameras.length=0,Nt=!0);for(let F=0;F<mt.length;F++){const Ee=mt[F];let Wt=null;if(d!==null)Wt=d.getViewport(Ee);else{const yt=u.getViewSubImage(f,Ee);Wt=yt.viewport,F===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let Ot=S[F];Ot===void 0&&(Ot=new ln,Ot.layers.enable(F),Ot.viewport=new oe,S[F]=Ot),Ot.matrix.fromArray(Ee.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Ee.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),F===0&&(T.matrix.copy(Ot.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Nt===!0&&T.cameras.push(Ot)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const F=u.getDepthInformation(mt[0]);F&&F.isValid&&F.texture&&x.init(F,s.renderState)}if(At&&At.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<mt.length;F++){const Ee=mt[F].camera;if(Ee){let Wt=m[Ee];Wt||(Wt=new Gf,m[Ee]=Wt);const Ot=u.getCameraImage(Ee);Wt.sourceTexture=Ot}}}}for(let mt=0;mt<w.length;mt++){const Nt=A[mt],At=w[mt];Nt!==null&&At!==void 0&&At.update(Nt,J,c||o)}It&&It(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),M=null}const Vt=new Kf;Vt.setAnimationLoop(kt),this.setAnimationLoop=function(K){It=K},this.dispose=function(){}}}const as=new mn,Ex=new $t;function Tx(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Ff(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,_)):m.isMeshMatcapMaterial?(r(x,m),M(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,y,b):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===dn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===dn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const y=t.get(m),b=y.envMap,_=y.envMapRotation;b&&(x.envMap.value=b,as.copy(_),as.x*=-1,as.y*=-1,as.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),x.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(as)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,y,b){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=b*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,y){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){const y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rx(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const _=b.program;i.uniformBlockBinding(y,_)}function c(y,b){let _=s[y.id];_===void 0&&(M(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",x));const w=b.program;i.updateUBOMapping(y,w);const A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){const b=u();y.__bindingPointIndex=b;const _=n.createBuffer(),w=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const b=s[y.id],_=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,P=_.length;A<P;A++){const R=Array.isArray(_[A])?_[A]:[_[A]];for(let p=0,g=R.length;p<g;p++){const S=R[p];if(d(S,A,p,w)===!0){const T=S.__offset,L=Array.isArray(S.value)?S.value:[S.value];let I=0;for(let N=0;N<L.length;N++){const O=L[N],W=v(O);typeof O=="number"||typeof O=="boolean"?(S.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,T+I,S.__data)):O.isMatrix3?(S.__data[0]=O.elements[0],S.__data[1]=O.elements[1],S.__data[2]=O.elements[2],S.__data[3]=0,S.__data[4]=O.elements[3],S.__data[5]=O.elements[4],S.__data[6]=O.elements[5],S.__data[7]=0,S.__data[8]=O.elements[6],S.__data[9]=O.elements[7],S.__data[10]=O.elements[8],S.__data[11]=0):(O.toArray(S.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,b,_,w){const A=y.value,P=b+"_"+_;if(w[P]===void 0)return typeof A=="number"||typeof A=="boolean"?w[P]=A:w[P]=A.clone(),!0;{const R=w[P];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[P]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function M(y){const b=y.uniforms;let _=0;const w=16;for(let P=0,R=b.length;P<R;P++){const p=Array.isArray(b[P])?b[P]:[b[P]];for(let g=0,S=p.length;g<S;g++){const T=p[g],L=Array.isArray(T.value)?T.value:[T.value];for(let I=0,N=L.length;I<N;I++){const O=L[I],W=v(O),k=_%w,Z=k%W.boundary,tt=k+Z;_+=Z,tt!==0&&w-tt<W.storage&&(_+=w-tt),T.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=_,_+=W.storage}}}const A=_%w;return A>0&&(_+=w-A),y.__size=_,y.__cache={},this}function v(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function x(y){const b=y.target;b.removeEventListener("dispose",x);const _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Cx{constructor(t={}){const{canvas:e=N0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const M=new Uint32Array(4),v=new Int32Array(4);let x=null,m=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=ze;let A=0,P=0,R=null,p=-1,g=null;const S=new oe,T=new oe;let L=null;const I=new Lt(0);let N=0,O=e.width,W=e.height,k=1,Z=null,tt=null;const lt=new oe(0,0,O,W),bt=new oe(0,0,O,W);let It=!1;const kt=new sh;let Vt=!1,K=!1;const J=new $t,mt=new U,Nt=new oe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Be(){return R===null?k:1}let F=i;function Ee(C,V){return e.getContext(C,V)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",et,!1),F===null){const V="webgl2";if(F=Ee(V,C),F===null)throw Ee(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Wt,Ot,yt,Te,_t,Kt,je,Ne,D,E,G,Y,$,j,Ct,rt,wt,Tt,it,dt,Ft,Rt,ht,qt;function B(){Wt=new B2(F),Wt.init(),Rt=new _x(F,Wt),Ot=new U2(F,Wt,t,Rt),yt=new Mx(F,Wt),Ot.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Te=new H2(F),_t=new ox,Kt=new yx(F,Wt,yt,_t,Ot,Rt,Te),je=new D2(_),Ne=new z2(_),D=new Km(F),ht=new P2(F,D),E=new k2(F,D,Te,ht),G=new W2(F,E,D,Te),it=new G2(F,Ot,Kt),rt=new L2(_t),Y=new rx(_,je,Ne,Wt,Ot,ht,rt),$=new Tx(_,_t),j=new lx,Ct=new px(Wt),Tt=new C2(_,je,Ne,yt,G,d,l),wt=new vx(_,G,Ot),qt=new Rx(F,Te,Ot,yt),dt=new I2(F,Wt,Te),Ft=new V2(F,Wt,Te),Te.programs=Y.programs,_.capabilities=Ot,_.extensions=Wt,_.properties=_t,_.renderLists=j,_.shadowMap=wt,_.state=yt,_.info=Te}B();const st=new wx(_,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=Wt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Wt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(O,W,!1))},this.getSize=function(C){return C.set(O,W)},this.setSize=function(C,V,q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,W=V,e.width=Math.floor(C*k),e.height=Math.floor(V*k),q===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(O*k,W*k).floor()},this.setDrawingBufferSize=function(C,V,q){O=C,W=V,k=q,e.width=Math.floor(C*q),e.height=Math.floor(V*q),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,V,q,X){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,V,q,X),yt.viewport(S.copy(lt).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,V,q,X){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,V,q,X),yt.scissor(T.copy(bt).multiplyScalar(k).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(C){yt.setScissorTest(It=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,q=!0){let X=0;if(C){let H=!1;if(R!==null){const nt=R.texture.format;H=nt===Qc||nt===Zc||nt===Jc}if(H){const nt=R.texture.type,ft=nt===pn||nt===bs||nt===eo||nt===no||nt===jc||nt===Kc,xt=Tt.getClearColor(),gt=Tt.getClearAlpha(),Dt=xt.r,zt=xt.g,Pt=xt.b;ft?(M[0]=Dt,M[1]=zt,M[2]=Pt,M[3]=gt,F.clearBufferuiv(F.COLOR,0,M)):(v[0]=Dt,v[1]=zt,v[2]=Pt,v[3]=gt,F.clearBufferiv(F.COLOR,0,v))}else X|=F.COLOR_BUFFER_BIT}V&&(X|=F.DEPTH_BUFFER_BIT),q&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Tt.dispose(),j.dispose(),Ct.dispose(),_t.dispose(),je.dispose(),Ne.dispose(),G.dispose(),ht.dispose(),qt.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",ni),st.removeEventListener("sessionend",Lh),ts.stop()};function ot(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=Te.autoReset,V=wt.enabled,q=wt.autoUpdate,X=wt.needsUpdate,H=wt.type;B(),Te.autoReset=C,wt.enabled=V,wt.autoUpdate=q,wt.needsUpdate=X,wt.type=H}function et(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){const V=C.target;V.removeEventListener("dispose",Q),Mt(V)}function Mt(C){Ht(C),_t.remove(C)}function Ht(C){const V=_t.get(C).programs;V!==void 0&&(V.forEach(function(q){Y.releaseProgram(q)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,q,X,H,nt){V===null&&(V=At);const ft=H.isMesh&&H.matrixWorld.determinant()<0,xt=Sp(C,V,q,X,H);yt.setMaterial(X,ft);let gt=q.index,Dt=1;if(X.wireframe===!0){if(gt=E.getWireframeAttribute(q),gt===void 0)return;Dt=2}const zt=q.drawRange,Pt=q.attributes.position;let se=zt.start*Dt,fe=(zt.start+zt.count)*Dt;nt!==null&&(se=Math.max(se,nt.start*Dt),fe=Math.min(fe,(nt.start+nt.count)*Dt)),gt!==null?(se=Math.max(se,0),fe=Math.min(fe,gt.count)):Pt!=null&&(se=Math.max(se,0),fe=Math.min(fe,Pt.count));const Le=fe-se;if(Le<0||Le===1/0)return;ht.setup(H,X,xt,q,gt);let _e,pe=dt;if(gt!==null&&(_e=D.get(gt),pe=Ft,pe.setIndex(_e)),H.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*Be()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(H.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),yt.setLineWidth(Ut*Be()),H.isLineSegments?pe.setMode(F.LINES):H.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else H.isPoints?pe.setMode(F.POINTS):H.isSprite&&pe.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ut=H._multiDrawStarts,Ce=H._multiDrawCounts,ae=H._multiDrawCount,gn=gt?D.get(gt).bytesPerElement:1,Is=_t.get(X).currentProgram.getUniforms();for(let vn=0;vn<ae;vn++)Is.setValue(F,"_gl_DrawID",vn),pe.render(Ut[vn]/gn,Ce[vn])}else if(H.isInstancedMesh)pe.renderInstances(se,Le,H.count);else if(q.isInstancedBufferGeometry){const Ut=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ce=Math.min(q.instanceCount,Ut);pe.renderInstances(se,Le,Ce)}else pe.render(se,Le)};function xe(C,V,q){C.transparent===!0&&C.side===Ve&&C.forceSinglePass===!1?(C.side=dn,C.needsUpdate=!0,bo(C,V,q),C.side=Ei,C.needsUpdate=!0,bo(C,V,q),C.side=Ve):bo(C,V,q)}this.compile=function(C,V,q=null){q===null&&(q=C),m=Ct.get(q),m.init(V),b.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),C!==q&&C.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const X=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const nt=H.material;if(nt)if(Array.isArray(nt))for(let ft=0;ft<nt.length;ft++){const xt=nt[ft];xe(xt,q,H),X.add(xt)}else xe(nt,q,H),X.add(nt)}),m=b.pop(),X},this.compileAsync=function(C,V,q=null){const X=this.compile(C,V,q);return new Promise(H=>{function nt(){if(X.forEach(function(ft){_t.get(ft).currentProgram.isReady()&&X.delete(ft)}),X.size===0){H(C);return}setTimeout(nt,10)}Wt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ce=null;function ui(C){ce&&ce(C)}function ni(){ts.stop()}function Lh(){ts.start()}const ts=new Kf;ts.setAnimationLoop(ui),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(C){ce=C,st.setAnimationLoop(C),C===null?ts.stop():ts.start()},st.addEventListener("sessionstart",ni),st.addEventListener("sessionend",Lh),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(V),V=st.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,R),m=Ct.get(C,b.length),m.init(V),b.push(m),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),kt.setFromProjectionMatrix(J,ri,V.reversedDepth),K=this.localClippingEnabled,Vt=rt.init(this.clippingPlanes,K),x=j.get(C,y.length),x.init(),y.push(x),st.enabled===!0&&st.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&Ja(nt,V,-1/0,_.sortObjects)}Ja(C,V,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Z,tt),te=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,te&&Tt.addToRenderList(x,C),this.info.render.frame++,Vt===!0&&rt.beginShadows();const q=m.state.shadowsArray;wt.render(q,C,V),Vt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=x.opaque,H=x.transmissive;if(m.setupLights(),V.isArrayCamera){const nt=V.cameras;if(H.length>0)for(let ft=0,xt=nt.length;ft<xt;ft++){const gt=nt[ft];Nh(X,H,C,gt)}te&&Tt.render(C);for(let ft=0,xt=nt.length;ft<xt;ft++){const gt=nt[ft];Dh(x,C,gt,gt.viewport)}}else H.length>0&&Nh(X,H,C,V),te&&Tt.render(C),Dh(x,C,V);R!==null&&P===0&&(Kt.updateMultisampleRenderTarget(R),Kt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,V),ht.resetDefaultState(),p=-1,g=null,b.pop(),b.length>0?(m=b[b.length-1],Vt===!0&&rt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function Ja(C,V,q,X){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||kt.intersectsSprite(C)){X&&Nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(J);const ft=G.update(C),xt=C.material;xt.visible&&x.push(C,ft,xt,q,Nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||kt.intersectsObject(C))){const ft=G.update(C),xt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Nt.copy(C.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Nt.copy(ft.boundingSphere.center)),Nt.applyMatrix4(C.matrixWorld).applyMatrix4(J)),Array.isArray(xt)){const gt=ft.groups;for(let Dt=0,zt=gt.length;Dt<zt;Dt++){const Pt=gt[Dt],se=xt[Pt.materialIndex];se&&se.visible&&x.push(C,ft,se,q,Nt.z,Pt)}}else xt.visible&&x.push(C,ft,xt,q,Nt.z,null)}}const nt=C.children;for(let ft=0,xt=nt.length;ft<xt;ft++)Ja(nt[ft],V,q,X)}function Dh(C,V,q,X){const H=C.opaque,nt=C.transmissive,ft=C.transparent;m.setupLightsView(q),Vt===!0&&rt.setGlobalState(_.clippingPlanes,q),X&&yt.viewport(S.copy(X)),H.length>0&&So(H,V,q),nt.length>0&&So(nt,V,q),ft.length>0&&So(ft,V,q),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Nh(C,V,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Yi(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Ps:pn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const nt=m.state.transmissionRenderTarget[X.id],ft=X.viewport||S;nt.setSize(ft.z*_.transmissionResolutionScale,ft.w*_.transmissionResolutionScale);const xt=_.getRenderTarget(),gt=_.getActiveCubeFace(),Dt=_.getActiveMipmapLevel();_.setRenderTarget(nt),_.getClearColor(I),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),te&&Tt.render(q);const zt=_.toneMapping;_.toneMapping=Xi;const Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),Vt===!0&&rt.setGlobalState(_.clippingPlanes,X),So(C,q,X),Kt.updateMultisampleRenderTarget(nt),Kt.updateRenderTargetMipmap(nt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let fe=0,Le=V.length;fe<Le;fe++){const _e=V[fe],pe=_e.object,Ut=_e.geometry,Ce=_e.material,ae=_e.group;if(Ce.side===Ve&&pe.layers.test(X.layers)){const gn=Ce.side;Ce.side=dn,Ce.needsUpdate=!0,Fh(pe,q,X,Ut,Ce,ae),Ce.side=gn,Ce.needsUpdate=!0,se=!0}}se===!0&&(Kt.updateMultisampleRenderTarget(nt),Kt.updateRenderTargetMipmap(nt))}_.setRenderTarget(xt,gt,Dt),_.setClearColor(I,N),Pt!==void 0&&(X.viewport=Pt),_.toneMapping=zt}function So(C,V,q){const X=V.isScene===!0?V.overrideMaterial:null;for(let H=0,nt=C.length;H<nt;H++){const ft=C[H],xt=ft.object,gt=ft.geometry,Dt=ft.group;let zt=ft.material;zt.allowOverride===!0&&X!==null&&(zt=X),xt.layers.test(q.layers)&&Fh(xt,V,q,gt,zt,Dt)}}function Fh(C,V,q,X,H,nt){C.onBeforeRender(_,V,q,X,H,nt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(_,V,q,X,C,nt),H.transparent===!0&&H.side===Ve&&H.forceSinglePass===!1?(H.side=dn,H.needsUpdate=!0,_.renderBufferDirect(q,V,X,H,C,nt),H.side=Ei,H.needsUpdate=!0,_.renderBufferDirect(q,V,X,H,C,nt),H.side=Ve):_.renderBufferDirect(q,V,X,H,C,nt),C.onAfterRender(_,V,q,X,H,nt)}function bo(C,V,q){V.isScene!==!0&&(V=At);const X=_t.get(C),H=m.state.lights,nt=m.state.shadowsArray,ft=H.state.version,xt=Y.getParameters(C,H.state,nt,V,q),gt=Y.getProgramCacheKey(xt);let Dt=X.programs;X.environment=C.isMeshStandardMaterial?V.environment:null,X.fog=V.fog,X.envMap=(C.isMeshStandardMaterial?Ne:je).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Dt===void 0&&(C.addEventListener("dispose",Q),Dt=new Map,X.programs=Dt);let zt=Dt.get(gt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===ft)return zh(C,xt),zt}else xt.uniforms=Y.getUniforms(C),C.onBeforeCompile(xt,_),zt=Y.acquireProgram(xt,gt),Dt.set(gt,zt),X.uniforms=xt.uniforms;const Pt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),zh(C,xt),X.needsLights=Ap(C),X.lightsStateVersion=ft,X.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.lightProbe.value=H.state.probe,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.directionalShadowMap.value=H.state.directionalShadowMap,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotShadowMap.value=H.state.spotShadowMap,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMap.value=H.state.pointShadowMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function Oh(C){if(C.uniformsList===null){const V=C.currentProgram.getUniforms();C.uniformsList=ra.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function zh(C,V){const q=_t.get(C);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function Sp(C,V,q,X,H){V.isScene!==!0&&(V=At),Kt.resetTextureUnits();const nt=V.fog,ft=X.isMeshStandardMaterial?V.environment:null,xt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ur,gt=(X.isMeshStandardMaterial?Ne:je).get(X.envMap||ft),Dt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,zt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,fe=!!q.morphAttributes.color;let Le=Xi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Le=_.toneMapping);const _e=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pe=_e!==void 0?_e.length:0,Ut=_t.get(X),Ce=m.state.lights;if(Vt===!0&&(K===!0||C!==g)){const rn=C===g&&X.id===p;rt.setState(X,C,rn)}let ae=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Ce.state.version||Ut.outputColorSpace!==xt||H.isBatchedMesh&&Ut.batching===!1||!H.isBatchedMesh&&Ut.batching===!0||H.isBatchedMesh&&Ut.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ut.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ut.instancing===!1||!H.isInstancedMesh&&Ut.instancing===!0||H.isSkinnedMesh&&Ut.skinning===!1||!H.isSkinnedMesh&&Ut.skinning===!0||H.isInstancedMesh&&Ut.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ut.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ut.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ut.instancingMorph===!1&&H.morphTexture!==null||Ut.envMap!==gt||X.fog===!0&&Ut.fog!==nt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==rt.numPlanes||Ut.numIntersection!==rt.numIntersection)||Ut.vertexAlphas!==Dt||Ut.vertexTangents!==zt||Ut.morphTargets!==Pt||Ut.morphNormals!==se||Ut.morphColors!==fe||Ut.toneMapping!==Le||Ut.morphTargetsCount!==pe)&&(ae=!0):(ae=!0,Ut.__version=X.version);let gn=Ut.currentProgram;ae===!0&&(gn=bo(X,V,H));let Is=!1,vn=!1,Er=!1;const Pe=gn.getUniforms(),Ln=Ut.uniforms;if(yt.useProgram(gn.program)&&(Is=!0,vn=!0,Er=!0),X.id!==p&&(p=X.id,vn=!0),Is||g!==C){yt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pe.setValue(F,"projectionMatrix",C.projectionMatrix),Pe.setValue(F,"viewMatrix",C.matrixWorldInverse);const cn=Pe.map.cameraPosition;cn!==void 0&&cn.setValue(F,mt.setFromMatrixPosition(C.matrixWorld)),Ot.logarithmicDepthBuffer&&Pe.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pe.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),g!==C&&(g=C,vn=!0,Er=!0)}if(H.isSkinnedMesh){Pe.setOptional(F,H,"bindMatrix"),Pe.setOptional(F,H,"bindMatrixInverse");const rn=H.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Pe.setValue(F,"boneTexture",rn.boneTexture,Kt))}H.isBatchedMesh&&(Pe.setOptional(F,H,"batchingTexture"),Pe.setValue(F,"batchingTexture",H._matricesTexture,Kt),Pe.setOptional(F,H,"batchingIdTexture"),Pe.setValue(F,"batchingIdTexture",H._indirectTexture,Kt),Pe.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Pe.setValue(F,"batchingColorTexture",H._colorsTexture,Kt));const Dn=q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&it.update(H,q,gn),(vn||Ut.receiveShadow!==H.receiveShadow)&&(Ut.receiveShadow=H.receiveShadow,Pe.setValue(F,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ln.envMap.value=gt,Ln.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&V.environment!==null&&(Ln.envMapIntensity.value=V.environmentIntensity),vn&&(Pe.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&bp(Ln,Er),nt&&X.fog===!0&&$.refreshFogUniforms(Ln,nt),$.refreshMaterialUniforms(Ln,X,k,W,m.state.transmissionRenderTarget[C.id]),ra.upload(F,Oh(Ut),Ln,Kt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ra.upload(F,Oh(Ut),Ln,Kt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pe.setValue(F,"center",H.center),Pe.setValue(F,"modelViewMatrix",H.modelViewMatrix),Pe.setValue(F,"normalMatrix",H.normalMatrix),Pe.setValue(F,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const rn=X.uniformsGroups;for(let cn=0,Za=rn.length;cn<Za;cn++){const es=rn[cn];qt.update(es,gn),qt.bind(es,gn)}}return gn}function bp(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Ap(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,V,q){const X=_t.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),_t.get(C.texture).__webglTexture=V,_t.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){const q=_t.get(C);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};const wp=F.createFramebuffer();this.setRenderTarget=function(C,V=0,q=0){R=C,A=V,P=q;let X=!0,H=null,nt=!1,ft=!1;if(C){const gt=_t.get(C);if(gt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(F.FRAMEBUFFER,null),X=!1;else if(gt.__webglFramebuffer===void 0)Kt.setupRenderTarget(C);else if(gt.__hasExternalTextures)Kt.rebindTextures(C,_t.get(C.texture).__webglTexture,_t.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Pt=C.depthTexture;if(gt.__boundDepthTexture!==Pt){if(Pt!==null&&_t.has(Pt)&&(C.width!==Pt.image.width||C.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(C)}}const Dt=C.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);const zt=_t.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(zt[V])?H=zt[V][q]:H=zt[V],nt=!0):C.samples>0&&Kt.useMultisampledRTT(C)===!1?H=_t.get(C).__webglMultisampledFramebuffer:Array.isArray(zt)?H=zt[q]:H=zt,S.copy(C.viewport),T.copy(C.scissor),L=C.scissorTest}else S.copy(lt).multiplyScalar(k).floor(),T.copy(bt).multiplyScalar(k).floor(),L=It;if(q!==0&&(H=wp),yt.bindFramebuffer(F.FRAMEBUFFER,H)&&X&&yt.drawBuffers(C,H),yt.viewport(S),yt.scissor(T),yt.setScissorTest(L),nt){const gt=_t.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,gt.__webglTexture,q)}else if(ft){const gt=V;for(let Dt=0;Dt<C.textures.length;Dt++){const zt=_t.get(C.textures[Dt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Dt,zt.__webglTexture,q,gt)}}else if(C!==null&&q!==0){const gt=_t.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,q)}p=-1},this.readRenderTargetPixels=function(C,V,q,X,H,nt,ft,xt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=_t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){yt.bindFramebuffer(F.FRAMEBUFFER,gt);try{const Dt=C.textures[xt],zt=Dt.format,Pt=Dt.type;if(!Ot.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-X&&q>=0&&q<=C.height-H&&(C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xt),F.readPixels(V,q,X,H,Rt.convert(zt),Rt.convert(Pt),nt))}finally{const Dt=R!==null?_t.get(R).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(C,V,q,X,H,nt,ft,xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=_t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt)if(V>=0&&V<=C.width-X&&q>=0&&q<=C.height-H){yt.bindFramebuffer(F.FRAMEBUFFER,gt);const Dt=C.textures[xt],zt=Dt.format,Pt=Dt.type;if(!Ot.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,se),F.bufferData(F.PIXEL_PACK_BUFFER,nt.byteLength,F.STREAM_READ),C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xt),F.readPixels(V,q,X,H,Rt.convert(zt),Rt.convert(Pt),0);const fe=R!==null?_t.get(R).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,fe);const Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await F0(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,se),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,nt),F.deleteBuffer(se),F.deleteSync(Le),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,q=0){const X=Math.pow(2,-q),H=Math.floor(C.image.width*X),nt=Math.floor(C.image.height*X),ft=V!==null?V.x:0,xt=V!==null?V.y:0;Kt.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,ft,xt,H,nt),yt.unbindTexture()};const Ep=F.createFramebuffer(),Tp=F.createFramebuffer();this.copyTextureToTexture=function(C,V,q=null,X=null,H=0,nt=null){nt===null&&(H!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=H,H=0):nt=0);let ft,xt,gt,Dt,zt,Pt,se,fe,Le;const _e=C.isCompressedTexture?C.mipmaps[nt]:C.image;if(q!==null)ft=q.max.x-q.min.x,xt=q.max.y-q.min.y,gt=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,zt=q.min.y,Pt=q.isBox3?q.min.z:0;else{const Dn=Math.pow(2,-H);ft=Math.floor(_e.width*Dn),xt=Math.floor(_e.height*Dn),C.isDataArrayTexture?gt=_e.depth:C.isData3DTexture?gt=Math.floor(_e.depth*Dn):gt=1,Dt=0,zt=0,Pt=0}X!==null?(se=X.x,fe=X.y,Le=X.z):(se=0,fe=0,Le=0);const pe=Rt.convert(V.format),Ut=Rt.convert(V.type);let Ce;V.isData3DTexture?(Kt.setTexture3D(V,0),Ce=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Kt.setTexture2DArray(V,0),Ce=F.TEXTURE_2D_ARRAY):(Kt.setTexture2D(V,0),Ce=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const ae=F.getParameter(F.UNPACK_ROW_LENGTH),gn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Is=F.getParameter(F.UNPACK_SKIP_PIXELS),vn=F.getParameter(F.UNPACK_SKIP_ROWS),Er=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,_e.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),F.pixelStorei(F.UNPACK_SKIP_ROWS,zt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Pt);const Pe=C.isDataArrayTexture||C.isData3DTexture,Ln=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){const Dn=_t.get(C),rn=_t.get(V),cn=_t.get(Dn.__renderTarget),Za=_t.get(rn.__renderTarget);yt.bindFramebuffer(F.READ_FRAMEBUFFER,cn.__webglFramebuffer),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let es=0;es<gt;es++)Pe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.get(C).__webglTexture,H,Pt+es),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.get(V).__webglTexture,nt,Le+es)),F.blitFramebuffer(Dt,zt,ft,xt,se,fe,ft,xt,F.DEPTH_BUFFER_BIT,F.NEAREST);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||_t.has(C)){const Dn=_t.get(C),rn=_t.get(V);yt.bindFramebuffer(F.READ_FRAMEBUFFER,Ep),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Tp);for(let cn=0;cn<gt;cn++)Pe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dn.__webglTexture,H,Pt+cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dn.__webglTexture,H),Ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,nt,Le+cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,nt),H!==0?F.blitFramebuffer(Dt,zt,ft,xt,se,fe,ft,xt,F.COLOR_BUFFER_BIT,F.NEAREST):Ln?F.copyTexSubImage3D(Ce,nt,se,fe,Le+cn,Dt,zt,ft,xt):F.copyTexSubImage2D(Ce,nt,se,fe,Dt,zt,ft,xt);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ln?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Ce,nt,se,fe,Le,ft,xt,gt,pe,Ut,_e.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,nt,se,fe,Le,ft,xt,gt,pe,_e.data):F.texSubImage3D(Ce,nt,se,fe,Le,ft,xt,gt,pe,Ut,_e):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,nt,se,fe,ft,xt,pe,Ut,_e.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,nt,se,fe,_e.width,_e.height,pe,_e.data):F.texSubImage2D(F.TEXTURE_2D,nt,se,fe,ft,xt,pe,Ut,_e);F.pixelStorei(F.UNPACK_ROW_LENGTH,ae),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Is),F.pixelStorei(F.UNPACK_SKIP_ROWS,vn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Er),nt===0&&V.generateMipmaps&&F.generateMipmap(Ce),yt.unbindTexture()},this.initRenderTarget=function(C){_t.get(C).__webglFramebuffer===void 0&&Kt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Kt.setTextureCube(C,0):C.isData3DTexture?Kt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Kt.setTexture2DArray(C,0):Kt.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){A=0,P=0,R=null,yt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const zr=new U;function Fn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;zr.copy(t),zr[i]=0,zr.normalize();const c=.5*o/(o+a),h=1-zr.angleTo(n)/l;return Math.sign(zr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class gh extends Vn{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,M=u.length/6,v=new U,x=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/M)){case 0:v.set(1,0,0),d[y+0]=Fn(v,c,"z","y",r,i),d[y+1]=1-Fn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-Fn(v,c,"z","y",r,i),d[y+1]=1-Fn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-Fn(v,c,"x","z",r,t),d[y+1]=Fn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[y+0]=1-Fn(v,c,"x","z",r,t),d[y+1]=1-Fn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[y+0]=1-Fn(v,c,"x","y",r,t),d[y+1]=1-Fn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=Fn(v,c,"x","y",r,t),d[y+1]=1-Fn(v,c,"y","x",r,e);break}}static fromJSON(t){return new gh(t.width,t.height,t.depth,t.segments,t.radius)}}const Px=9,Ix="NPC 09 • MIRA",Ux=[-.22,.01,2.48,.14],Lx=[-2.35,-9],Dx=7,Nx={mira:[["assets/d0090872-ead6-48b8-8bd2-953af8904452/026eeb26-d2e6-46c7-bf9b-8c45c0c61812.bin",75e4,"e7c430f87663"],["assets/d0090872-ead6-48b8-8bd2-953af8904452/adf1fedb-4a05-4025-9f59-da6817edbe9a.bin",577062,"32a504f5b3e6"]]},Fx=[["Honey brown",11046],["Eyes",2304],["Skin",66228],["Ivory",21252],["Sand",14640],["Camel",19632],["Sash",3708],["Brass",10560],["Scarf",4524]],$f={id:Px,title:Ix,spawn:Ux,goal:Lx,pause:Dx,parts:Nx,groups:Fx},Ox=8,zx="NPC 08 • NARA",Bx=[.42,.009,3.34,-.055],kx=[-1.45,-9],Vx=20,Hx=6,Gx={},Wx={id:Ox,title:zx,spawn:Bx,goal:kx,pause:Vx,sharedWith:Hx,parts:Gx},qx=7,Xx="NPC 07 • ARIN",jx=[-2.14,.009,-1.05,.52],Kx=[2.25,4.63],Yx=2.1,Jx=5,Zx={},Qx={id:qx,title:Xx,spawn:jx,goal:Kx,pause:Yx,sharedWith:Jx,parts:Zx},$x=1,tM="NPC 01 • VOLT",eM=[-1.18,.006,2.76,.38],nM=[1.7,4.45],iM=2.6,sM={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},rM={id:$x,title:tM,spawn:eM,goal:nM,pause:iM,parts:sM},oM=2,aM="NPC 02 • PALM",lM=[1.47,.006,2.16,-.32],cM=[2.7,-6.1],hM=4.1,uM={},fM=1,dM={id:oM,title:aM,spawn:lM,goal:cM,pause:hM,parts:uM,sharedWith:fM},pM=3,mM="NPC 03 • IRIS",gM=[-.35,.006,-1.4,.22],vM=[-2.35,5.65],xM=1.65,MM={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},yM={id:pM,title:mM,spawn:gM,goal:vM,pause:xM,parts:MM},_M=4,SM="NPC 04 • MALI",bM=[2.63,.006,-2.65,-.65],AM=[.78,4.85],wM=3.25,EM={},TM=3,RM={id:_M,title:SM,spawn:bM,goal:AM,pause:wM,parts:EM,sharedWith:TM},CM=5,PM="NPC 05 • KAI",IM=[-2.72,.009,-4.9,.39],UM=[-1.5,5.4],LM=1.2,DM={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},NM={id:CM,title:PM,spawn:IM,goal:UM,pause:LM,parts:DM},FM=6,OM="NPC 06 • LIN",zM=[1.33,.009,-6.3,-.28],BM=[2.7,3.7],kM=2.8,VM={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},HM={id:FM,title:OM,spawn:zM,goal:BM,pause:kM,parts:VM};class $i extends be{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ln;const i=this,s=e.color!==void 0?new Lt(e.color):new Lt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||$i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new ki,u=new U,f=new U,d=new U,M=new $t,v=new U(0,0,-1),x=new oe,m=new U,y=new U,b=new oe,_=new $t,w=this.camera,A=new Yi(r,o,{samples:c,type:Ps}),P=new ci({name:l.name!==void 0?l.name:"unspecified",uniforms:Of.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});P.uniforms.tDiffuse.value=A.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=_,this.material=P,this.onBeforeRender=function(R,p,g){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(g.matrixWorld),M.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(M),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),M.extractRotation(g.matrixWorld),v.set(0,0,-1),v.applyMatrix4(M),v.add(d),y.subVectors(f,v),y.reflect(u).negate(),y.add(f),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(M),w.up.reflect(u),w.lookAt(y),w.far=g.far,w.updateMatrixWorld(),w.projectionMatrix.copy(g.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(w.projectionMatrix),_.multiply(w.matrixWorldInverse),_.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(w.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const T=w.projectionMatrix;b.x=(Math.sign(x.x)+T.elements[8])/T.elements[0],b.y=(Math.sign(x.y)+T.elements[9])/T.elements[5],b.z=-1,b.w=(1+T.elements[10])/T.elements[14],x.multiplyScalar(2/x.dot(b)),T.elements[2]=x.x,T.elements[6]=x.y,T.elements[10]=x.z+1-a,T.elements[14]=x.w,i.visible=!1;const L=R.getRenderTarget(),I=R.xr.enabled,N=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(A),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(p,w),R.xr.enabled=I,R.shadowMap.autoUpdate=N,R.setRenderTarget(L);const O=g.viewport;O!==void 0&&R.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),i.material.dispose()}}}$i.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const GM="data:image/jpeg;base64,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",WM="data:image/jpeg;base64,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",qM="data:image/jpeg;base64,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",we=new Bf,St=new ln(70,1,.045,155),Qe=new Cx({antialias:!0});document.body.append(Qe.domElement);const ge=matchMedia("(pointer: coarse)").matches,vo=Qe.extensions.has("EXT_color_buffer_float")||Qe.extensions.has("EXT_color_buffer_half_float");Qe.shadowMap.enabled=!0;Qe.shadowMap.type=Mf;Qe.toneMapping=yf;Qe.toneMappingExposure=1.08;let nn=!1;function vh(){const n=ge&&innerHeight>innerWidth;n!==nn&&(nn=n,qn());const t=nn?innerHeight:innerWidth,e=nn?innerWidth:innerHeight;ge&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:nn?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",nn));const i=Math.min(devicePixelRatio,2,Math.sqrt((ge?14e5:4147200)/(innerWidth*innerHeight)));Qe.setPixelRatio(i),Qe.setSize(t,e),St.aspect=t/e,St.updateProjectionMatrix()}we.fog=null;we.add(new Xf(16773624,13350619,1.54));const Cn=new jf(11913983,1.62);Cn.castShadow=!0;Cn.shadow.mapSize.setScalar(ge?1024:2048);Object.assign(Cn.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});Cn.shadow.camera.updateProjectionMatrix();Cn.shadow.bias=-22e-5;Cn.shadow.normalBias=.028;Cn.shadow.autoUpdate=!1;we.add(Cn,Cn.target);let Zu=1/0;function td(n){const t=Math.round(n/6)*6;Zu!==t&&(Zu=t,Cn.position.set(8,28,t+13),Cn.target.position.set(0,0,t),Cn.shadow.needsUpdate=!0)}td(6);function Ae(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new xm(i);return s.colorSpace=ze,s}const XM=document.querySelector("#loading"),ed=document.querySelector("#stage"),jM=document.querySelector("#meter"),KM=document.querySelector("#percent"),xh=!ge&&Qe.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,nd=xh?"8K":"4K",id=[];let Gn=!1;const Sa=[rM,dM,yM,RM,NM,HM,Qx,Wx,$f],Va={};function sd(n,t){if(n==="harpy")return Wc.parts[t].map(i=>i[0]);const e=Sa[n-1].sharedWith||n;return Sa[e-1].parts[t].map(i=>i[0])}for(const n of[...Sa,Wc])for(const[t,e]of Object.entries(n.parts))if(t!==(xh?"skin":"ultra"))for(const[i,s,r]of e)Va[i]=[s,r];const Mh=Object.keys(Va),Qu=Mh.reduce((n,t)=>n+Va[t][0],0);let Ol=0,zl=0;function ba(n,t){jM.value=n,KM.textContent=n+"%",ed.textContent=t}const rd=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),YM=rd.then(async n=>{const t=new Map;if(n)try{for(const e of await n.keys()){const i=new URL(e.url);i.pathname.endsWith(".dat")&&t.set(i.searchParams.get("v"),e)}}catch{}return t});async function JM(n){const[t,e]=Va[n],i="./"+n+"?v="+e,s=await rd;let r=await s?.match(i).catch(()=>null);const o=(await YM).get(e);!r&&o&&(r=await s.match(o).catch(()=>null));let a=r&&await r.text();if(a?.length===t){if(zl++,o)try{await s.put(i,new Response(a)),await s.delete(o)}catch{}}else{if(r=await fetch(i,{cache:"no-cache"}),!r.ok)throw Error(n+" "+r.status);if(a=await r.text(),a.length!==t)throw Error("Incomplete "+n);s&&await s.put(i,new Response(a)).catch(()=>{})}return Ol+=t,ba(Math.floor(Ol/Qu*90),(zl===0?"Downloading assets":zl===Mh.length?"Loaded from cache":"Loading assets")+" · "+nd+" · "+(Ol/1e6).toFixed(1)+" / "+(Qu/1e6).toFixed(1)+" MB"),a}const Aa=new Map(Mh.map(n=>[n,JM(n)]));async function $o(n,t=3){const e=sd(t,n);return(await Promise.all(e.map(i=>Aa.get(i)))).join("")}function Pn(n,t=1,e=1){let i,s;id.push(new Promise((o,a)=>{i=o,s=a}));const r=new fh().load(n,i,void 0,s);return r.colorSpace=ze,r.wrapS=r.wrapT=ma,r.repeat.set(t,e),r.anisotropy=4,r}const ws=new Vn,ZM=new hi;let ji=new Map;const ye=new ve;let od,Se=new ve;function z(n,t,e,i,s,r,o,a=!1){ye.position.set(n,t,e),ye.scale.set(i,s,r),ye.updateMatrix(),ji.has(a)||ji.set(a,[]),ji.get(a).push([ye.matrix.clone().premultiply(Se.matrix),o])}function Et(n,t,e,i,s,r,o=0){const a=new be(ZM,new ie({map:r,side:Ve}));return a.position.set(n,t,e),a.scale.set(i,s,1),a.rotation.x=o,o===0&&t>1&&r!==od&&(a.layers.enable(1),a.material.color.multiplyScalar(t>3?1.38:.92)),Se.add(a),a}we.add(Se);let Bl=671;function mr(){return Bl=1664525*Bl+1013904223>>>0,Bl/4294967296}const Ji=Ae(1024,1024,n=>{n.fillStyle="#47404e",n.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let i=-1;i<16;i++){const s=64*i+32*(e%2),r=e*32,o=92+Math.floor(mr()*14);n.fillStyle="rgb("+o+","+(o-6)+","+(o+9)+")",n.fillRect(s+1,r+1,63,31),n.fillStyle="#ffffff28",n.fillRect(s+1,r+1,62,1),n.fillStyle="#130c232b",n.fillRect(s+1,r+31,63,1)}const t=n.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const i=(mr()-.5)*24;for(let s=0;s<3;s++)t.data[e+s]+=i}n.putImageData(t,0,0)});Ji.wrapS=Ji.wrapT=Ss;Ji.repeat.set(2,19.2);Ji.anisotropy=8;const ad=Et(0,0,-36,10,96,Ji,-Math.PI/2);ad.material=new Zt({map:Ji,bumpMap:Ji,bumpScale:.009,specular:4207432,shininess:14});const ld=Et(0,.001,-36,10,96,Pn(qM,2,16),-Math.PI/2);Object.assign(ld.material,{transparent:!0,opacity:.17,depthWrite:!1});ld.renderOrder=-2;ad.receiveShadow=!0;const QM={name:"PaverReflection",uniforms:{...$i.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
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
  }`},Wn=new $i(new hi(10,96),{textureWidth:ge?320:576,textureHeight:ge?224:384,shader:QM,multisample:0,clipBias:2e-4});Wn.position.set(0,.003,-36);Wn.rotation.x=-Math.PI/2;Wn.material.uniforms.blocks.value=Ji;Object.assign(Wn.material,{transparent:!0,depthWrite:!1,blending:li});Wn.renderOrder=-1;vo||(Wn.getRenderTarget().texture.type=pn);Wn.camera.layers.set(1);we.add(Wn);const $M=Wn.onBeforeRender,$u=new U(0,-100,0),tf=new Ki;let ef=0;Wn.onBeforeRender=function(...n){St.position.distanceToSquared($u)<1e-5&&tf.angleTo(St.quaternion)<.001&&ef===St.aspect||($M.apply(this,n),$u.copy(St.position),tf.copy(St.quaternion),ef=St.aspect)};const ty=Ae(256,256,n=>{n.fillStyle="#302d37",n.beginPath(),n.arc(128,128,126,0,Math.PI*2),n.fill(),n.strokeStyle="#827c87",n.lineWidth=3;for(let t of[102,118,124])n.beginPath(),n.arc(128,128,t,0,Math.PI*2),n.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(n.fillStyle="#605a63",n.fillRect(124+t,125+e,9,5))});for(let n=0;n<6;n++){const t=Et(n%2?2.6:-1.6,.006,-n*13,.83,.83,ty,-Math.PI/2);t.material.alphaTest=.5}const ey=Ae(16,512,n=>{const t=n.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),n.fillStyle=t,n.fillRect(0,0,16,512)});we.background=ey;const Ha=Ae(256,256,n=>{const t=n.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),n.fillStyle=t,n.fillRect(0,0,256,256)});od=Ha;function gs(n,t,e,i,s,r,o=!1){const a=Et(n,t,e,i,s,Ha,o?-Math.PI/2:0);Object.assign(a.material,{transparent:!0,depthWrite:!1,fog:!1,blending:li,opacity:o?.052:.026}),a.material.color.set(r)}const cd=new pr(.5,40);function ir(n,t,e,i,s,r){const o=new ie({color:0,alphaMap:Ha,transparent:!0,opacity:r,depthWrite:!1,blending:vs,toneMapped:!1,fog:!1}),a=new be(cd,o);a.position.set(n,t,e),a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.renderOrder=1,Se.add(a)}for(let n=0;n<10;n++)for(const t of[-4.18,4.18])ir(t,.008,4-n*8,1.15,10,.46);const ny=new Ii(.21,14,10),hd=new ie({color:16730419});hd.color.multiplyScalar(3.6);const iy=new ie({color:16758585}),sy=new Tn(.1,.1,.06,12);for(const n of[-18,-39,-58]){const t=[];for(let i=-5;i<=5;i++){const s=5.47+.045*i*i;if(t.push(new U(i,s,n)),i%2!==0)continue;const r=new be(ny,hd);r.layers.enable(1),r.position.set(i,s-.28,n),r.scale.y=1.26,we.add(r);for(const o of[-.53,-.03]){const a=new be(sy,iy);a.position.set(i,s+o,n),we.add(a)}gs(i,s-.29,n+.01,1.52,1.52,"#ff5019")}const e=new Sr(new go(t),28,.014,5);we.add(new be(e,new ie({color:1380122})))}const or=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],oa=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function In(n,t,e=0){return Ae(768,256,i=>{const s=i.createLinearGradient(0,0,0,256);if(s.addColorStop(0,"#393046"),s.addColorStop(.6,"#100e20"),s.addColorStop(1,"#211527"),i.fillStyle=s,i.fillRect(0,0,768,256),i.shadowColor=i.strokeStyle=t,i.lineWidth=5,i.shadowBlur=8,e%3===0&&i.strokeRect(10,10,748,236),e%3===1)for(let r=0;r<28;r++)for(const o of[13,243])i.fillStyle="#fff3cd",i.fillRect(16+r*27,o-4,8,8);i.textAlign="center",i.fillStyle=e%3===2?t:"white",i.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let r=0;r<3;r++)i.fillText(n,384,164,700);i.fillStyle="#fff3ea",i.font="bold 29px sans-serif",i.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function ry(n,t){return Ae(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(n,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const oy=Pn(WM,3,1),ay=Pn(GM,2,1),ly=Pn("data:image/jpeg;base64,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"),cy=Pn("data:image/jpeg;base64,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"),ee=[],hy=Ae(512,512,n=>{n.fillStyle="#110e24",n.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const i=or[Math.floor(mr()*or.length)];n.shadowBlur=7,n.shadowColor=i,n.strokeStyle=i,n.lineWidth=2,n.strokeRect(t+3,e+3,58,58),n.fillStyle=i+"42",n.fillRect(t+4,e+4,56,56)}}),Ti=Ae(512,512,n=>{n.fillStyle="#231624",n.fillRect(0,0,512,512);for(let t=0;t<22;t++)n.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],n.fillRect(0,t*24,512,23),n.fillStyle="#1d1725",n.fillRect(mr()*512,t*24,2,24)});Ti.wrapS=Ti.wrapT=Ss;Ti.repeat.set(2,2);const Fe=new Ba(16764074,0,8,1.7);we.add(Fe);const ud=[],uy=new Lt(16770008),Vi=Array.from({length:4},()=>{const n=new Ba(16777215,0,7,1.7);return we.add(n),n}),Gt=new Hm(16764566,0,7,1.13,.68,1.65);Gt.castShadow=!ge;Gt.shadow.mapSize.setScalar(512);Gt.shadow.normalBias=.017;Gt.shadow.bias=-45e-5;Gt.shadow.camera.near=.18;Gt.shadow.autoUpdate=!1;Gt.position.set(0,3,0);Gt.shadow.needsUpdate=!0;let nf=null;we.add(Gt,Gt.target);function fy(n,t,e){td(n.z);const i=Math.floor((4-n.z)/8);for(let r=0;r<4;r++){const o=Vi[r],a=(i+Math.floor(r/2))*2+r%2,l=ee[a];if(!l){o.intensity=0;continue}const c=1-Bt.smoothstep(Math.abs(n.z-l.z),3.6,8);o.position.set(3.92*l.side,1.58,l.z),o.color.set(l.name==="XS"?"#ff1336":l.name==="WOOD BALL"?"#54c6ff":l.color),o.intensity=c*9.5,o.color.lerp(uy,.19)}const s=e>0&&t;if(Gt.intensity=s?16*Bt.smoothstep(e,0,2):0,s){Gt.position.set(t.side*10.58,3.08,t.z+.62);const r=t.club?Math.sin(Jt*.93+t.z)*1.48:0;Gt.target.position.set(t.side*9.12,.3,t.z+r),!ge&&(t!==nf||t.club)&&(Gt.shadow.needsUpdate=!0),Gt.color.set(t.club?15059199:16764309)}nf=s?t:null,Wn.visible=e<2.5}function dy(){const t=new Uint8Array(1048576);let e=12917;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=[8,32,128,256].map(a=>({size:a,values:Float32Array.from({length:a*a},i)}));function r({size:a,values:l},c,h){const u=c*a/512,f=h*a/512,d=u|0,M=f|0,v=(m,y)=>l[m%a+a*(y%a)],x=Bt.lerp;return x(x(v(d,M),v(d+1,M),u-d),x(v(d,M+1),v(d+1,M+1),u-d),f-M)}for(let a=0;a<512;a++)for(let l=0;l<512;l++){const c=Math.min(l,a,511-l,511-a),h=Math.min(l,512-l)<Math.min(a,512-a)?a:l,u=r(s[2],l,a)*.65+r(s[3],l,a)*.35;let f=161+29*r(s[0],l,a)+20*r(s[1],l,a)+32*u+13*i();f-=Math.max(0,.38-u)*130,f-=72*Math.exp(-(((c-24)/3)**2))+35*Math.exp(-c/11),c>=15&&c<=17&&h%15<10&&(f=255);const d=(l+a*512)*4;t[d]=t[d+1]=t[d+2]=Math.min(255,f),t[d+3]=255}const o=new _r(t,512,512);return o.colorSpace=ze,o.generateMipmaps=!0,o.minFilter=si,o.magFilter=Sn,o.anisotropy=4,o.needsUpdate=!0,o}const sf=dy(),en=new fn({map:sf,bumpMap:sf,bumpScale:.0025,roughness:.47}),kl=new fn({map:Ti,roughness:.39}),An=new fn({metalness:.42,roughness:.25}),De=new gh(1,1,1,2,.105),Me=new Tn(.5,.5,1,20),Ri=[];function xo(n){const t=new Map;function e(s,r,o,a,l,c,h,u){t.has(s)||t.set(s,[]),ye.position.set(r,o,a),ye.scale.set(l,c,h),ye.updateMatrix(),t.get(s).push([ye.matrix.clone(),u])}function i(){for(const[s,r]of t){const o=new As(s===An?Me:De,s,r.length);r.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,new Lt(l))}),o.receiveShadow=!0,n.add(o)}}return{place:e,finish:i}}const me=-3.41,fd=9.4;function wa(n){const t=Bt.clamp((n-fd)/.36,0,20),e=Bt.clamp((n-24.1)/.35,0,3);return .19-t*.18+e*.14}function yh(n,t){return t>27.45||n<-3.52||n>3.5?!1:t<17.15?n>=1.81&&n<=3.15:!(t>24.91&&t<26.15&&Math.abs(n)<1.62||Math.abs(t-26.23)<.42&&Math.abs(Math.abs(n)-.67)<.4||n<-2.46&&t>18.25&&t<23.52||Math.abs(n)>2.06&&t>23.82)}const py=["Roulette","Blackjack","Slots","Baccarat","High Low","Three Card","Lucky 7","Wheel"],Un=2.48,ao=40,hs=(n,t)=>({x:Un+t*Math.sin(n),d:ao-t*Math.cos(n)}),Ea=py.map((n,t)=>{const[e,i]=[[-3.65,33.4],[3.65,33.4],[-8,38],[8,38],[-7,45],[7,45],[-3.4,49],[3.4,49]][t];return{x:Un+e,d:i,name:n,i:t}}),_h=[],dd=[],pd=[],us=[];function md(n,t){return t<17.25?yh(n,t):t<28.5?Math.abs(n-Un)<1.24:Math.abs(n-Un)>12.68||t>54.44||Math.hypot(n-Un,t-ao)<4.41?!1:!dd.some(e=>Math.hypot(n-e.x,t-e.d)<.83)&&!Ea.some(e=>Math.hypot(n-e.x,t-e.d)<1.48)&&!pd.some(e=>Math.hypot(n-e.x,t-e.d)<.49)&&!_h.some(e=>Math.abs(n-e.x)<.71&&Math.abs(t-e.d)<.73)}function my(n){const t=me,e=Un,i=ao,s=15183201,r=3282459,o=1642262,{place:a,finish:l}=xo(n),c=(p,g,S,T,L,I)=>a(An,p,t+g,-S,2*T,L,2*T,I),h=(p,g,S,T=.022)=>{const L=pt(n,new Rn(p,T,6,96),new ie({color:S}),e,t+g,-i);L.rotation.x=Math.PI/2},u=(p,g=1,S=1)=>Pn("./assets/nova/"+p+".webp",g,S),f=u("carpet",10,10),d=u("marble",2,11),M=u("amber",14,1),v=["blue","ruby","plum"].map(p=>u(p)),x=new Zt({map:Ti,color:8471081,shininess:49,specular:14792842}),m=Ae(1024,180,p=>{p.fillStyle="#241213",p.fillRect(0,0,1024,180),p.fillStyle="#ffdf98",p.textAlign="center",p.font="600 112px sans-serif",p.fillText("N O V A",512,130),p.strokeStyle="#ffcb71",p.lineWidth=4;for(const g of[-1,1])for(let S=0;S<4;S++)p.beginPath(),p.moveTo(512+g*250,140),p.lineTo(512+g*(302+S*34),42+S*16),p.lineTo(512+g*500,42+S*16),p.stroke()});z(e,t-.095,-22.5,3.3,.19,12,r),z(e,t+3.46,-22.55,3.3,.19,11.86,o);for(const p of[-1,1]){z(e+p*1.57,t+1.7,-22.5,.14,3.4,11.88,r);for(let g=0;g<8;g++)z(e+p*1.48,t+1.72,-17.4-g*1.42,.035,3.32,.035,s,!0),z(e+p*1.43,t+1.79,-17.4-g*1.42,.12,.62,.13,16767124,!0);z(e+p*7.38,t+2.88,-28.13,11.72,5.85,.21,r),z(e+p*13.27,t+2.89,-41.48,.22,5.85,26.87,r)}z(e,t+4.62,-28.12,3.08,2.44,.2,r),Et(e,t+2.51,-28.28,2.74,.56,In("EXIT ↑","#ffdd88",2)).rotation.y=Math.PI,z(e,t+2.88,-54.94,26.6,5.86,.22,o),z(e,t-.1,-41.5,26.6,.2,27,r),z(e,t+5.91,-41.5,26.6,.2,27,4399652),Et(e,t+.008,-41.5,26.5,26.86,f,-Math.PI/2);const y=Et(e,t+.019,-26.39,2.91,19.53,d,-Math.PI/2);y.material=new Zt({map:d,specular:13346955,shininess:49,emissive:6374967,emissiveMap:d});for(const p of[-1,1])z(e+p*1.44,t+.022,-26.42,.04,.01,19.46,s,!0);for(let p=0;p<15;p++)z(e,t+.021,-17.32-p*1.28,2.83,.006,.012,11242610);for(let p=-3;p<=3;p++){const g=e+p*4.1,S=41.5+p*4.1;z(g,t+5.68,-41.5,.24,.24,26.6,r),z(g+.13,t+5.74,-41.5,.033,.028,26.6,16764291,!0),z(e,t+5.66,-S,26.4,.23,.23,r),z(e,t+5.74,-S-.13,26.4,.025,.035,16764291,!0)}for(const p of[-1,1])for(const g of[29.6,35.2,42.1,48.6,53.7]){const S=e+9.48*p;dd.push({x:S,d:g}),pt(n,Me,x,S,t+2.84,-g).scale.set(.82,5.66,.82);for(const T of[.19,.37,4.95,5.15,5.4])c(S,T,g,T>5?.6:.48,.11,s);z(S-p*.43,t+2.26,-g,.14,.72,.25,16763512,!0)}const b=(p,g,S,T)=>pt(n,new Tn(p,p,S,96,1,!0),T,e,t+g,-i);c(e,.64,i,2.89,1.28,r),c(e,1.3,i,2.92,.07,s),c(e,1.36,i,2.91,.07,5253705),b(4.01,.54,.97,new ie({map:M}));const _=pt(n,new ch(3.64,4.13,96),new Zt({map:d,color:3809316,specular:16762010,shininess:39,side:Ve}),e,t+1.11,-i);_.rotation.x=-Math.PI/2,b(4.13,1.07,.083,x);for(const p of[.09,.19,.98,1.035])h(4.017,p,16763492);h(2.93,1.35,16759422);for(let p=0;p<88;p++){const{x:g,d:S}=hs(p*Math.PI/44,2.99),T=[3438932,12805906,8724763,16044181][p%4];c(g,1.075,S,.049,.225,T),c(g,1.225,S,.023,.105,T),c(g,1.074,S,.051,.084,16770737)}for(const[p,g]of[[4.41,4.81],[3.55,4.49],[2.68,4.21],[1.69,3.99]]){b(p,g,.22,x);for(const S of[-.117,.117])h(p,g+S,16764534,.033);for(let S=0;S<Math.ceil(p*53);S++){const T=hs(S*Math.PI*2/Math.ceil(p*53),p-.07),L=.22+.24*(.5+.5*Math.sin(S*2.37));z(T.x,t+g-.12-L/2,-T.d,.043,L,.043,[16763528,16775144,11364667,16769459][S%4],!0)}}b(4.39,5.29,.74,new ie({map:m,side:Ve})).material.map.repeat.set(5,1),m.wrapS=Ss,m.offset.x=.5,h(4.4,5.66,16768146);for(let p=0;p<24;p++){const{x:g,d:S}=hs(p*Math.PI/12,4.49);c(g,4.56,S,.115,.24,o),z(g,t+4.436,-S,.135,.018,.135,[16746685,9471741,16767634][p%3],!0)}function w(p,g,S,T=.76){pd.push({x:p,d:g}),c(p,.055,g,.285,.095,s),c(p,T*.5,g,.052,T,s),c(p,T-.093,g,.305,.065,s),c(p,T-.025,g,.313,.12,9444665);const L=pt(n,De,en.clone(),p-.273*Math.sin(S),t+T+.247,-g-.273*Math.cos(S));L.material.color.set(7868717),L.scale.set(.56,.48,.105),L.rotation.y=S}for(let p=0;p<28;p++){if(p===0||p===1||p===27||p%7===0)continue;const g=p*Math.PI/14,{x:S,d:T}=hs(g,4.79);w(S,T,g+Math.PI),p%3!==0?us.push({x:S,d:T,yaw:g+Math.PI,kind:"seated"}):Ri.push({sofa:!1,x:5+T,z:ee[7].z+S,top:t+.795,yaw:g+Math.PI,angle:0,range:1.12,nova:!0})}function A(p,g,S,T){const L=Math.sin(S),I=Math.cos(S);_h.push({x:p,d:g,i:2,name:"Slots"});const N=(k,Z,tt,lt,bt,It,kt,Vt=!1)=>{z(p+L*tt+I*k,t+Z,-g+I*tt-L*k,Math.abs(I)<.1?It:lt,bt,Math.abs(I)<.1?lt:It,kt,Vt)};N(0,1.24,0,1.01,2.48,.69,o),N(0,.88,.39,1,.17,.39,5318969),N(0,.98,.51,.94,.025,.117,s,!0);for(let k=0;k<5;k++)N((k-2)*.152,1.005,.49,.094,.025,.092,[14489415,2444027,16764226][k%3],!0);for(const k of[-.47,.47])N(k,1.74,.35,.027,1.51,.032,[5544959,16719972,12544767][T%3],!0);N(0,2.49,0,1.02,.055,.69,s),N(0,2.57,0,.19,.12,.12,16746542,!0),Et(p+L*.352,t+1.735,-g+I*.352,.897,1.49,v[T%3]).rotation.y=S;const O=p+L*1.02,W=g-I*1.02;w(O,W,S+Math.PI,.65),T%3===1&&us.push({x:O,d:W,yaw:S+Math.PI,kind:"seated"})}for(const p of[-1,1])for(let g=0;g<19;g++)A(e+p*12.55,30+g*1.24,-p*Math.PI/2,g+(p+1));for(let p=0;p<18;p++)A(e+(p-8.5)*1.19,54.26,0,p);const P=Ae(768,768,p=>{p.fillStyle="#075344",p.fillRect(0,0,768,768),p.strokeStyle="#eec77b",p.lineWidth=4,p.beginPath(),p.arc(384,384,346,0,7),p.stroke(),p.fillStyle="#ffd88b",p.textAlign="center",p.font="bold 59px serif",p.fillText("N O V A",384,350);for(let g=-2;g<=2;g++)p.strokeRect(346+118*g,456-15*g*g,77,117)}),R=Ae(512,512,p=>{for(let g=0;g<37;g++){const S=g*2*Math.PI/37;p.save(),p.translate(256,256),p.rotate(S),p.fillStyle=g===0?"#006944":g%2?"#b70e26":"#141019",p.fillRect(-19,-255,38,120),p.fillStyle="white",p.font="bold 23px serif",p.textAlign="center",p.fillText(String(g),0,-211),p.restore()}});for(const{x:p,d:g,name:S,i:T}of Ea){c(p,.1,g,.77,.17,r),c(p,.46,g,.42,.78,s),c(p,.87,g,1.21,.21,r),c(p,.98,g,1.205,.034,s);const L=pt(n,new pr(1.17,48),new ie({map:P}),p,t+1.002,-g);L.rotation.x=-Math.PI/2;const I=pt(n,new Rn(1.19,.07,8,48),en.clone(),p,t+.99,-g);I.material.color.set(4464679),I.rotation.x=Math.PI/2;for(let O=0;O<15;O++){const W=O*.138-1,k=p+.94*Math.sin(W),Z=g+.94*Math.cos(W),tt=.04+O%5*.027;c(k,1.006+tt/2,Z,.051,tt,[15541059,1651302,16771532,3252834][O%4]),c(k,1.01+tt,Z,.031,.007,16768407)}if(T===0||T===7){c(p,1.08,g,.626,.14,r),c(p,1.16,g,.607,.025,s);const O=pt(n,new pr(.58,60),new ie({map:R}),p,t+1.18,-g);O.rotation.x=-Math.PI/2,c(p,1.185,g,.32,.035,r),c(p,1.31,g,.054,.29,s),c(p,1.44,g,.16,.031,s)}else if(T===2){z(p,t+1.45,-g,.42,.88,1.04,o);for(let O=-1;O<=1;O++)Et(p+.217,t+1.46,-g+O*.318,.308,.84,v[O+1]).rotation.y=Math.PI/2}else for(let O=0;O<4;O++)z(p-.315+O*.21,t+1.01,-g,.18,.012,.29,16774115),c(p-.315+O*.21,1.02,g,.039,.008,O%2?1381653:13439540);const N=Ae(512,112,O=>{O.fillStyle="#27151a",O.fillRect(0,0,512,112),O.strokeStyle="#ffc968",O.strokeRect(4,4,504,104),O.fillStyle="#ffe09a",O.textAlign="center",O.font="bold 54px serif",O.fillText(S.toUpperCase(),256,76,478)});Et(p,t+1.2,-g+.78,.91,.201,N),us.push({x:p,d:g+1.56,yaw:0,kind:"dealer"});for(const O of[-1.62,1.62,-.78,.78]){const W=p+1.68*Math.sin(O),k=g-1.68*Math.cos(O);w(W,k,O+Math.PI,.57),O!==.78&&us.push({x:W,d:k,yaw:O+Math.PI,kind:"player"})}}for(let p=0;p<6;p++){const g=(p+.5)*Math.PI/3;us.push({...hs(g,3.37),yaw:g,kind:"staff"})}for(let p=0;p<18;p++){const g=p*2.4,S=hs(g,6.3+p%4*.67);Math.abs(S.x-e)>1.5&&md(S.x,S.d)&&!Ea.some(T=>Math.hypot(T.x-S.x,T.d-S.d)<2.38)&&us.push({...S,yaw:g+1.1,kind:"guest"})}if(l(),!ge){n.traverse(g=>{g.isMesh&&g.layers.enable(2)});const p=new $i(new hi(2.8,18.7),{textureWidth:512,textureHeight:320,color:10066329,multisample:0});vo||(p.getRenderTarget().texture.type=pn),p.camera.layers.set(2),p.rotation.x=-Math.PI/2,p.position.set(e,t+.027,-26.78),Object.assign(p.material,{transparent:!0,opacity:.24,depthWrite:!1}),p.material.fragmentShader=p.material.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","gl_FragColor = vec4( blendOverlay( base.rgb, color ), 0.23 );"),n.add(p)}}const Sh=[[1.66,19],[2.18,21.35],[1.52,23.3]];function gy(n,t){return t<17.15?yh(n,t):Math.abs(n)>3.48||t>27.46||n<-1.63&&t>18.1&&t<23.7||t>23.82&&Math.abs(n)>2.14||t>24.98&&t<26.97&&Math.abs(Math.abs(n)-1.06)<.86?!1:!Sh.some(([e,i])=>Math.abs(n-e)<1.07&&Math.abs(t-i)<.65)}function vy(n,t){const e=me,i=1058122,s=13472326,r=10621755,{place:o,finish:a}=xo(n),l=(f,d,M,v,x,m)=>o(An,f,e+d,-M,v,x,v,m);for(const f of[-1,1])z(f*3.94,e+2,-22.29,.15,4.1,11.42,i),z(f*3.84,e+3.47,-22.29,.12,1.08,11.4,1249826),z(f*3.81,e+.11,-22.29,.08,.2,11.4,s);for(let f=0;f<9;f++)z(0,e+3.91,-17.25-f*1.25,7.8,.16,.12,1051927);for(let f=0;f<12;f++)for(let d=0;d<18;d++)z((f-5.5)*.65,e+.006,-16.95-d*.621,.645,.014,.616,(f+d)%2?15129546:11893321);z(-2.99,e+.53,-20.9,.73,1.06,5.16,6499868),z(-2.97,e+1.11,-20.9,.97,.12,5.28,3547698);for(let f=0;f<55;f++)l(-2.6,.54,18.41+f*.092,.046,1.03,s);for(const f of[.12,1.04])z(-2.56,e+f,-20.9,.04,.034,5.13,16750634,!0);for(const f of[19.56,22.24]){const d=pt(n,new Rn(.9,.036,8,40,Math.PI),Ta,-3.55,e+1.99,-f);d.rotation.y=Math.PI/2;for(let M=0;M<3;M++){const v=1.24+M*.46;z(-3.68,e+v,-f,.34,.04,1.82,s),z(-3.5,e+v,-f,.02,.015,1.8,16756306,!0);for(let x=0;x<10;x++){const m=f+(x-4.5)*.166,y=.95+.11*((x+M)%3),b=[4663308,1593653,9781518,2373465][(x+M)%4];l(-3.65,v+.115*y,m,.094,.2*y,b),l(-3.65,v+.25*y,m,.041,.1*y,b),l(-3.65,v+.303*y,m,.045,.023,s),l(-3.65,v+.104*y,m,.097,.083,x%2?16765590:r)}}}Et(-3.47,e+2,-20.9,.74,.55,In("VELVET","#ffbd62",0)).rotation.y=Math.PI/2;function c(f,d,M){l(f,.76,d,.455,.07,s),l(f,.83,d,.45,.115,r);for(const x of[-1,1])for(const m of[-1,1])l(f+x*.135,.38,d+m*.135,.031,.76,s);const v=pt(n,bh,Ta,f,e+.28,-d);v.scale.setScalar(3.55),v.rotation.x=Math.PI/2,Ri.push({sofa:!1,x:5+d,z:t.z+f,top:e+.89,yaw:M,angle:-.52,range:.93})}for(let f=0;f<6;f++)c(-2.04,18.91+f*.79,Math.PI);for(const[f,d]of Sh){l(f,.035,d,.55,.05,s),l(f,.54,d,.087,1.06,s),l(f,1.065,d,.87,.05,s),l(f,1.1,d,.86,.04,2168364);for(const M of[-1,1])c(f+M*.65,d,M>0?Math.PI:0)}for(let f=0;f<3;f++){const d=24.1+f*.35;z(0,e+.07+f*.14,-(d+27.9)/2,5.15,.14,27.9-d,3478563),z(0,e+.114+f*.14,-d,5.12,.024,.021,16717622,!0)}const h=new ie({color:16714537});for(let f=0;f<53;f++)l((f-26)*.136,2.16,27.69,.18,3.54,f%2?7343912:4327457);for(const f of[2.36,2.53]){pt(n,new Rn(f,.027,8,64,Math.PI),h,0,e+1.34,-27.41);for(const d of[-1,1])z(d*f,e+.88,-27.41,.05,.94,.05,16716842,!0)}Et(0,e+2.98,-27.34,2.36,.66,In("VELVET","#ffae69",2));const u=new Zt({color:14541809,envMap:ti,reflectivity:.55,shininess:105});for(const f of[-1,1]){const d=f*1.06;pt(n,Me,u,d,e+2.2,-26).scale.set(.052,3.56,.052),l(d,.44,26,.25,.04,s);for(const M of[19,22,25])l(d,3.68,M,.25,.32,1643813),pt(n,Me,new ie({color:M===25?16748718:16767650}),d,e+3.51,-M).scale.set(.19,.019,.19)}a()}function xy(n,t){if(n.lower.visible)for(const{n:e,x:i,variant:s,rest:r}of n.troupe){const o=t+s*2.4,a=.96*t+.52*Math.sin(o*1.57)+s*Math.PI,l=e.resident,c=e.limbs[1],h=.5+.5*Math.sin(o*2.2);l.rotation.y=a,l.position.set(i-.4*Math.cos(a),me+.43,-26+.4*Math.sin(a)),e.idleNPC(o);for(let w=0;w<2;w++){const A=e.limbs[w],P=w?.23+.96*h:.08;A.hip.rotation.x=-P*.67,A.knee.rotation.x=P,A.ankle.rotation.x=-P*.33,A.hip.rotation.z=w?.13:-.1-.23*h}const u=e.limbs[0];u.arm.rotation.z=r[0]-.84-.74*Math.sin(o*1.58),u.arm.rotation.x=-.43*Math.cos(o*1.34),u.elbow.rotation.x=-.4;const{arm:f,elbow:d}=c,M=e.reach.clone(),v=f.parent.worldToLocal(n.lower.localToWorld(new U(i,me+2.12+.105*h,-26))).sub(f.position),x=d.position.length(),m=M.length(),y=Math.min(v.length(),x+m-.001),b=(y*y+x*x-m*m)/(2*y);v.normalize();const _=new U(0,0,-1);_.addScaledVector(v,-_.dot(v)).normalize().multiplyScalar(Math.sqrt(Math.max(0,x*x-b*b))).addScaledVector(v,b),f.quaternion.setFromUnitVectors(d.position.clone().normalize(),_.clone().normalize()),d.quaternion.setFromUnitVectors(M.normalize(),v.multiplyScalar(y).sub(_).normalize().applyQuaternion(f.quaternion.clone().invert()))}}function My(n){const s=Ae(768,200,u=>{u.fillStyle="#100e21",u.fillRect(0,0,768,200),u.strokeStyle=4479743,u.lineWidth=8,u.strokeRect(6,6,756,188),u.textAlign="center",u.fillStyle="white",u.font="900 81px sans-serif",u.fillText("UNDERGROUND",384,99,698),u.fillStyle=4479743,u.font="bold 45px sans-serif",u.fillText(n.casino?"↓   B1   •   CASINO   ↓":n.velvet?"↓   B1   •   LIVE STAGE   ↓":"↓   B1   •   PARTY   ↓",384,163)});n.casino&&Et(0,2.49,.15,2.19,.51,In("CASINO ↓","#ffcc55",2)),Et(2.48,2.765,-8.73,2.25,.56,s),Et(2.46,2.76,-6.24,2.13,.54,s);for(const u of[-1,1]){const f=2.48+u*1.035;z(f,1.46,-8.82,.125,2.6,.16,2234671),z(f,1.46,-8.725,.041,2.54,.025,4479743,!0);for(let d=0;d<7;d++)z(f,1.28,-8.61+d*.142,.033,2.15,.033,9991249);for(const d of[.26,1.18,2.34])z(f,d,-8.25,.055,.068,1.03,11831897);z(f-u*.06,.2,-7.07,.036,.014,3.4,4479743,!0)}z(2.48,.09,-9.13,2.24,.2,.58,4995920),z(2.48,2.85,-8.99,2.2,.71,.24,2234671);const r=new Ie;n.front.add(r);const o=Se,a=ji;Se=r,ji=new Map;for(let u=0;u<20;u++){const f=.19-(u+1)*.18,d=fd+(u+.5)*.36;z(2.48,f-.12,-d,2.3,.24,.362,u%2?4405588:3419205),z(2.48,f-.014,-d+.171,2.12,.032,.021,u%4?4479743:16713561,!0);for(const M of[-1,1])z(2.48+M*.977,f+.007,-d,.056,.017,.34,4479743,!0),u%3===0&&z(2.48+M*.96,f+.47,-d,.045,.94,.045,12226634)}for(const u of[-1,1]){z(2.48+u*1.14,-.27,-12.96,.14,6.65,8.02,2234671);const f=pt(r,De,Ta,2.48+u*.96,-.71,-13);f.scale.set(.074,.074,8.14),f.rotation.x=-Math.atan(.5);for(let d=0;d<6;d++){const M=9.65+1.24*d;z(2.48+u*1.06,wa(M)+1.6,-M,.04,.69,.045,d%2?16713561:4479743,!0)}}const l=pt(r,ws,new hh({color:2234671}),2.48,1.2,-13);l.scale.set(2.37,.17,8.81),l.rotation.x=-Math.atan(.5);const c=me;n.casino||z(0,c-.115,-22.25,8,.23,11.32,2235186),z(-1.32,c+1.98,-16.7,5.36,4,.2,2234671),n.casino||z(0,c+4.11,-22.27,8,.19,11.5,1577763),n.casino||z(0,c+2,-27.98,8.05,4.12,.2,2234671),z(2.48,c+3.54,-16.92,2.31,1.04,.16,2234671);const h=Ae(512,128,u=>{u.fillStyle="#101626",u.fillRect(0,0,512,128),u.textAlign="center",u.fillStyle=4479743,u.font="bold 68px sans-serif",u.fillText("↑  STREET",256,89)});if(Et(2.48,c+3.48,-17.02,1.94,.62,h).rotation.y=Math.PI,n.casino)my(r);else if(n.velvet)vy(r,n);else{const u=Et(0,c+.006,-22.23,7.78,11.2,Ti,-Math.PI/2);u.material=new Zt({map:Ti,shininess:35,specular:7427191}),u.material.color.set(4792376);for(const M of[-1,1]){z(3.94*M,c+2,-22.29,.15,4.1,11.42,2234671);for(let v=0;v<13;v++){const x=17.34+v*.831;z(M*3.82,c+2,-x,.12,3.99,.21,4534603),v%3===0&&z(M*3.73,c+3.54,-x,.13,.048,.14,13505117,!0)}z(M*3.69,c+.09,-22.25,.056,.038,11.24,16713561,!0);for(let v=0;v<3;v++)z(M*2.97,c+.46+v*.91,-25.07,1.06,.9,.94,1183515),Et(M*2.97,c+.46+v*.91,-24.588,.87,.87,Wa);gs(M*2,c+.028,-23.51,4,5,M>0?16713561:4479743,!0)}for(let M=0;M<3;M++){const v=24.1+M*.35;z(0,c+.07+M*.14,-(v+27.9)/2,5.08,.14,27.9-v,4335417),z(0,c+.11+M*.14,-v,5.05,.028,.016,M===1?16713561:4479743,!0)}Et(0,c+2.43,-27.84,4.77,1.61,In("WOOD BALL   B1",4479743,0));for(let M=0;M<17;M++){const v=.33+Math.abs(Math.sin(M*1.34))*1.53;z((M-8)*.415,c+.45+v/2,-27.87,.2,v,.037,M%3?16713561:4479743,!0)}z(0,c+.925,-25.54,2.68,1.01,.69,1445666),z(0,c+1.442,-25.54,2.78,.074,.77,2364973);for(const M of[.5,1.38])z(0,c+M,-25.18,2.69,.029,.022,16713561,!0);const f=Ae(512,288,M=>{M.fillStyle="#091124",M.fillRect(0,0,512,288);for(let v=0;v<160;v++)for(let x=0;x<2;x++){M.fillStyle=x?"#ff4080":"#36ebff";const m=4+32*Math.abs(Math.sin(v*.93+x)*Math.cos(v*.21));M.fillRect(14+v*3,54+x*86-m,2,m*2)}for(let v=0;v<7;v++)M.fillStyle=v===3?"#368bba":"#607290",M.fillRect(14,191+v*13,280+100*Math.cos(v*3),6);M.fillStyle="#fff",M.font="bold 32px monospace",M.fillText("128",417,260)});for(const M of[-1,1]){const v=.94*M;z(M*1.44,c+1.4,-25.58,.19,.16,.91,2363162),z(M*1.44,c+1.49,-25.58,.035,.02,.91,16711718,!0),z(M*.675,c+1.53,-25.145,1.35,.025,.031,16713013,!0);for(let y=0;y<6;y++)for(let b=0;b<4;b++)z(M*(.27+.05*b),c+1.51,-25.82+.061*y,.038,.02,.043,[16713561,4479743,16749335,1572780][b],!0);z(v,c+1.512,-25.59,.86,.064,.55,526610),pt(r,Me,An,v,c+1.558,-25.59).scale.set(.325,.036,.325);const m=pt(r,bh,new ie({color:M<0?4479743:16713561}),v,c+1.575,-25.59);m.rotation.x=Math.PI/2,m.scale.setScalar(2.47);for(let y=0;y<4;y++)for(let b=0;b<3;b++)z(v+M*(.202+y*.047),c+1.554,-25.78+b*.057,.036,.013,.044,[4479743,16713561,16759368][b],!0);z(v,c+1.63,-25.28,.052,.3,.045,1119004),z(v,c+1.833,-25.29,.56,.33,.035,1316390),Et(v,c+1.833,-25.312,.536,.303,f).rotation.y=Math.PI;for(let y=0;y<5;y++){const b=M*(.03+y*.043);z(b,c+1.49,-25.6,.014,.016,.34,6710392),z(b,c+1.512,-25.64+.09*Math.cos(y*4),.031,.022,.061,15855342);for(let _=0;_<4;_++)z(b,c+1.5,-25.34-_*.034,.024,.014,.02,_<3?4479743:16713561,!0)}}for(const M of[-1,1])Et(3.42*M,c+3.14,-20.78,1.2,.81,In("DJ",16713561,2)).rotation.y=-M*2.39;z(-.74,c+2.62,-17.02,4.1,.13,.51,2166810),z(-.74,c+2.68,-17.29,4.1,.025,.025,10229313,!0);for(let M=0;M<13;M++)z(-2.72+M*.33,c+3,-17.22,.035,.65,.035,2234671);z(-.74,c+3.32,-17.22,4.1,.045,.05,2234671),z(-3.22,c+.55,-20.88,.86,1.1,4.5,5714246),z(-3.22,c+1.14,-20.88,1,.08,4.64,12817e3),z(-2.773,c+1.02,-20.88,.045,.045,4.5,4479743,!0);for(let M=0;M<3;M++)z(-3.68,c+1.53+M*.52,-20.88,.27,.042,4.51,7872838,!0);n.beams=[];const d=Ae(64,128,M=>{const v=M.createLinearGradient(0,0,0,128);v.addColorStop(0,"#fff"),v.addColorStop(.73,"#ddd"),v.addColorStop(1,"#000"),M.fillStyle=v,M.fillRect(0,0,64,128)});for(let M=0;M<12;M++){const v=M<8?4743167:16715855,x=new Ie;x.position.set(M<8?(M-3.5)*.91:(M-9.5)*2.12,c+3.97,M<8?-21.28:-19.53),r.add(x),n.beams.push(x);for(const m of[.035,.078,.166])pt(x,new Tn(m,m*1.55,3.48,12,1,!0),new ie({color:v,map:d,transparent:!0,opacity:m<.04?.54:m<.1?.2:.064,blending:li,depthWrite:!1}),0,-1.74,0)}}Qr(r),Se=o,ji=a,n.lower=r}function yy(n,t){const e=n.front;n.lounge=!0;const i=n.volt,s=i?4:3,r=10.36;i&&(n.roundStage={d:r,r:1.63}),n.lower=new Ie,e.add(n.lower);const{place:o,finish:a}=xo(e),l=15117669,c=1249563,h=8983601,u=(p,g,S,T,L,I)=>o(An,p,g,-S,2*T,L,2*T,I),f=new Zt({color:l,envMap:ti,reflectivity:.3,shininess:85}),d=new ie({color:16764536}),M=(p,g=1,S=1)=>Pn("./assets/"+(i&&p!=="shelf"&&p!=="wall"?"volt":"xs")+"/"+p+".webp",g,S),v=M("stone",3,5),x=i?M("glass",6,1):M("wall",3,1),m=M("shelf",2,1),y=new Zt({map:v,specular:9997738,shininess:64});z(0,.219,-7.98,8,.44,14.14,c),z(0,5.19,-9.5,8,.22,11.1,c),z(0,2.6,-15,8,5.2,.16,c);for(const p of[-1,1]){z(p*2.78,1.7,-.1,2.01,2.96,.27,c),z(p*1.774,1.7,-.1,.04,2.96,.31,l,!0),z(p*3.945,2.54,-7.49,.11,5.1,15,c);const g=Et(p*3.88,2.66,-8,13.94,4.41,x);g.rotation.y=-p*Math.PI/2,i&&g.material.color.multiplyScalar(.19);for(let S=0;S<6;S++){const T=1.6+S*2.39;z(p*3.82,2.47,-T,.1,4,.14,c),z(p*3.754,2.43,-T,.03,3.91,.033,l,!0)}}const b=Et(0,.445,-7.9,7.81,13.98,v,-Math.PI/2);b.material=y,b.receiveShadow=!0,Et(-3.744,1.99,-4.76,6.82,2.52,m).rotation.y=Math.PI/2;for(let p=0;p<3;p++){const g=1.33+p*.62;z(-3.62,g,-4.76,.28,.039,6.83,c),z(-3.46,g-.025,-4.76,.022,.022,6.8,l,!0);for(let S=0;S<36;S++){const T=1.52+S*.184,L=.19+.034*((p+S)%4),I=[9852195,1324586,6759704,4620145][(S+2*p)%4];u(-3.602,g+.018+L/2,T,.056,L,I),u(-3.602,g+.071+L,T,.025,.112,I),u(-3.602,g+.128+L,T,.028,.022,l),u(-3.602,g+.136,T,.057,.086,S%3?15059869:3677992)}}z(-2.27,.958,-4.75,.57,1.016,6.65,c);const _=Et(-1.974,.968,-4.75,6.65,.92,i?M("glass",6,1):Pn("./assets/nova/amber.webp",4,1));_.rotation.y=Math.PI/2,pt(e,De,y,-2.25,1.49,-4.75).scale.set(.815,.102,6.8);for(const p of[.54,1.422])z(-1.96,p,-4.75,.035,.027,6.72,l,!0);t(-2.93,4.69,2.14,7.06),Dc(n,-2.16,1.541,4.35);for(let p=0;p<6;p++){const g=2.02+1.04*p;u(-1.54,.486,g,.25,.064,l),u(-1.54,.84,g,.047,.72,l),u(-1.54,1.164,g,.277,.084,l),u(-1.54,1.232,g,.28,.11,c),o(en,-1.275,1.399,-g,.091,.42,.49,3351850),t(-1.54,g,.44,.49),p%2===0&&Ri.push({lounge:!0,sofa:!0,x:-5-g,z:n.z+1.54,top:1.29,yaw:0,range:1.21})}z(2.67,.531,-5,2.43,.17,7.21,4862003),z(1.45,.566,-5,.022,.038,7.22,l,!0);const w=i?new fn({map:M("velvet"),roughness:.86}):en;for(const p of[2.62,5,7.38]){if(i&&p<7){const g=new Zt({color:9721924,transparent:!0,opacity:.52,shininess:97});pt(e,De,g,2.97,2,-p-1.12).scale.set(1.52,1.84,.055);for(const S of[2.21,3.73])z(S,2,-p-1.12,.036,1.84,.06,l);z(2.97,2.92,-p-1.12,1.54,.04,.06,l);for(let S=0;S<20;S++)u(2.25+.075*S,2,p+1.12,.007,1.78,10779481)}o(en,3.09,.885,-p,1.13,.53,2.16,h);for(let g=-4;g<=4;g++){const S=g*.325;o(w,2.69+.91*Math.cos(S),1.32,-p+.98*Math.sin(S),.235,1.07,.353,i?16772846:g%2?h:7607341)}for(const g of[-.39,.39])o(w,3.04,1.135,-p+g,.887,.124,.775,i?16777215:10360884);t(3.18,p,1.29,2.15),u(2.084,.66,p,.356,.072,l),u(2.084,1.032,p,.067,.74,l),u(2.084,1.41,p,.473,.069,l),u(2.084,1.454,p,.468,.03,4204857),t(2.084,p,.87,.87),Ri.push({lounge:!0,sofa:!0,x:-5-p+.375,z:n.z-3.016,top:1.2,yaw:0,range:2.12}),!(i&&p>7)&&(u(1.58,1.08,p+.97,.029,.98,l),u(2.51,1.08,p+.97,.029,.98,l),z(2.045,1.56,-p-.97,.966,.034,.034,l))}Dc(n,2.23,1.469,5),z(0,.834,-13.571,7.66,.776,2.713,c),z(0,1.191,-12.202,7.68,.035,.031,l,!0),t(0,13.55,7.9,2.76),Et(0,3.196,-14.847,6.58,3.59,M("led")).material.color.multiplyScalar(1.36),z(0,1.751,-13.255,3.19,1.045,.72,c),z(0,2.29,-13.255,3.22,.066,.804,4341076),z(0,2.27,-12.844,3.23,.02,.019,i?16717874:4968447,!0);for(const p of[-1,1]){i||u(p*2.22,1.36,12.61,.694,.278,l),i||u(p*2.22,1.513,12.61,.677,.046,c);for(let g=0;g<4;g++)z(p*3.335,1.601+g*.794,-13.44,.94,.775,1,526352),Et(p*3.335,1.601+g*.794,-12.93,.704,.704,Wa);z(p*.995,2.51,-13.065,.54,.34,.038,3420995),z(p*.995,2.52,-13.04,.072,.056,.005,12447487,!0),u(p*.55,2.337,13.295,.195,.04,1382176);for(let g=0;g<6;g++)for(let S=0;S<4;S++)z(p*(.03+.043*g),2.36,-13.115-S*.068,.027,.034,.039,[l,1436671,12470509,15144e3][S],!0)}if(i){let p=function(T,L){const I=pt(e,new Rn(T,.018,8,96),S,0,L,-r);I.rotation.x=Math.PI/2};const g=new Zt({color:14475759,specular:16777215,shininess:105,envMap:ti,reflectivity:.57}),S=new ie({color:16715810});S.color.multiplyScalar(2);for(const[T,L]of[[n.roundStage.r,.545],[1.49,.745]])pt(e,new Tn(T,T,.2,96),y,0,L,-r).receiveShadow=!0,p(T,L+.071),p(T,L-.073);for(const T of[-1,1])pt(e,Me,g,T*.96,2.65,-r).scale.set(.046,3.61,.046),u(T*.96,.862,r,.1,.033,12500670);for(let T=0;T<5;T++){const L=1.12+.53*T,I=4.45+.075*T;pt(e,new Tn(L,L,.36,96,1,!0),new Zt({color:6685717,side:Ve,shininess:47}),0,I+.18,-r),p(L,I)}for(const T of[3.1,4.8,6.5])z(0,T<4?3.14:4.94,-T,6.6,.028,.038,16715814,!0)}else{for(let g=0;g<4;g++){const S=new Ie;e.add(S),S.position.set(0,4.88-.105*g,-8.05),S.rotation.y=.18*(g-1.5);const T=5.55-.84*g,L=6.7-.95*g;for(const I of[-1,1])for(const N of[0,1]){const O=N?I*T/2:0,W=N?0:I*L/2;pt(S,ws,f,O,0,W).scale.set(N?.106:T,.141,N?L:.106),pt(S,ws,d,O,-.074,W).scale.set(N?.052:T,.018,N?L:.052)}}const p=Ae(512,256,g=>{for(let S=0;S<64;S++)for(let T=0;T<32;T++)g.fillStyle=["#544775","#fff2c3","#8297d7","#392e51","#dddafa","#655875","#fdd37f"][Math.floor(Math.random()*7)],g.fillRect(S*8,T*8,7,7)});n.ball=pt(e,new Ii(.438,48,32),new Zt({map:p,envMap:ti,reflectivity:.3,shininess:64,emissiveMap:p,emissive:8681355}),0,3.966,-7.95),u(0,4.73,7.95,.02,.68,c)}n.beams=[];const P=Ae(16,128,p=>{const g=p.createLinearGradient(0,0,0,128);g.addColorStop(0,"white"),g.addColorStop(1,"black"),p.fillStyle=g,p.fillRect(0,0,16,128)});for(let p=0;p<8;p++){const g=p%2?1:-1,S=5.25+Math.floor(p/2)*2.36,T=i?p%3?16714779:14805759:p%4===0||p%4===3?122879:11416319,L=new Ie;e.add(L),L.position.set(g*2.79,4.67,-S),pt(L,Me,f,0,0,0).scale.set(.253,.29,.253),pt(L,Me,new ie({color:T}),0,-.158,0).scale.set(.211,.026,.211);for(const I of[.18,.37])pt(L,new Tn(.049,I,5.9,12,1,!0),new ie({map:P,color:T,transparent:!0,blending:li,opacity:I<.2?.245:.082,depthWrite:!1}),0,-3.1,0);n.beams.push(L)}a(),e.traverse(p=>{p.isMesh&&p.layers.enable(s)});const R=new $i(new hi(7.73,13.7),{textureWidth:ge?256:512,textureHeight:ge?144:288,multisample:0});R.camera.layers.set(s),vo||(R.getRenderTarget().texture.type=pn),R.rotation.x=-Math.PI/2,R.position.set(0,.449,-7.85),R.material.transparent=!0,R.material.depthWrite=!1,R.material.fragmentShader=R.material.fragmentShader.replace("color ), 1.0 );","color ), 0.24 );"),R.visible=!1,e.add(R),n.mirror=R}function _y(n,t){const e=n.front;n.yard=!0,n.lower=new Ie,e.add(n.lower);const{place:i,finish:s}=xo(e),r=16760680,o=4849611,a=(I,N=1,O=1)=>Pn("./assets/palm/"+I+".webp",N,O),l=a("green",5,1),c=a("rock"),h=a("tile",1,3),u=new Zt({map:a("deck",3,7),shininess:35,specular:10057562}),f=new Zt({map:c,shininess:50}),d=new ie({map:Pn("./assets/nova/amber.webp",5,1)});function M(I,N,O,W,k,Z){const tt=Et(I,k,-N,O,W,null,-Math.PI/2);tt.material=Z,tt.receiveShadow=!0}const v=(I,N,O,W,k,Z)=>i(An,I,N,-O,W*2,k,W*2,Z),x=In("POOL PARTY","#59ffce",0);Et(0,2.58,.19,2.15,.53,x),Et(2.53,2.72,-7,1.91,.52,x),Et(2.5,2.72,-9.24,1.94,.56,In("EXIT","#59ffce",0)).rotation.y=Math.PI;for(const I of[1.42,3.54])z(I,1.66,-9,.065,2.49,.1,o,!0);z(2.48,2.9,-9,2.18,.063,.1,o,!0),z(0,5.68,-9.05,8,4.8,.24,3615034);for(const I of[-1,1])z(3.97*I,2.13,-18.55,.09,5.8,19.1,1586475),Et(I*3.91,2.53,-18.54,18.95,4.46,l).rotation.y=-I*Math.PI/2,z(3.85*I,.49,-18.6,.04,.04,18.7,r,!0);z(0,2.46,-28,8,5.5,.25,599067),Et(0,2.84,-27.85,7.8,4.88,a("green",2)).material.color.set(4547412),M(0,11,7.92,4,.44,u),M(0,24,7.92,8,.44,u),M(-3,16.5,2,7,.44,u),M(2.2,16.5,3.6,7,.44,u),M(-.8,16.5,2.4,7,-.73,new ie({map:h}));for(const I of[-2,.4])z(I,-.16,-16.5,.045,1.19,7,1605240),z(I,.44,-16.5,.105,.032,7,15129797);z(-.8,-.16,-20,2.4,1.19,.05,1605240);for(let I=0;I<6;I++){const N=.44-.167*(I+1);z(-.8,N-.1,-13.15-.3*I,2.39,.2,.3,5424571),z(-.8,N,-13.02-.3*I,2.39,.018,.02,13303787,!0)}for(const I of[-1.83,.23]){const N=new go([[.44,12.64],[1.06,12.8],[.87,13.5],[.35,14.42],[-.54,14.64]].map(([O,W])=>new U(I,O,-W)));pt(e,new Sr(N,28,.031,8),An,0,0,0)}const m={value:0};n.waterClock=m;const y=new ci({uniforms:{tick:m},transparent:!0,depthWrite:!1,side:Ve,vertexShader:`varying vec2 st; uniform float tick;
   void main(){st=uv;vec3 p=position;p.z+=.013*sin(uv.x*24.+tick*2.)*cos(uv.y*54.-tick);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st; uniform float tick;
   void main(){vec2 p=st*vec2(18.,54.);float t=tick*.78;
    float a=sin(p.x+t+cos(p.y*1.31+t))+cos(p.y-t+sin(p.x*1.5-t));
    float f=pow(max(0.,1.-abs(a)*.83),6.);
    float b=pow(max(0.,sin(p.y*2.7+a*3.+t)),12.);
    gl_FragColor=vec4(vec3(.005,.51,.46)+vec3(.52,.47,.38)*(f+.55*b),.45+.26*f);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),b=pt(e,new hi(2.4,7,32,64),y,-.8,.386,-16.5);b.rotation.x=-Math.PI/2,b.renderOrder=2;const _=new $i(new hi(2.39,6.99),{textureWidth:ge?256:512,textureHeight:ge?192:384,multisample:0});_.camera.layers.set(5),vo||(_.getRenderTarget().texture.type=pn),_.rotation.x=-Math.PI/2,_.position.set(-.8,.361,-16.5),_.material.transparent=!0,_.material.depthWrite=!1,_.material.fragmentShader=_.material.fragmentShader.replace("color ), 1.0 );","color ), 0.52 );"),_.visible=!1,n.waterMirror=_,e.add(_);const w=new ah(.58,1);for(let I=0;I<4;I++)for(let N=0;N<4;N++){const O=pt(e,w,f,-2.95,.63+I*.56,-12.66-N*.67);O.scale.set(1.46,.83,.99),O.rotation.y=I*7+N}const A=new ie({color:13303540,transparent:!0,opacity:.51,depthWrite:!1});n.falls=new As(Me,A,128),e.add(n.falls),t(-2.95,13.6,1.79,2.91);const P=[],R=[];for(let I=0;I<16;I++){const N=I*2.4,O=1.24+.59*Math.sin(I*4),W=.45+.35*Math.cos(I*3);for(let k=0;k<=16;k++){const Z=k/16,tt=.21*Math.sin(Z*Math.PI)*(k%2?.69:1),lt=Z*O;for(const bt of[-1,0,1]){const It=P.length/3;P.push(Math.cos(N)*lt+Math.sin(N)*bt*tt,W*Math.sin(Z*2.8)-Z*Z*.62-Math.abs(bt*tt)*.69,Math.sin(N)*lt-Math.cos(N)*bt*tt),k&&bt!==-1&&R.push(It-4,It-3,It,It,It-1,It-4)}}}const p=new Ue;p.setAttribute("position",new re(P,3)),p.setIndex(R),p.computeVertexNormals();const g=new Zt({color:4358965,side:Ve,specular:7968317});for(const[I,N]of[[-3.3,11.4],[3.27,11],[-3.52,15.24],[3.52,20.83],[-3.45,21.3],[3.46,26.8],[-3.46,26.8]]){const O=3.7+.52*Math.sin(N*2);for(let W=0;W<23;W++)v(I,.48+W*O/23,N,.16-W*.002,O/22,W%2?7950377:10052931);pt(e,p,g,I,O+.45,-N).rotation.y=N,v(I,.71,N,.39,.54,9529409),t(I,N,.66,.66)}for(const I of[16.85,19.37]){v(-2.78,1.05,I-.93,.205,.168,8740932),i(en,-3.24,.71,-I,1.08,.55,2.2,16639165),i(en,-3.69,1.17,-I,.22,.82,2.27,16639165);for(const O of[-1,1])v(-2.61,1.91,I+O*1.13,.046,2.91,9131827),i(en,-3.32,1.15,-I+O*.89,.58,.41,.26,2407590);z(-3.2,3.38,-I,1.54,.12,2.42,9724215),z(-3.2,3.31,-I,1.46,.026,2.3,r,!0),t(-3.27,I,1.08,2.23),Ri.push({yard:!0,sofa:!0,x:5+I-.41,z:n.z-3.12,top:.99,yaw:0,range:1.25})}const S=Et(3.82,1.99,-16.36,7.02,2.81,Pn("./assets/xs/shelf.webp",2,1));S.rotation.y=-Math.PI/2,z(2.56,.96,-16.36,.67,1.04,7.04,8405799);const T=Et(2.21,.96,-16.36,7,.96,null);T.material=d,T.rotation.y=-Math.PI/2,z(2.56,1.49,-16.36,.91,.104,7.15,1198915),z(2.1,1.43,-16.36,.018,.023,7.15,r,!0),t(3.05,16.36,1.88,7.2);for(let I=0;I<6;I++){const N=13.48+I*1.14;v(1.79,.84,N,.057,.78,12288574),v(1.79,1.23,N,.27,.14,16107133),t(1.79,N,.45,.45),Ri.push({yard:!0,sofa:!0,x:5+N,z:n.z+1.79,top:1.3,yaw:0,range:1.03}),v(2.45,3.84,N,.014,1.68,3745048),pt(e,new Ii(.23,16,12),new ie({color:r,wireframe:!0}),2.45,3,-N).scale.y=1.39,z(2.45,3,-N,.175,.29,.175,16772015,!0)}z(2.45,4.68,-16.36,.18,.18,7.36,7424303),z(0,.54,-24.96,7.77,.2,5.96,6371618),M(0,24.96,7.75,5.95,.648,u),z(0,.623,-21.975,7.72,.032,.037,r,!0),z(0,1.19,-26.35,3.76,1.08,.73,1060132),z(0,1.75,-26.35,3.87,.065,.79,r,!0);for(const I of[-1,1]){v(I*.58,1.81,26.32,.23,.06,1447720),z(I*2.48,1.55,-26.24,.9,1.8,.9,1447194);for(const N of[1.1,1.98])Et(I*2.48,N,-25.77,.74,.74,Wa)}const L=Ae(1024,384,I=>{I.fillStyle="#062619",I.fillRect(0,0,1024,384),I.fillStyle="#fff1c6",I.shadowBlur=17,I.shadowColor="#ffac41",I.font="bold 197px sans-serif",I.textAlign="center",I.fillText("PALM",512,325),I.strokeStyle="#59ffbc",I.shadowColor="#20ff99",I.lineWidth=6;for(let N=0;N<8;N++)I.beginPath(),I.moveTo(354+N*33,142-N*10),I.lineTo(437+N*25,75-N*6),I.lineTo(650,44),I.stroke()});Et(0,3.57,-27.79,5.13,1.94,L),n.rays=[];for(const I of[22.2,25.8]){z(0,5.18,-I,8,.15,.18,2103335);for(const N of[-3,-1,1,3]){const O=new Ie;e.add(O),O.position.set(N,5.07,-I),pt(O,new Tn(.033,.24,4.5,12,1,!0),new ie({color:Math.abs(N)>2?650201:10700543,transparent:!0,opacity:.18,blending:li,depthWrite:!1}),0,-2.25,0),n.rays.push(O)}}s(),e.traverse(I=>{I.isMesh&&I!==_&&I.layers.enable(5)})}function Sy(n,t){n.waterClock.value=t,n.rays.forEach((e,i)=>{e.rotation.z=.53*Math.sin(t*1.4+i),e.rotation.x=.27*Math.cos(t+i)});for(let e=0;e<128;e++){const i=(t*.89+e*.618)%1;ye.position.set(-2.39+.83*i,2.36-1.92*i*i,-13.59+.71*Math.cos(e*17)),ye.rotation.z=Math.atan2(.83,3.84*i),ye.scale.set(.015+e%4*.009,.24+i*.56,.028),ye.updateMatrix(),n.falls.setMatrixAt(e,ye.matrix)}ye.rotation.z=0,n.falls.instanceMatrix.needsUpdate=!0}function by(n,t,e,i,s,r){const o=t%3===0||t===2,a=!o&&t%2===0,l=o?.44:.19,c=[],{place:h,finish:u}=xo(Se),f=o?12669799:a?3639171:12415046,d=n===7,M=n===5,v=n===3||M||d,x=v||n===19||n===1,m={rearPassage:x,casino:d,underground:v,velvet:M,front:Se,instances:new Ie,side:s,z:r,name:oa[t],club:o,pool:a,color:e,obstacles:c};ee.push(m),we.add(m.instances);function y(w,A,P,R){c.push([w-P/2-.24,w+P/2+.24,A-R/2-.24,A+R/2+.24])}function b(w,A,P,R,p,g,S){z(w,l+A,-P,R,p,g,S),y(w,P,R,g),ir(w,l+.01,-P,R*1.58,g*1.5,.68)}if(t===0||t===2){m.volt=t===2,yy(m,y);return}z(0,l/2,o?-5:-6.5,8,l,o?8.14:5.1,3219762),z(0,3.32,-6.5,8,.3,5,3682379),x?(z(-1.31,1.66,-9.02,5.38,3.32,.2,4798803),z(3.79,1.66,-9.02,.42,3.32,.2,4798803),n===1?_y(m,y):v?My(m):(Et(2.47,2.68,-8.74,2.12,.52,In("SPA ↑","#ffd390",2)),Et(2.47,2.63,-6.12,2.1,.5,In("BAAN MALI ↑","#ffd390",2)),Et(0,2.57,.19,2.34,.54,In("SPA INSIDE ↑","#ffd390",2)))):z(0,1.66,-9.02,8,3.32,.2,4798803);const _=Et(0,l+.004,-5,7.78,7.88,Ti,-Math.PI/2);_.material=new Zt({map:Ti,specular:4994885,shininess:24}),_.receiveShadow=!0;for(const w of[-1,1]){z(w*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const P of[l+.09,3.03])z(w*3.84,P,-4.48,.044,.036,8.8,e,!0);for(let P=0;P<6;P++)z(w*3.83,1.79,-2-P*1.24,.085,2.45,.09,7229527);y(w*2.63,0,2.7,.4),o&&y(w*2.65,1.15,2.78,.4);const A=o?4.35:3.33;y(w*3.22,A,1.08,2.76),ir(w*3.22,l+.01,-A,1.68,3.5,.72),h(kl,w*3.21,l+.14,-A,1,.26,2.72,11964791),h(en,w*3.21,l+.31,-A,1.06,.21,2.76,f);for(let P=-1;P<=1;P++){const R=A+P*.87;h(en,w*3.11,l+.46,-R,.84,.15,.85,f),h(en,w*3.63,l+.8,-R,.23,.88,.86,f);for(const p of[.74,1.04])for(const g of[-.21,.21])h(en,w*3.516,l+p,-R+g,.025,.045,.045,5452344);Ri.push({sofa:!0,x:s*(5+R),z:r+s*w*3.14,top:l+.535,yaw:s*w>0?Math.PI:0,range:1.98})}for(const P of[-1,1])h(en,w*3.2,l+.56,-A+P*1.34,1,.49,.11,f);z(w*2.05,l+.39,-A,.095,.78,.095,13476976),y(w*2.05,A,.79,1.26),h(kl,w*2.05,l+.8,-A,.79,.075,1.26,16772570),Dc(m,w*2.05,l+.8375,A),z(w*2.05,2.84,-A,.026,.62,.026,5391443),z(w*2.05,2.52,-A,.46,.09,.46,16766358,!0)}if(o){const w=Et(0,l+.014,-4.22,3.04,4.04,hy,-Math.PI/2);ud.push({tile:w,venue:m});for(let A=0;A<6;A++)z(0,3.11,-2.32-A*.88,3.35-A*.19,.036,.046,A%2?e:16766461,!0);b(0,.61,7.32,4.2,1.22,1.14,4272972),z(0,l+1.25,-7.32,4.32,.07,1.24,6374507);for(let A=-8;A<=8;A++){const P=.18+mr()*.72;z(A*.22,l+.13+P/2,-6.73,.13,P,.035,A%2?e:16749275,!0)}for(const A of[-1,1])if(!(n===1&&A===1)){b(A*2.92,1,7.38,1.08,2,1.14,1052183);for(const P of[.56,1.44])Et(A*2.92,l+P,-6.798,.79,.79,Wa).material.alphaTest=.4;z(A*.74,l+1.32,-7.25,1.03,.1,.62,1512486);for(let P=0;P<6;P++)z(A*(.4+.12*P),l+1.39,-7.14,.05,.03,.16,or[P],!0)}Et(n===1?-.97:0,2.35,-8.88,4.63,1.43,i)}else{const w=x?-1.23:0,A=x?2.46:0;Et(w,1.72,-8.9,7.73-A,2.87,cy),b(w,.58,7.12,7.4-A,1.16,.78,5714246),z(w,1.38,-7.12,7.57-A,.1,.98,11835267),z(w,1.27,-6.71,7.42-A,.042,.04,e,!0);const P=x?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:a?[-3,-2,2,3]:[-3,-2,-1,1,2,3];for(const R of P){y(R,5.96,.56,.57),ir(R,l+.012,-5.96,.94,.82,.72),h(An,R,l+.038,-5.96,.51,.076,.51,5854305),h(An,R,l+.39,-5.96,.085,.72,.085,13873290),h(An,R,l+.24,-6.14,.36,.035,.36,11573632),h(kl,R,l+.7,-5.96,.54,.09,.52,11897446),h(en,R,l+.79,-5.96,.56,.14,.53,f);for(const p of[-.18,.18])h(An,R+p,l+.89,-5.725,.035,.42,.035,14729102);h(en,R,l+1.12,-5.71,.55,.39,.115,f),Ri.push({sofa:!1,x:s*10.96,z:r+s*R,top:l+.86,yaw:s*Math.PI/2,angle:Math.PI-Math.sign(R)*.73,range:1.38})}a&&(y(0,4.75,1.34,2.36),ir(0,l+.01,-4.75,1.93,3.1,.78),Cy(m,l))}u()}const gr=1.07,wi=.535,Je=.019,gd=[-gr,0,gr].flatMap(n=>[-wi,wi].map(t=>({x:n,z:t}))),Ay=["White","Red","Yellow","Green","Brown","Blue","Pink","Black"],wy=[16774876,13961761,16764169,33600,9388060,1199831,16742828,1118233],Ey=wy.map(n=>new Zt({color:n,shininess:95,specular:16777215})),vd=new Ii(Je,24,16);function xd(n){const e=new Uint8Array(4194304);let i=701;const s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:2048},s);for(let a=0;a<1024;a++)for(let l=0;l<1024;l++){const c=a+7*Math.sin(l*.008+a*.017)+4*Math.sin(l*.015-a*.013),h=17*Math.sin(c*.12)+9*Math.sin(c*.8)+23*r[(c+1024|0)%2048]+12*s(),u=35*s()+6*Math.sin(l*2.1+a*1.4)+4*Math.sin(a*.09)+3*Math.sin(l*.03+a*.017),f=(a*1024+l)*4;e[f]=n?119+h:17+u*.5,e[f+1]=n?53+h*.59:121+u,e[f+2]=n?26+h*.33:80+u*.72,e[f+3]=255}const o=new _r(e,1024,1024);return o.colorSpace=ze,o.generateMipmaps=!0,o.minFilter=si,o.magFilter=Sn,o.anisotropy=4,o.needsUpdate=!0,new Zt({map:o,bumpMap:o,bumpScale:n?7e-4:.0012,shininess:n?35:4,specular:n?7361862:395527})}const Vl=xd(!1),Br=xd(!0),kr=new Zt({color:14332534,specular:16772559,shininess:48}),Ty=new ie({color:525833}),Md=new ie({color:15727317,transparent:!0,opacity:.68}),Ry=new ie({color:5393,transparent:!0,opacity:.49,depthWrite:!1}),bh=new Rn(.055,.007,8,32),yd=new pr(1,32);function pt(n,t,e,i,s,r){const o=new be(t,e);return o.position.set(i,s,r),n.add(o),o}function Hl(n,t,e,i,s,r){const o=pt(n,yd,t,e,i,s);return o.rotation.x=-Math.PI/2,o.scale.setScalar(r),o}function Ic(n,t,e){const i=new vm(new Ue().setFromPoints(t),e);return n.add(i),i}function Cy(n,t){const e=new Ie;e.position.set(0,t+.92,-4.75),e.rotation.y=Math.PI/2,n.front.add(e);const i=(a,l,c,h,u,f,d)=>pt(e,De,a,l,c,h).scale.set(u,f,d);i(Br,0,-.153,0,2.34,.22,1.26),i(kr,0,-.223,0,2.345,.014,1.265),i(Vl,0,-.04,0,2.21,.08,1.14);for(const a of[-1,1]){for(const l of[-1,1]){for(const[c,h,u,f]of[[-.57,.67,.091,Br],[-.87,.1,.12,kr],[-.37,.043,.112,kr],[-.31,.09,.124,Br]])pt(e,Me,f,a*.93,c,l*.43).scale.set(u*2,h,u*2);i(Vl,a*.532,.009,l*(wi+.018),.96,.038,.036),i(Br,a*.545,-.014,l*.606,1.016,.091,.085),i(kr,a*.545,.033,l*.606,.995,.003,.004);for(const c of[.264,.533,.803])Hl(e,Md,a*c,.034,l*.606,.007)}i(Vl,a*(gr+.018),.009,0,.036,.038,.965),i(Br,a*1.142,-.014,0,.086,.091,1.04),i(kr,a*1.142,.033,0,.004,.003,.99)}for(const{x:a,z:l}of gd)Hl(e,Ty,a,.012,l,.056),pt(e,bh,en,a,.017,l).rotation.x=Math.PI/2;const s=new rh({color:14937558,transparent:!0,opacity:.68});Ic(e,[new U(-.65,.001,-wi),new U(-.65,.001,wi)],s),Ic(e,Array.from({length:65},(a,l)=>new U(-.65-.17*Math.sin(l*Math.PI/64),.001,.17*Math.cos(l*Math.PI/64))),s);const r=[];function o(a,l,c){const h=pt(e,vd,Ey[a],l,Je,c),u=Hl(e,Ry,l,.002,c,Je*1.15);r.push({value:a,mesh:h,shade:u,x:l,z:c,hx:l,hz:c,vx:0,vz:0,out:!1})}o(0,-.736,.08),o(2,-.65,.17),o(3,-.65,-.17),o(4,-.65,0),o(5,0,0),o(6,.525,0),o(7,.877,0);for(let a=0;a<5;a++)for(let l=0;l<=a;l++)o(1,.569+a*.0335,(l-a/2)*.0386);n.table={root:e,balls:r,venue:n,score:0,target:1,shots:0,message:"Drag to aim"}}function _d(n){for(const t of n.balls)t.mesh.visible=t.shade.visible=!t.out,t.mesh.position.set(t.x,Je,t.z),t.shade.position.set(t.x,.002,t.z)}function Py(n,t){const e=(r,o)=>!n.balls.some(a=>!a.out&&a!==t&&Math.hypot(r-a.x,o-a.z)<2*Je+1e-4);let i=t.hx,s=t.hz;if(!e(i,s)){const r=t.value&&n.balls.slice(1,7).reverse().find(o=>e(o.hx,o.hz));if(r)i=r.hx,s=r.hz;else for(let o=0;o<100;o++){const a=t.value?-.99+o*.02:-.68-.02*(o%5),l=t.value?s:((o/5|0)-10)*.012;if((t.value||Math.hypot(a+.65,l)<.17)&&e(a,l)){i=a,s=l;break}}}Object.assign(t,{x:i,z:s,out:!1,vx:0,vz:0})}function Iy(n){const t=n.balls.some(r=>r.value===1&&!r.out),e=r=>n.target===0?r>=2:r===n.target,i=!n.first||!e(n.first)||n.pots.some(r=>!e(r.value))||n.target!==1&&n.pots.length>1,s=i?-Math.max(4,n.target,n.first,...n.pots.map(r=>r.value)):n.pots.reduce((r,o)=>r+o.value,0);for(const r of n.pots)(!r.value||r.value>1&&(i||n.target===0))&&Py(n,r);n.score+=s,n.message=i?"Foul  "+s:s?"Potted  +"+s:"Miss",!i&&s&&n.target===1?n.target=0:t?n.target=1:n.target=n.balls.slice(1,7).find(r=>!r.out)?.value??8,n.target===8&&(n.message="Table cleared"),n.rolling=!1}function Uy(n,t){const e=n.balls;for(const i of e){if(i.out)continue;if(i.x+=i.vx*t,i.z+=i.vz*t,Math.abs(i.z)>wi-.055&&gd.some(r=>Math.hypot(i.x-r.x,i.z-r.z)<.049)){i.out=!0,i.vx=i.vz=0,n.pots.push(i);continue}Math.abs(i.x)>gr-Je&&(i.x=Math.sign(i.x)*(gr-Je),i.vx=-Math.sign(i.x)*Math.abs(i.vx)*.82),Math.abs(i.z)>wi-Je&&(i.z=Math.sign(i.z)*(wi-Je),i.vz=-Math.sign(i.z)*Math.abs(i.vz)*.82);const s=Math.hypot(i.vx,i.vz);if(s){const r=Math.max(0,1-t*(.38/s+.19));i.vx*=r,i.vz*=r}}for(let i=0;i<e.length;i++){const s=e[i];if(!s.out)for(let r=i+1;r<e.length;r++){const o=e[r];if(o.out)continue;const a=o.x-s.x,l=o.z-s.z,c=a*a+l*l;if(c>=4*Je*Je)continue;const h=Math.sqrt(c)||1e-8,u=a/h,f=l/h,d=Je-h/2;s.x-=d*u,s.z-=d*f,o.x+=d*u,o.z+=d*f;const M=.975*((s.vx-o.vx)*u+(s.vz-o.vz)*f);M<=0||(!i&&!n.first&&(n.first=o.value),s.vx-=M*u,s.vz-=M*f,o.vx+=M*u,o.vz+=M*f)}}e.some(i=>i.vx||i.vz)||Iy(n)}const Es=[["Singha","LAGER","#fff0c2","#8c5418",10375966,15967783,0],["Chang","LAGER","#115741","#f9e6a7",1800251,16756261,0],["Leo","BEER","#a42018","#ffe6b0",9258007,14783e3,0],["Heineken","LAGER","#107248","#fff5da",2467144,15381295,0],["Guinness","STOUT","#161519","#ebc577",5253654,3347721,0],["Jameson","WHISKEY","#f6e4b8","#7a2f24",2253638,13071388,1],["Bacardi","RUM","#f6ede1","#92252b",15203327,14874623,1],["Absolut","VODKA","#e7f4fa","#164395",11197934,14874879,2],["Gordon’s","GIN","#19462d","#ffd986",3507784,13102010,2],["Patrón","TEQUILA","#ebddbf","#372414",14873070,16509127,2],["Chivas","SCOTCH","#481626","#fbd285",14861208,12870153,2],["Merlot","RED WINE","#412437","#fce7bf",3492644,7343664,1],["Draught","PINT","#ffeac4","#643921",15990783,16029966,3],["Whisky","ON ICE","#ffeac4","#643921",15990783,13000722,4],["Water","SPARKLING","#c6efff","#074364",13168127,12840191,1]],Uc=Ae(2048,1024,n=>{Es.forEach(([t,e,i,s],r)=>{n.save(),n.translate(r%4*512,Math.floor(r/4)*256),n.fillStyle=i,n.fillRect(0,0,512,256),n.textAlign="center",n.strokeStyle=n.fillStyle=s,n.lineWidth=5,n.strokeRect(10,10,492,236),n.lineWidth=1,n.strokeRect(19,19,474,218),n.font="bold 29px Georgia",n.fillText("◆",256,60),n.font="bold 78px Georgia",n.fillText(t,256,142,405),n.font="bold 24px system-ui",n.fillText(e.split("").join(" "),256,191,420),n.font="16px system-ui",n.fillText("•   PATTAYA   /   06   •",256,224),n.restore()})});Uc.anisotropy=4;const ti=new nh(Array.from({length:6},(n,t)=>Ae(128,128,e=>{e.fillStyle=t===2?"#c4a787":"#16132b",e.fillRect(0,0,128,128);for(const[i,s,r]of[[9,4,"#61eaff"],[32,12,"#fff4e1"],[48,2,"#ffffff"],[98,7,"#fc5898"]])e.fillStyle=r,e.fillRect(i,9,s,94);e.fillStyle="#fff4d2",e.fillRect(0,12,128,6)}).image));ti.colorSpace=ze;ti.needsUpdate=!0;const Sd=[[[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],[[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],[[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],[[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],[[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]],bd=[.256,.299,.252,.165,.102],Ad=[.034,.042,.049,.046,.045],Ar=(n,t=36)=>new Oa(n.map(([e,i])=>new at(e,i)),t),Ly=Sd.map(n=>Ar(n)),wd=new Zt({map:Uc,emissiveMap:Uc,emissive:6710886,shininess:22}),Dy=Es.map((n,t)=>{const e=Ad[n[6]]+7e-4,i=new Tn(e,e,.087,24,1,!0,-1.29,2.58),s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t%4+.007+s.getX(r)*.986)/4,(3-Math.floor(t/4)+.007+s.getY(r)*.986)/4);return i}),Ga=(n,t)=>new Zt({color:n,transparent:!0,opacity:t,envMap:ti,combine:Da,reflectivity:.76,shininess:115,specular:16777215,depthWrite:!1}),Ny=Ga(15335423,.64),rf=new Zt({color:16773067}),Ed=Ga(16777215,.61),Td=new Rn(1,.038,6,36),Fy=new Zt({color:3612970,specular:8938571}),lo=Es.map((n,t)=>{const e=n[6],i=Ad[e],s=bd[e],r=e>=3,o=new Ie,a=pt(o,Ly[e],Ga(n[4],r?.19:.42),0,0,0);a.renderOrder=4;const l=pt(o,Td,Ed,0,s,0);l.rotation.x=Math.PI/2,l.scale.setScalar(r?i-.001:e===0?.013:.016),l.renderOrder=5;const c=new Ie;o.add(c),c.position.y=r?.014:.009;const h=[.166,.199,.164,.136,.052][e],u=pt(c,new Tn(i-.005,e===3?.031:i-.005,h,32),new Zt({color:n[5],emissive:n[5],emissiveIntensity:.16,shininess:70,transparent:!0,opacity:t===14?.36:.89}),0,h/2,0);if(u.renderOrder=2,!r)pt(o,Dy[t],wd,0,.084,0),pt(o,Me,new Zt({color:n[3],shininess:75}),0,s-.034,0).scale.set(e===0?.027:.034,.012,e===0?.027:.034);else if(e===3){pt(c,Me,rf,0,h+.005,0).scale.set(.083,.012,.083);for(let f=0;f<12;f++){const d=f*2.4,M=pt(c,vd,rf,.035*Math.sin(d),.05+f*.007,.035*Math.cos(d));M.scale.setScalar(.05+f%3*.024),M.renderOrder=3}}else for(let f=0;f<3;f++){const d=pt(c,De,Ny,.018*Math.cos(f*2.1),.054+f*.004,.018*Math.sin(f*2.1));d.scale.setScalar(.028),d.rotation.set(.3*f,.5*f,.18),d.renderOrder=3}return{group:o,liquid:o.children.indexOf(c)}}),Oy=Ar(Sd[0],12),zy=new Zt({envMap:ti,combine:Da,reflectivity:.35,shininess:85});function By(n,t){const e=new Ie;n.front.add(e);const i=new As(Oy,zy,44),s=new As(Me,An,44),r=[],o=[],a=[];e.add(i,s);for(let h=0;h<(n.club?0:2);h++){z(n.rearPassage?-1.23:0,1.42+h*.48,-8.76,n.rearPassage?5.04:7.5,.048,.44,16759671,!0);for(let u=0;u<22;u++){const f=h*22+u,d=(t+u+h*5)%12,M=Es[d],v=-3.34+u*(n.rearPassage?.21:.31),x=1.444+h*.48,m=1.15+d%4*.11,y=.047*m;ye.position.set(v,x,-8.74),ye.scale.set(m*1.5,m,m*1.5),ye.updateMatrix(),i.setMatrixAt(f,ye.matrix),i.setColorAt(f,new Lt(M[4])),ye.position.y+=.256*m,ye.scale.set(.052,.021,.052),ye.updateMatrix(),s.setMatrixAt(f,ye.matrix),s.setColorAt(f,new Lt(M[3]));const b=r.length/3;for(let _=0;_<=6;_++){const w=(_-3)*.38;for(const P of[0,1])r.push(v+(y+.005)*Math.sin(w),x+m*(.034+.093*P),-8.74+(y+.005)*Math.cos(w)),o.push((d%4+.01+.98*_/6)/4,(3-Math.floor(d/4)+.01+.98*P)/4);const A=b+2*_;_<6&&a.push(A,A+2,A+1,A+1,A+2,A+3)}}}const l=new Ue;l.setAttribute("position",new re(r,3)),l.setAttribute("uv",new re(o,2)),l.setIndex(a),l.computeVertexNormals(),n.club?e.clear():e.add(new be(l,wd)),n.stock=e,n.servings=[];function c(h,u,f,d){const M=lo[h].group.clone();M.position.set(u,f+.007,-d),n.front.add(M);const v=pt(n.front,Me,Fy,u,f+.003,-d);v.scale.set(.132,.006,.132),v.visible=M.visible=!1,n.servings.push({id:h,item:M,base:v,x:n.side*(5+d),z:n.z+n.side*u,remaining:3})}if(n.lounge){for(let h=0;h<12;h++)c(h,-2.028,1.541,1.96+h*.505);for(const h of[2.62,5,7.38])for(const u of[-1,1])c(u===1?12:13,2.013,1.47,h+u*.196);return}for(const h of[-1,1]){const u=n.club?4.35:3.33,f=(n.club?.44:.19)+.8375;c(12,h*2.05,f,u-.36),c((t+(h+1)*3)%12,h*1.82,f,u),c(13,h*2.05,f,u+.36)}if(n.yard)for(const h of[16.85,19.37])c(12,-2.78,1.134,h-.93);if(n.yard)for(let h=0;h<12;h++)c(h,2.23,1.542,13.27+h*.56);if(!n.club)for(let h=0;h<Es.length;h++)c(h,n.rearPassage?-3.4+h*.32:(h-7)*.43,1.43,6.78);if(n.casino)for(let h=0;h<32;h++){const{x:u,d:f}=hs(h*Math.PI/16,3.975);c(h%14,u,me+1.11,f)}if(n.velvet)for(const[h,u]of Sh)c(12,h,me+1.12,u);if(n.velvet)for(let h=0;h<10;h++)c(h,-2.72,me+1.17,18.77+h*.47);if(t===3)for(let h=0;h<12;h++)c(h,-2.92,me+1.18,18.98+h*.345)}const Lc=[],aa=new Ba(16753748,0,.82,2);we.add(aa);const Rd=Ga(16768939,.19);Rd.reflectivity=.44;const ky=Ar([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]]),Vy=Ar([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]]),Ta=new Zt({color:11495205,specular:16768672,shininess:72,envMap:ti,reflectivity:.32,combine:Da}),Hy=Ar([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]]),Gy=new Zt({color:16768941,emissive:9061654,shininess:17}),Wy=new ie({color:2627591}),of=Ar([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16),qy=new ie({color:16750635,toneMapped:!1,transparent:!0,opacity:.8,depthWrite:!1}),Xy=new ie({color:16774588,toneMapped:!1}),Cd=Ae(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,203,115,.85)"),t.addColorStop(.28,"rgba(255,135,39,.32)"),t.addColorStop(1,"rgba(255,92,8,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}),jy=new ie({map:Cd,transparent:!0,blending:li,opacity:.48,depthWrite:!1}),Ky=new ih({map:Cd,transparent:!0,blending:li,opacity:.54,depthWrite:!1});function Dc(n,t,e,i){const s=new Ie;s.position.set(t,e,-i),n.front.add(s),pt(s,Vy,Ta,0,0,0),pt(s,Hy,Gy,0,.011,0),pt(s,Me,Wy,0,.09,0).scale.set(.003,.015,.003),pt(s,ky,Rd,0,0,0).renderOrder=4;const r=pt(s,Td,Ed,0,.156,0);r.scale.setScalar(.055),r.rotation.x=Math.PI/2,r.renderOrder=5;const o=pt(s,of,qy,0,.094,0);o.renderOrder=2,pt(o,of,Xy,0,.001,0).scale.set(.58,.67,.58);const a=new Vf(Ky);a.position.y=.11,a.renderOrder=3,s.add(a);const l=pt(s,yd,jy,0,.001,0);l.rotation.x=-Math.PI/2,Lc.push({holder:s,flame:o,halo:a,spill:l,x:n.side*(5+i),z:n.z+n.side*t,phase:Lc.length*2.31})}function Yy(n,t){let e=2.7;aa.intensity=0;for(const i of Lc){const s=Math.hypot(i.x-n.x,i.z-n.z);if(i.holder.visible=s<12,!i.holder.visible)continue;const r=t+i.phase,o=1+.071*Math.sin(r*12.7)+.046*Math.sin(r*19.1)+.038*Math.sin(r*5.3);i.flame.scale.y=o,i.flame.rotation.z=.12*Math.sin(r*4.2)+.055*Math.sin(r*16),i.halo.scale.setScalar(.18*o),i.spill.scale.setScalar(.34*o),s<e&&(e=s,aa.position.set(i.x,i.holder.position.y+.117,i.z),aa.intensity=.042*o*(1-Bt.smoothstep(s,1.35,2.7)))}}const Wa=Ae(128,128,n=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])n.fillStyle=e,n.beginPath(),n.arc(64,64,t,0,Math.PI*2),n.fill()});for(let n=0;n<20;n++){const t=n%2?1:-1,e=4-8*Math.floor(n/2);Se=new ve,Se.position.set(t*5,0,e),Se.rotation.y=-t*Math.PI/2,Se.updateMatrix(),we.add(Se);const i=n<2?n+2:n===2?0:n===3?1:n,s=i===0?"#ffb933":i===2?"#ff162b":or[i%6],r=8+n*7%5;n!==1&&i!==0&&i!==2&&z(0,r/2+(n===19?7.6:n===3||n===5||n===7?3.23:1),-10.6,8,r,3.2,3482424),z(0,0,-2,8,.38,4.8,5523803),z(0,.09,.54,8,.18,.3,7365752),z(0,.191,.406,8,.035,.04,s,!0);const o=i===1?2.05:.24+i%4*.28;z(0,3.3,(o-4)/2,8,.26,4+o,4800599),z(0,3.3,o+.01,8,.08,.06,s,!0),z(0,(r+3.43)/2,-2,7.98,r-3.43,4,[6509427,6640742,4670812][n%3]);for(let u=-3;u<4;u+=2)z(u,7.32,.02,1.53,1.66,.09,2169137),z(u,7.32,.08,1.34,1.49,.04,(n+u)%4?2371654:16758884,!0),z(u,7.32,.12,.055,1.5,.06,1512225),z(u,6.45,.18,1.75,.1,.48,8680836);for(const u of[-3.84,3.84])z(u,1.7,.01,.24,3.3,.32,5325659);if(z(0,r,.1,8,.24,.44,9734032),z(0,6.34,.12,8,.14,.42,2367541),n%3!==0){z(0,6.43,.51,7.62,.16,1.04,8550787),z(0,7.33,1,7.65,.058,.06,11645102);for(let u=0;u<33;u++)z(-3.78+u*.236,6.9,1,.033,.86,.038,5261656)}if(r>9)for(let u=-3;u<=3;u+=2){z(u,9,.07,1.45,1.16,.16,2367280);for(let f=0;f<6;f++)z(u,8.54+f*.176,.17,1.44,.047,.1,7431026)}const a=In(oa[i],s,i);by(n,i,s,a,t,e),By(ee[n],n);const l=ry(i===1?"WB":oa[i],i===0?"#00fdff":s);if(i===0){Et(0,4.88,.07,7.96,2.93,ay);for(let u=0;u<15;u++){const f=3.52+u*.19;for(let d=-3;d<=3;d++){const M=.15+.15*mr();z(1.12*d,f,M,1.1,.06,M,9920546),z(1.12*d,f+.027,M*1.5+.01,1.1,.024,.025,u%3?16768869:16775646,!0)}}for(const u of[-2,2])Et(u,4.95,.51,2.54,2.54,l).material.alphaTest=.3}else if(i===2){z(0,4.9,.14,7.98,2.94,.24,3421514);for(let u=0;u<5;u++)for(const f of[-1,1]){const d=new be(ws,new ie({color:u%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+u*.54,4.89+f*.48,.36),d.rotation.z=-f*.8,d.scale.set(1.38,.15,.16),Se.add(d)}Et(1.65,4.87,.29,4.35,1.93,a)}else{const u=i%3*.24;if(Et(0,4.63+u,.15,i%2?7.8:5.8,i%2?2.28:1.83,a),i%2===0)for(let f=0;f<9;f++)z(-3.87+f*.96,4.93,.064,.08,2.85,.12,s,!0)}if(i%3===1){const u=Et(0,3.155,o-1.93,7.9,3.8,oy,Math.PI/2);u.material.color.multiplyScalar(1.55),u.layers.enable(1);for(let f=-3;f<4;f+=2)for(let d=0;d<2;d++){const M=o-.95-d*1.88;for(let v=0;v<8;v++)for(const x of[-1,1])z(f-.7+v*.2,3.13,M+x*.8,.201,.028,.035,or[(v+d+3)%6],!0),z(f+x*.8,3.13,M-.7+v*.2,.035,.028,.2,or[(v+f+5)%6],!0)}}const c=t*(2.7-.4*(i%4)),h=Et(c,4.55+i%3*.43,1.39,i%2?1.96:2.48,i%2?1.96:1.16,i%2?l:a);if(h.material.alphaTest=.35,h.rotation.y=t*Math.PI/2,z(c,5.64+i%3*.43,1.29,.08,.09,2.58,1052184),z(c,5.22+i%3*.43,1.39,.07,.85,.07,1052696),gs(0,.014,1.48,11,8,i===0?"#ff1625":s,!0),i%3===0||i===2){for(let f=0;f<3;f++)z(0,.22+f*.09,-.15-f*.32,7.64,.08,.35,5326422),z(0,.244+f*.09,.032-f*.32,7.61,.028,.018,i===0||f===1?16768648:16716860,!0);if(i===0||i===2){Qr(ee[n].instances),ee[n].instances.children.forEach(f=>f.layers.enable(i===2?4:3));continue}const u=Ae(768,432,f=>{const d=f.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),f.fillStyle=d,f.fillRect(0,0,768,432),f.strokeStyle=s;for(let M=0;M<11;M++)f.lineWidth=3+M*.34,f.globalAlpha=.18+M*.065,f.beginPath(),f.moveTo(0,12+M*8),f.lineTo(768,12+M*4),f.stroke(),f.beginPath(),f.moveTo(0,420-M*4),f.lineTo(768,420-M*8),f.stroke();f.globalAlpha=1,f.fillStyle="#ede8ff",f.textAlign="center",f.font="italic 900 142px sans-serif",f.fillText(oa[i],384,245,658),f.fillStyle=s,f.font="bold 28px sans-serif",f.fillText("P A T T A Y A    /    N I G H T S",384,316)});u.anisotropy=4;for(const f of[-1,1]){z(f*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])z(f*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),gs(f*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)z(f*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);Et(f*2.64,1.94,-1.02,2.38,1.35,u);for(let d=0;d<4;d++)z(f*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);z(f*2.62,1.36,.1,2.34,.05,.05,16764531,!0),z(f*1.31,1.75,-1,.068,2.63,.08,s,!0)}gs(0,.024,.88,8,2.7,"#ff0022",!0),Qr(ee[n].instances);continue}for(let u of[-2.55,2.55])z(u,2.48,-7.9,1.68,.99,.14,1052440),Et(u,2.48,-7.81,1.56,.87,ly);for(let u of[-2,2])z(u,2.95,-.26,.025,.54,.025,2299938),z(u,2.67,-.26,.34,.12,.34,16771771,!0),gs(u,2.66,-.21,1.54,1.34,"#ffaf55");if(i%3!==0){for(let u=-3.6;u<=3.61;u+=.9)Math.abs(u)>1.2&&z(u,.82,.18,.046,1.26,.046,1841704);for(let u of[.6,1.4])for(const f of[-1,1])z(f*2.48,u,.18,2.3,.053,.06,11183278)}Qr(ee[n].instances)}function Qr(n){for(const[t,e]of ji){const i=new As(ws,t?new ie:new hh({emissive:1117720}),e.length);e.forEach(([s,r],o)=>{i.setMatrixAt(o,s),i.setColorAt(o,new Lt(r))}),t?(i.material.color.multiplyScalar(1.92),i.layers.enable(1)):(i.castShadow=!0,i.receiveShadow=!0),n.add(i)}ji.clear()}for(let n=0;n<12;n++){const t=5-n*7,e=new go([new U(-5,8,t),new U(0,6.4,t+.6),new U(5,8,t+1)]);we.add(new be(new Sr(e,24,.027,5),new ie({color:1248800})))}for(const n of[10,-74])Se=new ve,we.add(Se),Se.position.z=n,Se.rotation.y=n>0?Math.PI:0,Et(0,4,0,15,9,In("PATTAYA","#f369aa"));const wr=6.4,qa=ee[19].z+2.48,Ts=(n,t)=>n>13.55&&t<-58.9&&t>-72;function Pd(n){return new U(qa-n.z,n.y,n.x-wr)}function Vr(n,t,e){return new U(wr+e,t,qa-n)}const He=new Ie,Mo=3.84,Id=[],Ud=[],Ah=[],Ld=[],xs=document.querySelector("#spaButton"),ai=document.querySelector("#spaMenu"),Jy=document.querySelector("#spaTitle"),Zy=[0,1,2,3,4].map(n=>document.querySelector("#spa"+n));let fs=null,wn=null,yo=!1,vr=0,qr=[],Nc,la,ca;const Dd=(Mo-.19)/8,Nd=n=>Bt.clamp(.19+(n-8)*Dd,.19,Mo);function Qy(n,t){const e=Math.abs(n);return t<16.36?e<(t<8.3?.8:1.1):t>36.55||e>6.13||t>26.7&&e<.34||Math.abs(t-26.8)<.36&&(Math.abs(e-2.08)>.59||vr===Math.sign(n))?!1:!Id.some(([i,s,r,o])=>n>i&&n<s&&t>r&&t<o)}function $y(){we.add(He);const n=Se;Se=He;const t=Mo,e=12683847,i=16773076,s=5857341,r=(p,g=1,S=1)=>Pn("./assets/spa/"+p+".webp",g,S),o=new Zt({map:r("teak",2,1),shininess:32,specular:9791300}),a=new fn({color:i,roughness:.87}),l=new Zt({map:r("silk",2,1)}),c=r("night"),h=r("lotus"),u=new ie({map:r("lamp")}),f=new Zt({transparent:!0,opacity:.37,color:14742772,shininess:92,depthWrite:!1}),d=new Zt({color:e,envMap:ti,reflectivity:.23,shininess:85}),M=new Map;function v(p,g,S,T,L,I,N,O=0,W=ws){const k=new ve;k.position.set(g,t+S,T),k.scale.set(L,I,N),k.rotation.y=O,k.updateMatrix(),M.has(p)||M.set(p,new Map);const Z=M.get(p);Z.has(W)||Z.set(W,[]),Z.get(W).push(k.matrix)}function x(p,g,S,T){Id.push([p-S/2-.21,p+S/2+.21,g-T/2-.21,g+T/2+.21])}function m(p,g,S,T,L=o){v(L,p,1.78,g,S,3.56,T),x(p,g,S,T)}const y=(p,g,S,T,L=1.42)=>Ld.push({x:p,z:g,label:S,type:T,range:L});function b(p,g,S){v(d,p,(3.55+S)/2,g,.027,3.55-S,.027),v(u,p,S,g,.51,.59,.51,0,Me);for(const T of[-1,1])v(d,p,S+T*.28,g,.535,.03,.535,0,Me);gs(p,t+.03,g,2.7,2.7,16759381,!0)}function _(p,g){v(o,p,.285,g,.49,.56,.49,0,Me);const S=new Ii(1,8,6),T=new Zt({color:4548152});for(let L=0;L<11;L++){const I=L*2.4,N=pt(He,S,T,p+Math.sin(I)*.18,t+.91,g+Math.cos(I)*.18);N.scale.set(.093,.55+L%4*.077,.039),N.rotation.set(0,I,.25+.65*L/11,"YXZ")}}function w(p,g,S,T,L,I=!1){const N=Ae(768,162,O=>{O.fillStyle="#39251b",O.fillRect(0,0,768,162),O.strokeStyle="#ffcd81",O.lineWidth=5,O.strokeRect(8,8,752,146),O.textAlign="center",O.fillStyle="#ffe1a1",O.font="bold 84px serif",O.fillText(L,384,112,706)});Et(p,t+g,S,T,T*.211,N).rotation.y=I?0:Math.PI}v(o,3.99,-.085,11.76,4.68,7.49,8.44),v(o,-1.88,-.085,11.76,.46,7.49,8.44),v(o,0,-t+.092,7.56,2.82,.192,.92),v(o,0,-t/2-.055,26.5,12.94,t-.12,20.95),v(o,0,3.61,11.63,3.28,.2,8.94),v(o,0,1.33,7.61,3.22,4.49,.18),v(o,0,2.99,16,3.18,1.12,.16),w(0,2.84,16.12,2.48,"GLOW  ↓",!0);for(let p=0;p<24;p++){const g=.19+(p+1)*(t-.19)/24,S=8+(p+.5)/3;if(v(o,0,g-t-.095,S,2.84,.19,.338),z(0,g-.025,S-.166,2.76,.023,.016,16759896,!0),p%3===0)for(const T of[-1,1])v(d,1.26*T,g-t+.47,S,.055,.94,.055)}for(const p of[-1,1]){const g=pt(He,De,d,p*1.26,3.035,12);g.rotation.x=-Math.atan(Dd),g.scale.set(.077,.077,8.86),v(o,p*1.57,-.15,11.72,.2,7.53,8.64),v(o,p*4.05,1.78,16,4.94,3.56,.2),v(o,p*1.55,-.43,8.25,.24,6.95,.24);for(let S=1;S<5;S++)z(p*1.55,S,8.1,.29,.43,.2,16760946,!0);_(5.7*p,17.15)}w(0,-.64,8.11,3.14,"BAAN MALI"),w(0,-1.12,8.12,2.43,"THAI SPA  ↑"),v(o,0,-.14,26.48,12.96,.28,21),v(o,0,3.64,26.48,13,.17,21.1);for(let p=0;p<43;p++)v(o,p*.3-6.3,3.49,26.48,.238,.09,21);m(0,36.96,13,.16),m(0,31.87,.17,10.18);for(const p of[-1,1]){m(p*6.44,26.5,.16,21,a),v(o,p*4.63,1.78,26.8,3.5,3.56,.17),v(o,p*.63,1.78,26.8,1.26,3.56,.17),v(o,p*2.08,3,26.8,1.67,1.11,.18);const g=pt(He,ws,o,p*2.08,t+1.22,26.69);g.scale.set(1.68,2.44,.1),Ud.push({door:g,s:p}),w(p*2.08,2.82,26.68,1.51,p===1?"SUITE 01":"SUITE 02"),y(p*2.08,27.47,"Privacy lock","lock",1.05)}Et(0,t+1.86,25.61,2.59,3.14,h).rotation.y=Math.PI,m(0,25.74,2.61,.14),v(o,0,.5,23.92,2.54,1,.74,0,De),x(0,23.92,2.54,.74),v(a,0,1.04,23.92,2.59,.08,.8,0,De),w(0,.62,23.536,1.77,"BAAN MALI"),y(0,23.08,"Reception","desk",1.61);for(const p of[-1,1])_(p*1.66,24.66),b(p*1.68,22.88,2.73);for(let p=0;p<3;p++){const g=18.31+p*2.03;b(4.31,g,2.76);const S=new Zt({color:s});v(S,5.11,.48,g,1.15,.43,1.13,0,De),v(S,5.58,1.02,g,.3,1.18,1.13,0,De),v(S,4.1,.32,g,.63,.62,.97,0,De);for(const L of[-1,1])v(S,5.06,.79,g+L*.51,1.03,.23,.166,0,De);x(4.83,g,2.1,1.26),y(3.48,g,"Foot massage","foot",1.18),v(o,3.23,.21,g,.48,.4,.48,0,Me);const T=new Zt({color:2306633,specular:12692868,shininess:54});v(T,6.326,1.89,g,.046,2.66,1.92),Et(6.289,t+1.91,g,1.863,2.59,c).rotation.y=-Math.PI/2,v(d,6.26,1.91,g-.41,.04,2.62,.036),v(o,4.36,.29,g-.77,.61,.57,.39,0,De),v(u,4.36,.7,g-.77,.19,.25,.19,0,Me);for(let L=0;L<3;L++)v(a,3.99,.636+L*.066,g,.4,.065,.66,0,De);for(let L=0;L<10;L++)v(o,6.26,3.14-L*.057,g,.087,.046,1.94);v(o,-4.62,.1,g,3.39,.19,1.9),x(-4.62,g,3.39,1.9),A(-4.57,g,.2,Math.PI/2),y(-2.8,g,"Thai massage","thai",1.23),b(-4.6,g,2.82);for(let L=0;L<12;L++)v(a,-6.12+L*.197,1.77,g+.95,.23,3.31,.065,L%2?.39:-.39);z(-2.91,t+.132,g,.017,.032,1.87,16758087,!0)}function A(p,g,S,T){v(a,p,S+.11,g,1.04,.218,2.23,T,De),v(l,p-.67*Math.sin(T),S+.225,g-.67*Math.cos(T),1.052,.021,.58,T),v(a,p+.85*Math.sin(T),S+.28,g+.85*Math.cos(T),.69,.128,.4,T,De)}const P=new Zt({color:8833987,transparent:!0,opacity:.77,envMap:ti,reflectivity:.19,shininess:97}),R=new Zt({map:Pn("./assets/nova/marble.webp",3,3),shininess:39});for(const p of[-1,1]){const g=I=>p*I;v(o,g(.57),1.04,29.24,.82,2.07,1.85),x(g(.57),29.24,.82,1.85);for(const I of[-.09,.09])v(d,g(1.01),1.17,29.24+I,.052,.46,.041);y(g(1.22),29.24,"Wardrobe","change",1.58),m(g(3),28.02,.13,2.44,a),m(g(3),31.1,.13,1.03,a),m(g(4.71),31.55,3.42,.16),Et(g(4.72),t+1.89,31.454,2.44,2.64,h).rotation.y=Math.PI,v(o,g(4.72),.33,29.6,1,.66,2.18),x(g(4.72),29.6,1.1,2.29),A(g(4.72),29.6,.66,0),y(g(4.03),29.6,"Private massage","private",1.62),_(g(5.91),30.89),b(g(4.72),29.42,2.94),v(R,g(3.25),.012,34.27,6.22,.024,5.18),m(g(2.71),35.37,.14,3.06),m(g(.47),33.85,.85,.12),v(f,g(2.315),1.39,33.85,.76,2.75,.085),x(g(2.315),33.85,.76,.085);for(let I=0;I<2;I++)v(o,g(1.41),.23+I*.26,35.79+I*.64,2.48,.44+I*.52,.65),z(g(1.41),t+.39+I*.52,35.45+I*.64,2.39,.029,.023,16752938,!0);x(g(1.41),36.11,2.48,1.36);for(let I=0;I<13;I++)v(o,g(.21+.195*I),1.54,36.79,.184,3.27,.09);v(o,g(2.29),.4,34.36,.54,.77,.57);for(let I=0;I<8;I++)v(t_,g(2.16+I%3*.13),.81,34.21+.135*Math.floor(I/3),.149,.145,.15,I,De);y(g(1.42),35.19,"Sauna","sauna",1.26),b(g(1.45),34.74,2.84);const S=pt(He,new Oa([[0,.05],[.42,.05],[.56,.61],[.55,.65],[.48,.65],[.38,.19],[0,.19]].map(([I,N])=>new at(I,N)),48),a,g(4.8),t,32.94);S.scale.x=1.97,x(g(4.8),32.94,2.14,1.12),y(g(3.58),32.94,"Soaking bath","bath",1.43);const T=pt(He,Me,P,g(4.8),t+.51,32.94);T.scale.set(1.79,.015,.899),v(d,g(5.88),.5,32.94,.047,.93,.047),v(d,g(5.73),.941,32.94,.35,.042,.042),v(f,g(3.78),1.29,36.07,.066,2.55,1.54),x(g(3.78),36.07,.066,1.54),v(f,g(5.75),1.29,34.68,1.23,2.55,.08),x(g(5.75),34.68,1.23,.08),v(d,g(4.95),3.01,35.83,.041,.99,.041),v(d,g(4.95),2.53,35.83,.55,.055,.55,0,Me),y(g(4.95),35.83,"Rain shower","shower",1.55);for(let I=0;I<3;I++){const N=g(4.48+I*.37),O=32.91+.135*Math.cos(I*4);for(let W=0;W<5;W++)v(a,N+.045*Math.sin(1.257*W),.536,O+.045*Math.cos(1.257*W),.043,.017,.074,1.257*W,De);v(d,N,.547,O,.041,.022,.04)}v(o,g(5.91),.172,28.12,.67,.34,.55);for(let I=0;I<2;I++)v(a,g(6.19),1.49,28.7+I*.23,.16,1.09,.265,0,De),v(d,g(6.14),2.04,28.7+I*.23,.055,.085,.048);v(l,g(6.075),1.423,28.814,.082,.073,.526);const L=new As(Me,P,62);L.visible=!1,He.add(L),Ah.push({rain:L,water:T,s:p});for(let I=0;I<3;I++)v(a,g(5.91),.39+I*.138,28.12,.57,.13,.4,0,De),v(d,g(5.29+I*.18),.24,36.62,.096,.31,.096,0,Me);b(g(3.3),32.76,2.79)}for(const[p,g]of M)for(const[S,T]of g){const L=new As(S,p,T.length);T.forEach((I,N)=>L.setMatrixAt(N,I)),L.receiveShadow=!0,He.add(L)}Qr(He),Se=n,He.position.set(wr,0,qa),He.rotation.y=Math.PI/2,He.updateMatrixWorld(!0)}const t_=new hh({color:3748402});$y();const Ra=pt(He,new Ii(.087,16,12),new Zt({color:14004072}),0,0,0);Ra.visible=!1;const Fd=Array.from({length:10},()=>{const n=new Vf(new ih({map:Ha,transparent:!0,blending:li,depthWrite:!1,opacity:.08,color:16770746}));return n.visible=!1,He.add(n),n});let Od="Choose a treatment";function e_(){Nc=Qt.resident.children.find(n=>n.name==="arin-kai"),la=Nc.material,ca=la.clone(),ca.customProgramCacheKey=()=>"mali-spa-wrap",ca.onBeforeCompile=n=>{la.onBeforeCompile(n),n.fragmentShader=n.fragmentShader.replace("vec3 dye=h>0.985?jacket:charcoal;",`
   float belt=abs(h-1.084);
   vec3 dye=(belt<.028 || abs(h-.623)<.012 || abs(ax-.625)<.014 || (frontPanel>.5 && abs(vCut.x-.41*(h-1.18))<.013 && h>1.1))?vec3(.17,.19,.23):vec3(.97,.89,.72);
   if(h<.61 || ax>.64)coverage=0.;
  `).replace("if(h<0.138)","if(h<0.0)")};for(let n=0;n<5;n++){const t=un[5].resident.children.filter(i=>i.isSkinnedMesh).map(i=>{const s=i.material.clone();if(i.name==="lin"){xp(s,!0);const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-staff",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("float hem=0.80;","float hem=0.075;").replace("vec3(0.93,0.09,0.055)","vec3(.18,.235,.116)").replace("vec3(0.021,0.078,0.18)","vec3(.092,.114,.074)")}}if(/hair/i.test(i.name)&&s.color.set([2561298,3875096,1643285,9064746,1248782][n]),n>=3&&i.name==="lin"){const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-guest",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("vec3(.18,.235,.116)","vec3(.79,.59,.46)").replace("vec3(.092,.114,.074)","vec3(.44,.32,.29)")}}const r=new Ai(i.geometry,s);return r.name=i.name,r.frustumCulled=!1,r}),e=Yn(t,!1,!0,!1,Gi[1]);He.add(e.resident),qr.push(e),e.resident.position.set(n===0?0:n===1?3.23:-4.1,Mo,n===0?24.83:n===1?18.31:21.23),e.resident.rotation.y=n===0?Math.PI:n===1?Math.PI/2:-Math.PI/2,e.walkPose(0,0)}}function Xa(n){yo=n,Nc.material=n?ca:la}function ha(){const n=Pd(ut);if(!Ts(ut.x,ut.z)||n.z<16||ne||Ge||Hn){fs=null,xs.hidden=!0;return}let t=1/0;fs=null;for(const e of Ld){if(n.z>26.8!=e.z>26.8||e.z>26.8&&e.x*n.x<0||e.type==="lock"&&n.z<27.18||e.type==="sauna"&&n.z<33.82)continue;const i=Math.hypot(n.x-e.x,n.z-e.z);i<e.range&&i<t&&(t=i,fs=e)}if(xs.hidden=!fs||!ai.hidden,fs){const e=fs,i=e.type==="lock"?vr?"Unlock suite":"Lock suite":e.type==="change"?yo?"Wear street clothes":"Change into spa wrap":e.label;xs.textContent=i+(ge?"":" [E]")}}function wh(){if(ai.hidden=!0,qn(),!wn)return;const{saved:n,angle:t,wasDressed:e,wet:i}=wn;we.add(Qt.resident),Qt.resident.rotation.set(0,t,0),ut.copy(n),St.rotation.copy(wn.view),i&&Xa(e),wn=null,Ra.visible=!1;for(const s of Fd)s.visible=!1;for(const s of Ah)s.rain.visible=!1;Rh.style.display="",Qt.walkPose(0,0),Si(0,0,0)}function zd(){if(wn||!ai.hidden){wh();return}ha();const n=fs;if(!n)return;if(n.type==="lock"){vr=vr?0:Math.sign(n.x),ha();return}if(n.type==="change"){Xa(!yo),ha();return}const t=n.type==="desk"?["Thai • right mats","Foot • left chairs","Oil • private suites","Bath & sauna • suites"]:n.type==="private"?["Oil massage","Aromatherapy","Herbal compress","Head & shoulders"]:n.type==="thai"?["Traditional Thai","Back & shoulders","Leg massage"]:n.type==="foot"?["Foot massage","Reflexology"]:null;if(qn(),document.pointerLockElement===_n&&document.exitPointerLock(),!t){af(n,n.label);return}Jy.textContent=n.type==="desk"?"BAAN MALI  •  Treatment guide":n.label,xs.hidden=!0,ai.hidden=!1,Zy.forEach((e,i)=>{e.hidden=i>=t.length,e.textContent=t[i]||"",e.onclick=()=>{ai.hidden=!0,n.type==="desk"?Od=t[i]:af(n,t[i])}})}function af(n,t){const e=["bath","shower","sauna"].includes(n.type);wn={...n,name:t,wet:e,wasDressed:yo,saved:ut.clone(),view:St.rotation.clone(),angle:Qt.resident.rotation.y,start:Jt},He.add(Qt.resident),e&&Xa(!0),Rh.style.display="none",xs.hidden=!1,xs.textContent="Finish • "+t}xs.onclick=zd;document.querySelector("#spaClose").onclick=wh;function lf(n,t,e){const{arm:i,elbow:s}=n.limbs[t],r=t?1:-1,o=n.reach.clone();o.x*=r;const a=i.parent.worldToLocal(e).sub(i.position),l=s.position.length(),c=o.length(),h=Bt.clamp(a.length(),.14,l+c-.001);a.normalize();const u=(h*h+l*l-c*c)/(2*h),f=new U(r,-.3,0);f.addScaledVector(a,-f.dot(a)).normalize().multiplyScalar(Math.sqrt(Math.max(0,l*l-u*u))).addScaledVector(a,u),i.quaternion.setFromUnitVectors(s.position.clone().normalize(),f.clone().normalize()),s.quaternion.setFromUnitVectors(o.normalize(),a.multiplyScalar(h).sub(f).normalize().applyQuaternion(i.quaternion.clone().invert()))}function n_(){const n=Pd(ut),t=Mo;if(He.visible=ut.z<-42,!Ts(ut.x,ut.z))return;const e=wn;n.z<26.4&&yo&&Xa(!1);for(const{s:h,door:u}of Ud){const f=vr!==h&&Math.abs(n.z-26.8)<1.72&&Math.abs(n.x-h*2.08)<1.48;u.position.x=h*(f?3.86:2.08)}Rs.textContent=ne?"BAAN MALI  /  Return drink to use spa":e?"BAAN MALI  /  "+e.name:n.z<16?"BAAN MALI  /  SPA ↑":n.z<26.8?"BAAN MALI  /  "+Od:"SUITE 0"+(n.x>0?1:2)+(vr?"  •  Locked":""),Wn.visible=!1,Fe.position.set(ut.x,n.y+.92,ut.z),Fe.color.set(16768942),Fe.intensity=4,Vi.forEach((h,u)=>{h.position.copy(Vr(u%2?3.45:-3.45,t+2.79,[19.4,22.5,29.8,34][u])),h.color.set(16760952),h.intensity=9}),Gt.intensity=0;for(const{s:h,water:u,rain:f}of Ah)if(u.position.y=t+.51+.008*Math.sin(Jt*2.7),f.visible=e?.type==="shower"&&Math.sign(e.x)===h,f.visible){for(let d=0;d<f.count;d++)ye.position.set(h*4.95+.213*Math.sin(d*23),t+2.45-(Jt*3.72+d*.357)%2.35,35.83+.211*Math.cos(d*3.45)),ye.scale.set(.009,.15,.009),ye.updateMatrix(),f.setMatrixAt(d,ye.matrix);f.instanceMatrix.needsUpdate=!0,f.frustumCulled=!1}for(let h=0;h<qr.length;h++){const u=qr[h];if(u.idleNPC(Jt+h),h>=3){const f=h===3;if(u.resident.visible=n.z<26.7&&(!e||(f?e.type!=="foot":e.type!=="thai")),!u.resident.visible)continue;const d=u.resident;if(u.footShadow&&(u.footShadow.visible=!1),f){d.position.set(5.19,t-.24,18.31),d.rotation.set(0,-Math.PI/2,0),u.sitPose();for(const M of u.limbs)M.knee.rotation.x=.31,M.hip.rotation.x=-1.56}else d.position.set(-5.52,t+.564,20.34),d.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ");for(let M=0;M<2;M++){const v=.073*Math.cos(Jt*2+M);lf(qr[h-2],M,f?Vr(4.13+v,t+.74,18.31+.08*(M?1:-1)):d.localToWorld(new U(M?.08:-.08,1.23+v,-.14)))}continue}if(h){if(u.resident.visible=n.z<26.7,u.resident.position.set(h===1?3.23:-4.17,t+(h===1?-.47:0),h===1?18.31:20.88),u.resident.rotation.set(0,h===1?Math.PI/2:-Math.PI/2,0),u.walkPose(0,0),h===1&&u.sitPose(),u.footShadow&&(u.footShadow.visible=!1),h===2){u.resident.position.y=t-.42;for(const f of u.limbs)f.hip.rotation.x=-.92,f.knee.rotation.x=2.18}for(const[f,d]of u.limbs.entries())d.arm.rotation.z=f?-1.36:1.36,d.elbow.rotation.z=f?-.112:.112}}if(!e)return;const{type:i,name:s}=e,r=Math.sign(e.x),o=e.z,a=Jt-e.start;e.wet&&Fd.forEach((h,u)=>{const f=(a*.34+u*.179)%1;h.visible=!0,h.position.set(r*((i==="bath"?4.59:i==="sauna"?2.3:4.94)+.27*Math.sin(u*4+a)),t+(i==="bath"?.52:i==="sauna"?.89:.08)+f*1.22,i==="sauna"?34.37:i==="bath"?32.94:35.81),h.scale.setScalar(.27+.69*f),h.material.opacity=.12*Math.sin(f*Math.PI)});const l=Qt.resident;l.visible=!0,Qt.footShadow.visible=!1,Qt.walkPose(0,0);const c=(h,u,f,d,M,v)=>{St.position.copy(Vr(h,t+u,f)),St.lookAt(Vr(d,t+M,v))};if(i==="shower"){l.position.set(r*4.95,t+.03,35.83),l.rotation.set(0,Math.PI,0);for(const h of Qt.limbs)h.arm.rotation.x=-1.5+.25*Math.sin(a*2),h.elbow.rotation.x=-1.23;c(r*4.47,1.73,33.65,r*4.95,1.15,35.82)}else if(i==="bath"||i==="sauna"){const h=i==="bath";if(Qt.sitPose(),l.position.set(r*(h?5.26:1.44),t+(h?-.69:-.44),h?32.94:35.79),l.rotation.set(0,h?-r*Math.PI/2:Math.PI,0),h){for(const u of Qt.limbs)u.knee.rotation.x=.35,u.hip.rotation.x=-1.73;c(r*3.14,1.91,34.15,r*4.9,.65,32.94)}else c(r*1.27,1.77,33.95,r*1.39,.78,35.67)}else{const h=i==="foot",u=i==="private",f=qr[h?1:2];if(f.resident.visible=!0,f.walkPose(0,0),h){f.sitPose(),l.position.set(5.19,t-.21,o),l.rotation.set(0,-Math.PI/2,0),Qt.sitPose();for(const d of Qt.limbs)d.knee.rotation.x=.29,d.hip.rotation.x=-1.55;f.resident.position.set(3.23,t-.47,o),c(3.25,1.74,o-1.56,4.33,.91,o)}else{const d=u?.89:.428,M=s.includes("Leg")?-.46:s.includes("Head")?.55:.23;if(l.position.set(u?r*4.72:-5.52,t+d+.142,u?28.65:o),l.rotation.set(Math.PI/2,u?0:Math.PI/2,0,"YXZ"),f.resident.position.set(u?r*4.23:-4.57+M,t+(u?0:-.42),u?29.6+M:o+.49),f.resident.rotation.set(0,u?r*Math.PI/2:Math.PI,0),!u)for(const v of f.limbs)v.hip.rotation.x=-.92,v.knee.rotation.x=2.18;u?c(r*3.26,2.26,28.12,r*4.6,1.11,29.6):c(-2.78,1.88,o-.86,-4.55,.86,o)}for(let d=0;d<2;d++){const M=s.includes("Oil")?1.5:s.includes("Aroma")?1.13:s.includes("Herbal")?1.94:s.includes("Reflex")?4.1:2.85,v=Math.sin(a*M+d*(s.includes("Thai")?.28:2.4)),x=h?.09:s.includes("Leg")?.53:s.includes("Head")?1.51:1.2,m=new U((d?1:-1)*.086,x+.095*v,h?.08:-.139-.02*v);s==="Herbal compress"&&d===0&&(Ra.visible=!0,m.z-=.09,Ra.position.copy(He.worldToLocal(l.localToWorld(m.clone())))),lf(f,d,h?Vr(4.13+.06*v,t+.74,o+(d?1:-1)*.09):l.localToWorld(m))}}}const Bd=document.querySelector("#pad"),Eh=document.querySelector("i"),Ms=new at,yi=new Set;let co=-1,ho=-1,Fc=0,Oc=0;const ut=new U,zc=document.querySelector("#viewMode"),cf=document.querySelector("#jump"),ys=document.querySelector("#sprint");let Qt,Qn=!1,Ge=0,Hn=0,Xr=3.05,Th=-1;const $r=document.querySelector("#seat"),Rh=document.querySelector("#actions");let ue=null;const hf=new U,uf=new mn;function kd(){if(Ge||Hn)return null;let n=null,t=1/0;for(const e of Ri){const i=e.x-ut.x,s=e.z-ut.z,r=i*i+s*s;r>e.range*e.range||r>=t||!e.yard&&!e.lounge&&e.sofa&&s*Math.cos(e.yaw)>0||!e.nova&&!e.sofa&&i*Math.sin(e.yaw)<0||(t=r,n=e)}return n}const _o=new Bf;_o.background=new Lt(464152);const zn=new ph(-1,1,1,-1,.01,5);zn.position.y=2;zn.up.set(0,0,-1);zn.lookAt(0,0,0);const Vd=new Ba(16774109,5.2,5);Vd.position.set(-.28,1.45,-.24);const Hd=new jf(14282495,1.1);Hd.position.set(1,2,.45);_o.add(Vd,Hd,new Xf(16775922,11714244,1.34));const _i=new Ie;_o.add(_i);const i_=new Zt({color:15121272}),Bc=pt(_i,new Tn(.006,.014,.97,16),i_,-.53,.052,0);Bc.rotation.z=-Math.PI/2;const Gd=pt(_i,Me,new ie({color:7458798}),-.039,.052,0);Gd.scale.set(.012,.013,.012);const Wd=Ic(_i,[new U(0,.043,0),new U(1,.043,0)],new Om({color:16775646,dashSize:.024,gapSize:.015}));Wd.computeLineDistances();const qd=pt(_i,new Rn(Je,.0017,6,32),Md,0,.043,0);qd.rotation.x=Math.PI/2;const Xd=document.querySelector("#snooker"),Ch=document.querySelector("#playCue"),ja=document.querySelector("#power"),jd=document.querySelector("#strike"),s_=document.querySelector("#score"),r_=document.querySelector("#notice");let We=null,ei=0,xr=-1;function Kd(){const n=Jn(ut.x,ut.z);if(!n?.table||ne||ue||Ge||Hn)return null;const t=Math.max(0,Math.abs(Math.abs(ut.x)-9.75)-1.18),e=Math.max(0,Math.abs(ut.z-n.z)-.67);return Math.hypot(t,e)<.87?n.table:null}function Yd(){if(!Gn||We)return;const n=Kd();n&&(qn(),document.pointerLockElement===_n&&document.exitPointerLock(),We=n,n.saved=n.root.position.clone(),_o.add(n.root),n.root.position.set(0,0,0),n.root.rotation.y=0,ei=-.03,ja.value="65",document.body.classList.add("atTable"),Xd.hidden=!1,Rs.style.display="none",Ka())}function Jd(){if(!We)return;const n=We;n.venue.front.add(n.root),n.root.position.copy(n.saved),n.root.rotation.y=Math.PI/2,We=null,xr=-1,qn(),document.body.classList.remove("atTable"),Xd.hidden=!0,Rs.style.display=""}function Ka(){const n=We;s_.textContent="Score "+n.score+"   ·   Shots "+n.shots+"   ·   "+(n.target===8?"Finished":"On "+(n.target?Ay[n.target]:"any colour")),r_.textContent=n.rolling?"Balls in motion":n.message,jd.disabled=n.rolling||n.target===8}function Zd(){const n=We;if(!n||n.rolling||n.target===8)return;const t=.16+Number(ja.value)*.037;Object.assign(n,{first:0,pots:[],rolling:!0,remainder:0}),n.shots++,n.balls[0].vx=Math.cos(ei)*t,n.balls[0].vz=Math.sin(ei)*t,Ka()}function o_(){const n=We;if(n){for(const t of n.balls)Object.assign(t,{x:t.hx,z:t.hz,vx:0,vz:0,out:!1});Object.assign(n,{target:1,score:0,shots:0,rolling:!1,message:"Drag to aim"}),ei=-.03,_d(n),Ka()}}document.querySelector("#ccw").onclick=()=>{ei-=.004};document.querySelector("#cw").onclick=()=>{ei+=.004};ge&&(Ch.textContent="Play snooker");Ch.onclick=Yd;jd.onclick=Zd;document.querySelector("#rack").onclick=o_;document.querySelector("#leaveCue").onclick=Jd;function Qd(n){if(!We||We.rolling)return;const t=nn?n.clientY:n.clientX,e=nn?innerWidth-n.clientX:n.clientY,i=nn?innerHeight:innerWidth,s=nn?innerWidth:innerHeight,r=We.balls[0],o=(2*t/i-1)*zn.right-r.x,a=(2*e/s-1)*zn.top-r.z;Math.hypot(o,a)>.012&&(ei=Math.atan2(a,o))}function a_(n){const t=We,e=nn?innerHeight:innerWidth,i=nn?innerWidth:innerHeight,s=Math.max(2.48*i/e,1.35*i/Math.max(100,i-112));if(zn.top=s/2,zn.bottom=-s/2,zn.right=s*e/i/2,zn.left=-zn.right,zn.updateProjectionMatrix(),t.rolling){for(t.remainder+=n;t.rolling&&t.remainder>=1/300;)Uy(t,1/300),t.remainder-=1/300;_d(t),t.rolling||Ka()}if(_i.visible=!t.rolling&&t.target!==8,_i.visible){Bc.position.x=-.533-Number(ja.value)*.0012,Gd.position.x=Bc.position.x+.49;const r=t.balls[0],o=Math.cos(ei),a=Math.sin(ei);_i.position.set(r.x,0,r.z),_i.rotation.y=-ei;let l=Math.min((gr-Je-Math.sign(o)*r.x)/Math.abs(o),(wi-Je-Math.sign(a)*r.z)/Math.abs(a));for(const c of t.balls){if(c===r||c.out)continue;const h=c.x-r.x,u=c.z-r.z,f=h*o+u*a,d=h*a-u*o;f>0&&Math.abs(d)<2*Je&&(l=Math.min(l,f-Math.sqrt(4*Je*Je-d*d)))}Wd.scale.x=qd.position.x=Math.max(.001,l)}Qe.render(_o,zn)}const $d=document.querySelector("#drinks"),ua=document.querySelector("#grab"),tp=document.querySelector("#cycleDrink"),kc=document.querySelector("#putBack"),Ye=new Ie;we.add(Ye);let ne=null,Bn=[],_s=null,hn=0,ta=null;function uo(){const n=Jn(ut.x,ut.z);if(ta!==n){if(ta)for(const s of ta.servings)s.item.visible=s===ne,s.base.visible=!1;ta=n}if(Bn=[],n)for(const s of n.servings){const r=Math.hypot(ut.x-s.x,ut.z-s.z);s.base.visible=r<7,s.item.visible=s===ne||r<7,r<1.56&&!Ge&&!Hn&&(s.dist=r,Bn.push(s))}Bn.sort((s,r)=>s.dist-r.dist),Bn.includes(_s)||(_s=null);const t=ne||_s||Bn[0];if($d.hidden=!t,!t)return;const e=Es[t.id][0],i=(ne?hn?"Drinking…":ne.remaining?"Drink · "+e+"  "+ne.remaining+"/3":"Empty · "+e:"Pick up · "+e)+(ge?"":" [G]");ua.textContent!==i&&(ua.textContent=i),ua.disabled=!!ne&&(!ne.remaining||!!hn),tp.hidden=!!ne||Bn.length<2,kc.hidden=!ne,kc.disabled=!!hn}function ep(){if(!(!Gn||We||hn)){if(ne)ne.remaining&&(hn=1.48);else{if(uo(),ne=_s||Bn[0],!ne)return;ne.item.visible=!1,Ye.add(ne.item),ne.item.visible=!0,ne.item.position.set(0,0,0),_s=null,sp(0)}uo(),ne&&(ne.item.visible=!0)}}function np(){if(!ne||hn||We)return;const n=ne;n.base.parent.add(n.item),n.item.position.copy(n.base.position),n.item.position.y+=.004,n.item.rotation.set(0,0,0),n.remaining=3,n.item.children[lo[n.id].liquid].scale.y=1,n.item.children[lo[n.id].liquid].visible=!0;const{arm:t,elbow:e}=Qt.limbs[0];t.rotation.set(0,0,1.37),e.rotation.set(0,0,.112),n.item.visible=n.base.visible,ne=null,Ye.visible=!1,uo()}function ip(){!ne&&Bn.length>1&&(_s=Bn[(Bn.indexOf(_s||Bn[0])+1)%Bn.length],uo())}ua.onclick=ep;tp.onclick=ip;kc.onclick=np;function sp(n){if(!ne)return;const t=Es[ne.id][6],e=bd[t],i=hn;hn=Math.max(0,hn-n),i>.58&&hn<=.58&&ne.remaining--;const s=Bt.smoothstep,r=s(1.48-hn,0,.55)*s(hn,0,.5),o=ne.item.children[lo[ne.id].liquid];o.scale.y=Bt.damp(o.scale.y,ne.remaining/3,12,n),o.visible=o.scale.y>.018,Ye.visible=!0,ne.item.visible=!0;const{resident:a,limbs:l}=Qt,c=-r*(t>=3?1.08:1.4),h=e*.38;if(Qn||!a.visible){Ye.position.set(.176-.15*r,-.236+(.17-e*Math.cos(c*.82))*r-.04*Math.sin(r*Math.PI),-.39+(.267-e*Math.sin(-c*.82))*r),Ye.position.applyQuaternion(St.quaternion).add(St.position),Ye.quaternion.copy(St.quaternion),Ye.rotateX(-c*.82),Ye.rotateY(-.25*(1-r));return}const{arm:u,elbow:f}=l[0],d=u.parent,M=new U(-.26,ue?1.27:1.136,.315),v=new U(-.01,1.558,.114);M.lerp(v.add(new U(0,-e*Math.cos(c),-e*Math.sin(c))),r);const m=M.clone().add(new U(-.024,h*Math.cos(c),h*Math.sin(c))).sub(u.position),y=m.length(),b=f.position.length(),_=.338;m.normalize();const w=(b*b+y*y-_*_)/(2*y),A=new U(-.65,-1,0);A.addScaledVector(m,-m.dot(A)).normalize();const P=A.multiplyScalar(Math.sqrt(Math.max(0,b*b-w*w))).addScaledVector(m,w);u.quaternion.setFromUnitVectors(f.position.clone().normalize(),P.clone().normalize());const R=m.multiplyScalar(y).sub(P).normalize().applyQuaternion(u.quaternion.clone().invert());f.quaternion.setFromUnitVectors(new U(-1,0,0),R),Ye.position.copy(M).add(d.position).multiply(a.scale).applyQuaternion(a.quaternion).add(a.position),Ye.quaternion.copy(a.quaternion),Ye.rotateX(c),Ye.rotateY(.36)}function rp(){uo(),Ch.hidden=!Kd();const n=ue||kd();if($r.hidden=!n,!n)return;const t=(ue?"Stand up":n.sofa?"Sit on sofa":"Sit on chair")+(ge?"":"  [E]");$r.textContent!==t&&($r.textContent=t)}function op(){if(Gn){if(ue)ue=null,ut.copy(hf),St.rotation.copy(uf),Qt.resident.rotation.y=St.rotation.y+Math.PI;else{const n=kd();if(!n)return;hf.copy(ut),uf.copy(St.rotation),ue=n,Xr=3.05,ut.set(n.x,n.top+1.6-.88,n.z),Qt.resident.rotation.y=n.yaw,St.rotation.set(Qn?-.08:-.22,n.yaw+(Qn?Math.PI:n.sofa?-.72:n.angle),0,"YXZ")}Rh.style.display=ue?"none":"",qn(),rp(),Si(0,0,0)}}$r.onclick=()=>{$r.blur(),op()};function ap(){sn&&Ya(),Gn&&(Qn=!Qn,ue&&(St.rotation.y=ue.yaw+(Qn?Math.PI:ue.sofa?-.72:ue.angle)),zc.textContent=Qn?"Third person":"First person",St.rotation.x=Bt.clamp(St.rotation.x,-1.1,Qn?1.3:.34),Si(0,0,0))}function lp(){Gn&&!wn&&ai.hidden&&!ue&&Ge===0&&Hn===0&&(Hn=4.85)}zc.onclick=()=>{zc.blur(),ap()};cf.onclick=()=>{cf.blur(),lp()};ys.onpointerdown=n=>{Gn&&(ys.setPointerCapture(n.pointerId),Th=n.pointerId,ys.classList.add("active"))};function cp(){Th=-1,ys.classList.remove("active")}ys.onlostpointercapture=ys.onpointercancel=ys.onpointerup=cp;const Hr=new U,Qs=new U;function Si(n,t,e){Cs&&_p(Cs);const{resident:i,walkPose:s,idleNPC:r,footShadow:o}=Qt,a=Math.hypot(t,e),l=a/Math.max(.001,n);if(a>1e-5){const h=Math.atan2(t,e)-i.rotation.y;i.rotation.y+=Math.atan2(Math.sin(h),Math.cos(h))*(1-Math.exp(-18*n))}if((Hn||Ge)&&(Ge+=n*(Hn-7.5*n),Hn-=15*n,Ge<=0&&(Hn=Ge=0)),i.position.set(ut.x,ut.y-1.6+Ge,ut.z),o.position.y=.009-Ge/i.scale.y,o.material.opacity=.81-.39*Ge,o.visible=!ue,ue?Qt.sitPose():s(a,l,Ge),r(Jt),Qn){i.visible=!1,St.position.copy(ut),St.position.y+=Ge;return}Qs.copy(ut),Qs.y+=Ge*.68-.42,Hr.set(0,0,1).applyQuaternion(St.quaternion);let c=3.05;for(let h=.12;h<=3.12;h+=.1){const u=Qs.x+Hr.x*h,f=Qs.y+Hr.y*h,d=Qs.z+Hr.z*h;if(ue?.yard){if(Math.abs(d-4)>3.68||u<14||f<.56||f>3.8){c=Math.max(0,h-.12);break}continue}if(ue?.nova){if(Math.hypot(u-45,d-ee[7].z-Un)<4.25||f>me+5.5){c=Math.max(0,h-.12);break}continue}if(ue&&ue.top<0){if(Math.abs(d-Jn(ue.x,ue.z).z)>3.45||u<22||u>32.4||f>me+3.8){c=Math.max(0,h-.12);break}continue}if(ue){if(Math.abs(u)>13.6||Math.abs(d-Jn(ue.x,ue.z).z)>3.55||f<.65||f>3.05){c=Math.max(0,h-.12);break}continue}if(ut.x>14.5&&Jn(ut.x,ut.z)?.yard&&f<.52){c=Math.max(0,h-.13);break}if(u>13.55&&Jn(u,d)?.underground){const M=u-5,v=Jn(u,d)?.casino&&M>28.5?me+5.58:M<17?wa(M)+2.77:me+3.87;if(!da(u,d)||f<(Jn(u,d)?.casino&&M>=17?me:wa(M))+.16||f>v){c=Math.max(0,h-.17);break}continue}if(Ts(u,d)||Ts(ut.x,ut.z)){const M=Nd(u-wr);if(!da(u,d)||f>M+3.34||f<M+.1){c=Math.max(0,h-.12);break}continue}if(d>9.8||d<-73.8||f<ut.y-1.28||Math.abs(u)>4.55&&(f>3.02||!da(u,d))){c=Math.max(0,h-.16);break}}Xr=Math.min(c,Bt.damp(Xr,c,9,n)),i.visible=Xr>.76,St.position.copy(Qs).addScaledVector(Hr,Xr)}St.rotation.order="YXZ";function qn(){cp(),yi.clear(),ho=co=-1,Ms.set(0,0),Eh.style.transform=""}function hp(){qn(),ut.set(.25,1.61,6.78),St.position.copy(ut),St.rotation.set(-.16,.064,0,"YXZ"),Ge=Hn=0,Qt&&(Qt.resident.rotation.y=Math.PI+.064,Si(0,0,0))}hp();const _n=Qe.domElement,l_=document.querySelector("footer");let Ca=!_n.requestPointerLock;function Ph(){const n=document.pointerLockElement===_n?"Mouse to look　 /　 Esc to release":Ca?"Drag to look":"Click to enable mouse look";l_.textContent="WASD to walk　 /　 "+n+"　 /　 Shift to run　 /　 Space to jump　 /　 V for view"}function up(n,t,e){sn||wn||!ai.hidden||(St.rotation.y-=n*e,St.rotation.x=Bt.clamp(St.rotation.x-t*e,-1.3,Qn?1.3:.34))}function Vc(){Ca=!0,Ph()}document.addEventListener("pointerlockchange",()=>{qn(),Ph()});document.addEventListener("pointerlockerror",Vc);document.addEventListener("mousemove",n=>{document.pointerLockElement===_n&&up(n.movementX,n.movementY,.0023)});Ph();vh();window.onresize=vh;if(ge){let n=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),i()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const i=()=>requestAnimationFrame(vh);document.addEventListener("fullscreenchange",n),document.addEventListener("webkitfullscreenchange",n),t?.addEventListener?.("change",i),window.visualViewport?.addEventListener("resize",i),e()}window.onblur=()=>{qn(),document.pointerLockElement===_n&&document.exitPointerLock()};const c_=document.querySelector("#novaReels"),h_=[0,1,2].map(n=>document.querySelector("#reel"+n));function fp(n){h_.forEach((t,e)=>{t.textContent="♦♣♥♠7"[n[e]],t.style.color=["#a30d26","#1d3155","#b51d35","#132544","#ae5511"][n[e]],t.animate?.([{transform:"translateY(-12%)",filter:"blur(7px)"},{transform:"translateY(5%)",offset:.8},{transform:"none",filter:"none"}],240+125*e)})}const fo=document.querySelector("#pitPlay"),dp=document.querySelector("#casinoUI"),Pa=document.querySelector("#pitResult"),u_=document.querySelector("#balance"),pp=document.querySelector("#betA"),Hc=document.querySelector("#betB");let Mr=200,Oe=-1,po=[],yn=[],$s=[],ar=0;const ff=[["Red","Black"],["Deal"],["Spin"],["Player","Banker"],["Higher","Lower"],["Deal"],["Seven","Other"],["Spin"]],sr=n=>n%13+1,xi=n=>"A23456789TJQK"[n%13]+"♠♥♦♣"[Math.floor(n/13)],On=()=>po.splice(Math.floor(Math.random()*po.length),1)[0],ls=n=>Math.floor(Math.random()*n);function tr(n){let t=n.reduce((e,i)=>e+Math.min(10,sr(i)),0);return t<=11&&n.some(e=>sr(e)===1)&&(t+=10),t}function fa(n,t=""){pp.textContent=n,Hc.hidden=!t,Hc.textContent=t,u_.textContent=Mr+" chips  •  Free play"}function Ih(){if(Mr<10){fa("Refill 200 free chips");return}Oe===4?(ar=On(),fa("Higher than "+xi(ar),"Lower than "+xi(ar))):fa(ff[Oe][0],ff[Oe][1])}function zi(n,t){Mr+=t,Pa.textContent=n+"  ·  "+(t>0?"+"+t:t===0?"Push":t),yn=[],Ih()}function mp(n){if(Oe<0)return;if(Mr<10){Mr=200,Pa.textContent="Free refill",Ih();return}const t=(e,i)=>zi(e,i?10:-10);if(yn.length||(po=Array.from({length:52},(e,i)=>i)),Oe===0){const e=ls(37),i=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(e);t(e+(e?i?" Red":" Black":" Green"),e!==0&&i!==n)}else if(Oe===1){if(yn.length?n||yn.push(On()):(yn=[On(),On()],$s=[On(),On()]),!n&&tr(yn)<21){Pa.textContent=yn.map(xi).join(" ")+" ("+tr(yn)+")  •  Dealer "+xi($s[0]),fa("Hit","Stand");return}for(;tr($s)<17&&tr(yn)<=21;)$s.push(On());const e=tr(yn),i=tr($s);zi(yn.map(xi).join(" ")+" ("+e+") vs "+$s.map(xi).join(" ")+" ("+i+")",e>21?-10:i>21?10:10*Math.sign(e-i))}else if(Oe===2){const e=[ls(5),ls(5),ls(5)];fp(e),zi(e.map(i=>"♦♣♥♠7"[i]).join("   "),[0,70,5,-10][new Set(e).size])}else if(Oe===3){const e=()=>{const r=sr(On());return r<10?r:0};let i=(e()+e())%10,s=(e()+e())%10;if(Math.max(i,s)<8){const r=i<=5?e():-1;r>=0&&(i=(i+r)%10),(r<0?s<=5:s<=2||s===3&&r!==8||s===4&&r>=2&&r<=7||s===5&&r>=4&&r<=7||s===6&&r>=6&&r<=7)&&(s=(s+e())%10)}zi("Player "+i+"  /  Banker "+s,10*Math.sign(i-s)*(n?-1:1))}else if(Oe===4){po.splice(ar,1);const e=On();zi(xi(ar)+" → "+xi(e),10*Math.sign(sr(e)-sr(ar))*(n?-1:1))}else if(Oe===5){const e=[On(),On(),On()],i=e.map(sr).sort((o,a)=>o-a),s=e.every(o=>Math.floor(o/13)===Math.floor(e[0]/13)),r=new Set(i).size===3&&(i[2]-i[0]===2||i.join()==="1,12,13");zi(e.map(xi).join("  "),r&&s?400:i[0]===i[2]?300:r?60:s?30:new Set(i).size===2?10:-10)}else if(Oe===6){const e=ls(6)+1,i=ls(6)+1;zi(e+" + "+i+" = "+(e+i),e+i===7?n?-10:50:n?2:-10)}else{const e=[0,5,0,10,0,15,0,50][ls(8)];zi("Wheel landed on "+e,e-10)}}function Uh(){if(ut.x<22.2||ue||Ge)return;const n=t=>Math.hypot(ut.x-5-t.d,ut.z-ee[7].z-t.x)<2.45;return Ea.find(n)||_h.find(n)}function gp(){const n=Uh();!n||Oe>=0||(qn(),document.pointerLockElement===_n&&document.exitPointerLock(),Oe=n.i,c_.hidden=Oe!==2,Oe===2&&fp([4,4,4]),dp.hidden=!1,fo.hidden=!0,document.querySelector("#pitName").textContent=n.name,Pa.textContent=["Pick a colour • zero loses","Reach 21 without going over","Pair +5 • triple +70","Closest to nine wins","Ace low • ties push","Pair or better wins","Seven +50 • Other +2","Spin for up to 50 chips"][Oe],po=Array.from({length:52},(t,e)=>e),Ih())}function vp(){yn.length&&(Mr-=10),Oe=-1,yn=[],dp.hidden=!0,qn()}pp.onclick=()=>mp(!1);Hc.onclick=()=>mp(!0);fo.onclick=gp;document.querySelector("#pitExit").onclick=vp;window.onkeydown=n=>{if(wn||!ai.hidden){!n.repeat&&(n.code==="Escape"||n.code==="KeyE")&&wh();return}if(Gn&&Ts(ut.x,ut.z)&&n.code==="KeyE"&&!n.repeat){zd();return}if(Oe>=0){n.code==="Escape"&&vp();return}if(Gn&&n.code==="KeyP"&&!n.repeat&&Uh()){gp();return}if(!(!Gn||n.altKey||n.ctrlKey||n.metaKey)){if(We){if(n.code==="Escape")Jd();else{if(n.target===ja)return;n.code==="Space"&&n.target?.tagName!=="BUTTON"?(n.preventDefault(),n.repeat||Zd()):(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(ei+=n.code==="ArrowLeft"?-.004:.004)}return}if(n.code==="KeyG"||n.code==="KeyB"||n.code==="KeyR"){n.repeat||(n.code==="KeyG"?ep:n.code==="KeyB"?ip:np)();return}if(n.code==="KeyC"&&!n.repeat){Ya();return}if(n.code==="KeyP"){n.repeat||Yd();return}if(n.code==="KeyE"){n.repeat||op();return}if(n.code==="Space"){if(n.target?.tagName==="BUTTON"&&document.pointerLockElement!==_n)return;n.preventDefault(),n.repeat||lp()}else n.code==="KeyV"?n.repeat||ap():yi.add(n.code)}};window.onkeyup=n=>yi.delete(n.code);window.onpointerdown=n=>{if(!(wn||!ai.hidden)&&!(Oe>=0)){if(We){n.target===_n&&(xr=n.pointerId,_n.setPointerCapture(xr),Qd(n));return}if(Gn&&!n.target.closest("button")){if(n.pointerType==="mouse"&&n.target===_n&&!Ca){if(n.button!==0||document.pointerLockElement===_n)return;try{Promise.resolve(_n.requestPointerLock()).catch(Vc)}catch{Vc()}if(!Ca)return}Bd.contains(n.target)?ho=n.pointerId:(co=n.pointerId,Fc=n.clientX,Oc=n.clientY),n.target.setPointerCapture(n.pointerId)}}};window.onpointermove=n=>{if(We){n.pointerId===xr&&Qd(n);return}if(n.pointerId===co){const t=n.clientX-Fc,e=n.clientY-Oc;up(nn?e:t,nn?-t:e,.005),Fc=n.clientX,Oc=n.clientY}if(n.pointerId===ho){const t=Bd.getBoundingClientRect(),e=n.clientX-t.x-54,i=n.clientY-t.y-54;Ms.set(nn?i:e,nn?-e:i).divideScalar(42).clampLength(0,1),Eh.style.transform="translate("+Ms.x*42+"px,"+Ms.y*42+"px)"}};window.onpointercancel=window.onpointerup=n=>{n.pointerId===xr&&(xr=-1),n.pointerId===co&&(co=-1),n.pointerId===ho&&(ho=-1,Ms.set(0,0),Eh.style.transform="")};const Rs=document.createElement("div");Rs.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(Rs);function Jn(n,t){if(n>=33.1&&t<-3.7&&t>-31.3||n>=22.15&&t<-16.01&&t>-24)return ee[7];if(Math.abs(n)<4.3)return null;const e=Math.floor((8-t)/8);return ee[e*2+(n>0?1:0)]}async function df(n){const[t,e]=(await Aa.get(sd(1,"base")[n])).trim().split("."),i=Uint8Array.from(atob(t),w=>w.charCodeAt(0)),s=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(s).arrayBuffer()),o=new DataView(r.buffer),a=o.getUint32(0,!0),l=o.getUint32(4,!0);if(8+13*a+l*2!==r.length||a>65535)throw Error("Invalid NPC data");const c=new Ue,h=new Float32Array(a*3),u=new Float32Array(a*3),f=new Float32Array(a*2),d=new Float32Array(a*3),M=new Float32Array(a*3),v=(w,A)=>r[8+w*a+A]+256*r[8+(w+1)*a+A],x=(w,A)=>w>=2**(A-1)?w-2**A:w;for(let w=0;w<a;w++){const A=w*3;for(let T=0;T<3;T++)h[A+T]=x(v(2*T,w),16)/12e3,u[A+T]=x(r[8+(10+T)*a+w],8)/127;f[w*2]=v(6,w)/65535,f[w*2+1]=v(8,w)/65535;const P=h[A],R=h[A+1],p=h[A+2],g=Bt.smoothstep(R,1.43,1.53),S=Bt.smoothstep(R,1.02,1.4);d[A+1]=.005*S,d[A+2]=.006*S*(1-g),M[A]=g*(.12*p-.0072*P),M[A+2]=g*(-.12*P-.0072*p)}const m=new Uint16Array(l);let y=0;for(let w=0;w<l;w++){if(y=y+o.getUint16(8+a*13+w*2,!0)&65535,y>=a)throw Error("NPC triangle outside vertex range");m[w]=y}c.setIndex(new Re(m,1)),c.setAttribute("position",new Re(h,3)),c.setAttribute("normal",new Re(u,3)),c.setAttribute("uv",new Re(f,2)),c.morphTargetsRelative=!0,c.morphAttributes.position=[new Re(d,3),new Re(M,3)];const b=await new fh().loadAsync("data:image/webp;base64,"+e);b.colorSpace=ze;const _=new be(c,new fn({map:b,side:n?Ve:Ei,alphaTest:n?.42:0,roughness:.78,emissiveMap:b,emissive:7630968}));return _.receiveShadow=!0,_}function f_(n,t){const e=n.geometry.clone(),{position:i,uv:s,normal:r}=e.attributes,o=Bt.smoothstep;for(let a=0;a<i.count;a++){const l=i.getX(a),c=i.getY(a),h=i.getZ(a),u=o(c,1.485,1.545),f=Math.exp(-(((c-1.59)/.04)**2));i.setXYZ(a,l*(1+u*(.035+.09*f)),c-.012*u,h*(1-.052*u))}if(!t){let a=function(x,m,y){const b=f.length/3,_=24;m.forEach(([w,A,P,R,p],g)=>{for(let S=0;S<=_;S++){const T=S/_*Math.PI*2,L=Math.sin(T),I=Math.cos(T);if(f.push(x*A+R*L,w,P+p*I),M.push(L,0,I),d.push(y?.3+.04*L:.776+.02*L,y?.31+(w-l)*.8:.14+(w-.06)*.093),S<_&&g>0){const N=b+g*(_+1)+S;c.push(N-_-1,N-_,N,N-_,N+1,N)}}})};const l=.689,c=[],h=new Set,u=e.index.array;for(let x=0;x<u.length;x+=3){const m=[u[x],u[x+1],u[x+2]];if(m.every(y=>y<4500)){if(m.every(y=>i.getY(y)<.689))continue;for(const y of m)i.getY(y)<.689&&h.add(y)}c.push(...m)}for(const x of h)i.setY(x,.689);const f=Array.from(i.array),d=Array.from(s.array),M=Array.from(r.array),v=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const x of[-1,1])a(x,v,!1),a(x,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(c);for(const[x,m,y]of[["position",f,3],["uv",d,2],["normal",M,3]])e.setAttribute(x,new re(m,y));e.morphAttributes.position=e.morphAttributes.position.map(x=>{const m=new Float32Array(f.length);return m.set(x.array),new Re(m,3)})}return new be(e,n.material)}function d_(n,t){const e=new fn({color:15316848,metalness:.35,roughness:.38}),i=new fn({color:1475718,roughness:.63}),s=new fn({color:3153434,roughness:.63}),r=new fn({color:1384748});function o(h,u,f,d,M,v){const x=new be(u,f);return x.position.set(d,M,v),h.add(x),x}o(n,new Ii(.067,24,16),s,0,1.758,-.023).scale.set(1.06,.84,.96),o(n,new Rn(.048,.008,8,32),i,0,1.719,-.016).rotation.x=Math.PI/2;for(let h=0;h<6;h++){const u=o(n,new Rn(.059,.009,7,28),s,0,1.758,-.023);u.rotation.y=h*.53,u.scale.y=.84}for(const h of[-1,1])o(n,new Rn(.031,.0028,8,32),r,h*.037,1.619,.153).scale.y=.87,o(n,new Vn(.004,.004,.137),e,h*.071,1.622,.089).rotation.y=-h*.15;o(n,new Vn(.015,.003,.003),e,0,1.626,.155);const l=new go([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(h=>new U(...h)));o(t,new Sr(l,48,.013,8),r,0,0,0);const c=o(t,new Vn(.179,.143,.07),i,-.088,1.018,.146);o(c,new Vn(.18,.066,.012),i,0,.033,.041),o(c,new Vn(.033,.023,.012),e,0,.002,.052),c.rotation.z=.14}const un=[];function p_(){const e=new Uint16Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=2*Math.PI*(r/256-.5),a=Math.PI*(s/128-.5),l=(d,M,v,x)=>Math.exp(-(((o-d)/v)**2+((a-M)/x)**2)),c=l(-2.7,.19,.13,.53)*6,h=l(.25,.27,.14,.46)*5,u=l(1.98,.52,.32,.15)*7+l(-.9,.65,.4,.1)*4,f=[u+c+.14*h,u*.89+c*.14+h*.73,u*.8+.4*c+h,1];for(let d=0;d<4;d++)e[(s*256+r)*4+d]=tm.toHalfFloat(f[d])}const i=new _r(e,256,128,bn,Ps);return i.mapping=pa,i.needsUpdate=!0,i}const Gr=vo?p_():null;async function Bi(n,t=3,e=null){const[i,s,r]=(await $o(n,t)).split("."),o=Uint8Array.from(atob(i),b=>b.charCodeAt(0)),a=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),l=await new Response(a).arrayBuffer(),[c,h]=new Uint32Array(l,0,2);if(c>65535||8+c*21+h*2!==l.byteLength)throw Error("Invalid FBX part "+n);const u=new Uint8Array(l,8),f=new Ue;let d=0;function M(b,_,w,A=1,P=!1){const R=new w(c*_);for(let p=0;p<_;p++){const g=d*c;for(let S=0;S<c;S++){let T=u[g+S];w===Float32Array&&(T+=256*u[g+c+S],b==="position"&&T>=32768&&(T-=65536)),R[S*_+p]=T/A}d+=w===Float32Array?2:1}f.setAttribute(b,new Re(R,_,P))}M("position",3,Float32Array,16e3),M("uv",2,Float32Array,65535),M("normal",3,Int8Array,1,!0),M("skinIndex",4,Uint8Array),M("skinWeight",4,Uint8Array,1,!0),f.setIndex(new Re(new Uint16Array(l.slice(8+c*21)),1));const v=async b=>{const _=await new fh().loadAsync("data:image/webp;base64,"+b);return _.anisotropy=ge?2:4,_};if(t==="harpy"){const[b,_]=await Promise.all([v(s),v(r)]);b.colorSpace=ze;const w=new Ai(f,new fn({map:b,normalMap:_,normalScale:new at(.48,.48),side:Ve,roughness:.57,envMap:Gr,envMapIntensity:.54}));return w.name="harpy",w.receiveShadow=!0,w.frustumCulled=!1,w}if(t===9){const[b,_]=await Promise.all([v(s),v(r)]);b.colorSpace=_.colorSpace=ze;const w={Skin:{map:e[0].material.map,normalMap:e[0].material.normalMap,normalScale:new at(.5,.5)},Eyes:{map:e[1].material.map,roughness:.21},"Honey brown":{color:8737586},Ivory:{map:b,roughness:.39},Sand:{map:_,roughness:.72},Camel:{color:10844245,roughness:.32},Sash:{color:7357222},Brass:{color:16235878,metalness:.78,roughness:.23},Scarf:{color:15911835}};let A=0;const P=$f.groups.map(([p,g],S)=>(f.addGroup(A,g,S),A+=g,new fn({side:Ve,roughness:.55,envMap:Gr,envMapIntensity:.5,...w[p]})));if(A!==h)throw Error("Invalid Mira material groups");const R=new Ai(f,P);return R.name="mira",R.receiveShadow=!0,R.frustumCulled=!1,R}const x=await v(n==="body"?await $o(xh?"ultra":"skin"):s);x.colorSpace=ze;const m=n==="body"?new Dm({map:x,normalMap:await v(await $o("normal")),normalScale:new at(.85,.85),roughnessMap:await v(await $o("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:Gr,envMapIntensity:.86,side:Ve}):new fn({map:x,roughness:n==="eyes"?.24:.76,side:Ve});r&&(m.normalMap=await v(r),m.normalScale.setScalar(.55)),(n==="eyes"||n==="hair")&&(m.envMap=Gr,m.envMapIntensity=n==="eyes"?1.1:.35,m.roughness=n==="eyes"?.16:.42),n==="hair"&&(m.alphaTest=.37,m.alphaToCoverage=!0),t!==3&&(m.envMap=Gr,m.envMapIntensity=.43,m.roughness=.52,n==="kai"||n==="lin"?xp(m,t===6):n==="brown"||n==="hazel"?m.roughness=.16:(m.alphaTest=.32,m.color.set(t===5?4731178:6564150)));const y=new Ai(f,m);return y.name=n,y.receiveShadow=!0,y.frustumCulled=!1,y}function m_(n){return n.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",i=e?t.geometry.clone():t.geometry,s=t.material.clone();if(t.name==="hair"&&s.color.set(4597046),e){const o=i.attributes.position,a=new Float32Array(o.count),l=Bt.smoothstep;for(let c=0;c<o.count;c++){const h=Math.abs(o.getX(c)),u=o.getY(c),f=o.getZ(c),d=l(f,-.05,.09),M=1.334+d*(.076+.03*l(h,0,.078))-.075*l(h,.115,.18),v=Math.min(u-1.229,M-u,.184-h),x=Math.min(u-1.292,1.517-u,.013-Math.abs(h-.092-.019*l(u,1.32,1.5))),m=1.043+.033*l(h,.04,.175),y=.802+(.136+.044*d)*l(h,.032,.192),b=Math.min(m-u,u-y,.218-h);if(a[c]=Math.max(v,x,b),v>0&&f>.17){const _=l(v,0,.028);o.setZ(c,f+_*(.003-.84*Math.max(0,f-.246)))}u>1.505&&u<1.623&&o.setX(c,o.getX(c)*(1-.084*Math.sin((u-1.505)*Math.PI/.118)))}i.setAttribute("fabricDistance",new Re(a,1)),s.color.set(16769743),s.customProgramCacheKey=()=>"mali-swimwear-v1",s.onBeforeCompile=c=>{c.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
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
     `)}}const r=new Ai(i,s);return r.name=t.name,r.receiveShadow=!0,r.frustumCulled=!1,r})}const Gi=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function xp(n,t){n.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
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
  `)}}function Mp(n){const t=n.getAttribute("normal");n.deleteAttribute("normal"),n.computeVertexNormals();const e=n.getAttribute("normal"),i=new U;for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),i.lengthSq()<.5&&(i.fromBufferAttribute(t,s),i.lengthSq()<.5&&i.set(0,1,0),i.normalize(),e.setXYZ(s,i.x,i.y,i.z))}function yp(n){const e=new Uint8Array(262144);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(s*256+r)*4,a=(r*157+s*97+r*s*17)%113/113,l=n?(r+s)%8<4:(r>>2^s>>2)&1,c=n?r%64<3||s%64<3:(r+s)%128<3,h=Math.floor(180+l*38+a*30-(c?43:0));e[o]=e[o+1]=e[o+2]=h,e[o+3]=255}const i=new _r(e,256,256);return i.wrapS=i.wrapT=Ss,i.generateMipmaps=!0,i.minFilter=si,i.magFilter=Sn,i.needsUpdate=!0,i}function g_(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Bt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=s.getZ(a);const u=r(c,1.535,1.58)*(1-r(c,1.595,1.67));if(l*=1+.135*u,h+=.008*u*r(h,.01,.06),t.name==="parted"){const f=r(c,1.71,1.8);c+=f*(.03+.012*Math.cos(72*l)),l+=.026*f,h+=.021*f}if(t.name==="kai"){const f=r(c,.89,1.04)*(1-r(c,1.43,1.52))*(1-r(Math.abs(l),.17,.24));l*=1+.115*f,h*=1+.15*f;const d=r(c,.095,.2)*(1-r(c,.73,.92));if(l+=(l-Math.sign(l)*.082)*d*.17,h*=1+.15*d,c<.15){const M=1-r(c,.085,.15);l+=(l-Math.sign(l)*.082)*M*.17,h*=1+M*.095,c+=.012*M*r(c,.014,.045)}}s.setXYZ(a,l,c,h)}if(Mp(e),t.name==="parted"&&i.color.set(16768957),t.name==="kai"){i.color.set(16777215);const a=yp(!1);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"arin-woven-2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vCut;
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
    `)}}const o=new Ai(e,i);return o.name="arin-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function v_(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Bt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=s.getZ(a);const u=r(c,1.46,1.52)*(1-r(c,1.53,1.59));if(l*=1+.09*u,h+=u*.006*r(h,-.04,.01),t.name==="longhair"){const f=r(c,1.64,1.735);l-=.022*f,c+=.018*f;const d=1-r(h,-.115,-.06);c+=d*.055*(1-r(c,1.49,1.64)),h-=.018*d}if(t.name==="lin"){const f=r(c,.96,1.09)*(1-r(c,1.4,1.49))*(1-r(Math.abs(l),.13,.21));l*=1+.105*f,h+=.12*f*(h+.065);const d=r(c,.085,.19)*(1-r(c,.68,.92));l+=(l-Math.sign(l)*.082)*.24*d,h+=(h+.05)*.25*d;const M=1-r(c,.06,.13);l+=(l-Math.sign(l)*.082)*.135*M,h+=.012*M*r(h,-.025,.05)}s.setXYZ(a,l,c,h)}if(Mp(e),t.name==="longhair"&&i.color.set(16762018),t.name==="lin"){i.color.set(16777215);const a=yp(!0);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"nara-teal-twill-v2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vTailor;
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
    `)}}const o=new Ai(e,i);return o.name="nara-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function Yn(n,t,e=!1,i=!1,s=null){const r=new Ie,o=s?.profile??Sa[(s?.id??(i?4:e?3:t?2:1))-1];r.name=o.title,r.visible=!1,we.add(r);const a=[],l=new Ie;r.add(l);const c=new Cc,h=[];function u(R,p,g,S){const T=new Cc;return T.position.set(p,g,S),R.add(T),T}const f=[c];for(const R of[-1,1]){const p=u(c,R*.09,.94,0),g=u(p,0,-.42,0),S=u(g,0,-.42,0),T=u(c,R*.156,1.406,0),L=u(T,R*.064,-.25,-.025);h.push({hip:p,knee:g,ankle:S,arm:T,elbow:L}),f.push(p,g,S,T,L)}let d;if(e){for(const[R,p]of[-1,1].entries()){const{hip:g,knee:S,ankle:T,arm:L,elbow:I}=h[R];if(s){g.position.set(p*.082,...s.hip),S.position.set(0,...s.knee),T.position.set(0,...s.foot),L.position.set(p*s.shoulder[0],s.shoulder[1],s.shoulder[2]),I.position.set(p*s.elbow[0],0,s.elbow[1]);continue}g.position.set(p*.055,.961,-.003),S.position.set(p*.061,-.46,.015),T.position.set(p*.011,-.395,-.019),L.position.set(p*.162,1.404,.02),I.position.set(p*.143,-.21,-.008)}d=u(c,0,...s?s.neck:[1.5,.008]),f.push(d)}function M(R){const p=R.geometry,g=p.attributes.position,S=new Uint16Array(g.count*4),T=new Float32Array(g.count*4),L=Bt.smoothstep;for(let N=0;N<g.count;N++){const O=g.getX(N),W=g.getY(N),k=4*N,Z=O<0?1:6,tt=L(Math.abs(O),.149,.172)*L(W,t?.72:.65,t?.748:.72)*(1-L(W,1.32,1.47)),lt=(1-tt)*(1-L(W,.83,1.03))*L(Math.abs(O),0,.05),bt=1-L(W,.45,.58),It=1-L(W,.065,.15),kt=1-L(W,1.1,1.21);S[k+1]=Z,S[k+2]=Z+1,S[k+3]=Z+2,T[k]=1-lt,T[k+1]=lt*(1-bt),T[k+2]=lt*(bt-It),T[k+3]=lt*It,tt>0&&(S[k+2]=Z+3,S[k+3]=Z+4,T[k]=1-tt-lt,T[k+2]=tt*(1-kt),T[k+3]=tt*kt)}p.setAttribute("skinIndex",new Re(S,4)),p.setAttribute("skinWeight",new Re(T,4));const I=new Ai(p,R.material);return I.add(c),I.bind(new Ma(f)),I.receiveShadow=!0,I.frustumCulled=!1,I}const v={phase:0,speed:0,pause:o.pause,goal:new U(o.goal[0],0,o.goal[1]),pace:1.04,blocked:0};function x(){const R=r.position,p=v.goal;do p.set((Math.random()-.5)*7.3,0,Bt.clamp(R.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(p.x-R.x,p.z-R.z)<4);v.pace=(t?.77:.86)+Math.random()*.4}function m(R,p,g=0){const S=s?.id===7?Bt.smoothstep(p,2.4,5):0,T=s?.id===7?1.48+.92*S:t?.99:1.08;v.phase=(v.phase+R/T)%1;const L=Bt.smoothstep(p,0,.79),I=Math.sin(v.phase*Math.PI*2),N=L*(.012+.037*(1-I*I));c.position.set(.021*I*L,-N,0);for(let O=0;O<2;O++){const{hip:W,knee:k,ankle:Z,arm:tt,elbow:lt}=h[O],bt=(v.phase+O*.5)%1,It=Math.max(0,bt*2-1),kt=L*Math.min(.405,T*.25)*(bt<.5?1-4*bt:-Math.cos(Math.PI*It)),Vt=L*(.096+.085*S)*Math.sin(Math.PI*It)**2,K=.84-N-Vt,J=Math.acos(Math.min(1,Math.hypot(K,kt)/.84));W.rotation.x=-Math.atan2(kt,K)-J,k.rotation.x=2*J,Z.rotation.x=-W.rotation.x-k.rotation.x,tt.rotation.x=kt*.94,lt.rotation.x=-L*.13-kt*.23-S*.55,g>0&&(W.rotation.x-=g*(O?.34:.67),k.rotation.x+=g*.8,tt.rotation.x+=g*(O?-.4:.4))}l.position.copy(c.position)}function y(){c.position.set(0,0,0);for(const{hip:R,knee:p,ankle:g,arm:S,elbow:T}of h)R.rotation.x=-1.52,p.rotation.x=1.66,g.rotation.x=-.14,S.rotation.x=-.32,T.rotation.x=-.91}function b(R){if(!r.visible)return;const p=r.position,g=v,S=g.goal,T=S.x-p.x,L=S.z-p.z,I=Math.hypot(T,L);if(g.pause>0){g.pause-=R,g.pause<=0&&I<.35&&x(),m(0,0);return}if(I<.05){g.pause=1+Math.random()*3,g.speed=0,m(0,0);return}const N=ut.x-p.x,O=ut.z-p.z,W=(N*T+O*L)/I,k=(N*L-O*T)/I;let Z=Math.atan2(T,L);if(W>0&&W<1.75&&Math.abs(k)<.98){const J=Math.abs(p.x)>2.9?-Math.sign(p.x*L||1):k>=0?-1:1;Z+=J*1.29*(1-Math.abs(k))*(1-W/2.4)}for(const J of un){if(J.resident===r)continue;const mt=J.resident.position,Nt=mt.x-p.x,At=mt.z-p.z,te=(Nt*T+At*L)/I,Be=(Nt*L-At*T)/I;te>0&&te<2&&Math.abs(Be)<.94&&(Z+=(Be>.04?-1:1)*1.38*(1-Math.abs(Be))*(1-te/2.5))}const tt=Z-r.rotation.y,lt=Math.atan2(Math.sin(tt),Math.cos(tt));r.rotation.y+=Bt.clamp(lt,-R*3.3,R*3.3);const bt=Math.min(g.pace,I*2.6)*Math.max(0,Math.cos(lt));g.speed+=Bt.clamp(bt-g.speed,-R*3,R*1.8);const It=Bt.clamp(p.x+Math.sin(r.rotation.y)*R*g.speed,-3.88,3.88),kt=Bt.clamp(p.z+Math.cos(r.rotation.y)*R*g.speed,-71,7);let Vt=Math.hypot(It-p.x,kt-p.z);const K=Math.hypot(It-ut.x,kt-ut.z);K<.66&&K<Math.hypot(N,O)&&(Vt=0);for(const J of un){if(J.resident===r)continue;const mt=J.resident.position;Math.hypot(It-mt.x,kt-mt.z)<.76&&(Vt=0)}Vt>0&&p.set(It,p.y,kt),g.blocked=Vt<R*.08?g.blocked+R:0,g.blocked>1.15&&(x(),g.blocked=0),m(Vt,Vt/Math.max(R,1e-4))}if(e){r.add(c),c.updateMatrixWorld(!0);const R=new Ma(f);for(const p of n)p.bind(R),r.add(p);for(const[p,g]of[-1,1].entries())if(s?.id!=="harpy"){if(s){h[p].arm.rotation.z=-g*(s.id===9?1.24:s.id===8?1.32:s.id===6?1.36:s.id===7?1.37:1.43),h[p].elbow.rotation.z=-g*.112;continue}h[p].arm.rotation.z=-g*.352,h[p].elbow.rotation.z=-g*.15}s?.id===8&&r.scale.set(1.035,.987,1.06),s?.id===7&&r.scale.set(1.055,1.032,1.055),i&&(r.scale.set(.965,.943,.97),v.pace=.94)}else{const R=M(n[0]);a.push(R,n[1]),r.add(R),l.add(n[1])}r.position.set(...o.spawn.slice(0,3)),r.rotation.y=o.spawn[3],r.visible=!0,Cn.shadow.needsUpdate=!0;const _=Se;Se=r,ir(0,.009,0,.83,.62,.81),Se=_;function w(R){if(e){s&&(R+=o.pause*2),i&&(R+=3.4),d.rotation.y=Math.sin(R*.67)*.16,d.rotation.x=Math.cos(R*1.52)*.024;return}t&&(R+=2.19);for(const p of a)p.morphTargetInfluences[0]=Math.sin(R*1.78)*.5+.5,p.morphTargetInfluences[1]=Math.sin(R*.64)*.65+.18*Math.sin(R*1.17)}const A=new Ie;t&&(r.scale.set(.98,.916,.97),l.add(A),d_(A,l));const P=s?.id==="harpy"?[1.517,.088]:e?s?s.id===5?[1.645,.106]:[1.568,.063]:[1.616,.144]:[1.562,.15];return{resident:r,limbs:h,walker:l,lip:new U(0,...P),reach:S_(s?.id??(e?3:1)),stroll:v,animatedParts:a,roam:b,idleNPC:w,head:A,walkPose:m,sitPose:y,footShadow:r.children.find(R=>R.geometry===cd)}}async function x_(){const n=await Bi("harpy","harpy"),e=Yn([n],!1,!0,!1,{id:"harpy",profile:Wc,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]});un.push(e)}const Gl=new WeakMap;function M_(n){if(n.index.count<4500)return n;if(Gl.has(n))return Gl.get(n);const{position:t,uv:e}=n.attributes,i=new Map,s=new Uint32Array(t.count),r=[];for(let l=0;l<t.count;l++){const c=t.getY(l)>1.48?.018:.034,h=Math.round(t.getX(l)/c)+128*Math.round(t.getZ(l)/c)+16384*Math.round(t.getY(l)/c);let u=i.get(h);u===void 0&&(i.set(h,l),u=l),s[l]=Math.abs(e.getX(l)-e.getX(u))+Math.abs(e.getY(l)-e.getY(u))<.072?u:l}const o=n.index.array;for(let l=0;l<o.length;l+=3){const c=s[o[l]],h=s[o[l+1]],u=s[o[l+2]];c!==h&&c!==u&&h!==u&&r.push(c,h,u)}const a=new Ue;for(const[l,c]of Object.entries(n.attributes))a.setAttribute(l,c);return a.setIndex(r),Gl.set(n,a),a}function er(n){const t=[],e=[16777215,16748203,8760063,14263039,16764816,9306111];function i(a,l,c,h,u){const d=un[a].resident.children.filter(y=>y.isSkinnedMesh).map(y=>{const b=y.material.clone();if(b.onBeforeCompile=y.material.onBeforeCompile,b.customProgramCacheKey=y.material.customProgramCacheKey,/body|eye|kai|lin|hair/i.test(y.name)||b.color.multiply(new Lt(e[u%6])),(n.casino||n.lounge)&&a>=4){const w=h==="staff"||h==="dealer",A=n.lounge?h==="performer":h==="dancer",P=b.onBeforeCompile,R=b.customProgramCacheKey(),p=[".022,.04,.095",".123,.014,.033",".018,.014,.017",".7,.59,.41",".06,.23,.23",".23,.11,.32"][u%6];b.customProgramCacheKey=()=>R+(n.lounge?"-xs-":"-nova-")+(w?"vest":A?n.volt&&u===4?"red":"glitter":p),b.onBeforeCompile=function(g,S){P.call(this,g,S);const T=w?"(high>waist && (across>.205 || (high>1.25 && across<(high-1.25)*.31)) ? vec3(.91,.82,.7) : vec3(.017,.011,.02))":A?"vec3(.58,.008,.035)*(0.78+1.7*pow(abs(sin(278.*vGarment.x)*cos(311.*vGarment.y)),9.))":"high>waist?vec3("+p+"):vec3(.025,.021,.034)";g.fragmentShader=g.fragmentShader.replace("high>waist?topDye:shortsDye",T).replace("h>1.056?jacket:suit",A?"vec3(.65,.006,.038)*(0.88+2.1*pow(abs(sin(220.*vTailor.x)*cos(310.*vTailor.y)),8.))":"h>1.056?jacket:suit").replace("float hem=0.635;","float hem=0.105;"),n.lounge&&A&&(!n.volt||u===2)&&(g.fragmentShader=g.fragmentShader.replace("vec3(.58,.008,.035)","vec3(.75,.8,.92)"))},A&&/hair/i.test(y.name)&&b.color.set([3938322,2626596,2168865,10906696,4595481][u-1]),A&&(b.roughness=.32,b.metalness=.13)}else if(h==="dj"){const w=b.onBeforeCompile,A=b.customProgramCacheKey();b.customProgramCacheKey=()=>A+"-b1-shirt",b.onBeforeCompile=function(P,R){w.call(this,P,R),P.fragmentShader=P.fragmentShader.replace("vec3(0.012,0.044,0.14)","vec3(.012,.009,.016)")}}else!n.lounge&&!n.casino&&h==="dancer"&&b.emissive&&b.map&&(b.emissiveMap=b.map,b.emissive.set(10686520));const _=new Ai(y.geometry,b);return _.name=y.name,_.frustumCulled=!1,_.userData.detail=y.geometry,_.userData.far=h==="dj"?y.geometry:M_(y.geometry),_}),M=a===4?Gi[0]:a===5?Gi[1]:a===6?{...Gi[1],id:8}:null,v=Yn(d,!1,!0,a===3,M);n.lower.add(v.resident),v.resident.position.set(l,me+(h==="dj"?.428:.023),-c);const x=u*2.39996;v.resident.scale.multiplyScalar(h==="dj"?u===1?.94:1:.98+.063*Math.sin(x));const m=h==="dj"?0:Math.PI+.52*Math.cos(x);v.resident.rotation.y=m,v.resident.name="B1 "+h+" "+u,t.push({n:v,x:l,d:c,yaw:m,phase:x,kind:h,variant:u,rest:v.limbs.map(y=>y.arm.rotation.z)})}if(n.lounge||n.yard){let a=function(h,u,f,d,M,v,x){i(h,u,f,v,x);const m=t[t.length-1],y=m.n;return m.yaw=M,(v==="performer"||v==="dj")&&y.resident.traverse(b=>{b.isSkinnedMesh&&b.layers.enable(n.yard?5:n.volt?4:3)}),y.resident.position.y=d,y.resident.rotation.y=M,v==="seated"&&(y.resident.position.y+=.09-y.limbs[0].hip.position.y*y.resident.scale.y,y.sitPose(),y.footShadow&&(y.footShadow.visible=!1)),y};if(n.yard){a(4,0,27,.65,0,"dj",2),a(5,3.26,16,.45,-Math.PI/2,"staff",1);for(const h of[16.85,19.37])a(h<18?4:5,-3.13,h+.41,.99,Math.PI/2,"seated",3);for(let h=0;h<3;h++)for(let u=0;u<6;u++){const f=h*6+u;a([4,5,6,2,3][f%5],(u-2.5)*1.09+.15*Math.sin(f),22.7+h*1.13+.13*Math.cos(f),.66,Math.PI+1.58*Math.sin(f*3.4),"dancer",f)}for(let h=0;h<4;h++){const u=a([4,5,6,4][h],h%2?-.12:-1.51,15.85+h*.96,-.73,h%2?-1.1:1.51,"bather",h);u.footShadow&&(u.footShadow.visible=!1)}n.troupe=t;return}a(4,0,13.91,1.23,0,"dj",2);for(const h of[-1,1])a(5,h*(n.volt?.65:2.22),n.roundStage?.d??12.61,n.volt?.85:1.54,0,"performer",h+3);a(n.volt?4:5,-3.05,4.78,.45,Math.PI/2,"staff",3);const l=a(5,1.1,5,.45,0,"server",4);pt(l.resident,Me,An,0,1.12,.33).scale.set(.41,.014,.41);const c=lo[12].group.clone();c.position.set(0,1.128,.33),l.resident.add(c);for(let h=0;h<3;h++)a(4+h,-1.54,3.06+h*2.08,1.29,-Math.PI/2,"seated",h),a(6-h,3.016,3.01+h*2.38,1.2,-Math.PI/2,"seated",h+3);if(n.volt){for(const h of[-1,1])for(let u=0;u<4;u++)for(let f=0;f<2;f++){const d=u*2+f+(h>0?8:0);a([4,6,3,5,2][d%5],h*(2.24+.85*f+.08*Math.sin(d)),8.98+u*.885+.09*Math.cos(d),.455,-h*1.5+.79*Math.sin(d*4),"dancer",d)}for(let h=0;h<2;h++)a([6,4][h],(h-.5)*3.28,11.77,.455,.65*Math.cos(h*4),"dancer",16+h)}else for(let h=0;h<4;h++)for(let u=0;u<7;u++){if(u===3&&h%2===0||u===6&&h===0)continue;const f=h*7+u;a([4,5,6,3,2][f%5],(u-3)*.94+.126*Math.sin(f*5),8.63+h*.91+.13*Math.cos(f*3),.455,Math.PI+1.74*Math.sin(f*7),"dancer",f)}n.troupe=t;return}if(n.casino){for(let a=0;a<5;a++){const l=Un+(a-2)*1.048,c=ao-.77+.27*Math.abs(a-2);i(a%2?6:5,l,c,"dancer",a+1);const h=t[a];h.yaw=(a-2)*.19,h.n.resident.position.y=me+1.41,h.n.resident.scale.setScalar(1+.025*Math.sin(a*7)),h.n.resident.traverse(u=>{u.isSkinnedMesh&&u.layers.enable(2)})}us.forEach(({x:a,d:l,kind:c,yaw:h},u)=>{if(ge&&c==="seated"&&u%3===0)return;i(c==="dealer"||c==="staff"?4:[4,5,6,4,4,5,6][u%7],a,l,c,7+u);const d=t[t.length-1];d.yaw=h,(c==="seated"||c==="player")&&(d.n.resident.position.y=me+(c==="player"?.615:Math.hypot(a-Un,l-ao)<5?.81:.705)-d.n.limbs[0].hip.position.y*d.n.resident.scale.y+.09,d.n.sitPose(),d.n.footShadow&&(d.n.footShadow.visible=!1))}),n.troupe=t;return}if(n.velvet){i(5,-1.06,26,"performer",1),i(6,1.06,26,"performer",2),n.troupe=t;return}i(4,-.44,26.15,"dj",1),i(4,.44,26.14,"dj",2);const s=[5,4,6,3,4,5,6,4,5,2,6,4,5],r=ge?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27],o=ge?7:9;for(let a=0;a<o;a++)for(let l=0;l<r.length;l++){const c=a*r.length+l,h=17.87+a*(5.98/(o-1))+.11*Math.sin(c*2.47);!a&&r[l]>1.4||i(s[(c+4*a)%s.length],r[l]-(l===0?.17:0)+.085*Math.cos(c*1.84),h,"dancer",c+3)}n.troupe=t}function jr(n,t,e){const i=n.lower.visible&&(n.lounge||n.yard||e.x>18),s=t*2*Math.PI*128/60;for(const{n:r,x:o,d:a,yaw:l,phase:c,kind:h,variant:u,rest:f}of n.troupe){const d=r.resident;if(d.visible=i,!i)continue;if(n.casino&&h!=="dancer"){const A=5+a-e.x,P=n.z+o-e.z;if(!sn&&A*Math.sin(St.rotation.y)+P*Math.cos(St.rotation.y)>3.6){d.visible=!1;continue}}const M=h==="dj",v=s+c,x=Math.sin(v*.5+c),m=.5+.5*Math.sin(v),y=r.limbs[0].hip.parent,b=h==="server"?2.16*Math.sin(t*.54):0,_=Math.hypot(e.x-n.side*(5+a+b),e.z-n.z-n.side*o);for(const A of d.children)A.isSkinnedMesh&&(A.geometry=!sn&&_<1.65?A.userData.detail:A.userData.far);if(h==="bather"){d.visible=_>.53,d.position.y=-.73+.025*x,d.rotation.y=l+.17*x,r.idleNPC(t+c);for(const{arm:A,elbow:P}of r.limbs)A.rotation.x=-.92+.14*x,P.rotation.x=-.57;continue}if(n.lounge&&h==="server"){d.position.z=-a-b,d.rotation.y=Math.PI/2+1.57*Math.tanh(5*Math.cos(t*.54)),d.visible=_>.55,r.walkPose(Math.abs(d.position.z-(r.lastZ??d.position.z)),1.17*Math.abs(Math.cos(t*.54))),r.lastZ=d.position.z;for(const{arm:A,elbow:P}of r.limbs)A.rotation.x=-.36,P.rotation.x=-1.19;continue}if(n.casino&&h!=="dancer"||(n.lounge||n.yard)&&(h==="staff"||h==="seated")){if(d.visible=_>.45,!d.visible)continue;const A=h==="staff"||h==="dealer";d.rotation.y=l+.058*x,r.idleNPC(t+c),y.rotation.z=.018*x;for(let P=0;P<2;P++){const{arm:R,elbow:p}=r.limbs[P];R.rotation.z=f[P]+(2*P-1)*.09,R.rotation.x=A?-.48+.33*Math.sin(t*1.6+c+P):-.22+.08*x,p.rotation.x=A?-.78+.24*x:-.74+.24*Math.cos(t+c+P)}continue}const w=M||sn?0:Math.sign(o-n.side*(e.z-n.z))*.43*(1-Bt.smoothstep(_,.18,.7));if(d.position.x=o+w,!sn&&!M&&Math.hypot(e.x-n.side*(5+a),e.z-n.z-n.side*d.position.x)<.36){d.visible=!1;continue}if(d.rotation.y=l+.17*x,n.casino||h==="performer"){const A=Bt.smoothstep((t+u*.56)%8,6.4,7.95);d.rotation.y+=2*Math.PI*A+.15*Math.sin(t*2.4)}y.position.set(.033*x,-(M?.016:.044)*m,0),y.rotation.z=.042*x,r.idleNPC(t+c);for(let A=0;A<2;A++){const{arm:P,elbow:R,hip:p,knee:g,ankle:S}=r.limbs[A],T=2*A-1,L=M?0:Bt.smoothstep(Math.sin(.164*v+T*2+c),-.22,.67),I=.08+(M?.1:.24)*m;p.rotation.x=-I+.043*x*T,g.rotation.x=I*2,S.rotation.x=-I,P.rotation.z=f[A]+T*(M?.04:.16+.13*L),P.rotation.x=M?-.59+.16*Math.sin(v*.43+T):-.17-L*2.36+.13*x*T,R.rotation.x=M?-.85+.21*Math.cos(v*.43+T):-.84+.51*L+.17*Math.cos(v+T)}}}const Wi=document.querySelector("#djView");let sn=!1;const pf=new mn;function Ya(){!sn&&Wi.hidden||(sn?(St.rotation.copy(pf),St.fov=70,St.updateProjectionMatrix()):pf.copy(St.rotation),sn=!sn,Wi.textContent=sn?"Exit DJ view":"DJ view",Wi.blur())}Wi.onclick=Ya;function y_(n){const t=ee[3],e=Jn(ut.x,ut.z),i=e?.casino&&ut.x>32&&!ue&&fo.hidden&&($d.hidden||!!ne);Wi.hidden=!i&&(ut.x<22.1||e!==t),sn&&(n||Wi.hidden||Ge)&&Ya();const s=i?sn?"Exit casino view":"Casino view":sn?"Exit DJ view":"DJ view";if(Wi.textContent!==s&&(Wi.textContent=s),!sn)return;if(Qt.resident.visible=!1,Ye.visible=!1,i){St.fov=Math.max(55,2*Math.atan(.86/St.aspect)*180/Math.PI),St.updateProjectionMatrix(),St.position.set(34.15,me+2.48,e.z+Un),St.rotation.set(.012,-Math.PI/2,0,"YXZ");return}const r=Math.max(52,2*Math.atan(.73/St.aspect)*180/Math.PI);St.fov!==r&&(St.fov=r,St.updateProjectionMatrix()),St.position.set(32.77,me+2.55,t.z),St.rotation.set(-.23,Math.PI/2,0,"YXZ")}const __=Promise.all([...Aa.values(),...id]).then(async()=>{ba(92,"Preparing characters · "+nd);const n=await Promise.all([df(0),df(1)]),t=n.map((a,l)=>f_(a,l===1));un.push(Yn(n,!1),Yn(t,!0));const e=await Promise.all([Bi("body"),Bi("jean"),Bi("shirt"),Bi("eyes"),Bi("hair")]);un.push(Yn(e,!1,!0),Yn(m_(e),!1,!0,!0));let i,s,r;for(const a of Gi){const l=await Promise.all(a.parts.map(c=>Bi(c,a.id)));a.id===5&&(i=g_(l)),a.id===6&&(r=l,s=v_(l)),un.push(Yn(l,!1,!0,!1,a))}Qt=Yn(i,!1,!0,!1,{...Gi[0],id:7}),hp(),un.push(Yn(s,!1,!0,!1,{...Gi[1],id:8}));const o=await Bi("mira",9,r);un.push(Yn([o],!1,!0,!1,{...Gi[1],id:9})),await x_(),er(ee[1]),typeof location<"u"&&location.hash==="#palm"&&(ut.set(1.05,1.61,ee[1].z),St.rotation.set(-.04,-Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=Math.PI/2,Si(0,0,0)),er(ee[0]),typeof location<"u"&&location.hash==="#volt"&&(ut.set(-1,1.61,ee[0].z),St.rotation.set(-.02,Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=-Math.PI/2,Si(0,0,0)),er(ee[2]),typeof location<"u"&&location.hash==="#xs"&&(ut.set(-1,1.61,ee[2].z),St.rotation.set(-.02,Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=-Math.PI/2,Si(0,0,0)),er(ee[3]),er(ee[5]),er(ee[7]),e_(),typeof location<"u"&&location.hash==="#spa"&&(ut.set(1.05,1.61,ee[19].z),St.rotation.set(-.055,-Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=Math.PI/2,Si(0,0,0)),Aa.clear()});function S_(n){return n==="harpy"?new U(.069,-.264,-.024):n<=2?new U(.012,-.362,.152):n<=4?new U(.198,-.345,0):n===5?new U(.441,0,.061):new U(.36,0,.057)}const Gc=1.55,mf=.52;let Cs=null;function b_(n){if(!n.bag.length){n.bag=["hand","arm","shoulder"];for(let t=2;t>0;t--){const e=Math.floor(Math.random()*(t+1));[n.bag[t],n.bag[e]]=[n.bag[e],n.bag[t]]}n.bag[2]===n.spot&&([n.bag[0],n.bag[2]]=[n.bag[2],n.bag[0]])}n.spot=n.bag.pop(),n.from=n.to??0,n.to=n.spot==="hand"?1:n.spot==="arm"?.26+Math.random()*.24:0,n.start=n.tap,n.next=n.tap+2.1+Math.random()*.85}function mo(n,t,e,i){const s=n.limbs[0].arm.parent,r=n.limbs[0].hip.position.y;s.quaternion.setFromAxisAngle(t,e),s.position.set(0,-r,0).applyQuaternion(s.quaternion),s.position.y+=r-i;const o=Math.acos(Math.max(0,1-i/.91));for(const a of n.limbs)a.hip.quaternion.copy(s.quaternion).invert(),a.hip.rotateX(-o),a.knee.rotation.x=2*o,a.ankle.rotation.x=-o;n.walker.position.copy(s.position),n.walker.quaternion.copy(s.quaternion)}const Ia=new U(1,0,0);function _p(n){n.leaning&&(mo(n.npc,Ia,0,0),mo(Qt,Ia,0,0),n.leaning=!1)}function A_(n,t){const e=n.npc.resident,i=Qt.resident,s=n.npc.lip,r=new U(.081*n.sign,1.635,.043);i.localToWorld(r);const o=e.position.clone().sub(r);o.y=0;const a=o.length();o.normalize().applyQuaternion(i.quaternion.clone().invert());const l=new U(o.z,0,-o.x),c=n.npc.limbs[0].hip.position.y,h=s.y-c,u=a-s.z*e.scale.z-.008,f=Math.min(.42,Math.max(0,u*.64)),d=(h*Math.sin(f)+s.z*Math.cos(f))*e.scale.z,M=new U(.081*n.sign,0,.043).dot(o);let v=Math.asin(Bt.clamp((a-d-.005)/.69,0,.58));for(let w=0;w<2;w++){const A=.665*Math.sin(v)+M*(1-Math.cos(v));v+=Bt.clamp((a-d-.005)/i.scale.x-A,-.035,.035)}const x=Math.atan2(r.x-e.position.x,r.z-e.position.z),m=Math.atan2(i.position.x-e.position.x,i.position.z-e.position.z),y=x-m;e.rotation.y=m+t*Math.atan2(Math.sin(y),Math.cos(y));const b=(c+h*Math.cos(f)-s.z*Math.sin(f))*e.scale.y,_=r.y-i.scale.y*(.665*(1-Math.cos(v))+M*Math.sin(v))-b;if(mo(n.npc,Ia,f*t,Math.max(0,-_)*t),mo(Qt,l,v*t,Bt.clamp(_/Qt.resident.scale.y,0,.23)*t),ne&&i.visible&&!Qn){const w=Qt.limbs[0].arm.parent;i.worldToLocal(Ye.position),Ye.position.applyQuaternion(w.quaternion).add(w.position),i.localToWorld(Ye.position),Ye.quaternion.premultiply(i.quaternion.clone().invert()).premultiply(w.quaternion).premultiply(i.quaternion)}n.leaning=!0}function w_(n){n.tap>=n.next&&b_(n);const t=Qt.limbs[n.sign>0?1:0],e=t.arm.getWorldPosition(new U),i=t.elbow.getWorldPosition(new U),s=t.elbow.localToWorld(new U(.345*n.sign,0,.045)),r=Bt.smoothstep(n.tap-n.start,0,.72);let o=Bt.lerp(n.from,n.to,r);ne&&n.sign<0&&hn&&(o=Math.min(o,.42));const a=o<.5?e.lerp(i,o*2):i.lerp(s,2*o-1),l=n.npc.resident.position.clone().sub(a);return l.y=0,a.addScaledVector(l.normalize(),.077-.038*o),a.y+=.035*(1-o),a}function gf(n){n.limb.arm.quaternion.copy(n.restArm),n.limb.elbow.quaternion.copy(n.restElbow),n.npc.stroll.speed=0,n.npc.stroll.pause=.25,n.npc.stroll.blocked=0,n.npc.passed=n.tap>0&&Math.hypot(ut.x-n.npc.resident.position.x,ut.z-n.npc.resident.position.z)<=Gc,n.npc.retry=n.npc.passed?0:1.25,Cs=null}function E_(n){const e=n.resident.position.clone().sub(Qt.resident.position),i=new U(1,0,0).applyQuaternion(Qt.resident.quaternion),s=i.dot(e)>=0?1:-1,o=new U(-e.z,0,e.x).dot(i)*s>=0?1:-1,a=n.limbs[o===1?1:0],l=a.arm.quaternion.clone(),c=a.elbow.quaternion.clone(),h=n.reach.clone();h.x*=o,Cs={npc:n,limb:a,restArm:l,restElbow:c,side:o,sign:s,reach:h,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}}function T_(n,t,e){const{npc:i,limb:s,restArm:r,restElbow:o,side:a,sign:l,reach:c}=n,h=i.resident,u=h.position,{arm:f,elbow:d}=s,M=ut.x-u.x,v=ut.z-u.z,x=Math.hypot(M,v);if(_p(n),n.age+=t,!n.withdraw&&(!e||x>1.92||!n.tap&&n.age>4||n.tap&&(x>.79||Math.hypot(ut.x-n.anchor.x,ut.z-n.anchor.z)>.018))&&(n.withdraw=1),n.withdraw){const k=1-Math.exp(-18*t);f.quaternion.slerp(r,k),d.quaternion.slerp(o,k),n.withdraw+=t,n.withdraw>=1.27&&gf(n);return}const m=Math.atan2(M,v)-h.rotation.y,y=Math.atan2(Math.sin(m),Math.cos(m));if(h.rotation.y+=Bt.clamp(y,-t*5,t*5),!n.tap){const k=Math.min(Math.max(0,x-.66),t*.94*Math.max(0,Math.cos(y))),Z=l*(-M*Math.cos(Qt.resident.rotation.y)+v*Math.sin(Qt.resident.rotation.y)),tt=Z<.54&&x<1.28&&Math.abs(y)<.42,lt=tt?Math.min(k,.36*t):k,bt=tt?Math.min(.72*t,.55-Z)*a:0,It=u.x+(M*lt+v*bt)/(x||1),kt=u.z+(v*lt-M*bt)/(x||1);if((k>0||bt)&&(Math.abs(It)>3.88||kt>7||kt<-71||un.some(K=>{const J=K.resident.position;return K!==i&&Math.hypot(J.x-It,J.z-kt)<.76}))){gf(n);return}u.set(It,u.y,kt);const Vt=Math.hypot(lt,bt);if(i.walkPose(Vt,Vt/Math.max(t,.001)),tt||x>.674||Math.abs(y)>.12)return;n.anchor=ut.clone(),i.walkPose(0,0),r.copy(f.quaternion),o.copy(d.quaternion)}n.tap+=t,n.tap>=mf+10.1&&n.kiss<2.25&&(n.kiss||!hn)&&(n.kiss+=t);const b=Bt.smoothstep(n.kiss,0,.85)*(1-Bt.smoothstep(n.kiss,1.35,2.2)),_=w_(n);h.worldToLocal(_);const w=_.sub(f.position),A=d.position.length(),P=c.length(),R=Math.sqrt(Math.max(0,(A+P-.006)**2-w.x**2-w.z**2)),p=Bt.clamp(-w.y-R,0,.195);b>0?A_(n,b):p>0&&(mo(i,Ia,0,p),n.leaning=!0,w.y+=p);const g=w.length();w.normalize();const S=Math.min(A+P-.002,Math.max(.16,g)),T=(S*S+A*A-P*P)/(2*S),L=new U(a*.68,-1,0);L.addScaledVector(w,-L.dot(w)).normalize(),L.multiplyScalar(Math.sqrt(Math.max(0,A*A-T*T))).addScaledVector(w,T);const I=new Ki().setFromUnitVectors(d.position.clone().normalize(),L.clone().normalize()),N=w.multiplyScalar(S).sub(L).normalize().applyQuaternion(I.clone().invert()),O=new Ki().setFromUnitVectors(c.clone().normalize(),N),W=Bt.smoothstep(n.tap,.07,mf)*(1-.98*b);f.quaternion.copy(r).slerp(I,W),d.quaternion.copy(o).slerp(O,W)}function R_(n){const t=ut.z<7.5&&Gn&&!!Qt&&!We&&!ue&&!Ge&&!Hn&&Math.abs(ut.x)<4.12;let e=null,i=Gc;for(const s of un){const r=s.resident.position,o=Math.hypot(ut.x-r.x,ut.z-r.z);if(o>Gc&&(s.passed=!1,s.retry=0),s.retry>0){s.retry-=n;continue}!t||Cs||s.passed||!s.resident.visible||o>i||(e=s,i=o)}return e&&E_(e),t}function C_(n,t){const e=R_(n);for(const i of un)Cs?.npc===i?T_(Cs,n,e):i.roam(n),i.idleNPC(t),i.animatedParts.length&&(i.head.rotation.y=.12*i.animatedParts[1].morphTargetInfluences[1],i.head.position.y=.005*i.animatedParts[1].morphTargetInfluences[0])}function Ua(n,t){return n>18&&n<25&&t>2&&t<4.4}function vf(n,t){if(Ua(n,t)!==Ua(ut.x,ut.z)&&(n>18.12||t<2.31||t>4.09))return!1;for(const{resident:e}of un)if(Math.hypot(n-e.position.x,t-e.position.z)<.49)return!1;return da(n,t)}function da(n,t){if(Ts(n,t))return Qy(qa-t,n-wr);if(t>7.5||t<-71.5)return!1;const e=Jn(n,t);if(!e)return!0;const i=Math.abs(n)-5,s=e.side*(t-e.z);return i<-.46?!0:e.underground&&i>8.55?e.casino?md(s,i):e.velvet?gy(s,i):yh(s,i):e.yard&&i>8.55?i<9.45?s>1.68&&s<3.28:i>25.46||Math.abs(s)>3.49?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l):e.roundStage&&Math.hypot(s,i-e.roundStage.d)<e.roundStage.r+.26||e.lounge&&i<.56&&Math.abs(s)>1.53||i>(e.lounge?12:8.58)||Math.abs(s)>3.52?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l)}let Jt=0;function P_(n){Jt+=n;const t=ut,e=ue||wn||!ai.hidden?0:n*(Th!==-1||yi.has("ShiftLeft")||yi.has("ShiftRight")?5:2.4),i=Math.ceil(e/.09)||1;for(let v=0;v<i;v++){const x=t.x+to.x*e/i,m=t.z+to.z*e/i;vf(x,t.z)&&(t.x=x),vf(t.x,m)&&(t.z=m)}for(const v of ee){const x=Math.abs(t.z-v.z)<85&&(Math.abs(t.x)<6.5||v.side===Math.sign(t.x)||Math.abs(t.z-v.z)<26);v.stock.visible=Math.abs(t.z-v.z)<18,v.front.visible=v.instances.visible=x}const s=Jn(t.x,t.z),r=Math.abs(t.x)-5,o=s?.lounge&&r>1.4&&r<8.6?.17*Bt.smoothstep(s.z-t.z,1.25,1.55):0,l=(s?.yard?Ua(t.x,t.z)?-1.17*Bt.clamp((r-13)/1.8,0,1):.21*Bt.smoothstep(r,21.75,22.25):0)+o+.19*Bt.smoothstep(r,-.7,-.24)+(s?.club?.25*Bt.smoothstep(r,-.09,.95):0),c=s?.underground&&r>8.55;ue||(Ts(t.x,t.z)?t.y=1.61+Nd(t.x-wr):c?t.y=1.61+(s.casino&&r>=17?me:wa(r)):t.y=Bt.damp(t.y,1.61+l,13,n));for(const v of[ee[0],ee[2]])v.lower.visible=s===v||Math.abs(t.z-v.z)<5.5&&t.x>=-5&&t.x<4,v.mirror.visible=s===v&&r>0,v.lower.visible&&(v.ball&&(v.ball.rotation.y=Jt*.63),v.beams.forEach((x,m)=>{x.rotation.z=(m%2?-1:1)*(.54+.24*Math.sin(Jt*1.5+m*.76)),x.rotation.x=.35*Math.sin(Jt*1.1+m)}),jr(v,Jt,t));const h=ee[1];h.lower.visible=s===h&&r>3,h.waterMirror.visible=s===h&&r>8.2,h.lower.visible&&(Sy(h,Jt),jr(h,Jt,t));const u=ee[3];u.lower.visible=s===u&&r>0,u.lower.visible&&u.beams.forEach((v,x)=>{v.rotation.x=.11+.16*Math.sin(Jt*.87+x*.73),v.rotation.z=(x<8?-.184*(x-3.5):-.48*(x-9.5))+.14*Math.sin(Jt*1.23+x*.47)}),jr(u,Jt,t),ee[5].lower.visible=s===ee[5]&&r>0,xy(ee[5],Jt),ee[7].lower.visible=s===ee[7]&&r>0,jr(ee[7],Jt,t);const f=Oe<0&&Uh();fo.hidden=!f,f&&(fo.textContent="Play "+f.name+(ge?"":" [P]"));const d=s&&r>0,M=s===h&&d?r<9?"PALM  /  POOL PARTY ↗ BACK RIGHT":Ua(t.x,t.z)?"PALM  /  POOL • EXIT VIA STEPS":"PALM  /  BACKYARD POOL CLUB":s===ee[19]&&d?"GLOW  /  BAAN MALI ↑ BACK RIGHT":s?.casino&&d?c?r<16.6?"NOVA  /  CASINO STAIRS":"NOVA  /  CASINO   •   ROUND BAR":"NOVA  /  CASINO → BACK RIGHT":s?.velvet&&d?c?r<16.6?"VELVET  /  B1 STAIRS":"VELVET  /  LIVE STAGE":"VELVET  /  B1 → BACK RIGHT":c?r<16.6?"WOOD BALL  /  B1 STAIRS":"WOOD BALL  /  UNDERGROUND PARTY":s?.underground&&d?"WOOD BALL  /  B1 → BACK RIGHT":d?s.name+"  /  "+(s.club?"DJ CLUB":s.pool?"SNOOKER LOUNGE":"SPORTS BAR"):"";if(Rs.textContent!==M&&(Rs.textContent=M),fy(t,s,r),Yy(t,Jt),Fe.intensity=d?Math.min(1,r/3)*9:0,d&&(Fe.position.set(s.side*9.3,2.8,s.z+(s.club?Math.cos(Jt*.93)*.86:0)),Fe.color.set(s.club?s.color:16764315)),s===h&&r>8&&(Fe.position.set(21,2.8,6.34),Fe.color.set(16761200),Gt.position.set(28.7,4.91,4),Gt.target.position.set(29.6,.7,4+Math.sin(Jt)*1.86),Gt.color.set(16768445),Gt.intensity=33,Vi.forEach((v,x)=>{v.position.set(18.5+3.82*x,x<2?1.4:3.24,4+[-1.38,-.51,-2.67,1.46][x]),v.color.set([4915183,1302527,16757075,9653247][x]),v.intensity=x<2?5:14})),s?.volt&&d&&(Fe.position.set(-9.6,2.74,s.z+2),Fe.color.set(16763790),Gt.position.set(-12.65,4.72,s.z),Gt.target.position.set(-15.36,1.53,s.z+.53*Math.sin(Jt)),Gt.color.set(16772325),Gt.intensity=31,Vi.forEach((v,x)=>{v.position.set(x<2?-14.77:x===2?-10:-17.1,x<2?2.9:3.2,s.z+[2.43,-2.43,-2.3,0][x]),v.color.set(x===2?16755833:x===3?16768967:16716329),v.intensity=x<2?13+3*Math.sin(Jt*5+x):8})),s===ee[2]&&d){const v=s;Fe.position.set(-10,2.73,v.z+1.68),Fe.color.set(16763783),Gt.position.set(-15,4.75,v.z),Gt.target.position.set(-17.5,1.45,v.z+1.1*Math.sin(Jt)),Gt.color.set(16772576),Gt.intensity=35,Vi.forEach((x,m)=>{x.position.set(-14.45-2.9*(m>>1),3.63,v.z+(m%2?-2.1:2.1)),x.color.set(m%2?10046207:2612991),x.intensity=10+3*Math.sin(Jt*6+m)})}if(c){const v=r>16.55;Fe.position.set(t.x,t.y+1.01,t.z),Fe.color.set(v?16725622:16765357),Fe.intensity=v?20:8,Gt.intensity=v?65+9*Math.sin(Jt*13.4):0,v&&s.casino?(Fe.color.set(16769202),Fe.intensity=5,Vi.forEach((x,m)=>{const y=m*Math.PI/2+Jt*.19;x.position.set(45+2.6*Math.cos(y),me+3.96,s.z+Un+2.6*Math.sin(y)),x.color.set([16746666,11314175,16763794,16768681][m]),x.intensity=17}),Gt.position.set(42.2,1.11,s.z+Un),Gt.target.position.set(45,me+1.35,s.z+Un+.6*Math.cos(Jt)),Gt.color.set(16772047),Gt.intensity=27,Gt.shadow.needsUpdate=!ge):v&&s.velvet?(Fe.color.set(16768693),Fe.intensity=6,Vi.forEach((x,m)=>{x.position.set(m<2?24.5+m*3:30.37,me+2.75,s.z+[-1.8,1.4,-1.22,1.22][m]),x.color.set([16755529,16772558,16728679,8490239][m]),x.intensity=m<2?13:9+2*Math.sin(Jt*1.82+m)}),Gt.position.set(29,.19,s.z),Gt.target.position.set(31,me+.65,s.z+.82*Math.sin(Jt)),Gt.color.set(16768959),Gt.intensity=28,Gt.shadow.needsUpdate=!ge):v&&(sn&&Fe.position.set(27,me+2.93,s.z),Vi.forEach((x,m)=>{x.position.set(m<2?25.3:28.8,me+2.63,s.z+(m%2?1.67:-1.67)),x.color.set([16711745,16717641,16713266,6638335][m]),x.intensity=18+4*Math.sin(Jt*6.7+m)}),Gt.position.set(29.9,.22,s.z),Gt.target.position.set(27.6+1.6*Math.sin(Jt),me,s.z+2.2*Math.sin(Jt*1.3)),Gt.color.set(16716890),Gt.shadow.needsUpdate=!ge)}for(const{tile:v,venue:x}of ud){const m=1.65+.27*Math.sin(Jt*2.2+x.z);v.material.color.setRGB(m,m,m)}}const I_=new Xm,to=new U;__.then(async()=>{ba(96,"Preparing lights and reflections"),await new Promise(n=>requestAnimationFrame(()=>n())),await Qe.compileAsync?.(we,St),Qe.render(we,St),ba(100,"Ready"),requestAnimationFrame(()=>{XM.remove(),qn(),Gn=!0,Qe.setAnimationLoop(U_)})}).catch(n=>{console.error(n),ed.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function U_(){const n=Math.min(I_.getDelta(),.06);if(We){a_(n);return}if(Oe>=0){Jt+=n,jr(ee[7],Jt,ut),Qe.render(we,St);return}to.set(Ms.x+Number(yi.has("KeyD"))-Number(yi.has("KeyA")),0,Ms.y+Number(yi.has("KeyS"))-Number(yi.has("KeyW"))),to.clampLength(0,1).applyAxisAngle(St.up,St.rotation.y);const t=ut.x,e=ut.z;P_(n),Si(n,ut.x-t,ut.z-e),sp(n),rp(),C_(n,Jt),y_(to.lengthSq()>.001),wn||ha(),n_(),Qe.render(we,St)}
