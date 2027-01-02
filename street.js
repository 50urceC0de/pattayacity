(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const dp="harpy",pp="HARPY",mp=[1.52,.009,.78,-.42],gp=[2.18,-8.25],vp=5,xp={harpy:[["assets/aa38a955-543f-468d-85a6-46c63e0085d9/4b3b807e-6440-4df5-9d62-0db2326f0550.bin",7e5,"1f08f6c5935d"],["assets/aa38a955-543f-468d-85a6-46c63e0085d9/d75c22a7-eb91-4a0f-97a5-102cb04d2010.bin",392274,"019946ea4f8f"]]},dh={id:dp,title:pp,spawn:mp,goal:gp,pause:vp,parts:xp};const ph="180",Mp=0,df=1,yp=2,Xu=1,ju=2,Ci=3,zi=0,Sn=1,Oe=2,as=0,Ds=1,bn=2,pf=3,mf=4,_p=5,Is=100,Sp=101,bp=102,Ap=103,wp=104,Ep=200,Tp=201,Rp=202,Cp=203,lc=204,cc=205,Pp=206,Ip=207,Up=208,Lp=209,Dp=210,Np=211,Fp=212,Op=213,zp=214,hc=0,fc=1,uc=2,Sr=3,dc=4,pc=5,mc=6,gc=7,Ka=0,Bp=1,Ya=2,ls=0,kp=1,Ku=2,Vp=3,Hp=4,Gp=5,Wp=6,qp=7,gf="attached",Xp="detached",Yu=300,br=301,Ar=302,Ra=303,vc=304,Ja=306,Os=1e3,Ls=1001,Ca=1002,Fn=1003,jp=1004,Fo=1005,Ln=1006,pl=1007,vi=1008,vn=1009,Ju=1010,Zu=1011,vo=1012,mh=1013,zs=1014,ui=1015,Hs=1016,gh=1017,vh=1018,xo=1020,Qu=35902,$u=35899,td=1021,ed=1022,Dn=1023,Mo=1026,yo=1027,xh=1028,Mh=1029,nd=1030,yh=1031,_h=1033,ma=33776,ga=33777,va=33778,xa=33779,xc=35840,Mc=35841,yc=35842,_c=35843,Sc=36196,bc=37492,Ac=37496,wc=37808,Ec=37809,Tc=37810,Rc=37811,Cc=37812,Pc=37813,Ic=37814,Uc=37815,Lc=37816,Dc=37817,Nc=37818,Fc=37819,Oc=37820,zc=37821,Bc=36492,kc=36494,Vc=36495,Hc=36283,Gc=36284,Wc=36285,qc=36286,Kp=3200,Yp=3201,Za=0,Jp=1,ns="",Ve="srgb",wr="srgb-linear",Pa="linear",ye="srgb",Xs=7680,vf=519,Zp=512,Qp=513,$p=514,id=515,tm=516,em=517,nm=518,im=519,Xc=35044,xf="300 es",xi=2e3,Ia=2001;class Dr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mf=1234567;const lo=Math.PI/180,Er=180/Math.PI;function Mi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function Sh(n,t){return(n%t+t)%t}function sm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function rm(n,t,e){return n!==t?(e-n)/(t-n):0}function co(n,t,e){return(1-e)*n+e*t}function om(n,t,e,i){return co(n,t,1-Math.exp(-e*i))}function am(n,t=1){return t-Math.abs(Sh(n,t*2)-t)}function lm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function hm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function fm(n,t){return n+Math.random()*(t-n)}function um(n){return n*(.5-Math.random())}function dm(n){n!==void 0&&(Mf=n);let t=Mf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pm(n){return n*lo}function mm(n){return n*Er}function gm(n){return(n&n-1)===0&&n!==0}function vm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Mm(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Lt={DEG2RAD:lo,RAD2DEG:Er,generateUUID:Mi,clamp:$t,euclideanModulo:Sh,mapLinear:sm,inverseLerp:rm,lerp:co,damp:om,pingpong:am,smoothstep:lm,smootherstep:cm,randInt:hm,randFloat:fm,randFloatSpread:um,seededRandom:dm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:vm,floorPowerOfTwo:xm,setQuaternionFromProperEuler:Mm,normalize:ge,denormalize:hi};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3];const u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==m){let M=1-a;const v=l*u+c*d+h*m+f*x,w=v>=0?1:-1,S=1-v*v;if(S>Number.EPSILON){const _=Math.sqrt(S),E=Math.atan2(_,v*w);M=Math.sin(M*E)/_,a=Math.sin(a*E)/_}const y=a*w;if(l=l*M+u*y,c=c*M+d*y,h=h*M+m*y,f=f*M+x*y,M===1-a){const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ml=new L,yf=new fs;class Zt{constructor(t,e,i,s,r,o,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],x=s[0],M=s[3],v=s[6],w=s[1],S=s[4],y=s[7],_=s[2],E=s[5],C=s[8];return r[0]=o*x+a*w+l*_,r[3]=o*M+a*S+l*E,r[6]=o*v+a*y+l*C,r[1]=c*x+h*w+f*_,r[4]=c*M+h*S+f*E,r[7]=c*v+h*y+f*C,r[2]=u*x+d*w+m*_,r[5]=u*M+d*S+m*E,r[8]=u*v+d*y+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gl.makeScale(t,e)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const gl=new Zt;function sd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ym(){const n=_o("canvas");return n.style.display="block",n}const _f={};function So(n){n in _f||(_f[n]=!0,console.warn(n))}function _m(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Sf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){const n={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return So("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return So("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wr]:{primaries:t,whitePoint:i,transfer:Pa,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}const he=Sm();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let js;class bm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{js===void 0&&(js=_o("canvas")),js.width=t.width,js.height=t.height;const s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_o("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ni(e[i]/255)*255):e[i]=Ni(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Am=0;class bh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wm=0;const xl=new L;class sn extends Dr{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,i=Ls,s=Ls,r=Ln,o=vi,a=Dn,l=vn,c=sn.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Mi(),this.name="",this.source=new bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Yu;sn.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,i=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],M=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-M)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+M)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(d+1)/2,_=(v+1)/2,E=(h+u)/4,C=(f+x)/4,T=(m+M)/4;return S>y&&S>_?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=C/i):y>_?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=T/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=C/r,s=T/r),this.set(i,s,r,e),this}let w=Math.sqrt((M-m)*(M-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(M-m)/w,this.y=(f-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Em extends Dr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new sn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends Em{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class rd extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tm extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),zo.subVectors(this.max,Hr),Ks.subVectors(t.a,Hr),Ys.subVectors(t.b,Hr),Js.subVectors(t.c,Hr),Xi.subVectors(Ys,Ks),ji.subVectors(Js,Ys),ys.subVectors(Ks,Js);let e=[0,-Xi.z,Xi.y,0,-ji.z,ji.y,0,-ys.z,ys.y,Xi.z,0,-Xi.x,ji.z,0,-ji.x,ys.z,0,-ys.x,-Xi.y,Xi.x,0,-ji.y,ji.x,0,-ys.y,ys.x,0];return!Ml(e,Ks,Ys,Js,zo)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,Ks,Ys,Js,zo))?!1:(Bo.crossVectors(Xi,ji),e=[Bo.x,Bo.y,Bo.z],Ml(e,Ks,Ys,Js,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ai=[new L,new L,new L,new L,new L,new L,new L,new L],oi=new L,Oo=new gs,Ks=new L,Ys=new L,Js=new L,Xi=new L,ji=new L,ys=new L,Hr=new L,zo=new L,Bo=new L,_s=new L;function Ml(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_s.fromArray(n,r);const a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Rm=new gs,Gr=new L,yl=new L;class Gi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Rm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);const e=Gr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(yl)),this.expandByPoint(Gr.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const wi=new L,_l=new L,ko=new L,Ki=new L,Sl=new L,Vo=new L,bl=new L;class Qa{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_l.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(_l);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Ki.dot(this.direction),l=-Ki.dot(ko),c=Ki.lengthSq(),h=Math.abs(1-o*o);let f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){const x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_l).addScaledVector(ko,u),d}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){Sl.subVectors(e,t),Vo.subVectors(i,t),bl.crossVectors(Sl,Vo);let o=this.direction.dot(bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);const l=a*this.direction.dot(Vo.crossVectors(Ki,Vo));if(l<0)return null;const c=a*this.direction.dot(Sl.cross(Ki));if(c<0||l+c>o)return null;const h=-a*Ki.dot(bl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,m,x,M){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,m,x,M)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,m,x,M){const v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=f,v[14]=u,v[3]=d,v[7]=m,v[11]=x,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){const u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Pm)}lookAt(t,e,i){const s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Yi.crossVectors(i,Tn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Yi.crossVectors(i,Tn)),Yi.normalize(),Ho.crossVectors(Tn,Yi),s[0]=Yi.x,s[4]=Ho.x,s[8]=Tn.x,s[1]=Yi.y,s[5]=Ho.y,s[9]=Tn.y,s[2]=Yi.z,s[6]=Ho.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],x=i[6],M=i[10],v=i[14],w=i[3],S=i[7],y=i[11],_=i[15],E=s[0],C=s[4],T=s[8],g=s[12],p=s[1],b=s[5],A=s[9],U=s[13],P=s[2],N=s[6],O=s[10],G=s[14],k=s[3],Q=s[7],st=s[11],dt=s[15];return r[0]=o*E+a*p+l*P+c*k,r[4]=o*C+a*b+l*N+c*Q,r[8]=o*T+a*A+l*O+c*st,r[12]=o*g+a*U+l*G+c*dt,r[1]=h*E+f*p+u*P+d*k,r[5]=h*C+f*b+u*N+d*Q,r[9]=h*T+f*A+u*O+d*st,r[13]=h*g+f*U+u*G+d*dt,r[2]=m*E+x*p+M*P+v*k,r[6]=m*C+x*b+M*N+v*Q,r[10]=m*T+x*A+M*O+v*st,r[14]=m*g+x*U+M*G+v*dt,r[3]=w*E+S*p+y*P+_*k,r[7]=w*C+S*b+y*N+_*Q,r[11]=w*T+S*A+y*O+_*st,r[15]=w*g+S*U+y*G+_*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],M=t[11],v=t[15];return m*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+M*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+v*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],M=t[14],v=t[15],w=f*M*c-x*u*c+x*l*d-a*M*d-f*l*v+a*u*v,S=m*u*c-h*M*c-m*l*d+o*M*d+h*l*v-o*u*v,y=h*x*c-m*f*c+m*a*d-o*x*d-h*a*v+o*f*v,_=m*f*l-h*x*l-m*a*u+o*x*u+h*a*M-o*f*M,E=e*w+i*S+s*y+r*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=w*C,t[1]=(x*u*r-f*M*r-x*s*d+i*M*d+f*s*v-i*u*v)*C,t[2]=(a*M*r-x*l*r+x*s*c-i*M*c-a*s*v+i*l*v)*C,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*C,t[4]=S*C,t[5]=(h*M*r-m*u*r+m*s*d-e*M*d-h*s*v+e*u*v)*C,t[6]=(m*l*r-o*M*r-m*s*c+e*M*c+o*s*v-e*l*v)*C,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*C,t[8]=y*C,t[9]=(m*f*r-h*x*r-m*i*d+e*x*d+h*i*v-e*f*v)*C,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*v+e*a*v)*C,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*d-e*a*d)*C,t[12]=_*C,t[13]=(h*x*s-m*f*s+m*i*u-e*x*u-h*i*M+e*f*M)*C,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*M-e*a*M)*C,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,x=o*h,M=o*f,v=a*f,w=l*c,S=l*h,y=l*f,_=i.x,E=i.y,C=i.z;return s[0]=(1-(x+v))*_,s[1]=(d+y)*_,s[2]=(m-S)*_,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+v))*E,s[6]=(M+w)*E,s[7]=0,s[8]=(m+S)*C,s[9]=(M-w)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Zs.set(s[0],s[1],s[2]).length();const o=Zs.set(s[4],s[5],s[6]).length(),a=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);const c=1/r,h=1/o,f=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=xi,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===xi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ia)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=xi,l=!1){const c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s);let m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===xi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ia)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Zs=new L,ai=new ie,Cm=new L(0,0,0),Pm=new L(1,1,1),Yi=new L,Ho=new L,Tn=new L,Af=new ie,wf=new fs;class An{constructor(t=0,e=0,i=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Af,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class od{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Im=0;const Ef=new L,Qs=new fs,Ei=new ie,Go=new L,Wr=new L,Um=new L,Lm=new fs,Tf=new L(1,0,0),Rf=new L(0,1,0),Cf=new L(0,0,1),Pf={type:"added"},Dm={type:"removed"},$s={type:"childadded",child:null},Al={type:"childremoved",child:null};class xe extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new L,e=new An,i=new fs,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Zt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new od,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(Rf,t)}rotateZ(t){return this.rotateOnAxis(Cf,t)}translateOnAxis(t,e){return Ef.copy(t).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(Rf,t)}translateZ(t){return this.translateOnAxis(Cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Go.copy(t):Go.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Wr,Go,this.up):Ei.lookAt(Go,Wr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pf),$s.child=t,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pf),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}xe.DEFAULT_UP=new L(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new L,Ti=new L,wl=new L,Ri=new L,tr=new L,er=new L,If=new L,El=new L,Tl=new L,Rl=new L,Cl=new le,Pl=new le,Il=new le;class Qn{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),Ti.subVectors(i,e),wl.subVectors(t,e);const o=li.dot(li),a=li.dot(Ti),l=li.dot(wl),c=Ti.dot(Ti),h=Ti.dot(wl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,i),Il.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cl,r.x),o.addScaledVector(Pl,r.y),o.addScaledVector(Il,r.z),o}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),Ti.subVectors(t,e),li.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),li.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Qn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;tr.subVectors(s,i),er.subVectors(r,i),El.subVectors(t,i);const l=tr.dot(El),c=er.dot(El);if(l<=0&&c<=0)return e.copy(i);Tl.subVectors(t,s);const h=tr.dot(Tl),f=er.dot(Tl);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(tr,o);Rl.subVectors(t,r);const d=tr.dot(Rl),m=er.dot(Rl);if(m>=0&&d<=m)return e.copy(r);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(er,a);const M=h*m-d*f;if(M<=0&&f-h>=0&&d-m>=0)return If.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(If,a);const v=1/(M+x+u);return o=x*v,a=u*v,e.copy(i).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function Ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Sh(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ul(o,r,t+1/3),this.g=Ul(o,r,t),this.b=Ul(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const i=ad[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return he.workingToColorSpace(an.copy(this),t),Math.round($t(an.r*255,0,255))*65536+Math.round($t(an.g*255,0,255))*256+Math.round($t(an.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(an.copy(this),e);const i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ve){he.workingToColorSpace(an.copy(this),t);const e=an.r,i=an.g,s=an.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Wo);const i=co(Ji.h,Wo.h,e),s=co(Ji.s,Wo.s,e),r=co(Ji.l,Wo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Ft;Ft.NAMES=ad;let Nm=0;class Si extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Ds,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==Is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Dt extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ii=Fm();function Fm(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Om(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=$t(n,-65504,65504),Ii.floatView[0]=n;const t=Ii.uint32View[0],e=t>>23&511;return Ii.baseTable[e]+((t&8388607)>>Ii.shiftTable[e])}function zm(n){const t=n>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[t]+(n&1023)]+Ii.exponentTable[t],Ii.floatView[0]}class Bm{static toHalfFloat(t){return Om(t)}static fromHalfFloat(t){return zm(t)}}const We=new L,qo=new ht;let km=0;class De{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}}class ld extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class cd extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class re extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Vm=0;const qn=new ie,Ll=new xe,nr=new L,Rn=new gs,qr=new gs,tn=new L;class Ie extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sd(t)?cd:ld)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Rn.min,qr.min),Rn.expandByPoint(tn),tn.addVectors(Rn.max,qr.max),Rn.expandByPoint(tn)):(Rn.expandByPoint(qr.min),Rn.expandByPoint(qr.max))}Rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),tn.add(nr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new L,l[T]=new L;const c=new L,h=new L,f=new L,u=new ht,d=new ht,m=new ht,x=new L,M=new L;function v(T,g,p){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,g),f.fromBufferAttribute(i,p),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,g),m.fromBufferAttribute(r,p),h.sub(c),f.sub(c),d.sub(u),m.sub(u);const b=1/(d.x*m.y-m.x*d.y);isFinite(b)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(b),M.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(b),a[T].add(x),a[g].add(x),a[p].add(x),l[T].add(M),l[g].add(M),l[p].add(M))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,g=w.length;T<g;++T){const p=w[T],b=p.start,A=p.count;for(let U=b,P=b+A;U<P;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const S=new L,y=new L,_=new L,E=new L;function C(T){_.fromBufferAttribute(s,T),E.copy(_);const g=a[T];S.copy(g),S.sub(_.multiplyScalar(_.dot(g))).normalize(),y.crossVectors(E,g);const b=y.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,b)}for(let T=0,g=w.length;T<g;++T){const p=w[T],b=p.start,A=p.count;for(let U=b,P=b+A;U<P;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),x=t.getX(u+1),M=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,M),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,M),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(M,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,M=l.length;x<M;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let v=0;v<h;v++)u[m++]=c[d++]}return new De(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uf=new ie,Ss=new Qa,Xo=new Gi,Lf=new L,jo=new L,Ko=new L,Yo=new L,Dl=new L,Jo=new L,Df=new L,Zo=new L;class Pe extends xe{constructor(t=new Ie,e=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Dl.fromBufferAttribute(f,t),o?Jo.addScaledVector(Dl,h):Jo.addScaledVector(Dl.sub(e),h))}e.add(Jo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Xo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Xo,Lf)===null||Ss.origin.distanceToSquared(Lf)>(t.far-t.near)**2))&&(Uf.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Uf),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const M=u[m],v=o[M.materialIndex],w=Math.max(M.start,d.start),S=Math.min(a.count,Math.min(M.start+M.count,d.start+d.count));for(let y=w,_=S;y<_;y+=3){const E=a.getX(y),C=a.getX(y+1),T=a.getX(y+2);s=Qo(this,v,t,i,c,h,f,E,C,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let M=m,v=x;M<v;M+=3){const w=a.getX(M),S=a.getX(M+1),y=a.getX(M+2);s=Qo(this,o,t,i,c,h,f,w,S,y),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const M=u[m],v=o[M.materialIndex],w=Math.max(M.start,d.start),S=Math.min(l.count,Math.min(M.start+M.count,d.start+d.count));for(let y=w,_=S;y<_;y+=3){const E=y,C=y+1,T=y+2;s=Qo(this,v,t,i,c,h,f,E,C,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let M=m,v=x;M<v;M+=3){const w=M,S=M+1,y=M+2;s=Qo(this,o,t,i,c,h,f,w,S,y),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}}}function Hm(n,t,e,i,s,r,o,a){let l;if(t.side===Sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===zi,a),l===null)return null;Zo.copy(a),Zo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Zo);return c<e.near||c>e.far?null:{distance:c,point:Zo.clone(),object:n}}function Qo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,jo),n.getVertexPosition(l,Ko),n.getVertexPosition(c,Yo);const h=Hm(n,t,e,i,jo,Ko,Yo,Df);if(h){const f=new L;Qn.getBarycoord(Df,jo,Ko,Yo,f),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,l,c,f,new ht)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,l,c,f,new ht)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,l,c,f,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new L,materialIndex:0};Qn.getNormal(jo,Ko,Yo,u.normal),h.face=u,h.barycoord=f}return h}class $n extends Ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function m(x,M,v,w,S,y,_,E,C,T,g){const p=y/C,b=_/T,A=y/2,U=_/2,P=E/2,N=C+1,O=T+1;let G=0,k=0;const Q=new L;for(let st=0;st<O;st++){const dt=st*b-U;for(let It=0;It<N;It++){const qt=It*p-A;Q[x]=qt*w,Q[M]=dt*S,Q[v]=P,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[M]=0,Q[v]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(It/C),f.push(1-st/T),G+=1}}for(let st=0;st<T;st++)for(let dt=0;dt<C;dt++){const It=u+dt+N*st,qt=u+dt+N*(st+1),Xt=u+(dt+1)+N*(st+1),jt=u+(dt+1)+N*st;l.push(It,qt,jt),l.push(qt,Xt,jt),k+=6}a.addGroup(d,k,g),d+=k,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Tr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){const t={};for(let e=0;e<n.length;e++){const i=Tr(n[e]);for(const s in i)t[s]=i[s]}return t}function Gm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const fd={clone:Tr,merge:dn};var Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=Gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ud extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new L,Nf=new ht,Ff=new ht;class mn extends ud{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Nf,Ff),e.subVectors(Ff,Nf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ir=-90,sr=1;class Xm extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(ir,sr,t,e);s.layers=this.layers,this.add(s);const r=new mn(ir,sr,t,e);r.layers=this.layers,this.add(r);const o=new mn(ir,sr,t,e);o.layers=this.layers,this.add(o);const a=new mn(ir,sr,t,e);a.layers=this.layers,this.add(a);const l=new mn(ir,sr,t,e);l.layers=this.layers,this.add(l);const c=new mn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ah extends sn{constructor(t=[],e=br,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jm extends us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ah(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:as});r.uniforms.tEquirect.value=e;const o=new Pe(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=Ln),new Xm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ve extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Km={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const M=e.getJointPose(x,i),v=this._getHandJoint(c,x);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class dd extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ym{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new L;class Ua{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ua(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wh extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rr;const Xr=new L,or=new L,ar=new L,lr=new ht,jr=new ht,pd=new ie,$o=new L,Kr=new L,ta=new L,Of=new ht,Fl=new ht,zf=new ht;class md extends xe{constructor(t=new wh){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ym(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Ua(i,3,0,!1)),rr.setAttribute("uv",new Ua(i,2,3,!1))}this.geometry=rr,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ea($o.set(-.5,-.5,0),ar,o,or,s,r),ea(Kr.set(.5,-.5,0),ar,o,or,s,r),ea(ta.set(.5,.5,0),ar,o,or,s,r),Of.set(0,0),Fl.set(1,0),zf.set(1,1);let a=t.ray.intersectTriangle($o,Kr,ta,!1,Xr);if(a===null&&(ea(Kr.set(-.5,.5,0),ar,o,or,s,r),Fl.set(0,1),a=t.ray.intersectTriangle($o,ta,Kr,!1,Xr),a===null))return;const l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:Qn.getInterpolation(Xr,$o,Kr,ta,Of,Fl,zf,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ea(n,t,e,i,s,r){lr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(jr.x=r*lr.x-s*lr.y,jr.y=s*lr.x+r*lr.y):jr.copy(lr),n.copy(t),n.x+=jr.x,n.y+=jr.y,n.applyMatrix4(pd)}const Bf=new L,kf=new le,Vf=new le,Jm=new L,Hf=new ie,na=new L,Ol=new Gi,Gf=new ie,zl=new Qa;class yi extends Pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gf,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new gs),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,na),this.boundingSphere.expandByPoint(na)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ol.copy(this.boundingSphere),Ol.applyMatrix4(s),t.ray.intersectsSphere(Ol)!==!1&&(Gf.copy(s).invert(),zl.copy(t.ray).applyMatrix4(Gf),!(this.boundingBox!==null&&zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new le,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;kf.fromBufferAttribute(s.attributes.skinIndex,t),Vf.fromBufferAttribute(s.attributes.skinWeight,t),Bf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Vf.getComponent(r);if(o!==0){const a=kf.getComponent(r);Hf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Jm.copy(Bf).applyMatrix4(Hf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class jc extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Nr extends sn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Fn,h=Fn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wf=new ie,Zm=new ie;class La{constructor(t=[],e=[]){this.uuid=Mi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new ie;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Zm;Wf.multiplyMatrices(a,e[r]),Wf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new La(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Nr(e,t,t,Dn,ui);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jc),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=i[s];t.boneInverses.push(a.toArray())}return t}}class qf extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const cr=new ie,Xf=new ie,ia=[],jf=new gs,Qm=new ie,Yr=new Pe,Jr=new Gi;class Bi extends Pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,cr),jf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(jf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,cr),Jr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Xf.multiplyMatrices(i,cr),Yr.matrixWorld=Xf,Yr.raycast(t,ia);for(let o=0,a=ia.length;o<a;o++){const l=ia[o];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,xh,ui));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bl=new L,$m=new L,t1=new Zt;class es{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Bl.subVectors(i,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||t1.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bs=new Gi,e1=new ht(.5,.5),sa=new L;class Eh{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],M=r[10],v=r[11],w=r[12],S=r[13],y=r[14],_=r[15];if(s[0].setComponents(c-o,d-h,v-m,_-w).normalize(),s[1].setComponents(c+o,d+h,v+m,_+w).normalize(),s[2].setComponents(c+a,d+f,v+x,_+S).normalize(),s[3].setComponents(c-a,d-f,v-x,_-S).normalize(),i)s[4].setComponents(l,u,M,y).normalize(),s[5].setComponents(c-l,d-u,v-M,_-y).normalize();else if(s[4].setComponents(c-l,d-u,v-M,_-y).normalize(),e===xi)s[5].setComponents(c+l,d+u,v+M,_+y).normalize();else if(e===Ia)s[5].setComponents(l,u,M,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);const e=e1.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Th extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Da=new L,Na=new L,Kf=new ie,Zr=new Qa,ra=new Gi,kl=new L,Yf=new L;class n1 extends xe{constructor(t=new Ie,e=new Th){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Da.fromBufferAttribute(e,s-1),Na.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Da.distanceTo(Na);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;Kf.copy(s).invert(),Zr.copy(t.ray).applyMatrix4(Kf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,M=m-1;x<M;x+=c){const v=h.getX(x),w=h.getX(x+1),S=oa(this,t,Zr,l,v,w,x);S&&e.push(S)}if(this.isLineLoop){const x=h.getX(m-1),M=h.getX(d),v=oa(this,t,Zr,l,x,M,m-1);v&&e.push(v)}}else{const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,M=m-1;x<M;x+=c){const v=oa(this,t,Zr,l,x,x+1,x);v&&e.push(v)}if(this.isLineLoop){const x=oa(this,t,Zr,l,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function oa(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),Na.fromBufferAttribute(a,r),e.distanceSqToSegment(Da,Na,kl,Yf)>i)return;kl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(kl);if(!(c<t.near||c>t.far))return{distance:c,point:Yf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class i1 extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Jf=new ie,Kc=new Qa,aa=new Gi,la=new L;class s1 extends xe{constructor(t=new Ie,e=new i1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;Jf.copy(s).invert(),Kc.copy(t.ray).applyMatrix4(Jf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,x=d;m<x;m++){const M=c.getX(m);la.fromBufferAttribute(f,M),Zf(la,M,l,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)la.fromBufferAttribute(f,m),Zf(la,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zf(n,t,e,i,s,r,o){const a=Kc.distanceSqToPoint(n);if(a<e){const l=new L;Kc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class r1 extends sn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gd extends sn{constructor(t,e,i=zs,s,r,o,a=Fn,l=Fn,c,h=Mo,f=1){if(h!==Mo&&h!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vd extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ki extends Ie{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ye extends Ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let m=0;const x=[],M=i/2;let v=0;w(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function w(){const y=new L,_=new L;let E=0;const C=(e-t)/i;for(let T=0;T<=r;T++){const g=[],p=T/r,b=p*(e-t)+t;for(let A=0;A<=s;A++){const U=A/s,P=U*l+a,N=Math.sin(P),O=Math.cos(P);_.x=b*N,_.y=-p*i+M,_.z=b*O,f.push(_.x,_.y,_.z),y.set(N,C,O).normalize(),u.push(y.x,y.y,y.z),d.push(U,1-p),g.push(m++)}x.push(g)}for(let T=0;T<s;T++)for(let g=0;g<r;g++){const p=x[g][T],b=x[g+1][T],A=x[g+1][T+1],U=x[g][T+1];(t>0||g!==0)&&(h.push(p,b,U),E+=3),(e>0||g!==r-1)&&(h.push(b,A,U),E+=3)}c.addGroup(v,E,0),v+=E}function S(y){const _=m,E=new ht,C=new L;let T=0;const g=y===!0?t:e,p=y===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,M*p,0),u.push(0,p,0),d.push(.5,.5),m++;const b=m;for(let A=0;A<=s;A++){const P=A/s*l+a,N=Math.cos(P),O=Math.sin(P);C.x=g*O,C.y=M*p,C.z=g*N,f.push(C.x,C.y,C.z),u.push(0,p,0),E.x=N*.5+.5,E.y=O*.5*p+.5,d.push(E.x,E.y),m++}for(let A=0;A<s;A++){const U=_+A,P=b+A;y===!0?h.push(P,P+1,U):h.push(P+1,P,U),T+=3}c.addGroup(v,T,y===!0?1:2),v+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rh extends Ye{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Rh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ch extends Ie{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const S=new L,y=new L,_=new L;for(let E=0;E<e.length;E+=3)d(e[E+0],S),d(e[E+1],y),d(e[E+2],_),l(S,y,_,w)}function l(w,S,y,_){const E=_+1,C=[];for(let T=0;T<=E;T++){C[T]=[];const g=w.clone().lerp(y,T/E),p=S.clone().lerp(y,T/E),b=E-T;for(let A=0;A<=b;A++)A===0&&T===E?C[T][A]=g:C[T][A]=g.clone().lerp(p,A/b)}for(let T=0;T<E;T++)for(let g=0;g<2*(E-T)-1;g++){const p=Math.floor(g/2);g%2===0?(u(C[T][p+1]),u(C[T+1][p]),u(C[T][p])):(u(C[T][p+1]),u(C[T+1][p+1]),u(C[T+1][p]))}}function c(w){const S=new L;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(w),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){const w=new L;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];const y=M(w)/2/Math.PI+.5,_=v(w)/Math.PI+.5;o.push(y,1-_)}m(),f()}function f(){for(let w=0;w<o.length;w+=6){const S=o[w+0],y=o[w+2],_=o[w+4],E=Math.max(S,y,_),C=Math.min(S,y,_);E>.9&&C<.1&&(S<.2&&(o[w+0]+=1),y<.2&&(o[w+2]+=1),_<.2&&(o[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function d(w,S){const y=w*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function m(){const w=new L,S=new L,y=new L,_=new L,E=new ht,C=new ht,T=new ht;for(let g=0,p=0;g<r.length;g+=9,p+=6){w.set(r[g+0],r[g+1],r[g+2]),S.set(r[g+3],r[g+4],r[g+5]),y.set(r[g+6],r[g+7],r[g+8]),E.set(o[p+0],o[p+1]),C.set(o[p+2],o[p+3]),T.set(o[p+4],o[p+5]),_.copy(w).add(S).add(y).divideScalar(3);const b=M(_);x(E,p+0,w,b),x(C,p+2,S,b),x(T,p+4,y,b)}}function x(w,S,y,_){_<0&&w.x===1&&(o[S]=w.x-1),y.x===0&&y.z===0&&(o[S]=_/2/Math.PI+.5)}function M(w){return Math.atan2(w.z,-w.x)}function v(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ch(t.vertices,t.indices,t.radius,t.details)}}class $a extends Ch{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $a(t.radius,t.detail)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new L,s=[],r=[],o=[],a=new L,l=new ie;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xd extends Wi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class o1 extends xd{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ph(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ca=new L,Vl=new Ph,Hl=new Ph,Gl=new Ph;class Gs extends Wi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),c=ca);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),M<1e-4&&(M=x),Vl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,M),Hl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,M),Gl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,M)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Hl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Gl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Vl.calc(l),Hl.calc(l),Gl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Qf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function a1(n,t){const e=1-n;return e*e*t}function l1(n,t){return 2*(1-n)*n*t}function c1(n,t){return n*n*t}function ho(n,t,e,i){return a1(n,t)+l1(n,e)+c1(n,i)}function h1(n,t){const e=1-n;return e*e*e*t}function f1(n,t){const e=1-n;return 3*e*e*n*t}function u1(n,t){return 3*(1-n)*n*n*t}function d1(n,t){return n*n*n*t}function fo(n,t,e,i,s){return h1(n,t)+f1(n,e)+u1(n,i)+d1(n,s)}class p1 extends Wi{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class m1 extends Wi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y),fo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class g1 extends Wi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class v1 extends Wi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class x1 extends Wi{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends Wi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y),ho(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class M1 extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Qf(a,l.x,c.x,h.x,f.x),Qf(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var y1=Object.freeze({__proto__:null,ArcCurve:o1,CatmullRomCurve3:Gs,CubicBezierCurve:p1,CubicBezierCurve3:m1,EllipseCurve:xd,LineCurve:g1,LineCurve3:v1,QuadraticBezierCurve:x1,QuadraticBezierCurve3:Md,SplineCurve:M1});class tl extends Ie{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,f=new L,u=new ht,d=new L,m=new L,x=new L;let M=0,v=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:M=t[w+1].x-t[w].x,v=t[w+1].y-t[w].y,d.x=v*1,d.y=-M,d.z=v*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:M=t[w+1].x-t[w].x,v=t[w+1].y-t[w].y,d.x=v*1,d.y=-M,d.z=v*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let w=0;w<=e;w++){const S=i+w*h*s,y=Math.sin(S),_=Math.cos(S);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*y,f.y=t[E].y,f.z=t[E].x*_,o.push(f.x,f.y,f.z),u.x=w/e,u.y=E/(t.length-1),a.push(u.x,u.y);const C=l[3*E+0]*y,T=l[3*E+1],g=l[3*E+0]*_;c.push(C,T,g)}}for(let w=0;w<e;w++)for(let S=0;S<t.length-1;S++){const y=S+w*t.length,_=y,E=y+t.length,C=y+t.length+1,T=y+1;r.push(_,E,T),r.push(C,T,E)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.points,t.segments,t.phiStart,t.phiLength)}}class kn extends Ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],x=[],M=[];for(let v=0;v<h;v++){const w=v*u-o;for(let S=0;S<c;S++){const y=S*f-r;m.push(y,-w,0),x.push(0,0,1),M.push(S/a),M.push(1-v/l)}}for(let v=0;v<l;v++)for(let w=0;w<a;w++){const S=w+c*v,y=w+c*(v+1),_=w+1+c*(v+1),E=w+1+c*v;d.push(S,y,E),d.push(y,_,E)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ih extends Ie{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=t;const u=(e-t)/s,d=new L,m=new ht;for(let x=0;x<=s;x++){for(let M=0;M<=i;M++){const v=r+M/i*o;d.x=f*Math.cos(v),d.y=f*Math.sin(v),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){const M=x*(i+1);for(let v=0;v<i;v++){const w=v+M,S=w,y=w+i+1,_=w+i+2,E=w+1;a.push(S,y,E),a.push(y,_,E)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ih(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ii extends Ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new L,u=new L,d=[],m=[],x=[],M=[];for(let v=0;v<=i;v++){const w=[],S=v/i;let y=0;v===0&&o===0?y=.5/e:v===i&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){const E=_/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+S*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),M.push(E+y,1-S),w.push(c++)}h.push(w)}for(let v=0;v<i;v++)for(let w=0;w<e;w++){const S=h[v][w+1],y=h[v][w],_=h[v+1][w],E=h[v+1][w+1];(v!==0||o>0)&&d.push(S,y,E),(v!==i-1||l<Math.PI)&&d.push(y,_,E)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class On extends Ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new L,f=new L,u=new L;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){const x=m/s*r,M=d/i*Math.PI*2;f.x=(t+e*Math.cos(M))*Math.cos(x),f.y=(t+e*Math.cos(M))*Math.sin(x),f.z=e*Math.sin(M),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){const x=(s+1)*d+m-1,M=(s+1)*(d-1)+m-1,v=(s+1)*(d-1)+m,w=(s+1)*d+m;o.push(x,M,w),o.push(M,v,w)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vs extends Ie{constructor(t=new Md(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new ht;let h=new L;const f=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function x(){for(let S=0;S<e;S++)M(S);M(r===!1?e:0),w(),v()}function M(S){h=t.getPointAt(S/e,h);const y=o.normals[S],_=o.binormals[S];for(let E=0;E<=s;E++){const C=E/s*Math.PI*2,T=Math.sin(C),g=-Math.cos(C);l.x=g*y.x+T*_.x,l.y=g*y.y+T*_.y,l.z=g*y.z+T*_.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function v(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){const _=(s+1)*(S-1)+(y-1),E=(s+1)*S+(y-1),C=(s+1)*S+y,T=(s+1)*(S-1)+y;m.push(_,E,T),m.push(E,C,T)}}function w(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new vs(new y1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class gn extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _1 extends gn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Pt extends Si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Uh extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class S1 extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class b1 extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class A1 extends Th{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}const Wl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class w1{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const E1=new w1;class Lh{constructor(t){this.manager=t!==void 0?t:E1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";const hr=new WeakMap;class T1 extends Lh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Wl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=hr.get(o);f===void 0&&(f=[],hr.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=_o("img");function l(){h(),e&&e(this);const f=hr.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Wl.remove(`image:${t}`);const u=hr.get(this)||[];for(let d=0;d<u.length;d++){const m=u[d];m.onError&&m.onError(f)}hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Dh extends Lh{constructor(t){super(t)}load(t,e,i,s){const r=new sn,o=new T1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class el extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yd extends el{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ql=new ie,$f=new L,tu=new L;class Nh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eh,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class R1 extends Nh{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Er*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class C1 extends el{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new R1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const eu=new ie,Qr=new L,Xl=new L;class P1 extends Nh{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Qr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Qr),Xl.copy(i.position),Xl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Xl),i.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),eu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu,i.coordinateSystem,i.reversedDepth)}}class nl extends el{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new P1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Fh extends ud{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class I1 extends Nh{constructor(){super(new Fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _d extends el{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new I1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class U1 extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class L1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function nu(n,t,e,i){const s=D1(i);switch(e){case td:return n*t;case xh:return n*t/s.components*s.byteLength;case Mh:return n*t/s.components*s.byteLength;case nd:return n*t*2/s.components*s.byteLength;case yh:return n*t*2/s.components*s.byteLength;case ed:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case _h:return n*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case va:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:case _c:return Math.max(n,16)*Math.max(t,8)/4;case xc:case yc:return Math.max(n,8)*Math.max(t,8)/2;case Sc:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bc:case kc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D1(n){switch(n){case vn:case Ju:return{byteLength:1,components:1};case vo:case Zu:case Hs:return{byteLength:2,components:1};case gh:case vh:return{byteLength:2,components:4};case zs:case mh:case ui:return{byteLength:4,components:1};case Qu:case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);function Sd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function N1(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){const m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){const x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var F1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O1=`#ifdef USE_ALPHAHASH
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
#endif`,z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H1=`#ifdef USE_AOMAP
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
#endif`,G1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W1=`#ifdef USE_BATCHING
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
#endif`,q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r2=`#define PI 3.141592653589793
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
} // validated`,o2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a2=`vec3 transformedNormal = objectNormal;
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
#endif`,l2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u2="gl_FragColor = linearToOutputTexel( gl_FragColor );",d2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p2=`#ifdef USE_ENVMAP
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
#endif`,m2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g2=`#ifdef USE_ENVMAP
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
#endif`,v2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x2=`#ifdef USE_ENVMAP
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
#endif`,M2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b2=`#ifdef USE_GRADIENTMAP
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
}`,A2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T2=`uniform bool receiveShadow;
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
#endif`,R2=`#ifdef USE_ENVMAP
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
#endif`,C2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L2=`PhysicalMaterial material;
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
#endif`,D2=`struct PhysicalMaterial {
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
}`,N2=`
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
#endif`,F2=`#if defined( RE_IndirectDiffuse )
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
#endif`,O2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q2=`#if defined( USE_POINTS_UV )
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
#endif`,X2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`#ifdef USE_MORPHTARGETS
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
#endif`,Q2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,ev=`#define NORMAL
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
}`,nv=`#define NORMAL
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
}`,iv=`#define PHONG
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
}`,sv=`#define PHONG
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
}`,rv=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,av=`#define TOON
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
}`,lv=`#define TOON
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
}`,cv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:F1,alphahash_pars_fragment:O1,alphamap_fragment:z1,alphamap_pars_fragment:B1,alphatest_fragment:k1,alphatest_pars_fragment:V1,aomap_fragment:H1,aomap_pars_fragment:G1,batching_pars_vertex:W1,batching_vertex:q1,begin_vertex:X1,beginnormal_vertex:j1,bsdfs:K1,iridescence_fragment:Y1,bumpmap_pars_fragment:J1,clipping_planes_fragment:Z1,clipping_planes_pars_fragment:Q1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:t2,color_fragment:e2,color_pars_fragment:n2,color_pars_vertex:i2,color_vertex:s2,common:r2,cube_uv_reflection_fragment:o2,defaultnormal_vertex:a2,displacementmap_pars_vertex:l2,displacementmap_vertex:c2,emissivemap_fragment:h2,emissivemap_pars_fragment:f2,colorspace_fragment:u2,colorspace_pars_fragment:d2,envmap_fragment:p2,envmap_common_pars_fragment:m2,envmap_pars_fragment:g2,envmap_pars_vertex:v2,envmap_physical_pars_fragment:R2,envmap_vertex:x2,fog_vertex:M2,fog_pars_vertex:y2,fog_fragment:_2,fog_pars_fragment:S2,gradientmap_pars_fragment:b2,lightmap_pars_fragment:A2,lights_lambert_fragment:w2,lights_lambert_pars_fragment:E2,lights_pars_begin:T2,lights_toon_fragment:C2,lights_toon_pars_fragment:P2,lights_phong_fragment:I2,lights_phong_pars_fragment:U2,lights_physical_fragment:L2,lights_physical_pars_fragment:D2,lights_fragment_begin:N2,lights_fragment_maps:F2,lights_fragment_end:O2,logdepthbuf_fragment:z2,logdepthbuf_pars_fragment:B2,logdepthbuf_pars_vertex:k2,logdepthbuf_vertex:V2,map_fragment:H2,map_pars_fragment:G2,map_particle_fragment:W2,map_particle_pars_fragment:q2,metalnessmap_fragment:X2,metalnessmap_pars_fragment:j2,morphinstance_vertex:K2,morphcolor_vertex:Y2,morphnormal_vertex:J2,morphtarget_pars_vertex:Z2,morphtarget_vertex:Q2,normal_fragment_begin:$2,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:ag,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:fg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:xg,shadowmap_vertex:Mg,shadowmask_pars_fragment:yg,skinbase_vertex:_g,skinning_pars_vertex:Sg,skinning_vertex:bg,skinnormal_vertex:Ag,specularmap_fragment:wg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Rg,transmission_fragment:Cg,transmission_pars_fragment:Pg,uv_pars_fragment:Ig,uv_pars_vertex:Ug,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Fg,backgroundCube_vert:Og,backgroundCube_frag:zg,cube_vert:Bg,cube_frag:kg,depth_vert:Vg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Wg,equirect_vert:qg,equirect_frag:Xg,linedashed_vert:jg,linedashed_frag:Kg,meshbasic_vert:Yg,meshbasic_frag:Jg,meshlambert_vert:Zg,meshlambert_frag:Qg,meshmatcap_vert:$g,meshmatcap_frag:tv,meshnormal_vert:ev,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:rv,meshphysical_frag:ov,meshtoon_vert:av,meshtoon_frag:lv,points_vert:cv,points_frag:hv,shadow_vert:fv,shadow_frag:uv,sprite_vert:dv,sprite_frag:pv},ft={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},gi={basic:{uniforms:dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:dn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:dn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:dn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:dn([ft.points,ft.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:dn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:dn([ft.common,ft.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:dn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:dn([ft.sprite,ft.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:dn([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:dn([ft.lights,ft.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};gi.physical={uniforms:dn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const ha={r:0,b:0,g:0},As=new An,mv=new ie;function gv(n,t,e,i,s,r,o){const a=new Ft(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1;const _=m(S);_===null?v(a,l):_&&_.isColor&&(v(_,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(S,y){const _=m(y);_&&(_.isCubeTexture||_.mapping===Ja)?(h===void 0&&(h=new Pe(new $n(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Tr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(y.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(As)),h.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,(f!==_||u!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Pe(new kn(2,2),new ni({name:"BackgroundMaterial",uniforms:Tr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function v(S,y){S.getRGB(ha,hd(n)),i.buffers.color.setClear(ha.r,ha.g,ha.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,v(a,l)},render:x,addToRenderList:M,dispose:w}}function vv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(p,b,A,U,P){let N=!1;const O=f(U,A,b);r!==O&&(r=O,c(r.object)),N=d(p,U,A,P),N&&m(p,U,A,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(p,b,A,U),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(p){return n.bindVertexArray(p)}function h(p){return n.deleteVertexArray(p)}function f(p,b,A){const U=A.wireframe===!0;let P=i[p.id];P===void 0&&(P={},i[p.id]=P);let N=P[b.id];N===void 0&&(N={},P[b.id]=N);let O=N[U];return O===void 0&&(O=u(l()),N[U]=O),O}function u(p){const b=[],A=[],U=[];for(let P=0;P<e;P++)b[P]=0,A[P]=0,U[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:A,attributeDivisors:U,object:p,attributes:{},index:null}}function d(p,b,A,U){const P=r.attributes,N=b.attributes;let O=0;const G=A.getAttributes();for(const k in G)if(G[k].location>=0){const st=P[k];let dt=N[k];if(dt===void 0&&(k==="instanceMatrix"&&p.instanceMatrix&&(dt=p.instanceMatrix),k==="instanceColor"&&p.instanceColor&&(dt=p.instanceColor)),st===void 0||st.attribute!==dt||dt&&st.data!==dt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function m(p,b,A,U){const P={},N=b.attributes;let O=0;const G=A.getAttributes();for(const k in G)if(G[k].location>=0){let st=N[k];st===void 0&&(k==="instanceMatrix"&&p.instanceMatrix&&(st=p.instanceMatrix),k==="instanceColor"&&p.instanceColor&&(st=p.instanceColor));const dt={};dt.attribute=st,st&&st.data&&(dt.data=st.data),P[k]=dt,O++}r.attributes=P,r.attributesNum=O,r.index=U}function x(){const p=r.newAttributes;for(let b=0,A=p.length;b<A;b++)p[b]=0}function M(p){v(p,0)}function v(p,b){const A=r.newAttributes,U=r.enabledAttributes,P=r.attributeDivisors;A[p]=1,U[p]===0&&(n.enableVertexAttribArray(p),U[p]=1),P[p]!==b&&(n.vertexAttribDivisor(p,b),P[p]=b)}function w(){const p=r.newAttributes,b=r.enabledAttributes;for(let A=0,U=b.length;A<U;A++)b[A]!==p[A]&&(n.disableVertexAttribArray(A),b[A]=0)}function S(p,b,A,U,P,N,O){O===!0?n.vertexAttribIPointer(p,b,A,P,N):n.vertexAttribPointer(p,b,A,U,P,N)}function y(p,b,A,U){x();const P=U.attributes,N=A.getAttributes(),O=b.defaultAttributeValues;for(const G in N){const k=N[G];if(k.location>=0){let Q=P[G];if(Q===void 0&&(G==="instanceMatrix"&&p.instanceMatrix&&(Q=p.instanceMatrix),G==="instanceColor"&&p.instanceColor&&(Q=p.instanceColor)),Q!==void 0){const st=Q.normalized,dt=Q.itemSize,It=t.get(Q);if(It===void 0)continue;const qt=It.buffer,Xt=It.type,jt=It.bytesPerElement,K=Xt===n.INT||Xt===n.UNSIGNED_INT||Q.gpuType===mh;if(Q.isInterleavedBufferAttribute){const J=Q.data,gt=J.stride,kt=Q.offset;if(J.isInstancedInterleavedBuffer){for(let At=0;At<k.locationSize;At++)v(k.location+At,J.meshPerAttribute);p.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let At=0;At<k.locationSize;At++)M(k.location+At);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let At=0;At<k.locationSize;At++)S(k.location+At,dt/k.locationSize,Xt,st,gt*jt,(kt+dt/k.locationSize*At)*jt,K)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)v(k.location+J,Q.meshPerAttribute);p.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<k.locationSize;J++)M(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let J=0;J<k.locationSize;J++)S(k.location+J,dt/k.locationSize,Xt,st,dt*jt,dt/k.locationSize*J*jt,K)}}else if(O!==void 0){const st=O[G];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(k.location,st);break;case 3:n.vertexAttrib3fv(k.location,st);break;case 4:n.vertexAttrib4fv(k.location,st);break;default:n.vertexAttrib1fv(k.location,st)}}}}w()}function _(){T();for(const p in i){const b=i[p];for(const A in b){const U=b[A];for(const P in U)h(U[P].object),delete U[P];delete b[A]}delete i[p]}}function E(p){if(i[p.id]===void 0)return;const b=i[p.id];for(const A in b){const U=b[A];for(const P in U)h(U[P].object),delete U[P];delete b[A]}delete i[p.id]}function C(p){for(const b in i){const A=i[b];if(A[p.id]===void 0)continue;const U=A[p.id];for(const P in U)h(U[P].object),delete U[P];delete A[p.id]}}function T(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:g,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:M,disableUnusedAttributes:w}}function xv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Dn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const T=C===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==vn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ui&&!T)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),M=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:_,maxSamples:E}}function yv(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new es,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,x=f.clipIntersection,M=f.clipShadows,v=n.get(f);if(!s||m===null||m.length===0||r&&!M)r?h(null):c();else{const w=r?0:i,S=w*4;let y=v.clippingState||null;l.value=y,y=h(m,u,S,d);for(let _=0;_!==S;++_)y[_]=e[_];v.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){const x=f!==null?f.length:0;let M=null;if(x!==0){if(M=l.value,m!==!0||M===null){const v=d+x*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(M===null||M.length<v)&&(M=new Float32Array(v));for(let S=0,y=d;S!==x;++S,y+=4)o.copy(f[S]).applyMatrix4(w,a),o.normal.toArray(M,y),M[y+3]=o.constant}l.value=M,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,M}}function _v(n){let t=new WeakMap;function e(o,a){return a===Ra?o.mapping=br:a===vc&&(o.mapping=Ar),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ra||a===vc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new jm(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const mr=4,iu=[.125,.215,.35,.446,.526,.582],Us=20,jl=new Fh,su=new Ft;let Kl=null,Yl=0,Jl=0,Zl=!1;const Ts=(1+Math.sqrt(5))/2,fr=1/Ts,ru=[new L(-Ts,fr,0),new L(Ts,fr,0),new L(-fr,0,Ts),new L(fr,0,Ts),new L(0,Ts,-fr),new L(0,Ts,fr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Sv=new L;class ou{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Sv}=r;Kl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kl,Yl,Jl),this._renderer.xr.enabled=Zl,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Hs,format:Dn,colorSpace:wr,depthBuffer:!1},s=au(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bv(r)),this._blurMaterial=Av(r,t,e)}return s}_compileMaterial(t){const e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,jl)}_sceneToCubeUV(t,e,i,s,r){const l=new mn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(su),f.toneMapping=ls,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new Dt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),M=new Pe(new $n,x);let v=!1;const w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,v=!0):(x.color.copy(su),v=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const _=this._cubeSize;fa(s,y*_,S>2?_:0,_,_),f.setRenderTarget(s),v&&f.render(M,l),f.render(t,l)}M.geometry.dispose(),M.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=w}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===br||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;fa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,jl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ru[(s-r-1)%ru.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Pe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Us-1),x=r/m,M=isFinite(r)?1+Math.floor(h*x):Us;M>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Us}`);const v=[];let w=0;for(let C=0;C<Us;++C){const T=C/x,g=Math.exp(-T*T/2);v.push(g),C===0?w+=g:C<M&&(w+=2*g)}for(let C=0;C<v.length;C++)v[C]=v[C]/w;u.envMap.value=t.texture,u.samples.value=M,u.weights.value=v,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-i;const y=this._sizeLods[s],_=3*y*(s>S-mr?s-S+mr:0),E=4*(this._cubeSize-y);fa(e,_,E,3*y,2*y),l.setRenderTarget(e),l.render(f,jl)}}function bv(n){const t=[],e=[],i=[];let s=n;const r=n-mr+1+iu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-mr?l=iu[o-n+mr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,M=2,v=1,w=new Float32Array(x*m*d),S=new Float32Array(M*m*d),y=new Float32Array(v*m*d);for(let E=0;E<d;E++){const C=E%3*2/3-1,T=E>2?0:-1,g=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];w.set(g,x*m*E),S.set(u,M*m*E);const p=[E,E,E,E,E,E];y.set(p,v*m*E)}const _=new Ie;_.setAttribute("position",new De(w,x)),_.setAttribute("uv",new De(S,M)),_.setAttribute("faceIndex",new De(y,v)),t.push(_),s>mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function au(n,t,e){const i=new us(n,t,e);return i.texture.mapping=Ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Av(n,t,e){const i=new Float32Array(Us),s=new L(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function lu(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function cu(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function wv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ra||l===vc,h=l===br||l===Ar;if(c||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ou(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ou(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ev(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&So("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Tv(n,t,e,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,m=f.attributes.position;let x=0;if(d!==null){const w=d.array;x=d.version;for(let S=0,y=w.length;S<y;S+=3){const _=w[S+0],E=w[S+1],C=w[S+2];u.push(_,E,E,C,C,_)}}else if(m!==void 0){const w=m.array;x=m.version;for(let S=0,y=w.length/3-1;S<y;S+=3){const _=S+0,E=S+1,C=S+2;u.push(_,E,E,C,C,_)}}else return;const M=new(sd(u)?cd:ld)(u,1);M.version=x;const v=r.get(f);v&&t.remove(v),r.set(f,M)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Rv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let M=0;for(let v=0;v<m;v++)M+=d[v];e.update(M,i,1)}function f(u,d,m,x){if(m===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<u.length;v++)c(u[v]/o,d[v],x[v]);else{M.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,m);let v=0;for(let w=0;w<m;w++)v+=d[w]*x[w];e.update(v,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Cv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pv(n,t,e){const i=new WeakMap,s=new le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let p=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",p)};var d=p;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),M===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const C=new Float32Array(_*E*4*f),T=new rd(C,_,E,f);T.type=ui,T.needsUpdate=!0;const g=y*4;for(let b=0;b<f;b++){const A=v[b],U=w[b],P=S[b],N=_*E*4*b;for(let O=0;O<A.count;O++){const G=O*g;m===!0&&(s.fromBufferAttribute(A,O),C[N+G+0]=s.x,C[N+G+1]=s.y,C[N+G+2]=s.z,C[N+G+3]=0),x===!0&&(s.fromBufferAttribute(U,O),C[N+G+4]=s.x,C[N+G+5]=s.y,C[N+G+6]=s.z,C[N+G+7]=0),M===!0&&(s.fromBufferAttribute(P,O),C[N+G+8]=s.x,C[N+G+9]=s.y,C[N+G+10]=s.z,C[N+G+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new ht(_,E)},i.set(a,u),a.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Iv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const bd=new sn,hu=new gd(1,1),Ad=new rd,wd=new Tm,Ed=new Ah,fu=[],uu=[],du=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Fr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function il(n,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Uv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Lv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function Dv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function Nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function Fv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ze(e,i))return;mu.set(i),n.uniformMatrix2fv(this.addr,!1,mu),Qe(e,i)}}function Ov(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ze(e,i))return;pu.set(i),n.uniformMatrix3fv(this.addr,!1,pu),Qe(e,i)}}function zv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ze(e,i))return;du.set(i),n.uniformMatrix4fv(this.addr,!1,du),Qe(e,i)}}function Bv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function Vv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function Hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function Gv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Wv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function Xv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function jv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hu.compareFunction=id,r=hu):r=bd,e.setTexture2D(t||r,s)}function Kv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wd,s)}function Yv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ed,s)}function Jv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ad,s)}function Zv(n){switch(n){case 5126:return Uv;case 35664:return Lv;case 35665:return Dv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return zv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return Vv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Wv;case 36295:return qv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Jv}}function Qv(n,t){n.uniform1fv(this.addr,t)}function $v(n,t){const e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function tx(n,t){const e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function ex(n,t){const e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function nx(n,t){const e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ix(n,t){const e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function sx(n,t){const e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function rx(n,t){n.uniform1iv(this.addr,t)}function ox(n,t){n.uniform2iv(this.addr,t)}function ax(n,t){n.uniform3iv(this.addr,t)}function lx(n,t){n.uniform4iv(this.addr,t)}function cx(n,t){n.uniform1uiv(this.addr,t)}function hx(n,t){n.uniform2uiv(this.addr,t)}function fx(n,t){n.uniform3uiv(this.addr,t)}function ux(n,t){n.uniform4uiv(this.addr,t)}function dx(n,t,e){const i=this.cache,s=t.length,r=il(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bd,r[o])}function px(n,t,e){const i=this.cache,s=t.length,r=il(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wd,r[o])}function mx(n,t,e){const i=this.cache,s=t.length,r=il(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ed,r[o])}function gx(n,t,e){const i=this.cache,s=t.length,r=il(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ad,r[o])}function vx(n){switch(n){case 5126:return Qv;case 35664:return $v;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return fx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}class xx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zv(e.type)}}class Mx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vx(e.type)}}class yx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ql=/(\w+)(\])?(\[|\.)?/g;function gu(n,t){n.seq.push(t),n.map[t.id]=t}function _x(n,t,e){const i=n.name,s=i.length;for(Ql.lastIndex=0;;){const r=Ql.exec(i),o=Ql.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gu(e,c===void 0?new xx(a,n,t):new Mx(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new yx(a),gu(e,f)),e=f}}}class Ma{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_x(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function vu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Sx=37297;let bx=0;function Ax(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const xu=new Zt;function wx(n){he._getMatrix(xu,he.workingColorSpace,n);const t=`mat3( ${xu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Pa:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ax(n.getShaderSource(t),a)}else return r}function Ex(n,t){const e=wx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tx(n,t){let e;switch(t){case kp:e="Linear";break;case Ku:e="Reinhard";break;case Vp:e="Cineon";break;case Hp:e="ACESFilmic";break;case Wp:e="AgX";break;case qp:e="Neutral";break;case Gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new L;function Rx(){he.getLuminanceCoefficients(ua);const n=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Px(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ix(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ro(n){return n!==""}function yu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(n){return n.replace(Ux,Dx)}const Lx=new Map;function Dx(n,t){let e=ee[t];if(e===void 0){const i=Lx.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}const Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(n){return n.replace(Nx,Fx)}function Fx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ox(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case br:case Ar:t="ENVMAP_TYPE_CUBE";break;case Ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ar&&(t="ENVMAP_MODE_REFRACTION"),t}function kx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ka:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case Ya:t="ENVMAP_BLENDING_ADD";break}return t}function Vx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Hx(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Ox(e),c=zx(e),h=Bx(e),f=kx(e),u=Vx(e),d=Cx(e),m=Px(r),x=s.createProgram();let M,v,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ro).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ro).join(`
`),v.length>0&&(v+=`
`)):(M=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),v=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?ee.tonemapping_pars_fragment:"",e.toneMapping!==ls?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Ex("linearToOutputTexel",e.outputColorSpace),Rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),o=Yc(o),o=yu(o,e),o=_u(o,e),a=Yc(a),a=yu(a,e),a=_u(a,e),o=Su(o),a=Su(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",e.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const S=w+M+o,y=w+v+a,_=vu(s,s.VERTEX_SHADER,S),E=vu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,_),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(b){if(n.debug.checkShaderErrors){const A=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(E)||"",N=A.trim(),O=U.trim(),G=P.trim();let k=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,E);else{const st=Mu(s,_,"vertex"),dt=Mu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+st+`
`+dt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||G==="")&&(Q=!1);Q&&(b.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:M},fragmentShader:{log:G,prefix:v}})}s.deleteShader(_),s.deleteShader(E),T=new Ma(s,x),g=Ix(s,x)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let g;this.getAttributes=function(){return g===void 0&&C(this),g};let p=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(x,Sx)),p},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=E,this}let Gx=0;class Wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new qx(t),e.set(t,i)),i}}class qx{constructor(t){this.id=Gx++,this.code=t,this.usedTimes=0}}function Xx(n,t,e,i,s,r,o){const a=new od,l=new Wx,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return c.add(g),g===0?"uv":`uv${g}`}function M(g,p,b,A,U){const P=A.fog,N=U.geometry,O=g.isMeshStandardMaterial?A.environment:null,G=(g.isMeshStandardMaterial?e:t).get(g.envMap||O),k=G&&G.mapping===Ja?G.image.height:null,Q=m[g.type];g.precision!==null&&(d=s.getMaxPrecision(g.precision),d!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));const st=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,dt=st!==void 0?st.length:0;let It=0;N.morphAttributes.position!==void 0&&(It=1),N.morphAttributes.normal!==void 0&&(It=2),N.morphAttributes.color!==void 0&&(It=3);let qt,Xt,jt,K;if(Q){const de=gi[Q];qt=de.vertexShader,Xt=de.fragmentShader}else qt=g.vertexShader,Xt=g.fragmentShader,l.update(g),jt=l.getVertexShaderID(g),K=l.getFragmentShaderID(g);const J=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),kt=U.isInstancedMesh===!0,At=U.isBatchedMesh===!0,se=!!g.map,Ge=!!g.matcap,z=!!G,Ue=!!g.aoMap,Yt=!!g.lightMap,Gt=!!g.bumpMap,St=!!g.normalMap,Le=!!g.displacementMap,bt=!!g.emissiveMap,te=!!g.metalnessMap,$e=!!g.roughnessMap,Be=g.anisotropy>0,D=g.clearcoat>0,R=g.dispersion>0,W=g.iridescence>0,Y=g.sheen>0,tt=g.transmission>0,j=Be&&!!g.anisotropyMap,Rt=D&&!!g.clearcoatMap,at=D&&!!g.clearcoatNormalMap,wt=D&&!!g.clearcoatRoughnessMap,Et=W&&!!g.iridescenceMap,rt=W&&!!g.iridescenceThicknessMap,mt=Y&&!!g.sheenColorMap,Vt=Y&&!!g.sheenRoughnessMap,Tt=!!g.specularMap,ut=!!g.specularColorMap,Jt=!!g.specularIntensityMap,B=tt&&!!g.transmissionMap,ot=tt&&!!g.thicknessMap,ct=!!g.gradientMap,Mt=!!g.alphaMap,nt=g.alphaTest>0,Z=!!g.alphaHash,_t=!!g.extensions;let Kt=ls;g.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Kt=n.toneMapping);const Ae={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:qt,fragmentShader:Xt,defines:g.defines,customVertexShaderID:jt,customFragmentShaderID:K,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:At,batchingColor:At&&U._colorsTexture!==null,instancing:kt,instancingColor:kt&&U.instanceColor!==null,instancingMorph:kt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:wr,alphaToCoverage:!!g.alphaToCoverage,map:se,matcap:Ge,envMap:z,envMapMode:z&&G.mapping,envMapCubeUVHeight:k,aoMap:Ue,lightMap:Yt,bumpMap:Gt,normalMap:St,displacementMap:u&&Le,emissiveMap:bt,normalMapObjectSpace:St&&g.normalMapType===Jp,normalMapTangentSpace:St&&g.normalMapType===Za,metalnessMap:te,roughnessMap:$e,anisotropy:Be,anisotropyMap:j,clearcoat:D,clearcoatMap:Rt,clearcoatNormalMap:at,clearcoatRoughnessMap:wt,dispersion:R,iridescence:W,iridescenceMap:Et,iridescenceThicknessMap:rt,sheen:Y,sheenColorMap:mt,sheenRoughnessMap:Vt,specularMap:Tt,specularColorMap:ut,specularIntensityMap:Jt,transmission:tt,transmissionMap:B,thicknessMap:ot,gradientMap:ct,opaque:g.transparent===!1&&g.blending===Ds&&g.alphaToCoverage===!1,alphaMap:Mt,alphaTest:nt,alphaHash:Z,combine:g.combine,mapUv:se&&x(g.map.channel),aoMapUv:Ue&&x(g.aoMap.channel),lightMapUv:Yt&&x(g.lightMap.channel),bumpMapUv:Gt&&x(g.bumpMap.channel),normalMapUv:St&&x(g.normalMap.channel),displacementMapUv:Le&&x(g.displacementMap.channel),emissiveMapUv:bt&&x(g.emissiveMap.channel),metalnessMapUv:te&&x(g.metalnessMap.channel),roughnessMapUv:$e&&x(g.roughnessMap.channel),anisotropyMapUv:j&&x(g.anisotropyMap.channel),clearcoatMapUv:Rt&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(g.sheenRoughnessMap.channel),specularMapUv:Tt&&x(g.specularMap.channel),specularColorMapUv:ut&&x(g.specularColorMap.channel),specularIntensityMapUv:Jt&&x(g.specularIntensityMap.channel),transmissionMapUv:B&&x(g.transmissionMap.channel),thicknessMapUv:ot&&x(g.thicknessMap.channel),alphaMapUv:Mt&&x(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||Be),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(se||Mt),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:It,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:se&&g.map.isVideoTexture===!0&&he.getTransfer(g.map.colorSpace)===ye,decodeVideoTextureEmissive:bt&&g.emissiveMap.isVideoTexture===!0&&he.getTransfer(g.emissiveMap.colorSpace)===ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Oe,flipSided:g.side===Sn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:_t&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&g.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function v(g){const p=[];if(g.shaderID?p.push(g.shaderID):(p.push(g.customVertexShaderID),p.push(g.customFragmentShaderID)),g.defines!==void 0)for(const b in g.defines)p.push(b),p.push(g.defines[b]);return g.isRawShaderMaterial===!1&&(w(p,g),S(p,g),p.push(n.outputColorSpace)),p.push(g.customProgramCacheKey),p.join()}function w(g,p){g.push(p.precision),g.push(p.outputColorSpace),g.push(p.envMapMode),g.push(p.envMapCubeUVHeight),g.push(p.mapUv),g.push(p.alphaMapUv),g.push(p.lightMapUv),g.push(p.aoMapUv),g.push(p.bumpMapUv),g.push(p.normalMapUv),g.push(p.displacementMapUv),g.push(p.emissiveMapUv),g.push(p.metalnessMapUv),g.push(p.roughnessMapUv),g.push(p.anisotropyMapUv),g.push(p.clearcoatMapUv),g.push(p.clearcoatNormalMapUv),g.push(p.clearcoatRoughnessMapUv),g.push(p.iridescenceMapUv),g.push(p.iridescenceThicknessMapUv),g.push(p.sheenColorMapUv),g.push(p.sheenRoughnessMapUv),g.push(p.specularMapUv),g.push(p.specularColorMapUv),g.push(p.specularIntensityMapUv),g.push(p.transmissionMapUv),g.push(p.thicknessMapUv),g.push(p.combine),g.push(p.fogExp2),g.push(p.sizeAttenuation),g.push(p.morphTargetsCount),g.push(p.morphAttributeCount),g.push(p.numDirLights),g.push(p.numPointLights),g.push(p.numSpotLights),g.push(p.numSpotLightMaps),g.push(p.numHemiLights),g.push(p.numRectAreaLights),g.push(p.numDirLightShadows),g.push(p.numPointLightShadows),g.push(p.numSpotLightShadows),g.push(p.numSpotLightShadowsWithMaps),g.push(p.numLightProbes),g.push(p.shadowMapType),g.push(p.toneMapping),g.push(p.numClippingPlanes),g.push(p.numClipIntersection),g.push(p.depthPacking)}function S(g,p){a.disableAll(),p.supportsVertexTextures&&a.enable(0),p.instancing&&a.enable(1),p.instancingColor&&a.enable(2),p.instancingMorph&&a.enable(3),p.matcap&&a.enable(4),p.envMap&&a.enable(5),p.normalMapObjectSpace&&a.enable(6),p.normalMapTangentSpace&&a.enable(7),p.clearcoat&&a.enable(8),p.iridescence&&a.enable(9),p.alphaTest&&a.enable(10),p.vertexColors&&a.enable(11),p.vertexAlphas&&a.enable(12),p.vertexUv1s&&a.enable(13),p.vertexUv2s&&a.enable(14),p.vertexUv3s&&a.enable(15),p.vertexTangents&&a.enable(16),p.anisotropy&&a.enable(17),p.alphaHash&&a.enable(18),p.batching&&a.enable(19),p.dispersion&&a.enable(20),p.batchingColor&&a.enable(21),p.gradientMap&&a.enable(22),g.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),g.push(a.mask)}function y(g){const p=m[g.type];let b;if(p){const A=gi[p];b=fd.clone(A.uniforms)}else b=g.uniforms;return b}function _(g,p){let b;for(let A=0,U=h.length;A<U;A++){const P=h[A];if(P.cacheKey===p){b=P,++b.usedTimes;break}}return b===void 0&&(b=new Hx(n,p,g,r),h.push(b)),b}function E(g){if(--g.usedTimes===0){const p=h.indexOf(g);h[p]=h[h.length-1],h.pop(),g.destroy()}}function C(g){l.remove(g)}function T(){l.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:T}}function jx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Kx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Au(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,m,x,M){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:M},n[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=d,v.groupOrder=m,v.renderOrder=f.renderOrder,v.z=x,v.group=M),t++,v}function a(f,u,d,m,x,M){const v=o(f,u,d,m,x,M);d.transmission>0?i.push(v):d.transparent===!0?s.push(v):e.push(v)}function l(f,u,d,m,x,M){const v=o(f,u,d,m,x,M);d.transmission>0?i.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function c(f,u){e.length>1&&e.sort(f||Kx),i.length>1&&i.sort(u||Au),s.length>1&&s.sort(u||Au)}function h(){for(let f=t,u=n.length;f<u;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Yx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new wu,n.set(i,[o])):s>=r.length?(o=new wu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Zx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Qx=0;function $x(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function tM(n){const t=new Jx,e=Zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new ie,o=new ie;function a(c){let h=0,f=0,u=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let d=0,m=0,x=0,M=0,v=0,w=0,S=0,y=0,_=0,E=0,C=0;c.sort($x);for(let g=0,p=c.length;g<p;g++){const b=c[g],A=b.color,U=b.intensity,P=b.distance,N=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=A.r*U,f+=A.g*U,u+=A.b*U;else if(b.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(b.sh.coefficients[O],U);C++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const G=b.shadow,k=e.get(b);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=b.shadow.matrix,w++}i.directional[d]=O,d++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(A).multiplyScalar(U),O.distance=P,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,i.spot[x]=O;const G=b.shadow;if(b.map&&(i.spotLightMap[_]=b.map,_++,G.updateMatrices(b),b.castShadow&&E++),i.spotLightMatrix[x]=G.matrix,b.castShadow){const k=e.get(b);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=N,y++}x++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(A).multiplyScalar(U),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),i.rectArea[M]=O,M++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const G=b.shadow,k=e.get(b);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=b.shadow.matrix,S++}i.point[m]=O,m++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(U),O.groundColor.copy(b.groundColor).multiplyScalar(U),i.hemi[v]=O,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const T=i.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==M||T.hemiLength!==v||T.numDirectionalShadows!==w||T.numPointShadows!==S||T.numSpotShadows!==y||T.numSpotMaps!==_||T.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+_-E,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,T.directionalLength=d,T.pointLength=m,T.spotLength=x,T.rectAreaLength=M,T.hemiLength=v,T.numDirectionalShadows=w,T.numPointShadows=S,T.numSpotShadows=y,T.numSpotMaps=_,T.numLightProbes=C,i.version=Qx++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0;const M=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const S=c[v];if(S.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(M),f++}else if(S.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(M),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(M),d++}else if(S.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(M),o.identity(),r.copy(S.matrixWorld),r.premultiply(M),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(M),u++}else if(S.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(M),x++}}}return{setup:a,setupView:l,state:i}}function Eu(n){const t=new tM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function eM(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Eu(n),t.set(s,[a])):r>=o.length?(a=new Eu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`;function sM(n,t,e){let i=new Eh;const s=new ht,r=new ht,o=new le,a=new S1({depthPacking:Yp}),l=new b1,c={},h=e.maxTextureSize,f={[zi]:Sn,[Sn]:zi,[Oe]:Oe},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ie;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Pe(m,u),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let v=this.type;this.render=function(E,C,T){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||E.length===0)return;const g=n.getRenderTarget(),p=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),A=n.state;A.setBlending(as),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const U=v!==Ci&&this.type===Ci,P=v===Ci&&this.type!==Ci;for(let N=0,O=E.length;N<O;N++){const G=E[N],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Q=k.getFrameExtents();if(s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y)),k.map===null||U===!0||P===!0){const dt=this.type!==Ci?{minFilter:Fn,magFilter:Fn}:{};k.map!==null&&k.map.dispose(),k.map=new us(s.x,s.y,dt),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const st=k.getViewportCount();for(let dt=0;dt<st;dt++){const It=k.getViewport(dt);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),A.viewport(o),k.updateMatrices(G,dt),i=k.getFrustum(),y(C,T,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===Ci&&w(k,T),k.needsUpdate=!1}v=this.type,M.needsUpdate=!1,n.setRenderTarget(g,p,b)};function w(E,C){const T=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new us(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,T,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,T,d,x,null)}function S(E,C,T,g){let p=null;const b=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)p=b;else if(p=T.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const A=p.uuid,U=C.uuid;let P=c[A];P===void 0&&(P={},c[A]=P);let N=P[U];N===void 0&&(N=p.clone(),P[U]=N,C.addEventListener("dispose",_)),p=N}if(p.visible=C.visible,p.wireframe=C.wireframe,g===Ci?p.side=C.shadowSide!==null?C.shadowSide:C.side:p.side=C.shadowSide!==null?C.shadowSide:f[C.side],p.alphaMap=C.alphaMap,p.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,p.map=C.map,p.clipShadows=C.clipShadows,p.clippingPlanes=C.clippingPlanes,p.clipIntersection=C.clipIntersection,p.displacementMap=C.displacementMap,p.displacementScale=C.displacementScale,p.displacementBias=C.displacementBias,p.wireframeLinewidth=C.wireframeLinewidth,p.linewidth=C.linewidth,T.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const A=n.properties.get(p);A.light=T}return p}function y(E,C,T,g,p){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&p===Ci)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const U=t.update(E),P=E.material;if(Array.isArray(P)){const N=U.groups;for(let O=0,G=N.length;O<G;O++){const k=N[O],Q=P[k.materialIndex];if(Q&&Q.visible){const st=S(E,Q,g,p);E.onBeforeShadow(n,E,C,T,U,st,k),n.renderBufferDirect(T,null,U,st,E,k),E.onAfterShadow(n,E,C,T,U,st,k)}}}else if(P.visible){const N=S(E,P,g,p);E.onBeforeShadow(n,E,C,T,U,N,null),n.renderBufferDirect(T,null,U,N,E,null),E.onAfterShadow(n,E,C,T,U,N,null)}}const A=E.children;for(let U=0,P=A.length;U<P;U++)y(A[U],C,T,g,p)}function _(E){E.target.removeEventListener("dispose",_);for(const T in c){const g=c[T],p=E.target.uuid;p in g&&(g[p].dispose(),delete g[p])}}}const rM={[hc]:fc,[uc]:mc,[dc]:gc,[Sr]:pc,[fc]:hc,[mc]:uc,[gc]:dc,[pc]:Sr};function oM(n,t){function e(){let B=!1;const ot=new le;let ct=null;const Mt=new le(0,0,0,0);return{setMask:function(nt){ct!==nt&&!B&&(n.colorMask(nt,nt,nt,nt),ct=nt)},setLocked:function(nt){B=nt},setClear:function(nt,Z,_t,Kt,Ae){Ae===!0&&(nt*=Kt,Z*=Kt,_t*=Kt),ot.set(nt,Z,_t,Kt),Mt.equals(ot)===!1&&(n.clearColor(nt,Z,_t,Kt),Mt.copy(ot))},reset:function(){B=!1,ct=null,Mt.set(-1,0,0,0)}}}function i(){let B=!1,ot=!1,ct=null,Mt=null,nt=null;return{setReversed:function(Z){if(ot!==Z){const _t=t.get("EXT_clip_control");Z?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),ot=Z;const Kt=nt;nt=null,this.setClear(Kt)}},getReversed:function(){return ot},setTest:function(Z){Z?J(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Z){ct!==Z&&!B&&(n.depthMask(Z),ct=Z)},setFunc:function(Z){if(ot&&(Z=rM[Z]),Mt!==Z){switch(Z){case hc:n.depthFunc(n.NEVER);break;case fc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=Z}},setLocked:function(Z){B=Z},setClear:function(Z){nt!==Z&&(ot&&(Z=1-Z),n.clearDepth(Z),nt=Z)},reset:function(){B=!1,ct=null,Mt=null,nt=null,ot=!1}}}function s(){let B=!1,ot=null,ct=null,Mt=null,nt=null,Z=null,_t=null,Kt=null,Ae=null;return{setTest:function(de){B||(de?J(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(de){ot!==de&&!B&&(n.stencilMask(de),ot=de)},setFunc:function(de,bi,mi){(ct!==de||Mt!==bi||nt!==mi)&&(n.stencilFunc(de,bi,mi),ct=de,Mt=bi,nt=mi)},setOp:function(de,bi,mi){(Z!==de||_t!==bi||Kt!==mi)&&(n.stencilOp(de,bi,mi),Z=de,_t=bi,Kt=mi)},setLocked:function(de){B=de},setClear:function(de){Ae!==de&&(n.clearStencil(de),Ae=de)},reset:function(){B=!1,ot=null,ct=null,Mt=null,nt=null,Z=null,_t=null,Kt=null,Ae=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],m=null,x=!1,M=null,v=null,w=null,S=null,y=null,_=null,E=null,C=new Ft(0,0,0),T=0,g=!1,p=null,b=null,A=null,U=null,P=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,G=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=G>=2);let Q=null,st={};const dt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),qt=new le().fromArray(dt),Xt=new le().fromArray(It);function jt(B,ot,ct,Mt){const nt=new Uint8Array(4),Z=n.createTexture();n.bindTexture(B,Z),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<ct;_t++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(ot+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return Z}const K={};K[n.TEXTURE_2D]=jt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(Sr),Gt(!1),St(df),J(n.CULL_FACE),Ue(as);function J(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function gt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function kt(B,ot){return f[B]!==ot?(n.bindFramebuffer(B,ot),f[B]=ot,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ot),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function At(B,ot){let ct=d,Mt=!1;if(B){ct=u.get(ot),ct===void 0&&(ct=[],u.set(ot,ct));const nt=B.textures;if(ct.length!==nt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,_t=nt.length;Z<_t;Z++)ct[Z]=n.COLOR_ATTACHMENT0+Z;ct.length=nt.length,Mt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(ct)}function se(B){return m!==B?(n.useProgram(B),m=B,!0):!1}const Ge={[Is]:n.FUNC_ADD,[Sp]:n.FUNC_SUBTRACT,[bp]:n.FUNC_REVERSE_SUBTRACT};Ge[Ap]=n.MIN,Ge[wp]=n.MAX;const z={[Ep]:n.ZERO,[Tp]:n.ONE,[Rp]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[Dp]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Pp]:n.DST_ALPHA,[Cp]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[Lp]:n.ONE_MINUS_DST_COLOR,[Ip]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Fp]:n.ONE_MINUS_CONSTANT_COLOR,[Op]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ue(B,ot,ct,Mt,nt,Z,_t,Kt,Ae,de){if(B===as){x===!0&&(gt(n.BLEND),x=!1);return}if(x===!1&&(J(n.BLEND),x=!0),B!==_p){if(B!==M||de!==g){if((v!==Is||y!==Is)&&(n.blendEquation(n.FUNC_ADD),v=Is,y=Is),de)switch(B){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bn:n.blendFunc(n.ONE,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,S=null,_=null,E=null,C.set(0,0,0),T=0,M=B,g=de}return}nt=nt||ot,Z=Z||ct,_t=_t||Mt,(ot!==v||nt!==y)&&(n.blendEquationSeparate(Ge[ot],Ge[nt]),v=ot,y=nt),(ct!==w||Mt!==S||Z!==_||_t!==E)&&(n.blendFuncSeparate(z[ct],z[Mt],z[Z],z[_t]),w=ct,S=Mt,_=Z,E=_t),(Kt.equals(C)===!1||Ae!==T)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Ae),C.copy(Kt),T=Ae),M=B,g=!1}function Yt(B,ot){B.side===Oe?gt(n.CULL_FACE):J(n.CULL_FACE);let ct=B.side===Sn;ot&&(ct=!ct),Gt(ct),B.blending===Ds&&B.transparent===!1?Ue(as):Ue(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const Mt=B.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(B){p!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),p=B)}function St(B){B!==Mp?(J(n.CULL_FACE),B!==b&&(B===df?n.cullFace(n.BACK):B===yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),b=B}function Le(B){B!==A&&(O&&n.lineWidth(B),A=B)}function bt(B,ot,ct){B?(J(n.POLYGON_OFFSET_FILL),(U!==ot||P!==ct)&&(n.polygonOffset(ot,ct),U=ot,P=ct)):gt(n.POLYGON_OFFSET_FILL)}function te(B){B?J(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function $e(B){B===void 0&&(B=n.TEXTURE0+N-1),Q!==B&&(n.activeTexture(B),Q=B)}function Be(B,ot,ct){ct===void 0&&(Q===null?ct=n.TEXTURE0+N-1:ct=Q);let Mt=st[ct];Mt===void 0&&(Mt={type:void 0,texture:void 0},st[ct]=Mt),(Mt.type!==B||Mt.texture!==ot)&&(Q!==ct&&(n.activeTexture(ct),Q=ct),n.bindTexture(B,ot||K[B]),Mt.type=B,Mt.texture=ot)}function D(){const B=st[Q];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(B){qt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),qt.copy(B))}function Vt(B){Xt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Xt.copy(B))}function Tt(B,ot){let ct=c.get(ot);ct===void 0&&(ct=new WeakMap,c.set(ot,ct));let Mt=ct.get(B);Mt===void 0&&(Mt=n.getUniformBlockIndex(ot,B.name),ct.set(B,Mt))}function ut(B,ot){const Mt=c.get(ot).get(B);l.get(ot)!==Mt&&(n.uniformBlockBinding(ot,Mt,B.__bindingPointIndex),l.set(ot,Mt))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,st={},f={},u=new WeakMap,d=[],m=null,x=!1,M=null,v=null,w=null,S=null,y=null,_=null,E=null,C=new Ft(0,0,0),T=0,g=!1,p=null,b=null,A=null,U=null,P=null,qt.set(0,0,n.canvas.width,n.canvas.height),Xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:gt,bindFramebuffer:kt,drawBuffers:At,useProgram:se,setBlending:Ue,setMaterial:Yt,setFlipSided:Gt,setCullFace:St,setLineWidth:Le,setPolygonOffset:bt,setScissorTest:te,activeTexture:$e,bindTexture:Be,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:W,texImage2D:Et,texImage3D:rt,updateUBOMapping:Tt,uniformBlockBinding:ut,texStorage2D:at,texStorage3D:wt,texSubImage2D:Y,texSubImage3D:tt,compressedTexSubImage2D:j,compressedTexSubImage3D:Rt,scissor:mt,viewport:Vt,reset:Jt}}function aM(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,R){return d?new OffscreenCanvas(D,R):_o("canvas")}function x(D,R,W){let Y=1;const tt=Be(D);if((tt.width>W||tt.height>W)&&(Y=W/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const j=Math.floor(Y*tt.width),Rt=Math.floor(Y*tt.height);f===void 0&&(f=m(j,Rt));const at=R?m(j,Rt):f;return at.width=j,at.height=Rt,at.getContext("2d").drawImage(D,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+Rt+")."),at}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function M(D){return D.generateMipmaps}function v(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,R,W,Y,tt=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=R;if(R===n.RED&&(W===n.FLOAT&&(j=n.R32F),W===n.HALF_FLOAT&&(j=n.R16F),W===n.UNSIGNED_BYTE&&(j=n.R8)),R===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.R8UI),W===n.UNSIGNED_SHORT&&(j=n.R16UI),W===n.UNSIGNED_INT&&(j=n.R32UI),W===n.BYTE&&(j=n.R8I),W===n.SHORT&&(j=n.R16I),W===n.INT&&(j=n.R32I)),R===n.RG&&(W===n.FLOAT&&(j=n.RG32F),W===n.HALF_FLOAT&&(j=n.RG16F),W===n.UNSIGNED_BYTE&&(j=n.RG8)),R===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RG8UI),W===n.UNSIGNED_SHORT&&(j=n.RG16UI),W===n.UNSIGNED_INT&&(j=n.RG32UI),W===n.BYTE&&(j=n.RG8I),W===n.SHORT&&(j=n.RG16I),W===n.INT&&(j=n.RG32I)),R===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGB8UI),W===n.UNSIGNED_SHORT&&(j=n.RGB16UI),W===n.UNSIGNED_INT&&(j=n.RGB32UI),W===n.BYTE&&(j=n.RGB8I),W===n.SHORT&&(j=n.RGB16I),W===n.INT&&(j=n.RGB32I)),R===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),W===n.UNSIGNED_INT&&(j=n.RGBA32UI),W===n.BYTE&&(j=n.RGBA8I),W===n.SHORT&&(j=n.RGBA16I),W===n.INT&&(j=n.RGBA32I)),R===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),R===n.RGBA){const Rt=tt?Pa:he.getTransfer(Y);W===n.FLOAT&&(j=n.RGBA32F),W===n.HALF_FLOAT&&(j=n.RGBA16F),W===n.UNSIGNED_BYTE&&(j=Rt===ye?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(D,R){let W;return D?R===null||R===zs||R===xo?W=n.DEPTH24_STENCIL8:R===ui?W=n.DEPTH32F_STENCIL8:R===vo&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===zs||R===xo?W=n.DEPTH_COMPONENT24:R===ui?W=n.DEPTH_COMPONENT32F:R===vo&&(W=n.DEPTH_COMPONENT16),W}function _(D,R){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Fn&&D.minFilter!==Ln?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function E(D){const R=D.target;R.removeEventListener("dispose",E),T(R),R.isVideoTexture&&h.delete(R)}function C(D){const R=D.target;R.removeEventListener("dispose",C),p(R)}function T(D){const R=i.get(D);if(R.__webglInit===void 0)return;const W=D.source,Y=u.get(W);if(Y){const tt=Y[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&g(D),Object.keys(Y).length===0&&u.delete(W)}i.remove(D)}function g(D){const R=i.get(D);n.deleteTexture(R.__webglTexture);const W=D.source,Y=u.get(W);delete Y[R.__cacheKey],o.memory.textures--}function p(D){const R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(R.__webglFramebuffer[Y]))for(let tt=0;tt<R.__webglFramebuffer[Y].length;tt++)n.deleteFramebuffer(R.__webglFramebuffer[Y][tt]);else n.deleteFramebuffer(R.__webglFramebuffer[Y]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[Y])}else{if(Array.isArray(R.__webglFramebuffer))for(let Y=0;Y<R.__webglFramebuffer.length;Y++)n.deleteFramebuffer(R.__webglFramebuffer[Y]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Y=0;Y<R.__webglColorRenderbuffer.length;Y++)R.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[Y]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const W=D.textures;for(let Y=0,tt=W.length;Y<tt;Y++){const j=i.get(W[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(W[Y])}i.remove(D)}let b=0;function A(){b=0}function U(){const D=b;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),b+=1,D}function P(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function N(D,R){const W=i.get(D);if(D.isVideoTexture&&te(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const Y=D.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,D,R);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+R)}function O(D,R){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){K(W,D,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+R)}function G(D,R){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){K(W,D,R);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+R)}function k(D,R){const W=i.get(D);if(D.version>0&&W.__version!==D.version){J(W,D,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+R)}const Q={[Os]:n.REPEAT,[Ls]:n.CLAMP_TO_EDGE,[Ca]:n.MIRRORED_REPEAT},st={[Fn]:n.NEAREST,[jp]:n.NEAREST_MIPMAP_NEAREST,[Fo]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},dt={[Zp]:n.NEVER,[im]:n.ALWAYS,[Qp]:n.LESS,[id]:n.LEQUAL,[$p]:n.EQUAL,[nm]:n.GEQUAL,[tm]:n.GREATER,[em]:n.NOTEQUAL};function It(D,R){if(R.type===ui&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ln||R.magFilter===pl||R.magFilter===Fo||R.magFilter===vi||R.minFilter===Ln||R.minFilter===pl||R.minFilter===Fo||R.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Q[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Q[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Q[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,st[R.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,st[R.minFilter]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,dt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Fn||R.minFilter!==Fo&&R.minFilter!==vi||R.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function qt(D,R){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",E));const Y=R.source;let tt=u.get(Y);tt===void 0&&(tt={},u.set(Y,tt));const j=P(R);if(j!==D.__cacheKey){tt[j]===void 0&&(tt[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[j].usedTimes++;const Rt=tt[D.__cacheKey];Rt!==void 0&&(tt[D.__cacheKey].usedTimes--,Rt.usedTimes===0&&g(R)),D.__cacheKey=j,D.__webglTexture=tt[j].texture}return W}function Xt(D,R,W){return Math.floor(Math.floor(D/W)/R)}function jt(D,R,W,Y){const j=D.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,W,Y,R.data);else{j.sort((rt,mt)=>rt.start-mt.start);let Rt=0;for(let rt=1;rt<j.length;rt++){const mt=j[Rt],Vt=j[rt],Tt=mt.start+mt.count,ut=Xt(Vt.start,R.width,4),Jt=Xt(mt.start,R.width,4);Vt.start<=Tt+1&&ut===Jt&&Xt(Vt.start+Vt.count-1,R.width,4)===ut?mt.count=Math.max(mt.count,Vt.start+Vt.count-mt.start):(++Rt,j[Rt]=Vt)}j.length=Rt+1;const at=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Et=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let rt=0,mt=j.length;rt<mt;rt++){const Vt=j[rt],Tt=Math.floor(Vt.start/4),ut=Math.ceil(Vt.count/4),Jt=Tt%R.width,B=Math.floor(Tt/R.width),ot=ut,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,Jt,B,ot,ct,W,Y,R.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,at),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Et)}}function K(D,R,W){let Y=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Y=n.TEXTURE_3D);const tt=qt(D,R),j=R.source;e.bindTexture(Y,D.__webglTexture,n.TEXTURE0+W);const Rt=i.get(j);if(j.version!==Rt.__version||tt===!0){e.activeTexture(n.TEXTURE0+W);const at=he.getPrimaries(he.workingColorSpace),wt=R.colorSpace===ns?null:he.getPrimaries(R.colorSpace),Et=R.colorSpace===ns||at===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let rt=x(R.image,!1,s.maxTextureSize);rt=$e(R,rt);const mt=r.convert(R.format,R.colorSpace),Vt=r.convert(R.type);let Tt=S(R.internalFormat,mt,Vt,R.colorSpace,R.isVideoTexture);It(Y,R);let ut;const Jt=R.mipmaps,B=R.isVideoTexture!==!0,ot=Rt.__version===void 0||tt===!0,ct=j.dataReady,Mt=_(R,rt);if(R.isDepthTexture)Tt=y(R.format===yo,R.type),ot&&(B?e.texStorage2D(n.TEXTURE_2D,1,Tt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Tt,rt.width,rt.height,0,mt,Vt,null));else if(R.isDataTexture)if(Jt.length>0){B&&ot&&e.texStorage2D(n.TEXTURE_2D,Mt,Tt,Jt[0].width,Jt[0].height);for(let nt=0,Z=Jt.length;nt<Z;nt++)ut=Jt[nt],B?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,mt,Vt,ut.data):e.texImage2D(n.TEXTURE_2D,nt,Tt,ut.width,ut.height,0,mt,Vt,ut.data);R.generateMipmaps=!1}else B?(ot&&e.texStorage2D(n.TEXTURE_2D,Mt,Tt,rt.width,rt.height),ct&&jt(R,rt,mt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Tt,rt.width,rt.height,0,mt,Vt,rt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){B&&ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Tt,Jt[0].width,Jt[0].height,rt.depth);for(let nt=0,Z=Jt.length;nt<Z;nt++)if(ut=Jt[nt],R.format!==Dn)if(mt!==null)if(B){if(ct)if(R.layerUpdates.size>0){const _t=nu(ut.width,ut.height,R.format,R.type);for(const Kt of R.layerUpdates){const Ae=ut.data.subarray(Kt*_t/ut.data.BYTES_PER_ELEMENT,(Kt+1)*_t/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Kt,ut.width,ut.height,1,mt,Ae)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,rt.depth,mt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Tt,ut.width,ut.height,rt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,rt.depth,mt,Vt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Tt,ut.width,ut.height,rt.depth,0,mt,Vt,ut.data)}else{B&&ot&&e.texStorage2D(n.TEXTURE_2D,Mt,Tt,Jt[0].width,Jt[0].height);for(let nt=0,Z=Jt.length;nt<Z;nt++)ut=Jt[nt],R.format!==Dn?mt!==null?B?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,mt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Tt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,mt,Vt,ut.data):e.texImage2D(n.TEXTURE_2D,nt,Tt,ut.width,ut.height,0,mt,Vt,ut.data)}else if(R.isDataArrayTexture)if(B){if(ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Tt,rt.width,rt.height,rt.depth),ct)if(R.layerUpdates.size>0){const nt=nu(rt.width,rt.height,R.format,R.type);for(const Z of R.layerUpdates){const _t=rt.data.subarray(Z*nt/rt.data.BYTES_PER_ELEMENT,(Z+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,rt.width,rt.height,1,mt,Vt,_t)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,mt,Vt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,rt.width,rt.height,rt.depth,0,mt,Vt,rt.data);else if(R.isData3DTexture)B?(ot&&e.texStorage3D(n.TEXTURE_3D,Mt,Tt,rt.width,rt.height,rt.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,mt,Vt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,rt.width,rt.height,rt.depth,0,mt,Vt,rt.data);else if(R.isFramebufferTexture){if(ot)if(B)e.texStorage2D(n.TEXTURE_2D,Mt,Tt,rt.width,rt.height);else{let nt=rt.width,Z=rt.height;for(let _t=0;_t<Mt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Tt,nt,Z,0,mt,Vt,null),nt>>=1,Z>>=1}}else if(Jt.length>0){if(B&&ot){const nt=Be(Jt[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Tt,nt.width,nt.height)}for(let nt=0,Z=Jt.length;nt<Z;nt++)ut=Jt[nt],B?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,mt,Vt,ut):e.texImage2D(n.TEXTURE_2D,nt,Tt,mt,Vt,ut);R.generateMipmaps=!1}else if(B){if(ot){const nt=Be(rt);e.texStorage2D(n.TEXTURE_2D,Mt,Tt,nt.width,nt.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Vt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Tt,mt,Vt,rt);M(R)&&v(Y),Rt.__version=j.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function J(D,R,W){if(R.image.length!==6)return;const Y=qt(D,R),tt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);const j=i.get(tt);if(tt.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+W);const Rt=he.getPrimaries(he.workingColorSpace),at=R.colorSpace===ns?null:he.getPrimaries(R.colorSpace),wt=R.colorSpace===ns||Rt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Et=R.isCompressedTexture||R.image[0].isCompressedTexture,rt=R.image[0]&&R.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!Et&&!rt?mt[Z]=x(R.image[Z],!0,s.maxCubemapSize):mt[Z]=rt?R.image[Z].image:R.image[Z],mt[Z]=$e(R,mt[Z]);const Vt=mt[0],Tt=r.convert(R.format,R.colorSpace),ut=r.convert(R.type),Jt=S(R.internalFormat,Tt,ut,R.colorSpace),B=R.isVideoTexture!==!0,ot=j.__version===void 0||Y===!0,ct=tt.dataReady;let Mt=_(R,Vt);It(n.TEXTURE_CUBE_MAP,R);let nt;if(Et){B&&ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Jt,Vt.width,Vt.height);for(let Z=0;Z<6;Z++){nt=mt[Z].mipmaps;for(let _t=0;_t<nt.length;_t++){const Kt=nt[_t];R.format!==Dn?Tt!==null?B?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,Kt.width,Kt.height,Tt,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Jt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,Kt.width,Kt.height,Tt,ut,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Jt,Kt.width,Kt.height,0,Tt,ut,Kt.data)}}}else{if(nt=R.mipmaps,B&&ot){nt.length>0&&Mt++;const Z=Be(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Jt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(rt){B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,Tt,ut,mt[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Jt,mt[Z].width,mt[Z].height,0,Tt,ut,mt[Z].data);for(let _t=0;_t<nt.length;_t++){const Ae=nt[_t].image[Z].image;B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Ae.width,Ae.height,Tt,ut,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Jt,Ae.width,Ae.height,0,Tt,ut,Ae.data)}}else{B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Tt,ut,mt[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Jt,Tt,ut,mt[Z]);for(let _t=0;_t<nt.length;_t++){const Kt=nt[_t];B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Tt,ut,Kt.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Jt,Tt,ut,Kt.image[Z])}}}M(R)&&v(n.TEXTURE_CUBE_MAP),j.__version=tt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function gt(D,R,W,Y,tt,j){const Rt=r.convert(W.format,W.colorSpace),at=r.convert(W.type),wt=S(W.internalFormat,Rt,at,W.colorSpace),Et=i.get(R),rt=i.get(W);if(rt.__renderTarget=R,!Et.__hasExternalTextures){const mt=Math.max(1,R.width>>j),Vt=Math.max(1,R.height>>j);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,wt,mt,Vt,R.depth,0,Rt,at,null):e.texImage2D(tt,j,wt,mt,Vt,0,Rt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),bt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,tt,rt.__webglTexture,0,Le(R)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,tt,rt.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(D,R,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){const Y=R.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,j=y(R.stencilBuffer,tt),Rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Le(R);bt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,j,R.width,R.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,j,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,j,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,D)}else{const Y=R.textures;for(let tt=0;tt<Y.length;tt++){const j=Y[tt],Rt=r.convert(j.format,j.colorSpace),at=r.convert(j.type),wt=S(j.internalFormat,Rt,at,j.colorSpace),Et=Le(R);W&&bt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,wt,R.width,R.height):bt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,wt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,wt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(R.depthTexture);Y.__renderTarget=R,(!Y.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);const tt=Y.__webglTexture,j=Le(R);if(R.depthTexture.format===Mo)bt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(R.depthTexture.format===yo)bt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function se(D){const R=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const Y=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Y){const tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=Y}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const Y=D.texture.mipmaps;Y&&Y.length>0?At(R.__webglFramebuffer[0],D):At(R.__webglFramebuffer,D)}else if(W){R.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Y]),R.__webglDepthbuffer[Y]===void 0)R.__webglDepthbuffer[Y]=n.createRenderbuffer(),kt(R.__webglDepthbuffer[Y],D,!1);else{const tt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=R.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,j)}}else{const Y=D.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),kt(R.__webglDepthbuffer,D,!1);else{const tt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(D,R,W){const Y=i.get(D);R!==void 0&&gt(Y.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&se(D)}function z(D){const R=D.texture,W=i.get(D),Y=i.get(R);D.addEventListener("dispose",C);const tt=D.textures,j=D.isWebGLCubeRenderTarget===!0,Rt=tt.length>1;if(Rt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=R.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let at=0;at<6;at++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[at]=[];for(let wt=0;wt<R.mipmaps.length;wt++)W.__webglFramebuffer[at][wt]=n.createFramebuffer()}else W.__webglFramebuffer[at]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let at=0;at<R.mipmaps.length;at++)W.__webglFramebuffer[at]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let at=0,wt=tt.length;at<wt;at++){const Et=i.get(tt[at]);Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&bt(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let at=0;at<tt.length;at++){const wt=tt[at];W.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[at]);const Et=r.convert(wt.format,wt.colorSpace),rt=r.convert(wt.type),mt=S(wt.internalFormat,Et,rt,wt.colorSpace,D.isXRRenderTarget===!0),Vt=Le(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,mt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,W.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),It(n.TEXTURE_CUBE_MAP,R);for(let at=0;at<6;at++)if(R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)gt(W.__webglFramebuffer[at][wt],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,wt);else gt(W.__webglFramebuffer[at],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);M(R)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let at=0,wt=tt.length;at<wt;at++){const Et=tt[at],rt=i.get(Et);let mt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,rt.__webglTexture),It(mt,Et),gt(W.__webglFramebuffer,D,Et,n.COLOR_ATTACHMENT0+at,mt,0),M(Et)&&v(mt)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(at=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,Y.__webglTexture),It(at,R),R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)gt(W.__webglFramebuffer[wt],D,R,n.COLOR_ATTACHMENT0,at,wt);else gt(W.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,at,0);M(R)&&v(at),e.unbindTexture()}D.depthBuffer&&se(D)}function Ue(D){const R=D.textures;for(let W=0,Y=R.length;W<Y;W++){const tt=R[W];if(M(tt)){const j=w(D),Rt=i.get(tt).__webglTexture;e.bindTexture(j,Rt),v(j),e.unbindTexture()}}}const Yt=[],Gt=[];function St(D){if(D.samples>0){if(bt(D)===!1){const R=D.textures,W=D.width,Y=D.height;let tt=n.COLOR_BUFFER_BIT;const j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(D),at=R.length>1;if(at)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const wt=D.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const rt=i.get(R[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,W,Y,0,0,W,Y,tt,n.NEAREST),l===!0&&(Yt.length=0,Gt.length=0,Yt.push(n.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Yt.push(j),Gt.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const rt=i.get(R[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Le(D){return Math.min(s.maxSamples,D.samples)}function bt(D){const R=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function te(D){const R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function $e(D,R){const W=D.colorSpace,Y=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==wr&&W!==ns&&(he.getTransfer(W)===ye?(Y!==Dn||tt!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function Be(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=A,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=Ge,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=bt}function lM(n,t){function e(i,s=ns){let r;const o=he.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===gh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ju)return n.BYTE;if(i===Zu)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===mh)return n.INT;if(i===zs)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Hs)return n.HALF_FLOAT;if(i===td)return n.ALPHA;if(i===ed)return n.RGB;if(i===Dn)return n.RGBA;if(i===Mo)return n.DEPTH_COMPONENT;if(i===yo)return n.DEPTH_STENCIL;if(i===xh)return n.RED;if(i===Mh)return n.RED_INTEGER;if(i===nd)return n.RG;if(i===yh)return n.RG_INTEGER;if(i===_h)return n.RGBA_INTEGER;if(i===ma||i===ga||i===va||i===xa)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===Mc||i===yc||i===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===bc||i===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sc||i===bc)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wc||i===Ec||i===Tc||i===Rc||i===Cc||i===Pc||i===Ic||i===Uc||i===Lc||i===Dc||i===Nc||i===Fc||i===Oc||i===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ic)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bc||i===kc||i===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bc)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hc||i===Gc||i===Wc||i===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hM=`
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

}`;class fM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new vd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ni({vertexShader:cM,fragmentShader:hM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uM extends Dr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",M=new fM,v={},w=e.getContextAttributes();let S=null,y=null;const _=[],E=[],C=new ht;let T=null;const g=new mn;g.viewport=new le;const p=new mn;p.viewport=new le;const b=[g,p],A=new U1;let U=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=_[K];return J===void 0&&(J=new Nl,_[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=_[K];return J===void 0&&(J=new Nl,_[K]=J),J.getGripSpace()},this.getHand=function(K){let J=_[K];return J===void 0&&(J=new Nl,_[K]=J),J.getHandSpace()};function N(K){const J=E.indexOf(K.inputSource);if(J===-1)return;const gt=_[J];gt!==void 0&&(gt.update(K.inputSource,K.frame,c||o),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let K=0;K<_.length;K++){const J=E[K];J!==null&&(E[K]=null,_[K].disconnect(J))}U=null,P=null,M.reset();for(const K in v)delete v[K];t.setRenderTarget(S),d=null,u=null,f=null,s=null,y=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),w.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,kt=null,At=null;w.depth&&(At=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=w.stencil?yo:Mo,kt=w.stencil?xo:zs);const se={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(se),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new us(u.textureWidth,u.textureHeight,{format:Dn,type:vn,depthTexture:new gd(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new us(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function G(K){for(let J=0;J<K.removed.length;J++){const gt=K.removed[J],kt=E.indexOf(gt);kt>=0&&(E[kt]=null,_[kt].disconnect(gt))}for(let J=0;J<K.added.length;J++){const gt=K.added[J];let kt=E.indexOf(gt);if(kt===-1){for(let se=0;se<_.length;se++)if(se>=E.length){E.push(gt),kt=se;break}else if(E[se]===null){E[se]=gt,kt=se;break}if(kt===-1)break}const At=_[kt];At&&At.connect(gt)}}const k=new L,Q=new L;function st(K,J,gt){k.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(gt.matrixWorld);const kt=k.distanceTo(Q),At=J.projectionMatrix.elements,se=gt.projectionMatrix.elements,Ge=At[14]/(At[10]-1),z=At[14]/(At[10]+1),Ue=(At[9]+1)/At[5],Yt=(At[9]-1)/At[5],Gt=(At[8]-1)/At[0],St=(se[8]+1)/se[0],Le=Ge*Gt,bt=Ge*St,te=kt/(-Gt+St),$e=te*-Gt;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($e),K.translateZ(te),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Be=Ge+te,D=z+te,R=Le-$e,W=bt+(kt-$e),Y=Ue*z/D*Be,tt=Yt*z/D*Be;K.projectionMatrix.makePerspective(R,W,Y,tt,Be,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,gt=K.far;M.texture!==null&&(M.depthNear>0&&(J=M.depthNear),M.depthFar>0&&(gt=M.depthFar)),A.near=p.near=g.near=J,A.far=p.far=g.far=gt,(U!==A.near||P!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,P=A.far),A.layers.mask=K.layers.mask|6,g.layers.mask=A.layers.mask&3,p.layers.mask=A.layers.mask&5;const kt=K.parent,At=A.cameras;dt(A,kt);for(let se=0;se<At.length;se++)dt(At[se],kt);At.length===2?st(A,g,p):A.projectionMatrix.copy(g.projectionMatrix),It(K,A,kt)};function It(K,J,gt){gt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Er*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(A)},this.getCameraTexture=function(K){return v[K]};let qt=null;function Xt(K,J){if(h=J.getViewerPose(c||o),m=J,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let kt=!1;gt.length!==A.cameras.length&&(A.cameras.length=0,kt=!0);for(let z=0;z<gt.length;z++){const Ue=gt[z];let Yt=null;if(d!==null)Yt=d.getViewport(Ue);else{const St=f.getViewSubImage(u,Ue);Yt=St.viewport,z===0&&(t.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(y))}let Gt=b[z];Gt===void 0&&(Gt=new mn,Gt.layers.enable(z),Gt.viewport=new le,b[z]=Gt),Gt.matrix.fromArray(Ue.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ue.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),z===0&&(A.matrix.copy(Gt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),kt===!0&&A.cameras.push(Gt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const z=f.getDepthInformation(gt[0]);z&&z.isValid&&z.texture&&M.init(z,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let z=0;z<gt.length;z++){const Ue=gt[z].camera;if(Ue){let Yt=v[Ue];Yt||(Yt=new vd,v[Ue]=Yt);const Gt=f.getCameraImage(Ue);Yt.sourceTexture=Gt}}}}for(let gt=0;gt<_.length;gt++){const kt=E[gt],At=_[gt];kt!==null&&At!==void 0&&At.update(kt,J,c||o)}qt&&qt(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}const jt=new Sd;jt.setAnimationLoop(Xt),this.setAnimationLoop=function(K){qt=K},this.dispose=function(){}}}const ws=new An,dM=new ie;function pM(n,t){function e(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function i(M,v){v.color.getRGB(M.fogColor.value,hd(n)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function s(M,v,w,S,y){v.isMeshBasicMaterial||v.isMeshLambertMaterial?r(M,v):v.isMeshToonMaterial?(r(M,v),f(M,v)):v.isMeshPhongMaterial?(r(M,v),h(M,v)):v.isMeshStandardMaterial?(r(M,v),u(M,v),v.isMeshPhysicalMaterial&&d(M,v,y)):v.isMeshMatcapMaterial?(r(M,v),m(M,v)):v.isMeshDepthMaterial?r(M,v):v.isMeshDistanceMaterial?(r(M,v),x(M,v)):v.isMeshNormalMaterial?r(M,v):v.isLineBasicMaterial?(o(M,v),v.isLineDashedMaterial&&a(M,v)):v.isPointsMaterial?l(M,v,w,S):v.isSpriteMaterial?c(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,e(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,e(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,e(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Sn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,e(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Sn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,e(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,e(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);const w=t.get(v),S=w.envMap,y=w.envMapRotation;S&&(M.envMap.value=S,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),M.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(ws)),M.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,M.aoMapTransform))}function o(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,e(v.map,M.mapTransform))}function a(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function l(M,v,w,S){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*w,M.scale.value=S*.5,v.map&&(M.map.value=v.map,e(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,e(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function c(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,e(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,e(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function h(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function f(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function u(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function d(M,v,w){M.ior.value=v.ior,v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Sn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=w.texture,M.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,M.specularIntensityMapTransform))}function m(M,v){v.matcap&&(M.matcap.value=v.matcap)}function x(M,v){const w=t.get(v).light;M.referencePosition.value.setFromMatrixPosition(w.matrixWorld),M.nearDistance.value=w.shadow.camera.near,M.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const y=S.program;i.uniformBlockBinding(w,y)}function c(w,S){let y=s[w.id];y===void 0&&(m(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",M));const _=S.program;i.updateUBOMapping(w,_);const E=t.render.frame;r[w.id]!==E&&(u(w),r[w.id]=E)}function h(w){const S=f();w.__bindingPointIndex=S;const y=n.createBuffer(),_=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const S=s[w.id],y=w.uniforms,_=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,C=y.length;E<C;E++){const T=Array.isArray(y[E])?y[E]:[y[E]];for(let g=0,p=T.length;g<p;g++){const b=T[g];if(d(b,E,g,_)===!0){const A=b.__offset,U=Array.isArray(b.value)?b.value:[b.value];let P=0;for(let N=0;N<U.length;N++){const O=U[N],G=x(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,A+P,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,S,y,_){const E=w.value,C=S+"_"+y;if(_[C]===void 0)return typeof E=="number"||typeof E=="boolean"?_[C]=E:_[C]=E.clone(),!0;{const T=_[C];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return _[C]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function m(w){const S=w.uniforms;let y=0;const _=16;for(let C=0,T=S.length;C<T;C++){const g=Array.isArray(S[C])?S[C]:[S[C]];for(let p=0,b=g.length;p<b;p++){const A=g[p],U=Array.isArray(A.value)?A.value:[A.value];for(let P=0,N=U.length;P<N;P++){const O=U[P],G=x(O),k=y%_,Q=k%G.boundary,st=k+Q;y+=Q,st!==0&&_-st<G.storage&&(y+=_-st),A.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=y,y+=G.storage}}}const E=y%_;return E>0&&(y+=_-E),w.__size=y,w.__cache={},this}function x(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function M(w){const S=w.target;S.removeEventListener("dispose",M);const y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function v(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:v}}class gM{constructor(t={}){const{canvas:e=ym(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let M=null,v=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let _=!1;this._outputColorSpace=Ve;let E=0,C=0,T=null,g=-1,p=null;const b=new le,A=new le;let U=null;const P=new Ft(0);let N=0,O=e.width,G=e.height,k=1,Q=null,st=null;const dt=new le(0,0,O,G),It=new le(0,0,O,G);let qt=!1;const Xt=new Eh;let jt=!1,K=!1;const J=new ie,gt=new L,kt=new le,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function Ge(){return T===null?k:1}let z=i;function Ue(I,V){return e.getContext(I,V)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ph}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),z===null){const V="webgl2";if(z=Ue(V,I),z===null)throw Ue(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Yt,Gt,St,Le,bt,te,$e,Be,D,R,W,Y,tt,j,Rt,at,wt,Et,rt,mt,Vt,Tt,ut,Jt;function B(){Yt=new Ev(z),Yt.init(),Tt=new lM(z,Yt),Gt=new Mv(z,Yt,t,Tt),St=new oM(z,Yt),Gt.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),Le=new Cv(z),bt=new jx,te=new aM(z,Yt,St,bt,Gt,Tt,Le),$e=new _v(y),Be=new wv(y),D=new N1(z),ut=new vv(z,D),R=new Tv(z,D,Le,ut),W=new Iv(z,R,D,Le),rt=new Pv(z,Gt,te),at=new yv(bt),Y=new Xx(y,$e,Be,Yt,Gt,ut,at),tt=new pM(y,bt),j=new Yx,Rt=new eM(Yt),Et=new gv(y,$e,Be,St,W,d,l),wt=new sM(y,W,Gt),Jt=new mM(z,Le,Gt,St),mt=new xv(z,Yt,Le),Vt=new Rv(z,Yt,Le),Le.programs=Y.programs,y.capabilities=Gt,y.extensions=Yt,y.properties=bt,y.renderLists=j,y.shadowMap=wt,y.state=St,y.info=Le}B();const ot=new uM(y,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const I=Yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(O,G,!1))},this.getSize=function(I){return I.set(O,G)},this.setSize=function(I,V,q=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,G=V,e.width=Math.floor(I*k),e.height=Math.floor(V*k),q===!0&&(e.style.width=I+"px",e.style.height=V+"px"),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(O*k,G*k).floor()},this.setDrawingBufferSize=function(I,V,q){O=I,G=V,k=q,e.width=Math.floor(I*q),e.height=Math.floor(V*q),this.setViewport(0,0,I,V)},this.getCurrentViewport=function(I){return I.copy(b)},this.getViewport=function(I){return I.copy(dt)},this.setViewport=function(I,V,q,X){I.isVector4?dt.set(I.x,I.y,I.z,I.w):dt.set(I,V,q,X),St.viewport(b.copy(dt).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(It)},this.setScissor=function(I,V,q,X){I.isVector4?It.set(I.x,I.y,I.z,I.w):It.set(I,V,q,X),St.scissor(A.copy(It).multiplyScalar(k).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(I){St.setScissorTest(qt=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){st=I},this.getClearColor=function(I){return I.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(I=!0,V=!0,q=!0){let X=0;if(I){let H=!1;if(T!==null){const it=T.texture.format;H=it===_h||it===yh||it===Mh}if(H){const it=T.texture.type,pt=it===vn||it===zs||it===vo||it===xo||it===gh||it===vh,yt=Et.getClearColor(),vt=Et.getClearAlpha(),Bt=yt.r,Wt=yt.g,Ut=yt.b;pt?(m[0]=Bt,m[1]=Wt,m[2]=Ut,m[3]=vt,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Bt,x[1]=Wt,x[2]=Ut,x[3]=vt,z.clearBufferiv(z.COLOR,0,x))}else X|=z.COLOR_BUFFER_BIT}V&&(X|=z.DEPTH_BUFFER_BIT),q&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Et.dispose(),j.dispose(),Rt.dispose(),bt.dispose(),$e.dispose(),Be.dispose(),W.dispose(),ut.dispose(),Jt.dispose(),Y.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",mi),ot.removeEventListener("sessionend",af),xs.stop()};function ct(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const I=Le.autoReset,V=wt.enabled,q=wt.autoUpdate,X=wt.needsUpdate,H=wt.type;B(),Le.autoReset=I,wt.enabled=V,wt.autoUpdate=q,wt.needsUpdate=X,wt.type=H}function nt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Z(I){const V=I.target;V.removeEventListener("dispose",Z),_t(V)}function _t(I){Kt(I),bt.remove(I)}function Kt(I){const V=bt.get(I).programs;V!==void 0&&(V.forEach(function(q){Y.releaseProgram(q)}),I.isShaderMaterial&&Y.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,q,X,H,it){V===null&&(V=At);const pt=H.isMesh&&H.matrixWorld.determinant()<0,yt=ap(I,V,q,X,H);St.setMaterial(X,pt);let vt=q.index,Bt=1;if(X.wireframe===!0){if(vt=R.getWireframeAttribute(q),vt===void 0)return;Bt=2}const Wt=q.drawRange,Ut=q.attributes.position;let oe=Wt.start*Bt,Me=(Wt.start+Wt.count)*Bt;it!==null&&(oe=Math.max(oe,it.start*Bt),Me=Math.min(Me,(it.start+it.count)*Bt)),vt!==null?(oe=Math.max(oe,0),Me=Math.min(Me,vt.count)):Ut!=null&&(oe=Math.max(oe,0),Me=Math.min(Me,Ut.count));const ze=Me-oe;if(ze<0||ze===1/0)return;ut.setup(H,X,yt,q,vt);let Ee,_e=mt;if(vt!==null&&(Ee=D.get(vt),_e=Vt,_e.setIndex(Ee)),H.isMesh)X.wireframe===!0?(St.setLineWidth(X.wireframeLinewidth*Ge()),_e.setMode(z.LINES)):_e.setMode(z.TRIANGLES);else if(H.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),St.setLineWidth(Ot*Ge()),H.isLineSegments?_e.setMode(z.LINES):H.isLineLoop?_e.setMode(z.LINE_LOOP):_e.setMode(z.LINE_STRIP)}else H.isPoints?_e.setMode(z.POINTS):H.isSprite&&_e.setMode(z.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)So("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))_e.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ot=H._multiDrawStarts,Ne=H._multiDrawCounts,ce=H._multiDrawCount,wn=vt?D.get(vt).bytesPerElement:1,qs=bt.get(X).currentProgram.getUniforms();for(let En=0;En<ce;En++)qs.setValue(z,"_gl_DrawID",En),_e.render(Ot[En]/wn,Ne[En])}else if(H.isInstancedMesh)_e.renderInstances(oe,ze,H.count);else if(q.isInstancedBufferGeometry){const Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,Ot);_e.renderInstances(oe,ze,Ne)}else _e.render(oe,ze)};function Ae(I,V,q){I.transparent===!0&&I.side===Oe&&I.forceSinglePass===!1?(I.side=Sn,I.needsUpdate=!0,No(I,V,q),I.side=zi,I.needsUpdate=!0,No(I,V,q),I.side=Oe):No(I,V,q)}this.compile=function(I,V,q=null){q===null&&(q=I),v=Rt.get(q),v.init(V),S.push(v),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),I!==q&&I.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights();const X=new Set;return I.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const it=H.material;if(it)if(Array.isArray(it))for(let pt=0;pt<it.length;pt++){const yt=it[pt];Ae(yt,q,H),X.add(yt)}else Ae(it,q,H),X.add(it)}),v=S.pop(),X},this.compileAsync=function(I,V,q=null){const X=this.compile(I,V,q);return new Promise(H=>{function it(){if(X.forEach(function(pt){bt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){H(I);return}setTimeout(it,10)}Yt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let de=null;function bi(I){de&&de(I)}function mi(){xs.stop()}function af(){xs.start()}const xs=new Sd;xs.setAnimationLoop(bi),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(I){de=I,ot.setAnimationLoop(I),I===null?xs.stop():xs.start()},ot.addEventListener("sessionstart",mi),ot.addEventListener("sessionend",af),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(V),V=ot.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,V,T),v=Rt.get(I,S.length),v.init(V),S.push(v),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Xt.setFromProjectionMatrix(J,xi,V.reversedDepth),K=this.localClippingEnabled,jt=at.init(this.clippingPlanes,K),M=j.get(I,w.length),M.init(),w.push(M),ot.enabled===!0&&ot.isPresenting===!0){const it=y.xr.getDepthSensingMesh();it!==null&&ul(it,V,-1/0,y.sortObjects)}ul(I,V,0,y.sortObjects),M.finish(),y.sortObjects===!0&&M.sort(Q,st),se=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,se&&Et.addToRenderList(M,I),this.info.render.frame++,jt===!0&&at.beginShadows();const q=v.state.shadowsArray;wt.render(q,I,V),jt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=M.opaque,H=M.transmissive;if(v.setupLights(),V.isArrayCamera){const it=V.cameras;if(H.length>0)for(let pt=0,yt=it.length;pt<yt;pt++){const vt=it[pt];cf(X,H,I,vt)}se&&Et.render(I);for(let pt=0,yt=it.length;pt<yt;pt++){const vt=it[pt];lf(M,I,vt,vt.viewport)}}else H.length>0&&cf(X,H,I,V),se&&Et.render(I),lf(M,I,V);T!==null&&C===0&&(te.updateMultisampleRenderTarget(T),te.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(y,I,V),ut.resetDefaultState(),g=-1,p=null,S.pop(),S.length>0?(v=S[S.length-1],jt===!0&&at.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,w.pop(),w.length>0?M=w[w.length-1]:M=null};function ul(I,V,q,X){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Xt.intersectsSprite(I)){X&&kt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);const pt=W.update(I),yt=I.material;yt.visible&&M.push(I,pt,yt,q,kt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Xt.intersectsObject(I))){const pt=W.update(I),yt=I.material;if(X&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),kt.copy(I.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),kt.copy(pt.boundingSphere.center)),kt.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(yt)){const vt=pt.groups;for(let Bt=0,Wt=vt.length;Bt<Wt;Bt++){const Ut=vt[Bt],oe=yt[Ut.materialIndex];oe&&oe.visible&&M.push(I,pt,oe,q,kt.z,Ut)}}else yt.visible&&M.push(I,pt,yt,q,kt.z,null)}}const it=I.children;for(let pt=0,yt=it.length;pt<yt;pt++)ul(it[pt],V,q,X)}function lf(I,V,q,X){const H=I.opaque,it=I.transmissive,pt=I.transparent;v.setupLightsView(q),jt===!0&&at.setGlobalState(y.clippingPlanes,q),X&&St.viewport(b.copy(X)),H.length>0&&Do(H,V,q),it.length>0&&Do(it,V,q),pt.length>0&&Do(pt,V,q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function cf(I,V,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[X.id]===void 0&&(v.state.transmissionRenderTarget[X.id]=new us(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Hs:vn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const it=v.state.transmissionRenderTarget[X.id],pt=X.viewport||b;it.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);const yt=y.getRenderTarget(),vt=y.getActiveCubeFace(),Bt=y.getActiveMipmapLevel();y.setRenderTarget(it),y.getClearColor(P),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),se&&Et.render(q);const Wt=y.toneMapping;y.toneMapping=ls;const Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),v.setupLightsView(X),jt===!0&&at.setGlobalState(y.clippingPlanes,X),Do(I,q,X),te.updateMultisampleRenderTarget(it),te.updateRenderTargetMipmap(it),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Me=0,ze=V.length;Me<ze;Me++){const Ee=V[Me],_e=Ee.object,Ot=Ee.geometry,Ne=Ee.material,ce=Ee.group;if(Ne.side===Oe&&_e.layers.test(X.layers)){const wn=Ne.side;Ne.side=Sn,Ne.needsUpdate=!0,hf(_e,q,X,Ot,Ne,ce),Ne.side=wn,Ne.needsUpdate=!0,oe=!0}}oe===!0&&(te.updateMultisampleRenderTarget(it),te.updateRenderTargetMipmap(it))}y.setRenderTarget(yt,vt,Bt),y.setClearColor(P,N),Ut!==void 0&&(X.viewport=Ut),y.toneMapping=Wt}function Do(I,V,q){const X=V.isScene===!0?V.overrideMaterial:null;for(let H=0,it=I.length;H<it;H++){const pt=I[H],yt=pt.object,vt=pt.geometry,Bt=pt.group;let Wt=pt.material;Wt.allowOverride===!0&&X!==null&&(Wt=X),yt.layers.test(q.layers)&&hf(yt,V,q,vt,Wt,Bt)}}function hf(I,V,q,X,H,it){I.onBeforeRender(y,V,q,X,H,it),I.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),H.onBeforeRender(y,V,q,X,I,it),H.transparent===!0&&H.side===Oe&&H.forceSinglePass===!1?(H.side=Sn,H.needsUpdate=!0,y.renderBufferDirect(q,V,X,H,I,it),H.side=zi,H.needsUpdate=!0,y.renderBufferDirect(q,V,X,H,I,it),H.side=Oe):y.renderBufferDirect(q,V,X,H,I,it),I.onAfterRender(y,V,q,X,H,it)}function No(I,V,q){V.isScene!==!0&&(V=At);const X=bt.get(I),H=v.state.lights,it=v.state.shadowsArray,pt=H.state.version,yt=Y.getParameters(I,H.state,it,V,q),vt=Y.getProgramCacheKey(yt);let Bt=X.programs;X.environment=I.isMeshStandardMaterial?V.environment:null,X.fog=V.fog,X.envMap=(I.isMeshStandardMaterial?Be:$e).get(I.envMap||X.environment),X.envMapRotation=X.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,Bt===void 0&&(I.addEventListener("dispose",Z),Bt=new Map,X.programs=Bt);let Wt=Bt.get(vt);if(Wt!==void 0){if(X.currentProgram===Wt&&X.lightsStateVersion===pt)return uf(I,yt),Wt}else yt.uniforms=Y.getUniforms(I),I.onBeforeCompile(yt,y),Wt=Y.acquireProgram(yt,vt),Bt.set(vt,Wt),X.uniforms=yt.uniforms;const Ut=X.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ut.clippingPlanes=at.uniform),uf(I,yt),X.needsLights=cp(I),X.lightsStateVersion=pt,X.needsLights&&(Ut.ambientLightColor.value=H.state.ambient,Ut.lightProbe.value=H.state.probe,Ut.directionalLights.value=H.state.directional,Ut.directionalLightShadows.value=H.state.directionalShadow,Ut.spotLights.value=H.state.spot,Ut.spotLightShadows.value=H.state.spotShadow,Ut.rectAreaLights.value=H.state.rectArea,Ut.ltc_1.value=H.state.rectAreaLTC1,Ut.ltc_2.value=H.state.rectAreaLTC2,Ut.pointLights.value=H.state.point,Ut.pointLightShadows.value=H.state.pointShadow,Ut.hemisphereLights.value=H.state.hemi,Ut.directionalShadowMap.value=H.state.directionalShadowMap,Ut.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ut.spotShadowMap.value=H.state.spotShadowMap,Ut.spotLightMatrix.value=H.state.spotLightMatrix,Ut.spotLightMap.value=H.state.spotLightMap,Ut.pointShadowMap.value=H.state.pointShadowMap,Ut.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Wt,X.uniformsList=null,Wt}function ff(I){if(I.uniformsList===null){const V=I.currentProgram.getUniforms();I.uniformsList=Ma.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function uf(I,V){const q=bt.get(I);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function ap(I,V,q,X,H){V.isScene!==!0&&(V=At),te.resetTextureUnits();const it=V.fog,pt=X.isMeshStandardMaterial?V.environment:null,yt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:wr,vt=(X.isMeshStandardMaterial?Be:$e).get(X.envMap||pt),Bt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Wt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color;let ze=ls;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ze=y.toneMapping);const Ee=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=Ee!==void 0?Ee.length:0,Ot=bt.get(X),Ne=v.state.lights;if(jt===!0&&(K===!0||I!==p)){const fn=I===p&&X.id===g;at.setState(X,I,fn)}let ce=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ne.state.version||Ot.outputColorSpace!==yt||H.isBatchedMesh&&Ot.batching===!1||!H.isBatchedMesh&&Ot.batching===!0||H.isBatchedMesh&&Ot.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ot.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ot.instancing===!1||!H.isInstancedMesh&&Ot.instancing===!0||H.isSkinnedMesh&&Ot.skinning===!1||!H.isSkinnedMesh&&Ot.skinning===!0||H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null||Ot.envMap!==vt||X.fog===!0&&Ot.fog!==it||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==at.numPlanes||Ot.numIntersection!==at.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Ut||Ot.morphNormals!==oe||Ot.morphColors!==Me||Ot.toneMapping!==ze||Ot.morphTargetsCount!==_e)&&(ce=!0):(ce=!0,Ot.__version=X.version);let wn=Ot.currentProgram;ce===!0&&(wn=No(X,V,H));let qs=!1,En=!1,Vr=!1;const Fe=wn.getUniforms(),Gn=Ot.uniforms;if(St.useProgram(wn.program)&&(qs=!0,En=!0,Vr=!0),X.id!==g&&(g=X.id,En=!0),qs||p!==I){St.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Fe.setValue(z,"projectionMatrix",I.projectionMatrix),Fe.setValue(z,"viewMatrix",I.matrixWorldInverse);const xn=Fe.map.cameraPosition;xn!==void 0&&xn.setValue(z,gt.setFromMatrixPosition(I.matrixWorld)),Gt.logarithmicDepthBuffer&&Fe.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Fe.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),p!==I&&(p=I,En=!0,Vr=!0)}if(H.isSkinnedMesh){Fe.setOptional(z,H,"bindMatrix"),Fe.setOptional(z,H,"bindMatrixInverse");const fn=H.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Fe.setValue(z,"boneTexture",fn.boneTexture,te))}H.isBatchedMesh&&(Fe.setOptional(z,H,"batchingTexture"),Fe.setValue(z,"batchingTexture",H._matricesTexture,te),Fe.setOptional(z,H,"batchingIdTexture"),Fe.setValue(z,"batchingIdTexture",H._indirectTexture,te),Fe.setOptional(z,H,"batchingColorTexture"),H._colorsTexture!==null&&Fe.setValue(z,"batchingColorTexture",H._colorsTexture,te));const Wn=q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&rt.update(H,q,wn),(En||Ot.receiveShadow!==H.receiveShadow)&&(Ot.receiveShadow=H.receiveShadow,Fe.setValue(z,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Gn.envMap.value=vt,Gn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&V.environment!==null&&(Gn.envMapIntensity.value=V.environmentIntensity),En&&(Fe.setValue(z,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&lp(Gn,Vr),it&&X.fog===!0&&tt.refreshFogUniforms(Gn,it),tt.refreshMaterialUniforms(Gn,X,k,G,v.state.transmissionRenderTarget[I.id]),Ma.upload(z,ff(Ot),Gn,te)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ma.upload(z,ff(Ot),Gn,te),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Fe.setValue(z,"center",H.center),Fe.setValue(z,"modelViewMatrix",H.modelViewMatrix),Fe.setValue(z,"normalMatrix",H.normalMatrix),Fe.setValue(z,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const fn=X.uniformsGroups;for(let xn=0,dl=fn.length;xn<dl;xn++){const Ms=fn[xn];Jt.update(Ms,wn),Jt.bind(Ms,wn)}}return wn}function lp(I,V){I.ambientLightColor.needsUpdate=V,I.lightProbe.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function cp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,V,q){const X=bt.get(I);X.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),bt.get(I.texture).__webglTexture=V,bt.get(I.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,V){const q=bt.get(I);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};const hp=z.createFramebuffer();this.setRenderTarget=function(I,V=0,q=0){T=I,E=V,C=q;let X=!0,H=null,it=!1,pt=!1;if(I){const vt=bt.get(I);if(vt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(vt.__webglFramebuffer===void 0)te.setupRenderTarget(I);else if(vt.__hasExternalTextures)te.rebindTextures(I,bt.get(I.texture).__webglTexture,bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ut=I.depthTexture;if(vt.__boundDepthTexture!==Ut){if(Ut!==null&&bt.has(Ut)&&(I.width!==Ut.image.width||I.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(I)}}const Bt=I.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(pt=!0);const Wt=bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?H=Wt[V][q]:H=Wt[V],it=!0):I.samples>0&&te.useMultisampledRTT(I)===!1?H=bt.get(I).__webglMultisampledFramebuffer:Array.isArray(Wt)?H=Wt[q]:H=Wt,b.copy(I.viewport),A.copy(I.scissor),U=I.scissorTest}else b.copy(dt).multiplyScalar(k).floor(),A.copy(It).multiplyScalar(k).floor(),U=qt;if(q!==0&&(H=hp),St.bindFramebuffer(z.FRAMEBUFFER,H)&&X&&St.drawBuffers(I,H),St.viewport(b),St.scissor(A),St.setScissorTest(U),it){const vt=bt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,vt.__webglTexture,q)}else if(pt){const vt=V;for(let Bt=0;Bt<I.textures.length;Bt++){const Wt=bt.get(I.textures[Bt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Bt,Wt.__webglTexture,q,vt)}}else if(I!==null&&q!==0){const vt=bt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,q)}g=-1},this.readRenderTargetPixels=function(I,V,q,X,H,it,pt,yt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){St.bindFramebuffer(z.FRAMEBUFFER,vt);try{const Bt=I.textures[yt],Wt=Bt.format,Ut=Bt.type;if(!Gt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-X&&q>=0&&q<=I.height-H&&(I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt),z.readPixels(V,q,X,H,Tt.convert(Wt),Tt.convert(Ut),it))}finally{const Bt=T!==null?bt.get(T).__webglFramebuffer:null;St.bindFramebuffer(z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(I,V,q,X,H,it,pt,yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt)if(V>=0&&V<=I.width-X&&q>=0&&q<=I.height-H){St.bindFramebuffer(z.FRAMEBUFFER,vt);const Bt=I.textures[yt],Wt=Bt.format,Ut=Bt.type;if(!Gt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,oe),z.bufferData(z.PIXEL_PACK_BUFFER,it.byteLength,z.STREAM_READ),I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt),z.readPixels(V,q,X,H,Tt.convert(Wt),Tt.convert(Ut),0);const Me=T!==null?bt.get(T).__webglFramebuffer:null;St.bindFramebuffer(z.FRAMEBUFFER,Me);const ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _m(z,ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,it),z.deleteBuffer(oe),z.deleteSync(ze),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,V=null,q=0){const X=Math.pow(2,-q),H=Math.floor(I.image.width*X),it=Math.floor(I.image.height*X),pt=V!==null?V.x:0,yt=V!==null?V.y:0;te.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,pt,yt,H,it),St.unbindTexture()};const fp=z.createFramebuffer(),up=z.createFramebuffer();this.copyTextureToTexture=function(I,V,q=null,X=null,H=0,it=null){it===null&&(H!==0?(So("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=H,H=0):it=0);let pt,yt,vt,Bt,Wt,Ut,oe,Me,ze;const Ee=I.isCompressedTexture?I.mipmaps[it]:I.image;if(q!==null)pt=q.max.x-q.min.x,yt=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,Wt=q.min.y,Ut=q.isBox3?q.min.z:0;else{const Wn=Math.pow(2,-H);pt=Math.floor(Ee.width*Wn),yt=Math.floor(Ee.height*Wn),I.isDataArrayTexture?vt=Ee.depth:I.isData3DTexture?vt=Math.floor(Ee.depth*Wn):vt=1,Bt=0,Wt=0,Ut=0}X!==null?(oe=X.x,Me=X.y,ze=X.z):(oe=0,Me=0,ze=0);const _e=Tt.convert(V.format),Ot=Tt.convert(V.type);let Ne;V.isData3DTexture?(te.setTexture3D(V,0),Ne=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(te.setTexture2DArray(V,0),Ne=z.TEXTURE_2D_ARRAY):(te.setTexture2D(V,0),Ne=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);const ce=z.getParameter(z.UNPACK_ROW_LENGTH),wn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),qs=z.getParameter(z.UNPACK_SKIP_PIXELS),En=z.getParameter(z.UNPACK_SKIP_ROWS),Vr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Wt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ut);const Fe=I.isDataArrayTexture||I.isData3DTexture,Gn=V.isDataArrayTexture||V.isData3DTexture;if(I.isDepthTexture){const Wn=bt.get(I),fn=bt.get(V),xn=bt.get(Wn.__renderTarget),dl=bt.get(fn.__renderTarget);St.bindFramebuffer(z.READ_FRAMEBUFFER,xn.__webglFramebuffer),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,dl.__webglFramebuffer);for(let Ms=0;Ms<vt;Ms++)Fe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,H,Ut+Ms),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(V).__webglTexture,it,ze+Ms)),z.blitFramebuffer(Bt,Wt,pt,yt,oe,Me,pt,yt,z.DEPTH_BUFFER_BIT,z.NEAREST);St.bindFramebuffer(z.READ_FRAMEBUFFER,null),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(H!==0||I.isRenderTargetTexture||bt.has(I)){const Wn=bt.get(I),fn=bt.get(V);St.bindFramebuffer(z.READ_FRAMEBUFFER,fp),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,up);for(let xn=0;xn<vt;xn++)Fe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wn.__webglTexture,H,Ut+xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wn.__webglTexture,H),Gn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,it,ze+xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,it),H!==0?z.blitFramebuffer(Bt,Wt,pt,yt,oe,Me,pt,yt,z.COLOR_BUFFER_BIT,z.NEAREST):Gn?z.copyTexSubImage3D(Ne,it,oe,Me,ze+xn,Bt,Wt,pt,yt):z.copyTexSubImage2D(Ne,it,oe,Me,Bt,Wt,pt,yt);St.bindFramebuffer(z.READ_FRAMEBUFFER,null),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Gn?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Ne,it,oe,Me,ze,pt,yt,vt,_e,Ot,Ee.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,it,oe,Me,ze,pt,yt,vt,_e,Ee.data):z.texSubImage3D(Ne,it,oe,Me,ze,pt,yt,vt,_e,Ot,Ee):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,it,oe,Me,pt,yt,_e,Ot,Ee.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,it,oe,Me,Ee.width,Ee.height,_e,Ee.data):z.texSubImage2D(z.TEXTURE_2D,it,oe,Me,pt,yt,_e,Ot,Ee);z.pixelStorei(z.UNPACK_ROW_LENGTH,ce),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qs),z.pixelStorei(z.UNPACK_SKIP_ROWS,En),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Vr),it===0&&V.generateMipmaps&&z.generateMipmap(Ne),St.unbindTexture()},this.initRenderTarget=function(I){bt.get(I).__webglFramebuffer===void 0&&te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?te.setTextureCube(I,0):I.isData3DTexture?te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?te.setTexture2DArray(I,0):te.setTexture2D(I,0),St.unbindTexture()},this.resetState=function(){E=0,C=0,T=null,St.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}const $r=new L;function Xn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;$r.copy(t),$r[i]=0,$r.normalize();const c=.5*o/(o+a),h=1-$r.angleTo(n)/l;return Math.sign($r[e])===1?h*c:a/(o+a)+c+c*(1-h)}class zh extends $n{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,x=new L,M=.5/o;for(let v=0,w=0;v<f.length;v+=3,w+=2)switch(l.fromArray(f,v),c.copy(l),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),f[v+0]=h.x*Math.sign(l.x)+c.x*r,f[v+1]=h.y*Math.sign(l.y)+c.y*r,f[v+2]=h.z*Math.sign(l.z)+c.z*r,u[v+0]=c.x,u[v+1]=c.y,u[v+2]=c.z,Math.floor(v/m)){case 0:x.set(1,0,0),d[w+0]=Xn(x,c,"z","y",r,i),d[w+1]=1-Xn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[w+0]=1-Xn(x,c,"z","y",r,i),d[w+1]=1-Xn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[w+0]=1-Xn(x,c,"x","z",r,t),d[w+1]=Xn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[w+0]=1-Xn(x,c,"x","z",r,t),d[w+1]=1-Xn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[w+0]=1-Xn(x,c,"x","y",r,t),d[w+1]=1-Xn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[w+0]=Xn(x,c,"x","y",r,t),d[w+1]=1-Xn(x,c,"y","x",r,e);break}}static fromJSON(t){return new zh(t.width,t.height,t.depth,t.segments,t.radius)}}const vM=9,xM="NPC 09 • MIRA",MM=[-.22,.01,2.48,.14],yM=[-2.35,-9],_M=7,SM={mira:[["assets/d0090872-ead6-48b8-8bd2-953af8904452/026eeb26-d2e6-46c7-bf9b-8c45c0c61812.bin",75e4,"e7c430f87663"],["assets/d0090872-ead6-48b8-8bd2-953af8904452/adf1fedb-4a05-4025-9f59-da6817edbe9a.bin",577062,"32a504f5b3e6"]]},bM=[["Honey brown",11046],["Eyes",2304],["Skin",66228],["Ivory",21252],["Sand",14640],["Camel",19632],["Sash",3708],["Brass",10560],["Scarf",4524]],Td={id:vM,title:xM,spawn:MM,goal:yM,pause:_M,parts:SM,groups:bM},AM=8,wM="NPC 08 • NARA",EM=[.42,.009,3.34,-.055],TM=[-1.45,-9],RM=20,CM=6,PM={},IM={id:AM,title:wM,spawn:EM,goal:TM,pause:RM,sharedWith:CM,parts:PM},UM=7,LM="NPC 07 • ARIN",DM=[-2.14,.009,-1.05,.52],NM=[2.25,4.63],FM=2.1,OM=5,zM={},BM={id:UM,title:LM,spawn:DM,goal:NM,pause:FM,sharedWith:OM,parts:zM},kM=1,VM="NPC 01 • VOLT",HM=[-1.18,.006,2.76,.38],GM=[1.7,4.45],WM=2.6,qM={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},XM={id:kM,title:VM,spawn:HM,goal:GM,pause:WM,parts:qM},jM=2,KM="NPC 02 • PALM",YM=[1.47,.006,2.16,-.32],JM=[2.7,-6.1],ZM=4.1,QM={},$M=1,t3={id:jM,title:KM,spawn:YM,goal:JM,pause:ZM,parts:QM,sharedWith:$M},e3=3,n3="NPC 03 • IRIS",i3=[-.35,.006,-1.4,.22],s3=[-2.35,5.65],r3=1.65,o3={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},a3={id:e3,title:n3,spawn:i3,goal:s3,pause:r3,parts:o3},l3=4,c3="NPC 04 • MALI",h3=[2.63,.006,-2.65,-.65],f3=[.78,4.85],u3=3.25,d3={},p3=3,m3={id:l3,title:c3,spawn:h3,goal:f3,pause:u3,parts:d3,sharedWith:p3},g3=5,v3="NPC 05 • KAI",x3=[-2.72,.009,-4.9,.39],M3=[-1.5,5.4],y3=1.2,_3={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},S3={id:g3,title:v3,spawn:x3,goal:M3,pause:y3,parts:_3},b3=6,A3="NPC 06 • LIN",w3=[1.33,.009,-6.3,-.28],E3=[2.7,3.7],T3=2.8,R3={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},C3={id:b3,title:A3,spawn:w3,goal:E3,pause:T3,parts:R3};class qi extends Pe{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new mn;const i=this,s=e.color!==void 0?new Ft(e.color):new Ft(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||qi.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new es,f=new L,u=new L,d=new L,m=new ie,x=new L(0,0,-1),M=new le,v=new L,w=new L,S=new le,y=new ie,_=this.camera,E=new us(r,o,{samples:c,type:Hs}),C=new ni({name:l.name!==void 0?l.name:"unspecified",uniforms:fd.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=E.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=y,this.material=C,this.onBeforeRender=function(T,g,p){if(u.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(p.matrixWorld),m.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),v.subVectors(u,d),v.dot(f)>0===!0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(u),m.extractRotation(p.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(d),w.subVectors(u,x),w.reflect(f).negate(),w.add(u),_.position.copy(v),_.up.set(0,1,0),_.up.applyMatrix4(m),_.up.reflect(f),_.lookAt(w),_.far=p.far,_.updateMatrixWorld(),_.projectionMatrix.copy(p.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(_.projectionMatrix),y.multiply(_.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(_.matrixWorldInverse),M.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const A=_.projectionMatrix;S.x=(Math.sign(M.x)+A.elements[8])/A.elements[0],S.y=(Math.sign(M.y)+A.elements[9])/A.elements[5],S.z=-1,S.w=(1+A.elements[10])/A.elements[14],M.multiplyScalar(2/M.dot(S)),A.elements[2]=M.x,A.elements[6]=M.y,A.elements[10]=M.z+1-a,A.elements[14]=M.w,i.visible=!1;const U=T.getRenderTarget(),P=T.xr.enabled,N=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(E),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(g,_),T.xr.enabled=P,T.shadowMap.autoUpdate=N,T.setRenderTarget(U);const O=p.viewport;O!==void 0&&T.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}}qi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const P3="data:image/jpeg;base64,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",I3="data:image/jpeg;base64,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",U3="data:image/jpeg;base64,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",be=new dd,xt=new mn(70,1,.045,155),rn=new gM({antialias:!0});document.body.append(rn.domElement);const me=matchMedia("(pointer: coarse)").matches,Or=rn.extensions.has("EXT_color_buffer_float")||rn.extensions.has("EXT_color_buffer_half_float");rn.shadowMap.enabled=!0;rn.shadowMap.type=ju;rn.toneMapping=Ku;rn.toneMappingExposure=1.08;let ln=!1;function Bh(){const n=me&&innerHeight>innerWidth;n!==ln&&(ln=n,ri());const t=ln?innerHeight:innerWidth,e=ln?innerWidth:innerHeight;me&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:ln?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",ln));const i=Math.min(devicePixelRatio,2,Math.sqrt((me?14e5:4147200)/(innerWidth*innerHeight)));rn.setPixelRatio(i),rn.setSize(t,e),xt.aspect=t/e,xt.updateProjectionMatrix()}be.fog=null;be.add(new yd(16773624,13350619,1.54));const zn=new _d(11913983,1.62);zn.castShadow=!0;zn.shadow.mapSize.setScalar(me?1024:2048);Object.assign(zn.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});zn.shadow.camera.updateProjectionMatrix();zn.shadow.bias=-22e-5;zn.shadow.normalBias=.028;zn.shadow.autoUpdate=!1;be.add(zn,zn.target);let Tu=1/0;function Rd(n){const t=Math.round(n/6)*6;Tu!==t&&(Tu=t,zn.position.set(8,28,t+13),zn.target.position.set(0,0,t),zn.shadow.needsUpdate=!0)}Rd(6);function we(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new r1(i);return s.colorSpace=Ve,s}const L3=document.querySelector("#loading"),Cd=document.querySelector("#stage"),D3=document.querySelector("#meter"),N3=document.querySelector("#percent"),kh=!me&&rn.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,Pd=kh?"8K":"4K",Id=[];let ti=!1;const Fa=[XM,t3,a3,m3,S3,C3,BM,IM,Td],sl={};function Ud(n,t){if(n==="harpy")return dh.parts[t].map(i=>i[0]);const e=Fa[n-1].sharedWith||n;return Fa[e-1].parts[t].map(i=>i[0])}for(const n of[...Fa,dh])for(const[t,e]of Object.entries(n.parts))if(t!==(kh?"skin":"ultra"))for(const[i,s,r]of e)sl[i]=[s,r];const Vh=Object.keys(sl),Ru=Vh.reduce((n,t)=>n+sl[t][0],0);let $l=0,tc=0;function Oa(n,t){D3.value=n,N3.textContent=n+"%",Cd.textContent=t}const Ld=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),F3=Ld.then(async n=>{const t=new Map;if(n)try{for(const e of await n.keys()){const i=new URL(e.url);i.pathname.endsWith(".dat")&&t.set(i.searchParams.get("v"),e)}}catch{}return t});async function O3(n){const[t,e]=sl[n],i="./"+n+"?v="+e,s=await Ld;let r=await s?.match(i).catch(()=>null);const o=(await F3).get(e);!r&&o&&(r=await s.match(o).catch(()=>null));let a=r&&await r.text();if(a?.length===t){if(tc++,o)try{await s.put(i,new Response(a)),await s.delete(o)}catch{}}else{if(r=await fetch(i,{cache:"no-cache"}),!r.ok)throw Error(n+" "+r.status);if(a=await r.text(),a.length!==t)throw Error("Incomplete "+n);s&&await s.put(i,new Response(a)).catch(()=>{})}return $l+=t,Oa(Math.floor($l/Ru*90),(tc===0?"Downloading assets":tc===Vh.length?"Loaded from cache":"Loading assets")+" · "+Pd+" · "+($l/1e6).toFixed(1)+" / "+(Ru/1e6).toFixed(1)+" MB"),a}const za=new Map(Vh.map(n=>[n,O3(n)]));async function da(n,t=3){const e=Ud(t,n);return(await Promise.all(e.map(i=>za.get(i)))).join("")}function Re(n,t=1,e=1){let i,s;Id.push(new Promise((o,a)=>{i=o,s=a}));const r=new Dh().load(n,i,void 0,s);return r.colorSpace=Ve,r.wrapS=r.wrapT=Ca,r.repeat.set(t,e),r.anisotropy=4,r}const yn=new $n,Dd=new kn;let cs=new Map;const pe=new xe;let Nd,Ce=new xe;function F(n,t,e,i,s,r,o,a=!1){pe.position.set(n,t,e),pe.scale.set(i,s,r),pe.updateMatrix(),cs.has(a)||cs.set(a,[]),cs.get(a).push([pe.matrix.clone().premultiply(Ce.matrix),o])}function lt(n,t,e,i,s,r,o=0){const a=new Pe(Dd,new Dt({map:r,side:Oe}));return a.position.set(n,t,e),a.scale.set(i,s,1),a.rotation.x=o,o===0&&t>1&&r!==Nd&&(a.layers.enable(1),a.material.color.multiplyScalar(t>3?1.38:.92)),Ce.add(a),a}be.add(Ce);let ec=671;function Rr(){return ec=1664525*ec+1013904223>>>0,ec/4294967296}const ds=we(1024,1024,n=>{n.fillStyle="#47404e",n.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let i=-1;i<16;i++){const s=64*i+32*(e%2),r=e*32,o=92+Math.floor(Rr()*14);n.fillStyle="rgb("+o+","+(o-6)+","+(o+9)+")",n.fillRect(s+1,r+1,63,31),n.fillStyle="#ffffff28",n.fillRect(s+1,r+1,62,1),n.fillStyle="#130c232b",n.fillRect(s+1,r+31,63,1)}const t=n.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const i=(Rr()-.5)*24;for(let s=0;s<3;s++)t.data[e+s]+=i}n.putImageData(t,0,0)});ds.wrapS=ds.wrapT=Os;ds.repeat.set(2,19.2);ds.anisotropy=8;const Fd=lt(0,0,-36,10,96,ds,-Math.PI/2);Fd.material=new Pt({map:ds,bumpMap:ds,bumpScale:.009,specular:4207432,shininess:14});const Od=lt(0,.001,-36,10,96,Re(U3,2,16),-Math.PI/2);Object.assign(Od.material,{transparent:!0,opacity:.17,depthWrite:!1});Od.renderOrder=-2;Fd.receiveShadow=!0;const z3={name:"PaverReflection",uniforms:{...qi.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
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
  }`},Hn=new qi(new kn(10,96),{textureWidth:me?320:576,textureHeight:me?224:384,shader:z3,multisample:0,clipBias:2e-4});Hn.position.set(0,.003,-36);Hn.rotation.x=-Math.PI/2;Hn.material.uniforms.blocks.value=ds;Object.assign(Hn.material,{transparent:!0,depthWrite:!1,blending:bn});Hn.renderOrder=-1;Or||(Hn.getRenderTarget().texture.type=vn);Hn.camera.layers.set(1);be.add(Hn);const B3=Hn.onBeforeRender,Cu=new L(0,-100,0),Pu=new fs;let Iu=0;Hn.onBeforeRender=function(...n){xt.position.distanceToSquared(Cu)<1e-5&&Pu.angleTo(xt.quaternion)<.001&&Iu===xt.aspect||(B3.apply(this,n),Cu.copy(xt.position),Pu.copy(xt.quaternion),Iu=xt.aspect)};const k3=we(256,256,n=>{n.fillStyle="#302d37",n.beginPath(),n.arc(128,128,126,0,Math.PI*2),n.fill(),n.strokeStyle="#827c87",n.lineWidth=3;for(let t of[102,118,124])n.beginPath(),n.arc(128,128,t,0,Math.PI*2),n.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(n.fillStyle="#605a63",n.fillRect(124+t,125+e,9,5))});for(let n=0;n<6;n++){const t=lt(n%2?2.6:-1.6,.006,-n*13,.83,.83,k3,-Math.PI/2);t.material.alphaTest=.5}const V3=we(16,512,n=>{const t=n.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),n.fillStyle=t,n.fillRect(0,0,16,512)});be.background=V3;const Io=new ve;be.add(Io);const zd=new L(-.18,.55,-1).normalize(),Bd=et(Io,new ki(6.25,80),new Dt({map:Re("./assets/moon/lunar.webp"),color:14478079,depthWrite:!1}),0,0,0);Bd.position.copy(zd).multiplyScalar(104);Bd.lookAt(0,0,0);const kd=[],Vd=[];let nc=783;function ic(){return nc=Math.imul(1664525,nc)+1013904223>>>0,nc/4294967296}for(let n=0;n<1750;n++){const t=.12+.88*ic(),e=ic()*Math.PI*2,i=Math.sqrt(1-t*t),s=new L(i*Math.sin(e),t,i*Math.cos(e));s.dot(zd)>.9979||(kd.push(s.x*109,t*109,s.z*109),Vd.push(ic()))}const Hh=new Ie;Hh.setAttribute("position",new re(kd,3));Hh.setAttribute("seed",new re(Vd,1));const Hd=new ni({transparent:!0,depthWrite:!1,blending:bn,uniforms:{seconds:{value:0}},vertexShader:`attribute float seed;uniform float seconds;varying float lightness;
 void main(){
 lightness=(.32+.56*seed+.12*sin(seconds*(.6+seed)+seed*771.))*smoothstep(12.,35.,position.y);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=1.35+2.3*seed*seed;
 }`,fragmentShader:`varying float lightness;
 void main(){float a=1.-smoothstep(.05,.5,length(gl_PointCoord-.5));
 gl_FragColor=vec4(.81,.89,1.,a*lightness);}`});Io.add(new s1(Hh,Hd));Io.traverse(n=>n.layers.enable(6));const rl=we(256,256,n=>{const t=n.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),n.fillStyle=t,n.fillRect(0,0,256,256)});Nd=rl;function is(n,t,e,i,s,r,o=!1){const a=lt(n,t,e,i,s,rl,o?-Math.PI/2:0);Object.assign(a.material,{transparent:!0,depthWrite:!1,fog:!1,blending:bn,opacity:o?.052:.026}),a.material.color.set(r)}const Gd=new ki(.5,40);function gr(n,t,e,i,s,r){const o=new Dt({color:0,alphaMap:rl,transparent:!0,opacity:r,depthWrite:!1,blending:Ds,toneMapped:!1,fog:!1}),a=new Pe(Gd,o);a.position.set(n,t,e),a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.renderOrder=1,Ce.add(a)}for(let n=0;n<10;n++)for(const t of[-4.18,4.18])gr(t,.008,4-n*8,1.15,10,.46);const H3=new ii(.21,14,10),Wd=new Dt({color:16730419});Wd.color.multiplyScalar(3.6);const G3=new Dt({color:16758585}),W3=new Ye(.1,.1,.06,12);for(const n of[-18,-39,-58]){const t=[];for(let i=-5;i<=5;i++){const s=5.47+.045*i*i;if(t.push(new L(i,s,n)),i%2!==0)continue;const r=new Pe(H3,Wd);r.layers.enable(1),r.position.set(i,s-.28,n),r.scale.y=1.26,be.add(r);for(const o of[-.53,-.03]){const a=new Pe(W3,G3);a.position.set(i,s+o,n),be.add(a)}is(i,s-.29,n+.01,1.52,1.52,"#ff5019")}const e=new vs(new Gs(t),28,.014,5);be.add(new Pe(e,new Dt({color:1380122})))}const yr=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],ya=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function He(n,t,e=0){return we(768,256,i=>{const s=i.createLinearGradient(0,0,0,256);if(s.addColorStop(0,"#393046"),s.addColorStop(.6,"#100e20"),s.addColorStop(1,"#211527"),i.fillStyle=s,i.fillRect(0,0,768,256),i.shadowColor=i.strokeStyle=t,i.lineWidth=5,i.shadowBlur=8,e%3===0&&i.strokeRect(10,10,748,236),e%3===1)for(let r=0;r<28;r++)for(const o of[13,243])i.fillStyle="#fff3cd",i.fillRect(16+r*27,o-4,8,8);i.textAlign="center",i.fillStyle=e%3===2?t:"white",i.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let r=0;r<3;r++)i.fillText(n,384,164,700);i.fillStyle="#fff3ea",i.font="bold 29px sans-serif",i.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function q3(n,t){return we(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(n,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const X3=Re(I3,3,1),j3=Re(P3,2,1),K3=Re("data:image/jpeg;base64,/9j//gAQTGF2YzYxLjE5LjEwMQD/2wBDAAgGBgcGBwgICAgICAkJCQoKCgkJCQkKCgoKCgoMDAwKCgoKCgoKDAwMDA0ODQ0NDA0ODg8PDxISEREVFRUZGR//xACzAAABBQEBAAAAAAAAAAAAAAAFAAQGAwEHAgEAAgMBAQAAAAAAAAAAAAAAAAIEAwEFBhAAAgEDAwEFBAQMBQALAQAAAQIDBAARIRIFMVFhBkETgSKRcTKhFCMVM7JysYJiwRZC0VIkBzTS06LDRZNTlFVUkmPwQxEAAQMCBAIGCAMIAwEBAAAAAQIAESEDEgRRMUEF8IEicWET0VKhFJHBMrFCYgbh4nKisvGSM0PSIxUW/8AAEQgAPAD6AwESAAISAAMSAP/aAAwDAQACEQMRAD8A70u3y/faVbiWc7ZV2QqpNKK49Ti5TJqEKjYg76R4tlY9fs9Kn6vGiR3RyoLJnax6ruGDj5i+rwYNg1rr7GPwzuJFGwlfN8jQ/LrduLBL17V4xHIeHeI5Is1RRU7yOCDJsAk189y4Odc57bL4Fum4pNHW7U3FJ4upjuP4ii4yJI4Y1AT6LP77D9dst9dvpYxIhU9Ddilkut2rurXuSXU6qihpqsYmjWUdjaj2DpbhRtUAeVsFkNW2MijR009JT0q7IYkiXsRQLvtisnctS2l482jsvbJLGYi8bSrrYqJVaVZNpYAsqEhM+bkdB326ZQwwRkHyvRLA3SCri1Bhil8Q8UwO2sgOP28fut5+D6XOfQiH6i/0vXku33e4rYddPmXnn3AKKLi/Oc5TVcfoQt6mepSUj44AyPPGdbkdTxFLUmMui/dknbtXDZGNbeaQ1l9Xl2VKCFqVtB+nSDvL51rPXrQUAo9qla/IuFcNWcDQU+ayKIzknezQ7vd+Bsb43hSgrY44I1xNEzFQNVKtj3ceWPK7U7Uo2tgGvTg+5nbGdzKh5J7ASKBQSZ6yHN/T1z3i3Nw7E61AwOnxTy3FV3pR0EES7Wy0qqF07MACwtFQFjliSSPoakn81Rkn2Zt0mOM9TZKU7z92cnymcsE+cSQSKFSTpxCju+1ms5by9sxwE8dgD4HR+U6afvuWcV4Sqa7JkVqaMeboQzZ7AcHp9dyLSqOhd5NvYvlcxytu7iJGvE/m8Q+Xn+dYlKAM7ikanVLifpE630ml8D0qkeq8kgH5q7v/AI7uvzuaVF85WaVr7B6Glvl9kLmOOqtf4nAVzFfD409AfN/RndlVI5nBOPu0Z/yQTfZYOIgoojHSKsP7QGue09vtuWtZFC+f5+I1r07n6rJ2cnbtkr2G9VjYDxfjV5td36j1RRwHj/BNVVQCZjsJxtSTKkLj+bQtnppi+h0dNUxbvXmEvZ7uCPhctWYwUmvTwcFRkzs+xzbNZQ3Ci1UagqI46974RXL56/CcLRyiOV6jkZtwUwxD0Y4yOu6RtT2e7fRJuOpKmQSSwo7jADEa4BzjPZm5RurVMUHU4oWQIckYkGQIionTun5uOLqkiBtUcHHaHheQQoY6ThKKLA27Y5p6kDJIzK2xc9+LlgUAAW67hncuqXYvMyTVW/TYBxi21PTGOIK+HY/TOBgk9dOz526vV3CT1NXaq6VGdNnUxi8DxsVSapKaOOYrjcmVz8wpA+qyhvQsz/ZqHI98vYQkqp1T9nHcC52r42nrzTcrBAx2BoXKEhoiT9IspAwy6+8fLNn/ABJ4bh8QQxgsIpYpFZZNoJK6ho289pBzjPUDN8/mdnN3ycFRBwj/AM9+1G5DnKGKj7vLvPupPkkyJUZI4RJrDg8s5pc5bcWpIxBdtSCJAjEQZEpVo4ZT+GeK5uoao4tRD6SlHVcLG7bceWoOPMX0LjOLpeLi9KnjVAfpYAG49p77q5WbyMt5d4QoK1TtgSPwyN5d4EPtnml/IjDfMzoE7HWAX53NZpeaWVqO5J21M+DiXg6nqeMrqiidHCqcnAJUHt3D3dcDzzp0ucCNUJIUDOpwAM95uUv/AFuiZc/medt5wSBBApudfyjV8oqo/V1/aIt2zeN39vna0e4eLV6ATXg7bHV3JiBGEKtNKOiqCcH9rS8aqo8Lvs2cZE7O2vroqCIyysqqO3OT3DANwvkYeW5aQNLC2AMKqrhRnzO7z162F1KxFrYy6rxhI6/7kPvZBeTy6e0rCe5fhxFGXHMV9SpnpViePoYyw9QfEAa/O2fC+HqqKX1JXeLbgKA6H29WGe4gjut5LVCDxfNRk0IVFwxPgfkXP5hzGwpJTb7UgiYV46gOuj8Qclzs7U1HJFCFGXkXa7L72CPNbkFDxBpauWciHDKFX0oljJGckybSFJ+SCyTLcCTVxr2RtWUC4o9mkUNZr6zh3M0V2/Lkx4kn5fNh67gucRfVg5eeQgbnhlC7HxqVGMYH13KptwifYgdtpwpbaGOOhbXA78G2EcD93hRwDlZS9ksaUrtlNaKlR+cvmpPaFePzfIXr+Up5jMA8JV9WUNsJB7GHxuT8hz1Kiy0dTRyxNna+wxNoRgspOOqnIJAvU3UqNDXrce1k1eaFEwAoHYVhQOr9ijIWLsJAmRqqv8wfLyNjMkovIViwwRNBIggfUKMWPHXKgAFYTgddvXvunf4U84+Qz5//ALdczEdHbhR4vpH9MWyTQjr/AH23vXOdLHwHpfVxYriOco+URDFIodhn0iRvHzAzpcQJw7N0oVh7Qr3j5Pxky5OZ5bcyRIKYA4z+06Mte2S14uM8eWrd4yXkNWiQOpxYx6x0SzmOaCMIW9UsCcj3QqE51Izrgadt+njEksUmfxe7/pDFjIYx22hYyGMe2rHhYx5avWMY9tWMYx1j1M64xfu9eMY8sH4i5Gq4x+PaHb6c1UsM2QCQr9CM5+q9dlpGMKpUCXlZey/VT4X4+sqftFQrztn6LuxQD+3bnp3WbFqFwGpc2xzK/l0KRbITiBBoDuADuDo4baU/HUdL+Jp4IvzI1U/EW7tis9I9DR23MxdufUtSu8ul5i/V7LxhJY8vbCxjHl7YxjHl7YxjHl7YxjHl7YxjGrVjGMatXgesY8vbGMY8tXrHj2Hh6G2dZy/HceM1VZTQdPxkqKdTgaE562B6m2pZAAmafFm4Y4F4hnqHrZ1MkkZiYhduRu7DkH4EW25vlV5GvllR0dBhEKMGGxTodw65OvtvpJy4vWZtpkhOsfh8SNXMyNn3ewpOqT7QH1eV3LKClNwxKgPxVnCOD5+XuRet/wAaf6g6abn+Uo12RVJUd6I5PtbWx7e8c3wblsoUQdxPxDvzSD5i5pKjHWS/ZK5RlM0lKigcIqviJ9YOTlLw93t8eyn+keDJP4r5on/WL+tFEB7TgnHbgG6Kfw1y1bsaOKD05NQzToCB3rq2e7GbhS7PKOvT4uIr9P5VKZSgfzf93Ivc8y+VJSZJTuIub6TgIcho/FcUcK/aqumLnzjZy3QfyiJRjvzdVN/l3uX7+q2MfJEDD4lh+i8wpj+7bywOL4WZ5QQpRTbMAesIpP5yXMv/AKuj/XZp4r/cJc042th5CmjmhdHVh/Kc4PmO3Nh/D/hhuBqHZK1pI3U5hKqAW8mHvHW1elMcX5nMWzbUQQ53M+ap5iAfKwK1xTr+UauSYvfKwFqBV8sbsfOfHEy8fyUDLF6n2iAsy+qy6o4GqqrZG3z9huTc3xXESyrWciQCE9KNmk24zlsKNNdO27wQGofp/wBPC7etqCRRJNafl173x+X5rN2CRlyKyTKUxuniR4PlpqlOpokyf/ul/wBtz4nwknun7LldNX10/WuyQ2B7n7gWL+v9Hpfl/N5qqvmb1/4+PU+eU71HGV4Cl4pVOoD9CPL3SQdb8eoz1iSvs3FstsQICc9cAAZ9lohCpA1L3HEF+mzKcnnLa1EYhhNf/QcCdqau1WVTay9zwtq19XvLnKeLeV2a+l9H/wAPJzZrjOJp6imhlZBkqCe/Iz23N/8AngoxRWPHT+J1++LSgDw8PQ/JXslkhcWkE7GD295NIdGcveXeWInf7sxwlXLXUEE8oG91ycDA69ceVu6eFYI1RBhVGAB5XDvIwLKdHlxWNRJ4vnZhAt3CEmRJ+7W4rESX6ngiqEKSosin+VhkXZaMaMYCT1+A+2TBfVoTtkSMMqmnwuHVdx1RsZCjUHNkOZ448rQy0vqmL1Me9gEaHow0OD54KnvvQMRgPbSgkzD0VbW1BKgSH7irvXpFqYYzJuTcseV3Hu6kZ8utg6DjuQ4ZEjapiaFScElwFGP7TuOM/tGwoIoaO9VxCxtWHhSRu5C1oWOyIpxZqkrzPGrTU89K56xSLuI9sRdPru+mqYaqNZIXWRDnDDuOD9dxohsQQ4pDYgu61m1ew1ew0wyCM47+z46WxrOZoaCVIZ50SRxlU/mxnGcdnfePYLxum2pewn4N4i7epLd5x+68WaN1yrBvkbx7BaNsCgYhgvF9PNUUdMIULstbTnTGg36nWyKclR1dU1HuBmi2ybCezBDDHz6Xbl1hGOTumne68BAng1bG2pO4+zf2rV61ZDV7eMYx5asYxj28sYxj28zYxjHt1yOiIS7BF/uJAx7TpY9YwCXZdCbKenGCSkaaEncdqjzPmcfG8esYQ7rbUdUK2BJ1BVZMkBsZwCR5fK8bMY3Vgv4khWtakemqo9rOPWkT04jsOrBpNoK9jLkHytW0cWOxNrHtXp3s7bNeRpXAKzRsD0KnOfli1aquJTuXW7vdl+r9vS/XIV9PxtLLVVD7I4lLE9uBoB3nyuD/AOY3JippaXj4t2ZaiOSR+i+mmfd7SSe67EpKlADiW+SWla6d3tDpd/uq9PaPS4Vzfjjl+TmlC1EkVOWIWFMKNnluK4JPbm2hoooxjbc1GWSkbdPi7yaOh3iwRuOnxYaVqqrzne3zsuI8aWiUhOw4vcTi8XINqOn7WHjeuoxlZHQd4DD682YaMMpUjIIu9Kzs6sTpEpg6V+DtwtzxFea1GyfeQDPf3298B8TDWVnIUkysC9NvhcZ0ZHHeB0P8115i0lUzodfFreuEDw49xo+5ynOXV+WmaSkcPy+D5mUzByq7ahslaVR3EeB0dn4b5KmBjhq6hEGQEWQgDJ8h5WWm8Bcu7vtanCHplzux39dfkbhKQE0HzeqCSZCh/N6H7BHK8rmlFd20laiqpqCesEONZ/U2UQO1jNeCf2BnvCEXJVlJNNXVNUVlf7rEpTaoXGQAMHcf0W/8Lcfy3FU5pa+WGWNSPs/pbiyLjVWJAGOzrqbQiI7nq9xWaPic/tZbK5kIsAAiAoVPFVJUTwh082zGXzt9V60kiVE9qk1MHqENzHw3oVsNRHU1MgjJ3JLKzr7y7cjsOMeXld8/GSSVQqElh+jt+8p1dxqSCsgdGHXpaEMcZV1K7cFCUq1BVURxBJDpllLEtR8wSR9vgVD5JSgPjuZpGGfYbyKvXWUk7OxKhIJGxcS8XcxxvKTx0x5D0FpXO/ELSBnI0wQ6/RHdZSLwNxkbgzzSy7m+jIU98+eoAY+y3t4ZgtYHienc+zyjIXkxdwBexHaCfVOrqt8+v5e1gtBIAESaxQDTwcCP4HH/AGkT3+g+vf1vpv8ABvA/+nw/GT/fd8W/W9hdMjQP1aL94JSPdxQAf7fDufkv/wBBzLhmT/hb/wCr55yfhyopOdWggWSRZR6kTbf/AOecHU6e4T25N9e9GP1PU2LvA278DdtJ6Z64sXwjvakl+myvN7WYyFy7dWEHAsEQTCsO1E8X4YrVETTR1UdN9lhjiHREUfBRbu2UofCjrduYv+dcWvUn7uM0LVjHrxq9sY9Y0bV4HrGNtV0sdXEUcZGDj5+VuLZJgjvatkmrUvlP2+t4mqkSIzQemSfTfONPPA0I/TfRq7h6DkSGqYFkYdGyyn4qRkdx0uYYUOpxk3FCgP2fTs2EXUbffTvcGzfuIAg+wOM0PjqMhftSMvayr9eMZsZz3E0lDXwxQqQjIGKthtdzDzHd0u8ZYnp+1ycsSbc+PyDnL5eMJKadNt2ovLXbJJ4Hh4Ozn+W4DkPvacO1bp7+x193vLjGO4WAkgRHV10Ps/pdNrLK/FEdO5ylrUNi1sIVZUZAidXfl+0Ezxj5N7R85WUpwjaYxqSfqNsx94feP6B+i6/dk6ff0vRcUePsDuN2zcHaTQCOO46nasAW+v5M/wATV8ZDXpXVU8r1j4XP3giXI26jAXp52FFFGQxJbp3f0tLtg4DA4H7O62tRO/2cLOXrRtwkgU0V8BSHFzfHpq+spUQyIJFkQqddwYYvm/G8RDVSqjyTBSBovpj/AKs3yikikPr3D2VHwcZqncPo4rKbeI/Xh3nonqJuPyXObilJ4Qog6yrU1yODoyyRZGD5fcm+PBcm8W0NnJ66uhoYZJZWACIzY1JbaCcAAE647LHfw8r5D8jyzr/aavC/BUX6rjpTiIDYLKKiPg8CZYdmHf8AzBpsD0qWZu3eQmPZgke3Fnz4f4941imjaoVRhTMxLgdnqLtc/rE3cjKTuenxae83eBA7h6Zb+VrR0gmd3HpfGk80O6np1jOSMyncOnUBcfXZoeE+DU5FH8Zqgj4GUj2XeMkNSene6Per3rexPocq2iwfqXWfpwqr1uiS+fcpy1dyJ/xExkUZIjQ4TPloMj430dPDvEIQRQwadq7vyibljKjh09rhefc9b2D0OStVu2OymD3lxiSWGfxhx70TogmEhiKKpiP0tmM5GRi5InH0cX4ump0/NijX9C3avLFJJMRJLoxqO6iet2oR5qt4k163VJcO4vxgsMFPSJRvmNFTdNKsKjXGS22Qd5ObmixougRQOzAxbEJ4NXN9w44vZ+8+cbq/WL5/yVZyKyNVUsFI7EsxEvISVqDJydtO/ur+yItuOgFzrkpjR0U88apvSJ2GRplUJGcY8xe0jZ4gSp93K5ZBhKlKAkSYUDFPEPhm4uNy+bcfVV81X9olpDExI3ejE8aEfm65uMV3j/xLNOUHINCuWAEMcS41x/Yenfce6iTMPpCzbI+n2l+uVlcsm3/tqBSQrTxL8b51wcR/in0OQeKDUSz0M7U8qwhirOUYKPMZJHfdfFeJuT5zjK6lrpFnVIGZZCgEuUMZHvLgdeumubh5BOBdRuafEOVgSlQgRX5v0d9KEgwsGKbcavj2CVJSTvjA4DTRiKmRQ2M2xryfVxnyuYTRqNg5aqtVU2evUovn9Vs9gI1zYxooPS3S1IbprbSNAr6ZsY6y9LN8fVTUNTFUQNsdWGD+kHtHddI0jJ7AbrubHueL2LtyloXcxZSr6V3EJV/CVAHx2bZYlJSRuFAjvEMkviflIuQSdqyZlWTc0WcIwzqmMYwcY1udcdwfGzUVO8lMjs0SliS2pI+dw7t6DB6ex15hCSdukl+nv8pyHu6gmMWExS5vhMfijd8O7nsyFEY6U/CjTubz+JOD5Gm9N65YfWAXaJDHKrZGAuBnOenbdSeF+FQEiijznOSXYg925j8Olt5iDsfYXHAA2fPzOSvWCQQIB3kV38XbczFxZqr2D0M8tfG30Y6l9M/6acA9mGZAv14uM0MdRQcjFSxV1YadzkwyPHIOp91XeIyqunQOLvaJMz3OBEGC591CTbxECY36nKPtUuMrSVB/7hfypRaenjlGHXd8yf620tA4HW9/E2b1dWQD+Dt7LqPUqaZSvfpuAx3W1q/C/EVbZlptevuyzJ+S4uyWnFkEf2dqSRB0aPL8gCR9gg6/+/i/47HHwRwOT/hpP/NVX/Ldr0IEBsm1IBrto5IzNyBtto//2Q=="),Y3=Re("data:image/jpeg;base64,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"),zt=[],J3=we(512,512,n=>{n.fillStyle="#110e24",n.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const i=yr[Math.floor(Rr()*yr.length)];n.shadowBlur=7,n.shadowColor=i,n.strokeStyle=i,n.lineWidth=2,n.strokeRect(t+3,e+3,58,58),n.fillStyle=i+"42",n.fillRect(t+4,e+4,56,56)}}),Vi=we(512,512,n=>{n.fillStyle="#231624",n.fillRect(0,0,512,512);for(let t=0;t<22;t++)n.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],n.fillRect(0,t*24,512,23),n.fillStyle="#1d1725",n.fillRect(Rr()*512,t*24,2,24)});Vi.wrapS=Vi.wrapT=Os;Vi.repeat.set(2,2);const fe=new nl(16764074,0,8,1.7);be.add(fe);const qd=[],Z3=new Ft(16770008),ci=Array.from({length:4},()=>{const n=new nl(16777215,0,7,1.7);return be.add(n),n}),Nt=new C1(16764566,0,7,1.13,.68,1.65);Nt.castShadow=!me;Nt.shadow.mapSize.setScalar(512);Nt.shadow.normalBias=.017;Nt.shadow.bias=-45e-5;Nt.shadow.camera.near=.18;Nt.shadow.autoUpdate=!1;Nt.position.set(0,3,0);Nt.shadow.needsUpdate=!0;let Uu=null;be.add(Nt,Nt.target);function Q3(n,t,e){Rd(n.z);const i=Math.floor((4-n.z)/8);for(let r=0;r<4;r++){const o=ci[r],a=(i+Math.floor(r/2))*2+r%2,l=zt[a];if(!l){o.intensity=0;continue}const c=1-Lt.smoothstep(Math.abs(n.z-l.z),3.6,8);o.position.set(3.92*l.side,1.58,l.z),o.color.set(l.name==="XS"?"#ff1336":l.name==="WOOD BALL"?"#54c6ff":l.color),o.intensity=c*9.5,o.color.lerp(Z3,.19)}const s=e>0&&t;if(Nt.intensity=s?16*Lt.smoothstep(e,0,2):0,s){Nt.position.set(t.side*10.58,3.08,t.z+.62);const r=t.club?Math.sin(Ct*.93+t.z)*1.48:0;Nt.target.position.set(t.side*9.12,.3,t.z+r),!me&&(t!==Uu||t.club)&&(Nt.shadow.needsUpdate=!0),Nt.color.set(t.club?15059199:16764309)}Uu=s?t:null,Hn.visible=e<2.5}function $3(){const t=new Uint8Array(1048576);let e=12917;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=[8,32,128,256].map(a=>({size:a,values:Float32Array.from({length:a*a},i)}));function r({size:a,values:l},c,h){const f=c*a/512,u=h*a/512,d=f|0,m=u|0,x=(v,w)=>l[v%a+a*(w%a)],M=Lt.lerp;return M(M(x(d,m),x(d+1,m),f-d),M(x(d,m+1),x(d+1,m+1),f-d),u-m)}for(let a=0;a<512;a++)for(let l=0;l<512;l++){const c=Math.min(l,a,511-l,511-a),h=Math.min(l,512-l)<Math.min(a,512-a)?a:l,f=r(s[2],l,a)*.65+r(s[3],l,a)*.35;let u=161+29*r(s[0],l,a)+20*r(s[1],l,a)+32*f+13*i();u-=Math.max(0,.38-f)*130,u-=72*Math.exp(-(((c-24)/3)**2))+35*Math.exp(-c/11),c>=15&&c<=17&&h%15<10&&(u=255);const d=(l+a*512)*4;t[d]=t[d+1]=t[d+2]=Math.min(255,u),t[d+3]=255}const o=new Nr(t,512,512);return o.colorSpace=Ve,o.generateMipmaps=!0,o.minFilter=vi,o.magFilter=Ln,o.anisotropy=4,o.needsUpdate=!0,o}const Lu=$3(),Te=new gn({map:Lu,bumpMap:Lu,bumpScale:.0025,roughness:.47}),_a=new gn({map:Vi,roughness:.39}),Ke=new gn({metalness:.42,roughness:.25}),ae=new zh(1,1,1,2,.105),Qt=new Ye(.5,.5,1,20),Vn=[];function Ws(n){const t=new Map;function e(s,r,o,a,l,c,h,f){t.has(s)||t.set(s,[]),pe.position.set(r,o,a),pe.scale.set(l,c,h),pe.updateMatrix(),t.get(s).push([pe.matrix.clone(),f])}function i(){for(const[s,r]of t){const o=new Bi(s===Ke?Qt:ae,s,r.length);r.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,new Ft(l))}),o.receiveShadow=!0,n.add(o)}}return{place:e,finish:i}}const Se=-3.41,Xd=9.4;function Ba(n){const t=Lt.clamp((n-Xd)/.36,0,20),e=Lt.clamp((n-24.1)/.35,0,3);return .19-t*.18+e*.14}function Gh(n,t){return t>27.45||n<-3.52||n>3.5?!1:t<17.15?n>=1.81&&n<=3.15:!(t>24.91&&t<26.15&&Math.abs(n)<1.62||Math.abs(t-26.23)<.42&&Math.abs(Math.abs(n)-.67)<.4||n<-2.46&&t>18.25&&t<23.52||Math.abs(n)>2.06&&t>23.82)}const ty=["Roulette","Blackjack","Slots","Baccarat","High Low","Three Card","Lucky 7","Wheel"],Bn=2.48,bo=40,Rs=(n,t)=>({x:Bn+t*Math.sin(n),d:bo-t*Math.cos(n)}),ka=ty.map((n,t)=>{const[e,i]=[[-3.65,33.4],[3.65,33.4],[-8,38],[8,38],[-7,45],[7,45],[-3.4,49],[3.4,49]][t];return{x:Bn+e,d:i,name:n,i:t}}),Wh=[],jd=[],Kd=[],Cs=[];function Yd(n,t){return t<17.25?Gh(n,t):t<28.5?Math.abs(n-Bn)<1.24:Math.abs(n-Bn)>12.68||t>54.44||Math.hypot(n-Bn,t-bo)<4.41?!1:!jd.some(e=>Math.hypot(n-e.x,t-e.d)<.83)&&!ka.some(e=>Math.hypot(n-e.x,t-e.d)<1.48)&&!Kd.some(e=>Math.hypot(n-e.x,t-e.d)<.49)&&!Wh.some(e=>Math.abs(n-e.x)<.71&&Math.abs(t-e.d)<.73)}function ey(n){const t=Se,e=Bn,i=bo,s=15183201,r=3282459,o=1642262,{place:a,finish:l}=Ws(n),c=(g,p,b,A,U,P)=>a(Ke,g,t+p,-b,2*A,U,2*A,P),h=(g,p,b,A=.022)=>{const U=et(n,new On(g,A,6,96),new Dt({color:b}),e,t+p,-i);U.rotation.x=Math.PI/2},f=(g,p=1,b=1)=>Re("./assets/nova/"+g+".webp",p,b),u=f("carpet",10,10),d=f("marble",2,11),m=f("amber",14,1),x=["blue","ruby","plum"].map(g=>f(g)),M=new Pt({map:Vi,color:8471081,shininess:49,specular:14792842}),v=we(1024,180,g=>{g.fillStyle="#241213",g.fillRect(0,0,1024,180),g.fillStyle="#ffdf98",g.textAlign="center",g.font="600 112px sans-serif",g.fillText("N O V A",512,130),g.strokeStyle="#ffcb71",g.lineWidth=4;for(const p of[-1,1])for(let b=0;b<4;b++)g.beginPath(),g.moveTo(512+p*250,140),g.lineTo(512+p*(302+b*34),42+b*16),g.lineTo(512+p*500,42+b*16),g.stroke()});F(e,t-.095,-22.5,3.3,.19,12,r),F(e,t+3.46,-22.55,3.3,.19,11.86,o);for(const g of[-1,1]){F(e+g*1.57,t+1.7,-22.5,.14,3.4,11.88,r);for(let p=0;p<8;p++)F(e+g*1.48,t+1.72,-17.4-p*1.42,.035,3.32,.035,s,!0),F(e+g*1.43,t+1.79,-17.4-p*1.42,.12,.62,.13,16767124,!0);F(e+g*7.38,t+2.88,-28.13,11.72,5.85,.21,r),F(e+g*13.27,t+2.89,-41.48,.22,5.85,26.87,r)}F(e,t+4.62,-28.12,3.08,2.44,.2,r),lt(e,t+2.51,-28.28,2.74,.56,He("EXIT ↑","#ffdd88",2)).rotation.y=Math.PI,F(e,t+2.88,-54.94,26.6,5.86,.22,o),F(e,t-.1,-41.5,26.6,.2,27,r),F(e,t+5.91,-41.5,26.6,.2,27,4399652),lt(e,t+.008,-41.5,26.5,26.86,u,-Math.PI/2);const w=lt(e,t+.019,-26.39,2.91,19.53,d,-Math.PI/2);w.material=new Pt({map:d,specular:13346955,shininess:49,emissive:6374967,emissiveMap:d});for(const g of[-1,1])F(e+g*1.44,t+.022,-26.42,.04,.01,19.46,s,!0);for(let g=0;g<15;g++)F(e,t+.021,-17.32-g*1.28,2.83,.006,.012,11242610);for(let g=-3;g<=3;g++){const p=e+g*4.1,b=41.5+g*4.1;F(p,t+5.68,-41.5,.24,.24,26.6,r),F(p+.13,t+5.74,-41.5,.033,.028,26.6,16764291,!0),F(e,t+5.66,-b,26.4,.23,.23,r),F(e,t+5.74,-b-.13,26.4,.025,.035,16764291,!0)}for(const g of[-1,1])for(const p of[29.6,35.2,42.1,48.6,53.7]){const b=e+9.48*g;jd.push({x:b,d:p}),et(n,Qt,M,b,t+2.84,-p).scale.set(.82,5.66,.82);for(const A of[.19,.37,4.95,5.15,5.4])c(b,A,p,A>5?.6:.48,.11,s);F(b-g*.43,t+2.26,-p,.14,.72,.25,16763512,!0)}const S=(g,p,b,A)=>et(n,new Ye(g,g,b,96,1,!0),A,e,t+p,-i);c(e,.64,i,2.89,1.28,r),c(e,1.3,i,2.92,.07,s),c(e,1.36,i,2.91,.07,5253705),S(4.01,.54,.97,new Dt({map:m}));const y=et(n,new Ih(3.64,4.13,96),new Pt({map:d,color:3809316,specular:16762010,shininess:39,side:Oe}),e,t+1.11,-i);y.rotation.x=-Math.PI/2,S(4.13,1.07,.083,M);for(const g of[.09,.19,.98,1.035])h(4.017,g,16763492);h(2.93,1.35,16759422);for(let g=0;g<88;g++){const{x:p,d:b}=Rs(g*Math.PI/44,2.99),A=[3438932,12805906,8724763,16044181][g%4];c(p,1.075,b,.049,.225,A),c(p,1.225,b,.023,.105,A),c(p,1.074,b,.051,.084,16770737)}for(const[g,p]of[[4.41,4.81],[3.55,4.49],[2.68,4.21],[1.69,3.99]]){S(g,p,.22,M);for(const b of[-.117,.117])h(g,p+b,16764534,.033);for(let b=0;b<Math.ceil(g*53);b++){const A=Rs(b*Math.PI*2/Math.ceil(g*53),g-.07),U=.22+.24*(.5+.5*Math.sin(b*2.37));F(A.x,t+p-.12-U/2,-A.d,.043,U,.043,[16763528,16775144,11364667,16769459][b%4],!0)}}S(4.39,5.29,.74,new Dt({map:v,side:Oe})).material.map.repeat.set(5,1),v.wrapS=Os,v.offset.x=.5,h(4.4,5.66,16768146);for(let g=0;g<24;g++){const{x:p,d:b}=Rs(g*Math.PI/12,4.49);c(p,4.56,b,.115,.24,o),F(p,t+4.436,-b,.135,.018,.135,[16746685,9471741,16767634][g%3],!0)}function _(g,p,b,A=.76){Kd.push({x:g,d:p}),c(g,.055,p,.285,.095,s),c(g,A*.5,p,.052,A,s),c(g,A-.093,p,.305,.065,s),c(g,A-.025,p,.313,.12,9444665);const U=et(n,ae,Te.clone(),g-.273*Math.sin(b),t+A+.247,-p-.273*Math.cos(b));U.material.color.set(7868717),U.scale.set(.56,.48,.105),U.rotation.y=b}for(let g=0;g<28;g++){if(g===0||g===1||g===27||g%7===0)continue;const p=g*Math.PI/14,{x:b,d:A}=Rs(p,4.79);_(b,A,p+Math.PI),g%3!==0?Cs.push({x:b,d:A,yaw:p+Math.PI,kind:"seated"}):Vn.push({sofa:!1,x:5+A,z:zt[7].z+b,top:t+.795,yaw:p+Math.PI,angle:0,range:1.12,nova:!0})}function E(g,p,b,A){const U=Math.sin(b),P=Math.cos(b);Wh.push({x:g,d:p,i:2,name:"Slots"});const N=(k,Q,st,dt,It,qt,Xt,jt=!1)=>{F(g+U*st+P*k,t+Q,-p+P*st-U*k,Math.abs(P)<.1?qt:dt,It,Math.abs(P)<.1?dt:qt,Xt,jt)};N(0,1.24,0,1.01,2.48,.69,o),N(0,.88,.39,1,.17,.39,5318969),N(0,.98,.51,.94,.025,.117,s,!0);for(let k=0;k<5;k++)N((k-2)*.152,1.005,.49,.094,.025,.092,[14489415,2444027,16764226][k%3],!0);for(const k of[-.47,.47])N(k,1.74,.35,.027,1.51,.032,[5544959,16719972,12544767][A%3],!0);N(0,2.49,0,1.02,.055,.69,s),N(0,2.57,0,.19,.12,.12,16746542,!0),lt(g+U*.352,t+1.735,-p+P*.352,.897,1.49,x[A%3]).rotation.y=b;const O=g+U*1.02,G=p-P*1.02;_(O,G,b+Math.PI,.65),A%3===1&&Cs.push({x:O,d:G,yaw:b+Math.PI,kind:"seated"})}for(const g of[-1,1])for(let p=0;p<19;p++)E(e+g*12.55,30+p*1.24,-g*Math.PI/2,p+(g+1));for(let g=0;g<18;g++)E(e+(g-8.5)*1.19,54.26,0,g);const C=we(768,768,g=>{g.fillStyle="#075344",g.fillRect(0,0,768,768),g.strokeStyle="#eec77b",g.lineWidth=4,g.beginPath(),g.arc(384,384,346,0,7),g.stroke(),g.fillStyle="#ffd88b",g.textAlign="center",g.font="bold 59px serif",g.fillText("N O V A",384,350);for(let p=-2;p<=2;p++)g.strokeRect(346+118*p,456-15*p*p,77,117)}),T=we(512,512,g=>{for(let p=0;p<37;p++){const b=p*2*Math.PI/37;g.save(),g.translate(256,256),g.rotate(b),g.fillStyle=p===0?"#006944":p%2?"#b70e26":"#141019",g.fillRect(-19,-255,38,120),g.fillStyle="white",g.font="bold 23px serif",g.textAlign="center",g.fillText(String(p),0,-211),g.restore()}});for(const{x:g,d:p,name:b,i:A}of ka){c(g,.1,p,.77,.17,r),c(g,.46,p,.42,.78,s),c(g,.87,p,1.21,.21,r),c(g,.98,p,1.205,.034,s);const U=et(n,new ki(1.17,48),new Dt({map:C}),g,t+1.002,-p);U.rotation.x=-Math.PI/2;const P=et(n,new On(1.19,.07,8,48),Te.clone(),g,t+.99,-p);P.material.color.set(4464679),P.rotation.x=Math.PI/2;for(let O=0;O<15;O++){const G=O*.138-1,k=g+.94*Math.sin(G),Q=p+.94*Math.cos(G),st=.04+O%5*.027;c(k,1.006+st/2,Q,.051,st,[15541059,1651302,16771532,3252834][O%4]),c(k,1.01+st,Q,.031,.007,16768407)}if(A===0||A===7){c(g,1.08,p,.626,.14,r),c(g,1.16,p,.607,.025,s);const O=et(n,new ki(.58,60),new Dt({map:T}),g,t+1.18,-p);O.rotation.x=-Math.PI/2,c(g,1.185,p,.32,.035,r),c(g,1.31,p,.054,.29,s),c(g,1.44,p,.16,.031,s)}else if(A===2){F(g,t+1.45,-p,.42,.88,1.04,o);for(let O=-1;O<=1;O++)lt(g+.217,t+1.46,-p+O*.318,.308,.84,x[O+1]).rotation.y=Math.PI/2}else for(let O=0;O<4;O++)F(g-.315+O*.21,t+1.01,-p,.18,.012,.29,16774115),c(g-.315+O*.21,1.02,p,.039,.008,O%2?1381653:13439540);const N=we(512,112,O=>{O.fillStyle="#27151a",O.fillRect(0,0,512,112),O.strokeStyle="#ffc968",O.strokeRect(4,4,504,104),O.fillStyle="#ffe09a",O.textAlign="center",O.font="bold 54px serif",O.fillText(b.toUpperCase(),256,76,478)});lt(g,t+1.2,-p+.78,.91,.201,N),Cs.push({x:g,d:p+1.56,yaw:0,kind:"dealer"});for(const O of[-1.62,1.62,-.78,.78]){const G=g+1.68*Math.sin(O),k=p-1.68*Math.cos(O);_(G,k,O+Math.PI,.57),O!==.78&&Cs.push({x:G,d:k,yaw:O+Math.PI,kind:"player"})}}for(let g=0;g<6;g++){const p=(g+.5)*Math.PI/3;Cs.push({...Rs(p,3.37),yaw:p,kind:"staff"})}for(let g=0;g<18;g++){const p=g*2.4,b=Rs(p,6.3+g%4*.67);Math.abs(b.x-e)>1.5&&Yd(b.x,b.d)&&!ka.some(A=>Math.hypot(A.x-b.x,A.d-b.d)<2.38)&&Cs.push({...b,yaw:p+1.1,kind:"guest"})}if(l(),!me){n.traverse(p=>{p.isMesh&&p.layers.enable(2)});const g=new qi(new kn(2.8,18.7),{textureWidth:512,textureHeight:320,color:10066329,multisample:0});Or||(g.getRenderTarget().texture.type=vn),g.camera.layers.set(2),g.rotation.x=-Math.PI/2,g.position.set(e,t+.027,-26.78),Object.assign(g.material,{transparent:!0,opacity:.24,depthWrite:!1}),g.material.fragmentShader=g.material.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","gl_FragColor = vec4( blendOverlay( base.rgb, color ), 0.23 );"),n.add(g)}}const qh=[[1.66,19],[2.18,21.35],[1.52,23.3]];function ny(n,t){return t<17.15?Gh(n,t):Math.abs(n)>3.48||t>27.46||n<-1.63&&t>18.1&&t<23.7||t>23.82&&Math.abs(n)>2.14||t>24.98&&t<26.97&&Math.abs(Math.abs(n)-1.06)<.86?!1:!qh.some(([e,i])=>Math.abs(n-e)<1.07&&Math.abs(t-i)<.65)}function iy(n,t){const e=Se,i=1058122,s=13472326,r=10621755,{place:o,finish:a}=Ws(n),l=(u,d,m,x,M,v)=>o(Ke,u,e+d,-m,x,M,x,v);for(const u of[-1,1])F(u*3.94,e+2,-22.29,.15,4.1,11.42,i),F(u*3.84,e+3.47,-22.29,.12,1.08,11.4,1249826),F(u*3.81,e+.11,-22.29,.08,.2,11.4,s);for(let u=0;u<9;u++)F(0,e+3.91,-17.25-u*1.25,7.8,.16,.12,1051927);for(let u=0;u<12;u++)for(let d=0;d<18;d++)F((u-5.5)*.65,e+.006,-16.95-d*.621,.645,.014,.616,(u+d)%2?15129546:11893321);F(-2.99,e+.53,-20.9,.73,1.06,5.16,6499868),F(-2.97,e+1.11,-20.9,.97,.12,5.28,3547698);for(let u=0;u<55;u++)l(-2.6,.54,18.41+u*.092,.046,1.03,s);for(const u of[.12,1.04])F(-2.56,e+u,-20.9,.04,.034,5.13,16750634,!0);for(const u of[19.56,22.24]){const d=et(n,new On(.9,.036,8,40,Math.PI),Ha,-3.55,e+1.99,-u);d.rotation.y=Math.PI/2;for(let m=0;m<3;m++){const x=1.24+m*.46;F(-3.68,e+x,-u,.34,.04,1.82,s),F(-3.5,e+x,-u,.02,.015,1.8,16756306,!0);for(let M=0;M<10;M++){const v=u+(M-4.5)*.166,w=.95+.11*((M+m)%3),S=[4663308,1593653,9781518,2373465][(M+m)%4];l(-3.65,x+.115*w,v,.094,.2*w,S),l(-3.65,x+.25*w,v,.041,.1*w,S),l(-3.65,x+.303*w,v,.045,.023,s),l(-3.65,x+.104*w,v,.097,.083,M%2?16765590:r)}}}lt(-3.47,e+2,-20.9,.74,.55,He("VELVET","#ffbd62",0)).rotation.y=Math.PI/2;function c(u,d,m){l(u,.76,d,.455,.07,s),l(u,.83,d,.45,.115,r);for(const M of[-1,1])for(const v of[-1,1])l(u+M*.135,.38,d+v*.135,.031,.76,s);const x=et(n,Xh,Ha,u,e+.28,-d);x.scale.setScalar(3.55),x.rotation.x=Math.PI/2,Vn.push({sofa:!1,x:5+d,z:t.z+u,top:e+.89,yaw:m,angle:-.52,range:.93})}for(let u=0;u<6;u++)c(-2.04,18.91+u*.79,Math.PI);for(const[u,d]of qh){l(u,.035,d,.55,.05,s),l(u,.54,d,.087,1.06,s),l(u,1.065,d,.87,.05,s),l(u,1.1,d,.86,.04,2168364);for(const m of[-1,1])c(u+m*.65,d,m>0?Math.PI:0)}for(let u=0;u<3;u++){const d=24.1+u*.35;F(0,e+.07+u*.14,-(d+27.9)/2,5.15,.14,27.9-d,3478563),F(0,e+.114+u*.14,-d,5.12,.024,.021,16717622,!0)}const h=new Dt({color:16714537});for(let u=0;u<53;u++)l((u-26)*.136,2.16,27.69,.18,3.54,u%2?7343912:4327457);for(const u of[2.36,2.53]){et(n,new On(u,.027,8,64,Math.PI),h,0,e+1.34,-27.41);for(const d of[-1,1])F(d*u,e+.88,-27.41,.05,.94,.05,16716842,!0)}lt(0,e+2.98,-27.34,2.36,.66,He("VELVET","#ffae69",2));const f=new Pt({color:14541809,envMap:ei,reflectivity:.55,shininess:105});for(const u of[-1,1]){const d=u*1.06;et(n,Qt,f,d,e+2.2,-26).scale.set(.052,3.56,.052),l(d,.44,26,.25,.04,s);for(const m of[19,22,25])l(d,3.68,m,.25,.32,1643813),et(n,Qt,new Dt({color:m===25?16748718:16767650}),d,e+3.51,-m).scale.set(.19,.019,.19)}a()}function sy(n,t){if(n.lower.visible)for(const{n:e,x:i,variant:s,rest:r}of n.troupe){const o=t+s*2.4,a=.96*t+.52*Math.sin(o*1.57)+s*Math.PI,l=e.resident,c=e.limbs[1],h=.5+.5*Math.sin(o*2.2);l.rotation.y=a,l.position.set(i-.4*Math.cos(a),Se+.43,-26+.4*Math.sin(a)),e.idleNPC(o);for(let _=0;_<2;_++){const E=e.limbs[_],C=_?.23+.96*h:.08;E.hip.rotation.x=-C*.67,E.knee.rotation.x=C,E.ankle.rotation.x=-C*.33,E.hip.rotation.z=_?.13:-.1-.23*h}const f=e.limbs[0];f.arm.rotation.z=r[0]-.84-.74*Math.sin(o*1.58),f.arm.rotation.x=-.43*Math.cos(o*1.34),f.elbow.rotation.x=-.4;const{arm:u,elbow:d}=c,m=e.reach.clone(),x=u.parent.worldToLocal(n.lower.localToWorld(new L(i,Se+2.12+.105*h,-26))).sub(u.position),M=d.position.length(),v=m.length(),w=Math.min(x.length(),M+v-.001),S=(w*w+M*M-v*v)/(2*w);x.normalize();const y=new L(0,0,-1);y.addScaledVector(x,-y.dot(x)).normalize().multiplyScalar(Math.sqrt(Math.max(0,M*M-S*S))).addScaledVector(x,S),u.quaternion.setFromUnitVectors(d.position.clone().normalize(),y.clone().normalize()),d.quaternion.setFromUnitVectors(m.normalize(),x.multiplyScalar(w).sub(y).normalize().applyQuaternion(u.quaternion.clone().invert()))}}function ry(n){const s=we(768,200,f=>{f.fillStyle="#100e21",f.fillRect(0,0,768,200),f.strokeStyle=4479743,f.lineWidth=8,f.strokeRect(6,6,756,188),f.textAlign="center",f.fillStyle="white",f.font="900 81px sans-serif",f.fillText("UNDERGROUND",384,99,698),f.fillStyle=4479743,f.font="bold 45px sans-serif",f.fillText(n.casino?"↓   B1   •   CASINO   ↓":n.velvet?"↓   B1   •   LIVE STAGE   ↓":"↓   B1   •   PARTY   ↓",384,163)});n.casino&&lt(0,2.49,.15,2.19,.51,He("CASINO ↓","#ffcc55",2)),lt(2.48,2.765,-8.73,2.25,.56,s),lt(2.46,2.76,-6.24,2.13,.54,s);for(const f of[-1,1]){const u=2.48+f*1.035;F(u,1.46,-8.82,.125,2.6,.16,2234671),F(u,1.46,-8.725,.041,2.54,.025,4479743,!0);for(let d=0;d<7;d++)F(u,1.28,-8.61+d*.142,.033,2.15,.033,9991249);for(const d of[.26,1.18,2.34])F(u,d,-8.25,.055,.068,1.03,11831897);F(u-f*.06,.2,-7.07,.036,.014,3.4,4479743,!0)}F(2.48,.09,-9.13,2.24,.2,.58,4995920),F(2.48,2.85,-8.99,2.2,.71,.24,2234671);const r=new ve;n.front.add(r);const o=Ce,a=cs;Ce=r,cs=new Map;for(let f=0;f<20;f++){const u=.19-(f+1)*.18,d=Xd+(f+.5)*.36;F(2.48,u-.12,-d,2.3,.24,.362,f%2?4405588:3419205),F(2.48,u-.014,-d+.171,2.12,.032,.021,f%4?4479743:16713561,!0);for(const m of[-1,1])F(2.48+m*.977,u+.007,-d,.056,.017,.34,4479743,!0),f%3===0&&F(2.48+m*.96,u+.47,-d,.045,.94,.045,12226634)}for(const f of[-1,1]){F(2.48+f*1.14,-.27,-12.96,.14,6.65,8.02,2234671);const u=et(r,ae,Ha,2.48+f*.96,-.71,-13);u.scale.set(.074,.074,8.14),u.rotation.x=-Math.atan(.5);for(let d=0;d<6;d++){const m=9.65+1.24*d;F(2.48+f*1.06,Ba(m)+1.6,-m,.04,.69,.045,d%2?16713561:4479743,!0)}}const l=et(r,yn,new Uh({color:2234671}),2.48,1.2,-13);l.scale.set(2.37,.17,8.81),l.rotation.x=-Math.atan(.5);const c=Se;n.casino||F(0,c-.115,-22.25,8,.23,11.32,2235186),F(-1.32,c+1.98,-16.7,5.36,4,.2,2234671),n.casino||F(0,c+4.11,-22.27,8,.19,11.5,1577763),n.casino||F(0,c+2,-27.98,8.05,4.12,.2,2234671),F(2.48,c+3.54,-16.92,2.31,1.04,.16,2234671);const h=we(512,128,f=>{f.fillStyle="#101626",f.fillRect(0,0,512,128),f.textAlign="center",f.fillStyle=4479743,f.font="bold 68px sans-serif",f.fillText("↑  STREET",256,89)});if(lt(2.48,c+3.48,-17.02,1.94,.62,h).rotation.y=Math.PI,n.casino)ey(r);else if(n.velvet)iy(r,n);else{const f=lt(0,c+.006,-22.23,7.78,11.2,Vi,-Math.PI/2);f.material=new Pt({map:Vi,shininess:35,specular:7427191}),f.material.color.set(4792376);for(const m of[-1,1]){F(3.94*m,c+2,-22.29,.15,4.1,11.42,2234671);for(let x=0;x<13;x++){const M=17.34+x*.831;F(m*3.82,c+2,-M,.12,3.99,.21,4534603),x%3===0&&F(m*3.73,c+3.54,-M,.13,.048,.14,13505117,!0)}F(m*3.69,c+.09,-22.25,.056,.038,11.24,16713561,!0);for(let x=0;x<3;x++)F(m*2.97,c+.46+x*.91,-25.07,1.06,.9,.94,1183515),lt(m*2.97,c+.46+x*.91,-24.588,.87,.87,Br);is(m*2,c+.028,-23.51,4,5,m>0?16713561:4479743,!0)}for(let m=0;m<3;m++){const x=24.1+m*.35;F(0,c+.07+m*.14,-(x+27.9)/2,5.08,.14,27.9-x,4335417),F(0,c+.11+m*.14,-x,5.05,.028,.016,m===1?16713561:4479743,!0)}lt(0,c+2.43,-27.84,4.77,1.61,He("WOOD BALL   B1",4479743,0));for(let m=0;m<17;m++){const x=.33+Math.abs(Math.sin(m*1.34))*1.53;F((m-8)*.415,c+.45+x/2,-27.87,.2,x,.037,m%3?16713561:4479743,!0)}F(0,c+.925,-25.54,2.68,1.01,.69,1445666),F(0,c+1.442,-25.54,2.78,.074,.77,2364973);for(const m of[.5,1.38])F(0,c+m,-25.18,2.69,.029,.022,16713561,!0);const u=we(512,288,m=>{m.fillStyle="#091124",m.fillRect(0,0,512,288);for(let x=0;x<160;x++)for(let M=0;M<2;M++){m.fillStyle=M?"#ff4080":"#36ebff";const v=4+32*Math.abs(Math.sin(x*.93+M)*Math.cos(x*.21));m.fillRect(14+x*3,54+M*86-v,2,v*2)}for(let x=0;x<7;x++)m.fillStyle=x===3?"#368bba":"#607290",m.fillRect(14,191+x*13,280+100*Math.cos(x*3),6);m.fillStyle="#fff",m.font="bold 32px monospace",m.fillText("128",417,260)});for(const m of[-1,1]){const x=.94*m;F(m*1.44,c+1.4,-25.58,.19,.16,.91,2363162),F(m*1.44,c+1.49,-25.58,.035,.02,.91,16711718,!0),F(m*.675,c+1.53,-25.145,1.35,.025,.031,16713013,!0);for(let w=0;w<6;w++)for(let S=0;S<4;S++)F(m*(.27+.05*S),c+1.51,-25.82+.061*w,.038,.02,.043,[16713561,4479743,16749335,1572780][S],!0);F(x,c+1.512,-25.59,.86,.064,.55,526610),et(r,Qt,Ke,x,c+1.558,-25.59).scale.set(.325,.036,.325);const v=et(r,Xh,new Dt({color:m<0?4479743:16713561}),x,c+1.575,-25.59);v.rotation.x=Math.PI/2,v.scale.setScalar(2.47);for(let w=0;w<4;w++)for(let S=0;S<3;S++)F(x+m*(.202+w*.047),c+1.554,-25.78+S*.057,.036,.013,.044,[4479743,16713561,16759368][S],!0);F(x,c+1.63,-25.28,.052,.3,.045,1119004),F(x,c+1.833,-25.29,.56,.33,.035,1316390),lt(x,c+1.833,-25.312,.536,.303,u).rotation.y=Math.PI;for(let w=0;w<5;w++){const S=m*(.03+w*.043);F(S,c+1.49,-25.6,.014,.016,.34,6710392),F(S,c+1.512,-25.64+.09*Math.cos(w*4),.031,.022,.061,15855342);for(let y=0;y<4;y++)F(S,c+1.5,-25.34-y*.034,.024,.014,.02,y<3?4479743:16713561,!0)}}for(const m of[-1,1])lt(3.42*m,c+3.14,-20.78,1.2,.81,He("DJ",16713561,2)).rotation.y=-m*2.39;F(-.74,c+2.62,-17.02,4.1,.13,.51,2166810),F(-.74,c+2.68,-17.29,4.1,.025,.025,10229313,!0);for(let m=0;m<13;m++)F(-2.72+m*.33,c+3,-17.22,.035,.65,.035,2234671);F(-.74,c+3.32,-17.22,4.1,.045,.05,2234671),F(-3.22,c+.55,-20.88,.86,1.1,4.5,5714246),F(-3.22,c+1.14,-20.88,1,.08,4.64,12817e3),F(-2.773,c+1.02,-20.88,.045,.045,4.5,4479743,!0);for(let m=0;m<3;m++)F(-3.68,c+1.53+m*.52,-20.88,.27,.042,4.51,7872838,!0);n.beams=[];const d=we(64,128,m=>{const x=m.createLinearGradient(0,0,0,128);x.addColorStop(0,"#fff"),x.addColorStop(.73,"#ddd"),x.addColorStop(1,"#000"),m.fillStyle=x,m.fillRect(0,0,64,128)});for(let m=0;m<12;m++){const x=m<8?4743167:16715855,M=new ve;M.position.set(m<8?(m-3.5)*.91:(m-9.5)*2.12,c+3.97,m<8?-21.28:-19.53),r.add(M),n.beams.push(M);for(const v of[.035,.078,.166])et(M,new Ye(v,v*1.55,3.48,12,1,!0),new Dt({color:x,map:d,transparent:!0,opacity:v<.04?.54:v<.1?.2:.064,blending:bn,depthWrite:!1}),0,-1.74,0)}}uo(r),Ce=o,cs=a,n.lower=r}function oy(n,t){const e=n.front;n.lounge=!0;const i=n.volt,s=i?4:3,r=10.36;i&&(n.roundStage={d:r,r:1.63}),n.lower=new ve,e.add(n.lower);const{place:o,finish:a}=Ws(e),l=15117669,c=1249563,h=8983601,f=(g,p,b,A,U,P)=>o(Ke,g,p,-b,2*A,U,2*A,P),u=new Pt({color:l,envMap:ei,reflectivity:.3,shininess:85}),d=new Dt({color:16764536}),m=(g,p=1,b=1)=>Re("./assets/"+(i&&g!=="shelf"&&g!=="wall"?"volt":"xs")+"/"+g+".webp",p,b),x=m("stone",3,5),M=i?m("glass",6,1):m("wall",3,1),v=m("shelf",2,1),w=new Pt({map:x,specular:9997738,shininess:64});F(0,.219,-7.98,8,.44,14.14,c),F(0,5.19,-9.5,8,.22,11.1,c),F(0,2.6,-15,8,5.2,.16,c);for(const g of[-1,1]){F(g*2.78,1.7,-.1,2.01,2.96,.27,c),F(g*1.774,1.7,-.1,.04,2.96,.31,l,!0),F(g*3.945,2.54,-7.49,.11,5.1,15,c);const p=lt(g*3.88,2.66,-8,13.94,4.41,M);p.rotation.y=-g*Math.PI/2,i&&p.material.color.multiplyScalar(.19);for(let b=0;b<6;b++){const A=1.6+b*2.39;F(g*3.82,2.47,-A,.1,4,.14,c),F(g*3.754,2.43,-A,.03,3.91,.033,l,!0)}}const S=lt(0,.445,-7.9,7.81,13.98,x,-Math.PI/2);S.material=w,S.receiveShadow=!0,lt(-3.744,1.99,-4.76,6.82,2.52,v).rotation.y=Math.PI/2;for(let g=0;g<3;g++){const p=1.33+g*.62;F(-3.62,p,-4.76,.28,.039,6.83,c),F(-3.46,p-.025,-4.76,.022,.022,6.8,l,!0);for(let b=0;b<36;b++){const A=1.52+b*.184,U=.19+.034*((g+b)%4),P=[9852195,1324586,6759704,4620145][(b+2*g)%4];f(-3.602,p+.018+U/2,A,.056,U,P),f(-3.602,p+.071+U,A,.025,.112,P),f(-3.602,p+.128+U,A,.028,.022,l),f(-3.602,p+.136,A,.057,.086,b%3?15059869:3677992)}}F(-2.27,.958,-4.75,.57,1.016,6.65,c);const y=lt(-1.974,.968,-4.75,6.65,.92,i?m("glass",6,1):Re("./assets/nova/amber.webp",4,1));y.rotation.y=Math.PI/2,et(e,ae,w,-2.25,1.49,-4.75).scale.set(.815,.102,6.8);for(const g of[.54,1.422])F(-1.96,g,-4.75,.035,.027,6.72,l,!0);t(-2.93,4.69,2.14,7.06),$c(n,-2.16,1.541,4.35);for(let g=0;g<6;g++){const p=2.02+1.04*g;f(-1.54,.486,p,.25,.064,l),f(-1.54,.84,p,.047,.72,l),f(-1.54,1.164,p,.277,.084,l),f(-1.54,1.232,p,.28,.11,c),o(Te,-1.275,1.399,-p,.091,.42,.49,3351850),t(-1.54,p,.44,.49),g%2===0&&Vn.push({lounge:!0,sofa:!0,x:-5-p,z:n.z+1.54,top:1.29,yaw:0,range:1.21})}F(2.67,.531,-5,2.43,.17,7.21,4862003),F(1.45,.566,-5,.022,.038,7.22,l,!0);const _=i?new gn({map:m("velvet"),roughness:.86}):Te;for(const g of[2.62,5,7.38]){if(i&&g<7){const p=new Pt({color:9721924,transparent:!0,opacity:.52,shininess:97});et(e,ae,p,2.97,2,-g-1.12).scale.set(1.52,1.84,.055);for(const b of[2.21,3.73])F(b,2,-g-1.12,.036,1.84,.06,l);F(2.97,2.92,-g-1.12,1.54,.04,.06,l);for(let b=0;b<20;b++)f(2.25+.075*b,2,g+1.12,.007,1.78,10779481)}o(Te,3.09,.885,-g,1.13,.53,2.16,h);for(let p=-4;p<=4;p++){const b=p*.325;o(_,2.69+.91*Math.cos(b),1.32,-g+.98*Math.sin(b),.235,1.07,.353,i?16772846:p%2?h:7607341)}for(const p of[-.39,.39])o(_,3.04,1.135,-g+p,.887,.124,.775,i?16777215:10360884);t(3.18,g,1.29,2.15),f(2.084,.66,g,.356,.072,l),f(2.084,1.032,g,.067,.74,l),f(2.084,1.41,g,.473,.069,l),f(2.084,1.454,g,.468,.03,4204857),t(2.084,g,.87,.87),Vn.push({lounge:!0,sofa:!0,x:-5-g+.375,z:n.z-3.016,top:1.2,yaw:0,range:2.12}),!(i&&g>7)&&(f(1.58,1.08,g+.97,.029,.98,l),f(2.51,1.08,g+.97,.029,.98,l),F(2.045,1.56,-g-.97,.966,.034,.034,l))}$c(n,2.23,1.469,5),F(0,.834,-13.571,7.66,.776,2.713,c),F(0,1.191,-12.202,7.68,.035,.031,l,!0),t(0,13.55,7.9,2.76),lt(0,3.196,-14.847,6.58,3.59,m("led")).material.color.multiplyScalar(1.36),F(0,1.751,-13.255,3.19,1.045,.72,c),F(0,2.29,-13.255,3.22,.066,.804,4341076),F(0,2.27,-12.844,3.23,.02,.019,i?16717874:4968447,!0);for(const g of[-1,1]){i||f(g*2.22,1.36,12.61,.694,.278,l),i||f(g*2.22,1.513,12.61,.677,.046,c);for(let p=0;p<4;p++)F(g*3.335,1.601+p*.794,-13.44,.94,.775,1,526352),lt(g*3.335,1.601+p*.794,-12.93,.704,.704,Br);F(g*.995,2.51,-13.065,.54,.34,.038,3420995),F(g*.995,2.52,-13.04,.072,.056,.005,12447487,!0),f(g*.55,2.337,13.295,.195,.04,1382176);for(let p=0;p<6;p++)for(let b=0;b<4;b++)F(g*(.03+.043*p),2.36,-13.115-b*.068,.027,.034,.039,[l,1436671,12470509,15144e3][b],!0)}if(i){let g=function(A,U){const P=et(e,new On(A,.018,8,96),b,0,U,-r);P.rotation.x=Math.PI/2};const p=new Pt({color:14475759,specular:16777215,shininess:105,envMap:ei,reflectivity:.57}),b=new Dt({color:16715810});b.color.multiplyScalar(2);for(const[A,U]of[[n.roundStage.r,.545],[1.49,.745]])et(e,new Ye(A,A,.2,96),w,0,U,-r).receiveShadow=!0,g(A,U+.071),g(A,U-.073);for(const A of[-1,1])et(e,Qt,p,A*.96,2.65,-r).scale.set(.046,3.61,.046),f(A*.96,.862,r,.1,.033,12500670);for(let A=0;A<5;A++){const U=1.12+.53*A,P=4.45+.075*A;et(e,new Ye(U,U,.36,96,1,!0),new Pt({color:6685717,side:Oe,shininess:47}),0,P+.18,-r),g(U,P)}for(const A of[3.1,4.8,6.5])F(0,A<4?3.14:4.94,-A,6.6,.028,.038,16715814,!0)}else{for(let p=0;p<4;p++){const b=new ve;e.add(b),b.position.set(0,4.88-.105*p,-8.05),b.rotation.y=.18*(p-1.5);const A=5.55-.84*p,U=6.7-.95*p;for(const P of[-1,1])for(const N of[0,1]){const O=N?P*A/2:0,G=N?0:P*U/2;et(b,yn,u,O,0,G).scale.set(N?.106:A,.141,N?U:.106),et(b,yn,d,O,-.074,G).scale.set(N?.052:A,.018,N?U:.052)}}const g=we(512,256,p=>{for(let b=0;b<64;b++)for(let A=0;A<32;A++)p.fillStyle=["#544775","#fff2c3","#8297d7","#392e51","#dddafa","#655875","#fdd37f"][Math.floor(Math.random()*7)],p.fillRect(b*8,A*8,7,7)});n.ball=et(e,new ii(.438,48,32),new Pt({map:g,envMap:ei,reflectivity:.3,shininess:64,emissiveMap:g,emissive:8681355}),0,3.966,-7.95),f(0,4.73,7.95,.02,.68,c)}n.beams=[];const C=we(16,128,g=>{const p=g.createLinearGradient(0,0,0,128);p.addColorStop(0,"white"),p.addColorStop(1,"black"),g.fillStyle=p,g.fillRect(0,0,16,128)});for(let g=0;g<8;g++){const p=g%2?1:-1,b=5.25+Math.floor(g/2)*2.36,A=i?g%3?16714779:14805759:g%4===0||g%4===3?122879:11416319,U=new ve;e.add(U),U.position.set(p*2.79,4.67,-b),et(U,Qt,u,0,0,0).scale.set(.253,.29,.253),et(U,Qt,new Dt({color:A}),0,-.158,0).scale.set(.211,.026,.211);for(const P of[.18,.37])et(U,new Ye(.049,P,5.9,12,1,!0),new Dt({map:C,color:A,transparent:!0,blending:bn,opacity:P<.2?.245:.082,depthWrite:!1}),0,-3.1,0);n.beams.push(U)}a(),e.traverse(g=>{g.isMesh&&g.layers.enable(s)});const T=new qi(new kn(7.73,13.7),{textureWidth:me?256:512,textureHeight:me?144:288,multisample:0});T.camera.layers.set(s),Or||(T.getRenderTarget().texture.type=vn),T.rotation.x=-Math.PI/2,T.position.set(0,.449,-7.85),T.material.transparent=!0,T.material.depthWrite=!1,T.material.fragmentShader=T.material.fragmentShader.replace("color ), 1.0 );","color ), 0.24 );"),T.visible=!1,e.add(T),n.mirror=T}function Jd(){const n=[],t=[];for(let s=0;s<16;s++){const r=s*2.4,o=1.24+.59*Math.sin(s*4),a=.45+.35*Math.cos(s*3);for(let l=0;l<=16;l++){const c=l/16,h=.21*Math.sin(c*Math.PI)*(l%2?.69:1),f=c*o;for(const u of[-1,0,1]){const d=n.length/3;n.push(Math.cos(r)*f+Math.sin(r)*u*h,a*Math.sin(c*2.8)-c*c*.62-Math.abs(u*h)*.69,Math.sin(r)*f-Math.cos(r)*u*h),l&&u!==-1&&t.push(d-4,d-3,d,d,d-1,d-4)}}}const e=new Ie;e.setAttribute("position",new re(n,3)),e.setIndex(t),e.computeVertexNormals();const i=new Pt({color:4358965,side:Oe,specular:7968317});return{leaves:e,foliage:i}}function ay(n,t){const e=n.front;n.beach=!0,n.lower=new ve,e.add(n.lower);const{place:i,finish:s}=Ws(e),r=16760165,o=16770239,a=9920563,l=(P,N=1,O=1)=>Re("./assets/tide/"+P+".webp",N,O),c=(P,N,O,G,k,Q)=>i(Ke,P,N,-O,2*G,k,2*G,Q),h=He("BEACH ↗","#63ffed",0);lt(0,2.61,.19,2.15,.53,h),lt(2.59,2.69,-7.02,1.94,.54,h),lt(2.48,2.74,-9.21,2.03,.55,He("EXIT","#ffce82",0)).rotation.y=Math.PI,F(0,6.36,-9.15,8,6.14,.27,3286583);for(const P of[1.42,3.55])F(P,1.69,-9,.046,2.55,.1,r,!0);const f=l("sand",8,12),u=lt(4,.408,-23.4,16,22.2,f,-Math.PI/2);u.material=new Pt({map:f,bumpMap:f,bumpScale:.015,color:14007211}),u.receiveShadow=!0;const d=Re("./assets/palm/deck.webp",1,12);lt(2.63,.443,-19.91,1.65,21.85,d,-Math.PI/2).material.color.set(12818561),F(0,.196,-10.71,8,.42,3.46,a);const m=Re("./assets/palm/green.webp",7,1);for(const P of[-3.91,11.91])lt(P,2.2,-22.1,20.5,3.8,m).rotation.y=P<0?Math.PI/2:-Math.PI/2,F(P,1.03,-22.1,.08,1.26,20.4,3228972);lt(7.93,2.29,-12.36,8,4,m).rotation.y=Math.PI;const x=new Pt({map:l("straw",5,1),side:Oe}),M=l("bamboo",6,1),v=new Dt({color:16767636}),w=new ii(.058,8,6),S=new Dt({color:3220258});for(const P of[14,20.6,26.2]){const N=[];for(let O=0;O<=28;O++){const G=-3.4+O*.51,k=4.98-1.36*Math.sin(Math.PI*O/28);N.push(new L(G,k,-P)),i(Ke,G,k-.095,-P,.085,.152,.085,16767873)}et(e,new vs(new Gs(N),32,.012,5),S,0,0,0);for(const O of[-3.4,10.88])c(O,2.68,P,.062,4.64,a)}for(let P=0;P<9;P++)for(const N of[1.72,3.54]){const O=11.2+2.28*P;c(N,.62,O,.042,.41,a),c(N,.86,O,.108,.25,r),F(N,.87,-O,.153,.18,.153,16768908,!0),is(N,.457,-O,1.48,1.48,16756564,!0)}lt(8.1,2,-16.78,6.34,2.92,Re("./assets/xs/shelf.webp",2,1)).rotation.y=-Math.PI/2,F(6.02,.96,-16.8,.82,1.06,6.44,a),lt(5.59,.95,-16.8,6.44,1.02,M).rotation.y=-Math.PI/2,F(6,1.51,-16.8,1.04,.104,6.61,5255458),F(5.46,1.44,-16.8,.025,.022,6.53,r,!0);for(const P of[5.55,8.23])for(const N of[13.56,20])c(P,2.03,N,.074,3.26,a);et(e,new Ye(.37,1,1.27,4,1,!1,Math.PI/4),x,6.94,4.03,-16.8).scale.set(3.38,1,5.71),t(6.9,16.8,2.94,6.7);for(let P=0;P<5;P++){const N=14.24+1.27*P;c(5.04,.84,N,.065,.84,a),c(5.04,1.236,N,.29,.14,14258248),et(e,w,v,5.89,2.93,-N).scale.set(3,4,3),c(5.89,3.42,N,.015,.68,a),t(5.04,N,.48,.48),Vn.push({tide:!0,sofa:!0,x:-5-N,z:n.z-5.04,top:1.307,yaw:Math.PI,range:1.14})}const y=new Pt({map:Re("./assets/palm/rock.webp")}),_=new $a(.215);for(let P=0;P<19;P++){const N=P*2*Math.PI/19;et(e,_,y,-.52+.88*Math.cos(N),.597,-16.61+.88*Math.sin(N)).rotation.y=N}t(-.52,16.61,2.04,2.04),n.flames=[];const E=new Rh(.17,1,7),C=[16734473,16758574,16772233].map(P=>new Dt({color:P,transparent:!0,opacity:.82,depthWrite:!1,blending:bn}));for(let P=0;P<15;P++){const N=P*2.4,O=.58*Math.sqrt(P/15),G=-.52+O*Math.cos(N),k=-16.61+O*Math.sin(N);n.flames.push(et(e,E,C[P%3],G,.91,k)),i(_a,G,.57,k,.15,.18,.64,4924946)}for(const P of[16.61,20.81,23.69]){if(i(Te,-2.84,.66,-P,1.18,.5,2.51,o),i(Te,-3.33,1.16,-P,.245,.9,2.55,o),t(-2.84,P,1.16,2.52),P>19){for(const N of[-3.61,-.77])for(const O of[-1,1])c(N,1.89,P+O*1.27,.043,2.99,a),i(Te,N,1.95,-P+O*1.12,.13,2.75,.22,o);et(e,new Ye(.42,1,.81,4,1,!1,Math.PI/4),x,-2.2,3.75,-P).scale.set(2.43,1,2.16)}c(-2.07,.72,P-.98,.21,.59,a),Vn.push({tide:!0,sofa:!0,x:-5-P+.42,z:n.z+2.78,top:.91,yaw:0,range:1.35})}for(const P of[14.57,18.65])i(Te,-.62,.675,-P,2.59,.52,.89,o),t(-.62,P,2.55,.88);const T=Jd();for(const[P,N]of[[-3.12,13.8],[-3.23,19],[.1,21.4],[.1,24.32],[9.6,14.4],[10.8,21.8],[10.95,29.3],[-3.45,31]]){const O=4.5+.62*Math.sin(N);for(let G=0;G<21;G++)c(P,.49+G*O/21,N,.175-G*.002,O/20,G%2?a:7554333);et(e,T.leaves,T.foliage,P,O+.42,-N).rotation.y=N,t(P,N,.29,.29)}const g=new kn(1.05,2.91,10,22),p=g.attributes.position;for(let P=0;P<p.count;P++){const N=p.getY(P)/1.46,O=p.getX(P);p.setXYZ(P,O*(1-.92*N*N),N*N*.86+O*O*.85,N*1.46)}g.computeVertexNormals(),et(e,g,new Pt({color:o,side:Oe}),.1,1.05,-22.86),t(.1,22.86,.89,2.72),F(7.87,.468,-25.59,6.73,.125,7.45,6111546),F(7.87,.83,-28.43,6.73,.61,1.72,1317410),F(7.87,1.68,-28.02,3.55,1.1,.56,1382689),F(7.87,1.1,-27.54,6.72,.044,.032,16733747,!0),lt(7.87,3.36,-29.25,6.72,4.55,He("TIDE","#34ffef",0)),t(7.87,28.43,6.75,1.74),n.lasers=[];for(const P of[4.54,11.19]){c(P,3.02,29.3,.1,5.31,2368551);for(const N of[1.79,2.76])F(P,N,-27.99,.78,.98,.85,1644836),lt(P,N,-27.54,.68,.68,Br);for(let N=0;N<3;N++){const O=new ve;e.add(O),O.position.set(P,5.23,-28+N*.45),et(O,new Ye(.045,.29,6.32,12,1,!0),new Dt({color:N===1?16730147:1108991,transparent:!0,opacity:.16,blending:bn,depthWrite:!1}),0,-3.19,0),n.lasers.push(O)}}for(const P of[-3.45,1.16])c(P,1.76,28.33,.044,2.72,a);for(let P=0;P<=24;P++)c(-3.45+4.61*P/24,2.57,28.33,.008,.88,o);for(let P=0;P<=6;P++)F(-1.145,2.13+P*.147,-28.33,4.61,P===6?.044:.012,.015,o);t(-1.145,28.33,4.61,.04),n.volley=et(e,new ii(.135,20,14),new Pt({color:16768603}),-1,3,-28);const b=l("surf",14,12),A=new kn(90,70,104,128);n.surfTime={value:0};const U=new ni({uniforms:{tick:n.surfTime,seaMap:{value:b}},vertexShader:`uniform float tick;
   varying vec2 coast;
   varying float lift;
   void main(){
    coast=vec2(position.x,35.-position.y);
    vec3 p=position;
    lift=.124*sin(2.*coast.y+2.3*tick+.48*p.x)+.044*cos(tick*4.+coast.y*3.-p.x);
    p.z+=lift;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`uniform float tick;
   uniform sampler2D seaMap;
   varying vec2 coast;
   varying float lift;
   void main(){
    vec2 p=coast*.16;
    vec3 water=texture2D(seaMap,p+vec2(.006,.066)*tick).rgb;
    vec3 ripples=texture2D(seaMap,p.yx*.69+vec2(.074,-.012)*tick).rgb;
    float distanceFade=smoothstep(1.,29.,coast.y);
    float foam=smoothstep(.064,.168,lift+.12*ripples.g)*(1.-smoothstep(1.,7.,coast.y));
    vec3 color=mix(water*.54+ripples*.19,vec3(.001,.014,.061)+water*.085,distanceFade);
    color+=vec3(.56,.76,.81)*foam;
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});n.surf=et(e,A,U,4,.35,-68),n.surf.rotation.x=-Math.PI/2,n.surf.frustumCulled=!1,n.skyline=lt(4,7.6,-99,191,65,Re("./assets/moon/bay.webp")),n.skyline.material.color.setScalar(.64),n.skyline.visible=n.surf.visible=!1,s()}function ly(n,t){const e=t/1.65%2,i=e<1?e:2-e;n.volley.position.set(-1.73+1.23*i,2.71+5.9*i*(1-i),-26.25-4.16*i),n.flames.forEach((s,r)=>{const o=(1.32-.048*r)*(.81+.22*Math.sin(t*11+r)+.17*Math.sin(t*17+r*7));s.scale.y=o,s.position.y=.59+o/2,s.rotation.z=.23*Math.sin(t*6+r)}),n.lasers.forEach((s,r)=>{s.rotation.x=-.85+.22*Math.cos(t+r),s.rotation.z=(r<3?1:-1)*(.6+.31*Math.sin(t*1.5+r))}),n.surfTime.value=t,n.surf.position.z=-68+.47*Math.sin(1.5*t)}function cy(n,t){const e=n.front;n.yard=!0,n.lower=new ve,e.add(n.lower);const{place:i,finish:s}=Ws(e),r=16760680,o=4849611,a=(A,U=1,P=1)=>Re("./assets/palm/"+A+".webp",U,P),l=a("green",5,1),c=a("rock"),h=a("tile",1,3),f=new Pt({map:a("deck",3,7),shininess:35,specular:10057562}),u=new Pt({map:c,shininess:50}),d=new Dt({map:Re("./assets/nova/amber.webp",5,1)});function m(A,U,P,N,O,G){const k=lt(A,O,-U,P,N,null,-Math.PI/2);k.material=G,k.receiveShadow=!0}const x=(A,U,P,N,O,G)=>i(Ke,A,U,-P,N*2,O,N*2,G),M=He("POOL PARTY","#59ffce",0);lt(0,2.58,.19,2.15,.53,M),lt(2.53,2.72,-7,1.91,.52,M),lt(2.5,2.72,-9.24,1.94,.56,He("EXIT","#59ffce",0)).rotation.y=Math.PI;for(const A of[1.42,3.54])F(A,1.66,-9,.065,2.49,.1,o,!0);F(2.48,2.9,-9,2.18,.063,.1,o,!0),F(0,5.68,-9.05,8,4.8,.24,3615034);for(const A of[-1,1])F(3.97*A,2.13,-18.55,.09,5.8,19.1,1586475),lt(A*3.91,2.53,-18.54,18.95,4.46,l).rotation.y=-A*Math.PI/2,F(3.85*A,.49,-18.6,.04,.04,18.7,r,!0);F(0,2.46,-28,8,5.5,.25,599067),lt(0,2.84,-27.85,7.8,4.88,a("green",2)).material.color.set(4547412),m(0,11,7.92,4,.44,f),m(0,24,7.92,8,.44,f),m(-3,16.5,2,7,.44,f),m(2.2,16.5,3.6,7,.44,f),m(-.8,16.5,2.4,7,-.73,new Dt({map:h}));for(const A of[-2,.4])F(A,-.16,-16.5,.045,1.19,7,1605240),F(A,.44,-16.5,.105,.032,7,15129797);F(-.8,-.16,-20,2.4,1.19,.05,1605240);for(let A=0;A<6;A++){const U=.44-.167*(A+1);F(-.8,U-.1,-13.15-.3*A,2.39,.2,.3,5424571),F(-.8,U,-13.02-.3*A,2.39,.018,.02,13303787,!0)}for(const A of[-1.83,.23]){const U=new Gs([[.44,12.64],[1.06,12.8],[.87,13.5],[.35,14.42],[-.54,14.64]].map(([P,N])=>new L(A,P,-N)));et(e,new vs(U,28,.031,8),Ke,0,0,0)}const v={value:0};n.waterClock=v;const w=new ni({uniforms:{tick:v},transparent:!0,depthWrite:!1,side:Oe,vertexShader:`varying vec2 st; uniform float tick;
   void main(){st=uv;vec3 p=position;p.z+=.013*sin(uv.x*24.+tick*2.)*cos(uv.y*54.-tick);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st; uniform float tick;
   void main(){vec2 p=st*vec2(18.,54.);float t=tick*.78;
    float a=sin(p.x+t+cos(p.y*1.31+t))+cos(p.y-t+sin(p.x*1.5-t));
    float f=pow(max(0.,1.-abs(a)*.83),6.);
    float b=pow(max(0.,sin(p.y*2.7+a*3.+t)),12.);
    gl_FragColor=vec4(vec3(.005,.51,.46)+vec3(.52,.47,.38)*(f+.55*b),.45+.26*f);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),S=et(e,new kn(2.4,7,32,64),w,-.8,.386,-16.5);S.rotation.x=-Math.PI/2,S.renderOrder=2;const y=new qi(new kn(2.39,6.99),{textureWidth:me?256:512,textureHeight:me?192:384,multisample:0});y.camera.layers.set(5),Or||(y.getRenderTarget().texture.type=vn),y.rotation.x=-Math.PI/2,y.position.set(-.8,.361,-16.5),y.material.transparent=!0,y.material.depthWrite=!1,y.material.fragmentShader=y.material.fragmentShader.replace("color ), 1.0 );","color ), 0.52 );"),y.visible=!1,n.waterMirror=y,e.add(y);const _=new $a(.58,1);for(let A=0;A<4;A++)for(let U=0;U<4;U++){const P=et(e,_,u,-2.95,.63+A*.56,-12.66-U*.67);P.scale.set(1.46,.83,.99),P.rotation.y=A*7+U}const E=new Dt({color:13303540,transparent:!0,opacity:.51,depthWrite:!1});n.falls=new Bi(Qt,E,128),e.add(n.falls),t(-2.95,13.6,1.79,2.91);const{leaves:C,foliage:T}=Jd();for(const[A,U]of[[-3.3,11.4],[3.27,11],[-3.52,15.24],[3.52,20.83],[-3.45,21.3],[3.46,26.8],[-3.46,26.8]]){const P=3.7+.52*Math.sin(U*2);for(let N=0;N<23;N++)x(A,.48+N*P/23,U,.16-N*.002,P/22,N%2?7950377:10052931);et(e,C,T,A,P+.45,-U).rotation.y=U,x(A,.71,U,.39,.54,9529409),t(A,U,.66,.66)}for(const A of[16.85,19.37]){x(-2.78,1.05,A-.93,.205,.168,8740932),i(Te,-3.24,.71,-A,1.08,.55,2.2,16639165),i(Te,-3.69,1.17,-A,.22,.82,2.27,16639165);for(const P of[-1,1])x(-2.61,1.91,A+P*1.13,.046,2.91,9131827),i(Te,-3.32,1.15,-A+P*.89,.58,.41,.26,2407590);F(-3.2,3.38,-A,1.54,.12,2.42,9724215),F(-3.2,3.31,-A,1.46,.026,2.3,r,!0),t(-3.27,A,1.08,2.23),Vn.push({yard:!0,sofa:!0,x:5+A-.41,z:n.z-3.12,top:.99,yaw:0,range:1.25})}const g=lt(3.82,1.99,-16.36,7.02,2.81,Re("./assets/xs/shelf.webp",2,1));g.rotation.y=-Math.PI/2,F(2.56,.96,-16.36,.67,1.04,7.04,8405799);const p=lt(2.21,.96,-16.36,7,.96,null);p.material=d,p.rotation.y=-Math.PI/2,F(2.56,1.49,-16.36,.91,.104,7.15,1198915),F(2.1,1.43,-16.36,.018,.023,7.15,r,!0),t(3.05,16.36,1.88,7.2);for(let A=0;A<6;A++){const U=13.48+A*1.14;x(1.79,.84,U,.057,.78,12288574),x(1.79,1.23,U,.27,.14,16107133),t(1.79,U,.45,.45),Vn.push({yard:!0,sofa:!0,x:5+U,z:n.z+1.79,top:1.3,yaw:0,range:1.03}),x(2.45,3.84,U,.014,1.68,3745048),et(e,new ii(.23,16,12),new Dt({color:r,wireframe:!0}),2.45,3,-U).scale.y=1.39,F(2.45,3,-U,.175,.29,.175,16772015,!0)}F(2.45,4.68,-16.36,.18,.18,7.36,7424303),F(0,.54,-24.96,7.77,.2,5.96,6371618),m(0,24.96,7.75,5.95,.648,f),F(0,.623,-21.975,7.72,.032,.037,r,!0),F(0,1.19,-26.35,3.76,1.08,.73,1060132),F(0,1.75,-26.35,3.87,.065,.79,r,!0);for(const A of[-1,1]){x(A*.58,1.81,26.32,.23,.06,1447720),F(A*2.48,1.55,-26.24,.9,1.8,.9,1447194);for(const U of[1.1,1.98])lt(A*2.48,U,-25.77,.74,.74,Br)}const b=we(1024,384,A=>{A.fillStyle="#062619",A.fillRect(0,0,1024,384),A.fillStyle="#fff1c6",A.shadowBlur=17,A.shadowColor="#ffac41",A.font="bold 197px sans-serif",A.textAlign="center",A.fillText("PALM",512,325),A.strokeStyle="#59ffbc",A.shadowColor="#20ff99",A.lineWidth=6;for(let U=0;U<8;U++)A.beginPath(),A.moveTo(354+U*33,142-U*10),A.lineTo(437+U*25,75-U*6),A.lineTo(650,44),A.stroke()});lt(0,3.57,-27.79,5.13,1.94,b),n.rays=[];for(const A of[22.2,25.8]){F(0,5.18,-A,8,.15,.18,2103335);for(const U of[-3,-1,1,3]){const P=new ve;e.add(P),P.position.set(U,5.07,-A),et(P,new Ye(.033,.24,4.5,12,1,!0),new Dt({color:Math.abs(U)>2?650201:10700543,transparent:!0,opacity:.18,blending:bn,depthWrite:!1}),0,-2.25,0),n.rays.push(P)}}s(),e.traverse(A=>{A.isMesh&&A!==y&&A.layers.enable(5)})}function hy(n,t){n.waterClock.value=t,n.rays.forEach((e,i)=>{e.rotation.z=.53*Math.sin(t*1.4+i),e.rotation.x=.27*Math.cos(t+i)});for(let e=0;e<128;e++){const i=(t*.89+e*.618)%1;pe.position.set(-2.39+.83*i,2.36-1.92*i*i,-13.59+.71*Math.cos(e*17)),pe.rotation.z=Math.atan2(.83,3.84*i),pe.scale.set(.015+e%4*.009,.24+i*.56,.028),pe.updateMatrix(),n.falls.setMatrixAt(e,pe.matrix)}pe.rotation.z=0,n.falls.instanceMatrix.needsUpdate=!0}const ps=10.69;function Va(n,t){return n<-33&&n>-42&&t>-11.65&&t<-8.32}function Zd(n,t){const e=-n-5;return e<25.7?.19+10.5*Lt.clamp((e-9.5)/16.2,0,1):Va(n,t)?ps-1.17*Math.min(1,(e-28)/1.89):ps+.42*Lt.smoothstep(e,37,37.86)}function fy(n,t){const e=ps,i=n.front,s=16759397,r=16773845,o=1581116;n.skyBar=!0,n.lower=new ve,i.add(n.lower);const{place:a,finish:l}=Ws(i),c=(p,b=1,A=1)=>Re("./assets/moon/"+p+".webp",b,A),h=new Dt({map:c("onyx",4,1)}),f=new Pt({map:c("teak",3,4),specular:8937804,shininess:29}),u=new Pt({color:8893666,transparent:!0,opacity:.13,depthWrite:!1,shininess:105}),d=(p,b,A,U,P,N)=>a(Ke,p,b,-A,2*U,P,2*U,N),m=(p,b,A,U,P,N)=>{const O=lt(p,b,-A,U,P,null,-Math.PI/2);O.material=N,O.receiveShadow=!0},x=He("ROOFTOP ↑","#ffd399",0);lt(0,2.67,.21,2.48,.58,x),lt(2.48,2.59,-6.36,2.12,.59,x),lt(2.48,2.6,-8.85,2.12,.59,x),F(0,7.16,-9.14,8,7.7,.27,o),F(-1.27,e/2,-17.41,5.45,e,16.62,o),F(3.8,e/2,-17.41,.42,e,16.62,o),F(2.48,.09,-9.25,2.24,.19,.56,o);for(let p=0;p<60;p++){const b=.19+.175*(p+1),A=9.635+p*.27;if(F(2.48,b/2,-A,2.24,b,.274,6374709),F(2.48,b-.036,-A+.139,2.12,.018,.012,p%3?12093015:s,!0),p%4===0)for(const U of[1.51,3.45])d(U,b+.42,A,.021,.9,s)}for(const p of[1.51,3.45]){const b=et(i,Qt,Ke,p,6.4,-17.6);b.scale.set(.062,Math.hypot(16.2,10.5),.062),b.rotation.x=-Math.atan2(16.2,10.5)}lt(.35,e+1.1,-25.84,1.83,.52,He("EXIT ↓","#ffdd9c",0)).rotation.y=Math.PI;for(const p of[-.51,1.21])d(p,e+.62,25.84,.018,1.24,s);F(0,(e-1.3)/2,-34.85,8,e-1.3,18.3,o);for(const[p,b,A,U]of[[0,26.85,8,2.3],[1.825,32.5,4.35,9],[-3.84,32.5,.32,9],[0,40.5,8,7]])F(p,e-.658,-b,A,1.3,U,1585226),m(p,e,b,A,U,f);for(let p=0;p<3;p++){const b=37.145+p*.29,A=.14*(p+1);F(0,e+A/2,-b,8,A,.29,7753011),F(0,e+A-.04,-b+.147,7.93,.021,.013,s,!0)}F(0,e+.202,-40.935,8,.414,6.13,o),m(0,e+.42,40.935,8,6.13,f);for(const p of[-1,1]){et(i,yn,u,p*3.91,e+.58,-31.84).scale.set(.026,1.16,12.2),et(i,yn,u,p*3.91,e+1,-40.94).scale.set(.026,1.16,6.12);for(let b=0;b<=12;b++){const A=25.8+b*1.5;d(3.91*p,e+.58+(A>37.7?.42:0),A,.018,1.16,12498860)}F(3.91*p,e+1.16,-31.84,.024,.025,12.2,13160922),F(3.91*p,e+1.58,-40.94,.024,.025,6.12,13160922)}et(i,yn,u,-1.28,e+.58,-25.82).scale.set(5.4,1.16,.022),et(i,yn,u,0,e+1,-43.91).scale.set(8,1.16,.022);const M=new Ye(57,57,59,120,1,!0);M.scale(-1,1,1);const v=c("bay",2,1);n.bay=et(i,M,new Dt({map:v,side:Oe,fog:!1,depthWrite:!1}),0,e+5.9,-34),n.bay.renderOrder=-100,n.bay.rotation.y=-.89,n.bay.visible=!1;const w=et(i,new ki(59,96),new Dt({color:270411}),0,-12,-34);w.rotation.x=-Math.PI/2,w.visible=!1,n.horizon=w;const S=c("water",1,3);m(-2.015,e-1.17,32.5,3.33,9,new Dt({map:S}));for(let p=0;p<7;p++){const b=e-.167*(p+1);F(-2.015,b-.09,-28.135-p*.27,3.33,.18,.27,1400970),F(-2.015,b,-28.014-p*.27,3.3,.017,.024,9101055,!0)}const y=new qi(new kn(3.33,9),{textureWidth:me?320:640,textureHeight:me?192:384,multisample:0});y.camera.layers.set(6),Or||(y.getRenderTarget().texture.type=vn),y.rotation.x=-Math.PI/2,y.position.set(-2.015,e-.045,-32.5),y.visible=!1,n.seaMirror=y,i.add(y),y.material.transparent=!0,y.material.depthWrite=!1;const _={value:0};n.tide=_,y.material.uniforms.tide=_,y.material.fragmentShader=`uniform float tide;
`+y.material.fragmentShader.replace("texture2DProj( tDiffuse, vUv )","texture2DProj( tDiffuse, vUv + vec4(.005*sin(vUv.y/vUv.w*156.+tide),.003*cos(vUv.x/vUv.w*124.+tide*1.3),0.,0.)*vUv.w )").replace("color ), 1.0 );","color ), 0.55 );");const E=lt(-2.015,e-.032,-32.5,3.33,9,c("water",1.4,3.4),-Math.PI/2);E.material.transparent=!0,E.material.opacity=.43,E.material.depthWrite=!1,E.renderOrder=3,n.wave=E.material.map;for(const p of[-3.47,-.56]){const b=new Gs([[0,27.7],[.72,27.92],[.41,28.68],[-.55,29.6]].map(([A,U])=>new L(p,e+A,-U)));et(i,new vs(b,24,.026,8),Ke,0,0,0)}const C=new Pt({color:r,shininess:90,specular:14544639}),T=lt(2.17,e+.53,-30.6,4.66,1.02,null);T.material=h,T.rotation.y=-Math.PI/2,et(i,yn,C,2.58,e+1.06,-30.6).scale.set(.94,.09,4.66);for(const p of[28.27,32.93])et(i,Qt,h,2.58,e+.52,-p).scale.set(.82,1.04,.82),et(i,Qt,C,2.58,e+1.06,-p).scale.set(.94,.09,.94);F(2.13,e+.064,-30.6,.026,.052,4.69,s,!0),lt(3.84,e+1.63,-30.6,5.7,2.94,Re("./assets/xs/shelf.webp",2,1)).rotation.y=-Math.PI/2;for(let p=0;p<4;p++)F(3.68,e+.82+p*.66,-30.6,.29,.04,5.7,s,!0);t(3.06,30.6,1.85,5.54);for(let p=0;p<4;p++){const b=28.79+p*1.19;d(1.68,e+.05,b,.24,.07,s),d(1.68,e+.41,b,.05,.79,s),d(1.68,e+.81,b,.28,.15,r),t(1.68,b,.46,.46),Vn.push({roof:!0,sofa:!0,x:-5-b,z:n.z-1.68,top:e+.89,yaw:Math.PI,range:1.21})}for(const p of[34.62,36.65]){for(const b of[1.66,3.75])for(const A of[-1,1])d(b,e+1.34,p+.95*A,.023,2.68,s),a(Te,b,e+1.36,-p-.83*A,.13,2.57,.23,r);a(Te,2.69,e+2.69,-p,2.23,.084,2.01,r),a(Te,3.08,e+.26,-p,1.19,.52,1.88,r),a(Te,3.64,e+.7,-p,.22,.86,1.86,r),a(Te,3.34,e+.72,-p+.7,.24,.39,.38,o),d(2.04,e+.29,p,.061,.58,s),d(2.04,e+.61,p,.365,.07,s),d(2.12,e+.73,p,.064,.17,r),t(3.09,p,1.32,1.94),t(2.04,p,.68,.7),Vn.push({roof:!0,sofa:!0,x:-5-p+.36,z:n.z-3.02,top:e+.52,yaw:0,range:1.95})}et(i,new ki(2.36,96),new Dt({map:c("lunar")}),0,e+3.36,-43.76).material.color.multiplyScalar(1.12),F(0,e+1.01,-42.42,3.32,1.17,.84,o),F(0,e+.48,-41.98,3.35,.05,.034,s,!0),lt(0,e+1.04,-41.98,2.27,.84,He("MOON","#ffcb89",0));for(const p of[-1,1]){d(p*.66,e+1.63,42.4,.24,.065,1119013),F(p*2.76,e+1.3,-42.5,1.02,1.76,.8,o);for(const b of[.89,1.69])lt(p*2.76,e+b,-42.08,.73,.73,Br)}n.spots=[];for(const p of[-3.45,-2,2,3.45]){const b=new ve;i.add(b),b.position.set(p,e+2.87,-42.64),d(p,e+1.64,42.64,.033,2.45,o),et(b,Qt,Ke,0,0,0).scale.set(.22,.27,.22),et(b,new Ye(.036,.189,4.5,12,1,!0),new Dt({color:Math.abs(p)>3?5742079:11224575,transparent:!0,opacity:.15,blending:bn,depthWrite:!1}),0,-2.36,0),n.spots.push(b)}l(),i.traverse(p=>{p.isMesh&&p!==y&&p!==E&&p.layers.enable(6)})}function uy(n,t,e,i,s,r){const o=t%3===0||t===2,a=!o&&t%2===0,l=o?.44:.19,c=[],{place:h,finish:f}=Ws(Ce),u=o?12669799:a?3639171:12415046,d=n===7,m=n===5,x=n===3||m||d,M=x||n===19||n===1||n===4||n===6||n===8,v={rearPassage:M,casino:d,underground:x,velvet:m,front:Ce,instances:new ve,side:s,z:r,name:ya[t],club:o,pool:a,color:e,obstacles:c};zt.push(v),be.add(v.instances);function w(_,E,C,T){c.push([_-C/2-.24,_+C/2+.24,E-T/2-.24,E+T/2+.24])}function S(_,E,C,T,g,p,b){F(_,l+E,-C,T,g,p,b),w(_,C,T,p),gr(_,l+.01,-C,T*1.58,p*1.5,.68)}if(t===0||t===2){v.volt=t===2,oy(v,w);return}F(0,l/2,o?-5:-6.5,8,l,o?8.14:5.1,3219762),F(0,3.32,-6.5,8,.3,5,3682379),M?(F(-1.31,1.66,-9.02,5.38,3.32,.2,4798803),F(3.79,1.66,-9.02,.42,3.32,.2,4798803),n===8?(lt(2.49,2.61,-6.41,2.23,.56,He("ROYAL SPA ↑","#ffdb94",2)),lt(0,2.57,.19,2.46,.58,He("LUX SPA ↑","#ffdb94",2))):n===4?fy(v,w):n===6?ay(v,w):n===1?cy(v,w):x?ry(v):(lt(2.47,2.68,-8.74,2.12,.52,He("SPA ↑","#ffd390",2)),lt(2.47,2.63,-6.12,2.1,.5,He("BAAN MALI ↑","#ffd390",2)),lt(0,2.57,.19,2.34,.54,He("SPA INSIDE ↑","#ffd390",2)))):F(0,1.66,-9.02,8,3.32,.2,4798803);const y=lt(0,l+.004,-5,7.78,7.88,Vi,-Math.PI/2);y.material=new Pt({map:Vi,specular:4994885,shininess:24}),y.receiveShadow=!0;for(const _ of[-1,1]){F(_*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const C of[l+.09,3.03])F(_*3.84,C,-4.48,.044,.036,8.8,e,!0);for(let C=0;C<6;C++)F(_*3.83,1.79,-2-C*1.24,.085,2.45,.09,7229527);w(_*2.63,0,2.7,.4),o&&w(_*2.65,1.15,2.78,.4);const E=o?4.35:3.33;w(_*3.22,E,1.08,2.76),gr(_*3.22,l+.01,-E,1.68,3.5,.72),h(_a,_*3.21,l+.14,-E,1,.26,2.72,11964791),h(Te,_*3.21,l+.31,-E,1.06,.21,2.76,u);for(let C=-1;C<=1;C++){const T=E+C*.87;h(Te,_*3.11,l+.46,-T,.84,.15,.85,u),h(Te,_*3.63,l+.8,-T,.23,.88,.86,u);for(const g of[.74,1.04])for(const p of[-.21,.21])h(Te,_*3.516,l+g,-T+p,.025,.045,.045,5452344);Vn.push({sofa:!0,x:s*(5+T),z:r+s*_*3.14,top:l+.535,yaw:s*_>0?Math.PI:0,range:1.98})}for(const C of[-1,1])h(Te,_*3.2,l+.56,-E+C*1.34,1,.49,.11,u);F(_*2.05,l+.39,-E,.095,.78,.095,13476976),w(_*2.05,E,.79,1.26),h(_a,_*2.05,l+.8,-E,.79,.075,1.26,16772570),$c(v,_*2.05,l+.8375,E),F(_*2.05,2.84,-E,.026,.62,.026,5391443),F(_*2.05,2.52,-E,.46,.09,.46,16766358,!0)}if(o){const _=lt(0,l+.014,-4.22,3.04,4.04,J3,-Math.PI/2);qd.push({tile:_,venue:v});for(let E=0;E<6;E++)F(0,3.11,-2.32-E*.88,3.35-E*.19,.036,.046,E%2?e:16766461,!0);S(0,.61,7.32,4.2,1.22,1.14,4272972),F(0,l+1.25,-7.32,4.32,.07,1.24,6374507);for(let E=-8;E<=8;E++){const C=.18+Rr()*.72;F(E*.22,l+.13+C/2,-6.73,.13,C,.035,E%2?e:16749275,!0)}for(const E of[-1,1])if(!((n===1||n===6)&&E===1)){S(E*2.92,1,7.38,1.08,2,1.14,1052183);for(const C of[.56,1.44])lt(E*2.92,l+C,-6.798,.79,.79,Br).material.alphaTest=.4;F(E*.74,l+1.32,-7.25,1.03,.1,.62,1512486);for(let C=0;C<6;C++)F(E*(.4+.12*C),l+1.39,-7.14,.05,.03,.16,yr[C],!0)}lt(n===1||n===6?-.97:0,2.35,-8.88,4.63,1.43,i)}else{const _=M?-1.23:0,E=M?2.46:0;lt(_,1.72,-8.9,7.73-E,2.87,Y3),S(_,.58,7.12,7.4-E,1.16,.78,5714246),F(_,1.38,-7.12,7.57-E,.1,.98,11835267),F(_,1.27,-6.71,7.42-E,.042,.04,e,!0);const C=n===4||n===8?[-3,-2]:M?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:a?[-3,-2,2,3]:[-3,-2,-1,1,2,3];for(const T of C){w(T,5.96,.56,.57),gr(T,l+.012,-5.96,.94,.82,.72),h(Ke,T,l+.038,-5.96,.51,.076,.51,5854305),h(Ke,T,l+.39,-5.96,.085,.72,.085,13873290),h(Ke,T,l+.24,-6.14,.36,.035,.36,11573632),h(_a,T,l+.7,-5.96,.54,.09,.52,11897446),h(Te,T,l+.79,-5.96,.56,.14,.53,u);for(const g of[-.18,.18])h(Ke,T+g,l+.89,-5.725,.035,.42,.035,14729102);h(Te,T,l+1.12,-5.71,.55,.39,.115,u),Vn.push({sofa:!1,x:s*10.96,z:r+s*T,top:l+.86,yaw:s*Math.PI/2,angle:Math.PI-Math.sign(T)*.73,range:1.38})}a&&(w(0,4.75,1.34,2.36),gr(0,l+.01,-4.75,1.93,3.1,.78),xy(v,l))}f()}const Cr=1.07,Fi=.535,nn=.019,Qd=[-Cr,0,Cr].flatMap(n=>[-Fi,Fi].map(t=>({x:n,z:t}))),dy=["White","Red","Yellow","Green","Brown","Blue","Pink","Black"],py=[16774876,13961761,16764169,33600,9388060,1199831,16742828,1118233],my=py.map(n=>new Pt({color:n,shininess:95,specular:16777215})),$d=new ii(nn,24,16);function t0(n){const e=new Uint8Array(4194304);let i=701;const s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:2048},s);for(let a=0;a<1024;a++)for(let l=0;l<1024;l++){const c=a+7*Math.sin(l*.008+a*.017)+4*Math.sin(l*.015-a*.013),h=17*Math.sin(c*.12)+9*Math.sin(c*.8)+23*r[(c+1024|0)%2048]+12*s(),f=35*s()+6*Math.sin(l*2.1+a*1.4)+4*Math.sin(a*.09)+3*Math.sin(l*.03+a*.017),u=(a*1024+l)*4;e[u]=n?119+h:17+f*.5,e[u+1]=n?53+h*.59:121+f,e[u+2]=n?26+h*.33:80+f*.72,e[u+3]=255}const o=new Nr(e,1024,1024);return o.colorSpace=Ve,o.generateMipmaps=!0,o.minFilter=vi,o.magFilter=Ln,o.anisotropy=4,o.needsUpdate=!0,new Pt({map:o,bumpMap:o,bumpScale:n?7e-4:.0012,shininess:n?35:4,specular:n?7361862:395527})}const sc=t0(!1),to=t0(!0),eo=new Pt({color:14332534,specular:16772559,shininess:48}),gy=new Dt({color:525833}),e0=new Dt({color:15727317,transparent:!0,opacity:.68}),vy=new Dt({color:5393,transparent:!0,opacity:.49,depthWrite:!1}),Xh=new On(.055,.007,8,32),n0=new ki(1,32);function et(n,t,e,i,s,r){const o=new Pe(t,e);return o.position.set(i,s,r),n.add(o),o}function rc(n,t,e,i,s,r){const o=et(n,n0,t,e,i,s);return o.rotation.x=-Math.PI/2,o.scale.setScalar(r),o}function Jc(n,t,e){const i=new n1(new Ie().setFromPoints(t),e);return n.add(i),i}function xy(n,t){const e=new ve;e.position.set(0,t+.92,-4.75),e.rotation.y=Math.PI/2,n.front.add(e);const i=(a,l,c,h,f,u,d)=>et(e,ae,a,l,c,h).scale.set(f,u,d);i(to,0,-.153,0,2.34,.22,1.26),i(eo,0,-.223,0,2.345,.014,1.265),i(sc,0,-.04,0,2.21,.08,1.14);for(const a of[-1,1]){for(const l of[-1,1]){for(const[c,h,f,u]of[[-.57,.67,.091,to],[-.87,.1,.12,eo],[-.37,.043,.112,eo],[-.31,.09,.124,to]])et(e,Qt,u,a*.93,c,l*.43).scale.set(f*2,h,f*2);i(sc,a*.532,.009,l*(Fi+.018),.96,.038,.036),i(to,a*.545,-.014,l*.606,1.016,.091,.085),i(eo,a*.545,.033,l*.606,.995,.003,.004);for(const c of[.264,.533,.803])rc(e,e0,a*c,.034,l*.606,.007)}i(sc,a*(Cr+.018),.009,0,.036,.038,.965),i(to,a*1.142,-.014,0,.086,.091,1.04),i(eo,a*1.142,.033,0,.004,.003,.99)}for(const{x:a,z:l}of Qd)rc(e,gy,a,.012,l,.056),et(e,Xh,Te,a,.017,l).rotation.x=Math.PI/2;const s=new Th({color:14937558,transparent:!0,opacity:.68});Jc(e,[new L(-.65,.001,-Fi),new L(-.65,.001,Fi)],s),Jc(e,Array.from({length:65},(a,l)=>new L(-.65-.17*Math.sin(l*Math.PI/64),.001,.17*Math.cos(l*Math.PI/64))),s);const r=[];function o(a,l,c){const h=et(e,$d,my[a],l,nn,c),f=rc(e,vy,l,.002,c,nn*1.15);r.push({value:a,mesh:h,shade:f,x:l,z:c,hx:l,hz:c,vx:0,vz:0,out:!1})}o(0,-.736,.08),o(2,-.65,.17),o(3,-.65,-.17),o(4,-.65,0),o(5,0,0),o(6,.525,0),o(7,.877,0);for(let a=0;a<5;a++)for(let l=0;l<=a;l++)o(1,.569+a*.0335,(l-a/2)*.0386);n.table={root:e,balls:r,venue:n,score:0,target:1,shots:0,message:"Drag to aim"}}function i0(n){for(const t of n.balls)t.mesh.visible=t.shade.visible=!t.out,t.mesh.position.set(t.x,nn,t.z),t.shade.position.set(t.x,.002,t.z)}function My(n,t){const e=(r,o)=>!n.balls.some(a=>!a.out&&a!==t&&Math.hypot(r-a.x,o-a.z)<2*nn+1e-4);let i=t.hx,s=t.hz;if(!e(i,s)){const r=t.value&&n.balls.slice(1,7).reverse().find(o=>e(o.hx,o.hz));if(r)i=r.hx,s=r.hz;else for(let o=0;o<100;o++){const a=t.value?-.99+o*.02:-.68-.02*(o%5),l=t.value?s:((o/5|0)-10)*.012;if((t.value||Math.hypot(a+.65,l)<.17)&&e(a,l)){i=a,s=l;break}}}Object.assign(t,{x:i,z:s,out:!1,vx:0,vz:0})}function yy(n){const t=n.balls.some(r=>r.value===1&&!r.out),e=r=>n.target===0?r>=2:r===n.target,i=!n.first||!e(n.first)||n.pots.some(r=>!e(r.value))||n.target!==1&&n.pots.length>1,s=i?-Math.max(4,n.target,n.first,...n.pots.map(r=>r.value)):n.pots.reduce((r,o)=>r+o.value,0);for(const r of n.pots)(!r.value||r.value>1&&(i||n.target===0))&&My(n,r);n.score+=s,n.message=i?"Foul  "+s:s?"Potted  +"+s:"Miss",!i&&s&&n.target===1?n.target=0:t?n.target=1:n.target=n.balls.slice(1,7).find(r=>!r.out)?.value??8,n.target===8&&(n.message="Table cleared"),n.rolling=!1}function _y(n,t){const e=n.balls;for(const i of e){if(i.out)continue;if(i.x+=i.vx*t,i.z+=i.vz*t,Math.abs(i.z)>Fi-.055&&Qd.some(r=>Math.hypot(i.x-r.x,i.z-r.z)<.049)){i.out=!0,i.vx=i.vz=0,n.pots.push(i);continue}Math.abs(i.x)>Cr-nn&&(i.x=Math.sign(i.x)*(Cr-nn),i.vx=-Math.sign(i.x)*Math.abs(i.vx)*.82),Math.abs(i.z)>Fi-nn&&(i.z=Math.sign(i.z)*(Fi-nn),i.vz=-Math.sign(i.z)*Math.abs(i.vz)*.82);const s=Math.hypot(i.vx,i.vz);if(s){const r=Math.max(0,1-t*(.38/s+.19));i.vx*=r,i.vz*=r}}for(let i=0;i<e.length;i++){const s=e[i];if(!s.out)for(let r=i+1;r<e.length;r++){const o=e[r];if(o.out)continue;const a=o.x-s.x,l=o.z-s.z,c=a*a+l*l;if(c>=4*nn*nn)continue;const h=Math.sqrt(c)||1e-8,f=a/h,u=l/h,d=nn-h/2;s.x-=d*f,s.z-=d*u,o.x+=d*f,o.z+=d*u;const m=.975*((s.vx-o.vx)*f+(s.vz-o.vz)*u);m<=0||(!i&&!n.first&&(n.first=o.value),s.vx-=m*f,s.vz-=m*u,o.vx+=m*f,o.vz+=m*u)}}e.some(i=>i.vx||i.vz)||yy(n)}const Bs=[["Singha","LAGER","#fff0c2","#8c5418",10375966,15967783,0],["Chang","LAGER","#115741","#f9e6a7",1800251,16756261,0],["Leo","BEER","#a42018","#ffe6b0",9258007,14783e3,0],["Heineken","LAGER","#107248","#fff5da",2467144,15381295,0],["Guinness","STOUT","#161519","#ebc577",5253654,3347721,0],["Jameson","WHISKEY","#f6e4b8","#7a2f24",2253638,13071388,1],["Bacardi","RUM","#f6ede1","#92252b",15203327,14874623,1],["Absolut","VODKA","#e7f4fa","#164395",11197934,14874879,2],["Gordon’s","GIN","#19462d","#ffd986",3507784,13102010,2],["Patrón","TEQUILA","#ebddbf","#372414",14873070,16509127,2],["Chivas","SCOTCH","#481626","#fbd285",14861208,12870153,2],["Merlot","RED WINE","#412437","#fce7bf",3492644,7343664,1],["Draught","PINT","#ffeac4","#643921",15990783,16029966,3],["Whisky","ON ICE","#ffeac4","#643921",15990783,13000722,4],["Water","SPARKLING","#c6efff","#074364",13168127,12840191,1]],Zc=we(2048,1024,n=>{Bs.forEach(([t,e,i,s],r)=>{n.save(),n.translate(r%4*512,Math.floor(r/4)*256),n.fillStyle=i,n.fillRect(0,0,512,256),n.textAlign="center",n.strokeStyle=n.fillStyle=s,n.lineWidth=5,n.strokeRect(10,10,492,236),n.lineWidth=1,n.strokeRect(19,19,474,218),n.font="bold 29px Georgia",n.fillText("◆",256,60),n.font="bold 78px Georgia",n.fillText(t,256,142,405),n.font="bold 24px system-ui",n.fillText(e.split("").join(" "),256,191,420),n.font="16px system-ui",n.fillText("•   PATTAYA   /   06   •",256,224),n.restore()})});Zc.anisotropy=4;const ei=new Ah(Array.from({length:6},(n,t)=>we(128,128,e=>{e.fillStyle=t===2?"#c4a787":"#16132b",e.fillRect(0,0,128,128);for(const[i,s,r]of[[9,4,"#61eaff"],[32,12,"#fff4e1"],[48,2,"#ffffff"],[98,7,"#fc5898"]])e.fillStyle=r,e.fillRect(i,9,s,94);e.fillStyle="#fff4d2",e.fillRect(0,12,128,6)}).image));ei.colorSpace=Ve;ei.needsUpdate=!0;const s0=[[[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],[[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],[[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],[[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],[[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]],r0=[.256,.299,.252,.165,.102],o0=[.034,.042,.049,.046,.045],zr=(n,t=36)=>new tl(n.map(([e,i])=>new ht(e,i)),t),Sy=s0.map(n=>zr(n)),a0=new Pt({map:Zc,emissiveMap:Zc,emissive:6710886,shininess:22}),by=Bs.map((n,t)=>{const e=o0[n[6]]+7e-4,i=new Ye(e,e,.087,24,1,!0,-1.29,2.58),s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t%4+.007+s.getX(r)*.986)/4,(3-Math.floor(t/4)+.007+s.getY(r)*.986)/4);return i}),ol=(n,t)=>new Pt({color:n,transparent:!0,opacity:t,envMap:ei,combine:Ya,reflectivity:.76,shininess:115,specular:16777215,depthWrite:!1}),Ay=ol(15335423,.64),Du=new Pt({color:16773067}),l0=ol(16777215,.61),c0=new On(1,.038,6,36),wy=new Pt({color:3612970,specular:8938571}),Ao=Bs.map((n,t)=>{const e=n[6],i=o0[e],s=r0[e],r=e>=3,o=new ve,a=et(o,Sy[e],ol(n[4],r?.19:.42),0,0,0);a.renderOrder=4;const l=et(o,c0,l0,0,s,0);l.rotation.x=Math.PI/2,l.scale.setScalar(r?i-.001:e===0?.013:.016),l.renderOrder=5;const c=new ve;o.add(c),c.position.y=r?.014:.009;const h=[.166,.199,.164,.136,.052][e],f=et(c,new Ye(i-.005,e===3?.031:i-.005,h,32),new Pt({color:n[5],emissive:n[5],emissiveIntensity:.16,shininess:70,transparent:!0,opacity:t===14?.36:.89}),0,h/2,0);if(f.renderOrder=2,!r)et(o,by[t],a0,0,.084,0),et(o,Qt,new Pt({color:n[3],shininess:75}),0,s-.034,0).scale.set(e===0?.027:.034,.012,e===0?.027:.034);else if(e===3){et(c,Qt,Du,0,h+.005,0).scale.set(.083,.012,.083);for(let u=0;u<12;u++){const d=u*2.4,m=et(c,$d,Du,.035*Math.sin(d),.05+u*.007,.035*Math.cos(d));m.scale.setScalar(.05+u%3*.024),m.renderOrder=3}}else for(let u=0;u<3;u++){const d=et(c,ae,Ay,.018*Math.cos(u*2.1),.054+u*.004,.018*Math.sin(u*2.1));d.scale.setScalar(.028),d.rotation.set(.3*u,.5*u,.18),d.renderOrder=3}return{group:o,liquid:o.children.indexOf(c)}}),Ey=zr(s0[0],12),Ty=new Pt({envMap:ei,combine:Ya,reflectivity:.35,shininess:85});function Ry(n,t){const e=new ve;n.front.add(e);const i=new Bi(Ey,Ty,44),s=new Bi(Qt,Ke,44),r=[],o=[],a=[];e.add(i,s);for(let h=0;h<(n.club?0:2);h++){F(n.rearPassage?-1.23:0,1.42+h*.48,-8.76,n.rearPassage?5.04:7.5,.048,.44,16759671,!0);for(let f=0;f<22;f++){const u=h*22+f,d=(t+f+h*5)%12,m=Bs[d],x=-3.34+f*(n.rearPassage?.21:.31),M=1.444+h*.48,v=1.15+d%4*.11,w=.047*v;pe.position.set(x,M,-8.74),pe.scale.set(v*1.5,v,v*1.5),pe.updateMatrix(),i.setMatrixAt(u,pe.matrix),i.setColorAt(u,new Ft(m[4])),pe.position.y+=.256*v,pe.scale.set(.052,.021,.052),pe.updateMatrix(),s.setMatrixAt(u,pe.matrix),s.setColorAt(u,new Ft(m[3]));const S=r.length/3;for(let y=0;y<=6;y++){const _=(y-3)*.38;for(const C of[0,1])r.push(x+(w+.005)*Math.sin(_),M+v*(.034+.093*C),-8.74+(w+.005)*Math.cos(_)),o.push((d%4+.01+.98*y/6)/4,(3-Math.floor(d/4)+.01+.98*C)/4);const E=S+2*y;y<6&&a.push(E,E+2,E+1,E+1,E+2,E+3)}}}const l=new Ie;l.setAttribute("position",new re(r,3)),l.setAttribute("uv",new re(o,2)),l.setIndex(a),l.computeVertexNormals(),n.club?e.clear():e.add(new Pe(l,a0)),n.stock=e,n.servings=[];function c(h,f,u,d){const m=Ao[h].group.clone();m.position.set(f,u+.007,-d),n.front.add(m);const x=et(n.front,Qt,wy,f,u+.003,-d);x.scale.set(.132,.006,.132),x.visible=m.visible=!1,n.servings.push({id:h,item:m,base:x,x:n.side*(5+d),z:n.z+n.side*f,remaining:3})}if(n.lounge){for(let h=0;h<12;h++)c(h,-2.028,1.541,1.96+h*.505);for(const h of[2.62,5,7.38])for(const f of[-1,1])c(f===1?12:13,2.013,1.47,h+f*.196);return}for(const h of[-1,1]){const f=n.club?4.35:3.33,u=(n.club?.44:.19)+.8375;c(12,h*2.05,u,f-.36),c((t+(h+1)*3)%12,h*1.82,u,f),c(13,h*2.05,u,f+.36)}if(n.beach){for(let h=0;h<10;h++)c(h,5.62,1.562,14.07+h*.57);for(const h of[16.61,20.81,23.69])c(12,-2.07,1.015,h-.98)}if(n.skyBar){for(let h=0;h<10;h++)c(h,2.25,ps+1.105,28.5+h*.46);for(const h of[34.62,36.65])c(12,1.95,ps+.646,h-.17)}if(n.yard)for(const h of[16.85,19.37])c(12,-2.78,1.134,h-.93);if(n.yard)for(let h=0;h<12;h++)c(h,2.23,1.542,13.27+h*.56);if(!n.club)for(let h=0;h<Bs.length;h++)c(h,n.rearPassage?-3.4+h*.32:(h-7)*.43,1.43,6.78);if(n.casino)for(let h=0;h<32;h++){const{x:f,d:u}=Rs(h*Math.PI/16,3.975);c(h%14,f,Se+1.11,u)}if(n.velvet)for(const[h,f]of qh)c(12,h,Se+1.12,f);if(n.velvet)for(let h=0;h<10;h++)c(h,-2.72,Se+1.17,18.77+h*.47);if(t===3)for(let h=0;h<12;h++)c(h,-2.92,Se+1.18,18.98+h*.345)}const Qc=[],Sa=new nl(16753748,0,.82,2);be.add(Sa);const h0=ol(16768939,.19);h0.reflectivity=.44;const Cy=zr([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]]),Py=zr([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]]),Ha=new Pt({color:11495205,specular:16768672,shininess:72,envMap:ei,reflectivity:.32,combine:Ya}),Iy=zr([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]]),Uy=new Pt({color:16768941,emissive:9061654,shininess:17}),Ly=new Dt({color:2627591}),Nu=zr([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16),Dy=new Dt({color:16750635,toneMapped:!1,transparent:!0,opacity:.8,depthWrite:!1}),Ny=new Dt({color:16774588,toneMapped:!1}),f0=we(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,203,115,.85)"),t.addColorStop(.28,"rgba(255,135,39,.32)"),t.addColorStop(1,"rgba(255,92,8,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}),Fy=new Dt({map:f0,transparent:!0,blending:bn,opacity:.48,depthWrite:!1}),Oy=new wh({map:f0,transparent:!0,blending:bn,opacity:.54,depthWrite:!1});function $c(n,t,e,i){const s=new ve;s.position.set(t,e,-i),n.front.add(s),et(s,Py,Ha,0,0,0),et(s,Iy,Uy,0,.011,0),et(s,Qt,Ly,0,.09,0).scale.set(.003,.015,.003),et(s,Cy,h0,0,0,0).renderOrder=4;const r=et(s,c0,l0,0,.156,0);r.scale.setScalar(.055),r.rotation.x=Math.PI/2,r.renderOrder=5;const o=et(s,Nu,Dy,0,.094,0);o.renderOrder=2,et(o,Nu,Ny,0,.001,0).scale.set(.58,.67,.58);const a=new md(Oy);a.position.y=.11,a.renderOrder=3,s.add(a);const l=et(s,n0,Fy,0,.001,0);l.rotation.x=-Math.PI/2,Qc.push({holder:s,flame:o,halo:a,spill:l,x:n.side*(5+i),z:n.z+n.side*t,phase:Qc.length*2.31})}function zy(n,t){let e=2.7;Sa.intensity=0;for(const i of Qc){const s=Math.hypot(i.x-n.x,i.z-n.z);if(i.holder.visible=s<12,!i.holder.visible)continue;const r=t+i.phase,o=1+.071*Math.sin(r*12.7)+.046*Math.sin(r*19.1)+.038*Math.sin(r*5.3);i.flame.scale.y=o,i.flame.rotation.z=.12*Math.sin(r*4.2)+.055*Math.sin(r*16),i.halo.scale.setScalar(.18*o),i.spill.scale.setScalar(.34*o),s<e&&(e=s,Sa.position.set(i.x,i.holder.position.y+.117,i.z),Sa.intensity=.042*o*(1-Lt.smoothstep(s,1.35,2.7)))}}const Br=we(128,128,n=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])n.fillStyle=e,n.beginPath(),n.arc(64,64,t,0,Math.PI*2),n.fill()});for(let n=0;n<20;n++){const t=n%2?1:-1,e=4-8*Math.floor(n/2);Ce=new xe,Ce.position.set(t*5,0,e),Ce.rotation.y=-t*Math.PI/2,Ce.updateMatrix(),be.add(Ce);const i=n<2?n+2:n===2?0:n===3?1:n,s=i===0?"#ffb933":i===2?"#ff162b":yr[i%6],r=8+n*7%5;n!==8&&n!==6&&n!==4&&n!==1&&i!==0&&i!==2&&F(0,r/2+(n===19?7.6:n===3||n===5||n===7?3.23:1),-10.6,8,r,3.2,3482424),F(0,0,-2,8,.38,4.8,5523803),F(0,.09,.54,8,.18,.3,7365752),F(0,.191,.406,8,.035,.04,s,!0);const o=i===1?2.05:.24+i%4*.28;F(0,3.3,(o-4)/2,8,.26,4+o,4800599),F(0,3.3,o+.01,8,.08,.06,s,!0),n===8?(F(0,(r+7.1)/2,-5.9,7.98,r-7.1,11.97,5325658),F(0,5.27,-.01,7.98,3.68,.14,6640742)):F(0,(r+3.43)/2,-2,7.98,r-3.43,4,[6509427,6640742,4670812][n%3]);for(let f=-3;f<4;f+=2)F(f,7.32,.02,1.53,1.66,.09,2169137),F(f,7.32,.08,1.34,1.49,.04,(n+f)%4?2371654:16758884,!0),F(f,7.32,.12,.055,1.5,.06,1512225),F(f,6.45,.18,1.75,.1,.48,8680836);for(const f of[-3.84,3.84])F(f,1.7,.01,.24,3.3,.32,5325659);if(F(0,r,.1,8,.24,.44,9734032),F(0,6.34,.12,8,.14,.42,2367541),n%3!==0){F(0,6.43,.51,7.62,.16,1.04,8550787),F(0,7.33,1,7.65,.058,.06,11645102);for(let f=0;f<33;f++)F(-3.78+f*.236,6.9,1,.033,.86,.038,5261656)}if(r>9)for(let f=-3;f<=3;f+=2){F(f,9,.07,1.45,1.16,.16,2367280);for(let u=0;u<6;u++)F(f,8.54+u*.176,.17,1.44,.047,.1,7431026)}const a=He(ya[i],s,i);uy(n,i,s,a,t,e),Ry(zt[n],n);const l=q3(i===1?"WB":ya[i],i===0?"#00fdff":s);if(i===0){lt(0,4.88,.07,7.96,2.93,j3);for(let f=0;f<15;f++){const u=3.52+f*.19;for(let d=-3;d<=3;d++){const m=.15+.15*Rr();F(1.12*d,u,m,1.1,.06,m,9920546),F(1.12*d,u+.027,m*1.5+.01,1.1,.024,.025,f%3?16768869:16775646,!0)}}for(const f of[-2,2])lt(f,4.95,.51,2.54,2.54,l).material.alphaTest=.3}else if(i===2){F(0,4.9,.14,7.98,2.94,.24,3421514);for(let f=0;f<5;f++)for(const u of[-1,1]){const d=new Pe(yn,new Dt({color:f%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+f*.54,4.89+u*.48,.36),d.rotation.z=-u*.8,d.scale.set(1.38,.15,.16),Ce.add(d)}lt(1.65,4.87,.29,4.35,1.93,a)}else{const f=i%3*.24;if(lt(0,4.63+f,.15,i%2?7.8:5.8,i%2?2.28:1.83,a),i%2===0)for(let u=0;u<9;u++)F(-3.87+u*.96,4.93,.064,.08,2.85,.12,s,!0)}if(i%3===1){const f=lt(0,3.155,o-1.93,7.9,3.8,X3,Math.PI/2);f.material.color.multiplyScalar(1.55),f.layers.enable(1);for(let u=-3;u<4;u+=2)for(let d=0;d<2;d++){const m=o-.95-d*1.88;for(let x=0;x<8;x++)for(const M of[-1,1])F(u-.7+x*.2,3.13,m+M*.8,.201,.028,.035,yr[(x+d+3)%6],!0),F(u+M*.8,3.13,m-.7+x*.2,.035,.028,.2,yr[(x+u+5)%6],!0)}}const c=t*(2.7-.4*(i%4)),h=lt(c,4.55+i%3*.43,1.39,i%2?1.96:2.48,i%2?1.96:1.16,i%2?l:a);if(h.material.alphaTest=.35,h.rotation.y=t*Math.PI/2,F(c,5.64+i%3*.43,1.29,.08,.09,2.58,1052184),F(c,5.22+i%3*.43,1.39,.07,.85,.07,1052696),is(0,.014,1.48,11,8,i===0?"#ff1625":s,!0),i%3===0||i===2){for(let u=0;u<3;u++)F(0,.22+u*.09,-.15-u*.32,7.64,.08,.35,5326422),F(0,.244+u*.09,.032-u*.32,7.61,.028,.018,i===0||u===1?16768648:16716860,!0);if(i===0||i===2){uo(zt[n].instances),zt[n].instances.children.forEach(u=>u.layers.enable(i===2?4:3));continue}const f=we(768,432,u=>{const d=u.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),u.fillStyle=d,u.fillRect(0,0,768,432),u.strokeStyle=s;for(let m=0;m<11;m++)u.lineWidth=3+m*.34,u.globalAlpha=.18+m*.065,u.beginPath(),u.moveTo(0,12+m*8),u.lineTo(768,12+m*4),u.stroke(),u.beginPath(),u.moveTo(0,420-m*4),u.lineTo(768,420-m*8),u.stroke();u.globalAlpha=1,u.fillStyle="#ede8ff",u.textAlign="center",u.font="italic 900 142px sans-serif",u.fillText(ya[i],384,245,658),u.fillStyle=s,u.font="bold 28px sans-serif",u.fillText("P A T T A Y A    /    N I G H T S",384,316)});f.anisotropy=4;for(const u of[-1,1]){F(u*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])F(u*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),is(u*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)F(u*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);lt(u*2.64,1.94,-1.02,2.38,1.35,f);for(let d=0;d<4;d++)F(u*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);F(u*2.62,1.36,.1,2.34,.05,.05,16764531,!0),F(u*1.31,1.75,-1,.068,2.63,.08,s,!0)}is(0,.024,.88,8,2.7,"#ff0022",!0),uo(zt[n].instances);continue}for(let f of[-2.55,2.55])F(f,2.48,-7.9,1.68,.99,.14,1052440),lt(f,2.48,-7.81,1.56,.87,K3);for(let f of[-2,2])F(f,2.95,-.26,.025,.54,.025,2299938),F(f,2.67,-.26,.34,.12,.34,16771771,!0),is(f,2.66,-.21,1.54,1.34,"#ffaf55");if(i%3!==0){for(let f=-3.6;f<=3.61;f+=.9)Math.abs(f)>1.2&&F(f,.82,.18,.046,1.26,.046,1841704);for(let f of[.6,1.4])for(const u of[-1,1])F(u*2.48,f,.18,2.3,.053,.06,11183278)}uo(zt[n].instances)}function uo(n){for(const[t,e]of cs){const i=new Bi(yn,t?new Dt:new Uh({emissive:1117720}),e.length);e.forEach(([s,r],o)=>{i.setMatrixAt(o,s),i.setColorAt(o,new Ft(r))}),t?(i.material.color.multiplyScalar(1.92),i.layers.enable(1)):(i.castShadow=!0,i.receiveShadow=!0),n.add(i)}cs.clear()}for(let n=0;n<12;n++){const t=5-n*7,e=new Gs([new L(-5,8,t),new L(0,6.4,t+.6),new L(5,8,t+1)]);be.add(new Pe(new vs(e,24,.027,5),new Dt({color:1248800})))}for(const n of[10,-74])Ce=new xe,be.add(Ce),Ce.position.z=n,Ce.rotation.y=n>0?Math.PI:0,lt(0,4,0,15,9,He("PATTAYA","#f369aa"));const kr=6.4,al=zt[19].z+2.48,ks=(n,t)=>n>13.55&&t<-58.9&&t>-72;function u0(n){return new L(al-n.z,n.y,n.x-kr)}function no(n,t,e){return new L(kr+e,t,al-n)}const je=new ve,si=3.84,d0=[],p0=[],jh=[],m0=[],Oi=document.querySelector("#spaButton"),di=document.querySelector("#spaMenu"),By=document.querySelector("#spaTitle"),ky=[0,1,2,3,4].map(n=>document.querySelector("#spa"+n));let Zn=null,cn=null,Uo=!1,Pr=0,vr=[],th,ba,Aa;const g0=(si-.19)/8,v0=n=>Lt.clamp(.19+(n-8)*g0,.19,si);function Vy(n,t){const e=Math.abs(n);return t<16.36?e<(t<8.3?.8:1.1):t>36.55||e>6.13||t>26.7&&e<.34||Math.abs(t-26.8)<.36&&(Math.abs(e-2.08)>.59||Pr===Math.sign(n))?!1:!d0.some(([i,s,r,o])=>n>i&&n<s&&t>r&&t<o)}function Hy(){be.add(je);const n=Ce;Ce=je;const t=si,e=12683847,i=16773076,s=5857341,r=(g,p=1,b=1)=>Re("./assets/spa/"+g+".webp",p,b),o=new Pt({map:r("teak",2,1),shininess:32,specular:9791300}),a=new gn({color:i,roughness:.87}),l=new Pt({map:r("silk",2,1)}),c=r("night"),h=r("lotus"),f=new Dt({map:r("lamp")}),u=new Pt({transparent:!0,opacity:.37,color:14742772,shininess:92,depthWrite:!1}),d=new Pt({color:e,envMap:ei,reflectivity:.23,shininess:85}),m=new Map;function x(g,p,b,A,U,P,N,O=0,G=yn){const k=new xe;k.position.set(p,t+b,A),k.scale.set(U,P,N),k.rotation.y=O,k.updateMatrix(),m.has(g)||m.set(g,new Map);const Q=m.get(g);Q.has(G)||Q.set(G,[]),Q.get(G).push(k.matrix)}function M(g,p,b,A){d0.push([g-b/2-.21,g+b/2+.21,p-A/2-.21,p+A/2+.21])}function v(g,p,b,A,U=o){x(U,g,1.78,p,b,3.56,A),M(g,p,b,A)}const w=(g,p,b,A,U=1.42)=>m0.push({x:g,z:p,label:b,type:A,range:U});function S(g,p,b){x(d,g,(3.55+b)/2,p,.027,3.55-b,.027),x(f,g,b,p,.51,.59,.51,0,Qt);for(const A of[-1,1])x(d,g,b+A*.28,p,.535,.03,.535,0,Qt);is(g,t+.03,p,2.7,2.7,16759381,!0)}function y(g,p){x(o,g,.285,p,.49,.56,.49,0,Qt);const b=new ii(1,8,6),A=new Pt({color:4548152});for(let U=0;U<11;U++){const P=U*2.4,N=et(je,b,A,g+Math.sin(P)*.18,t+.91,p+Math.cos(P)*.18);N.scale.set(.093,.55+U%4*.077,.039),N.rotation.set(0,P,.25+.65*U/11,"YXZ")}}function _(g,p,b,A,U,P=!1){const N=we(768,162,O=>{O.fillStyle="#39251b",O.fillRect(0,0,768,162),O.strokeStyle="#ffcd81",O.lineWidth=5,O.strokeRect(8,8,752,146),O.textAlign="center",O.fillStyle="#ffe1a1",O.font="bold 84px serif",O.fillText(U,384,112,706)});lt(g,t+p,b,A,A*.211,N).rotation.y=P?0:Math.PI}x(o,3.99,-.085,11.76,4.68,7.49,8.44),x(o,-1.88,-.085,11.76,.46,7.49,8.44),x(o,0,-t+.092,7.56,2.82,.192,.92),x(o,0,-t/2-.055,26.5,12.94,t-.12,20.95),x(o,0,3.61,11.63,3.28,.2,8.94),x(o,0,1.33,7.61,3.22,4.49,.18),x(o,0,2.99,16,3.18,1.12,.16),_(0,2.84,16.12,2.48,"GLOW  ↓",!0);for(let g=0;g<24;g++){const p=.19+(g+1)*(t-.19)/24,b=8+(g+.5)/3;if(x(o,0,p-t-.095,b,2.84,.19,.338),F(0,p-.025,b-.166,2.76,.023,.016,16759896,!0),g%3===0)for(const A of[-1,1])x(d,1.26*A,p-t+.47,b,.055,.94,.055)}for(const g of[-1,1]){const p=et(je,ae,d,g*1.26,3.035,12);p.rotation.x=-Math.atan(g0),p.scale.set(.077,.077,8.86),x(o,g*1.57,-.15,11.72,.2,7.53,8.64),x(o,g*4.05,1.78,16,4.94,3.56,.2),x(o,g*1.55,-.43,8.25,.24,6.95,.24);for(let b=1;b<5;b++)F(g*1.55,b,8.1,.29,.43,.2,16760946,!0);y(5.7*g,17.15)}_(0,-.64,8.11,3.14,"BAAN MALI"),_(0,-1.12,8.12,2.43,"THAI SPA  ↑"),x(o,0,-.14,26.48,12.96,.28,21),x(o,0,3.64,26.48,13,.17,21.1);for(let g=0;g<43;g++)x(o,g*.3-6.3,3.49,26.48,.238,.09,21);v(0,36.96,13,.16),v(0,31.87,.17,10.18);for(const g of[-1,1]){v(g*6.44,26.5,.16,21,a),x(o,g*4.63,1.78,26.8,3.5,3.56,.17),x(o,g*.63,1.78,26.8,1.26,3.56,.17),x(o,g*2.08,3,26.8,1.67,1.11,.18);const p=et(je,yn,o,g*2.08,t+1.22,26.69);p.scale.set(1.68,2.44,.1),p0.push({door:p,s:g}),_(g*2.08,2.82,26.68,1.51,g===1?"SUITE 01":"SUITE 02"),w(g*2.08,27.47,"Privacy lock","lock",1.05)}lt(0,t+1.86,25.61,2.59,3.14,h).rotation.y=Math.PI,v(0,25.74,2.61,.14),x(o,0,.5,23.92,2.54,1,.74,0,ae),M(0,23.92,2.54,.74),x(a,0,1.04,23.92,2.59,.08,.8,0,ae),_(0,.62,23.536,1.77,"BAAN MALI"),w(0,23.08,"Reception","desk",1.61);for(const g of[-1,1])y(g*1.66,24.66),S(g*1.68,22.88,2.73);for(let g=0;g<3;g++){const p=18.31+g*2.03;S(4.31,p,2.76);const b=new Pt({color:s});x(b,5.11,.48,p,1.15,.43,1.13,0,ae),x(b,5.58,1.02,p,.3,1.18,1.13,0,ae),x(b,4.1,.32,p,.63,.62,.97,0,ae);for(const U of[-1,1])x(b,5.06,.79,p+U*.51,1.03,.23,.166,0,ae);M(4.83,p,2.1,1.26),w(3.48,p,"Foot massage","foot",1.18),x(o,3.23,.21,p,.48,.4,.48,0,Qt);const A=new Pt({color:2306633,specular:12692868,shininess:54});x(A,6.326,1.89,p,.046,2.66,1.92),lt(6.289,t+1.91,p,1.863,2.59,c).rotation.y=-Math.PI/2,x(d,6.26,1.91,p-.41,.04,2.62,.036),x(o,4.36,.29,p-.77,.61,.57,.39,0,ae),x(f,4.36,.7,p-.77,.19,.25,.19,0,Qt);for(let U=0;U<3;U++)x(a,3.99,.636+U*.066,p,.4,.065,.66,0,ae);for(let U=0;U<10;U++)x(o,6.26,3.14-U*.057,p,.087,.046,1.94);x(o,-4.62,.1,p,3.39,.19,1.9),M(-4.62,p,3.39,1.9),E(-4.57,p,.2,Math.PI/2),w(-2.8,p,"Thai massage","thai",1.23),S(-4.6,p,2.82);for(let U=0;U<12;U++)x(a,-6.12+U*.197,1.77,p+.95,.23,3.31,.065,U%2?.39:-.39);F(-2.91,t+.132,p,.017,.032,1.87,16758087,!0)}function E(g,p,b,A){x(a,g,b+.11,p,1.04,.218,2.23,A,ae),x(l,g-.67*Math.sin(A),b+.225,p-.67*Math.cos(A),1.052,.021,.58,A),x(a,g+.85*Math.sin(A),b+.28,p+.85*Math.cos(A),.69,.128,.4,A,ae)}const C=new Pt({color:8833987,transparent:!0,opacity:.77,envMap:ei,reflectivity:.19,shininess:97}),T=new Pt({map:Re("./assets/nova/marble.webp",3,3),shininess:39});for(const g of[-1,1]){const p=P=>g*P;x(o,p(.57),1.04,29.24,.82,2.07,1.85),M(p(.57),29.24,.82,1.85);for(const P of[-.09,.09])x(d,p(1.01),1.17,29.24+P,.052,.46,.041);w(p(1.22),29.24,"Wardrobe","change",1.58),v(p(3),28.02,.13,2.44,a),v(p(3),31.1,.13,1.03,a),v(p(4.71),31.55,3.42,.16),lt(p(4.72),t+1.89,31.454,2.44,2.64,h).rotation.y=Math.PI,x(o,p(4.72),.33,29.6,1,.66,2.18),M(p(4.72),29.6,1.1,2.29),E(p(4.72),29.6,.66,0),w(p(4.03),29.6,"Private massage","private",1.62),y(p(5.91),30.89),S(p(4.72),29.42,2.94),x(T,p(3.25),.012,34.27,6.22,.024,5.18),v(p(2.71),35.37,.14,3.06),v(p(.47),33.85,.85,.12),x(u,p(2.315),1.39,33.85,.76,2.75,.085),M(p(2.315),33.85,.76,.085);for(let P=0;P<2;P++)x(o,p(1.41),.23+P*.26,35.79+P*.64,2.48,.44+P*.52,.65),F(p(1.41),t+.39+P*.52,35.45+P*.64,2.39,.029,.023,16752938,!0);M(p(1.41),36.11,2.48,1.36);for(let P=0;P<13;P++)x(o,p(.21+.195*P),1.54,36.79,.184,3.27,.09);x(o,p(2.29),.4,34.36,.54,.77,.57);for(let P=0;P<8;P++)x(Gy,p(2.16+P%3*.13),.81,34.21+.135*Math.floor(P/3),.149,.145,.15,P,ae);w(p(1.42),35.19,"Sauna","sauna",1.26),S(p(1.45),34.74,2.84);const b=et(je,new tl([[0,.05],[.42,.05],[.56,.61],[.55,.65],[.48,.65],[.38,.19],[0,.19]].map(([P,N])=>new ht(P,N)),48),a,p(4.8),t,32.94);b.scale.x=1.97,M(p(4.8),32.94,2.14,1.12),w(p(3.58),32.94,"Soaking bath","bath",1.43);const A=et(je,Qt,C,p(4.8),t+.51,32.94);A.scale.set(1.79,.015,.899),x(d,p(5.88),.5,32.94,.047,.93,.047),x(d,p(5.73),.941,32.94,.35,.042,.042),x(u,p(3.78),1.29,36.07,.066,2.55,1.54),M(p(3.78),36.07,.066,1.54),x(u,p(5.75),1.29,34.68,1.23,2.55,.08),M(p(5.75),34.68,1.23,.08),x(d,p(4.95),3.01,35.83,.041,.99,.041),x(d,p(4.95),2.53,35.83,.55,.055,.55,0,Qt),w(p(4.95),35.83,"Rain shower","shower",1.55);for(let P=0;P<3;P++){const N=p(4.48+P*.37),O=32.91+.135*Math.cos(P*4);for(let G=0;G<5;G++)x(a,N+.045*Math.sin(1.257*G),.536,O+.045*Math.cos(1.257*G),.043,.017,.074,1.257*G,ae);x(d,N,.547,O,.041,.022,.04)}x(o,p(5.91),.172,28.12,.67,.34,.55);for(let P=0;P<2;P++)x(a,p(6.19),1.49,28.7+P*.23,.16,1.09,.265,0,ae),x(d,p(6.14),2.04,28.7+P*.23,.055,.085,.048);x(l,p(6.075),1.423,28.814,.082,.073,.526);const U=new Bi(Qt,C,62);U.visible=!1,je.add(U),jh.push({rain:U,water:A,s:g});for(let P=0;P<3;P++)x(a,p(5.91),.39+P*.138,28.12,.57,.13,.4,0,ae),x(d,p(5.29+P*.18),.24,36.62,.096,.31,.096,0,Qt);S(p(3.3),32.76,2.79)}for(const[g,p]of m)for(const[b,A]of p){const U=new Bi(b,g,A.length);A.forEach((P,N)=>U.setMatrixAt(N,P)),U.receiveShadow=!0,je.add(U)}uo(je),Ce=n,je.position.set(kr,0,al),je.rotation.y=Math.PI/2,je.updateMatrixWorld(!0)}const Gy=new Uh({color:3748402});Hy();const Ga=et(je,new ii(.087,16,12),new Pt({color:14004072}),0,0,0);Ga.visible=!1;const x0=Array.from({length:10},()=>{const n=new md(new wh({map:rl,transparent:!0,blending:bn,depthWrite:!1,opacity:.08,color:16770746}));return n.visible=!1,je.add(n),n});let M0="Choose a treatment";function Wy(){th=Ht.resident.children.find(n=>n.name==="arin-kai"),ba=th.material,Aa=ba.clone(),Aa.customProgramCacheKey=()=>"mali-spa-wrap",Aa.onBeforeCompile=n=>{ba.onBeforeCompile(n),n.fragmentShader=n.fragmentShader.replace("vec3 dye=h>0.985?jacket:charcoal;",`
   float belt=abs(h-1.084);
   vec3 dye=(belt<.028 || abs(h-.623)<.012 || abs(ax-.625)<.014 || (frontPanel>.5 && abs(vCut.x-.41*(h-1.18))<.013 && h>1.1))?vec3(.17,.19,.23):vec3(.97,.89,.72);
   if(h<.61 || ax>.64)coverage=0.;
  `).replace("if(h<0.138)","if(h<0.0)")};for(let n=0;n<5;n++){const t=_n[5].resident.children.filter(i=>i.isSkinnedMesh).map(i=>{const s=i.material.clone();if(i.name==="lin"){ip(s,!0);const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-staff",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("float hem=0.80;","float hem=0.075;").replace("vec3(0.93,0.09,0.055)","vec3(.18,.235,.116)").replace("vec3(0.021,0.078,0.18)","vec3(.092,.114,.074)")}}if(/hair/i.test(i.name)&&s.color.set([2561298,3875096,1643285,9064746,1248782][n]),n>=3&&i.name==="lin"){const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-guest",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("vec3(.18,.235,.116)","vec3(.79,.59,.46)").replace("vec3(.092,.114,.074)","vec3(.44,.32,.29)")}}const r=new yi(i.geometry,s);return r.name=i.name,r.frustumCulled=!1,r}),e=Kn(t,!1,!0,!1,Di[1]);je.add(e.resident),vr.push(e),e.resident.position.set(n===0?0:n===1?3.23:-4.1,si,n===0?24.83:n===1?18.31:21.23),e.resident.rotation.y=n===0?Math.PI:n===1?Math.PI/2:-Math.PI/2,e.walkPose(0,0)}}function ll(n){Uo=n,th.material=n?Aa:ba}const qe=new ve,Ir=[],y0=[],Hi=zt[8].z;qe.position.set(-5,0,Hi);qe.rotation.y=-Math.PI/2;be.add(qe);const oc=(n,t,e)=>new L(-5-e,si+t,Hi+n),_i=()=>pn($.x,$.z)===zt[8]&&($.x<-13.55||$.y>4.95),Kh=()=>_i()&&$.y>4.95&&$.x>-15.65;function _0(n,t){return t>=10.65?1.19+2.65*Lt.clamp((n+2.04)/4.08,0,1):$.y>4.95?si:.19+Lt.clamp((t-9)/1.65,0,1)}function eh(n,t){const e=Math.abs(n);if(e>3.59||t>11.91||t<.4)return!1;if(t>=10.65)return!(t<10.94&&e<2.27);if($.y<=4.95)return n<-1.73&&n>-3.22;if(t>10.4)return n>2.27;if(t>=8.31)return n>-1.46&&!(n>2.32&&t<9.65)&&!(n>1.34&&n<2.26&&t<9.39);if(t<2.16)return!(n<-2.21||n>2.58||e<.78&&t<.88);if(e<.68)return!0;const i=Ir.find(s=>s.side*n>0&&Math.abs(t-s.d)<.8);return!i||e<1.24&&Math.abs(t-i.d)>.35||e>1.47&&e<3.51&&t<i.d+.31?!1:!(e>2.31&&t>i.d+.3)}function qy(){const n=si,t=(y,_=1,E=1)=>Re("./assets/lux/"+y+".webp",_,E),e=t("wood"),i=t("stone",3,2),s=Re("./assets/spa/silk.webp",2,1),r=new Pt({map:e,shininess:42}),o=new Pt({map:i,specular:11049348,shininess:59}),a=new Pt({color:14724704,envMap:ei,reflectivity:.28}),l=new Pt({color:1066037}),c=new gn({color:16773075,roughness:.9}),h=new Dt({color:16768677}),f=new Dt({map:t("carving")}),u=new Pt({map:s}),d=new Map;function m(y,_,E,C,T,g,p,b=yn,A=0){d.has(y)||d.set(y,new Map);const U=d.get(y);U.has(b)||U.set(b,[]);const P=new xe;P.position.set(_,n+E,C),P.rotation.y=A,P.scale.set(T,g,p),P.updateMatrix(),U.get(b).push(P.matrix)}function x(y,_,E,C,T,g,p=0){const b=et(qe,Dd,new Dt({map:g}),y,n+_,E);b.scale.set(C,T,1),b.rotation.y=p}function M(y){return we(512,132,_=>{_.fillStyle="#103d33",_.fillRect(0,0,512,132),_.fillStyle="#ffdc95",_.textAlign="center",_.font="bold 74px Georgia",_.fillText(y,256,92,483)})}m(o,-2.45,.09-n,8.88,2.19,.2,.44);for(let y=0;y<6;y++){const _=.19+(y+1)/6,E=9+(y+.5)*.275;m(o,-2.45,_-n-.1,E,2.18,.2,.276),m(h,-2.45,_-n-.051,E-.14,2.06,.022,.012)}m(o,-2.94,1.09-n,11.4,1.8,.2,1.54);for(let y=0;y<16;y++){const _=1.19+(y+1)*2.65/16,E=-2.04+(y+.5)*.255;m(o,E,_-n-.1,11.4,.256,.2,1.54),m(h,E-.13,_-n-.046,11.4,.012,.022,1.48),m(a,E,_-n+.43,10.73,.029,.87,.029,Qt)}const v=et(qe,Qt,a,0,3.44,10.73);v.scale.set(.056,4.9,.056),v.rotation.z=-Math.atan2(4.08,2.65),m(o,2.96,-.1,11.4,1.86,.2,1.54),m(r,0,-.35,12.22,8,7.57,.12),m(r,0,-1.98,10.58,2.76,3.65,.12),m(o,0,-.11,5.34,7.95,.22,10.63),m(o,0,3.19,6.12,8,.18,12.2),m(r,0,1.54,.11,8,3.13,.13);for(const y of[-1,1])m(r,y*3.91,-.35,6.15,.14,7.48,12.18),m(h,y*3.79,3.02,6.12,.04,.052,12),m(a,y*.72,.004,5.27,.025,.007,9.84);x(2.94,2.13,10.69,1.35,.34,M("EXIT ↓")),x(-2.47,2.65-n,12.13,1.62,.41,M("SPA →"),Math.PI),x(-2.44,1.64,8.385,2.64,2.89,t("lotus"));const w=new Dt({map:Re("./assets/moon/onyx.webp",2,1)});m(w,-2.6,.54,9.89,1.95,1.06,.64,ae),m(o,-2.6,1.09,9.89,2.04,.095,.73,ae),m(a,-2.6,.074,9.89,2,.093,.68,ae),m(l,-2.1,1.29,9.87,.42,.28,.06),m(c,3.15,.26,8.98,1.28,.53,1.29,ae),m(c,3.65,.71,8.98,.27,.9,1.37,ae),m(l,3.41,.75,8.77,.19,.46,.49,ae),m(r,1.81,.235,8.88,.83,.46,.75,Qt),m(a,1.81,.47,8.88,.59,.022,.49,Qt);for(const y of[1.69,1.93])m(c,y,.54,8.88,.12,.12,.12,Qt);m(f,2.43,1.57,8.358,2.76,3.03,.045),m(f,0,2.87,8.34,2.13,.48,.14);for(const y of[-1,1])for(let _=0;_<9;_++){const E=(_+.5)*Math.PI/18;m(f,y*.97*Math.sin(E),2.08+.62*Math.cos(E),8.34,.22,.46,.14),m(a,y*.92*Math.sin(E),1.864+.62*Math.cos(E),8.416,.18,.038,.03)}const S=new ii(1,12,8);for(const[y,_,E]of[[.34,9.41,2.52],[1.02,9.54,2.72],[.69,9,2.81]]){m(a,y,(3.12+E)/2,_,.018,3.12-E,.018,Qt);for(let C=0;C<8;C++){const T=C*Math.PI/4;m(h,y+.144*Math.sin(T),E,_+.144*Math.cos(T),.081,.18,.056,S,T)}}for(const y of[-1.08,1.11]){m(a,y,.26,8.73,.32,.51,.32,Qt);for(let _=0;_<8;_++)m(l,y+.115*Math.cos(_),.68+.15*Math.sin(_),8.73+.108*Math.sin(_),.057,.36,.074,S,_)}for(let y=0;y<3;y++)for(const _ of[-1,1]){const E=7.28-y*2.04,C=201+Ir.length;m(r,_*2.38,1.54,E+1.02,3.04,3.12,.1);for(const g of[-1,1])m(r,_*.95,1.52,E+.8*g,.13,3.08,.46);m(r,_*.95,2.71,E,.13,.8,1.2);const T=et(qe,yn,r,_*.95,n+1.16,E);T.scale.set(.091,2.32,1.16),Ir.push({id:C,side:_,d:E,door:T}),x(_*.874,1.62,E+.787,.38,.164,M(String(C)),-_*Math.PI/2),m(h,_*.86,2,E+.79,.09,.3,.12,Qt),m(h,_*2.41,2.96,E+.94,2.9,.032,.045),m(f,_*3.81,1.64,E,.048,1.92,1.66),m(r,_*2.51,.37,E-.32,1.99,.72,.81,ae),m(c,_*2.51,.795,E-.32,2.04,.166,.86,ae),m(u,_*2.05,.887,E-.32,.49,.029,.864),m(c,_*3.24,.934,E-.32,.32,.101,.58,ae),m(a,_*2.49,.078,E-.32,2.02,.04,.85)}for(const y of[-1,1])m(r,y*2.38,1.55,2.18,3.02,3.1,.095),m(h,y*2.38,2.85,1.93,2.8,.034,.034);x(0,2.55,2.23,1.64,.43,M("BATH • SAUNA")),m(r,0,2.56,2.18,1.83,1.02,.07);for(let y=0;y<10;y++)m(r,3.31,.47,.36+y*.172,.92,.12,.159);m(r,3.31,.23,1.14,.81,.44,1.67);for(let y=0;y<12;y++)m(a,3.83,1.4,.31+y*.155,.04,2.52,.027);m(o,-3,.08,1.13,1.18,.16,1.69,ae);for(const y of[-1,1])m(o,-3+y*.55,.36,1.13,.12,.65,1.77,ae),m(o,-3,.36,1.13+y*.81,1.18,.65,.14,ae),m(a,-3+y*.55,.679,1.13,.095,.018,1.68);m(a,-3.4,.89,.41,.051,.52,.051,Qt),m(a,-3.4,1.14,.55,.05,.05,.32),x(-2.77,1.93,.206,1.18,.28,M("SOAK")),x(2.77,1.93,.206,1.18,.28,M("SAUNA")),m(new Pt({color:5220006,shininess:90,transparent:!0,opacity:.76}),-3,.65,1.13,1.04,.018,1.55,ae);for(const y of[-1,1])m(new Pt({color:10870235,transparent:!0,opacity:.29}),y*.78,1.24,.66,.03,2.47,1.05);m(a,0,2.38,.69,.41,.055,.41,Qt),qe.rain=new Bi(Qt,new Dt({color:11525375,transparent:!0,opacity:.49}),48),qe.rain.frustumCulled=!1,qe.rain.visible=!1,qe.add(qe.rain);for(const[y,_]of d)for(const[E,C]of _){const T=new Bi(E,y,C.length);C.forEach((g,p)=>T.setMatrixAt(p,g)),T.receiveShadow=!0,qe.add(T)}qe.updateMatrixWorld(!0)}qy();function Xy(){for(let n=0;n<7;n++){const t=vr[0].resident.children.filter(s=>s.isSkinnedMesh).map(s=>{const r=s.material.clone();s.name==="lin"&&(r.customProgramCacheKey=()=>"lux-emerald",r.onBeforeCompile=a=>{s.material.onBeforeCompile(a),a.fragmentShader=a.fragmentShader.replace("vec3(.18,.235,.116)","vec3(.012,.16,.104)").replace("vec3(.092,.114,.074)","vec3(.009,.065,.038)")}),/hair/i.test(s.name)&&r.color.set([2364695,3612955,1512985,6832695][n%4]);const o=new yi(s.geometry,r);return o.name=s.name,o.frustumCulled=!1,o}),e=Kn(t,!1,!0,!1,Di[1]);qe.add(e.resident),y0.push(e);const i=Ir[n-1];i?(i.staff=e,e.resident.position.set(i.side*2.76,si,i.d+.49),e.resident.rotation.y=Math.PI):e.resident.position.set(-2.61,si,9.16),e.walkPose(0,0)}}let S0="Rooms 201–206 • Bath at far end";function jy(){const n=$.z-Hi,t=-5-$.x;if(Zn=null,Kh()&&!ne&&!Xe&&!Nn){let e;if(t>8.31)n<-.49&&(e={type:"desk",label:"LUX • Treatment guide"}),n>1.26&&(e={type:"lounge",label:"Sit in lounge"});else if(t<2.16)e=n<-1.05?{type:"bath",label:"Soaking tub"}:n>1.05?{type:"sauna",label:"Sauna"}:{type:"shower",label:"Rain shower"};else{const i=Ir.find(s=>s.side*n>1.12&&Math.abs(t-s.d)<.83);i&&(e={type:"private",label:"LUX • Suite "+i.id,room:i})}e&&(Zn={...e,lux:!0,x:n,z:t})}Oi.hidden=!Zn||!di.hidden,Zn&&(Oi.textContent=Zn.label+(me?"":" [E]"))}function Ky(){const n=$.z-Hi,t=-5-$.x,e=si,i=cn?.lux?cn:null;ms.textContent="LUX  /  "+(ne?"Return drink to use spa":i?i.name:Kh()?S0:"Royal Spa ↑"),Hn.visible=!1,fe.position.set($.x,$.y+.72,$.z),fe.color.set(16769712),fe.intensity=4,Nt.intensity=0,ci.forEach((a,l)=>{a.position.copy(oc([-2,1.73,0,0][l],2.63,[9.43,9.38,6.21,1.62][l])),a.color.set(16764296),a.intensity=8});for(const a of Ir){const l=Math.abs(t-a.d)<.96&&n*a.side>.08;a.door.position.z=a.d+(!i&&l?1.05:0),a.staff.resident.visible=i?i.room===a:l,i||a.staff.walkPose(0,0)}if(y0.forEach((a,l)=>{a.resident.visible&&a.idleNPC(Ct+l)}),qe.rain.visible=i?.type==="shower",!i)return;const s=Ct-i.start,r=Ht.resident;r.visible=!0,Ht.footShadow.visible=!1,Ht.walkPose(0,0);function o(a,l,c,h,f,u){xt.position.copy(oc(a,l,c)),xt.lookAt(oc(h,f,u))}if(i.room){const{side:a,d:l,staff:c}=i.room;r.position.set(a*1.65,e+1.025,l-.32),r.rotation.set(Math.PI/2,a*Math.PI/2,0,"YXZ");const h=i.name.includes("Leg"),f=i.name.includes("Head"),u=h?.59:f?1.47:1.14;c.resident.position.set(a*(1.65+u),e,l+.34),c.resident.rotation.set(0,Math.PI,0);const d=i.name.includes("Oil")?1.5:i.name.includes("Aroma")?1.12:2.85;for(let m=0;m<2;m++){const x=Math.sin(s*d+m*1.78);nh(c,m,r.localToWorld(new L((m?1:-1)*.105,u+.12*x,-.13-.03*x)))}o(a*1.13,2.09,l+.76,a*2.69,1.16,l-.19)}else if(i.type==="shower"){r.position.set(0,e+.02,.69),r.rotation.set(0,0,0);for(const a of Ht.limbs)a.arm.rotation.x=-1.55+.16*Math.sin(2*s),a.elbow.rotation.x=-1.25;for(let a=0;a<48;a++)pe.position.set(.18*Math.cos(a*17),e+2.31-(s*3.3+a*.345)%2.25,.69+.18*Math.sin(a*9)),pe.scale.set(.006,.125,.006),pe.updateMatrix(),qe.rain.setMatrixAt(a,pe.matrix);qe.rain.instanceMatrix.needsUpdate=!0,o(0,1.53,2.54,0,1,.68)}else{Ht.sitPose();const a=i.type==="bath",l=i.type==="lounge";r.position.set(a?-3.18:3.18,e+(a?-.58:-.39),l?9.12:1.13),r.rotation.set(0,a?Math.PI/2:-Math.PI/2,0),l?o(.64,1.61,10.21,3,.97,9.12):o(a?-1.18:1.09,1.78,1.94,a?-3:3,.84,1.09)}}function wa(){if(_i()){jy();return}const n=u0($);if(!ks($.x,$.z)||n.z<16||ne||Xe||Nn){Zn=null,Oi.hidden=!0;return}let t=1/0;Zn=null;for(const e of m0){if(n.z>26.8!=e.z>26.8||e.z>26.8&&e.x*n.x<0||e.type==="lock"&&n.z<27.18||e.type==="sauna"&&n.z<33.82)continue;const i=Math.hypot(n.x-e.x,n.z-e.z);i<e.range&&i<t&&(t=i,Zn=e)}if(Oi.hidden=!Zn||!di.hidden,Zn){const e=Zn,i=e.type==="lock"?Pr?"Unlock suite":"Lock suite":e.type==="change"?Uo?"Wear street clothes":"Change into spa wrap":e.label;Oi.textContent=i+(me?"":" [E]")}}function Yh(){if(di.hidden=!0,ri(),!cn)return;const{saved:n,angle:t,wasDressed:e,wet:i}=cn;be.add(Ht.resident),Ht.resident.rotation.set(0,t,0),$.copy(n),xt.rotation.copy(cn.view),i&&ll(e),cn.lux&&(qe.rain.visible=!1),cn=null,Ga.visible=!1;for(const s of x0)s.visible=!1;for(const s of jh)s.rain.visible=!1;ef.style.display="",Ht.walkPose(0,0),Jn(0,0,0)}function b0(){if(cn||!di.hidden){Yh();return}wa();const n=Zn;if(!n)return;if(n.type==="lock"){Pr=Pr?0:Math.sign(n.x),wa();return}if(n.type==="change"){ll(!Uo),wa();return}const t=n.lux&&n.type==="desk"?["Traditional Thai • 201–206","Oil & aroma • 201–206","Head & legs • 201–206","Bath, shower & sauna • far end"]:n.lux&&n.type==="private"?["Traditional Thai","Oil massage","Aromatherapy","Head & shoulders","Leg massage"]:n.type==="desk"?["Thai • right mats","Foot • left chairs","Oil • private suites","Bath & sauna • suites"]:n.type==="private"?["Oil massage","Aromatherapy","Herbal compress","Head & shoulders"]:n.type==="thai"?["Traditional Thai","Back & shoulders","Leg massage"]:n.type==="foot"?["Foot massage","Reflexology"]:null;if(ri(),document.pointerLockElement===Un&&document.exitPointerLock(),!t){Fu(n,n.label);return}By.textContent=n.lux?n.label:n.type==="desk"?"BAAN MALI  •  Treatment guide":n.label,Oi.hidden=!0,di.hidden=!1,ky.forEach((e,i)=>{e.hidden=i>=t.length,e.textContent=t[i]||"",e.onclick=()=>{di.hidden=!0,n.lux&&n.type==="desk"?S0=t[i]:n.type==="desk"?M0=t[i]:Fu(n,t[i])}})}function Fu(n,t){const e=["bath","shower","sauna"].includes(n.type);cn={...n,name:t,wet:e,wasDressed:Uo,saved:$.clone(),view:xt.rotation.clone(),angle:Ht.resident.rotation.y,start:Ct},n.lux?qe.add(Ht.resident):je.add(Ht.resident),e&&ll(!0),ef.style.display="none",Oi.hidden=!1,Oi.textContent="Finish • "+t}Oi.onclick=b0;document.querySelector("#spaClose").onclick=Yh;function nh(n,t,e){const{arm:i,elbow:s}=n.limbs[t],r=t?1:-1,o=n.reach.clone();o.x*=r;const a=i.parent.worldToLocal(e).sub(i.position),l=s.position.length(),c=o.length(),h=Lt.clamp(a.length(),.14,l+c-.001);a.normalize();const f=(h*h+l*l-c*c)/(2*h),u=new L(r,-.3,0);u.addScaledVector(a,-u.dot(a)).normalize().multiplyScalar(Math.sqrt(Math.max(0,l*l-f*f))).addScaledVector(a,f),i.quaternion.setFromUnitVectors(s.position.clone().normalize(),u.clone().normalize()),s.quaternion.setFromUnitVectors(o.normalize(),a.multiplyScalar(h).sub(u).normalize().applyQuaternion(i.quaternion.clone().invert()))}function Yy(){const n=u0($),t=si;if(je.visible=$.z<-42,qe.visible=pn($.x,$.z)===zt[8]&&($.x<-7||_i()),_i()){Ky();return}if(!ks($.x,$.z))return;const e=cn;n.z<26.4&&Uo&&ll(!1);for(const{s:h,door:f}of p0){const u=Pr!==h&&Math.abs(n.z-26.8)<1.72&&Math.abs(n.x-h*2.08)<1.48;f.position.x=h*(u?3.86:2.08)}ms.textContent=ne?"BAAN MALI  /  Return drink to use spa":e?"BAAN MALI  /  "+e.name:n.z<16?"BAAN MALI  /  SPA ↑":n.z<26.8?"BAAN MALI  /  "+M0:"SUITE 0"+(n.x>0?1:2)+(Pr?"  •  Locked":""),Hn.visible=!1,fe.position.set($.x,n.y+.92,$.z),fe.color.set(16768942),fe.intensity=4,ci.forEach((h,f)=>{h.position.copy(no(f%2?3.45:-3.45,t+2.79,[19.4,22.5,29.8,34][f])),h.color.set(16760952),h.intensity=9}),Nt.intensity=0;for(const{s:h,water:f,rain:u}of jh)if(f.position.y=t+.51+.008*Math.sin(Ct*2.7),u.visible=e?.type==="shower"&&Math.sign(e.x)===h,u.visible){for(let d=0;d<u.count;d++)pe.position.set(h*4.95+.213*Math.sin(d*23),t+2.45-(Ct*3.72+d*.357)%2.35,35.83+.211*Math.cos(d*3.45)),pe.scale.set(.009,.15,.009),pe.updateMatrix(),u.setMatrixAt(d,pe.matrix);u.instanceMatrix.needsUpdate=!0,u.frustumCulled=!1}for(let h=0;h<vr.length;h++){const f=vr[h];if(f.idleNPC(Ct+h),h>=3){const u=h===3;if(f.resident.visible=n.z<26.7&&(!e||(u?e.type!=="foot":e.type!=="thai")),!f.resident.visible)continue;const d=f.resident;if(f.footShadow&&(f.footShadow.visible=!1),u){d.position.set(5.19,t-.24,18.31),d.rotation.set(0,-Math.PI/2,0),f.sitPose();for(const m of f.limbs)m.knee.rotation.x=.31,m.hip.rotation.x=-1.56}else d.position.set(-5.52,t+.564,20.34),d.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ");for(let m=0;m<2;m++){const x=.073*Math.cos(Ct*2+m);nh(vr[h-2],m,u?no(4.13+x,t+.74,18.31+.08*(m?1:-1)):d.localToWorld(new L(m?.08:-.08,1.23+x,-.14)))}continue}if(h){if(f.resident.visible=n.z<26.7,f.resident.position.set(h===1?3.23:-4.17,t+(h===1?-.47:0),h===1?18.31:20.88),f.resident.rotation.set(0,h===1?Math.PI/2:-Math.PI/2,0),f.walkPose(0,0),h===1&&f.sitPose(),f.footShadow&&(f.footShadow.visible=!1),h===2){f.resident.position.y=t-.42;for(const u of f.limbs)u.hip.rotation.x=-.92,u.knee.rotation.x=2.18}for(const[u,d]of f.limbs.entries())d.arm.rotation.z=u?-1.36:1.36,d.elbow.rotation.z=u?-.112:.112}}if(!e)return;const{type:i,name:s}=e,r=Math.sign(e.x),o=e.z,a=Ct-e.start;e.wet&&x0.forEach((h,f)=>{const u=(a*.34+f*.179)%1;h.visible=!0,h.position.set(r*((i==="bath"?4.59:i==="sauna"?2.3:4.94)+.27*Math.sin(f*4+a)),t+(i==="bath"?.52:i==="sauna"?.89:.08)+u*1.22,i==="sauna"?34.37:i==="bath"?32.94:35.81),h.scale.setScalar(.27+.69*u),h.material.opacity=.12*Math.sin(u*Math.PI)});const l=Ht.resident;l.visible=!0,Ht.footShadow.visible=!1,Ht.walkPose(0,0);const c=(h,f,u,d,m,x)=>{xt.position.copy(no(h,t+f,u)),xt.lookAt(no(d,t+m,x))};if(i==="shower"){l.position.set(r*4.95,t+.03,35.83),l.rotation.set(0,Math.PI,0);for(const h of Ht.limbs)h.arm.rotation.x=-1.5+.25*Math.sin(a*2),h.elbow.rotation.x=-1.23;c(r*4.47,1.73,33.65,r*4.95,1.15,35.82)}else if(i==="bath"||i==="sauna"){const h=i==="bath";if(Ht.sitPose(),l.position.set(r*(h?5.26:1.44),t+(h?-.69:-.44),h?32.94:35.79),l.rotation.set(0,h?-r*Math.PI/2:Math.PI,0),h){for(const f of Ht.limbs)f.knee.rotation.x=.35,f.hip.rotation.x=-1.73;c(r*3.14,1.91,34.15,r*4.9,.65,32.94)}else c(r*1.27,1.77,33.95,r*1.39,.78,35.67)}else{const h=i==="foot",f=i==="private",u=vr[h?1:2];if(u.resident.visible=!0,u.walkPose(0,0),h){u.sitPose(),l.position.set(5.19,t-.21,o),l.rotation.set(0,-Math.PI/2,0),Ht.sitPose();for(const d of Ht.limbs)d.knee.rotation.x=.29,d.hip.rotation.x=-1.55;u.resident.position.set(3.23,t-.47,o),c(3.25,1.74,o-1.56,4.33,.91,o)}else{const d=f?.89:.428,m=s.includes("Leg")?-.46:s.includes("Head")?.55:.23;if(l.position.set(f?r*4.72:-5.52,t+d+.142,f?28.65:o),l.rotation.set(Math.PI/2,f?0:Math.PI/2,0,"YXZ"),u.resident.position.set(f?r*4.23:-4.57+m,t+(f?0:-.42),f?29.6+m:o+.49),u.resident.rotation.set(0,f?r*Math.PI/2:Math.PI,0),!f)for(const x of u.limbs)x.hip.rotation.x=-.92,x.knee.rotation.x=2.18;f?c(r*3.26,2.26,28.12,r*4.6,1.11,29.6):c(-2.78,1.88,o-.86,-4.55,.86,o)}for(let d=0;d<2;d++){const m=s.includes("Oil")?1.5:s.includes("Aroma")?1.13:s.includes("Herbal")?1.94:s.includes("Reflex")?4.1:2.85,x=Math.sin(a*m+d*(s.includes("Thai")?.28:2.4)),M=h?.09:s.includes("Leg")?.53:s.includes("Head")?1.51:1.2,v=new L((d?1:-1)*.086,M+.095*x,h?.08:-.139-.02*x);s==="Herbal compress"&&d===0&&(Ga.visible=!0,v.z-=.09,Ga.position.copy(je.worldToLocal(l.localToWorld(v.clone())))),nh(u,d,h?no(4.13+.06*x,t+.74,o+(d?1:-1)*.09):l.localToWorld(v))}}}const A0=document.querySelector("#pad"),Jh=document.querySelector("i"),Ns=new ht,Ui=new Set;let wo=-1,Eo=-1,ih=0,sh=0;const $=new L,po=document.querySelector("#djMusic");let In,ss,w0,rh=!1,hs=!1,Zh=0;function Qh(){hs||!window.AudioContext||(In||(In=new AudioContext,ss=In.createGain(),ss.gain.value=0,ss.connect(In.destination)),In.state!=="running"&&In.resume().catch(()=>{}))}for(const n of["pointerdown","touchend","keydown"])document.addEventListener(n,Qh,{passive:!0});async function Jy(){rh=!0;try{const n=await fetch("./assets/moon/night.mp3");if(!n.ok)throw Error("DJ audio unavailable");const t=await In.decodeAudioData(await n.arrayBuffer()),e=In.createBufferSource();e.buffer=t,e.loop=!0,e.loopEnd=Math.min(30,t.duration),e.connect(ss),e.start(),w0=e}catch(n){console.warn(n),hs=!0}finally{rh=!1}}function $h(n){Zh=n,po.hidden=n<=0;const t=In?.state!=="running",e=hs||t?"Play DJ":"Mute DJ";if(po.textContent!==e&&(po.textContent=e),!ss)return;n>0&&!w0&&!rh&&!hs&&Jy();const i=hs||document.hidden?0:n;ss.level!==i&&(ss.level=i,ss.gain.setTargetAtTime(i,In.currentTime,.12))}po.onclick=()=>{hs=!hs&&In?.state==="running",Qh(),$h(Zh),po.blur()};document.addEventListener("visibilitychange",()=>{document.hidden?In?.suspend().catch(()=>{}):!hs&&In&&Qh(),$h(Zh)});const oh=document.querySelector("#viewMode"),Ou=document.querySelector("#jump"),Fs=document.querySelector("#sprint");let Ht,fi=!1,Xe=0,Nn=0,oo=3.05,tf=-1;const mo=document.querySelector("#seat"),ef=document.querySelector("#actions");let ue=null;const zu=new L,Bu=new An;function E0(){if(_i()||Xe||Nn)return null;let n=null,t=1/0;for(const e of Vn){const i=e.x-$.x,s=e.z-$.z,r=i*i+s*s;r>e.range*e.range||r>=t||!e.tide&&!e.roof&&!e.yard&&!e.lounge&&e.sofa&&s*Math.cos(e.yaw)>0||!e.nova&&!e.sofa&&i*Math.sin(e.yaw)<0||(t=r,n=e)}return n}const Lo=new dd;Lo.background=new Ft(464152);const Yn=new Fh(-1,1,1,-1,.01,5);Yn.position.y=2;Yn.up.set(0,0,-1);Yn.lookAt(0,0,0);const T0=new nl(16774109,5.2,5);T0.position.set(-.28,1.45,-.24);const R0=new _d(14282495,1.1);R0.position.set(1,2,.45);Lo.add(T0,R0,new yd(16775922,11714244,1.34));const Li=new ve;Lo.add(Li);const Zy=new Pt({color:15121272}),ah=et(Li,new Ye(.006,.014,.97,16),Zy,-.53,.052,0);ah.rotation.z=-Math.PI/2;const C0=et(Li,Qt,new Dt({color:7458798}),-.039,.052,0);C0.scale.set(.012,.013,.012);const P0=Jc(Li,[new L(0,.043,0),new L(1,.043,0)],new A1({color:16775646,dashSize:.024,gapSize:.015}));P0.computeLineDistances();const I0=et(Li,new On(nn,.0017,6,32),e0,0,.043,0);I0.rotation.x=Math.PI/2;const U0=document.querySelector("#snooker"),nf=document.querySelector("#playCue"),cl=document.querySelector("#power"),L0=document.querySelector("#strike"),Qy=document.querySelector("#score"),$y=document.querySelector("#notice");let Je=null,pi=0,Ur=-1;function D0(){if(_i())return null;const n=pn($.x,$.z);if(!n?.table||ne||ue||Xe||Nn)return null;const t=Math.max(0,Math.abs(Math.abs($.x)-9.75)-1.18),e=Math.max(0,Math.abs($.z-n.z)-.67);return Math.hypot(t,e)<.87?n.table:null}function N0(){if(!ti||Je)return;const n=D0();n&&(ri(),document.pointerLockElement===Un&&document.exitPointerLock(),Je=n,n.saved=n.root.position.clone(),Lo.add(n.root),n.root.position.set(0,0,0),n.root.rotation.y=0,pi=-.03,cl.value="65",document.body.classList.add("atTable"),U0.hidden=!1,ms.style.display="none",hl())}function F0(){if(!Je)return;const n=Je;n.venue.front.add(n.root),n.root.position.copy(n.saved),n.root.rotation.y=Math.PI/2,Je=null,Ur=-1,ri(),document.body.classList.remove("atTable"),U0.hidden=!0,ms.style.display=""}function hl(){const n=Je;Qy.textContent="Score "+n.score+"   ·   Shots "+n.shots+"   ·   "+(n.target===8?"Finished":"On "+(n.target?dy[n.target]:"any colour")),$y.textContent=n.rolling?"Balls in motion":n.message,L0.disabled=n.rolling||n.target===8}function O0(){const n=Je;if(!n||n.rolling||n.target===8)return;const t=.16+Number(cl.value)*.037;Object.assign(n,{first:0,pots:[],rolling:!0,remainder:0}),n.shots++,n.balls[0].vx=Math.cos(pi)*t,n.balls[0].vz=Math.sin(pi)*t,hl()}function t_(){const n=Je;if(n){for(const t of n.balls)Object.assign(t,{x:t.hx,z:t.hz,vx:0,vz:0,out:!1});Object.assign(n,{target:1,score:0,shots:0,rolling:!1,message:"Drag to aim"}),pi=-.03,i0(n),hl()}}document.querySelector("#ccw").onclick=()=>{pi-=.004};document.querySelector("#cw").onclick=()=>{pi+=.004};me&&(nf.textContent="Play snooker");nf.onclick=N0;L0.onclick=O0;document.querySelector("#rack").onclick=t_;document.querySelector("#leaveCue").onclick=F0;function z0(n){if(!Je||Je.rolling)return;const t=ln?n.clientY:n.clientX,e=ln?innerWidth-n.clientX:n.clientY,i=ln?innerHeight:innerWidth,s=ln?innerWidth:innerHeight,r=Je.balls[0],o=(2*t/i-1)*Yn.right-r.x,a=(2*e/s-1)*Yn.top-r.z;Math.hypot(o,a)>.012&&(pi=Math.atan2(a,o))}function e_(n){const t=Je,e=ln?innerHeight:innerWidth,i=ln?innerWidth:innerHeight,s=Math.max(2.48*i/e,1.35*i/Math.max(100,i-112));if(Yn.top=s/2,Yn.bottom=-s/2,Yn.right=s*e/i/2,Yn.left=-Yn.right,Yn.updateProjectionMatrix(),t.rolling){for(t.remainder+=n;t.rolling&&t.remainder>=1/300;)_y(t,1/300),t.remainder-=1/300;i0(t),t.rolling||hl()}if(Li.visible=!t.rolling&&t.target!==8,Li.visible){ah.position.x=-.533-Number(cl.value)*.0012,C0.position.x=ah.position.x+.49;const r=t.balls[0],o=Math.cos(pi),a=Math.sin(pi);Li.position.set(r.x,0,r.z),Li.rotation.y=-pi;let l=Math.min((Cr-nn-Math.sign(o)*r.x)/Math.abs(o),(Fi-nn-Math.sign(a)*r.z)/Math.abs(a));for(const c of t.balls){if(c===r||c.out)continue;const h=c.x-r.x,f=c.z-r.z,u=h*o+f*a,d=h*a-f*o;u>0&&Math.abs(d)<2*nn&&(l=Math.min(l,u-Math.sqrt(4*nn*nn-d*d)))}P0.scale.x=I0.position.x=Math.max(.001,l)}rn.render(Lo,Yn)}const lh=document.querySelector("#drinks"),Ea=document.querySelector("#grab"),B0=document.querySelector("#cycleDrink"),ch=document.querySelector("#putBack"),en=new ve;be.add(en);let ne=null,Pn=[],rs=null,Mn=0,pa=null;function To(){if(_i()&&!ne){lh.hidden=!0,Pn=[],rs=null;return}const n=pn($.x,$.z);if(pa!==n){if(pa)for(const s of pa.servings)s.item.visible=s===ne,s.base.visible=!1;pa=n}if(Pn=[],n)for(const s of n.servings){const r=Math.hypot($.x-s.x,$.z-s.z);s.base.visible=r<7,s.item.visible=s===ne||r<7,r<1.56&&!Xe&&!Nn&&(s.dist=r,Pn.push(s))}Pn.sort((s,r)=>s.dist-r.dist),Pn.includes(rs)||(rs=null);const t=ne||rs||Pn[0];if(lh.hidden=!t,!t)return;const e=Bs[t.id][0],i=(ne?Mn?"Drinking…":ne.remaining?"Drink · "+e+"  "+ne.remaining+"/3":"Empty · "+e:"Pick up · "+e)+(me?"":" [G]");Ea.textContent!==i&&(Ea.textContent=i),Ea.disabled=!!ne&&(!ne.remaining||!!Mn),B0.hidden=!!ne||Pn.length<2,ch.hidden=!ne,ch.disabled=!!Mn}function k0(){if(!(!ti||Je||Mn)){if(ne)ne.remaining&&(Mn=1.48);else{if(To(),ne=rs||Pn[0],!ne)return;ne.item.visible=!1,en.add(ne.item),ne.item.visible=!0,ne.item.position.set(0,0,0),rs=null,G0(0)}To(),ne&&(ne.item.visible=!0)}}function V0(){if(!ne||Mn||Je)return;const n=ne;n.base.parent.add(n.item),n.item.position.copy(n.base.position),n.item.position.y+=.004,n.item.rotation.set(0,0,0),n.remaining=3,n.item.children[Ao[n.id].liquid].scale.y=1,n.item.children[Ao[n.id].liquid].visible=!0;const{arm:t,elbow:e}=Ht.limbs[0];t.rotation.set(0,0,1.37),e.rotation.set(0,0,.112),n.item.visible=n.base.visible,ne=null,en.visible=!1,To()}function H0(){!ne&&Pn.length>1&&(rs=Pn[(Pn.indexOf(rs||Pn[0])+1)%Pn.length],To())}Ea.onclick=k0;B0.onclick=H0;ch.onclick=V0;function G0(n){if(!ne)return;const t=Bs[ne.id][6],e=r0[t],i=Mn;Mn=Math.max(0,Mn-n),i>.58&&Mn<=.58&&ne.remaining--;const s=Lt.smoothstep,r=s(1.48-Mn,0,.55)*s(Mn,0,.5),o=ne.item.children[Ao[ne.id].liquid];o.scale.y=Lt.damp(o.scale.y,ne.remaining/3,12,n),o.visible=o.scale.y>.018,en.visible=!0,ne.item.visible=!0;const{resident:a,limbs:l}=Ht,c=-r*(t>=3?1.08:1.4),h=e*.38;if(fi||!a.visible){en.position.set(.176-.15*r,-.236+(.17-e*Math.cos(c*.82))*r-.04*Math.sin(r*Math.PI),-.39+(.267-e*Math.sin(-c*.82))*r),en.position.applyQuaternion(xt.quaternion).add(xt.position),en.quaternion.copy(xt.quaternion),en.rotateX(-c*.82),en.rotateY(-.25*(1-r));return}const{arm:f,elbow:u}=l[0],d=f.parent,m=new L(-.26,ue?1.27:1.136,.315),x=new L(-.01,1.558,.114);m.lerp(x.add(new L(0,-e*Math.cos(c),-e*Math.sin(c))),r);const v=m.clone().add(new L(-.024,h*Math.cos(c),h*Math.sin(c))).sub(f.position),w=v.length(),S=u.position.length(),y=.338;v.normalize();const _=(S*S+w*w-y*y)/(2*w),E=new L(-.65,-1,0);E.addScaledVector(v,-v.dot(E)).normalize();const C=E.multiplyScalar(Math.sqrt(Math.max(0,S*S-_*_))).addScaledVector(v,_);f.quaternion.setFromUnitVectors(u.position.clone().normalize(),C.clone().normalize());const T=v.multiplyScalar(w).sub(C).normalize().applyQuaternion(f.quaternion.clone().invert());u.quaternion.setFromUnitVectors(new L(-1,0,0),T),en.position.copy(m).add(d.position).multiply(a.scale).applyQuaternion(a.quaternion).add(a.position),en.quaternion.copy(a.quaternion),en.rotateX(c),en.rotateY(.36)}function W0(){To(),nf.hidden=!D0();const n=ue||E0();if(mo.hidden=!n,!n)return;const t=(ue?"Stand up":n.sofa?"Sit on sofa":"Sit on chair")+(me?"":"  [E]");mo.textContent!==t&&(mo.textContent=t)}function q0(){if(ti){if(ue)ue=null,$.copy(zu),xt.rotation.copy(Bu),Ht.resident.rotation.y=xt.rotation.y+Math.PI;else{const n=E0();if(!n)return;zu.copy($),Bu.copy(xt.rotation),ue=n,oo=3.05,$.set(n.x,n.top+1.6-.88,n.z),Ht.resident.rotation.y=n.yaw,xt.rotation.set(fi?-.08:-.22,n.yaw+(fi?Math.PI:n.sofa?-.72:n.angle),0,"YXZ")}ef.style.display=ue?"none":"",ri(),W0(),Jn(0,0,0)}}mo.onclick=()=>{mo.blur(),q0()};function X0(){hn&&fl(),ti&&(fi=!fi,ue&&(xt.rotation.y=ue.yaw+(fi?Math.PI:ue.sofa?-.72:ue.angle)),oh.textContent=fi?"Third person":"First person",xt.rotation.x=Lt.clamp(xt.rotation.x,-1.1,fi?1.3:.34),Jn(0,0,0))}function j0(){ti&&!cn&&di.hidden&&!ue&&Xe===0&&Nn===0&&(Nn=4.85)}oh.onclick=()=>{oh.blur(),X0()};Ou.onclick=()=>{Ou.blur(),j0()};Fs.onpointerdown=n=>{ti&&(Fs.setPointerCapture(n.pointerId),tf=n.pointerId,Fs.classList.add("active"))};function K0(){tf=-1,Fs.classList.remove("active")}Fs.onlostpointercapture=Fs.onpointercancel=Fs.onpointerup=K0;const io=new L,ur=new L;function Jn(n,t,e){Vs&&op(Vs);const{resident:i,walkPose:s,idleNPC:r,footShadow:o}=Ht,a=Math.hypot(t,e),l=a/Math.max(.001,n);if(a>1e-5){const h=Math.atan2(t,e)-i.rotation.y;i.rotation.y+=Math.atan2(Math.sin(h),Math.cos(h))*(1-Math.exp(-18*n))}if((Nn||Xe)&&(Xe+=n*(Nn-7.5*n),Nn-=15*n,Xe<=0&&(Nn=Xe=0)),i.position.set($.x,$.y-1.6+Xe,$.z),o.position.y=.009-Xe/i.scale.y,o.material.opacity=.81-.39*Xe,o.visible=!ue,ue?Ht.sitPose():s(a,l,Xe),r(Ct),fi){i.visible=!1,xt.position.copy($),xt.position.y+=Xe;return}ur.copy($),ur.y+=Xe*.68-.42,io.set(0,0,1).applyQuaternion(xt.quaternion);let c=3.05;for(let h=.12;h<=3.12;h+=.1){const f=ur.x+io.x*h,u=ur.y+io.y*h,d=ur.z+io.z*h;if(_i()){const m=d-Hi,x=-f-5;if(!eh(m,x)||u<_0(m,x)+.12||u>si+3.02){c=Math.max(0,h-.14);break}continue}if($.x<-13.5&&pn($.x,$.z)?.skyBar){if(Math.abs(d+12)>3.68||f<-48.58||u<Zd(f,d)+.08||!ue&&!ao(f,d)||f>-14&&u>3.03){c=Math.max(0,h-.14);break}continue}if(ue?.tide){if(d>-16.3||d<-31.5||u<.56||u>3.12){c=Math.max(0,h-.12);break}continue}if(ue?.yard){if(Math.abs(d-4)>3.68||f<14||u<.56||u>3.8){c=Math.max(0,h-.12);break}continue}if(ue?.nova){if(Math.hypot(f-45,d-zt[7].z-Bn)<4.25||u>Se+5.5){c=Math.max(0,h-.12);break}continue}if(ue&&ue.top<0){if(Math.abs(d-pn(ue.x,ue.z).z)>3.45||f<22||f>32.4||u>Se+3.8){c=Math.max(0,h-.12);break}continue}if(ue){if(Math.abs(f)>13.6||Math.abs(d-pn(ue.x,ue.z).z)>3.55||u<.65||u>3.05){c=Math.max(0,h-.12);break}continue}if($.x>14.5&&pn($.x,$.z)?.yard&&u<.52){c=Math.max(0,h-.13);break}if(f>13.55&&pn(f,d)?.underground){const m=f-5,x=pn(f,d)?.casino&&m>28.5?Se+5.58:m<17?Ba(m)+2.77:Se+3.87;if(!ao(f,d)||u<(pn(f,d)?.casino&&m>=17?Se:Ba(m))+.16||u>x){c=Math.max(0,h-.17);break}continue}if(ks(f,d)||ks($.x,$.z)){const m=v0(f-kr);if(!ao(f,d)||u>m+3.34||u<m+.1){c=Math.max(0,h-.12);break}continue}if(d>9.8||d<-73.8||u<$.y-1.28||Math.abs(f)>4.55&&(u>3.02||!ao(f,d))){c=Math.max(0,h-.16);break}}oo=Math.min(c,Lt.damp(oo,c,9,n)),i.visible=oo>.76,xt.position.copy(ur).addScaledVector(io,oo)}xt.rotation.order="YXZ";function ri(){K0(),Ui.clear(),Eo=wo=-1,Ns.set(0,0),Jh.style.transform=""}function Y0(){ri(),$.set(.25,1.61,6.78),xt.position.copy($),xt.rotation.set(-.16,.064,0,"YXZ"),Xe=Nn=0,Ht&&(Ht.resident.rotation.y=Math.PI+.064,Jn(0,0,0))}Y0();const Un=rn.domElement,n_=document.querySelector("footer");let Wa=!Un.requestPointerLock;function sf(){const n=document.pointerLockElement===Un?"Mouse to look　 /　 Esc to release":Wa?"Drag to look":"Click to enable mouse look";n_.textContent="WASD to walk　 /　 "+n+"　 /　 Shift to run　 /　 Space to jump　 /　 V for view"}function J0(n,t,e){hn||cn||!di.hidden||(xt.rotation.y-=n*e,xt.rotation.x=Lt.clamp(xt.rotation.x-t*e,-1.3,fi?1.3:.34))}function hh(){Wa=!0,sf()}document.addEventListener("pointerlockchange",()=>{ri(),sf()});document.addEventListener("pointerlockerror",hh);document.addEventListener("mousemove",n=>{document.pointerLockElement===Un&&J0(n.movementX,n.movementY,.0023)});sf();Bh();window.onresize=Bh;if(me){let n=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),i()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const i=()=>requestAnimationFrame(Bh);document.addEventListener("fullscreenchange",n),document.addEventListener("webkitfullscreenchange",n),t?.addEventListener?.("change",i),window.visualViewport?.addEventListener("resize",i),e()}window.onblur=()=>{ri(),document.pointerLockElement===Un&&document.exitPointerLock()};const i_=document.querySelector("#novaReels"),s_=[0,1,2].map(n=>document.querySelector("#reel"+n));function Z0(n){s_.forEach((t,e)=>{t.textContent="♦♣♥♠7"[n[e]],t.style.color=["#a30d26","#1d3155","#b51d35","#132544","#ae5511"][n[e]],t.animate?.([{transform:"translateY(-12%)",filter:"blur(7px)"},{transform:"translateY(5%)",offset:.8},{transform:"none",filter:"none"}],240+125*e)})}const Ro=document.querySelector("#pitPlay"),Q0=document.querySelector("#casinoUI"),qa=document.querySelector("#pitResult"),r_=document.querySelector("#balance"),$0=document.querySelector("#betA"),fh=document.querySelector("#betB");let Lr=200,ke=-1,Co=[],Cn=[],dr=[],_r=0;const ku=[["Red","Black"],["Deal"],["Spin"],["Player","Banker"],["Higher","Lower"],["Deal"],["Seven","Other"],["Spin"]],xr=n=>n%13+1,Pi=n=>"A23456789TJQK"[n%13]+"♠♥♦♣"[Math.floor(n/13)],jn=()=>Co.splice(Math.floor(Math.random()*Co.length),1)[0],Es=n=>Math.floor(Math.random()*n);function pr(n){let t=n.reduce((e,i)=>e+Math.min(10,xr(i)),0);return t<=11&&n.some(e=>xr(e)===1)&&(t+=10),t}function Ta(n,t=""){$0.textContent=n,fh.hidden=!t,fh.textContent=t,r_.textContent=Lr+" chips  •  Free play"}function rf(){if(Lr<10){Ta("Refill 200 free chips");return}ke===4?(_r=jn(),Ta("Higher than "+Pi(_r),"Lower than "+Pi(_r))):Ta(ku[ke][0],ku[ke][1])}function Qi(n,t){Lr+=t,qa.textContent=n+"  ·  "+(t>0?"+"+t:t===0?"Push":t),Cn=[],rf()}function tp(n){if(ke<0)return;if(Lr<10){Lr=200,qa.textContent="Free refill",rf();return}const t=(e,i)=>Qi(e,i?10:-10);if(Cn.length||(Co=Array.from({length:52},(e,i)=>i)),ke===0){const e=Es(37),i=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(e);t(e+(e?i?" Red":" Black":" Green"),e!==0&&i!==n)}else if(ke===1){if(Cn.length?n||Cn.push(jn()):(Cn=[jn(),jn()],dr=[jn(),jn()]),!n&&pr(Cn)<21){qa.textContent=Cn.map(Pi).join(" ")+" ("+pr(Cn)+")  •  Dealer "+Pi(dr[0]),Ta("Hit","Stand");return}for(;pr(dr)<17&&pr(Cn)<=21;)dr.push(jn());const e=pr(Cn),i=pr(dr);Qi(Cn.map(Pi).join(" ")+" ("+e+") vs "+dr.map(Pi).join(" ")+" ("+i+")",e>21?-10:i>21?10:10*Math.sign(e-i))}else if(ke===2){const e=[Es(5),Es(5),Es(5)];Z0(e),Qi(e.map(i=>"♦♣♥♠7"[i]).join("   "),[0,70,5,-10][new Set(e).size])}else if(ke===3){const e=()=>{const r=xr(jn());return r<10?r:0};let i=(e()+e())%10,s=(e()+e())%10;if(Math.max(i,s)<8){const r=i<=5?e():-1;r>=0&&(i=(i+r)%10),(r<0?s<=5:s<=2||s===3&&r!==8||s===4&&r>=2&&r<=7||s===5&&r>=4&&r<=7||s===6&&r>=6&&r<=7)&&(s=(s+e())%10)}Qi("Player "+i+"  /  Banker "+s,10*Math.sign(i-s)*(n?-1:1))}else if(ke===4){Co.splice(_r,1);const e=jn();Qi(Pi(_r)+" → "+Pi(e),10*Math.sign(xr(e)-xr(_r))*(n?-1:1))}else if(ke===5){const e=[jn(),jn(),jn()],i=e.map(xr).sort((o,a)=>o-a),s=e.every(o=>Math.floor(o/13)===Math.floor(e[0]/13)),r=new Set(i).size===3&&(i[2]-i[0]===2||i.join()==="1,12,13");Qi(e.map(Pi).join("  "),r&&s?400:i[0]===i[2]?300:r?60:s?30:new Set(i).size===2?10:-10)}else if(ke===6){const e=Es(6)+1,i=Es(6)+1;Qi(e+" + "+i+" = "+(e+i),e+i===7?n?-10:50:n?2:-10)}else{const e=[0,5,0,10,0,15,0,50][Es(8)];Qi("Wheel landed on "+e,e-10)}}function of(){if($.x<22.2||ue||Xe)return;const n=t=>Math.hypot($.x-5-t.d,$.z-zt[7].z-t.x)<2.45;return ka.find(n)||Wh.find(n)}function ep(){const n=of();!n||ke>=0||(ri(),document.pointerLockElement===Un&&document.exitPointerLock(),ke=n.i,i_.hidden=ke!==2,ke===2&&Z0([4,4,4]),Q0.hidden=!1,Ro.hidden=!0,document.querySelector("#pitName").textContent=n.name,qa.textContent=["Pick a colour • zero loses","Reach 21 without going over","Pair +5 • triple +70","Closest to nine wins","Ace low • ties push","Pair or better wins","Seven +50 • Other +2","Spin for up to 50 chips"][ke],Co=Array.from({length:52},(t,e)=>e),rf())}function np(){Cn.length&&(Lr-=10),ke=-1,Cn=[],Q0.hidden=!0,ri()}$0.onclick=()=>tp(!1);fh.onclick=()=>tp(!0);Ro.onclick=ep;document.querySelector("#pitExit").onclick=np;window.onkeydown=n=>{if(cn||!di.hidden){!n.repeat&&(n.code==="Escape"||n.code==="KeyE")&&Yh();return}if(ti&&(_i()||ks($.x,$.z))&&n.code==="KeyE"&&!n.repeat){b0();return}if(ke>=0){n.code==="Escape"&&np();return}if(ti&&n.code==="KeyP"&&!n.repeat&&of()){ep();return}if(!(!ti||n.altKey||n.ctrlKey||n.metaKey)){if(Je){if(n.code==="Escape")F0();else{if(n.target===cl)return;n.code==="Space"&&n.target?.tagName!=="BUTTON"?(n.preventDefault(),n.repeat||O0()):(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(pi+=n.code==="ArrowLeft"?-.004:.004)}return}if(n.code==="KeyG"||n.code==="KeyB"||n.code==="KeyR"){n.repeat||(n.code==="KeyG"?k0:n.code==="KeyB"?H0:V0)();return}if(n.code==="KeyC"&&!n.repeat){fl();return}if(n.code==="KeyP"){n.repeat||N0();return}if(n.code==="KeyE"){n.repeat||q0();return}if(n.code==="Space"){if(n.target?.tagName==="BUTTON"&&document.pointerLockElement!==Un)return;n.preventDefault(),n.repeat||j0()}else n.code==="KeyV"?n.repeat||X0():Ui.add(n.code)}};window.onkeyup=n=>Ui.delete(n.code);window.onpointerdown=n=>{if(!(cn||!di.hidden)&&!(ke>=0)){if(Je){n.target===Un&&(Ur=n.pointerId,Un.setPointerCapture(Ur),z0(n));return}if(ti&&!n.target.closest("button")){if(n.pointerType==="mouse"&&n.target===Un&&!Wa){if(n.button!==0||document.pointerLockElement===Un)return;try{Promise.resolve(Un.requestPointerLock()).catch(hh)}catch{hh()}if(!Wa)return}A0.contains(n.target)?Eo=n.pointerId:(wo=n.pointerId,ih=n.clientX,sh=n.clientY),n.target.setPointerCapture(n.pointerId)}}};window.onpointermove=n=>{if(Je){n.pointerId===Ur&&z0(n);return}if(n.pointerId===wo){const t=n.clientX-ih,e=n.clientY-sh;J0(ln?e:t,ln?-t:e,.005),ih=n.clientX,sh=n.clientY}if(n.pointerId===Eo){const t=A0.getBoundingClientRect(),e=n.clientX-t.x-54,i=n.clientY-t.y-54;Ns.set(ln?i:e,ln?-e:i).divideScalar(42).clampLength(0,1),Jh.style.transform="translate("+Ns.x*42+"px,"+Ns.y*42+"px)"}};window.onpointercancel=window.onpointerup=n=>{n.pointerId===Ur&&(Ur=-1),n.pointerId===wo&&(wo=-1),n.pointerId===Eo&&(Eo=-1,Ns.set(0,0),Jh.style.transform="")};const ms=document.createElement("div");ms.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(ms);function pn(n,t){if(n<-17.36&&t<-16&&t>-32)return zt[6];if(n>=33.1&&t<-3.7&&t>-31.3||n>=22.15&&t<-16.01&&t>-24)return zt[7];if(Math.abs(n)<4.3)return null;const e=Math.floor((8-t)/8);return zt[e*2+(n>0?1:0)]}async function Vu(n){const[t,e]=(await za.get(Ud(1,"base")[n])).trim().split("."),i=Uint8Array.from(atob(t),_=>_.charCodeAt(0)),s=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(s).arrayBuffer()),o=new DataView(r.buffer),a=o.getUint32(0,!0),l=o.getUint32(4,!0);if(8+13*a+l*2!==r.length||a>65535)throw Error("Invalid NPC data");const c=new Ie,h=new Float32Array(a*3),f=new Float32Array(a*3),u=new Float32Array(a*2),d=new Float32Array(a*3),m=new Float32Array(a*3),x=(_,E)=>r[8+_*a+E]+256*r[8+(_+1)*a+E],M=(_,E)=>_>=2**(E-1)?_-2**E:_;for(let _=0;_<a;_++){const E=_*3;for(let A=0;A<3;A++)h[E+A]=M(x(2*A,_),16)/12e3,f[E+A]=M(r[8+(10+A)*a+_],8)/127;u[_*2]=x(6,_)/65535,u[_*2+1]=x(8,_)/65535;const C=h[E],T=h[E+1],g=h[E+2],p=Lt.smoothstep(T,1.43,1.53),b=Lt.smoothstep(T,1.02,1.4);d[E+1]=.005*b,d[E+2]=.006*b*(1-p),m[E]=p*(.12*g-.0072*C),m[E+2]=p*(-.12*C-.0072*g)}const v=new Uint16Array(l);let w=0;for(let _=0;_<l;_++){if(w=w+o.getUint16(8+a*13+_*2,!0)&65535,w>=a)throw Error("NPC triangle outside vertex range");v[_]=w}c.setIndex(new De(v,1)),c.setAttribute("position",new De(h,3)),c.setAttribute("normal",new De(f,3)),c.setAttribute("uv",new De(u,2)),c.morphTargetsRelative=!0,c.morphAttributes.position=[new De(d,3),new De(m,3)];const S=await new Dh().loadAsync("data:image/webp;base64,"+e);S.colorSpace=Ve;const y=new Pe(c,new gn({map:S,side:n?Oe:zi,alphaTest:n?.42:0,roughness:.78,emissiveMap:S,emissive:7630968}));return y.receiveShadow=!0,y}function o_(n,t){const e=n.geometry.clone(),{position:i,uv:s,normal:r}=e.attributes,o=Lt.smoothstep;for(let a=0;a<i.count;a++){const l=i.getX(a),c=i.getY(a),h=i.getZ(a),f=o(c,1.485,1.545),u=Math.exp(-(((c-1.59)/.04)**2));i.setXYZ(a,l*(1+f*(.035+.09*u)),c-.012*f,h*(1-.052*f))}if(!t){let a=function(M,v,w){const S=u.length/3,y=24;v.forEach(([_,E,C,T,g],p)=>{for(let b=0;b<=y;b++){const A=b/y*Math.PI*2,U=Math.sin(A),P=Math.cos(A);if(u.push(M*E+T*U,_,C+g*P),m.push(U,0,P),d.push(w?.3+.04*U:.776+.02*U,w?.31+(_-l)*.8:.14+(_-.06)*.093),b<y&&p>0){const N=S+p*(y+1)+b;c.push(N-y-1,N-y,N,N-y,N+1,N)}}})};const l=.689,c=[],h=new Set,f=e.index.array;for(let M=0;M<f.length;M+=3){const v=[f[M],f[M+1],f[M+2]];if(v.every(w=>w<4500)){if(v.every(w=>i.getY(w)<.689))continue;for(const w of v)i.getY(w)<.689&&h.add(w)}c.push(...v)}for(const M of h)i.setY(M,.689);const u=Array.from(i.array),d=Array.from(s.array),m=Array.from(r.array),x=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const M of[-1,1])a(M,x,!1),a(M,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(c);for(const[M,v,w]of[["position",u,3],["uv",d,2],["normal",m,3]])e.setAttribute(M,new re(v,w));e.morphAttributes.position=e.morphAttributes.position.map(M=>{const v=new Float32Array(u.length);return v.set(M.array),new De(v,3)})}return new Pe(e,n.material)}function a_(n,t){const e=new gn({color:15316848,metalness:.35,roughness:.38}),i=new gn({color:1475718,roughness:.63}),s=new gn({color:3153434,roughness:.63}),r=new gn({color:1384748});function o(h,f,u,d,m,x){const M=new Pe(f,u);return M.position.set(d,m,x),h.add(M),M}o(n,new ii(.067,24,16),s,0,1.758,-.023).scale.set(1.06,.84,.96),o(n,new On(.048,.008,8,32),i,0,1.719,-.016).rotation.x=Math.PI/2;for(let h=0;h<6;h++){const f=o(n,new On(.059,.009,7,28),s,0,1.758,-.023);f.rotation.y=h*.53,f.scale.y=.84}for(const h of[-1,1])o(n,new On(.031,.0028,8,32),r,h*.037,1.619,.153).scale.y=.87,o(n,new $n(.004,.004,.137),e,h*.071,1.622,.089).rotation.y=-h*.15;o(n,new $n(.015,.003,.003),e,0,1.626,.155);const l=new Gs([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(h=>new L(...h)));o(t,new vs(l,48,.013,8),r,0,0,0);const c=o(t,new $n(.179,.143,.07),i,-.088,1.018,.146);o(c,new $n(.18,.066,.012),i,0,.033,.041),o(c,new $n(.033,.023,.012),e,0,.002,.052),c.rotation.z=.14}const _n=[];function l_(){const e=new Uint16Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=2*Math.PI*(r/256-.5),a=Math.PI*(s/128-.5),l=(d,m,x,M)=>Math.exp(-(((o-d)/x)**2+((a-m)/M)**2)),c=l(-2.7,.19,.13,.53)*6,h=l(.25,.27,.14,.46)*5,f=l(1.98,.52,.32,.15)*7+l(-.9,.65,.4,.1)*4,u=[f+c+.14*h,f*.89+c*.14+h*.73,f*.8+.4*c+h,1];for(let d=0;d<4;d++)e[(s*256+r)*4+d]=Bm.toHalfFloat(u[d])}const i=new Nr(e,256,128,Dn,Hs);return i.mapping=Ra,i.needsUpdate=!0,i}const so=Or?l_():null;async function ts(n,t=3,e=null){const[i,s,r]=(await da(n,t)).split("."),o=Uint8Array.from(atob(i),S=>S.charCodeAt(0)),a=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),l=await new Response(a).arrayBuffer(),[c,h]=new Uint32Array(l,0,2);if(c>65535||8+c*21+h*2!==l.byteLength)throw Error("Invalid FBX part "+n);const f=new Uint8Array(l,8),u=new Ie;let d=0;function m(S,y,_,E=1,C=!1){const T=new _(c*y);for(let g=0;g<y;g++){const p=d*c;for(let b=0;b<c;b++){let A=f[p+b];_===Float32Array&&(A+=256*f[p+c+b],S==="position"&&A>=32768&&(A-=65536)),T[b*y+g]=A/E}d+=_===Float32Array?2:1}u.setAttribute(S,new De(T,y,C))}m("position",3,Float32Array,16e3),m("uv",2,Float32Array,65535),m("normal",3,Int8Array,1,!0),m("skinIndex",4,Uint8Array),m("skinWeight",4,Uint8Array,1,!0),u.setIndex(new De(new Uint16Array(l.slice(8+c*21)),1));const x=async S=>{const y=await new Dh().loadAsync("data:image/webp;base64,"+S);return y.anisotropy=me?2:4,y};if(t==="harpy"){const[S,y]=await Promise.all([x(s),x(r)]);S.colorSpace=Ve;const _=new yi(u,new gn({map:S,normalMap:y,normalScale:new ht(.48,.48),side:Oe,roughness:.57,envMap:so,envMapIntensity:.54}));return _.name="harpy",_.receiveShadow=!0,_.frustumCulled=!1,_}if(t===9){const[S,y]=await Promise.all([x(s),x(r)]);S.colorSpace=y.colorSpace=Ve;const _={Skin:{map:e[0].material.map,normalMap:e[0].material.normalMap,normalScale:new ht(.5,.5)},Eyes:{map:e[1].material.map,roughness:.21},"Honey brown":{color:8737586},Ivory:{map:S,roughness:.39},Sand:{map:y,roughness:.72},Camel:{color:10844245,roughness:.32},Sash:{color:7357222},Brass:{color:16235878,metalness:.78,roughness:.23},Scarf:{color:15911835}};let E=0;const C=Td.groups.map(([g,p],b)=>(u.addGroup(E,p,b),E+=p,new gn({side:Oe,roughness:.55,envMap:so,envMapIntensity:.5,..._[g]})));if(E!==h)throw Error("Invalid Mira material groups");const T=new yi(u,C);return T.name="mira",T.receiveShadow=!0,T.frustumCulled=!1,T}const M=await x(n==="body"?await da(kh?"ultra":"skin"):s);M.colorSpace=Ve;const v=n==="body"?new _1({map:M,normalMap:await x(await da("normal")),normalScale:new ht(.85,.85),roughnessMap:await x(await da("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:so,envMapIntensity:.86,side:Oe}):new gn({map:M,roughness:n==="eyes"?.24:.76,side:Oe});r&&(v.normalMap=await x(r),v.normalScale.setScalar(.55)),(n==="eyes"||n==="hair")&&(v.envMap=so,v.envMapIntensity=n==="eyes"?1.1:.35,v.roughness=n==="eyes"?.16:.42),n==="hair"&&(v.alphaTest=.37,v.alphaToCoverage=!0),t!==3&&(v.envMap=so,v.envMapIntensity=.43,v.roughness=.52,n==="kai"||n==="lin"?ip(v,t===6):n==="brown"||n==="hazel"?v.roughness=.16:(v.alphaTest=.32,v.color.set(t===5?4731178:6564150)));const w=new yi(u,v);return w.name=n,w.receiveShadow=!0,w.frustumCulled=!1,w}function c_(n){return n.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",i=e?t.geometry.clone():t.geometry,s=t.material.clone();if(t.name==="hair"&&s.color.set(4597046),e){const o=i.attributes.position,a=new Float32Array(o.count),l=Lt.smoothstep;for(let c=0;c<o.count;c++){const h=Math.abs(o.getX(c)),f=o.getY(c),u=o.getZ(c),d=l(u,-.05,.09),m=1.334+d*(.076+.03*l(h,0,.078))-.075*l(h,.115,.18),x=Math.min(f-1.229,m-f,.184-h),M=Math.min(f-1.292,1.517-f,.013-Math.abs(h-.092-.019*l(f,1.32,1.5))),v=1.043+.033*l(h,.04,.175),w=.802+(.136+.044*d)*l(h,.032,.192),S=Math.min(v-f,f-w,.218-h);if(a[c]=Math.max(x,M,S),x>0&&u>.17){const y=l(x,0,.028);o.setZ(c,u+y*(.003-.84*Math.max(0,u-.246)))}f>1.505&&f<1.623&&o.setX(c,o.getX(c)*(1-.084*Math.sin((f-1.505)*Math.PI/.118)))}i.setAttribute("fabricDistance",new De(a,1)),s.color.set(16769743),s.customProgramCacheKey=()=>"mali-swimwear-v1",s.onBeforeCompile=c=>{c.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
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
     `)}}const r=new yi(i,s);return r.name=t.name,r.receiveShadow=!0,r.frustumCulled=!1,r})}const Di=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function ip(n,t){n.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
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
  `)}}function sp(n){const t=n.getAttribute("normal");n.deleteAttribute("normal"),n.computeVertexNormals();const e=n.getAttribute("normal"),i=new L;for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),i.lengthSq()<.5&&(i.fromBufferAttribute(t,s),i.lengthSq()<.5&&i.set(0,1,0),i.normalize(),e.setXYZ(s,i.x,i.y,i.z))}function rp(n){const e=new Uint8Array(262144);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(s*256+r)*4,a=(r*157+s*97+r*s*17)%113/113,l=n?(r+s)%8<4:(r>>2^s>>2)&1,c=n?r%64<3||s%64<3:(r+s)%128<3,h=Math.floor(180+l*38+a*30-(c?43:0));e[o]=e[o+1]=e[o+2]=h,e[o+3]=255}const i=new Nr(e,256,256);return i.wrapS=i.wrapT=Os,i.generateMipmaps=!0,i.minFilter=vi,i.magFilter=Ln,i.needsUpdate=!0,i}function h_(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Lt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=s.getZ(a);const f=r(c,1.535,1.58)*(1-r(c,1.595,1.67));if(l*=1+.135*f,h+=.008*f*r(h,.01,.06),t.name==="parted"){const u=r(c,1.71,1.8);c+=u*(.03+.012*Math.cos(72*l)),l+=.026*u,h+=.021*u}if(t.name==="kai"){const u=r(c,.89,1.04)*(1-r(c,1.43,1.52))*(1-r(Math.abs(l),.17,.24));l*=1+.115*u,h*=1+.15*u;const d=r(c,.095,.2)*(1-r(c,.73,.92));if(l+=(l-Math.sign(l)*.082)*d*.17,h*=1+.15*d,c<.15){const m=1-r(c,.085,.15);l+=(l-Math.sign(l)*.082)*m*.17,h*=1+m*.095,c+=.012*m*r(c,.014,.045)}}s.setXYZ(a,l,c,h)}if(sp(e),t.name==="parted"&&i.color.set(16768957),t.name==="kai"){i.color.set(16777215);const a=rp(!1);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"arin-woven-2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vCut;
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
    `)}}const o=new yi(e,i);return o.name="arin-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function f_(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Lt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=s.getZ(a);const f=r(c,1.46,1.52)*(1-r(c,1.53,1.59));if(l*=1+.09*f,h+=f*.006*r(h,-.04,.01),t.name==="longhair"){const u=r(c,1.64,1.735);l-=.022*u,c+=.018*u;const d=1-r(h,-.115,-.06);c+=d*.055*(1-r(c,1.49,1.64)),h-=.018*d}if(t.name==="lin"){const u=r(c,.96,1.09)*(1-r(c,1.4,1.49))*(1-r(Math.abs(l),.13,.21));l*=1+.105*u,h+=.12*u*(h+.065);const d=r(c,.085,.19)*(1-r(c,.68,.92));l+=(l-Math.sign(l)*.082)*.24*d,h+=(h+.05)*.25*d;const m=1-r(c,.06,.13);l+=(l-Math.sign(l)*.082)*.135*m,h+=.012*m*r(h,-.025,.05)}s.setXYZ(a,l,c,h)}if(sp(e),t.name==="longhair"&&i.color.set(16762018),t.name==="lin"){i.color.set(16777215);const a=rp(!0);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"nara-teal-twill-v2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vTailor;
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
    `)}}const o=new yi(e,i);return o.name="nara-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function Kn(n,t,e=!1,i=!1,s=null){const r=new ve,o=s?.profile??Fa[(s?.id??(i?4:e?3:t?2:1))-1];r.name=o.title,r.visible=!1,be.add(r);const a=[],l=new ve;r.add(l);const c=new jc,h=[];function f(T,g,p,b){const A=new jc;return A.position.set(g,p,b),T.add(A),A}const u=[c];for(const T of[-1,1]){const g=f(c,T*.09,.94,0),p=f(g,0,-.42,0),b=f(p,0,-.42,0),A=f(c,T*.156,1.406,0),U=f(A,T*.064,-.25,-.025);h.push({hip:g,knee:p,ankle:b,arm:A,elbow:U}),u.push(g,p,b,A,U)}let d;if(e){for(const[T,g]of[-1,1].entries()){const{hip:p,knee:b,ankle:A,arm:U,elbow:P}=h[T];if(s){p.position.set(g*.082,...s.hip),b.position.set(0,...s.knee),A.position.set(0,...s.foot),U.position.set(g*s.shoulder[0],s.shoulder[1],s.shoulder[2]),P.position.set(g*s.elbow[0],0,s.elbow[1]);continue}p.position.set(g*.055,.961,-.003),b.position.set(g*.061,-.46,.015),A.position.set(g*.011,-.395,-.019),U.position.set(g*.162,1.404,.02),P.position.set(g*.143,-.21,-.008)}d=f(c,0,...s?s.neck:[1.5,.008]),u.push(d)}function m(T){const g=T.geometry,p=g.attributes.position,b=new Uint16Array(p.count*4),A=new Float32Array(p.count*4),U=Lt.smoothstep;for(let N=0;N<p.count;N++){const O=p.getX(N),G=p.getY(N),k=4*N,Q=O<0?1:6,st=U(Math.abs(O),.149,.172)*U(G,t?.72:.65,t?.748:.72)*(1-U(G,1.32,1.47)),dt=(1-st)*(1-U(G,.83,1.03))*U(Math.abs(O),0,.05),It=1-U(G,.45,.58),qt=1-U(G,.065,.15),Xt=1-U(G,1.1,1.21);b[k+1]=Q,b[k+2]=Q+1,b[k+3]=Q+2,A[k]=1-dt,A[k+1]=dt*(1-It),A[k+2]=dt*(It-qt),A[k+3]=dt*qt,st>0&&(b[k+2]=Q+3,b[k+3]=Q+4,A[k]=1-st-dt,A[k+2]=st*(1-Xt),A[k+3]=st*Xt)}g.setAttribute("skinIndex",new De(b,4)),g.setAttribute("skinWeight",new De(A,4));const P=new yi(g,T.material);return P.add(c),P.bind(new La(u)),P.receiveShadow=!0,P.frustumCulled=!1,P}const x={phase:0,speed:0,pause:o.pause,goal:new L(o.goal[0],0,o.goal[1]),pace:1.04,blocked:0};function M(){const T=r.position,g=x.goal;do g.set((Math.random()-.5)*7.3,0,Lt.clamp(T.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(g.x-T.x,g.z-T.z)<4);x.pace=(t?.77:.86)+Math.random()*.4}function v(T,g,p=0){const b=s?.id===7?Lt.smoothstep(g,2.4,5):0,A=s?.id===7?1.48+.92*b:t?.99:1.08;x.phase=(x.phase+T/A)%1;const U=Lt.smoothstep(g,0,.79),P=Math.sin(x.phase*Math.PI*2),N=U*(.012+.037*(1-P*P));c.position.set(.021*P*U,-N,0);for(let O=0;O<2;O++){const{hip:G,knee:k,ankle:Q,arm:st,elbow:dt}=h[O],It=(x.phase+O*.5)%1,qt=Math.max(0,It*2-1),Xt=U*Math.min(.405,A*.25)*(It<.5?1-4*It:-Math.cos(Math.PI*qt)),jt=U*(.096+.085*b)*Math.sin(Math.PI*qt)**2,K=.84-N-jt,J=Math.acos(Math.min(1,Math.hypot(K,Xt)/.84));G.rotation.x=-Math.atan2(Xt,K)-J,k.rotation.x=2*J,Q.rotation.x=-G.rotation.x-k.rotation.x,st.rotation.x=Xt*.94,dt.rotation.x=-U*.13-Xt*.23-b*.55,p>0&&(G.rotation.x-=p*(O?.34:.67),k.rotation.x+=p*.8,st.rotation.x+=p*(O?-.4:.4))}l.position.copy(c.position)}function w(){c.position.set(0,0,0);for(const{hip:T,knee:g,ankle:p,arm:b,elbow:A}of h)T.rotation.x=-1.52,g.rotation.x=1.66,p.rotation.x=-.14,b.rotation.x=-.32,A.rotation.x=-.91}function S(T){if(!r.visible)return;const g=r.position,p=x,b=p.goal,A=b.x-g.x,U=b.z-g.z,P=Math.hypot(A,U);if(p.pause>0){p.pause-=T,p.pause<=0&&P<.35&&M(),v(0,0);return}if(P<.05){p.pause=1+Math.random()*3,p.speed=0,v(0,0);return}const N=$.x-g.x,O=$.z-g.z,G=(N*A+O*U)/P,k=(N*U-O*A)/P;let Q=Math.atan2(A,U);if(G>0&&G<1.75&&Math.abs(k)<.98){const J=Math.abs(g.x)>2.9?-Math.sign(g.x*U||1):k>=0?-1:1;Q+=J*1.29*(1-Math.abs(k))*(1-G/2.4)}for(const J of _n){if(J.resident===r)continue;const gt=J.resident.position,kt=gt.x-g.x,At=gt.z-g.z,se=(kt*A+At*U)/P,Ge=(kt*U-At*A)/P;se>0&&se<2&&Math.abs(Ge)<.94&&(Q+=(Ge>.04?-1:1)*1.38*(1-Math.abs(Ge))*(1-se/2.5))}const st=Q-r.rotation.y,dt=Math.atan2(Math.sin(st),Math.cos(st));r.rotation.y+=Lt.clamp(dt,-T*3.3,T*3.3);const It=Math.min(p.pace,P*2.6)*Math.max(0,Math.cos(dt));p.speed+=Lt.clamp(It-p.speed,-T*3,T*1.8);const qt=Lt.clamp(g.x+Math.sin(r.rotation.y)*T*p.speed,-3.88,3.88),Xt=Lt.clamp(g.z+Math.cos(r.rotation.y)*T*p.speed,-71,7);let jt=Math.hypot(qt-g.x,Xt-g.z);const K=Math.hypot(qt-$.x,Xt-$.z);K<.66&&K<Math.hypot(N,O)&&(jt=0);for(const J of _n){if(J.resident===r)continue;const gt=J.resident.position;Math.hypot(qt-gt.x,Xt-gt.z)<.76&&(jt=0)}jt>0&&g.set(qt,g.y,Xt),p.blocked=jt<T*.08?p.blocked+T:0,p.blocked>1.15&&(M(),p.blocked=0),v(jt,jt/Math.max(T,1e-4))}if(e){r.add(c),c.updateMatrixWorld(!0);const T=new La(u);for(const g of n)g.bind(T),r.add(g);for(const[g,p]of[-1,1].entries())if(s?.id!=="harpy"){if(s){h[g].arm.rotation.z=-p*(s.id===9?1.24:s.id===8?1.32:s.id===6?1.36:s.id===7?1.37:1.43),h[g].elbow.rotation.z=-p*.112;continue}h[g].arm.rotation.z=-p*.352,h[g].elbow.rotation.z=-p*.15}s?.id===8&&r.scale.set(1.035,.987,1.06),s?.id===7&&r.scale.set(1.055,1.032,1.055),i&&(r.scale.set(.965,.943,.97),x.pace=.94)}else{const T=m(n[0]);a.push(T,n[1]),r.add(T),l.add(n[1])}r.position.set(...o.spawn.slice(0,3)),r.rotation.y=o.spawn[3],r.visible=!0,zn.shadow.needsUpdate=!0;const y=Ce;Ce=r,gr(0,.009,0,.83,.62,.81),Ce=y;function _(T){if(e){s&&(T+=o.pause*2),i&&(T+=3.4),d.rotation.y=Math.sin(T*.67)*.16,d.rotation.x=Math.cos(T*1.52)*.024;return}t&&(T+=2.19);for(const g of a)g.morphTargetInfluences[0]=Math.sin(T*1.78)*.5+.5,g.morphTargetInfluences[1]=Math.sin(T*.64)*.65+.18*Math.sin(T*1.17)}const E=new ve;t&&(r.scale.set(.98,.916,.97),l.add(E),a_(E,l));const C=s?.id==="harpy"?[1.517,.088]:e?s?s.id===5?[1.645,.106]:[1.568,.063]:[1.616,.144]:[1.562,.15];return{resident:r,limbs:h,walker:l,lip:new L(0,...C),reach:g_(s?.id??(e?3:1)),stroll:x,animatedParts:a,roam:S,idleNPC:_,head:E,walkPose:v,sitPose:w,footShadow:r.children.find(T=>T.geometry===Gd)}}async function u_(){const n=await ts("harpy","harpy"),e=Kn([n],!1,!0,!1,{id:"harpy",profile:dh,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]});_n.push(e)}const ac=new WeakMap;function d_(n){if(n.index.count<4500)return n;if(ac.has(n))return ac.get(n);const{position:t,uv:e}=n.attributes,i=new Map,s=new Uint32Array(t.count),r=[];for(let l=0;l<t.count;l++){const c=t.getY(l)>1.48?.018:.034,h=Math.round(t.getX(l)/c)+128*Math.round(t.getZ(l)/c)+16384*Math.round(t.getY(l)/c);let f=i.get(h);f===void 0&&(i.set(h,l),f=l),s[l]=Math.abs(e.getX(l)-e.getX(f))+Math.abs(e.getY(l)-e.getY(f))<.072?f:l}const o=n.index.array;for(let l=0;l<o.length;l+=3){const c=s[o[l]],h=s[o[l+1]],f=s[o[l+2]];c!==h&&c!==f&&h!==f&&r.push(c,h,f)}const a=new Ie;for(const[l,c]of Object.entries(n.attributes))a.setAttribute(l,c);return a.setIndex(r),ac.set(n,a),a}function $i(n){const t=[],e=[16777215,16748203,8760063,14263039,16764816,9306111];function i(a,l,c,h,f){const d=_n[a].resident.children.filter(w=>w.isSkinnedMesh).map(w=>{const S=w.material.clone();if(S.onBeforeCompile=w.material.onBeforeCompile,S.customProgramCacheKey=w.material.customProgramCacheKey,/body|eye|kai|lin|hair/i.test(w.name)||S.color.multiply(new Ft(e[f%6])),(n.casino||n.lounge)&&a>=4){const _=h==="staff"||h==="dealer",E=n.lounge?h==="performer":h==="dancer",C=S.onBeforeCompile,T=S.customProgramCacheKey(),g=[".022,.04,.095",".123,.014,.033",".018,.014,.017",".7,.59,.41",".06,.23,.23",".23,.11,.32"][f%6];S.customProgramCacheKey=()=>T+(n.lounge?"-xs-":"-nova-")+(_?"vest":E?n.volt&&f===4?"red":"glitter":g),S.onBeforeCompile=function(p,b){C.call(this,p,b);const A=_?"(high>waist && (across>.205 || (high>1.25 && across<(high-1.25)*.31)) ? vec3(.91,.82,.7) : vec3(.017,.011,.02))":E?"vec3(.58,.008,.035)*(0.78+1.7*pow(abs(sin(278.*vGarment.x)*cos(311.*vGarment.y)),9.))":"high>waist?vec3("+g+"):vec3(.025,.021,.034)";p.fragmentShader=p.fragmentShader.replace("high>waist?topDye:shortsDye",A).replace("h>1.056?jacket:suit",E?"vec3(.65,.006,.038)*(0.88+2.1*pow(abs(sin(220.*vTailor.x)*cos(310.*vTailor.y)),8.))":"h>1.056?jacket:suit").replace("float hem=0.635;","float hem=0.105;"),n.lounge&&E&&(!n.volt||f===2)&&(p.fragmentShader=p.fragmentShader.replace("vec3(.58,.008,.035)","vec3(.75,.8,.92)"))},E&&/hair/i.test(w.name)&&S.color.set([3938322,2626596,2168865,10906696,4595481][f-1]),E&&(S.roughness=.32,S.metalness=.13)}else if(h==="dj"){const _=S.onBeforeCompile,E=S.customProgramCacheKey();S.customProgramCacheKey=()=>E+"-b1-shirt",S.onBeforeCompile=function(C,T){_.call(this,C,T),C.fragmentShader=C.fragmentShader.replace("vec3(0.012,0.044,0.14)","vec3(.012,.009,.016)")}}else!n.lounge&&!n.casino&&h==="dancer"&&S.emissive&&S.map&&(S.emissiveMap=S.map,S.emissive.set(10686520));const y=new yi(w.geometry,S);return y.name=w.name,y.frustumCulled=!1,y.userData.detail=w.geometry,y.userData.far=h==="dj"?w.geometry:d_(w.geometry),y}),m=a===4?Di[0]:a===5?Di[1]:a===6?{...Di[1],id:8}:null,x=Kn(d,!1,!0,a===3,m);n.lower.add(x.resident),x.resident.position.set(l,Se+(h==="dj"?.428:.023),-c);const M=f*2.39996;x.resident.scale.multiplyScalar(h==="dj"?f===1?.94:1:.98+.063*Math.sin(M));const v=h==="dj"?0:Math.PI+.52*Math.cos(M);x.resident.rotation.y=v,x.resident.name="B1 "+h+" "+f,t.push({n:x,x:l,d:c,yaw:v,phase:M,kind:h,variant:f,rest:x.limbs.map(w=>w.arm.rotation.z)})}if(n.lounge||n.yard||n.skyBar||n.beach){let a=function(h,f,u,d,m,x,M){i(h,f,u,x,M);const v=t[t.length-1],w=v.n;return v.yaw=m,(x==="performer"||x==="dj")&&w.resident.traverse(S=>{S.isSkinnedMesh&&S.layers.enable(n.skyBar?6:n.yard?5:n.volt?4:3)}),w.resident.position.y=d,w.resident.rotation.y=m,x==="seated"&&(w.resident.position.y+=.09-w.limbs[0].hip.position.y*w.resident.scale.y,w.sitPose(),w.footShadow&&(w.footShadow.visible=!1)),w};if(n.beach){a(4,7.87,28.72,1.14,0,"dj",2),a(4,7.02,16.8,.42,-Math.PI/2,"staff",3);for(const h of[16.61,20.81,23.69])a(h===20.81?4:5,-2.78,h+.43,.91,Math.PI/2,"seated",3);for(const h of[14.57,18.65])for(const f of[-1.22,-.14])a(f<-1?6:4,f,h,.94,h<16?Math.PI:0,"seated",h<16?1:2);for(let h=0;h<4;h++)for(let f=0;f<5;f++){const u=h*5+f;a([4,5,6,3,2][(u+h)%5],5.39+f*1.23+.16*Math.sin(u),22.55+h*1.31+.18*Math.cos(u),.54,Math.PI+1.52*Math.sin(u*4),"dancer",u)}for(let h=0;h<4;h++)a([4,6,5,3][h],[-1.73,-.5,.32,-2.41][h],h%2?30.7:25.96,.42,h%2?0:Math.PI,"volley",h);n.troupe=t;return}if(n.skyBar){const h=ps;a(4,0,43.17,h+.43,0,"dj",2),a(4,3.39,30.64,h+.01,-Math.PI/2,"staff",3);for(const f of[34.62,36.65])a(f<36?5:6,3.04,f+.4,h+.52,-Math.PI/2,"seated",4);for(let f=0;f<3;f++)for(let u=0;u<6;u++){const d=f*6+u;a([5,4,6,2,3][d%5],(u-2.5)*1.08+.13*Math.sin(d),38.56+f*1.29+.11*Math.cos(d),h+.43,Math.PI+1.62*Math.sin(d*5),"dancer",d)}for(let f=0;f<2;f++){const u=a(4+f,-2.84+f*1.24,32.58+f*.47,h-1.17,f?-1.95:1.19,"bather",f);u.footShadow&&(u.footShadow.visible=!1)}n.troupe=t;return}if(n.yard){a(4,0,27,.65,0,"dj",2),a(5,3.26,16,.45,-Math.PI/2,"staff",1);for(const h of[16.85,19.37])a(h<18?4:5,-3.13,h+.41,.99,Math.PI/2,"seated",3);for(let h=0;h<3;h++)for(let f=0;f<6;f++){const u=h*6+f;a([4,5,6,2,3][u%5],(f-2.5)*1.09+.15*Math.sin(u),22.7+h*1.13+.13*Math.cos(u),.66,Math.PI+1.58*Math.sin(u*3.4),"dancer",u)}for(let h=0;h<4;h++){const f=a([4,5,6,4][h],h%2?-.12:-1.51,15.85+h*.96,-.73,h%2?-1.1:1.51,"bather",h);f.footShadow&&(f.footShadow.visible=!1)}n.troupe=t;return}a(4,0,13.91,1.23,0,"dj",2);for(const h of[-1,1])a(5,h*(n.volt?.65:2.22),n.roundStage?.d??12.61,n.volt?.85:1.54,0,"performer",h+3);a(n.volt?4:5,-3.05,4.78,.45,Math.PI/2,"staff",3);const l=a(5,1.1,5,.45,0,"server",4);et(l.resident,Qt,Ke,0,1.12,.33).scale.set(.41,.014,.41);const c=Ao[12].group.clone();c.position.set(0,1.128,.33),l.resident.add(c);for(let h=0;h<3;h++)a(4+h,-1.54,3.06+h*2.08,1.29,-Math.PI/2,"seated",h),a(6-h,3.016,3.01+h*2.38,1.2,-Math.PI/2,"seated",h+3);if(n.volt){for(const h of[-1,1])for(let f=0;f<4;f++)for(let u=0;u<2;u++){const d=f*2+u+(h>0?8:0);a([4,6,3,5,2][d%5],h*(2.24+.85*u+.08*Math.sin(d)),8.98+f*.885+.09*Math.cos(d),.455,-h*1.5+.79*Math.sin(d*4),"dancer",d)}for(let h=0;h<2;h++)a([6,4][h],(h-.5)*3.28,11.77,.455,.65*Math.cos(h*4),"dancer",16+h)}else for(let h=0;h<4;h++)for(let f=0;f<7;f++){if(f===3&&h%2===0||f===6&&h===0)continue;const u=h*7+f;a([4,5,6,3,2][u%5],(f-3)*.94+.126*Math.sin(u*5),8.63+h*.91+.13*Math.cos(u*3),.455,Math.PI+1.74*Math.sin(u*7),"dancer",u)}n.troupe=t;return}if(n.casino){for(let a=0;a<5;a++){const l=Bn+(a-2)*1.048,c=bo-.77+.27*Math.abs(a-2);i(a%2?6:5,l,c,"dancer",a+1);const h=t[a];h.yaw=(a-2)*.19,h.n.resident.position.y=Se+1.41,h.n.resident.scale.setScalar(1+.025*Math.sin(a*7)),h.n.resident.traverse(f=>{f.isSkinnedMesh&&f.layers.enable(2)})}Cs.forEach(({x:a,d:l,kind:c,yaw:h},f)=>{if(me&&c==="seated"&&f%3===0)return;i(c==="dealer"||c==="staff"?4:[4,5,6,4,4,5,6][f%7],a,l,c,7+f);const d=t[t.length-1];d.yaw=h,(c==="seated"||c==="player")&&(d.n.resident.position.y=Se+(c==="player"?.615:Math.hypot(a-Bn,l-bo)<5?.81:.705)-d.n.limbs[0].hip.position.y*d.n.resident.scale.y+.09,d.n.sitPose(),d.n.footShadow&&(d.n.footShadow.visible=!1))}),n.troupe=t;return}if(n.velvet){i(5,-1.06,26,"performer",1),i(6,1.06,26,"performer",2),n.troupe=t;return}i(4,-.44,26.15,"dj",1),i(4,.44,26.14,"dj",2);const s=[5,4,6,3,4,5,6,4,5,2,6,4,5],r=me?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27],o=me?7:9;for(let a=0;a<o;a++)for(let l=0;l<r.length;l++){const c=a*r.length+l,h=17.87+a*(5.98/(o-1))+.11*Math.sin(c*2.47);!a&&r[l]>1.4||i(s[(c+4*a)%s.length],r[l]-(l===0?.17:0)+.085*Math.cos(c*1.84),h,"dancer",c+3)}n.troupe=t}function Ps(n,t,e){const i=n.lower.visible&&(n.lounge||n.yard||n.skyBar||n.beach||e.x>18),s=t*2*Math.PI*128/60;for(const{n:r,x:o,d:a,yaw:l,phase:c,kind:h,variant:f,rest:u}of n.troupe){const d=r.resident;if(d.visible=i,!i)continue;if(n.casino&&h!=="dancer"){const E=5+a-e.x,C=n.z+o-e.z;if(!hn&&E*Math.sin(xt.rotation.y)+C*Math.cos(xt.rotation.y)>3.6){d.visible=!1;continue}}const m=h==="dj",x=s+c,M=Math.sin(x*.5+c),v=.5+.5*Math.sin(x),w=r.limbs[0].hip.parent,S=h==="server"?2.16*Math.sin(t*.54):0,y=Math.hypot(e.x-n.side*(5+a+S),e.z-n.z-n.side*o);for(const E of d.children)E.isSkinnedMesh&&(E.geometry=!hn&&y<1.65?E.userData.detail:E.userData.far);if(h==="volley"){const E=Math.pow(Math.max(0,Math.cos(t*Math.PI/1.65+f*Math.PI)),f<2?10:3);d.visible=y>.5,d.position.y=.42+E*(f<2?.29:.024),d.rotation.y=l+.12*M,r.idleNPC(t+c);for(const{arm:C,elbow:T}of r.limbs)C.rotation.x=-.49-E*(f<2?2.42:.54),T.rotation.x=-.38;continue}if(h==="bather"){d.visible=y>.53,d.position.y=(n.skyBar?ps-1.17:-.73)+.025*M,d.rotation.y=l+.17*M,r.idleNPC(t+c);for(const{arm:E,elbow:C}of r.limbs)E.rotation.x=-.92+.14*M,C.rotation.x=-.57;continue}if(n.lounge&&h==="server"){d.position.z=-a-S,d.rotation.y=Math.PI/2+1.57*Math.tanh(5*Math.cos(t*.54)),d.visible=y>.55,r.walkPose(Math.abs(d.position.z-(r.lastZ??d.position.z)),1.17*Math.abs(Math.cos(t*.54))),r.lastZ=d.position.z;for(const{arm:E,elbow:C}of r.limbs)E.rotation.x=-.36,C.rotation.x=-1.19;continue}if(n.casino&&h!=="dancer"||(n.lounge||n.yard||n.skyBar||n.beach)&&(h==="staff"||h==="seated")){if(d.visible=y>.45,!d.visible)continue;const E=h==="staff"||h==="dealer";d.rotation.y=l+.058*M,r.idleNPC(t+c),w.rotation.z=.018*M;for(let C=0;C<2;C++){const{arm:T,elbow:g}=r.limbs[C];T.rotation.z=u[C]+(2*C-1)*.09,T.rotation.x=E?-.48+.33*Math.sin(t*1.6+c+C):-.22+.08*M,g.rotation.x=E?-.78+.24*M:-.74+.24*Math.cos(t+c+C)}continue}const _=m||hn?0:Math.sign(o-n.side*(e.z-n.z))*.43*(1-Lt.smoothstep(y,.18,.7));if(d.position.x=o+_,!hn&&!m&&Math.hypot(e.x-n.side*(5+a),e.z-n.z-n.side*d.position.x)<.36){d.visible=!1;continue}if(d.rotation.y=l+.17*M,n.casino||h==="performer"){const E=Lt.smoothstep((t+f*.56)%8,6.4,7.95);d.rotation.y+=2*Math.PI*E+.15*Math.sin(t*2.4)}w.position.set(.033*M,-(m?.016:.044)*v,0),w.rotation.z=.042*M,r.idleNPC(t+c);for(let E=0;E<2;E++){const{arm:C,elbow:T,hip:g,knee:p,ankle:b}=r.limbs[E],A=2*E-1,U=m?0:Lt.smoothstep(Math.sin(.164*x+A*2+c),-.22,.67),P=.08+(m?.1:.24)*v;g.rotation.x=-P+.043*M*A,p.rotation.x=P*2,b.rotation.x=-P,C.rotation.z=u[E]+A*(m?.04:.16+.13*U),C.rotation.x=m?-.59+.16*Math.sin(x*.43+A):-.17-U*2.36+.13*M*A,T.rotation.x=m?-.85+.21*Math.cos(x*.43+A):-.84+.51*U+.17*Math.cos(x+A)}}}const os=document.querySelector("#djView");let hn=!1;const Hu=new An;function fl(){!hn&&os.hidden||(hn?(xt.rotation.copy(Hu),xt.fov=70,xt.updateProjectionMatrix()):Hu.copy(xt.rotation),hn=!hn,os.textContent=hn?"Exit DJ view":"DJ view",os.blur())}os.onclick=fl;function p_(n){const t=zt[3],e=pn($.x,$.z),i=e?.casino&&$.x>32&&!ue&&Ro.hidden&&(lh.hidden||!!ne);os.hidden=!i&&($.x<22.1||e!==t),hn&&(n||os.hidden||Xe)&&fl();const s=i?hn?"Exit casino view":"Casino view":hn?"Exit DJ view":"DJ view";if(os.textContent!==s&&(os.textContent=s),!hn)return;if(Ht.resident.visible=!1,en.visible=!1,i){xt.fov=Math.max(55,2*Math.atan(.86/xt.aspect)*180/Math.PI),xt.updateProjectionMatrix(),xt.position.set(34.15,Se+2.48,e.z+Bn),xt.rotation.set(.012,-Math.PI/2,0,"YXZ");return}const r=Math.max(52,2*Math.atan(.73/xt.aspect)*180/Math.PI);xt.fov!==r&&(xt.fov=r,xt.updateProjectionMatrix()),xt.position.set(32.77,Se+2.55,t.z),xt.rotation.set(-.23,Math.PI/2,0,"YXZ")}const m_=Promise.all([...za.values(),...Id]).then(async()=>{Oa(92,"Preparing characters · "+Pd);const n=await Promise.all([Vu(0),Vu(1)]),t=n.map((a,l)=>o_(a,l===1));_n.push(Kn(n,!1),Kn(t,!0));const e=await Promise.all([ts("body"),ts("jean"),ts("shirt"),ts("eyes"),ts("hair")]);_n.push(Kn(e,!1,!0),Kn(c_(e),!1,!0,!0));let i,s,r;for(const a of Di){const l=await Promise.all(a.parts.map(c=>ts(c,a.id)));a.id===5&&(i=h_(l)),a.id===6&&(r=l,s=f_(l)),_n.push(Kn(l,!1,!0,!1,a))}Ht=Kn(i,!1,!0,!1,{...Di[0],id:7}),Y0(),_n.push(Kn(s,!1,!0,!1,{...Di[1],id:8}));const o=await ts("mira",9,r);_n.push(Kn([o],!1,!0,!1,{...Di[1],id:9})),await u_(),$i(zt[6]),typeof location<"u"&&location.hash==="#tide"&&($.set(-1,1.61,zt[6].z),xt.rotation.set(-.04,Math.PI/2,0,"YXZ"),Ht.resident.rotation.y=-Math.PI/2,Jn(0,0,0)),$i(zt[4]),typeof location<"u"&&location.hash==="#moon"&&($.set(-1,1.61,zt[4].z),xt.rotation.set(-.04,Math.PI/2,0,"YXZ"),Ht.resident.rotation.y=-Math.PI/2,Jn(0,0,0)),$i(zt[1]),typeof location<"u"&&location.hash==="#palm"&&($.set(1.05,1.61,zt[1].z),xt.rotation.set(-.04,-Math.PI/2,0,"YXZ"),Ht.resident.rotation.y=Math.PI/2,Jn(0,0,0)),$i(zt[0]),typeof location<"u"&&location.hash==="#volt"&&($.set(-1,1.61,zt[0].z),xt.rotation.set(-.02,Math.PI/2,0,"YXZ"),Ht.resident.rotation.y=-Math.PI/2,Jn(0,0,0)),$i(zt[2]),typeof location<"u"&&location.hash==="#xs"&&($.set(-1,1.61,zt[2].z),xt.rotation.set(-.02,Math.PI/2,0,"YXZ"),Ht.resident.rotation.y=-Math.PI/2,Jn(0,0,0)),$i(zt[3]),$i(zt[5]),$i(zt[7]),Wy(),Xy(),typeof location<"u"&&location.hash==="#lux"&&($.set(-1,1.61,Hi),xt.rotation.set(-.04,Math.PI/2,0,"YXZ"),Ht.resident.rotation.y=-Math.PI/2,Jn(0,0,0)),typeof location<"u"&&location.hash==="#spa"&&($.set(1.05,1.61,zt[19].z),xt.rotation.set(-.055,-Math.PI/2,0,"YXZ"),Ht.resident.rotation.y=Math.PI/2,Jn(0,0,0)),za.clear()});function g_(n){return n==="harpy"?new L(.069,-.264,-.024):n<=2?new L(.012,-.362,.152):n<=4?new L(.198,-.345,0):n===5?new L(.441,0,.061):new L(.36,0,.057)}const uh=1.55,Gu=.52;let Vs=null;function v_(n){if(!n.bag.length){n.bag=["hand","arm","shoulder"];for(let t=2;t>0;t--){const e=Math.floor(Math.random()*(t+1));[n.bag[t],n.bag[e]]=[n.bag[e],n.bag[t]]}n.bag[2]===n.spot&&([n.bag[0],n.bag[2]]=[n.bag[2],n.bag[0]])}n.spot=n.bag.pop(),n.from=n.to??0,n.to=n.spot==="hand"?1:n.spot==="arm"?.26+Math.random()*.24:0,n.start=n.tap,n.next=n.tap+2.1+Math.random()*.85}function Po(n,t,e,i){const s=n.limbs[0].arm.parent,r=n.limbs[0].hip.position.y;s.quaternion.setFromAxisAngle(t,e),s.position.set(0,-r,0).applyQuaternion(s.quaternion),s.position.y+=r-i;const o=Math.acos(Math.max(0,1-i/.91));for(const a of n.limbs)a.hip.quaternion.copy(s.quaternion).invert(),a.hip.rotateX(-o),a.knee.rotation.x=2*o,a.ankle.rotation.x=-o;n.walker.position.copy(s.position),n.walker.quaternion.copy(s.quaternion)}const Xa=new L(1,0,0);function op(n){n.leaning&&(Po(n.npc,Xa,0,0),Po(Ht,Xa,0,0),n.leaning=!1)}function x_(n,t){const e=n.npc.resident,i=Ht.resident,s=n.npc.lip,r=new L(.081*n.sign,1.635,.043);i.localToWorld(r);const o=e.position.clone().sub(r);o.y=0;const a=o.length();o.normalize().applyQuaternion(i.quaternion.clone().invert());const l=new L(o.z,0,-o.x),c=n.npc.limbs[0].hip.position.y,h=s.y-c,f=a-s.z*e.scale.z-.008,u=Math.min(.42,Math.max(0,f*.64)),d=(h*Math.sin(u)+s.z*Math.cos(u))*e.scale.z,m=new L(.081*n.sign,0,.043).dot(o);let x=Math.asin(Lt.clamp((a-d-.005)/.69,0,.58));for(let _=0;_<2;_++){const E=.665*Math.sin(x)+m*(1-Math.cos(x));x+=Lt.clamp((a-d-.005)/i.scale.x-E,-.035,.035)}const M=Math.atan2(r.x-e.position.x,r.z-e.position.z),v=Math.atan2(i.position.x-e.position.x,i.position.z-e.position.z),w=M-v;e.rotation.y=v+t*Math.atan2(Math.sin(w),Math.cos(w));const S=(c+h*Math.cos(u)-s.z*Math.sin(u))*e.scale.y,y=r.y-i.scale.y*(.665*(1-Math.cos(x))+m*Math.sin(x))-S;if(Po(n.npc,Xa,u*t,Math.max(0,-y)*t),Po(Ht,l,x*t,Lt.clamp(y/Ht.resident.scale.y,0,.23)*t),ne&&i.visible&&!fi){const _=Ht.limbs[0].arm.parent;i.worldToLocal(en.position),en.position.applyQuaternion(_.quaternion).add(_.position),i.localToWorld(en.position),en.quaternion.premultiply(i.quaternion.clone().invert()).premultiply(_.quaternion).premultiply(i.quaternion)}n.leaning=!0}function M_(n){n.tap>=n.next&&v_(n);const t=Ht.limbs[n.sign>0?1:0],e=t.arm.getWorldPosition(new L),i=t.elbow.getWorldPosition(new L),s=t.elbow.localToWorld(new L(.345*n.sign,0,.045)),r=Lt.smoothstep(n.tap-n.start,0,.72);let o=Lt.lerp(n.from,n.to,r);ne&&n.sign<0&&Mn&&(o=Math.min(o,.42));const a=o<.5?e.lerp(i,o*2):i.lerp(s,2*o-1),l=n.npc.resident.position.clone().sub(a);return l.y=0,a.addScaledVector(l.normalize(),.077-.038*o),a.y+=.035*(1-o),a}function Wu(n){n.limb.arm.quaternion.copy(n.restArm),n.limb.elbow.quaternion.copy(n.restElbow),n.npc.stroll.speed=0,n.npc.stroll.pause=.25,n.npc.stroll.blocked=0,n.npc.passed=n.tap>0&&Math.hypot($.x-n.npc.resident.position.x,$.z-n.npc.resident.position.z)<=uh,n.npc.retry=n.npc.passed?0:1.25,Vs=null}function y_(n){const e=n.resident.position.clone().sub(Ht.resident.position),i=new L(1,0,0).applyQuaternion(Ht.resident.quaternion),s=i.dot(e)>=0?1:-1,o=new L(-e.z,0,e.x).dot(i)*s>=0?1:-1,a=n.limbs[o===1?1:0],l=a.arm.quaternion.clone(),c=a.elbow.quaternion.clone(),h=n.reach.clone();h.x*=o,Vs={npc:n,limb:a,restArm:l,restElbow:c,side:o,sign:s,reach:h,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}}function __(n,t,e){const{npc:i,limb:s,restArm:r,restElbow:o,side:a,sign:l,reach:c}=n,h=i.resident,f=h.position,{arm:u,elbow:d}=s,m=$.x-f.x,x=$.z-f.z,M=Math.hypot(m,x);if(op(n),n.age+=t,!n.withdraw&&(!e||M>1.92||!n.tap&&n.age>4||n.tap&&(M>.79||Math.hypot($.x-n.anchor.x,$.z-n.anchor.z)>.018))&&(n.withdraw=1),n.withdraw){const k=1-Math.exp(-18*t);u.quaternion.slerp(r,k),d.quaternion.slerp(o,k),n.withdraw+=t,n.withdraw>=1.27&&Wu(n);return}const v=Math.atan2(m,x)-h.rotation.y,w=Math.atan2(Math.sin(v),Math.cos(v));if(h.rotation.y+=Lt.clamp(w,-t*5,t*5),!n.tap){const k=Math.min(Math.max(0,M-.66),t*.94*Math.max(0,Math.cos(w))),Q=l*(-m*Math.cos(Ht.resident.rotation.y)+x*Math.sin(Ht.resident.rotation.y)),st=Q<.54&&M<1.28&&Math.abs(w)<.42,dt=st?Math.min(k,.36*t):k,It=st?Math.min(.72*t,.55-Q)*a:0,qt=f.x+(m*dt+x*It)/(M||1),Xt=f.z+(x*dt-m*It)/(M||1);if((k>0||It)&&(Math.abs(qt)>3.88||Xt>7||Xt<-71||_n.some(K=>{const J=K.resident.position;return K!==i&&Math.hypot(J.x-qt,J.z-Xt)<.76}))){Wu(n);return}f.set(qt,f.y,Xt);const jt=Math.hypot(dt,It);if(i.walkPose(jt,jt/Math.max(t,.001)),st||M>.674||Math.abs(w)>.12)return;n.anchor=$.clone(),i.walkPose(0,0),r.copy(u.quaternion),o.copy(d.quaternion)}n.tap+=t,n.tap>=Gu+10.1&&n.kiss<2.25&&(n.kiss||!Mn)&&(n.kiss+=t);const S=Lt.smoothstep(n.kiss,0,.85)*(1-Lt.smoothstep(n.kiss,1.35,2.2)),y=M_(n);h.worldToLocal(y);const _=y.sub(u.position),E=d.position.length(),C=c.length(),T=Math.sqrt(Math.max(0,(E+C-.006)**2-_.x**2-_.z**2)),g=Lt.clamp(-_.y-T,0,.195);S>0?x_(n,S):g>0&&(Po(i,Xa,0,g),n.leaning=!0,_.y+=g);const p=_.length();_.normalize();const b=Math.min(E+C-.002,Math.max(.16,p)),A=(b*b+E*E-C*C)/(2*b),U=new L(a*.68,-1,0);U.addScaledVector(_,-U.dot(_)).normalize(),U.multiplyScalar(Math.sqrt(Math.max(0,E*E-A*A))).addScaledVector(_,A);const P=new fs().setFromUnitVectors(d.position.clone().normalize(),U.clone().normalize()),N=_.multiplyScalar(b).sub(U).normalize().applyQuaternion(P.clone().invert()),O=new fs().setFromUnitVectors(c.clone().normalize(),N),G=Lt.smoothstep(n.tap,.07,Gu)*(1-.98*S);u.quaternion.copy(r).slerp(P,G),d.quaternion.copy(o).slerp(O,G)}function S_(n){const t=$.z<7.5&&ti&&!!Ht&&!Je&&!ue&&!Xe&&!Nn&&Math.abs($.x)<4.12;let e=null,i=uh;for(const s of _n){const r=s.resident.position,o=Math.hypot($.x-r.x,$.z-r.z);if(o>uh&&(s.passed=!1,s.retry=0),s.retry>0){s.retry-=n;continue}!t||Vs||s.passed||!s.resident.visible||o>i||(e=s,i=o)}return e&&y_(e),t}function b_(n,t){const e=S_(n);for(const i of _n)Vs?.npc===i?__(Vs,n,e):i.roam(n),i.idleNPC(t),i.animatedParts.length&&(i.head.rotation.y=.12*i.animatedParts[1].morphTargetInfluences[1],i.head.position.y=.005*i.animatedParts[1].morphTargetInfluences[0])}function ja(n,t){return n>18&&n<25&&t>2&&t<4.4}function qu(n,t){if(Va(n,t)!==Va($.x,$.z)&&(n<-33.12||t<-11.31||t>-8.68)||ja(n,t)!==ja($.x,$.z)&&(n>18.12||t<2.31||t>4.09))return!1;for(const{resident:e}of _n)if(Math.hypot(n-e.position.x,t-e.position.z)<.49)return!1;return ao(n,t)}function ao(n,t){if(Kh()||pn(n,t)===zt[8]&&n<-13.55)return eh(t-Hi,-n-5);if(ks(n,t))return Vy(al-t,n-kr);if(t>7.5||t<-71.5)return!1;const e=pn(n,t);if(!e)return!0;const i=Math.abs(n)-5,s=e.side*(t-e.z);return i<-.46?!0:e.underground&&i>8.55?e.casino?Yd(s,i):e.velvet?ny(s,i):Gh(s,i):e.beach&&i>8.55?i<9.45?s>1.68&&s<3.28:i>34.1||s<-3.52||s>(i<12.72?3.52:11.5)?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l):e.skyBar&&i>8.55?i<26?s>1.72&&s<3.24:i>41.56||Math.abs(s)>3.54||i<26.23&&s<1.72?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l):e.yard&&i>8.55?i<9.45?s>1.68&&s<3.28:i>25.46||Math.abs(s)>3.49?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l):e.roundStage&&Math.hypot(s,i-e.roundStage.d)<e.roundStage.r+.26||e.lounge&&i<.56&&Math.abs(s)>1.53||i>(e.lounge?12:8.58)||Math.abs(s)>3.52?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l)}let Ct=0;function A_(n){Ct+=n;const t=$,e=ue||cn||!di.hidden?0:n*(tf!==-1||Ui.has("ShiftLeft")||Ui.has("ShiftRight")?5:2.4),i=Math.ceil(e/.09)||1;for(let S=0;S<i;S++){const y=t.x+go.x*e/i,_=t.z+go.z*e/i;qu(y,t.z)&&(t.x=y),qu(t.x,_)&&(t.z=_)}for(const S of zt){const y=Math.abs(t.z-S.z)<85&&(Math.abs(t.x)<6.5||S.side===Math.sign(t.x)||Math.abs(t.z-S.z)<26);S.stock.visible=Math.abs(t.z-S.z)<18,S.front.visible=S.instances.visible=y}const s=pn(t.x,t.z),r=Math.abs(t.x)-5,o=s?.lounge&&r>1.4&&r<8.6?.17*Lt.smoothstep(s.z-t.z,1.25,1.55):0,a=s?.yard?ja(t.x,t.z)?-1.17*Lt.clamp((r-13)/1.8,0,1):.21*Lt.smoothstep(r,21.75,22.25):0,c=(s?.beach&&r>12.4?r>21.86&&r<29.32&&s.z-t.z>4.5&&s.z-t.z<11.24?.09:r<30.8&&Math.abs(s.z-t.z-2.63)<.83?0:-.032:0)+a+o+.19*Lt.smoothstep(r,-.7,-.24)+(s?.club?.25*Lt.smoothstep(r,-.09,.95):0),h=s?.underground&&r>8.55;ue||(_i()?t.y=1.61+_0(t.z-Hi,r):s?.skyBar&&r>8.55?t.y=1.61+Zd(t.x,t.z):ks(t.x,t.z)?t.y=1.61+v0(t.x-kr):h?t.y=1.61+(s.casino&&r>=17?Se:Ba(r)):t.y=Lt.damp(t.y,1.61+c,13,n));for(const S of[zt[0],zt[2]])S.lower.visible=s===S||Math.abs(t.z-S.z)<5.5&&t.x>=-5&&t.x<4,S.mirror.visible=s===S&&r>0,S.lower.visible&&(S.ball&&(S.ball.rotation.y=Ct*.63),S.beams.forEach((y,_)=>{y.rotation.z=(_%2?-1:1)*(.54+.24*Math.sin(Ct*1.5+_*.76)),y.rotation.x=.35*Math.sin(Ct*1.1+_)}),Ps(S,Ct,t));const f=zt[4],u=zt[6];u.lower.visible=s===u&&r>3,u.skyline.visible=u.surf.visible=u.lower.visible,u.lower.visible&&ly(u,Ct),Ps(u,Ct,t);const d=Math.hypot(r-28,u.z-t.z-7.87);$h(s===u?.67*(1-Lt.smoothstep(d,2,22)):s===f?Lt.smoothstep(r,10,26)*(.22+.43*Lt.smoothstep(r,26,42)):0),f.horizon.visible=f.bay.visible=s===f&&r>10,f.lower.visible=s===f&&r>19,f.seaMirror.visible=s===f&&r>22,f.lower.visible&&(f.tide.value=Ct*1.75,f.wave.offset.set(.032*Math.sin(Ct),Ct*.024),f.spots.forEach((S,y)=>{S.rotation.x=-.96+.24*Math.sin(Ct+y),S.rotation.z=.48*Math.sin(Ct*1.4+y)}),Ps(f,Ct,t));const m=zt[1];m.lower.visible=s===m&&r>3,m.waterMirror.visible=s===m&&r>8.2,m.lower.visible&&(hy(m,Ct),Ps(m,Ct,t));const x=zt[3];x.lower.visible=s===x&&r>0,x.lower.visible&&x.beams.forEach((S,y)=>{S.rotation.x=.11+.16*Math.sin(Ct*.87+y*.73),S.rotation.z=(y<8?-.184*(y-3.5):-.48*(y-9.5))+.14*Math.sin(Ct*1.23+y*.47)}),Ps(x,Ct,t),zt[5].lower.visible=s===zt[5]&&r>0,sy(zt[5],Ct),zt[7].lower.visible=s===zt[7]&&r>0,Ps(zt[7],Ct,t);const M=ke<0&&of();Ro.hidden=!M,M&&(Ro.textContent="Play "+M.name+(me?"":" [P]"));const v=s&&r>0,w=s===zt[8]&&v?"LUX  /  ROYAL SPA ↑ BACK RIGHT":s===u&&v?r<9?"TIDE  /  BEACH ↗ BACK RIGHT":"TIDE  /  BEACH CLUB":s===f&&v?r<9?"MOON  /  ROOFTOP ↗ BACK RIGHT":r<25.7?"MOON  /  SKY BAR STAIRS":Va(t.x,t.z)?"MOON  /  POOL • EXIT VIA STEPS":"MOON  /  ROOFTOP SKY BAR":s===m&&v?r<9?"PALM  /  POOL PARTY ↗ BACK RIGHT":ja(t.x,t.z)?"PALM  /  POOL • EXIT VIA STEPS":"PALM  /  BACKYARD POOL CLUB":s===zt[19]&&v?"GLOW  /  BAAN MALI ↑ BACK RIGHT":s?.casino&&v?h?r<16.6?"NOVA  /  CASINO STAIRS":"NOVA  /  CASINO   •   ROUND BAR":"NOVA  /  CASINO → BACK RIGHT":s?.velvet&&v?h?r<16.6?"VELVET  /  B1 STAIRS":"VELVET  /  LIVE STAGE":"VELVET  /  B1 → BACK RIGHT":h?r<16.6?"WOOD BALL  /  B1 STAIRS":"WOOD BALL  /  UNDERGROUND PARTY":s?.underground&&v?"WOOD BALL  /  B1 → BACK RIGHT":v?s.name+"  /  "+(s.club?"DJ CLUB":s.pool?"SNOOKER LOUNGE":"SPORTS BAR"):"";if(ms.textContent!==w&&(ms.textContent=w),Q3(t,s,r),zy(t,Ct),fe.intensity=v?Math.min(1,r/3)*9:0,v&&(fe.position.set(s.side*9.3,2.8,s.z+(s.club?Math.cos(Ct*.93)*.86:0)),fe.color.set(s.club?s.color:16764315)),s===u&&r>8&&(fe.position.set(-21.61,1.27,u.z+.52),fe.color.set(16742690),fe.intensity=9+1.44*Math.sin(Ct*11)+.87*Math.cos(Ct*19),Nt.position.set(-32.31,5.31,u.z-7.8),Nt.target.position.set(-29.7,.5,u.z-7.82+1.66*Math.sin(Ct)),Nt.color.set(16768930),Nt.intensity=34,ci.forEach((S,y)=>{S.position.set(-5-[16.54,22.5,25.96,26.45][y],3,u.z-[6.1,-1.66,5.14,9.93][y]),S.color.set([16756836,16764800,1245169,16729654][y]),S.intensity=[14,10,15,14][y]})),s===f&&r>8){const S=ps;fe.position.set(-35.46,S+2.18,f.z-2.37),fe.color.set(16763024),Nt.position.set(-44.9,S+4.6,f.z),Nt.target.position.set(-46.14,S+.57,f.z+1.41*Math.sin(Ct)),Nt.color.set(16772310),Nt.intensity=32,ci.forEach((y,_)=>{y.position.set(-5-[30.58,35.5,39.16,41.58][_],S+[.82,2.32,2.47,2.91][_],f.z+[2,-2.03,2.15,-1.87][_]),y.color.set([2146303,16760187,4946687,11556351][_]),y.intensity=[6,8,14,11][_]}),r<26&&(fe.position.set(t.x,t.y+1,t.z),fe.intensity=5)}if(s===m&&r>8&&(fe.position.set(21,2.8,6.34),fe.color.set(16761200),Nt.position.set(28.7,4.91,4),Nt.target.position.set(29.6,.7,4+Math.sin(Ct)*1.86),Nt.color.set(16768445),Nt.intensity=33,ci.forEach((S,y)=>{S.position.set(18.5+3.82*y,y<2?1.4:3.24,4+[-1.38,-.51,-2.67,1.46][y]),S.color.set([4915183,1302527,16757075,9653247][y]),S.intensity=y<2?5:14})),s?.volt&&v&&(fe.position.set(-9.6,2.74,s.z+2),fe.color.set(16763790),Nt.position.set(-12.65,4.72,s.z),Nt.target.position.set(-15.36,1.53,s.z+.53*Math.sin(Ct)),Nt.color.set(16772325),Nt.intensity=31,ci.forEach((S,y)=>{S.position.set(y<2?-14.77:y===2?-10:-17.1,y<2?2.9:3.2,s.z+[2.43,-2.43,-2.3,0][y]),S.color.set(y===2?16755833:y===3?16768967:16716329),S.intensity=y<2?13+3*Math.sin(Ct*5+y):8})),s===zt[2]&&v){const S=s;fe.position.set(-10,2.73,S.z+1.68),fe.color.set(16763783),Nt.position.set(-15,4.75,S.z),Nt.target.position.set(-17.5,1.45,S.z+1.1*Math.sin(Ct)),Nt.color.set(16772576),Nt.intensity=35,ci.forEach((y,_)=>{y.position.set(-14.45-2.9*(_>>1),3.63,S.z+(_%2?-2.1:2.1)),y.color.set(_%2?10046207:2612991),y.intensity=10+3*Math.sin(Ct*6+_)})}if(h){const S=r>16.55;fe.position.set(t.x,t.y+1.01,t.z),fe.color.set(S?16725622:16765357),fe.intensity=S?20:8,Nt.intensity=S?65+9*Math.sin(Ct*13.4):0,S&&s.casino?(fe.color.set(16769202),fe.intensity=5,ci.forEach((y,_)=>{const E=_*Math.PI/2+Ct*.19;y.position.set(45+2.6*Math.cos(E),Se+3.96,s.z+Bn+2.6*Math.sin(E)),y.color.set([16746666,11314175,16763794,16768681][_]),y.intensity=17}),Nt.position.set(42.2,1.11,s.z+Bn),Nt.target.position.set(45,Se+1.35,s.z+Bn+.6*Math.cos(Ct)),Nt.color.set(16772047),Nt.intensity=27,Nt.shadow.needsUpdate=!me):S&&s.velvet?(fe.color.set(16768693),fe.intensity=6,ci.forEach((y,_)=>{y.position.set(_<2?24.5+_*3:30.37,Se+2.75,s.z+[-1.8,1.4,-1.22,1.22][_]),y.color.set([16755529,16772558,16728679,8490239][_]),y.intensity=_<2?13:9+2*Math.sin(Ct*1.82+_)}),Nt.position.set(29,.19,s.z),Nt.target.position.set(31,Se+.65,s.z+.82*Math.sin(Ct)),Nt.color.set(16768959),Nt.intensity=28,Nt.shadow.needsUpdate=!me):S&&(hn&&fe.position.set(27,Se+2.93,s.z),ci.forEach((y,_)=>{y.position.set(_<2?25.3:28.8,Se+2.63,s.z+(_%2?1.67:-1.67)),y.color.set([16711745,16717641,16713266,6638335][_]),y.intensity=18+4*Math.sin(Ct*6.7+_)}),Nt.position.set(29.9,.22,s.z),Nt.target.position.set(27.6+1.6*Math.sin(Ct),Se,s.z+2.2*Math.sin(Ct*1.3)),Nt.color.set(16716890),Nt.shadow.needsUpdate=!me)}for(const{tile:S,venue:y}of qd){const _=1.65+.27*Math.sin(Ct*2.2+y.z);S.material.color.setRGB(_,_,_)}}const w_=new L1,go=new L;m_.then(async()=>{Oa(96,"Preparing lights and reflections"),await new Promise(n=>requestAnimationFrame(()=>n())),await rn.compileAsync?.(be,xt),rn.render(be,xt),Oa(100,"Ready"),requestAnimationFrame(()=>{L3.remove(),ri(),ti=!0,rn.setAnimationLoop(E_)})}).catch(n=>{console.error(n),Cd.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function E_(){const n=Math.min(w_.getDelta(),.06);if(Je){e_(n);return}if(ke>=0){Ct+=n,Ps(zt[7],Ct,$),rn.render(be,xt);return}go.set(Ns.x+Number(Ui.has("KeyD"))-Number(Ui.has("KeyA")),0,Ns.y+Number(Ui.has("KeyS"))-Number(Ui.has("KeyW"))),go.clampLength(0,1).applyAxisAngle(xt.up,xt.rotation.y);const t=$.x,e=$.z;A_(n),Jn(n,$.x-t,$.z-e),G0(n),W0(),b_(n,Ct),p_(go.lengthSq()>.001),cn||wa(),Yy(),Io.position.copy(xt.position),Hd.uniforms.seconds.value=Ct,rn.render(be,xt)}
