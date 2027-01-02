(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const np="harpy",ip="HARPY",sp=[1.52,.009,.78,-.42],rp=[2.18,-8.25],op=5,ap={harpy:[["assets/aa38a955-543f-468d-85a6-46c63e0085d9/4b3b807e-6440-4df5-9d62-0db2326f0550.bin",7e5,"1f08f6c5935d"],["assets/aa38a955-543f-468d-85a6-46c63e0085d9/d75c22a7-eb91-4a0f-97a5-102cb04d2010.bin",392274,"019946ea4f8f"]]},rh={id:np,title:ip,spawn:sp,goal:rp,pause:op,parts:ap};const oh="180",lp=0,sf=1,cp=2,zu=1,Bu=2,Ai=3,Ui=0,xn=1,Ne=2,$i=0,Es=1,Mn=2,rf=3,of=4,hp=5,bs=100,fp=101,up=102,dp=103,pp=104,mp=200,gp=201,vp=202,xp=203,ic=204,sc=205,Mp=206,yp=207,_p=208,Sp=209,bp=210,Ap=211,wp=212,Ep=213,Tp=214,rc=0,oc=1,ac=2,vr=3,lc=4,cc=5,hc=6,fc=7,Wa=0,Rp=1,qa=2,ts=0,Cp=1,ku=2,Pp=3,Ip=4,Up=5,Lp=6,Dp=7,af="attached",Np="detached",Vu=300,xr=301,Mr=302,Aa=303,uc=304,Xa=306,Is=1e3,ws=1001,wa=1002,In=1003,Fp=1004,Uo=1005,Rn=1006,hl=1007,di=1008,dn=1009,Hu=1010,Gu=1011,fo=1012,ah=1013,Us=1014,oi=1015,zs=1016,lh=1017,ch=1018,uo=1020,Wu=35902,qu=35899,Xu=1021,ju=1022,Cn=1023,po=1026,mo=1027,hh=1028,fh=1029,Ku=1030,uh=1031,dh=1033,fa=33776,ua=33777,da=33778,pa=33779,dc=35840,pc=35841,mc=35842,gc=35843,vc=36196,xc=37492,Mc=37496,yc=37808,_c=37809,Sc=37810,bc=37811,Ac=37812,wc=37813,Ec=37814,Tc=37815,Rc=37816,Cc=37817,Pc=37818,Ic=37819,Uc=37820,Lc=37821,Dc=36492,Nc=36494,Fc=36495,Oc=36283,zc=36284,Bc=36285,kc=36286,Op=3200,zp=3201,ja=0,Bp=1,Ki="",Ve="srgb",yr="srgb-linear",Ea="linear",ge="srgb",Hs=7680,lf=519,kp=512,Vp=513,Hp=514,Yu=515,Gp=516,Wp=517,qp=518,Xp=519,Vc=35044,cf="300 es",pi=2e3,Ta=2001;class Rr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hf=1234567;const io=Math.PI/180,_r=180/Math.PI;function mi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function ph(n,t){return(n%t+t)%t}function jp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Kp(n,t,e){return n!==t?(e-n)/(t-n):0}function so(n,t,e){return(1-e)*n+e*t}function Yp(n,t,e,i){return so(n,t,1-Math.exp(-e*i))}function Jp(n,t=1){return t-Math.abs(ph(n,t*2)-t)}function Zp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Qp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $p(n,t){return n+Math.floor(Math.random()*(t-n+1))}function tm(n,t){return n+Math.random()*(t-n)}function em(n){return n*(.5-Math.random())}function nm(n){n!==void 0&&(hf=n);let t=hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function im(n){return n*io}function sm(n){return n*_r}function rm(n){return(n&n-1)===0&&n!==0}function om(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function am(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lm(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),f=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),v=o((i-t)/2);switch(s){case"XYX":n.set(a*f,c*h,c*u,a*l);break;case"YZY":n.set(c*u,a*f,c*h,a*l);break;case"ZXZ":n.set(c*h,c*u,a*f,a*l);break;case"XZX":n.set(a*f,c*v,c*d,a*l);break;case"YXY":n.set(c*d,a*f,c*v,a*l);break;case"ZYZ":n.set(c*v,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Nt={DEG2RAD:io,RAD2DEG:_r,generateUUID:mi,clamp:Zt,euclideanModulo:ph,mapLinear:jp,inverseLerp:Kp,lerp:so,damp:Yp,pingpong:Jp,smoothstep:Zp,smootherstep:Qp,randInt:$p,randFloat:tm,randFloatSpread:em,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:om,floorPowerOfTwo:am,setQuaternionFromProperEuler:lm,normalize:ue,denormalize:si};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class is{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3];const u=r[o+0],d=r[o+1],v=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=v,t[e+3]=x;return}if(h!==x||c!==u||l!==d||f!==v){let M=1-a;const g=c*u+l*d+f*v+h*x,A=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const w=Math.sqrt(_),E=Math.atan2(w,g*A);M=Math.sin(M*E)/w,a=Math.sin(a*E)/w}const y=a*A;if(c=c*M+u*y,l=l*M+d*y,f=f*M+v*y,h=h*M+x*y,M===1-a){const w=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=w,l*=w,f*=w,h*=w}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+f*h+c*d-l*u,t[e+1]=c*v+f*u+l*h-a*d,t[e+2]=l*v+f*d+a*u-c*h,t[e+3]=f*v-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),u=c(i/2),d=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*v,this._y=l*d*h-u*f*v,this._z=l*f*v+u*d*h,this._w=l*f*h-u*d*v;break;case"YXZ":this._x=u*f*h+l*d*v,this._y=l*d*h-u*f*v,this._z=l*f*v-u*d*h,this._w=l*f*h+u*d*v;break;case"ZXY":this._x=u*f*h-l*d*v,this._y=l*d*h+u*f*v,this._z=l*f*v+u*d*h,this._w=l*f*h-u*d*v;break;case"ZYX":this._x=u*f*h-l*d*v,this._y=l*d*h+u*f*v,this._z=l*f*v-u*d*h,this._w=l*f*h+u*d*v;break;case"YZX":this._x=u*f*h+l*d*v,this._y=l*d*h+u*f*v,this._z=l*f*v-u*d*h,this._w=l*f*h-u*d*v;break;case"XZY":this._x=u*f*h-l*d*v,this._y=l*d*h-u*f*v,this._z=l*f*v+u*d*h,this._w=l*f*h+u*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ff.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fl=new L,ff=new is;class Jt{constructor(t,e,i,s,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],v=i[8],x=s[0],M=s[3],g=s[6],A=s[1],_=s[4],y=s[7],w=s[2],E=s[5],I=s[8];return r[0]=o*x+a*A+c*w,r[3]=o*M+a*_+c*E,r[6]=o*g+a*y+c*I,r[1]=l*x+f*A+h*w,r[4]=l*M+f*_+h*E,r[7]=l*g+f*y+h*I,r[2]=u*x+d*A+v*w,r[5]=u*M+d*_+v*E,r[8]=u*g+d*y+v*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,v=e*h+i*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=h*x,t[1]=(s*l-f*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ul.makeScale(t,e)),this}rotate(t){return this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ul=new Jt;function Ju(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){const n=go("canvas");return n.style.display="block",n}const uf={};function vo(n){n in uf||(uf[n]=!0,console.warn(n))}function hm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const df=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fm(){const n={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yr]:{primaries:t,whitePoint:i,transfer:Ea,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}const le=fm();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gs;class um{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gs===void 0&&(Gs=go("canvas")),Gs.width=t.width,Gs.height=t.height;const s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=go("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dm=0;class mh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dl(s[o].image)):r.push(dl(s[o]))}else r=dl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?um.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pm=0;const pl=new L;class nn extends Rr{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,i=ws,s=ws,r=Rn,o=di,a=Cn,c=dn,l=nn.DEFAULT_ANISOTROPY,f=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=mi(),this.name="",this.source=new mh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Vu;nn.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,i=0,s=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],v=c[9],x=c[2],M=c[6],g=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(v-M)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(v+M)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,y=(d+1)/2,w=(g+1)/2,E=(f+u)/4,I=(h+x)/4,R=(v+M)/4;return _>y&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=I/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=I/r,s=R/r),this.set(i,s,r,e),this}let A=Math.sqrt((M-v)*(M-v)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(A)<.001&&(A=1),this.x=(M-v)/A,this.y=(h-x)/A,this.z=(u-f)/A,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mm extends Rr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new nn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new mh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends mm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Zu extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gm extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Do.subVectors(this.max,Fr),Ws.subVectors(t.a,Fr),qs.subVectors(t.b,Fr),Xs.subVectors(t.c,Fr),zi.subVectors(qs,Ws),Bi.subVectors(Xs,qs),fs.subVectors(Ws,Xs);let e=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-fs.z,fs.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,fs.z,0,-fs.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-fs.y,fs.x,0];return!ml(e,Ws,qs,Xs,Do)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,Ws,qs,Xs,Do))?!1:(No.crossVectors(zi,Bi),e=[No.x,No.y,No.z],ml(e,Ws,qs,Xs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Mi=[new L,new L,new L,new L,new L,new L,new L,new L],$n=new L,Lo=new as,Ws=new L,qs=new L,Xs=new L,zi=new L,Bi=new L,fs=new L,Fr=new L,Do=new L,No=new L,us=new L;function ml(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){us.fromArray(n,r);const a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=t.dot(us),l=e.dot(us),f=i.dot(us);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const vm=new as,Or=new L,gl=new L;class Ni{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):vm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);const e=Or.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(gl)),this.expandByPoint(Or.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const yi=new L,vl=new L,Fo=new L,ki=new L,xl=new L,Oo=new L,Ml=new L;class Ka{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vl.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(vl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=ki.dot(this.direction),c=-ki.dot(Fo),l=ki.lengthSq(),f=Math.abs(1-o*o);let h,u,d,v;if(f>0)if(h=o*c-a,u=o*a-c,v=r*f,h>=0)if(u>=-v)if(u<=v){const x=1/f;h*=x,u*=x,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-v?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=v?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vl).addScaledVector(Fo,u),d}intersectSphere(t,e){yi.subVectors(t.center,this.origin);const i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,r){xl.subVectors(e,t),Oo.subVectors(i,t),Ml.crossVectors(xl,Oo);let o=this.direction.dot(Ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);const c=a*this.direction.dot(Oo.crossVectors(ki,Oo));if(c<0)return null;const l=a*this.direction.dot(xl.cross(ki));if(l<0||c+l>o)return null;const f=-a*ki.dot(Ml);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,i,s,r,o,a,c,l,f,h,u,d,v,x,M){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,u,d,v,x,M)}set(t,e,i,s,r,o,a,c,l,f,h,u,d,v,x,M){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=f,g[10]=h,g[14]=u,g[3]=d,g[7]=v,g[11]=x,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*f,d=o*h,v=a*f,x=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+v*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=v+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*f,d=c*h,v=l*f,x=l*h;e[0]=u+x*a,e[4]=v*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-v,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*f,d=c*h,v=l*f,x=l*h;e[0]=u-x*a,e[4]=-o*h,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*f,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*f,d=o*h,v=a*f,x=a*h;e[0]=c*f,e[4]=v*l-d,e[8]=u*l+x,e[1]=c*h,e[5]=x*l+u,e[9]=d*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,v=a*c,x=a*l;e[0]=c*f,e[4]=x-u*h,e[8]=v*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+v,e[10]=u-x*h}else if(t.order==="XZY"){const u=o*c,d=o*l,v=a*c,x=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+x,e[5]=o*f,e[9]=d*h-v,e[2]=v*h-d,e[6]=a*f,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,Mm)}lookAt(t,e,i){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Vi.crossVectors(i,bn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Vi.crossVectors(i,bn)),Vi.normalize(),zo.crossVectors(bn,Vi),s[0]=Vi.x,s[4]=zo.x,s[8]=bn.x,s[1]=Vi.y,s[5]=zo.y,s[9]=bn.y,s[2]=Vi.z,s[6]=zo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],v=i[2],x=i[6],M=i[10],g=i[14],A=i[3],_=i[7],y=i[11],w=i[15],E=s[0],I=s[4],R=s[8],m=s[12],p=s[1],S=s[5],b=s[9],U=s[13],C=s[2],N=s[6],O=s[10],G=s[14],k=s[3],Q=s[7],it=s[11],dt=s[15];return r[0]=o*E+a*p+c*C+l*k,r[4]=o*I+a*S+c*N+l*Q,r[8]=o*R+a*b+c*O+l*it,r[12]=o*m+a*U+c*G+l*dt,r[1]=f*E+h*p+u*C+d*k,r[5]=f*I+h*S+u*N+d*Q,r[9]=f*R+h*b+u*O+d*it,r[13]=f*m+h*U+u*G+d*dt,r[2]=v*E+x*p+M*C+g*k,r[6]=v*I+x*S+M*N+g*Q,r[10]=v*R+x*b+M*O+g*it,r[14]=v*m+x*U+M*G+g*dt,r[3]=A*E+_*p+y*C+w*k,r[7]=A*I+_*S+y*N+w*Q,r[11]=A*R+_*b+y*O+w*it,r[15]=A*m+_*U+y*G+w*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],v=t[3],x=t[7],M=t[11],g=t[15];return v*(+r*c*h-s*l*h-r*a*u+i*l*u+s*a*d-i*c*d)+x*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+M*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*f-i*l*f)+g*(-s*a*f-e*c*h+e*a*u+s*o*h-i*o*u+i*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],v=t[12],x=t[13],M=t[14],g=t[15],A=h*M*l-x*u*l+x*c*d-a*M*d-h*c*g+a*u*g,_=v*u*l-f*M*l-v*c*d+o*M*d+f*c*g-o*u*g,y=f*x*l-v*h*l+v*a*d-o*x*d-f*a*g+o*h*g,w=v*h*c-f*x*c-v*a*u+o*x*u+f*a*M-o*h*M,E=e*A+i*_+s*y+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/E;return t[0]=A*I,t[1]=(x*u*r-h*M*r-x*s*d+i*M*d+h*s*g-i*u*g)*I,t[2]=(a*M*r-x*c*r+x*s*l-i*M*l-a*s*g+i*c*g)*I,t[3]=(h*c*r-a*u*r-h*s*l+i*u*l+a*s*d-i*c*d)*I,t[4]=_*I,t[5]=(f*M*r-v*u*r+v*s*d-e*M*d-f*s*g+e*u*g)*I,t[6]=(v*c*r-o*M*r-v*s*l+e*M*l+o*s*g-e*c*g)*I,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*d+e*c*d)*I,t[8]=y*I,t[9]=(v*h*r-f*x*r-v*i*d+e*x*d+f*i*g-e*h*g)*I,t[10]=(o*x*r-v*a*r+v*i*l-e*x*l-o*i*g+e*a*g)*I,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*d-e*a*d)*I,t[12]=w*I,t[13]=(f*x*s-v*h*s+v*i*u-e*x*u-f*i*M+e*h*M)*I,t[14]=(v*a*s-o*x*s-v*i*c+e*x*c+o*i*M-e*a*M)*I,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*u+e*a*u)*I,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,v=r*h,x=o*f,M=o*h,g=a*h,A=c*l,_=c*f,y=c*h,w=i.x,E=i.y,I=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+y)*w,s[2]=(v-_)*w,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+g))*E,s[6]=(M+A)*E,s[7]=0,s[8]=(v+_)*I,s[9]=(M-A)*I,s[10]=(1-(u+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=js.set(s[0],s[1],s[2]).length();const o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);const l=1/r,f=1/o,h=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=f,ti.elements[5]*=f,ti.elements[6]*=f,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,e.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=pi,c=!1){const l=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let v,x;if(c)v=r/(o-r),x=o*r/(o-r);else if(a===pi)v=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ta)v=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=pi,c=!1){const l=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s);let v,x;if(c)v=1/(o-r),x=o/(o-r);else if(a===pi)v=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ta)v=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const js=new L,ti=new ee,xm=new L(0,0,0),Mm=new L(1,1,1),Vi=new L,zo=new L,bn=new L,mf=new ee,gf=new is;class yn{constructor(t=0,e=0,i=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ym=0;const vf=new L,Ks=new is,_i=new ee,Bo=new L,zr=new L,_m=new L,Sm=new is,xf=new L(1,0,0),Mf=new L(0,1,0),yf=new L(0,0,1),_f={type:"added"},bm={type:"removed"},Ys={type:"childadded",child:null},yl={type:"childremoved",child:null};class xe extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new L,e=new yn,i=new is,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Jt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bo.copy(t):Bo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(zr,Bo,this.up):_i.lookAt(Bo,zr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(_i),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bm),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}xe.DEFAULT_UP=new L(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new L,Si=new L,_l=new L,bi=new L,Js=new L,Zs=new L,Sf=new L,Sl=new L,bl=new L,Al=new L,wl=new oe,El=new oe,Tl=new oe;class qn{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ei.subVectors(t,e),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ei.subVectors(s,e),Si.subVectors(i,e),_l.subVectors(t,e);const o=ei.dot(ei),a=ei.dot(Si),c=ei.dot(_l),l=Si.dot(Si),f=Si.dot(_l),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(l*c-a*f)*u,v=(o*f-a*c)*u;return r.set(1-d-v,v,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return wl.setScalar(0),El.setScalar(0),Tl.setScalar(0),wl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,i),Tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(El,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(t,e,i,s){return ei.subVectors(i,e),Si.subVectors(t,e),ei.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ei.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return qn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Js.subVectors(s,i),Zs.subVectors(r,i),Sl.subVectors(t,i);const c=Js.dot(Sl),l=Zs.dot(Sl);if(c<=0&&l<=0)return e.copy(i);bl.subVectors(t,s);const f=Js.dot(bl),h=Zs.dot(bl);if(f>=0&&h<=f)return e.copy(s);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Js,o);Al.subVectors(t,r);const d=Js.dot(Al),v=Zs.dot(Al);if(v>=0&&d<=v)return e.copy(r);const x=d*l-c*v;if(x<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(i).addScaledVector(Zs,a);const M=f*v-d*h;if(M<=0&&h-f>=0&&d-v>=0)return Sf.subVectors(r,s),a=(h-f)/(h-f+(d-v)),e.copy(s).addScaledVector(Sf,a);const g=1/(M+x+u);return o=x*g,a=u*g,e.copy(i).addScaledVector(Js,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Rl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ut{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=ph(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Rl(o,r,t+1/3),this.g=Rl(o,r,t),this.b=Rl(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const i=$u[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return le.workingToColorSpace(on.copy(this),t),Math.round(Zt(on.r*255,0,255))*65536+Math.round(Zt(on.g*255,0,255))*256+Math.round(Zt(on.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(on.copy(this),e);const i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ve){le.workingToColorSpace(on.copy(this),t);const e=on.r,i=on.g,s=on.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(ko);const i=so(Hi.h,ko.h,e),s=so(Hi.s,ko.s,e),r=so(Hi.l,ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Ut;Ut.NAMES=$u;let Am=0;class vi extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Es,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==sc&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Bt extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ei=wm();function wm(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Em(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Zt(n,-65504,65504),Ei.floatView[0]=n;const t=Ei.uint32View[0],e=t>>23&511;return Ei.baseTable[e]+((t&8388607)>>Ei.shiftTable[e])}function Tm(n){const t=n>>10;return Ei.uint32View[0]=Ei.mantissaTable[Ei.offsetTable[t]+(n&1023)]+Ei.exponentTable[t],Ei.floatView[0]}class Rm{static toHalfFloat(t){return Em(t)}static fromHalfFloat(t){return Tm(t)}}const Ge=new L,Vo=new ht;let Cm=0;class Ue{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}}class td extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ed extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ie extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Pm=0;const Bn=new ee,Cl=new xe,Qs=new L,An=new as,Br=new as,$e=new L;class Ce extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ju(t)?ed:td)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Cl.lookAt(t),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(An.min,Br.min),An.expandByPoint($e),$e.addVectors(An.max,Br.max),An.expandByPoint($e)):(An.expandByPoint(Br.min),An.expandByPoint(Br.max))}An.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)$e.fromBufferAttribute(a,l),c&&(Qs.fromBufferAttribute(t,l),$e.add(Qs)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new L,c[R]=new L;const l=new L,f=new L,h=new L,u=new ht,d=new ht,v=new ht,x=new L,M=new L;function g(R,m,p){l.fromBufferAttribute(i,R),f.fromBufferAttribute(i,m),h.fromBufferAttribute(i,p),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,m),v.fromBufferAttribute(r,p),f.sub(l),h.sub(l),d.sub(u),v.sub(u);const S=1/(d.x*v.y-v.x*d.y);isFinite(S)&&(x.copy(f).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(S),M.copy(h).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(S),a[R].add(x),a[m].add(x),a[p].add(x),c[R].add(M),c[m].add(M),c[p].add(M))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let R=0,m=A.length;R<m;++R){const p=A[R],S=p.start,b=p.count;for(let U=S,C=S+b;U<C;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const _=new L,y=new L,w=new L,E=new L;function I(R){w.fromBufferAttribute(s,R),E.copy(w);const m=a[R];_.copy(m),_.sub(w.multiplyScalar(w.dot(m))).normalize(),y.crossVectors(E,m);const S=y.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,S)}for(let R=0,m=A.length;R<m;++R){const p=A[R],S=p.start,b=p.count;for(let U=S,C=S+b;U<C;U+=3)I(t.getX(U+0)),I(t.getX(U+1)),I(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,f=new L,h=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){const v=t.getX(u+0),x=t.getX(u+1),M=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,M),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),a.add(f),c.add(f),l.add(f),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(M,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f);let d=0,v=0;for(let x=0,M=c.length;x<M;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*f;for(let g=0;g<f;g++)u[v++]=l[d++]}return new Ue(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){const u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new ee,ds=new Ka,Ho=new Ni,Af=new L,Go=new L,Wo=new L,qo=new L,Pl=new L,Xo=new L,wf=new L,jo=new L;class Te extends xe{constructor(t=new Ce,e=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],h=r[c];f!==0&&(Pl.fromBufferAttribute(h,t),o?Xo.addScaledVector(Pl,f):Xo.addScaledVector(Pl.sub(e),f))}e.add(Xo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Ho.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ho,Af)===null||ds.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(bf.copy(r).invert(),ds.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=u.length;v<x;v++){const M=u[v],g=o[M.materialIndex],A=Math.max(M.start,d.start),_=Math.min(a.count,Math.min(M.start+M.count,d.start+d.count));for(let y=A,w=_;y<w;y+=3){const E=a.getX(y),I=a.getX(y+1),R=a.getX(y+2);s=Ko(this,g,t,i,l,f,h,E,I,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{const v=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let M=v,g=x;M<g;M+=3){const A=a.getX(M),_=a.getX(M+1),y=a.getX(M+2);s=Ko(this,o,t,i,l,f,h,A,_,y),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,x=u.length;v<x;v++){const M=u[v],g=o[M.materialIndex],A=Math.max(M.start,d.start),_=Math.min(c.count,Math.min(M.start+M.count,d.start+d.count));for(let y=A,w=_;y<w;y+=3){const E=y,I=y+1,R=y+2;s=Ko(this,g,t,i,l,f,h,E,I,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{const v=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let M=v,g=x;M<g;M+=3){const A=M,_=M+1,y=M+2;s=Ko(this,o,t,i,l,f,h,A,_,y),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}}}function Im(n,t,e,i,s,r,o,a){let c;if(t.side===xn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ui,a),c===null)return null;jo.copy(a),jo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(jo);return l<e.near||l>e.far?null:{distance:l,point:jo.clone(),object:n}}function Ko(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Go),n.getVertexPosition(c,Wo),n.getVertexPosition(l,qo);const f=Im(n,t,e,i,Go,Wo,qo,wf);if(f){const h=new L;qn.getBarycoord(wf,Go,Wo,qo,h),s&&(f.uv=qn.getInterpolatedAttribute(s,a,c,l,h,new ht)),r&&(f.uv1=qn.getInterpolatedAttribute(r,a,c,l,h,new ht)),o&&(f.normal=qn.getInterpolatedAttribute(o,a,c,l,h,new L),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};qn.getNormal(Go,Wo,qo,u.normal),f.face=u,f.barycoord=h}return f}class Xn extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],h=[];let u=0,d=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(h,2));function v(x,M,g,A,_,y,w,E,I,R,m){const p=y/I,S=w/R,b=y/2,U=w/2,C=E/2,N=I+1,O=R+1;let G=0,k=0;const Q=new L;for(let it=0;it<O;it++){const dt=it*S-U;for(let Ct=0;Ct<N;Ct++){const Wt=Ct*p-b;Q[x]=Wt*A,Q[M]=dt*_,Q[g]=C,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[M]=0,Q[g]=E>0?1:-1,f.push(Q.x,Q.y,Q.z),h.push(Ct/I),h.push(1-it/R),G+=1}}for(let it=0;it<R;it++)for(let dt=0;dt<I;dt++){const Ct=u+dt+N*it,Wt=u+dt+N*(it+1),qt=u+(dt+1)+N*(it+1),Xt=u+(dt+1)+N*it;c.push(Ct,Wt,Xt),c.push(Wt,qt,Xt),k+=6}a.addGroup(d,k,m),d+=k,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Sr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){const t={};for(let e=0;e<n.length;e++){const i=Sr(n[e]);for(const s in i)t[s]=i[s]}return t}function Um(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const id={clone:Sr,merge:fn};var Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sd extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new L,Ef=new ht,Tf=new ht;class un extends sd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,Tf),e.subVectors(Tf,Ef)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $s=-90,tr=1;class Nm extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un($s,tr,t,e);s.layers=this.layers,this.add(s);const r=new un($s,tr,t,e);r.layers=this.layers,this.add(r);const o=new un($s,tr,t,e);o.layers=this.layers,this.add(o);const a=new un($s,tr,t,e);a.layers=this.layers,this.add(a);const c=new un($s,tr,t,e);c.layers=this.layers,this.add(c);const l=new un($s,tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class gh extends nn{constructor(t=[],e=xr,i,s,r,o,a,c,l,f){super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fm extends ss{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new gh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:$i});r.uniforms.tEquirect.value=e;const o=new Te(s,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=Rn),new Nm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ve extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class Il{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const M=e.getJointPose(x,i),g=this._getHandJoint(l,x);M!==null&&(g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius),g.visible=M!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,v=.005;l.inputState.pinching&&u>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class rd extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new L;class Ra{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ra(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vh extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let er;const kr=new L,nr=new L,ir=new L,sr=new ht,Vr=new ht,od=new ee,Yo=new L,Hr=new L,Jo=new L,Rf=new ht,Ul=new ht,Cf=new ht;class ad extends xe{constructor(t=new vh){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zm(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new Ra(i,3,0,!1)),er.setAttribute("uv",new Ra(i,2,3,!1))}this.geometry=er,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),od.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Zo(Yo.set(-.5,-.5,0),ir,o,nr,s,r),Zo(Hr.set(.5,-.5,0),ir,o,nr,s,r),Zo(Jo.set(.5,.5,0),ir,o,nr,s,r),Rf.set(0,0),Ul.set(1,0),Cf.set(1,1);let a=t.ray.intersectTriangle(Yo,Hr,Jo,!1,kr);if(a===null&&(Zo(Hr.set(-.5,.5,0),ir,o,nr,s,r),Ul.set(0,1),a=t.ray.intersectTriangle(Yo,Jo,Hr,!1,kr),a===null))return;const c=t.ray.origin.distanceTo(kr);c<t.near||c>t.far||e.push({distance:c,point:kr.clone(),uv:qn.getInterpolation(kr,Yo,Hr,Jo,Rf,Ul,Cf,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Zo(n,t,e,i,s,r){sr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Vr.x=r*sr.x-s*sr.y,Vr.y=s*sr.x+r*sr.y):Vr.copy(sr),n.copy(t),n.x+=Vr.x,n.y+=Vr.y,n.applyMatrix4(od)}const Pf=new L,If=new oe,Uf=new oe,Bm=new L,Lf=new ee,Qo=new L,Ll=new Ni,Df=new ee,Dl=new Ka;class Pi extends Te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=af,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new as),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Qo),this.boundingSphere.expandByPoint(Qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ll.copy(this.boundingSphere),Ll.applyMatrix4(s),t.ray.intersectsSphere(Ll)!==!1&&(Df.copy(s).invert(),Dl.copy(t.ray).applyMatrix4(Df),!(this.boundingBox!==null&&Dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new oe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Np?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;If.fromBufferAttribute(s.attributes.skinIndex,t),Uf.fromBufferAttribute(s.attributes.skinWeight,t),Pf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Uf.getComponent(r);if(o!==0){const a=If.getComponent(r);Lf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Bm.copy(Pf).applyMatrix4(Lf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Hc extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Cr extends nn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=In,f=In,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nf=new ee,km=new ee;class Ca{constructor(t=[],e=[]){this.uuid=mi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new ee;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:km;Nf.multiplyMatrices(a,e[r]),Nf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ca(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Cr(e,t,t,Cn,oi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Hc),this.bones.push(o),this.boneInverses.push(new ee().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=i[s];t.boneInverses.push(a.toArray())}return t}}class Ff extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const rr=new ee,Of=new ee,$o=[],zf=new as,Vm=new ee,Gr=new Te,Wr=new Ni;class Ls extends Te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ff(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rr),zf.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(zf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rr),Wr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Of.multiplyMatrices(i,rr),Gr.matrixWorld=Of,Gr.raycast(t,$o);for(let o=0,a=$o.length;o<a;o++){const c=$o[o];c.instanceId=r,c.object=this,e.push(c)}$o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ff(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(s*this.count),s,this.count,hh,oi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Nl=new L,Hm=new L,Gm=new Jt;class ji{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Nl.subVectors(i,e).cross(Hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Gm.getNormalMatrix(t),s=this.coplanarPoint(Nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ps=new Ni,Wm=new ht(.5,.5),ta=new L;class xh{constructor(t=new ji,e=new ji,i=new ji,s=new ji,r=new ji,o=new ji){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],v=r[8],x=r[9],M=r[10],g=r[11],A=r[12],_=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,d-f,g-v,w-A).normalize(),s[1].setComponents(l+o,d+f,g+v,w+A).normalize(),s[2].setComponents(l+a,d+h,g+x,w+_).normalize(),s[3].setComponents(l-a,d-h,g-x,w-_).normalize(),i)s[4].setComponents(c,u,M,y).normalize(),s[5].setComponents(l-c,d-u,g-M,w-y).normalize();else if(s[4].setComponents(l-c,d-u,g-M,w-y).normalize(),e===pi)s[5].setComponents(l+c,d+u,g+M,w+y).normalize();else if(e===Ta)s[5].setComponents(c,u,M,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);const e=Wm.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mh extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Pa=new L,Ia=new L,Bf=new ee,qr=new Ka,ea=new Ni,Fl=new L,kf=new L;class qm extends xe{constructor(t=new Ce,e=new Mh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pa.fromBufferAttribute(e,s-1),Ia.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pa.distanceTo(Ia);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;Bf.copy(s).invert(),qr.copy(t.ray).applyMatrix4(Bf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){const d=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let x=d,M=v-1;x<M;x+=l){const g=f.getX(x),A=f.getX(x+1),_=na(this,t,qr,c,g,A,x);_&&e.push(_)}if(this.isLineLoop){const x=f.getX(v-1),M=f.getX(d),g=na(this,t,qr,c,x,M,v-1);g&&e.push(g)}}else{const d=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=d,M=v-1;x<M;x+=l){const g=na(this,t,qr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=na(this,t,qr,c,v-1,d,v-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function na(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Pa.fromBufferAttribute(a,s),Ia.fromBufferAttribute(a,r),e.distanceSqToSegment(Pa,Ia,Fl,kf)>i)return;Fl.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Fl);if(!(l<t.near||l>t.far))return{distance:l,point:kf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class Xm extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vf=new ee,Gc=new Ka,ia=new Ni,sa=new L;class jm extends xe{constructor(t=new Ce,e=new Xm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;Vf.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(Vf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){const u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let v=u,x=d;v<x;v++){const M=l.getX(v);sa.fromBufferAttribute(h,M),Hf(sa,M,c,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let v=u,x=d;v<x;v++)sa.fromBufferAttribute(h,v),Hf(sa,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Hf(n,t,e,i,s,r,o){const a=Gc.distanceSqToPoint(n);if(a<e){const c=new L;Gc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Km extends nn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ld extends nn{constructor(t,e,i=Us,s,r,o,a=In,c=In,l,f=po,h=1){if(f!==po&&f!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cd extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Li extends Ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,f=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const d=i+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class je extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let v=0;const x=[],M=i/2;let g=0;A(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function A(){const y=new L,w=new L;let E=0;const I=(e-t)/i;for(let R=0;R<=r;R++){const m=[],p=R/r,S=p*(e-t)+t;for(let b=0;b<=s;b++){const U=b/s,C=U*c+a,N=Math.sin(C),O=Math.cos(C);w.x=S*N,w.y=-p*i+M,w.z=S*O,h.push(w.x,w.y,w.z),y.set(N,I,O).normalize(),u.push(y.x,y.y,y.z),d.push(U,1-p),m.push(v++)}x.push(m)}for(let R=0;R<s;R++)for(let m=0;m<r;m++){const p=x[m][R],S=x[m+1][R],b=x[m+1][R+1],U=x[m][R+1];(t>0||m!==0)&&(f.push(p,S,U),E+=3),(e>0||m!==r-1)&&(f.push(S,b,U),E+=3)}l.addGroup(g,E,0),g+=E}function _(y){const w=v,E=new ht,I=new L;let R=0;const m=y===!0?t:e,p=y===!0?1:-1;for(let b=1;b<=s;b++)h.push(0,M*p,0),u.push(0,p,0),d.push(.5,.5),v++;const S=v;for(let b=0;b<=s;b++){const C=b/s*c+a,N=Math.cos(C),O=Math.sin(C);I.x=m*O,I.y=M*p,I.z=m*N,h.push(I.x,I.y,I.z),u.push(0,p,0),E.x=N*.5+.5,E.y=O*.5*p+.5,d.push(E.x,E.y),v++}for(let b=0;b<s;b++){const U=w+b,C=S+b;y===!0?f.push(C,C+1,U):f.push(C+1,C,U),R+=3}l.addGroup(g,R,y===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yh extends je{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new yh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _h extends Ce{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const _=new L,y=new L,w=new L;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],y),d(e[E+2],w),c(_,y,w,A)}function c(A,_,y,w){const E=w+1,I=[];for(let R=0;R<=E;R++){I[R]=[];const m=A.clone().lerp(y,R/E),p=_.clone().lerp(y,R/E),S=E-R;for(let b=0;b<=S;b++)b===0&&R===E?I[R][b]=m:I[R][b]=m.clone().lerp(p,b/S)}for(let R=0;R<E;R++)for(let m=0;m<2*(E-R)-1;m++){const p=Math.floor(m/2);m%2===0?(u(I[R][p+1]),u(I[R+1][p]),u(I[R][p])):(u(I[R][p+1]),u(I[R+1][p+1]),u(I[R+1][p]))}}function l(A){const _=new L;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(A),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function f(){const A=new L;for(let _=0;_<r.length;_+=3){A.x=r[_+0],A.y=r[_+1],A.z=r[_+2];const y=M(A)/2/Math.PI+.5,w=g(A)/Math.PI+.5;o.push(y,1-w)}v(),h()}function h(){for(let A=0;A<o.length;A+=6){const _=o[A+0],y=o[A+2],w=o[A+4],E=Math.max(_,y,w),I=Math.min(_,y,w);E>.9&&I<.1&&(_<.2&&(o[A+0]+=1),y<.2&&(o[A+2]+=1),w<.2&&(o[A+4]+=1))}}function u(A){r.push(A.x,A.y,A.z)}function d(A,_){const y=A*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function v(){const A=new L,_=new L,y=new L,w=new L,E=new ht,I=new ht,R=new ht;for(let m=0,p=0;m<r.length;m+=9,p+=6){A.set(r[m+0],r[m+1],r[m+2]),_.set(r[m+3],r[m+4],r[m+5]),y.set(r[m+6],r[m+7],r[m+8]),E.set(o[p+0],o[p+1]),I.set(o[p+2],o[p+3]),R.set(o[p+4],o[p+5]),w.copy(A).add(_).add(y).divideScalar(3);const S=M(w);x(E,p+0,A,S),x(I,p+2,_,S),x(R,p+4,y,S)}}function x(A,_,y,w){w<0&&A.x===1&&(o[_]=A.x-1),y.x===0&&y.z===0&&(o[_]=w/2/Math.PI+.5)}function M(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _h(t.vertices,t.indices,t.radius,t.details)}}class Ya extends _h{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ya(t.radius,t.detail)}}class Fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ht:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new L,s=[],r=[],o=[],a=new L,c=new ee;for(let d=0;d<=t;d++){const v=d/t;s[d]=this.getTangentAt(v,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hd extends Fi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ym extends hd{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ra=new L,Ol=new Sh,zl=new Sh,Bl=new Sh;class Bs extends Fi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),l=ra);const h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ra),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),v<1e-4&&(v=x),M<1e-4&&(M=x),Ol.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,v,x,M),zl.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,v,x,M),Bl.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,v,x,M)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),zl.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Bl.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return i.set(Ol.calc(c),zl.calc(c),Bl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Jm(n,t){const e=1-n;return e*e*t}function Zm(n,t){return 2*(1-n)*n*t}function Qm(n,t){return n*n*t}function ro(n,t,e,i){return Jm(n,t)+Zm(n,e)+Qm(n,i)}function $m(n,t){const e=1-n;return e*e*e*t}function t1(n,t){const e=1-n;return 3*e*e*n*t}function e1(n,t){return 3*(1-n)*n*n*t}function n1(n,t){return n*n*n*t}function oo(n,t,e,i,s){return $m(n,t)+t1(n,e)+e1(n,i)+n1(n,s)}class i1 extends Fi{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class s1 extends Fi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class r1 extends Fi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class o1 extends Fi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a1 extends Fi{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends Fi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class l1 extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Gf(a,c.x,l.x,f.x,h.x),Gf(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var c1=Object.freeze({__proto__:null,ArcCurve:Ym,CatmullRomCurve3:Bs,CubicBezierCurve:i1,CubicBezierCurve3:s1,EllipseCurve:hd,LineCurve:r1,LineCurve3:o1,QuadraticBezierCurve:a1,QuadraticBezierCurve3:fd,SplineCurve:l1});class Ja extends Ce{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/e,h=new L,u=new ht,d=new L,v=new L,x=new L;let M=0,g=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:M=t[A+1].x-t[A].x,g=t[A+1].y-t[A].y,d.x=g*1,d.y=-M,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:M=t[A+1].x-t[A].x,g=t[A+1].y-t[A].y,d.x=g*1,d.y=-M,d.z=g*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(v)}for(let A=0;A<=e;A++){const _=i+A*f*s,y=Math.sin(_),w=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*y,h.y=t[E].y,h.z=t[E].x*w,o.push(h.x,h.y,h.z),u.x=A/e,u.y=E/(t.length-1),a.push(u.x,u.y);const I=c[3*E+0]*y,R=c[3*E+1],m=c[3*E+0]*w;l.push(I,R,m)}}for(let A=0;A<e;A++)for(let _=0;_<t.length-1;_++){const y=_+A*t.length,w=y,E=y+t.length,I=y+t.length+1,R=y+1;r.push(w,E,R),r.push(I,R,E)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.points,t.segments,t.phiStart,t.phiLength)}}class Nn extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,d=[],v=[],x=[],M=[];for(let g=0;g<f;g++){const A=g*u-o;for(let _=0;_<l;_++){const y=_*h-r;v.push(y,-A,0),x.push(0,0,1),M.push(_/a),M.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<a;A++){const _=A+l*g,y=A+l*(g+1),w=A+1+l*(g+1),E=A+1+l*g;d.push(_,y,E),d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new ie(v,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.width,t.height,t.widthSegments,t.heightSegments)}}class bh extends Ce{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let h=t;const u=(e-t)/s,d=new L,v=new ht;for(let x=0;x<=s;x++){for(let M=0;M<=i;M++){const g=r+M/i*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,f.push(v.x,v.y)}h+=u}for(let x=0;x<s;x++){const M=x*(i+1);for(let g=0;g<i;g++){const A=g+M,_=A,y=A+i+1,w=A+i+2,E=A+1;a.push(_,y,E),a.push(y,w,E)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ci extends Ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],h=new L,u=new L,d=[],v=[],x=[],M=[];for(let g=0;g<=i;g++){const A=[],_=g/i;let y=0;g===0&&o===0?y=.5/e:g===i&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){const E=w/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),v.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),M.push(E+y,1-_),A.push(l++)}f.push(A)}for(let g=0;g<i;g++)for(let A=0;A<e;A++){const _=f[g][A+1],y=f[g][A],w=f[g+1][A],E=f[g+1][A+1];(g!==0||o>0)&&d.push(_,y,E),(g!==i-1||c<Math.PI)&&d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new ie(v,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Un extends Ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],f=new L,h=new L,u=new L;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){const x=v/s*r,M=d/i*Math.PI*2;h.x=(t+e*Math.cos(M))*Math.cos(x),h.y=(t+e*Math.cos(M))*Math.sin(x),h.z=e*Math.sin(M),a.push(h.x,h.y,h.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(v/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){const x=(s+1)*d+v-1,M=(s+1)*(d-1)+v-1,g=(s+1)*(d-1)+v,A=(s+1)*d+v;o.push(x,M,A),o.push(M,g,A)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ls extends Ce{constructor(t=new fd(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new ht;let f=new L;const h=[],u=[],d=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function x(){for(let _=0;_<e;_++)M(_);M(r===!1?e:0),A(),g()}function M(_){f=t.getPointAt(_/e,f);const y=o.normals[_],w=o.binormals[_];for(let E=0;E<=s;E++){const I=E/s*Math.PI*2,R=Math.sin(I),m=-Math.cos(I);c.x=m*y.x+R*w.x,c.y=m*y.y+R*w.y,c.z=m*y.z+R*w.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){const w=(s+1)*(_-1)+(y-1),E=(s+1)*_+(y-1),I=(s+1)*_+y,R=(s+1)*(_-1)+y;v.push(w,E,R),v.push(E,I,R)}}function A(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ls(new c1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vn extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class h1 extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ht extends vi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ut(16777215),this.specular=new Ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ah extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class f1 extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class u1 extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class d1 extends Mh{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}const kl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class p1{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){const h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){const d=l[h],v=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const m1=new p1;class wh{constructor(t){this.manager=t!==void 0?t:m1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}wh.DEFAULT_MATERIAL_NAME="__DEFAULT";const or=new WeakMap;class g1 extends wh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=kl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=or.get(o);h===void 0&&(h=[],or.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=go("img");function c(){f(),e&&e(this);const h=or.get(this)||[];for(let u=0;u<h.length;u++){const d=h[u];d.onLoad&&d.onLoad(this)}or.delete(this),r.manager.itemEnd(t)}function l(h){f(),s&&s(h),kl.remove(`image:${t}`);const u=or.get(this)||[];for(let d=0;d<u.length;d++){const v=u[d];v.onError&&v.onError(h)}or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Eh extends wh{constructor(t){super(t)}load(t,e,i,s){const r=new nn,o=new g1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Za extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ud extends Za{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vl=new ee,Wf=new L,qf=new L;class Th{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xh,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class v1 extends Th{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=_r*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class x1 extends Za{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new v1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Xf=new ee,Xr=new L,Hl=new L;class M1 extends Th{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Xr),Hl.copy(i.position),Hl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Hl),i.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Xf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xf,i.coordinateSystem,i.reversedDepth)}}class Qa extends Za{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new M1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Rh extends sd{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class y1 extends Th{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dd extends Za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new y1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _1 extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class S1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function jf(n,t,e,i){const s=b1(i);switch(e){case Xu:return n*t;case hh:return n*t/s.components*s.byteLength;case fh:return n*t/s.components*s.byteLength;case Ku:return n*t*2/s.components*s.byteLength;case uh:return n*t*2/s.components*s.byteLength;case ju:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case dh:return n*t*4/s.components*s.byteLength;case fa:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(t,8)/4;case dc:case mc:return Math.max(n,8)*Math.max(t,8)/2;case vc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Oc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Bc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b1(n){switch(n){case dn:case Hu:return{byteLength:1,components:1};case fo:case Gu:case zs:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case Us:case ah:case oi:return{byteLength:4,components:1};case Wu:case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oh);function pd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function A1(n){const t=new WeakMap;function e(a,c){const l=a.array,f=a.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<h.length;d++){const v=h[u],x=h[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++u,h[u]=x)}h.length=u+1;for(let d=0,v=h.length;d<v;d++){const x=h[d];n.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var w1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E1=`#ifdef USE_ALPHAHASH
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
#endif`,T1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I1=`#ifdef USE_AOMAP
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
#endif`,U1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z1=`#ifdef USE_IRIDESCENCE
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
#endif`,B1=`#ifdef USE_BUMPMAP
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K1=`#define PI 3.141592653589793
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
} // validated`,Y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J1=`vec3 transformedNormal = objectNormal;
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
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,bg=`struct PhysicalMaterial {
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
}`,Ag=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c2=`float getShadowMask() {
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
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f2=`#ifdef USE_SKINNING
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
#endif`,u2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,p2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x2=`#ifdef USE_TRANSMISSION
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
#endif`,M2=`#ifdef USE_TRANSMISSION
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const A2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w2=`uniform sampler2D t2D;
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
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`#include <common>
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
}`,I2=`#if DEPTH_PACKING == 3200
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
}`,U2=`#define DISTANCE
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
}`,L2=`#define DISTANCE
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`uniform float scale;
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
}`,O2=`uniform vec3 diffuse;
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
}`,z2=`#include <common>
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
}`,B2=`uniform vec3 diffuse;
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
}`,k2=`#define LAMBERT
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
}`,V2=`#define LAMBERT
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
}`,H2=`#define MATCAP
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
}`,G2=`#define MATCAP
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
}`,W2=`#define NORMAL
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
}`,q2=`#define NORMAL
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
}`,X2=`#define PHONG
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
}`,j2=`#define PHONG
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
}`,K2=`#define STANDARD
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
}`,Y2=`#define STANDARD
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
}`,J2=`#define TOON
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
}`,Z2=`#define TOON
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
}`,Q2=`uniform float size;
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
}`,$2=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:w1,alphahash_pars_fragment:E1,alphamap_fragment:T1,alphamap_pars_fragment:R1,alphatest_fragment:C1,alphatest_pars_fragment:P1,aomap_fragment:I1,aomap_pars_fragment:U1,batching_pars_vertex:L1,batching_vertex:D1,begin_vertex:N1,beginnormal_vertex:F1,bsdfs:O1,iridescence_fragment:z1,bumpmap_pars_fragment:B1,clipping_planes_fragment:k1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:H1,clipping_planes_vertex:G1,color_fragment:W1,color_pars_fragment:q1,color_pars_vertex:X1,color_vertex:j1,common:K1,cube_uv_reflection_fragment:Y1,defaultnormal_vertex:J1,displacementmap_pars_vertex:Z1,displacementmap_vertex:Q1,emissivemap_fragment:$1,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:og,envmap_physical_pars_fragment:vg,envmap_vertex:ag,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:hg,fog_pars_fragment:fg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:xg,lights_toon_pars_fragment:Mg,lights_phong_fragment:yg,lights_phong_pars_fragment:_g,lights_physical_fragment:Sg,lights_physical_pars_fragment:bg,lights_fragment_begin:Ag,lights_fragment_maps:wg,lights_fragment_end:Eg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Ug,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:zg,morphnormal_vertex:Bg,morphtarget_pars_vertex:kg,morphtarget_vertex:Vg,normal_fragment_begin:Hg,normal_fragment_maps:Gg,normal_pars_fragment:Wg,normal_pars_vertex:qg,normal_vertex:Xg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Zg,opaque_fragment:Qg,packing:$g,premultiplied_alpha_fragment:t2,project_vertex:e2,dithering_fragment:n2,dithering_pars_fragment:i2,roughnessmap_fragment:s2,roughnessmap_pars_fragment:r2,shadowmap_pars_fragment:o2,shadowmap_pars_vertex:a2,shadowmap_vertex:l2,shadowmask_pars_fragment:c2,skinbase_vertex:h2,skinning_pars_vertex:f2,skinning_vertex:u2,skinnormal_vertex:d2,specularmap_fragment:p2,specularmap_pars_fragment:m2,tonemapping_fragment:g2,tonemapping_pars_fragment:v2,transmission_fragment:x2,transmission_pars_fragment:M2,uv_pars_fragment:y2,uv_pars_vertex:_2,uv_vertex:S2,worldpos_vertex:b2,background_vert:A2,background_frag:w2,backgroundCube_vert:E2,backgroundCube_frag:T2,cube_vert:R2,cube_frag:C2,depth_vert:P2,depth_frag:I2,distanceRGBA_vert:U2,distanceRGBA_frag:L2,equirect_vert:D2,equirect_frag:N2,linedashed_vert:F2,linedashed_frag:O2,meshbasic_vert:z2,meshbasic_frag:B2,meshlambert_vert:k2,meshlambert_frag:V2,meshmatcap_vert:H2,meshmatcap_frag:G2,meshnormal_vert:W2,meshnormal_frag:q2,meshphong_vert:X2,meshphong_frag:j2,meshphysical_vert:K2,meshphysical_frag:Y2,meshtoon_vert:J2,meshtoon_frag:Z2,points_vert:Q2,points_frag:$2,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},ft={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ui={basic:{uniforms:fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ut(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:fn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:fn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ut(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:fn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:fn([ft.points,ft.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:fn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:fn([ft.common,ft.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:fn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:fn([ft.sprite,ft.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:fn([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:fn([ft.lights,ft.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ui.physical={uniforms:fn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const oa={r:0,b:0,g:0},ms=new yn,sv=new ee;function rv(n,t,e,i,s,r,o){const a=new Ut(0);let c=r===!0?0:1,l,f,h=null,u=0,d=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1;const w=v(_);w===null?g(a,c):w&&w.isColor&&(g(w,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(_,y){const w=v(y);w&&(w.isCubeTexture||w.mapping===Xa)?(f===void 0&&(f=new Te(new Xn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Sr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ms.copy(y.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(ms)),f.material.toneMapped=le.getTransfer(w.colorSpace)!==ge,(h!==w||u!==w.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=w,u=w.version,d=n.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Te(new Nn(2,2),new Jn({name:"BackgroundMaterial",uniforms:Sr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=le.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,y){_.getRGB(oa,nd(n)),i.buffers.color.setClear(oa.r,oa.g,oa.b,y,o)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,g(a,c)},render:x,addToRenderList:M,dispose:A}}function ov(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(p,S,b,U,C){let N=!1;const O=h(U,b,S);r!==O&&(r=O,l(r.object)),N=d(p,U,b,C),N&&v(p,U,b,C),C!==null&&t.update(C,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(p,S,b,U),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return n.createVertexArray()}function l(p){return n.bindVertexArray(p)}function f(p){return n.deleteVertexArray(p)}function h(p,S,b){const U=b.wireframe===!0;let C=i[p.id];C===void 0&&(C={},i[p.id]=C);let N=C[S.id];N===void 0&&(N={},C[S.id]=N);let O=N[U];return O===void 0&&(O=u(c()),N[U]=O),O}function u(p){const S=[],b=[],U=[];for(let C=0;C<e;C++)S[C]=0,b[C]=0,U[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:b,attributeDivisors:U,object:p,attributes:{},index:null}}function d(p,S,b,U){const C=r.attributes,N=S.attributes;let O=0;const G=b.getAttributes();for(const k in G)if(G[k].location>=0){const it=C[k];let dt=N[k];if(dt===void 0&&(k==="instanceMatrix"&&p.instanceMatrix&&(dt=p.instanceMatrix),k==="instanceColor"&&p.instanceColor&&(dt=p.instanceColor)),it===void 0||it.attribute!==dt||dt&&it.data!==dt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function v(p,S,b,U){const C={},N=S.attributes;let O=0;const G=b.getAttributes();for(const k in G)if(G[k].location>=0){let it=N[k];it===void 0&&(k==="instanceMatrix"&&p.instanceMatrix&&(it=p.instanceMatrix),k==="instanceColor"&&p.instanceColor&&(it=p.instanceColor));const dt={};dt.attribute=it,it&&it.data&&(dt.data=it.data),C[k]=dt,O++}r.attributes=C,r.attributesNum=O,r.index=U}function x(){const p=r.newAttributes;for(let S=0,b=p.length;S<b;S++)p[S]=0}function M(p){g(p,0)}function g(p,S){const b=r.newAttributes,U=r.enabledAttributes,C=r.attributeDivisors;b[p]=1,U[p]===0&&(n.enableVertexAttribArray(p),U[p]=1),C[p]!==S&&(n.vertexAttribDivisor(p,S),C[p]=S)}function A(){const p=r.newAttributes,S=r.enabledAttributes;for(let b=0,U=S.length;b<U;b++)S[b]!==p[b]&&(n.disableVertexAttribArray(b),S[b]=0)}function _(p,S,b,U,C,N,O){O===!0?n.vertexAttribIPointer(p,S,b,C,N):n.vertexAttribPointer(p,S,b,U,C,N)}function y(p,S,b,U){x();const C=U.attributes,N=b.getAttributes(),O=S.defaultAttributeValues;for(const G in N){const k=N[G];if(k.location>=0){let Q=C[G];if(Q===void 0&&(G==="instanceMatrix"&&p.instanceMatrix&&(Q=p.instanceMatrix),G==="instanceColor"&&p.instanceColor&&(Q=p.instanceColor)),Q!==void 0){const it=Q.normalized,dt=Q.itemSize,Ct=t.get(Q);if(Ct===void 0)continue;const Wt=Ct.buffer,qt=Ct.type,Xt=Ct.bytesPerElement,K=qt===n.INT||qt===n.UNSIGNED_INT||Q.gpuType===ah;if(Q.isInterleavedBufferAttribute){const J=Q.data,gt=J.stride,Ot=Q.offset;if(J.isInstancedInterleavedBuffer){for(let At=0;At<k.locationSize;At++)g(k.location+At,J.meshPerAttribute);p.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let At=0;At<k.locationSize;At++)M(k.location+At);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let At=0;At<k.locationSize;At++)_(k.location+At,dt/k.locationSize,qt,it,gt*Xt,(Ot+dt/k.locationSize*At)*Xt,K)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)g(k.location+J,Q.meshPerAttribute);p.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<k.locationSize;J++)M(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let J=0;J<k.locationSize;J++)_(k.location+J,dt/k.locationSize,qt,it,dt*Xt,dt/k.locationSize*J*Xt,K)}}else if(O!==void 0){const it=O[G];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(k.location,it);break;case 3:n.vertexAttrib3fv(k.location,it);break;case 4:n.vertexAttrib4fv(k.location,it);break;default:n.vertexAttrib1fv(k.location,it)}}}}A()}function w(){R();for(const p in i){const S=i[p];for(const b in S){const U=S[b];for(const C in U)f(U[C].object),delete U[C];delete S[b]}delete i[p]}}function E(p){if(i[p.id]===void 0)return;const S=i[p.id];for(const b in S){const U=S[b];for(const C in U)f(U[C].object),delete U[C];delete S[b]}delete i[p.id]}function I(p){for(const S in i){const b=i[S];if(b[p.id]===void 0)continue;const U=b[p.id];for(const C in U)f(U[C].object),delete U[C];delete b[p.id]}}function R(){m(),o=!0,r!==s&&(r=s,l(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:m,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:M,disableUnusedAttributes:A}}function av(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let v=0;v<h;v++)d+=f[v];e.update(d,i,1)}function c(l,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)o(l[v],f[v],u[v]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let v=0;for(let x=0;x<h;x++)v+=f[x]*u[x];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Cn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const R=I===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==dn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==oi&&!R)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),M=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:A,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function cv(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ji,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const v=h.clippingPlanes,x=h.clipIntersection,M=h.clipShadows,g=n.get(h);if(!s||v===null||v.length===0||r&&!M)r?f(null):l();else{const A=r?0:i,_=A*4;let y=g.clippingState||null;c.value=y,y=f(v,u,_,d);for(let w=0;w!==_;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,v){const x=h!==null?h.length:0;let M=null;if(x!==0){if(M=c.value,v!==!0||M===null){const g=d+x*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(M===null||M.length<g)&&(M=new Float32Array(g));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(h[_]).applyMatrix4(A,a),o.normal.toArray(M,y),M[y+3]=o.constant}c.value=M,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,M}}function hv(n){let t=new WeakMap;function e(o,a){return a===Aa?o.mapping=xr:a===uc&&(o.mapping=Mr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Aa||a===uc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Fm(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const fr=4,Kf=[.125,.215,.35,.446,.526,.582],As=20,Gl=new Rh,Yf=new Ut;let Wl=null,ql=0,Xl=0,jl=!1;const xs=(1+Math.sqrt(5))/2,ar=1/xs,Jf=[new L(-xs,ar,0),new L(xs,ar,0),new L(-ar,0,xs),new L(ar,0,xs),new L(0,xs,-ar),new L(0,xs,ar),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],fv=new L;class Zf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=fv}=r;Wl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wl,ql,Xl),this._renderer.xr.enabled=jl,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:zs,format:Cn,colorSpace:yr,depthBuffer:!1},s=Qf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(r)),this._blurMaterial=dv(r,t,e)}return s}_compileMaterial(t){const e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,Gl)}_sceneToCubeUV(t,e,i,s,r){const c=new un(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Yf),h.toneMapping=ts,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const x=new Bt({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),M=new Te(new Xn,x);let g=!1;const A=t.background;A?A.isColor&&(x.color.copy(A),t.background=null,g=!0):(x.color.copy(Yf),g=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[_]));const w=this._cubeSize;aa(s,y*w,_>2?w:0,w,w),h.setRenderTarget(s),g&&h.render(M,c),h.render(t,c)}M.geometry.dispose(),M.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=A}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===xr||t.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;aa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Gl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Te(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),x=r/v,M=isFinite(r)?1+Math.floor(f*x):As;M>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${As}`);const g=[];let A=0;for(let I=0;I<As;++I){const R=I/x,m=Math.exp(-R*R/2);g.push(m),I===0?A+=m:I<M&&(A+=2*m)}for(let I=0;I<g.length;I++)g[I]=g[I]/A;u.envMap.value=t.texture,u.samples.value=M,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=v,u.mipInt.value=_-i;const y=this._sizeLods[s],w=3*y*(s>_-fr?s-_+fr:0),E=4*(this._cubeSize-y);aa(e,w,E,3*y,2*y),c.setRenderTarget(e),c.render(h,Gl)}}function uv(n){const t=[],e=[],i=[];let s=n;const r=n-fr+1+Kf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-fr?c=Kf[o-n+fr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,v=6,x=3,M=2,g=1,A=new Float32Array(x*v*d),_=new Float32Array(M*v*d),y=new Float32Array(g*v*d);for(let E=0;E<d;E++){const I=E%3*2/3-1,R=E>2?0:-1,m=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];A.set(m,x*v*E),_.set(u,M*v*E);const p=[E,E,E,E,E,E];y.set(p,g*v*E)}const w=new Ce;w.setAttribute("position",new Ue(A,x)),w.setAttribute("uv",new Ue(_,M)),w.setAttribute("faceIndex",new Ue(y,g)),t.push(w),s>fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qf(n,t,e){const i=new ss(n,t,e);return i.texture.mapping=Xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function aa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function dv(n,t,e){const i=new Float32Array(As),s=new L(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function $f(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function tu(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function pv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Aa||c===uc,f=c===xr||c===Mr;if(l||f){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Zf(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Zf(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function mv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&vo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gv(n,t,e,i){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const d in u)t.update(u[d],n.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,v=h.attributes.position;let x=0;if(d!==null){const A=d.array;x=d.version;for(let _=0,y=A.length;_<y;_+=3){const w=A[_+0],E=A[_+1],I=A[_+2];u.push(w,E,E,I,I,w)}}else if(v!==void 0){const A=v.array;x=v.version;for(let _=0,y=A.length/3-1;_<y;_+=3){const w=_+0,E=_+1,I=_+2;u.push(w,E,E,I,I,w)}}else return;const M=new(Ju(u)?ed:td)(u,1);M.version=x;const g=r.get(h);g&&t.remove(g),r.set(h,M)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function vv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,v){v!==0&&(n.drawElementsInstanced(i,d,r,u*o,v),e.update(d,i,v))}function f(u,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,v);let M=0;for(let g=0;g<v;g++)M+=d[g];e.update(M,i,1)}function h(u,d,v,x){if(v===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let g=0;g<u.length;g++)l(u[g]/o,d[g],x[g]);else{M.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,v);let g=0;for(let A=0;A<v;A++)g+=d[A]*x[A];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function xv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mv(n,t,e){const i=new WeakMap,s=new oe;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let p=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",p)};var d=p;u!==void 0&&u.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),M===!0&&(y=3);let w=a.attributes.position.count*y,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const I=new Float32Array(w*E*4*h),R=new Zu(I,w,E,h);R.type=oi,R.needsUpdate=!0;const m=y*4;for(let S=0;S<h;S++){const b=g[S],U=A[S],C=_[S],N=w*E*4*S;for(let O=0;O<b.count;O++){const G=O*m;v===!0&&(s.fromBufferAttribute(b,O),I[N+G+0]=s.x,I[N+G+1]=s.y,I[N+G+2]=s.z,I[N+G+3]=0),x===!0&&(s.fromBufferAttribute(U,O),I[N+G+4]=s.x,I[N+G+5]=s.y,I[N+G+6]=s.z,I[N+G+7]=0),M===!0&&(s.fromBufferAttribute(C,O),I[N+G+8]=s.x,I[N+G+9]=s.y,I[N+G+10]=s.z,I[N+G+11]=C.itemSize===4?s.w:1)}}u={count:h,texture:R,size:new ht(w,E)},i.set(a,u),a.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let v=0;for(let M=0;M<l.length;M++)v+=l[M];const x=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function yv(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const md=new nn,eu=new ld(1,1),gd=new Zu,vd=new gm,xd=new gh,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function Pr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $a(n,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _v(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Sv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function bv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function Av(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function wv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,i))return;ou.set(i),n.uniformMatrix2fv(this.addr,!1,ou),Ze(e,i)}}function Ev(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,i))return;ru.set(i),n.uniformMatrix3fv(this.addr,!1,ru),Ze(e,i)}}function Tv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,i))return;su.set(i),n.uniformMatrix4fv(this.addr,!1,su),Ze(e,i)}}function Rv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Cv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function Pv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function Iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function Uv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Lv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function Dv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function Nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function Fv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(eu.compareFunction=Yu,r=eu):r=md,e.setTexture2D(t||r,s)}function Ov(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vd,s)}function zv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||xd,s)}function Bv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gd,s)}function kv(n){switch(n){case 5126:return _v;case 35664:return Sv;case 35665:return bv;case 35666:return Av;case 35674:return wv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Iv;case 5125:return Uv;case 36294:return Lv;case 36295:return Dv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Bv}}function Vv(n,t){n.uniform1fv(this.addr,t)}function Hv(n,t){const e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function Gv(n,t){const e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function Wv(n,t){const e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function qv(n,t){const e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xv(n,t){const e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jv(n,t){const e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kv(n,t){n.uniform1iv(this.addr,t)}function Yv(n,t){n.uniform2iv(this.addr,t)}function Jv(n,t){n.uniform3iv(this.addr,t)}function Zv(n,t){n.uniform4iv(this.addr,t)}function Qv(n,t){n.uniform1uiv(this.addr,t)}function $v(n,t){n.uniform2uiv(this.addr,t)}function tx(n,t){n.uniform3uiv(this.addr,t)}function ex(n,t){n.uniform4uiv(this.addr,t)}function nx(n,t,e){const i=this.cache,s=t.length,r=$a(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||md,r[o])}function ix(n,t,e){const i=this.cache,s=t.length,r=$a(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vd,r[o])}function sx(n,t,e){const i=this.cache,s=t.length,r=$a(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xd,r[o])}function rx(n,t,e){const i=this.cache,s=t.length,r=$a(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gd,r[o])}function ox(n){switch(n){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return qv;case 35675:return Xv;case 35676:return jv;case 5124:case 35670:return Kv;case 35667:case 35671:return Yv;case 35668:case 35672:return Jv;case 35669:case 35673:return Zv;case 5125:return Qv;case 36294:return $v;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}class ax{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=kv(e.type)}}class lx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}}class cx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Kl=/(\w+)(\])?(\[|\.)?/g;function au(n,t){n.seq.push(t),n.map[t.id]=t}function hx(n,t,e){const i=n.name,s=i.length;for(Kl.lastIndex=0;;){const r=Kl.exec(i),o=Kl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){au(e,l===void 0?new ax(a,n,t):new lx(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new cx(a),au(e,h)),e=h}}}class ma{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function lu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const fx=37297;let ux=0;function dx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const cu=new Jt;function px(n){le._getMatrix(cu,le.workingColorSpace,n);const t=`mat3( ${cu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Ea:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(t),a)}else return r}function mx(n,t){const e=px(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gx(n,t){let e;switch(t){case Cp:e="Linear";break;case ku:e="Reinhard";break;case Pp:e="Cineon";break;case Ip:e="ACESFilmic";break;case Lp:e="AgX";break;case Dp:e="Neutral";break;case Up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const la=new L;function vx(){le.getLuminanceCoefficients(la);const n=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Mx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $r(n){return n!==""}function fu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(_x,bx)}const Sx=new Map;function bx(n,t){let e=te[t];if(e===void 0){const i=Sx.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}const Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(n){return n.replace(Ax,wx)}function wx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ex(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xr:case Mr:t="ENVMAP_TYPE_CUBE";break;case Xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Mr&&(t="ENVMAP_MODE_REFRACTION"),t}function Cx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case qa:t="ENVMAP_BLENDING_ADD";break}return t}function Px(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ix(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ex(e),l=Tx(e),f=Rx(e),h=Cx(e),u=Px(e),d=xx(e),v=Mx(r),x=s.createProgram();let M,g,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($r).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($r).join(`
`),g.length>0&&(g+=`
`)):(M=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),g=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?te.tonemapping_pars_fragment:"",e.toneMapping!==ts?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=Wc(o),o=fu(o,e),o=uu(o,e),a=Wc(a),a=fu(a,e),a=uu(a,e),o=du(o),a=du(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=A+M+o,y=A+g+a,w=lu(s,s.VERTEX_SHADER,_),E=lu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(S){if(n.debug.checkShaderErrors){const b=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(E)||"",N=b.trim(),O=U.trim(),G=C.trim();let k=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,E);else{const it=hu(s,w,"vertex"),dt=hu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+N+`
`+it+`
`+dt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||G==="")&&(Q=!1);Q&&(S.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:M},fragmentShader:{log:G,prefix:g}})}s.deleteShader(w),s.deleteShader(E),R=new ma(s,x),m=yx(s,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let m;this.getAttributes=function(){return m===void 0&&I(this),m};let p=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(x,fx)),p},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}let Ux=0;class Lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Dx(t),e.set(t,i)),i}}class Dx{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}}function Nx(n,t,e,i,s,r,o){const a=new Qu,c=new Lx,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function M(m,p,S,b,U){const C=b.fog,N=U.geometry,O=m.isMeshStandardMaterial?b.environment:null,G=(m.isMeshStandardMaterial?e:t).get(m.envMap||O),k=G&&G.mapping===Xa?G.image.height:null,Q=v[m.type];m.precision!==null&&(d=s.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));const it=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,dt=it!==void 0?it.length:0;let Ct=0;N.morphAttributes.position!==void 0&&(Ct=1),N.morphAttributes.normal!==void 0&&(Ct=2),N.morphAttributes.color!==void 0&&(Ct=3);let Wt,qt,Xt,K;if(Q){const he=ui[Q];Wt=he.vertexShader,qt=he.fragmentShader}else Wt=m.vertexShader,qt=m.fragmentShader,c.update(m),Xt=c.getVertexShaderID(m),K=c.getFragmentShaderID(m);const J=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Ot=U.isInstancedMesh===!0,At=U.isBatchedMesh===!0,ne=!!m.map,He=!!m.matcap,z=!!G,Pe=!!m.aoMap,Kt=!!m.lightMap,kt=!!m.bumpMap,St=!!m.normalMap,Ie=!!m.displacementMap,bt=!!m.emissiveMap,$t=!!m.metalnessMap,Qe=!!m.roughnessMap,Be=m.anisotropy>0,D=m.clearcoat>0,T=m.dispersion>0,W=m.iridescence>0,Y=m.sheen>0,$=m.transmission>0,j=Be&&!!m.anisotropyMap,Rt=D&&!!m.clearcoatMap,ot=D&&!!m.clearcoatNormalMap,wt=D&&!!m.clearcoatRoughnessMap,Et=W&&!!m.iridescenceMap,st=W&&!!m.iridescenceThicknessMap,mt=Y&&!!m.sheenColorMap,zt=Y&&!!m.sheenRoughnessMap,Tt=!!m.specularMap,ut=!!m.specularColorMap,Yt=!!m.specularIntensityMap,B=$&&!!m.transmissionMap,rt=$&&!!m.thicknessMap,ct=!!m.gradientMap,xt=!!m.alphaMap,et=m.alphaTest>0,Z=!!m.alphaHash,_t=!!m.extensions;let jt=ts;m.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(jt=n.toneMapping);const _e={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:Wt,fragmentShader:qt,defines:m.defines,customVertexShaderID:Xt,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:At,batchingColor:At&&U._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&U.instanceColor!==null,instancingMorph:Ot&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:yr,alphaToCoverage:!!m.alphaToCoverage,map:ne,matcap:He,envMap:z,envMapMode:z&&G.mapping,envMapCubeUVHeight:k,aoMap:Pe,lightMap:Kt,bumpMap:kt,normalMap:St,displacementMap:u&&Ie,emissiveMap:bt,normalMapObjectSpace:St&&m.normalMapType===Bp,normalMapTangentSpace:St&&m.normalMapType===ja,metalnessMap:$t,roughnessMap:Qe,anisotropy:Be,anisotropyMap:j,clearcoat:D,clearcoatMap:Rt,clearcoatNormalMap:ot,clearcoatRoughnessMap:wt,dispersion:T,iridescence:W,iridescenceMap:Et,iridescenceThicknessMap:st,sheen:Y,sheenColorMap:mt,sheenRoughnessMap:zt,specularMap:Tt,specularColorMap:ut,specularIntensityMap:Yt,transmission:$,transmissionMap:B,thicknessMap:rt,gradientMap:ct,opaque:m.transparent===!1&&m.blending===Es&&m.alphaToCoverage===!1,alphaMap:xt,alphaTest:et,alphaHash:Z,combine:m.combine,mapUv:ne&&x(m.map.channel),aoMapUv:Pe&&x(m.aoMap.channel),lightMapUv:Kt&&x(m.lightMap.channel),bumpMapUv:kt&&x(m.bumpMap.channel),normalMapUv:St&&x(m.normalMap.channel),displacementMapUv:Ie&&x(m.displacementMap.channel),emissiveMapUv:bt&&x(m.emissiveMap.channel),metalnessMapUv:$t&&x(m.metalnessMap.channel),roughnessMapUv:Qe&&x(m.roughnessMap.channel),anisotropyMapUv:j&&x(m.anisotropyMap.channel),clearcoatMapUv:Rt&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(m.sheenRoughnessMap.channel),specularMapUv:Tt&&x(m.specularMap.channel),specularColorMapUv:ut&&x(m.specularColorMap.channel),specularIntensityMapUv:Yt&&x(m.specularIntensityMap.channel),transmissionMapUv:B&&x(m.transmissionMap.channel),thicknessMapUv:rt&&x(m.thicknessMap.channel),alphaMapUv:xt&&x(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||Be),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(ne||xt),fog:!!C,useFog:m.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:gt,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ct,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:ne&&m.map.isVideoTexture===!0&&le.getTransfer(m.map.colorSpace)===ge,decodeVideoTextureEmissive:bt&&m.emissiveMap.isVideoTexture===!0&&le.getTransfer(m.emissiveMap.colorSpace)===ge,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ne,flipSided:m.side===xn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:_t&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&m.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function g(m){const p=[];if(m.shaderID?p.push(m.shaderID):(p.push(m.customVertexShaderID),p.push(m.customFragmentShaderID)),m.defines!==void 0)for(const S in m.defines)p.push(S),p.push(m.defines[S]);return m.isRawShaderMaterial===!1&&(A(p,m),_(p,m),p.push(n.outputColorSpace)),p.push(m.customProgramCacheKey),p.join()}function A(m,p){m.push(p.precision),m.push(p.outputColorSpace),m.push(p.envMapMode),m.push(p.envMapCubeUVHeight),m.push(p.mapUv),m.push(p.alphaMapUv),m.push(p.lightMapUv),m.push(p.aoMapUv),m.push(p.bumpMapUv),m.push(p.normalMapUv),m.push(p.displacementMapUv),m.push(p.emissiveMapUv),m.push(p.metalnessMapUv),m.push(p.roughnessMapUv),m.push(p.anisotropyMapUv),m.push(p.clearcoatMapUv),m.push(p.clearcoatNormalMapUv),m.push(p.clearcoatRoughnessMapUv),m.push(p.iridescenceMapUv),m.push(p.iridescenceThicknessMapUv),m.push(p.sheenColorMapUv),m.push(p.sheenRoughnessMapUv),m.push(p.specularMapUv),m.push(p.specularColorMapUv),m.push(p.specularIntensityMapUv),m.push(p.transmissionMapUv),m.push(p.thicknessMapUv),m.push(p.combine),m.push(p.fogExp2),m.push(p.sizeAttenuation),m.push(p.morphTargetsCount),m.push(p.morphAttributeCount),m.push(p.numDirLights),m.push(p.numPointLights),m.push(p.numSpotLights),m.push(p.numSpotLightMaps),m.push(p.numHemiLights),m.push(p.numRectAreaLights),m.push(p.numDirLightShadows),m.push(p.numPointLightShadows),m.push(p.numSpotLightShadows),m.push(p.numSpotLightShadowsWithMaps),m.push(p.numLightProbes),m.push(p.shadowMapType),m.push(p.toneMapping),m.push(p.numClippingPlanes),m.push(p.numClipIntersection),m.push(p.depthPacking)}function _(m,p){a.disableAll(),p.supportsVertexTextures&&a.enable(0),p.instancing&&a.enable(1),p.instancingColor&&a.enable(2),p.instancingMorph&&a.enable(3),p.matcap&&a.enable(4),p.envMap&&a.enable(5),p.normalMapObjectSpace&&a.enable(6),p.normalMapTangentSpace&&a.enable(7),p.clearcoat&&a.enable(8),p.iridescence&&a.enable(9),p.alphaTest&&a.enable(10),p.vertexColors&&a.enable(11),p.vertexAlphas&&a.enable(12),p.vertexUv1s&&a.enable(13),p.vertexUv2s&&a.enable(14),p.vertexUv3s&&a.enable(15),p.vertexTangents&&a.enable(16),p.anisotropy&&a.enable(17),p.alphaHash&&a.enable(18),p.batching&&a.enable(19),p.dispersion&&a.enable(20),p.batchingColor&&a.enable(21),p.gradientMap&&a.enable(22),m.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),m.push(a.mask)}function y(m){const p=v[m.type];let S;if(p){const b=ui[p];S=id.clone(b.uniforms)}else S=m.uniforms;return S}function w(m,p){let S;for(let b=0,U=f.length;b<U;b++){const C=f[b];if(C.cacheKey===p){S=C,++S.usedTimes;break}}return S===void 0&&(S=new Ix(n,p,m,r),f.push(S)),S}function E(m){if(--m.usedTimes===0){const p=f.indexOf(m);f[p]=f[f.length-1],f.pop(),m.destroy()}}function I(m){c.remove(m)}function R(){c.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:I,programs:f,dispose:R}}function Fx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ox(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,u,d,v,x,M){let g=n[t];return g===void 0?(g={id:h.id,object:h,geometry:u,material:d,groupOrder:v,renderOrder:h.renderOrder,z:x,group:M},n[t]=g):(g.id=h.id,g.object=h,g.geometry=u,g.material=d,g.groupOrder=v,g.renderOrder=h.renderOrder,g.z=x,g.group=M),t++,g}function a(h,u,d,v,x,M){const g=o(h,u,d,v,x,M);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(h,u,d,v,x,M){const g=o(h,u,d,v,x,M);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function l(h,u){e.length>1&&e.sort(h||Ox),i.length>1&&i.sort(u||mu),s.length>1&&s.sort(u||mu)}function f(){for(let h=t,u=n.length;h<u;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function zx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new gu,n.set(i,[o])):s>=r.length?(o=new gu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function kx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Vx=0;function Hx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gx(n){const t=new Bx,e=kx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);const s=new L,r=new ee,o=new ee;function a(l){let f=0,h=0,u=0;for(let m=0;m<9;m++)i.probe[m].set(0,0,0);let d=0,v=0,x=0,M=0,g=0,A=0,_=0,y=0,w=0,E=0,I=0;l.sort(Hx);for(let m=0,p=l.length;m<p;m++){const S=l[m],b=S.color,U=S.intensity,C=S.distance,N=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)f+=b.r*U,h+=b.g*U,u+=b.b*U;else if(S.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(S.sh.coefficients[O],U);I++}else if(S.isDirectionalLight){const O=t.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const G=S.shadow,k=e.get(S);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=S.shadow.matrix,A++}i.directional[d]=O,d++}else if(S.isSpotLight){const O=t.get(S);O.position.setFromMatrixPosition(S.matrixWorld),O.color.copy(b).multiplyScalar(U),O.distance=C,O.coneCos=Math.cos(S.angle),O.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),O.decay=S.decay,i.spot[x]=O;const G=S.shadow;if(S.map&&(i.spotLightMap[w]=S.map,w++,G.updateMatrices(S),S.castShadow&&E++),i.spotLightMatrix[x]=G.matrix,S.castShadow){const k=e.get(S);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=N,y++}x++}else if(S.isRectAreaLight){const O=t.get(S);O.color.copy(b).multiplyScalar(U),O.halfWidth.set(S.width*.5,0,0),O.halfHeight.set(0,S.height*.5,0),i.rectArea[M]=O,M++}else if(S.isPointLight){const O=t.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity),O.distance=S.distance,O.decay=S.decay,S.castShadow){const G=S.shadow,k=e.get(S);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,i.pointShadow[v]=k,i.pointShadowMap[v]=N,i.pointShadowMatrix[v]=S.shadow.matrix,_++}i.point[v]=O,v++}else if(S.isHemisphereLight){const O=t.get(S);O.skyColor.copy(S.color).multiplyScalar(U),O.groundColor.copy(S.groundColor).multiplyScalar(U),i.hemi[g]=O,g++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==d||R.pointLength!==v||R.spotLength!==x||R.rectAreaLength!==M||R.hemiLength!==g||R.numDirectionalShadows!==A||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=M,i.point.length=v,i.hemi.length=g,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,R.directionalLength=d,R.pointLength=v,R.spotLength=x,R.rectAreaLength=M,R.hemiLength=g,R.numDirectionalShadows=A,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=I,i.version=Vx++)}function c(l,f){let h=0,u=0,d=0,v=0,x=0;const M=f.matrixWorldInverse;for(let g=0,A=l.length;g<A;g++){const _=l[g];if(_.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(M),h++}else if(_.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(M),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(M),d++}else if(_.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(M),o.identity(),r.copy(_.matrixWorld),r.premultiply(M),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(M),u++}else if(_.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(M),x++}}}return{setup:a,setupView:c,state:i}}function vu(n){const t=new Gx(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wx(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new vu(n),t.set(s,[a])):r>=o.length?(a=new vu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`;function jx(n,t,e){let i=new xh;const s=new ht,r=new ht,o=new oe,a=new f1({depthPacking:zp}),c=new u1,l={},f=e.maxTextureSize,h={[Ui]:xn,[xn]:Ui,[Ne]:Ne},u=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:qx,fragmentShader:Xx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const v=new Ce;v.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Te(v,u),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zu;let g=this.type;this.render=function(E,I,R){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||E.length===0)return;const m=n.getRenderTarget(),p=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),b=n.state;b.setBlending($i),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);const U=g!==Ai&&this.type===Ai,C=g===Ai&&this.type!==Ai;for(let N=0,O=E.length;N<O;N++){const G=E[N],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Q=k.getFrameExtents();if(s.multiply(Q),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y)),k.map===null||U===!0||C===!0){const dt=this.type!==Ai?{minFilter:In,magFilter:In}:{};k.map!==null&&k.map.dispose(),k.map=new ss(s.x,s.y,dt),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const it=k.getViewportCount();for(let dt=0;dt<it;dt++){const Ct=k.getViewport(dt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),b.viewport(o),k.updateMatrices(G,dt),i=k.getFrustum(),y(I,R,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===Ai&&A(k,R),k.needsUpdate=!1}g=this.type,M.needsUpdate=!1,n.setRenderTarget(m,p,S)};function A(E,I){const R=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ss(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,R,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,R,d,x,null)}function _(E,I,R,m){let p=null;const S=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)p=S;else if(p=R.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const b=p.uuid,U=I.uuid;let C=l[b];C===void 0&&(C={},l[b]=C);let N=C[U];N===void 0&&(N=p.clone(),C[U]=N,I.addEventListener("dispose",w)),p=N}if(p.visible=I.visible,p.wireframe=I.wireframe,m===Ai?p.side=I.shadowSide!==null?I.shadowSide:I.side:p.side=I.shadowSide!==null?I.shadowSide:h[I.side],p.alphaMap=I.alphaMap,p.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,p.map=I.map,p.clipShadows=I.clipShadows,p.clippingPlanes=I.clippingPlanes,p.clipIntersection=I.clipIntersection,p.displacementMap=I.displacementMap,p.displacementScale=I.displacementScale,p.displacementBias=I.displacementBias,p.wireframeLinewidth=I.wireframeLinewidth,p.linewidth=I.linewidth,R.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const b=n.properties.get(p);b.light=R}return p}function y(E,I,R,m,p){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&p===Ai)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=t.update(E),C=E.material;if(Array.isArray(C)){const N=U.groups;for(let O=0,G=N.length;O<G;O++){const k=N[O],Q=C[k.materialIndex];if(Q&&Q.visible){const it=_(E,Q,m,p);E.onBeforeShadow(n,E,I,R,U,it,k),n.renderBufferDirect(R,null,U,it,E,k),E.onAfterShadow(n,E,I,R,U,it,k)}}}else if(C.visible){const N=_(E,C,m,p);E.onBeforeShadow(n,E,I,R,U,N,null),n.renderBufferDirect(R,null,U,N,E,null),E.onAfterShadow(n,E,I,R,U,N,null)}}const b=E.children;for(let U=0,C=b.length;U<C;U++)y(b[U],I,R,m,p)}function w(E){E.target.removeEventListener("dispose",w);for(const R in l){const m=l[R],p=E.target.uuid;p in m&&(m[p].dispose(),delete m[p])}}}const Kx={[rc]:oc,[ac]:hc,[lc]:fc,[vr]:cc,[oc]:rc,[hc]:ac,[fc]:lc,[cc]:vr};function Yx(n,t){function e(){let B=!1;const rt=new oe;let ct=null;const xt=new oe(0,0,0,0);return{setMask:function(et){ct!==et&&!B&&(n.colorMask(et,et,et,et),ct=et)},setLocked:function(et){B=et},setClear:function(et,Z,_t,jt,_e){_e===!0&&(et*=jt,Z*=jt,_t*=jt),rt.set(et,Z,_t,jt),xt.equals(rt)===!1&&(n.clearColor(et,Z,_t,jt),xt.copy(rt))},reset:function(){B=!1,ct=null,xt.set(-1,0,0,0)}}}function i(){let B=!1,rt=!1,ct=null,xt=null,et=null;return{setReversed:function(Z){if(rt!==Z){const _t=t.get("EXT_clip_control");Z?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),rt=Z;const jt=et;et=null,this.setClear(jt)}},getReversed:function(){return rt},setTest:function(Z){Z?J(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Z){ct!==Z&&!B&&(n.depthMask(Z),ct=Z)},setFunc:function(Z){if(rt&&(Z=Kx[Z]),xt!==Z){switch(Z){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Z}},setLocked:function(Z){B=Z},setClear:function(Z){et!==Z&&(rt&&(Z=1-Z),n.clearDepth(Z),et=Z)},reset:function(){B=!1,ct=null,xt=null,et=null,rt=!1}}}function s(){let B=!1,rt=null,ct=null,xt=null,et=null,Z=null,_t=null,jt=null,_e=null;return{setTest:function(he){B||(he?J(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(he){rt!==he&&!B&&(n.stencilMask(he),rt=he)},setFunc:function(he,xi,hi){(ct!==he||xt!==xi||et!==hi)&&(n.stencilFunc(he,xi,hi),ct=he,xt=xi,et=hi)},setOp:function(he,xi,hi){(Z!==he||_t!==xi||jt!==hi)&&(n.stencilOp(he,xi,hi),Z=he,_t=xi,jt=hi)},setLocked:function(he){B=he},setClear:function(he){_e!==he&&(n.clearStencil(he),_e=he)},reset:function(){B=!1,rt=null,ct=null,xt=null,et=null,Z=null,_t=null,jt=null,_e=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let f={},h={},u=new WeakMap,d=[],v=null,x=!1,M=null,g=null,A=null,_=null,y=null,w=null,E=null,I=new Ut(0,0,0),R=0,m=!1,p=null,S=null,b=null,U=null,C=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,G=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=G>=2);let Q=null,it={};const dt=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),Wt=new oe().fromArray(dt),qt=new oe().fromArray(Ct);function Xt(B,rt,ct,xt){const et=new Uint8Array(4),Z=n.createTexture();n.bindTexture(B,Z),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<ct;_t++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(rt+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return Z}const K={};K[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(vr),kt(!1),St(sf),J(n.CULL_FACE),Pe($i);function J(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function gt(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function Ot(B,rt){return h[B]!==rt?(n.bindFramebuffer(B,rt),h[B]=rt,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=rt),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function At(B,rt){let ct=d,xt=!1;if(B){ct=u.get(rt),ct===void 0&&(ct=[],u.set(rt,ct));const et=B.textures;if(ct.length!==et.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,_t=et.length;Z<_t;Z++)ct[Z]=n.COLOR_ATTACHMENT0+Z;ct.length=et.length,xt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,xt=!0);xt&&n.drawBuffers(ct)}function ne(B){return v!==B?(n.useProgram(B),v=B,!0):!1}const He={[bs]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[up]:n.FUNC_REVERSE_SUBTRACT};He[dp]=n.MIN,He[pp]=n.MAX;const z={[mp]:n.ZERO,[gp]:n.ONE,[vp]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[bp]:n.SRC_ALPHA_SATURATE,[_p]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[xp]:n.ONE_MINUS_SRC_COLOR,[sc]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[yp]:n.ONE_MINUS_DST_ALPHA,[Ap]:n.CONSTANT_COLOR,[wp]:n.ONE_MINUS_CONSTANT_COLOR,[Ep]:n.CONSTANT_ALPHA,[Tp]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe(B,rt,ct,xt,et,Z,_t,jt,_e,he){if(B===$i){x===!0&&(gt(n.BLEND),x=!1);return}if(x===!1&&(J(n.BLEND),x=!0),B!==hp){if(B!==M||he!==m){if((g!==bs||y!==bs)&&(n.blendEquation(n.FUNC_ADD),g=bs,y=bs),he)switch(B){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mn:n.blendFunc(n.ONE,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}A=null,_=null,w=null,E=null,I.set(0,0,0),R=0,M=B,m=he}return}et=et||rt,Z=Z||ct,_t=_t||xt,(rt!==g||et!==y)&&(n.blendEquationSeparate(He[rt],He[et]),g=rt,y=et),(ct!==A||xt!==_||Z!==w||_t!==E)&&(n.blendFuncSeparate(z[ct],z[xt],z[Z],z[_t]),A=ct,_=xt,w=Z,E=_t),(jt.equals(I)===!1||_e!==R)&&(n.blendColor(jt.r,jt.g,jt.b,_e),I.copy(jt),R=_e),M=B,m=!1}function Kt(B,rt){B.side===Ne?gt(n.CULL_FACE):J(n.CULL_FACE);let ct=B.side===xn;rt&&(ct=!ct),kt(ct),B.blending===Es&&B.transparent===!1?Pe($i):Pe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const xt=B.stencilWrite;a.setTest(xt),xt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(B){p!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),p=B)}function St(B){B!==lp?(J(n.CULL_FACE),B!==S&&(B===sf?n.cullFace(n.BACK):B===cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),S=B}function Ie(B){B!==b&&(O&&n.lineWidth(B),b=B)}function bt(B,rt,ct){B?(J(n.POLYGON_OFFSET_FILL),(U!==rt||C!==ct)&&(n.polygonOffset(rt,ct),U=rt,C=ct)):gt(n.POLYGON_OFFSET_FILL)}function $t(B){B?J(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Qe(B){B===void 0&&(B=n.TEXTURE0+N-1),Q!==B&&(n.activeTexture(B),Q=B)}function Be(B,rt,ct){ct===void 0&&(Q===null?ct=n.TEXTURE0+N-1:ct=Q);let xt=it[ct];xt===void 0&&(xt={type:void 0,texture:void 0},it[ct]=xt),(xt.type!==B||xt.texture!==rt)&&(Q!==ct&&(n.activeTexture(ct),Q=ct),n.bindTexture(B,rt||K[B]),xt.type=B,xt.texture=rt)}function D(){const B=it[Q];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(B){Wt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Wt.copy(B))}function zt(B){qt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),qt.copy(B))}function Tt(B,rt){let ct=l.get(rt);ct===void 0&&(ct=new WeakMap,l.set(rt,ct));let xt=ct.get(B);xt===void 0&&(xt=n.getUniformBlockIndex(rt,B.name),ct.set(B,xt))}function ut(B,rt){const xt=l.get(rt).get(B);c.get(rt)!==xt&&(n.uniformBlockBinding(rt,xt,B.__bindingPointIndex),c.set(rt,xt))}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Q=null,it={},h={},u=new WeakMap,d=[],v=null,x=!1,M=null,g=null,A=null,_=null,y=null,w=null,E=null,I=new Ut(0,0,0),R=0,m=!1,p=null,S=null,b=null,U=null,C=null,Wt.set(0,0,n.canvas.width,n.canvas.height),qt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:gt,bindFramebuffer:Ot,drawBuffers:At,useProgram:ne,setBlending:Pe,setMaterial:Kt,setFlipSided:kt,setCullFace:St,setLineWidth:Ie,setPolygonOffset:bt,setScissorTest:$t,activeTexture:Qe,bindTexture:Be,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:W,texImage2D:Et,texImage3D:st,updateUBOMapping:Tt,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:wt,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:j,compressedTexSubImage3D:Rt,scissor:mt,viewport:zt,reset:Yt}}function Jx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,T){return d?new OffscreenCanvas(D,T):go("canvas")}function x(D,T,W){let Y=1;const $=Be(D);if(($.width>W||$.height>W)&&(Y=W/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const j=Math.floor(Y*$.width),Rt=Math.floor(Y*$.height);h===void 0&&(h=v(j,Rt));const ot=T?v(j,Rt):h;return ot.width=j,ot.height=Rt,ot.getContext("2d").drawImage(D,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+j+"x"+Rt+")."),ot}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),D;return D}function M(D){return D.generateMipmaps}function g(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,T,W,Y,$=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=T;if(T===n.RED&&(W===n.FLOAT&&(j=n.R32F),W===n.HALF_FLOAT&&(j=n.R16F),W===n.UNSIGNED_BYTE&&(j=n.R8)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.R8UI),W===n.UNSIGNED_SHORT&&(j=n.R16UI),W===n.UNSIGNED_INT&&(j=n.R32UI),W===n.BYTE&&(j=n.R8I),W===n.SHORT&&(j=n.R16I),W===n.INT&&(j=n.R32I)),T===n.RG&&(W===n.FLOAT&&(j=n.RG32F),W===n.HALF_FLOAT&&(j=n.RG16F),W===n.UNSIGNED_BYTE&&(j=n.RG8)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RG8UI),W===n.UNSIGNED_SHORT&&(j=n.RG16UI),W===n.UNSIGNED_INT&&(j=n.RG32UI),W===n.BYTE&&(j=n.RG8I),W===n.SHORT&&(j=n.RG16I),W===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGB8UI),W===n.UNSIGNED_SHORT&&(j=n.RGB16UI),W===n.UNSIGNED_INT&&(j=n.RGB32UI),W===n.BYTE&&(j=n.RGB8I),W===n.SHORT&&(j=n.RGB16I),W===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),W===n.UNSIGNED_INT&&(j=n.RGBA32UI),W===n.BYTE&&(j=n.RGBA8I),W===n.SHORT&&(j=n.RGBA16I),W===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){const Rt=$?Ea:le.getTransfer(Y);W===n.FLOAT&&(j=n.RGBA32F),W===n.HALF_FLOAT&&(j=n.RGBA16F),W===n.UNSIGNED_BYTE&&(j=Rt===ge?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(D,T){let W;return D?T===null||T===Us||T===uo?W=n.DEPTH24_STENCIL8:T===oi?W=n.DEPTH32F_STENCIL8:T===fo&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Us||T===uo?W=n.DEPTH_COMPONENT24:T===oi?W=n.DEPTH_COMPONENT32F:T===fo&&(W=n.DEPTH_COMPONENT16),W}function w(D,T){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==In&&D.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function E(D){const T=D.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&f.delete(T)}function I(D){const T=D.target;T.removeEventListener("dispose",I),p(T)}function R(D){const T=i.get(D);if(T.__webglInit===void 0)return;const W=D.source,Y=u.get(W);if(Y){const $=Y[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&m(D),Object.keys(Y).length===0&&u.delete(W)}i.remove(D)}function m(D){const T=i.get(D);n.deleteTexture(T.__webglTexture);const W=D.source,Y=u.get(W);delete Y[T.__cacheKey],o.memory.textures--}function p(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let $=0;$<T.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(T.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)n.deleteFramebuffer(T.__webglFramebuffer[Y]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=D.textures;for(let Y=0,$=W.length;Y<$;Y++){const j=i.get(W[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(W[Y])}i.remove(D)}let S=0;function b(){S=0}function U(){const D=S;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),S+=1,D}function C(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function N(D,T){const W=i.get(D);if(D.isVideoTexture&&$t(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const Y=D.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,D,T);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function O(D,T){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){K(W,D,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function G(D,T){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){K(W,D,T);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function k(D,T){const W=i.get(D);if(D.version>0&&W.__version!==D.version){J(W,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}const Q={[Is]:n.REPEAT,[ws]:n.CLAMP_TO_EDGE,[wa]:n.MIRRORED_REPEAT},it={[In]:n.NEAREST,[Fp]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},dt={[kp]:n.NEVER,[Xp]:n.ALWAYS,[Vp]:n.LESS,[Yu]:n.LEQUAL,[Hp]:n.EQUAL,[qp]:n.GEQUAL,[Gp]:n.GREATER,[Wp]:n.NOTEQUAL};function Ct(D,T){if(T.type===oi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Rn||T.magFilter===hl||T.magFilter===Uo||T.magFilter===di||T.minFilter===Rn||T.minFilter===hl||T.minFilter===Uo||T.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Q[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Q[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Q[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,it[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===In||T.minFilter!==Uo&&T.minFilter!==di||T.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Wt(D,T){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",E));const Y=T.source;let $=u.get(Y);$===void 0&&($={},u.set(Y,$));const j=C(T);if(j!==D.__cacheKey){$[j]===void 0&&($[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),$[j].usedTimes++;const Rt=$[D.__cacheKey];Rt!==void 0&&($[D.__cacheKey].usedTimes--,Rt.usedTimes===0&&m(T)),D.__cacheKey=j,D.__webglTexture=$[j].texture}return W}function qt(D,T,W){return Math.floor(Math.floor(D/W)/T)}function Xt(D,T,W,Y){const j=D.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,Y,T.data);else{j.sort((st,mt)=>st.start-mt.start);let Rt=0;for(let st=1;st<j.length;st++){const mt=j[Rt],zt=j[st],Tt=mt.start+mt.count,ut=qt(zt.start,T.width,4),Yt=qt(mt.start,T.width,4);zt.start<=Tt+1&&ut===Yt&&qt(zt.start+zt.count-1,T.width,4)===ut?mt.count=Math.max(mt.count,zt.start+zt.count-mt.start):(++Rt,j[Rt]=zt)}j.length=Rt+1;const ot=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Et=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let st=0,mt=j.length;st<mt;st++){const zt=j[st],Tt=Math.floor(zt.start/4),ut=Math.ceil(zt.count/4),Yt=Tt%T.width,B=Math.floor(Tt/T.width),rt=ut,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,Yt,B,rt,ct,W,Y,T.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Et)}}function K(D,T,W){let Y=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=n.TEXTURE_3D);const $=Wt(D,T),j=T.source;e.bindTexture(Y,D.__webglTexture,n.TEXTURE0+W);const Rt=i.get(j);if(j.version!==Rt.__version||$===!0){e.activeTexture(n.TEXTURE0+W);const ot=le.getPrimaries(le.workingColorSpace),wt=T.colorSpace===Ki?null:le.getPrimaries(T.colorSpace),Et=T.colorSpace===Ki||ot===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let st=x(T.image,!1,s.maxTextureSize);st=Qe(T,st);const mt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type);let Tt=_(T.internalFormat,mt,zt,T.colorSpace,T.isVideoTexture);Ct(Y,T);let ut;const Yt=T.mipmaps,B=T.isVideoTexture!==!0,rt=Rt.__version===void 0||$===!0,ct=j.dataReady,xt=w(T,st);if(T.isDepthTexture)Tt=y(T.format===mo,T.type),rt&&(B?e.texStorage2D(n.TEXTURE_2D,1,Tt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Tt,st.width,st.height,0,mt,zt,null));else if(T.isDataTexture)if(Yt.length>0){B&&rt&&e.texStorage2D(n.TEXTURE_2D,xt,Tt,Yt[0].width,Yt[0].height);for(let et=0,Z=Yt.length;et<Z;et++)ut=Yt[et],B?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ut.width,ut.height,mt,zt,ut.data):e.texImage2D(n.TEXTURE_2D,et,Tt,ut.width,ut.height,0,mt,zt,ut.data);T.generateMipmaps=!1}else B?(rt&&e.texStorage2D(n.TEXTURE_2D,xt,Tt,st.width,st.height),ct&&Xt(T,st,mt,zt)):e.texImage2D(n.TEXTURE_2D,0,Tt,st.width,st.height,0,mt,zt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Tt,Yt[0].width,Yt[0].height,st.depth);for(let et=0,Z=Yt.length;et<Z;et++)if(ut=Yt[et],T.format!==Cn)if(mt!==null)if(B){if(ct)if(T.layerUpdates.size>0){const _t=jf(ut.width,ut.height,T.format,T.type);for(const jt of T.layerUpdates){const _e=ut.data.subarray(jt*_t/ut.data.BYTES_PER_ELEMENT,(jt+1)*_t/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,jt,ut.width,ut.height,1,mt,_e)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,st.depth,mt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Tt,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,st.depth,mt,zt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Tt,ut.width,ut.height,st.depth,0,mt,zt,ut.data)}else{B&&rt&&e.texStorage2D(n.TEXTURE_2D,xt,Tt,Yt[0].width,Yt[0].height);for(let et=0,Z=Yt.length;et<Z;et++)ut=Yt[et],T.format!==Cn?mt!==null?B?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,ut.width,ut.height,mt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Tt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ut.width,ut.height,mt,zt,ut.data):e.texImage2D(n.TEXTURE_2D,et,Tt,ut.width,ut.height,0,mt,zt,ut.data)}else if(T.isDataArrayTexture)if(B){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Tt,st.width,st.height,st.depth),ct)if(T.layerUpdates.size>0){const et=jf(st.width,st.height,T.format,T.type);for(const Z of T.layerUpdates){const _t=st.data.subarray(Z*et/st.data.BYTES_PER_ELEMENT,(Z+1)*et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,st.width,st.height,1,mt,zt,_t)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,zt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,st.width,st.height,st.depth,0,mt,zt,st.data);else if(T.isData3DTexture)B?(rt&&e.texStorage3D(n.TEXTURE_3D,xt,Tt,st.width,st.height,st.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,zt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,st.width,st.height,st.depth,0,mt,zt,st.data);else if(T.isFramebufferTexture){if(rt)if(B)e.texStorage2D(n.TEXTURE_2D,xt,Tt,st.width,st.height);else{let et=st.width,Z=st.height;for(let _t=0;_t<xt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Tt,et,Z,0,mt,zt,null),et>>=1,Z>>=1}}else if(Yt.length>0){if(B&&rt){const et=Be(Yt[0]);e.texStorage2D(n.TEXTURE_2D,xt,Tt,et.width,et.height)}for(let et=0,Z=Yt.length;et<Z;et++)ut=Yt[et],B?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,mt,zt,ut):e.texImage2D(n.TEXTURE_2D,et,Tt,mt,zt,ut);T.generateMipmaps=!1}else if(B){if(rt){const et=Be(st);e.texStorage2D(n.TEXTURE_2D,xt,Tt,et.width,et.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,zt,st)}else e.texImage2D(n.TEXTURE_2D,0,Tt,mt,zt,st);M(T)&&g(Y),Rt.__version=j.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function J(D,T,W){if(T.image.length!==6)return;const Y=Wt(D,T),$=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);const j=i.get($);if($.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+W);const Rt=le.getPrimaries(le.workingColorSpace),ot=T.colorSpace===Ki?null:le.getPrimaries(T.colorSpace),wt=T.colorSpace===Ki||Rt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Et=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!Et&&!st?mt[Z]=x(T.image[Z],!0,s.maxCubemapSize):mt[Z]=st?T.image[Z].image:T.image[Z],mt[Z]=Qe(T,mt[Z]);const zt=mt[0],Tt=r.convert(T.format,T.colorSpace),ut=r.convert(T.type),Yt=_(T.internalFormat,Tt,ut,T.colorSpace),B=T.isVideoTexture!==!0,rt=j.__version===void 0||Y===!0,ct=$.dataReady;let xt=w(T,zt);Ct(n.TEXTURE_CUBE_MAP,T);let et;if(Et){B&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Yt,zt.width,zt.height);for(let Z=0;Z<6;Z++){et=mt[Z].mipmaps;for(let _t=0;_t<et.length;_t++){const jt=et[_t];T.format!==Cn?Tt!==null?B?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,jt.width,jt.height,Tt,jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Yt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,jt.width,jt.height,Tt,ut,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Yt,jt.width,jt.height,0,Tt,ut,jt.data)}}}else{if(et=T.mipmaps,B&&rt){et.length>0&&xt++;const Z=Be(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Yt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(st){B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,Tt,ut,mt[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Yt,mt[Z].width,mt[Z].height,0,Tt,ut,mt[Z].data);for(let _t=0;_t<et.length;_t++){const _e=et[_t].image[Z].image;B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,_e.width,_e.height,Tt,ut,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Yt,_e.width,_e.height,0,Tt,ut,_e.data)}}else{B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Tt,ut,mt[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Yt,Tt,ut,mt[Z]);for(let _t=0;_t<et.length;_t++){const jt=et[_t];B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Tt,ut,jt.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Yt,Tt,ut,jt.image[Z])}}}M(T)&&g(n.TEXTURE_CUBE_MAP),j.__version=$.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function gt(D,T,W,Y,$,j){const Rt=r.convert(W.format,W.colorSpace),ot=r.convert(W.type),wt=_(W.internalFormat,Rt,ot,W.colorSpace),Et=i.get(T),st=i.get(W);if(st.__renderTarget=T,!Et.__hasExternalTextures){const mt=Math.max(1,T.width>>j),zt=Math.max(1,T.height>>j);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,j,wt,mt,zt,T.depth,0,Rt,ot,null):e.texImage2D($,j,wt,mt,zt,0,Rt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),bt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,st.__webglTexture,0,Ie(T)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,st.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(D,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){const Y=T.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,j=y(T.stencilBuffer,$),Rt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=Ie(T);bt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,j,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,j,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,j,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,D)}else{const Y=T.textures;for(let $=0;$<Y.length;$++){const j=Y[$],Rt=r.convert(j.format,j.colorSpace),ot=r.convert(j.type),wt=_(j.internalFormat,Rt,ot,j.colorSpace),Et=Ie(T);W&&bt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,wt,T.width,T.height):bt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,wt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);const $=Y.__webglTexture,j=Ie(T);if(T.depthTexture.format===po)bt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(T.depthTexture.format===mo)bt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function ne(D){const T=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const Y=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){const $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=Y}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const Y=D.texture.mipmaps;Y&&Y.length>0?At(T.__webglFramebuffer[0],D):At(T.__webglFramebuffer,D)}else if(W){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=n.createRenderbuffer(),Ot(T.__webglDepthbuffer[Y],D,!1);else{const $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}else{const Y=D.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ot(T.__webglDepthbuffer,D,!1);else{const $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function He(D,T,W){const Y=i.get(D);T!==void 0&&gt(Y.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ne(D)}function z(D){const T=D.texture,W=i.get(D),Y=i.get(T);D.addEventListener("dispose",I);const $=D.textures,j=D.isWebGLCubeRenderTarget===!0,Rt=$.length>1;if(Rt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=T.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[ot]=[];for(let wt=0;wt<T.mipmaps.length;wt++)W.__webglFramebuffer[ot][wt]=n.createFramebuffer()}else W.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let ot=0;ot<T.mipmaps.length;ot++)W.__webglFramebuffer[ot]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let ot=0,wt=$.length;ot<wt;ot++){const Et=i.get($[ot]);Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&bt(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ot=0;ot<$.length;ot++){const wt=$[ot];W.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ot]);const Et=r.convert(wt.format,wt.colorSpace),st=r.convert(wt.type),mt=_(wt.internalFormat,Et,st,wt.colorSpace,D.isXRRenderTarget===!0),zt=Ie(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,mt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,W.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ct(n.TEXTURE_CUBE_MAP,T);for(let ot=0;ot<6;ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)gt(W.__webglFramebuffer[ot][wt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt);else gt(W.__webglFramebuffer[ot],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);M(T)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ot=0,wt=$.length;ot<wt;ot++){const Et=$[ot],st=i.get(Et);let mt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),Ct(mt,Et),gt(W.__webglFramebuffer,D,Et,n.COLOR_ATTACHMENT0+ot,mt,0),M(Et)&&g(mt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),Ct(ot,T),T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)gt(W.__webglFramebuffer[wt],D,T,n.COLOR_ATTACHMENT0,ot,wt);else gt(W.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,ot,0);M(T)&&g(ot),e.unbindTexture()}D.depthBuffer&&ne(D)}function Pe(D){const T=D.textures;for(let W=0,Y=T.length;W<Y;W++){const $=T[W];if(M($)){const j=A(D),Rt=i.get($).__webglTexture;e.bindTexture(j,Rt),g(j),e.unbindTexture()}}}const Kt=[],kt=[];function St(D){if(D.samples>0){if(bt(D)===!1){const T=D.textures,W=D.width,Y=D.height;let $=n.COLOR_BUFFER_BIT;const j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(D),ot=T.length>1;if(ot)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const wt=D.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const st=i.get(T[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,W,Y,0,0,W,Y,$,n.NEAREST),c===!0&&(Kt.length=0,kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Kt.push(j),kt.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,kt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const st=i.get(T[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ie(D){return Math.min(s.maxSamples,D.samples)}function bt(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $t(D){const T=o.render.frame;f.get(D)!==T&&(f.set(D,T),D.update())}function Qe(D,T){const W=D.colorSpace,Y=D.format,$=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==yr&&W!==Ki&&(le.getTransfer(W)===ge?(Y!==Cn||$!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function Be(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=b,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=He,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=bt}function Zx(n,t){function e(i,s=Ki){let r;const o=le.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ch)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===fo)return n.UNSIGNED_SHORT;if(i===ah)return n.INT;if(i===Us)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===zs)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===ju)return n.RGB;if(i===Cn)return n.RGBA;if(i===po)return n.DEPTH_COMPONENT;if(i===mo)return n.DEPTH_STENCIL;if(i===hh)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===Ku)return n.RG;if(i===uh)return n.RG_INTEGER;if(i===dh)return n.RGBA_INTEGER;if(i===fa||i===ua||i===da||i===pa)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===xc||i===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vc||i===xc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yc||i===_c||i===Sc||i===bc||i===Ac||i===wc||i===Ec||i===Tc||i===Rc||i===Cc||i===Pc||i===Ic||i===Uc||i===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ic)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dc||i===Nc||i===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Dc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oc||i===zc||i===Bc||i===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`;class tM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new cd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Jn({vertexShader:Qx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eM extends Rr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,v=null;const x=typeof XRWebGLBinding<"u",M=new tM,g={},A=e.getContextAttributes();let _=null,y=null;const w=[],E=[],I=new ht;let R=null;const m=new un;m.viewport=new oe;const p=new un;p.viewport=new oe;const S=[m,p],b=new _1;let U=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=w[K];return J===void 0&&(J=new Il,w[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=w[K];return J===void 0&&(J=new Il,w[K]=J),J.getGripSpace()},this.getHand=function(K){let J=w[K];return J===void 0&&(J=new Il,w[K]=J),J.getHandSpace()};function N(K){const J=E.indexOf(K.inputSource);if(J===-1)return;const gt=w[J];gt!==void 0&&(gt.update(K.inputSource,K.frame,l||o),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let K=0;K<w.length;K++){const J=E[K];J!==null&&(E[K]=null,w[K].disconnect(J))}U=null,C=null,M.reset();for(const K in g)delete g[K];t.setRenderTarget(_),d=null,u=null,h=null,s=null,y=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),A.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ot=null,At=null;A.depth&&(At=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=A.stencil?mo:po,Ot=A.stencil?uo:Us);const ne={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(ne),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ss(u.textureWidth,u.textureHeight,{format:Cn,type:dn,depthTexture:new ld(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ss(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function G(K){for(let J=0;J<K.removed.length;J++){const gt=K.removed[J],Ot=E.indexOf(gt);Ot>=0&&(E[Ot]=null,w[Ot].disconnect(gt))}for(let J=0;J<K.added.length;J++){const gt=K.added[J];let Ot=E.indexOf(gt);if(Ot===-1){for(let ne=0;ne<w.length;ne++)if(ne>=E.length){E.push(gt),Ot=ne;break}else if(E[ne]===null){E[ne]=gt,Ot=ne;break}if(Ot===-1)break}const At=w[Ot];At&&At.connect(gt)}}const k=new L,Q=new L;function it(K,J,gt){k.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(gt.matrixWorld);const Ot=k.distanceTo(Q),At=J.projectionMatrix.elements,ne=gt.projectionMatrix.elements,He=At[14]/(At[10]-1),z=At[14]/(At[10]+1),Pe=(At[9]+1)/At[5],Kt=(At[9]-1)/At[5],kt=(At[8]-1)/At[0],St=(ne[8]+1)/ne[0],Ie=He*kt,bt=He*St,$t=Ot/(-kt+St),Qe=$t*-kt;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qe),K.translateZ($t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Be=He+$t,D=z+$t,T=Ie-Qe,W=bt+(Ot-Qe),Y=Pe*z/D*Be,$=Kt*z/D*Be;K.projectionMatrix.makePerspective(T,W,Y,$,Be,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,gt=K.far;M.texture!==null&&(M.depthNear>0&&(J=M.depthNear),M.depthFar>0&&(gt=M.depthFar)),b.near=p.near=m.near=J,b.far=p.far=m.far=gt,(U!==b.near||C!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,C=b.far),b.layers.mask=K.layers.mask|6,m.layers.mask=b.layers.mask&3,p.layers.mask=b.layers.mask&5;const Ot=K.parent,At=b.cameras;dt(b,Ot);for(let ne=0;ne<At.length;ne++)dt(At[ne],Ot);At.length===2?it(b,m,p):b.projectionMatrix.copy(m.projectionMatrix),Ct(K,b,Ot)};function Ct(K,J,gt){gt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_r*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)},this.getCameraTexture=function(K){return g[K]};let Wt=null;function qt(K,J){if(f=J.getViewerPose(l||o),v=J,f!==null){const gt=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ot=!1;gt.length!==b.cameras.length&&(b.cameras.length=0,Ot=!0);for(let z=0;z<gt.length;z++){const Pe=gt[z];let Kt=null;if(d!==null)Kt=d.getViewport(Pe);else{const St=h.getViewSubImage(u,Pe);Kt=St.viewport,z===0&&(t.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(y))}let kt=S[z];kt===void 0&&(kt=new un,kt.layers.enable(z),kt.viewport=new oe,S[z]=kt),kt.matrix.fromArray(Pe.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Pe.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),z===0&&(b.matrix.copy(kt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ot===!0&&b.cameras.push(kt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const z=h.getDepthInformation(gt[0]);z&&z.isValid&&z.texture&&M.init(z,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let z=0;z<gt.length;z++){const Pe=gt[z].camera;if(Pe){let Kt=g[Pe];Kt||(Kt=new cd,g[Pe]=Kt);const kt=h.getCameraImage(Pe);Kt.sourceTexture=kt}}}}for(let gt=0;gt<w.length;gt++){const Ot=E[gt],At=w[gt];Ot!==null&&At!==void 0&&At.update(Ot,J,l||o)}Wt&&Wt(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),v=null}const Xt=new pd;Xt.setAnimationLoop(qt),this.setAnimationLoop=function(K){Wt=K},this.dispose=function(){}}}const gs=new yn,nM=new ee;function iM(n,t){function e(M,g){M.matrixAutoUpdate===!0&&M.updateMatrix(),g.value.copy(M.matrix)}function i(M,g){g.color.getRGB(M.fogColor.value,nd(n)),g.isFog?(M.fogNear.value=g.near,M.fogFar.value=g.far):g.isFogExp2&&(M.fogDensity.value=g.density)}function s(M,g,A,_,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(M,g):g.isMeshToonMaterial?(r(M,g),h(M,g)):g.isMeshPhongMaterial?(r(M,g),f(M,g)):g.isMeshStandardMaterial?(r(M,g),u(M,g),g.isMeshPhysicalMaterial&&d(M,g,y)):g.isMeshMatcapMaterial?(r(M,g),v(M,g)):g.isMeshDepthMaterial?r(M,g):g.isMeshDistanceMaterial?(r(M,g),x(M,g)):g.isMeshNormalMaterial?r(M,g):g.isLineBasicMaterial?(o(M,g),g.isLineDashedMaterial&&a(M,g)):g.isPointsMaterial?c(M,g,A,_):g.isSpriteMaterial?l(M,g):g.isShadowMaterial?(M.color.value.copy(g.color),M.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(M,g){M.opacity.value=g.opacity,g.color&&M.diffuse.value.copy(g.color),g.emissive&&M.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(M.map.value=g.map,e(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,e(g.alphaMap,M.alphaMapTransform)),g.bumpMap&&(M.bumpMap.value=g.bumpMap,e(g.bumpMap,M.bumpMapTransform),M.bumpScale.value=g.bumpScale,g.side===xn&&(M.bumpScale.value*=-1)),g.normalMap&&(M.normalMap.value=g.normalMap,e(g.normalMap,M.normalMapTransform),M.normalScale.value.copy(g.normalScale),g.side===xn&&M.normalScale.value.negate()),g.displacementMap&&(M.displacementMap.value=g.displacementMap,e(g.displacementMap,M.displacementMapTransform),M.displacementScale.value=g.displacementScale,M.displacementBias.value=g.displacementBias),g.emissiveMap&&(M.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,M.emissiveMapTransform)),g.specularMap&&(M.specularMap.value=g.specularMap,e(g.specularMap,M.specularMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest);const A=t.get(g),_=A.envMap,y=A.envMapRotation;_&&(M.envMap.value=_,gs.copy(y),gs.x*=-1,gs.y*=-1,gs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),M.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(gs)),M.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=g.reflectivity,M.ior.value=g.ior,M.refractionRatio.value=g.refractionRatio),g.lightMap&&(M.lightMap.value=g.lightMap,M.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,M.lightMapTransform)),g.aoMap&&(M.aoMap.value=g.aoMap,M.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,M.aoMapTransform))}function o(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,g.map&&(M.map.value=g.map,e(g.map,M.mapTransform))}function a(M,g){M.dashSize.value=g.dashSize,M.totalSize.value=g.dashSize+g.gapSize,M.scale.value=g.scale}function c(M,g,A,_){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.size.value=g.size*A,M.scale.value=_*.5,g.map&&(M.map.value=g.map,e(g.map,M.uvTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,e(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function l(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.rotation.value=g.rotation,g.map&&(M.map.value=g.map,e(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,e(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function f(M,g){M.specular.value.copy(g.specular),M.shininess.value=Math.max(g.shininess,1e-4)}function h(M,g){g.gradientMap&&(M.gradientMap.value=g.gradientMap)}function u(M,g){M.metalness.value=g.metalness,g.metalnessMap&&(M.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,M.metalnessMapTransform)),M.roughness.value=g.roughness,g.roughnessMap&&(M.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,M.roughnessMapTransform)),g.envMap&&(M.envMapIntensity.value=g.envMapIntensity)}function d(M,g,A){M.ior.value=g.ior,g.sheen>0&&(M.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),M.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(M.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,M.sheenColorMapTransform)),g.sheenRoughnessMap&&(M.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,M.sheenRoughnessMapTransform))),g.clearcoat>0&&(M.clearcoat.value=g.clearcoat,M.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(M.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,M.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(M.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&M.clearcoatNormalScale.value.negate())),g.dispersion>0&&(M.dispersion.value=g.dispersion),g.iridescence>0&&(M.iridescence.value=g.iridescence,M.iridescenceIOR.value=g.iridescenceIOR,M.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(M.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,M.iridescenceMapTransform)),g.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),g.transmission>0&&(M.transmission.value=g.transmission,M.transmissionSamplerMap.value=A.texture,M.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(M.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,M.transmissionMapTransform)),M.thickness.value=g.thickness,g.thicknessMap&&(M.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=g.attenuationDistance,M.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(M.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(M.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=g.specularIntensity,M.specularColor.value.copy(g.specularColor),g.specularColorMap&&(M.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,M.specularColorMapTransform)),g.specularIntensityMap&&(M.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,M.specularIntensityMapTransform))}function v(M,g){g.matcap&&(M.matcap.value=g.matcap)}function x(M,g){const A=t.get(g).light;M.referencePosition.value.setFromMatrixPosition(A.matrixWorld),M.nearDistance.value=A.shadow.camera.near,M.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,_){const y=_.program;i.uniformBlockBinding(A,y)}function l(A,_){let y=s[A.id];y===void 0&&(v(A),y=f(A),s[A.id]=y,A.addEventListener("dispose",M));const w=_.program;i.updateUBOMapping(A,w);const E=t.render.frame;r[A.id]!==E&&(u(A),r[A.id]=E)}function f(A){const _=h();A.__bindingPointIndex=_;const y=n.createBuffer(),w=A.__size,E=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){const _=s[A.id],y=A.uniforms,w=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,I=y.length;E<I;E++){const R=Array.isArray(y[E])?y[E]:[y[E]];for(let m=0,p=R.length;m<p;m++){const S=R[m];if(d(S,E,m,w)===!0){const b=S.__offset,U=Array.isArray(S.value)?S.value:[S.value];let C=0;for(let N=0;N<U.length;N++){const O=U[N],G=x(O);typeof O=="number"||typeof O=="boolean"?(S.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,b+C,S.__data)):O.isMatrix3?(S.__data[0]=O.elements[0],S.__data[1]=O.elements[1],S.__data[2]=O.elements[2],S.__data[3]=0,S.__data[4]=O.elements[3],S.__data[5]=O.elements[4],S.__data[6]=O.elements[5],S.__data[7]=0,S.__data[8]=O.elements[6],S.__data[9]=O.elements[7],S.__data[10]=O.elements[8],S.__data[11]=0):(O.toArray(S.__data,C),C+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,_,y,w){const E=A.value,I=_+"_"+y;if(w[I]===void 0)return typeof E=="number"||typeof E=="boolean"?w[I]=E:w[I]=E.clone(),!0;{const R=w[I];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return w[I]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function v(A){const _=A.uniforms;let y=0;const w=16;for(let I=0,R=_.length;I<R;I++){const m=Array.isArray(_[I])?_[I]:[_[I]];for(let p=0,S=m.length;p<S;p++){const b=m[p],U=Array.isArray(b.value)?b.value:[b.value];for(let C=0,N=U.length;C<N;C++){const O=U[C],G=x(O),k=y%w,Q=k%G.boundary,it=k+Q;y+=Q,it!==0&&w-it<G.storage&&(y+=w-it),b.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=y,y+=G.storage}}}const E=y%w;return E>0&&(y+=w-E),A.__size=y,A.__cache={},this}function x(A){const _={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(_.boundary=4,_.storage=4):A.isVector2?(_.boundary=8,_.storage=8):A.isVector3||A.isColor?(_.boundary=16,_.storage=12):A.isVector4?(_.boundary=16,_.storage=16):A.isMatrix3?(_.boundary=48,_.storage=48):A.isMatrix4?(_.boundary=64,_.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),_}function M(A){const _=A.target;_.removeEventListener("dispose",M);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(const A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class rM{constructor(t={}){const{canvas:e=cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const v=new Uint32Array(4),x=new Int32Array(4);let M=null,g=null;const A=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let w=!1;this._outputColorSpace=Ve;let E=0,I=0,R=null,m=-1,p=null;const S=new oe,b=new oe;let U=null;const C=new Ut(0);let N=0,O=e.width,G=e.height,k=1,Q=null,it=null;const dt=new oe(0,0,O,G),Ct=new oe(0,0,O,G);let Wt=!1;const qt=new xh;let Xt=!1,K=!1;const J=new ee,gt=new L,Ot=new oe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function He(){return R===null?k:1}let z=i;function Pe(P,V){return e.getContext(P,V)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oh}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",et,!1),z===null){const V="webgl2";if(z=Pe(V,P),z===null)throw Pe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Kt,kt,St,Ie,bt,$t,Qe,Be,D,T,W,Y,$,j,Rt,ot,wt,Et,st,mt,zt,Tt,ut,Yt;function B(){Kt=new mv(z),Kt.init(),Tt=new Zx(z,Kt),kt=new lv(z,Kt,t,Tt),St=new Yx(z,Kt),kt.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),Ie=new xv(z),bt=new Fx,$t=new Jx(z,Kt,St,bt,kt,Tt,Ie),Qe=new hv(y),Be=new pv(y),D=new A1(z),ut=new ov(z,D),T=new gv(z,D,Ie,ut),W=new yv(z,T,D,Ie),st=new Mv(z,kt,$t),ot=new cv(bt),Y=new Nx(y,Qe,Be,Kt,kt,ut,ot),$=new iM(y,bt),j=new zx,Rt=new Wx(Kt),Et=new rv(y,Qe,Be,St,W,d,c),wt=new jx(y,W,kt),Yt=new sM(z,Ie,kt,St),mt=new av(z,Kt,Ie),zt=new vv(z,Kt,Ie),Ie.programs=Y.programs,y.capabilities=kt,y.extensions=Kt,y.properties=bt,y.renderLists=j,y.shadowMap=wt,y.state=St,y.info=Ie}B();const rt=new eM(y,z);this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const P=Kt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Kt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(O,G,!1))},this.getSize=function(P){return P.set(O,G)},this.setSize=function(P,V,q=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,G=V,e.width=Math.floor(P*k),e.height=Math.floor(V*k),q===!0&&(e.style.width=P+"px",e.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(O*k,G*k).floor()},this.setDrawingBufferSize=function(P,V,q){O=P,G=V,k=q,e.width=Math.floor(P*q),e.height=Math.floor(V*q),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(S)},this.getViewport=function(P){return P.copy(dt)},this.setViewport=function(P,V,q,X){P.isVector4?dt.set(P.x,P.y,P.z,P.w):dt.set(P,V,q,X),St.viewport(S.copy(dt).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(Ct)},this.setScissor=function(P,V,q,X){P.isVector4?Ct.set(P.x,P.y,P.z,P.w):Ct.set(P,V,q,X),St.scissor(b.copy(Ct).multiplyScalar(k).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(P){St.setScissorTest(Wt=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){it=P},this.getClearColor=function(P){return P.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,q=!0){let X=0;if(P){let H=!1;if(R!==null){const nt=R.texture.format;H=nt===dh||nt===uh||nt===fh}if(H){const nt=R.texture.type,pt=nt===dn||nt===Us||nt===fo||nt===uo||nt===lh||nt===ch,yt=Et.getClearColor(),vt=Et.getClearAlpha(),Ft=yt.r,Vt=yt.g,Pt=yt.b;pt?(v[0]=Ft,v[1]=Vt,v[2]=Pt,v[3]=vt,z.clearBufferuiv(z.COLOR,0,v)):(x[0]=Ft,x[1]=Vt,x[2]=Pt,x[3]=vt,z.clearBufferiv(z.COLOR,0,x))}else X|=z.COLOR_BUFFER_BIT}V&&(X|=z.DEPTH_BUFFER_BIT),q&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Et.dispose(),j.dispose(),Rt.dispose(),bt.dispose(),Qe.dispose(),Be.dispose(),W.dispose(),ut.dispose(),Yt.dispose(),Y.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",hi),rt.removeEventListener("sessionend",Zh),cs.stop()};function ct(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const P=Ie.autoReset,V=wt.enabled,q=wt.autoUpdate,X=wt.needsUpdate,H=wt.type;B(),Ie.autoReset=P,wt.enabled=V,wt.autoUpdate=q,wt.needsUpdate=X,wt.type=H}function et(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Z(P){const V=P.target;V.removeEventListener("dispose",Z),_t(V)}function _t(P){jt(P),bt.remove(P)}function jt(P){const V=bt.get(P).programs;V!==void 0&&(V.forEach(function(q){Y.releaseProgram(q)}),P.isShaderMaterial&&Y.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,q,X,H,nt){V===null&&(V=At);const pt=H.isMesh&&H.matrixWorld.determinant()<0,yt=J0(P,V,q,X,H);St.setMaterial(X,pt);let vt=q.index,Ft=1;if(X.wireframe===!0){if(vt=T.getWireframeAttribute(q),vt===void 0)return;Ft=2}const Vt=q.drawRange,Pt=q.attributes.position;let re=Vt.start*Ft,pe=(Vt.start+Vt.count)*Ft;nt!==null&&(re=Math.max(re,nt.start*Ft),pe=Math.min(pe,(nt.start+nt.count)*Ft)),vt!==null?(re=Math.max(re,0),pe=Math.min(pe,vt.count)):Pt!=null&&(re=Math.max(re,0),pe=Math.min(pe,Pt.count));const Fe=pe-re;if(Fe<0||Fe===1/0)return;ut.setup(H,X,yt,q,vt);let Ae,Me=mt;if(vt!==null&&(Ae=D.get(vt),Me=zt,Me.setIndex(Ae)),H.isMesh)X.wireframe===!0?(St.setLineWidth(X.wireframeLinewidth*He()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(H.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),St.setLineWidth(Lt*He()),H.isLineSegments?Me.setMode(z.LINES):H.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else H.isPoints?Me.setMode(z.POINTS):H.isSprite&&Me.setMode(z.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))Me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Lt=H._multiDrawStarts,Le=H._multiDrawCounts,ae=H._multiDrawCount,_n=vt?D.get(vt).bytesPerElement:1,Vs=bt.get(X).currentProgram.getUniforms();for(let Sn=0;Sn<ae;Sn++)Vs.setValue(z,"_gl_DrawID",Sn),Me.render(Lt[Sn]/_n,Le[Sn])}else if(H.isInstancedMesh)Me.renderInstances(re,Fe,H.count);else if(q.isInstancedBufferGeometry){const Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Le=Math.min(q.instanceCount,Lt);Me.renderInstances(re,Fe,Le)}else Me.render(re,Fe)};function _e(P,V,q){P.transparent===!0&&P.side===Ne&&P.forceSinglePass===!1?(P.side=xn,P.needsUpdate=!0,Io(P,V,q),P.side=Ui,P.needsUpdate=!0,Io(P,V,q),P.side=Ne):Io(P,V,q)}this.compile=function(P,V,q=null){q===null&&(q=P),g=Rt.get(q),g.init(V),_.push(g),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),P!==q&&P.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();const X=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const nt=H.material;if(nt)if(Array.isArray(nt))for(let pt=0;pt<nt.length;pt++){const yt=nt[pt];_e(yt,q,H),X.add(yt)}else _e(nt,q,H),X.add(nt)}),g=_.pop(),X},this.compileAsync=function(P,V,q=null){const X=this.compile(P,V,q);return new Promise(H=>{function nt(){if(X.forEach(function(pt){bt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){H(P);return}setTimeout(nt,10)}Kt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let he=null;function xi(P){he&&he(P)}function hi(){cs.stop()}function Zh(){cs.start()}const cs=new pd;cs.setAnimationLoop(xi),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(P){he=P,rt.setAnimationLoop(P),P===null?cs.stop():cs.start()},rt.addEventListener("sessionstart",hi),rt.addEventListener("sessionend",Zh),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(V),V=rt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,V,R),g=Rt.get(P,_.length),g.init(V),_.push(g),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),qt.setFromProjectionMatrix(J,pi,V.reversedDepth),K=this.localClippingEnabled,Xt=ot.init(this.clippingPlanes,K),M=j.get(P,A.length),M.init(),A.push(M),rt.enabled===!0&&rt.isPresenting===!0){const nt=y.xr.getDepthSensingMesh();nt!==null&&ll(nt,V,-1/0,y.sortObjects)}ll(P,V,0,y.sortObjects),M.finish(),y.sortObjects===!0&&M.sort(Q,it),ne=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ne&&Et.addToRenderList(M,P),this.info.render.frame++,Xt===!0&&ot.beginShadows();const q=g.state.shadowsArray;wt.render(q,P,V),Xt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=M.opaque,H=M.transmissive;if(g.setupLights(),V.isArrayCamera){const nt=V.cameras;if(H.length>0)for(let pt=0,yt=nt.length;pt<yt;pt++){const vt=nt[pt];$h(X,H,P,vt)}ne&&Et.render(P);for(let pt=0,yt=nt.length;pt<yt;pt++){const vt=nt[pt];Qh(M,P,vt,vt.viewport)}}else H.length>0&&$h(X,H,P,V),ne&&Et.render(P),Qh(M,P,V);R!==null&&I===0&&($t.updateMultisampleRenderTarget(R),$t.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(y,P,V),ut.resetDefaultState(),m=-1,p=null,_.pop(),_.length>0?(g=_[_.length-1],Xt===!0&&ot.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,A.pop(),A.length>0?M=A[A.length-1]:M=null};function ll(P,V,q,X){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||qt.intersectsSprite(P)){X&&Ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4(J);const pt=W.update(P),yt=P.material;yt.visible&&M.push(P,pt,yt,q,Ot.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||qt.intersectsObject(P))){const pt=W.update(P),yt=P.material;if(X&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ot.copy(P.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ot.copy(pt.boundingSphere.center)),Ot.applyMatrix4(P.matrixWorld).applyMatrix4(J)),Array.isArray(yt)){const vt=pt.groups;for(let Ft=0,Vt=vt.length;Ft<Vt;Ft++){const Pt=vt[Ft],re=yt[Pt.materialIndex];re&&re.visible&&M.push(P,pt,re,q,Ot.z,Pt)}}else yt.visible&&M.push(P,pt,yt,q,Ot.z,null)}}const nt=P.children;for(let pt=0,yt=nt.length;pt<yt;pt++)ll(nt[pt],V,q,X)}function Qh(P,V,q,X){const H=P.opaque,nt=P.transmissive,pt=P.transparent;g.setupLightsView(q),Xt===!0&&ot.setGlobalState(y.clippingPlanes,q),X&&St.viewport(S.copy(X)),H.length>0&&Po(H,V,q),nt.length>0&&Po(nt,V,q),pt.length>0&&Po(pt,V,q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function $h(P,V,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new ss(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?zs:dn,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const nt=g.state.transmissionRenderTarget[X.id],pt=X.viewport||S;nt.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);const yt=y.getRenderTarget(),vt=y.getActiveCubeFace(),Ft=y.getActiveMipmapLevel();y.setRenderTarget(nt),y.getClearColor(C),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),ne&&Et.render(q);const Vt=y.toneMapping;y.toneMapping=ts;const Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),Xt===!0&&ot.setGlobalState(y.clippingPlanes,X),Po(P,q,X),$t.updateMultisampleRenderTarget(nt),$t.updateRenderTargetMipmap(nt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let pe=0,Fe=V.length;pe<Fe;pe++){const Ae=V[pe],Me=Ae.object,Lt=Ae.geometry,Le=Ae.material,ae=Ae.group;if(Le.side===Ne&&Me.layers.test(X.layers)){const _n=Le.side;Le.side=xn,Le.needsUpdate=!0,tf(Me,q,X,Lt,Le,ae),Le.side=_n,Le.needsUpdate=!0,re=!0}}re===!0&&($t.updateMultisampleRenderTarget(nt),$t.updateRenderTargetMipmap(nt))}y.setRenderTarget(yt,vt,Ft),y.setClearColor(C,N),Pt!==void 0&&(X.viewport=Pt),y.toneMapping=Vt}function Po(P,V,q){const X=V.isScene===!0?V.overrideMaterial:null;for(let H=0,nt=P.length;H<nt;H++){const pt=P[H],yt=pt.object,vt=pt.geometry,Ft=pt.group;let Vt=pt.material;Vt.allowOverride===!0&&X!==null&&(Vt=X),yt.layers.test(q.layers)&&tf(yt,V,q,vt,Vt,Ft)}}function tf(P,V,q,X,H,nt){P.onBeforeRender(y,V,q,X,H,nt),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(y,V,q,X,P,nt),H.transparent===!0&&H.side===Ne&&H.forceSinglePass===!1?(H.side=xn,H.needsUpdate=!0,y.renderBufferDirect(q,V,X,H,P,nt),H.side=Ui,H.needsUpdate=!0,y.renderBufferDirect(q,V,X,H,P,nt),H.side=Ne):y.renderBufferDirect(q,V,X,H,P,nt),P.onAfterRender(y,V,q,X,H,nt)}function Io(P,V,q){V.isScene!==!0&&(V=At);const X=bt.get(P),H=g.state.lights,nt=g.state.shadowsArray,pt=H.state.version,yt=Y.getParameters(P,H.state,nt,V,q),vt=Y.getProgramCacheKey(yt);let Ft=X.programs;X.environment=P.isMeshStandardMaterial?V.environment:null,X.fog=V.fog,X.envMap=(P.isMeshStandardMaterial?Be:Qe).get(P.envMap||X.environment),X.envMapRotation=X.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Ft===void 0&&(P.addEventListener("dispose",Z),Ft=new Map,X.programs=Ft);let Vt=Ft.get(vt);if(Vt!==void 0){if(X.currentProgram===Vt&&X.lightsStateVersion===pt)return nf(P,yt),Vt}else yt.uniforms=Y.getUniforms(P),P.onBeforeCompile(yt,y),Vt=Y.acquireProgram(yt,vt),Ft.set(vt,Vt),X.uniforms=yt.uniforms;const Pt=X.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Pt.clippingPlanes=ot.uniform),nf(P,yt),X.needsLights=Q0(P),X.lightsStateVersion=pt,X.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.lightProbe.value=H.state.probe,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.directionalShadowMap.value=H.state.directionalShadowMap,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotShadowMap.value=H.state.spotShadowMap,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMap.value=H.state.pointShadowMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Vt,X.uniformsList=null,Vt}function ef(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=ma.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function nf(P,V){const q=bt.get(P);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function J0(P,V,q,X,H){V.isScene!==!0&&(V=At),$t.resetTextureUnits();const nt=V.fog,pt=X.isMeshStandardMaterial?V.environment:null,yt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:yr,vt=(X.isMeshStandardMaterial?Be:Qe).get(X.envMap||pt),Ft=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Vt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,pe=!!q.morphAttributes.color;let Fe=ts;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Fe=y.toneMapping);const Ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=Ae!==void 0?Ae.length:0,Lt=bt.get(X),Le=g.state.lights;if(Xt===!0&&(K===!0||P!==p)){const cn=P===p&&X.id===m;ot.setState(X,P,cn)}let ae=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Le.state.version||Lt.outputColorSpace!==yt||H.isBatchedMesh&&Lt.batching===!1||!H.isBatchedMesh&&Lt.batching===!0||H.isBatchedMesh&&Lt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Lt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Lt.instancing===!1||!H.isInstancedMesh&&Lt.instancing===!0||H.isSkinnedMesh&&Lt.skinning===!1||!H.isSkinnedMesh&&Lt.skinning===!0||H.isInstancedMesh&&Lt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Lt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Lt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Lt.instancingMorph===!1&&H.morphTexture!==null||Lt.envMap!==vt||X.fog===!0&&Lt.fog!==nt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ot.numPlanes||Lt.numIntersection!==ot.numIntersection)||Lt.vertexAlphas!==Ft||Lt.vertexTangents!==Vt||Lt.morphTargets!==Pt||Lt.morphNormals!==re||Lt.morphColors!==pe||Lt.toneMapping!==Fe||Lt.morphTargetsCount!==Me)&&(ae=!0):(ae=!0,Lt.__version=X.version);let _n=Lt.currentProgram;ae===!0&&(_n=Io(X,V,H));let Vs=!1,Sn=!1,Nr=!1;const De=_n.getUniforms(),On=Lt.uniforms;if(St.useProgram(_n.program)&&(Vs=!0,Sn=!0,Nr=!0),X.id!==m&&(m=X.id,Sn=!0),Vs||p!==P){St.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),De.setValue(z,"projectionMatrix",P.projectionMatrix),De.setValue(z,"viewMatrix",P.matrixWorldInverse);const pn=De.map.cameraPosition;pn!==void 0&&pn.setValue(z,gt.setFromMatrixPosition(P.matrixWorld)),kt.logarithmicDepthBuffer&&De.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&De.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),p!==P&&(p=P,Sn=!0,Nr=!0)}if(H.isSkinnedMesh){De.setOptional(z,H,"bindMatrix"),De.setOptional(z,H,"bindMatrixInverse");const cn=H.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),De.setValue(z,"boneTexture",cn.boneTexture,$t))}H.isBatchedMesh&&(De.setOptional(z,H,"batchingTexture"),De.setValue(z,"batchingTexture",H._matricesTexture,$t),De.setOptional(z,H,"batchingIdTexture"),De.setValue(z,"batchingIdTexture",H._indirectTexture,$t),De.setOptional(z,H,"batchingColorTexture"),H._colorsTexture!==null&&De.setValue(z,"batchingColorTexture",H._colorsTexture,$t));const zn=q.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&st.update(H,q,_n),(Sn||Lt.receiveShadow!==H.receiveShadow)&&(Lt.receiveShadow=H.receiveShadow,De.setValue(z,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(On.envMap.value=vt,On.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&V.environment!==null&&(On.envMapIntensity.value=V.environmentIntensity),Sn&&(De.setValue(z,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&Z0(On,Nr),nt&&X.fog===!0&&$.refreshFogUniforms(On,nt),$.refreshMaterialUniforms(On,X,k,G,g.state.transmissionRenderTarget[P.id]),ma.upload(z,ef(Lt),On,$t)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ma.upload(z,ef(Lt),On,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&De.setValue(z,"center",H.center),De.setValue(z,"modelViewMatrix",H.modelViewMatrix),De.setValue(z,"normalMatrix",H.normalMatrix),De.setValue(z,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const cn=X.uniformsGroups;for(let pn=0,cl=cn.length;pn<cl;pn++){const hs=cn[pn];Yt.update(hs,_n),Yt.bind(hs,_n)}}return _n}function Z0(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Q0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,V,q){const X=bt.get(P);X.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),bt.get(P.texture).__webglTexture=V,bt.get(P.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){const q=bt.get(P);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};const $0=z.createFramebuffer();this.setRenderTarget=function(P,V=0,q=0){R=P,E=V,I=q;let X=!0,H=null,nt=!1,pt=!1;if(P){const vt=bt.get(P);if(vt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(vt.__webglFramebuffer===void 0)$t.setupRenderTarget(P);else if(vt.__hasExternalTextures)$t.rebindTextures(P,bt.get(P.texture).__webglTexture,bt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Pt=P.depthTexture;if(vt.__boundDepthTexture!==Pt){if(Pt!==null&&bt.has(Pt)&&(P.width!==Pt.image.width||P.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(P)}}const Ft=P.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(pt=!0);const Vt=bt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?H=Vt[V][q]:H=Vt[V],nt=!0):P.samples>0&&$t.useMultisampledRTT(P)===!1?H=bt.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?H=Vt[q]:H=Vt,S.copy(P.viewport),b.copy(P.scissor),U=P.scissorTest}else S.copy(dt).multiplyScalar(k).floor(),b.copy(Ct).multiplyScalar(k).floor(),U=Wt;if(q!==0&&(H=$0),St.bindFramebuffer(z.FRAMEBUFFER,H)&&X&&St.drawBuffers(P,H),St.viewport(S),St.scissor(b),St.setScissorTest(U),nt){const vt=bt.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,vt.__webglTexture,q)}else if(pt){const vt=V;for(let Ft=0;Ft<P.textures.length;Ft++){const Vt=bt.get(P.textures[Ft]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ft,Vt.__webglTexture,q,vt)}}else if(P!==null&&q!==0){const vt=bt.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,q)}m=-1},this.readRenderTargetPixels=function(P,V,q,X,H,nt,pt,yt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){St.bindFramebuffer(z.FRAMEBUFFER,vt);try{const Ft=P.textures[yt],Vt=Ft.format,Pt=Ft.type;if(!kt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-X&&q>=0&&q<=P.height-H&&(P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt),z.readPixels(V,q,X,H,Tt.convert(Vt),Tt.convert(Pt),nt))}finally{const Ft=R!==null?bt.get(R).__webglFramebuffer:null;St.bindFramebuffer(z.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(P,V,q,X,H,nt,pt,yt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt)if(V>=0&&V<=P.width-X&&q>=0&&q<=P.height-H){St.bindFramebuffer(z.FRAMEBUFFER,vt);const Ft=P.textures[yt],Vt=Ft.format,Pt=Ft.type;if(!kt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,re),z.bufferData(z.PIXEL_PACK_BUFFER,nt.byteLength,z.STREAM_READ),P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt),z.readPixels(V,q,X,H,Tt.convert(Vt),Tt.convert(Pt),0);const pe=R!==null?bt.get(R).__webglFramebuffer:null;St.bindFramebuffer(z.FRAMEBUFFER,pe);const Fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hm(z,Fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,re),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,nt),z.deleteBuffer(re),z.deleteSync(Fe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,q=0){const X=Math.pow(2,-q),H=Math.floor(P.image.width*X),nt=Math.floor(P.image.height*X),pt=V!==null?V.x:0,yt=V!==null?V.y:0;$t.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,pt,yt,H,nt),St.unbindTexture()};const tp=z.createFramebuffer(),ep=z.createFramebuffer();this.copyTextureToTexture=function(P,V,q=null,X=null,H=0,nt=null){nt===null&&(H!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=H,H=0):nt=0);let pt,yt,vt,Ft,Vt,Pt,re,pe,Fe;const Ae=P.isCompressedTexture?P.mipmaps[nt]:P.image;if(q!==null)pt=q.max.x-q.min.x,yt=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Vt=q.min.y,Pt=q.isBox3?q.min.z:0;else{const zn=Math.pow(2,-H);pt=Math.floor(Ae.width*zn),yt=Math.floor(Ae.height*zn),P.isDataArrayTexture?vt=Ae.depth:P.isData3DTexture?vt=Math.floor(Ae.depth*zn):vt=1,Ft=0,Vt=0,Pt=0}X!==null?(re=X.x,pe=X.y,Fe=X.z):(re=0,pe=0,Fe=0);const Me=Tt.convert(V.format),Lt=Tt.convert(V.type);let Le;V.isData3DTexture?($t.setTexture3D(V,0),Le=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?($t.setTexture2DArray(V,0),Le=z.TEXTURE_2D_ARRAY):($t.setTexture2D(V,0),Le=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);const ae=z.getParameter(z.UNPACK_ROW_LENGTH),_n=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Vs=z.getParameter(z.UNPACK_SKIP_PIXELS),Sn=z.getParameter(z.UNPACK_SKIP_ROWS),Nr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ae.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ae.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),z.pixelStorei(z.UNPACK_SKIP_ROWS,Vt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pt);const De=P.isDataArrayTexture||P.isData3DTexture,On=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const zn=bt.get(P),cn=bt.get(V),pn=bt.get(zn.__renderTarget),cl=bt.get(cn.__renderTarget);St.bindFramebuffer(z.READ_FRAMEBUFFER,pn.__webglFramebuffer),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let hs=0;hs<vt;hs++)De&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(P).__webglTexture,H,Pt+hs),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(V).__webglTexture,nt,Fe+hs)),z.blitFramebuffer(Ft,Vt,pt,yt,re,pe,pt,yt,z.DEPTH_BUFFER_BIT,z.NEAREST);St.bindFramebuffer(z.READ_FRAMEBUFFER,null),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(H!==0||P.isRenderTargetTexture||bt.has(P)){const zn=bt.get(P),cn=bt.get(V);St.bindFramebuffer(z.READ_FRAMEBUFFER,tp),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,ep);for(let pn=0;pn<vt;pn++)De?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zn.__webglTexture,H,Pt+pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zn.__webglTexture,H),On?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,nt,Fe+pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,nt),H!==0?z.blitFramebuffer(Ft,Vt,pt,yt,re,pe,pt,yt,z.COLOR_BUFFER_BIT,z.NEAREST):On?z.copyTexSubImage3D(Le,nt,re,pe,Fe+pn,Ft,Vt,pt,yt):z.copyTexSubImage2D(Le,nt,re,pe,Ft,Vt,pt,yt);St.bindFramebuffer(z.READ_FRAMEBUFFER,null),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else On?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Le,nt,re,pe,Fe,pt,yt,vt,Me,Lt,Ae.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,nt,re,pe,Fe,pt,yt,vt,Me,Ae.data):z.texSubImage3D(Le,nt,re,pe,Fe,pt,yt,vt,Me,Lt,Ae):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,nt,re,pe,pt,yt,Me,Lt,Ae.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,nt,re,pe,Ae.width,Ae.height,Me,Ae.data):z.texSubImage2D(z.TEXTURE_2D,nt,re,pe,pt,yt,Me,Lt,Ae);z.pixelStorei(z.UNPACK_ROW_LENGTH,ae),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_n),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Vs),z.pixelStorei(z.UNPACK_SKIP_ROWS,Sn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Nr),nt===0&&V.generateMipmaps&&z.generateMipmap(Le),St.unbindTexture()},this.initRenderTarget=function(P){bt.get(P).__webglFramebuffer===void 0&&$t.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?$t.setTextureCube(P,0):P.isData3DTexture?$t.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?$t.setTexture2DArray(P,0):$t.setTexture2D(P,0),St.unbindTexture()},this.resetState=function(){E=0,I=0,R=null,St.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const jr=new L;function kn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;jr.copy(t),jr[i]=0,jr.normalize();const l=.5*o/(o+a),f=1-jr.angleTo(n)/c;return Math.sign(jr[e])===1?f*l:a/(o+a)+l+l*(1-f)}class Ph extends Xn{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,f=new L(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,v=h.length/6,x=new L,M=.5/o;for(let g=0,A=0;g<h.length;g+=3,A+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),h[g+0]=f.x*Math.sign(c.x)+l.x*r,h[g+1]=f.y*Math.sign(c.y)+l.y*r,h[g+2]=f.z*Math.sign(c.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/v)){case 0:x.set(1,0,0),d[A+0]=kn(x,l,"z","y",r,i),d[A+1]=1-kn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[A+0]=1-kn(x,l,"z","y",r,i),d[A+1]=1-kn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[A+0]=1-kn(x,l,"x","z",r,t),d[A+1]=kn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[A+0]=1-kn(x,l,"x","z",r,t),d[A+1]=1-kn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[A+0]=1-kn(x,l,"x","y",r,t),d[A+1]=1-kn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[A+0]=kn(x,l,"x","y",r,t),d[A+1]=1-kn(x,l,"y","x",r,e);break}}static fromJSON(t){return new Ph(t.width,t.height,t.depth,t.segments,t.radius)}}const oM=9,aM="NPC 09 • MIRA",lM=[-.22,.01,2.48,.14],cM=[-2.35,-9],hM=7,fM={mira:[["assets/d0090872-ead6-48b8-8bd2-953af8904452/026eeb26-d2e6-46c7-bf9b-8c45c0c61812.bin",75e4,"e7c430f87663"],["assets/d0090872-ead6-48b8-8bd2-953af8904452/adf1fedb-4a05-4025-9f59-da6817edbe9a.bin",577062,"32a504f5b3e6"]]},uM=[["Honey brown",11046],["Eyes",2304],["Skin",66228],["Ivory",21252],["Sand",14640],["Camel",19632],["Sash",3708],["Brass",10560],["Scarf",4524]],Md={id:oM,title:aM,spawn:lM,goal:cM,pause:hM,parts:fM,groups:uM},dM=8,pM="NPC 08 • NARA",mM=[.42,.009,3.34,-.055],gM=[-1.45,-9],vM=20,xM=6,MM={},yM={id:dM,title:pM,spawn:mM,goal:gM,pause:vM,sharedWith:xM,parts:MM},_M=7,SM="NPC 07 • ARIN",bM=[-2.14,.009,-1.05,.52],AM=[2.25,4.63],wM=2.1,EM=5,TM={},RM={id:_M,title:SM,spawn:bM,goal:AM,pause:wM,sharedWith:EM,parts:TM},CM=1,PM="NPC 01 • VOLT",IM=[-1.18,.006,2.76,.38],UM=[1.7,4.45],LM=2.6,DM={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},NM={id:CM,title:PM,spawn:IM,goal:UM,pause:LM,parts:DM},FM=2,OM="NPC 02 • PALM",zM=[1.47,.006,2.16,-.32],BM=[2.7,-6.1],kM=4.1,VM={},HM=1,GM={id:FM,title:OM,spawn:zM,goal:BM,pause:kM,parts:VM,sharedWith:HM},WM=3,qM="NPC 03 • IRIS",XM=[-.35,.006,-1.4,.22],jM=[-2.35,5.65],KM=1.65,YM={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},JM={id:WM,title:qM,spawn:XM,goal:jM,pause:KM,parts:YM},ZM=4,QM="NPC 04 • MALI",$M=[2.63,.006,-2.65,-.65],ty=[.78,4.85],ey=3.25,ny={},iy=3,sy={id:ZM,title:QM,spawn:$M,goal:ty,pause:ey,parts:ny,sharedWith:iy},ry=5,oy="NPC 05 • KAI",ay=[-2.72,.009,-4.9,.39],ly=[-1.5,5.4],cy=1.2,hy={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},fy={id:ry,title:oy,spawn:ay,goal:ly,pause:cy,parts:hy},uy=6,dy="NPC 06 • LIN",py=[1.33,.009,-6.3,-.28],my=[2.7,3.7],gy=2.8,vy={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},xy={id:uy,title:dy,spawn:py,goal:my,pause:gy,parts:vy};class Oi extends Te{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new un;const i=this,s=e.color!==void 0?new Ut(e.color):new Ut(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Oi.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,f=new ji,h=new L,u=new L,d=new L,v=new ee,x=new L(0,0,-1),M=new oe,g=new L,A=new L,_=new oe,y=new ee,w=this.camera,E=new ss(r,o,{samples:l,type:zs}),I=new Jn({name:c.name!==void 0?c.name:"unspecified",uniforms:id.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=E.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=y,this.material=I,this.onBeforeRender=function(R,m,p){if(u.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(p.matrixWorld),v.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(v),g.subVectors(u,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(u),v.extractRotation(p.matrixWorld),x.set(0,0,-1),x.applyMatrix4(v),x.add(d),A.subVectors(u,x),A.reflect(h).negate(),A.add(u),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(v),w.up.reflect(h),w.lookAt(A),w.far=p.far,w.updateMatrixWorld(),w.projectionMatrix.copy(p.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(i.matrixWorld),f.setFromNormalAndCoplanarPoint(h,u),f.applyMatrix4(w.matrixWorldInverse),M.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const b=w.projectionMatrix;_.x=(Math.sign(M.x)+b.elements[8])/b.elements[0],_.y=(Math.sign(M.y)+b.elements[9])/b.elements[5],_.z=-1,_.w=(1+b.elements[10])/b.elements[14],M.multiplyScalar(2/M.dot(_)),b.elements[2]=M.x,b.elements[6]=M.y,b.elements[10]=M.z+1-a,b.elements[14]=M.w,i.visible=!1;const U=R.getRenderTarget(),C=R.xr.enabled,N=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(E),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(m,w),R.xr.enabled=C,R.shadowMap.autoUpdate=N,R.setRenderTarget(U);const O=p.viewport;O!==void 0&&R.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}}Oi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const My="data:image/jpeg;base64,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",yy="data:image/jpeg;base64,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",_y="data:image/jpeg;base64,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",be=new rd,Mt=new un(70,1,.045,155),sn=new rM({antialias:!0});document.body.append(sn.domElement);const de=matchMedia("(pointer: coarse)").matches,Ir=sn.extensions.has("EXT_color_buffer_float")||sn.extensions.has("EXT_color_buffer_half_float");sn.shadowMap.enabled=!0;sn.shadowMap.type=Bu;sn.toneMapping=ku;sn.toneMappingExposure=1.08;let an=!1;function Ih(){const n=de&&innerHeight>innerWidth;n!==an&&(an=n,Qn());const t=an?innerHeight:innerWidth,e=an?innerWidth:innerHeight;de&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:an?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",an));const i=Math.min(devicePixelRatio,2,Math.sqrt((de?14e5:4147200)/(innerWidth*innerHeight)));sn.setPixelRatio(i),sn.setSize(t,e),Mt.aspect=t/e,Mt.updateProjectionMatrix()}be.fog=null;be.add(new ud(16773624,13350619,1.54));const Ln=new dd(11913983,1.62);Ln.castShadow=!0;Ln.shadow.mapSize.setScalar(de?1024:2048);Object.assign(Ln.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});Ln.shadow.camera.updateProjectionMatrix();Ln.shadow.bias=-22e-5;Ln.shadow.normalBias=.028;Ln.shadow.autoUpdate=!1;be.add(Ln,Ln.target);let xu=1/0;function yd(n){const t=Math.round(n/6)*6;xu!==t&&(xu=t,Ln.position.set(8,28,t+13),Ln.target.position.set(0,0,t),Ln.shadow.needsUpdate=!0)}yd(6);function Re(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Km(i);return s.colorSpace=Ve,s}const Sy=document.querySelector("#loading"),_d=document.querySelector("#stage"),by=document.querySelector("#meter"),Ay=document.querySelector("#percent"),Uh=!de&&sn.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,Sd=Uh?"8K":"4K",bd=[];let Yn=!1;const Ua=[NM,GM,JM,sy,fy,xy,RM,yM,Md],tl={};function Ad(n,t){if(n==="harpy")return rh.parts[t].map(i=>i[0]);const e=Ua[n-1].sharedWith||n;return Ua[e-1].parts[t].map(i=>i[0])}for(const n of[...Ua,rh])for(const[t,e]of Object.entries(n.parts))if(t!==(Uh?"skin":"ultra"))for(const[i,s,r]of e)tl[i]=[s,r];const Lh=Object.keys(tl),Mu=Lh.reduce((n,t)=>n+tl[t][0],0);let Yl=0,Jl=0;function La(n,t){by.value=n,Ay.textContent=n+"%",_d.textContent=t}const wd=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),wy=wd.then(async n=>{const t=new Map;if(n)try{for(const e of await n.keys()){const i=new URL(e.url);i.pathname.endsWith(".dat")&&t.set(i.searchParams.get("v"),e)}}catch{}return t});async function Ey(n){const[t,e]=tl[n],i="./"+n+"?v="+e,s=await wd;let r=await s?.match(i).catch(()=>null);const o=(await wy).get(e);!r&&o&&(r=await s.match(o).catch(()=>null));let a=r&&await r.text();if(a?.length===t){if(Jl++,o)try{await s.put(i,new Response(a)),await s.delete(o)}catch{}}else{if(r=await fetch(i,{cache:"no-cache"}),!r.ok)throw Error(n+" "+r.status);if(a=await r.text(),a.length!==t)throw Error("Incomplete "+n);s&&await s.put(i,new Response(a)).catch(()=>{})}return Yl+=t,La(Math.floor(Yl/Mu*90),(Jl===0?"Downloading assets":Jl===Lh.length?"Loaded from cache":"Loading assets")+" · "+Sd+" · "+(Yl/1e6).toFixed(1)+" / "+(Mu/1e6).toFixed(1)+" MB"),a}const Da=new Map(Lh.map(n=>[n,Ey(n)]));async function ca(n,t=3){const e=Ad(t,n);return(await Promise.all(e.map(i=>Da.get(i)))).join("")}function ze(n,t=1,e=1){let i,s;bd.push(new Promise((o,a)=>{i=o,s=a}));const r=new Eh().load(n,i,void 0,s);return r.colorSpace=Ve,r.wrapS=r.wrapT=wa,r.repeat.set(t,e),r.anisotropy=4,r}const jn=new Xn,Ty=new Nn;let es=new Map;const Se=new xe;let Ed,Ee=new xe;function F(n,t,e,i,s,r,o,a=!1){Se.position.set(n,t,e),Se.scale.set(i,s,r),Se.updateMatrix(),es.has(a)||es.set(a,[]),es.get(a).push([Se.matrix.clone().premultiply(Ee.matrix),o])}function lt(n,t,e,i,s,r,o=0){const a=new Te(Ty,new Bt({map:r,side:Ne}));return a.position.set(n,t,e),a.scale.set(i,s,1),a.rotation.x=o,o===0&&t>1&&r!==Ed&&(a.layers.enable(1),a.material.color.multiplyScalar(t>3?1.38:.92)),Ee.add(a),a}be.add(Ee);let Zl=671;function br(){return Zl=1664525*Zl+1013904223>>>0,Zl/4294967296}const rs=Re(1024,1024,n=>{n.fillStyle="#47404e",n.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let i=-1;i<16;i++){const s=64*i+32*(e%2),r=e*32,o=92+Math.floor(br()*14);n.fillStyle="rgb("+o+","+(o-6)+","+(o+9)+")",n.fillRect(s+1,r+1,63,31),n.fillStyle="#ffffff28",n.fillRect(s+1,r+1,62,1),n.fillStyle="#130c232b",n.fillRect(s+1,r+31,63,1)}const t=n.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const i=(br()-.5)*24;for(let s=0;s<3;s++)t.data[e+s]+=i}n.putImageData(t,0,0)});rs.wrapS=rs.wrapT=Is;rs.repeat.set(2,19.2);rs.anisotropy=8;const Td=lt(0,0,-36,10,96,rs,-Math.PI/2);Td.material=new Ht({map:rs,bumpMap:rs,bumpScale:.009,specular:4207432,shininess:14});const Rd=lt(0,.001,-36,10,96,ze(_y,2,16),-Math.PI/2);Object.assign(Rd.material,{transparent:!0,opacity:.17,depthWrite:!1});Rd.renderOrder=-2;Td.receiveShadow=!0;const Ry={name:"PaverReflection",uniforms:{...Oi.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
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
  }`},Zn=new Oi(new Nn(10,96),{textureWidth:de?320:576,textureHeight:de?224:384,shader:Ry,multisample:0,clipBias:2e-4});Zn.position.set(0,.003,-36);Zn.rotation.x=-Math.PI/2;Zn.material.uniforms.blocks.value=rs;Object.assign(Zn.material,{transparent:!0,depthWrite:!1,blending:Mn});Zn.renderOrder=-1;Ir||(Zn.getRenderTarget().texture.type=dn);Zn.camera.layers.set(1);be.add(Zn);const Cy=Zn.onBeforeRender,yu=new L(0,-100,0),_u=new is;let Su=0;Zn.onBeforeRender=function(...n){Mt.position.distanceToSquared(yu)<1e-5&&_u.angleTo(Mt.quaternion)<.001&&Su===Mt.aspect||(Cy.apply(this,n),yu.copy(Mt.position),_u.copy(Mt.quaternion),Su=Mt.aspect)};const Py=Re(256,256,n=>{n.fillStyle="#302d37",n.beginPath(),n.arc(128,128,126,0,Math.PI*2),n.fill(),n.strokeStyle="#827c87",n.lineWidth=3;for(let t of[102,118,124])n.beginPath(),n.arc(128,128,t,0,Math.PI*2),n.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(n.fillStyle="#605a63",n.fillRect(124+t,125+e,9,5))});for(let n=0;n<6;n++){const t=lt(n%2?2.6:-1.6,.006,-n*13,.83,.83,Py,-Math.PI/2);t.material.alphaTest=.5}const Iy=Re(16,512,n=>{const t=n.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),n.fillStyle=t,n.fillRect(0,0,16,512)});be.background=Iy;const Eo=new ve;be.add(Eo);const Cd=new L(-.18,.55,-1).normalize(),Pd=tt(Eo,new Li(6.25,80),new Bt({map:ze("./assets/moon/lunar.webp"),color:14478079,depthWrite:!1}),0,0,0);Pd.position.copy(Cd).multiplyScalar(104);Pd.lookAt(0,0,0);const Id=[],Ud=[];let Ql=783;function $l(){return Ql=Math.imul(1664525,Ql)+1013904223>>>0,Ql/4294967296}for(let n=0;n<1750;n++){const t=.12+.88*$l(),e=$l()*Math.PI*2,i=Math.sqrt(1-t*t),s=new L(i*Math.sin(e),t,i*Math.cos(e));s.dot(Cd)>.9979||(Id.push(s.x*109,t*109,s.z*109),Ud.push($l()))}const Dh=new Ce;Dh.setAttribute("position",new ie(Id,3));Dh.setAttribute("seed",new ie(Ud,1));const Ld=new Jn({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{seconds:{value:0}},vertexShader:`attribute float seed;uniform float seconds;varying float lightness;
 void main(){
 lightness=(.32+.56*seed+.12*sin(seconds*(.6+seed)+seed*771.))*smoothstep(12.,35.,position.y);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=1.35+2.3*seed*seed;
 }`,fragmentShader:`varying float lightness;
 void main(){float a=1.-smoothstep(.05,.5,length(gl_PointCoord-.5));
 gl_FragColor=vec4(.81,.89,1.,a*lightness);}`});Eo.add(new jm(Dh,Ld));Eo.traverse(n=>n.layers.enable(6));const el=Re(256,256,n=>{const t=n.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),n.fillStyle=t,n.fillRect(0,0,256,256)});Ed=el;function Yi(n,t,e,i,s,r,o=!1){const a=lt(n,t,e,i,s,el,o?-Math.PI/2:0);Object.assign(a.material,{transparent:!0,depthWrite:!1,fog:!1,blending:Mn,opacity:o?.052:.026}),a.material.color.set(r)}const Dd=new Li(.5,40);function ur(n,t,e,i,s,r){const o=new Bt({color:0,alphaMap:el,transparent:!0,opacity:r,depthWrite:!1,blending:Es,toneMapped:!1,fog:!1}),a=new Te(Dd,o);a.position.set(n,t,e),a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.renderOrder=1,Ee.add(a)}for(let n=0;n<10;n++)for(const t of[-4.18,4.18])ur(t,.008,4-n*8,1.15,10,.46);const Uy=new ci(.21,14,10),Nd=new Bt({color:16730419});Nd.color.multiplyScalar(3.6);const Ly=new Bt({color:16758585}),Dy=new je(.1,.1,.06,12);for(const n of[-18,-39,-58]){const t=[];for(let i=-5;i<=5;i++){const s=5.47+.045*i*i;if(t.push(new L(i,s,n)),i%2!==0)continue;const r=new Te(Uy,Nd);r.layers.enable(1),r.position.set(i,s-.28,n),r.scale.y=1.26,be.add(r);for(const o of[-.53,-.03]){const a=new Te(Dy,Ly);a.position.set(i,s+o,n),be.add(a)}Yi(i,s-.29,n+.01,1.52,1.52,"#ff5019")}const e=new ls(new Bs(t),28,.014,5);be.add(new Te(e,new Bt({color:1380122})))}const mr=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],ga=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function Ke(n,t,e=0){return Re(768,256,i=>{const s=i.createLinearGradient(0,0,0,256);if(s.addColorStop(0,"#393046"),s.addColorStop(.6,"#100e20"),s.addColorStop(1,"#211527"),i.fillStyle=s,i.fillRect(0,0,768,256),i.shadowColor=i.strokeStyle=t,i.lineWidth=5,i.shadowBlur=8,e%3===0&&i.strokeRect(10,10,748,236),e%3===1)for(let r=0;r<28;r++)for(const o of[13,243])i.fillStyle="#fff3cd",i.fillRect(16+r*27,o-4,8,8);i.textAlign="center",i.fillStyle=e%3===2?t:"white",i.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let r=0;r<3;r++)i.fillText(n,384,164,700);i.fillStyle="#fff3ea",i.font="bold 29px sans-serif",i.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function Ny(n,t){return Re(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(n,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const Fy=ze(yy,3,1),Oy=ze(My,2,1),zy=ze("data:image/jpeg;base64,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"),By=ze("data:image/jpeg;base64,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"),Gt=[],ky=Re(512,512,n=>{n.fillStyle="#110e24",n.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const i=mr[Math.floor(br()*mr.length)];n.shadowBlur=7,n.shadowColor=i,n.strokeStyle=i,n.lineWidth=2,n.strokeRect(t+3,e+3,58,58),n.fillStyle=i+"42",n.fillRect(t+4,e+4,56,56)}}),Di=Re(512,512,n=>{n.fillStyle="#231624",n.fillRect(0,0,512,512);for(let t=0;t<22;t++)n.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],n.fillRect(0,t*24,512,23),n.fillStyle="#1d1725",n.fillRect(br()*512,t*24,2,24)});Di.wrapS=Di.wrapT=Is;Di.repeat.set(2,2);const me=new Qa(16764074,0,8,1.7);be.add(me);const Fd=[],Vy=new Ut(16770008),fi=Array.from({length:4},()=>{const n=new Qa(16777215,0,7,1.7);return be.add(n),n}),Dt=new x1(16764566,0,7,1.13,.68,1.65);Dt.castShadow=!de;Dt.shadow.mapSize.setScalar(512);Dt.shadow.normalBias=.017;Dt.shadow.bias=-45e-5;Dt.shadow.camera.near=.18;Dt.shadow.autoUpdate=!1;Dt.position.set(0,3,0);Dt.shadow.needsUpdate=!0;let bu=null;be.add(Dt,Dt.target);function Hy(n,t,e){yd(n.z);const i=Math.floor((4-n.z)/8);for(let r=0;r<4;r++){const o=fi[r],a=(i+Math.floor(r/2))*2+r%2,c=Gt[a];if(!c){o.intensity=0;continue}const l=1-Nt.smoothstep(Math.abs(n.z-c.z),3.6,8);o.position.set(3.92*c.side,1.58,c.z),o.color.set(c.name==="XS"?"#ff1336":c.name==="WOOD BALL"?"#54c6ff":c.color),o.intensity=l*9.5,o.color.lerp(Vy,.19)}const s=e>0&&t;if(Dt.intensity=s?16*Nt.smoothstep(e,0,2):0,s){Dt.position.set(t.side*10.58,3.08,t.z+.62);const r=t.club?Math.sin(It*.93+t.z)*1.48:0;Dt.target.position.set(t.side*9.12,.3,t.z+r),!de&&(t!==bu||t.club)&&(Dt.shadow.needsUpdate=!0),Dt.color.set(t.club?15059199:16764309)}bu=s?t:null,Zn.visible=e<2.5}function Gy(){const t=new Uint8Array(1048576);let e=12917;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=[8,32,128,256].map(a=>({size:a,values:Float32Array.from({length:a*a},i)}));function r({size:a,values:c},l,f){const h=l*a/512,u=f*a/512,d=h|0,v=u|0,x=(g,A)=>c[g%a+a*(A%a)],M=Nt.lerp;return M(M(x(d,v),x(d+1,v),h-d),M(x(d,v+1),x(d+1,v+1),h-d),u-v)}for(let a=0;a<512;a++)for(let c=0;c<512;c++){const l=Math.min(c,a,511-c,511-a),f=Math.min(c,512-c)<Math.min(a,512-a)?a:c,h=r(s[2],c,a)*.65+r(s[3],c,a)*.35;let u=161+29*r(s[0],c,a)+20*r(s[1],c,a)+32*h+13*i();u-=Math.max(0,.38-h)*130,u-=72*Math.exp(-(((l-24)/3)**2))+35*Math.exp(-l/11),l>=15&&l<=17&&f%15<10&&(u=255);const d=(c+a*512)*4;t[d]=t[d+1]=t[d+2]=Math.min(255,u),t[d+3]=255}const o=new Cr(t,512,512);return o.colorSpace=Ve,o.generateMipmaps=!0,o.minFilter=di,o.magFilter=Rn,o.anisotropy=4,o.needsUpdate=!0,o}const Au=Gy(),we=new vn({map:Au,bumpMap:Au,bumpScale:.0025,roughness:.47}),va=new vn({map:Di,roughness:.39}),Xe=new vn({metalness:.42,roughness:.25}),Oe=new Ph(1,1,1,2,.105),fe=new je(.5,.5,1,20),Fn=[];function ks(n){const t=new Map;function e(s,r,o,a,c,l,f,h){t.has(s)||t.set(s,[]),Se.position.set(r,o,a),Se.scale.set(c,l,f),Se.updateMatrix(),t.get(s).push([Se.matrix.clone(),h])}function i(){for(const[s,r]of t){const o=new Ls(s===Xe?fe:Oe,s,r.length);r.forEach(([a,c],l)=>{o.setMatrixAt(l,a),o.setColorAt(l,new Ut(c))}),o.receiveShadow=!0,n.add(o)}}return{place:e,finish:i}}const ye=-3.41,Od=9.4;function Na(n){const t=Nt.clamp((n-Od)/.36,0,20),e=Nt.clamp((n-24.1)/.35,0,3);return .19-t*.18+e*.14}function Nh(n,t){return t>27.45||n<-3.52||n>3.5?!1:t<17.15?n>=1.81&&n<=3.15:!(t>24.91&&t<26.15&&Math.abs(n)<1.62||Math.abs(t-26.23)<.42&&Math.abs(Math.abs(n)-.67)<.4||n<-2.46&&t>18.25&&t<23.52||Math.abs(n)>2.06&&t>23.82)}const Wy=["Roulette","Blackjack","Slots","Baccarat","High Low","Three Card","Lucky 7","Wheel"],Dn=2.48,xo=40,Ms=(n,t)=>({x:Dn+t*Math.sin(n),d:xo-t*Math.cos(n)}),Fa=Wy.map((n,t)=>{const[e,i]=[[-3.65,33.4],[3.65,33.4],[-8,38],[8,38],[-7,45],[7,45],[-3.4,49],[3.4,49]][t];return{x:Dn+e,d:i,name:n,i:t}}),Fh=[],zd=[],Bd=[],ys=[];function kd(n,t){return t<17.25?Nh(n,t):t<28.5?Math.abs(n-Dn)<1.24:Math.abs(n-Dn)>12.68||t>54.44||Math.hypot(n-Dn,t-xo)<4.41?!1:!zd.some(e=>Math.hypot(n-e.x,t-e.d)<.83)&&!Fa.some(e=>Math.hypot(n-e.x,t-e.d)<1.48)&&!Bd.some(e=>Math.hypot(n-e.x,t-e.d)<.49)&&!Fh.some(e=>Math.abs(n-e.x)<.71&&Math.abs(t-e.d)<.73)}function qy(n){const t=ye,e=Dn,i=xo,s=15183201,r=3282459,o=1642262,{place:a,finish:c}=ks(n),l=(m,p,S,b,U,C)=>a(Xe,m,t+p,-S,2*b,U,2*b,C),f=(m,p,S,b=.022)=>{const U=tt(n,new Un(m,b,6,96),new Bt({color:S}),e,t+p,-i);U.rotation.x=Math.PI/2},h=(m,p=1,S=1)=>ze("./assets/nova/"+m+".webp",p,S),u=h("carpet",10,10),d=h("marble",2,11),v=h("amber",14,1),x=["blue","ruby","plum"].map(m=>h(m)),M=new Ht({map:Di,color:8471081,shininess:49,specular:14792842}),g=Re(1024,180,m=>{m.fillStyle="#241213",m.fillRect(0,0,1024,180),m.fillStyle="#ffdf98",m.textAlign="center",m.font="600 112px sans-serif",m.fillText("N O V A",512,130),m.strokeStyle="#ffcb71",m.lineWidth=4;for(const p of[-1,1])for(let S=0;S<4;S++)m.beginPath(),m.moveTo(512+p*250,140),m.lineTo(512+p*(302+S*34),42+S*16),m.lineTo(512+p*500,42+S*16),m.stroke()});F(e,t-.095,-22.5,3.3,.19,12,r),F(e,t+3.46,-22.55,3.3,.19,11.86,o);for(const m of[-1,1]){F(e+m*1.57,t+1.7,-22.5,.14,3.4,11.88,r);for(let p=0;p<8;p++)F(e+m*1.48,t+1.72,-17.4-p*1.42,.035,3.32,.035,s,!0),F(e+m*1.43,t+1.79,-17.4-p*1.42,.12,.62,.13,16767124,!0);F(e+m*7.38,t+2.88,-28.13,11.72,5.85,.21,r),F(e+m*13.27,t+2.89,-41.48,.22,5.85,26.87,r)}F(e,t+4.62,-28.12,3.08,2.44,.2,r),lt(e,t+2.51,-28.28,2.74,.56,Ke("EXIT ↑","#ffdd88",2)).rotation.y=Math.PI,F(e,t+2.88,-54.94,26.6,5.86,.22,o),F(e,t-.1,-41.5,26.6,.2,27,r),F(e,t+5.91,-41.5,26.6,.2,27,4399652),lt(e,t+.008,-41.5,26.5,26.86,u,-Math.PI/2);const A=lt(e,t+.019,-26.39,2.91,19.53,d,-Math.PI/2);A.material=new Ht({map:d,specular:13346955,shininess:49,emissive:6374967,emissiveMap:d});for(const m of[-1,1])F(e+m*1.44,t+.022,-26.42,.04,.01,19.46,s,!0);for(let m=0;m<15;m++)F(e,t+.021,-17.32-m*1.28,2.83,.006,.012,11242610);for(let m=-3;m<=3;m++){const p=e+m*4.1,S=41.5+m*4.1;F(p,t+5.68,-41.5,.24,.24,26.6,r),F(p+.13,t+5.74,-41.5,.033,.028,26.6,16764291,!0),F(e,t+5.66,-S,26.4,.23,.23,r),F(e,t+5.74,-S-.13,26.4,.025,.035,16764291,!0)}for(const m of[-1,1])for(const p of[29.6,35.2,42.1,48.6,53.7]){const S=e+9.48*m;zd.push({x:S,d:p}),tt(n,fe,M,S,t+2.84,-p).scale.set(.82,5.66,.82);for(const b of[.19,.37,4.95,5.15,5.4])l(S,b,p,b>5?.6:.48,.11,s);F(S-m*.43,t+2.26,-p,.14,.72,.25,16763512,!0)}const _=(m,p,S,b)=>tt(n,new je(m,m,S,96,1,!0),b,e,t+p,-i);l(e,.64,i,2.89,1.28,r),l(e,1.3,i,2.92,.07,s),l(e,1.36,i,2.91,.07,5253705),_(4.01,.54,.97,new Bt({map:v}));const y=tt(n,new bh(3.64,4.13,96),new Ht({map:d,color:3809316,specular:16762010,shininess:39,side:Ne}),e,t+1.11,-i);y.rotation.x=-Math.PI/2,_(4.13,1.07,.083,M);for(const m of[.09,.19,.98,1.035])f(4.017,m,16763492);f(2.93,1.35,16759422);for(let m=0;m<88;m++){const{x:p,d:S}=Ms(m*Math.PI/44,2.99),b=[3438932,12805906,8724763,16044181][m%4];l(p,1.075,S,.049,.225,b),l(p,1.225,S,.023,.105,b),l(p,1.074,S,.051,.084,16770737)}for(const[m,p]of[[4.41,4.81],[3.55,4.49],[2.68,4.21],[1.69,3.99]]){_(m,p,.22,M);for(const S of[-.117,.117])f(m,p+S,16764534,.033);for(let S=0;S<Math.ceil(m*53);S++){const b=Ms(S*Math.PI*2/Math.ceil(m*53),m-.07),U=.22+.24*(.5+.5*Math.sin(S*2.37));F(b.x,t+p-.12-U/2,-b.d,.043,U,.043,[16763528,16775144,11364667,16769459][S%4],!0)}}_(4.39,5.29,.74,new Bt({map:g,side:Ne})).material.map.repeat.set(5,1),g.wrapS=Is,g.offset.x=.5,f(4.4,5.66,16768146);for(let m=0;m<24;m++){const{x:p,d:S}=Ms(m*Math.PI/12,4.49);l(p,4.56,S,.115,.24,o),F(p,t+4.436,-S,.135,.018,.135,[16746685,9471741,16767634][m%3],!0)}function w(m,p,S,b=.76){Bd.push({x:m,d:p}),l(m,.055,p,.285,.095,s),l(m,b*.5,p,.052,b,s),l(m,b-.093,p,.305,.065,s),l(m,b-.025,p,.313,.12,9444665);const U=tt(n,Oe,we.clone(),m-.273*Math.sin(S),t+b+.247,-p-.273*Math.cos(S));U.material.color.set(7868717),U.scale.set(.56,.48,.105),U.rotation.y=S}for(let m=0;m<28;m++){if(m===0||m===1||m===27||m%7===0)continue;const p=m*Math.PI/14,{x:S,d:b}=Ms(p,4.79);w(S,b,p+Math.PI),m%3!==0?ys.push({x:S,d:b,yaw:p+Math.PI,kind:"seated"}):Fn.push({sofa:!1,x:5+b,z:Gt[7].z+S,top:t+.795,yaw:p+Math.PI,angle:0,range:1.12,nova:!0})}function E(m,p,S,b){const U=Math.sin(S),C=Math.cos(S);Fh.push({x:m,d:p,i:2,name:"Slots"});const N=(k,Q,it,dt,Ct,Wt,qt,Xt=!1)=>{F(m+U*it+C*k,t+Q,-p+C*it-U*k,Math.abs(C)<.1?Wt:dt,Ct,Math.abs(C)<.1?dt:Wt,qt,Xt)};N(0,1.24,0,1.01,2.48,.69,o),N(0,.88,.39,1,.17,.39,5318969),N(0,.98,.51,.94,.025,.117,s,!0);for(let k=0;k<5;k++)N((k-2)*.152,1.005,.49,.094,.025,.092,[14489415,2444027,16764226][k%3],!0);for(const k of[-.47,.47])N(k,1.74,.35,.027,1.51,.032,[5544959,16719972,12544767][b%3],!0);N(0,2.49,0,1.02,.055,.69,s),N(0,2.57,0,.19,.12,.12,16746542,!0),lt(m+U*.352,t+1.735,-p+C*.352,.897,1.49,x[b%3]).rotation.y=S;const O=m+U*1.02,G=p-C*1.02;w(O,G,S+Math.PI,.65),b%3===1&&ys.push({x:O,d:G,yaw:S+Math.PI,kind:"seated"})}for(const m of[-1,1])for(let p=0;p<19;p++)E(e+m*12.55,30+p*1.24,-m*Math.PI/2,p+(m+1));for(let m=0;m<18;m++)E(e+(m-8.5)*1.19,54.26,0,m);const I=Re(768,768,m=>{m.fillStyle="#075344",m.fillRect(0,0,768,768),m.strokeStyle="#eec77b",m.lineWidth=4,m.beginPath(),m.arc(384,384,346,0,7),m.stroke(),m.fillStyle="#ffd88b",m.textAlign="center",m.font="bold 59px serif",m.fillText("N O V A",384,350);for(let p=-2;p<=2;p++)m.strokeRect(346+118*p,456-15*p*p,77,117)}),R=Re(512,512,m=>{for(let p=0;p<37;p++){const S=p*2*Math.PI/37;m.save(),m.translate(256,256),m.rotate(S),m.fillStyle=p===0?"#006944":p%2?"#b70e26":"#141019",m.fillRect(-19,-255,38,120),m.fillStyle="white",m.font="bold 23px serif",m.textAlign="center",m.fillText(String(p),0,-211),m.restore()}});for(const{x:m,d:p,name:S,i:b}of Fa){l(m,.1,p,.77,.17,r),l(m,.46,p,.42,.78,s),l(m,.87,p,1.21,.21,r),l(m,.98,p,1.205,.034,s);const U=tt(n,new Li(1.17,48),new Bt({map:I}),m,t+1.002,-p);U.rotation.x=-Math.PI/2;const C=tt(n,new Un(1.19,.07,8,48),we.clone(),m,t+.99,-p);C.material.color.set(4464679),C.rotation.x=Math.PI/2;for(let O=0;O<15;O++){const G=O*.138-1,k=m+.94*Math.sin(G),Q=p+.94*Math.cos(G),it=.04+O%5*.027;l(k,1.006+it/2,Q,.051,it,[15541059,1651302,16771532,3252834][O%4]),l(k,1.01+it,Q,.031,.007,16768407)}if(b===0||b===7){l(m,1.08,p,.626,.14,r),l(m,1.16,p,.607,.025,s);const O=tt(n,new Li(.58,60),new Bt({map:R}),m,t+1.18,-p);O.rotation.x=-Math.PI/2,l(m,1.185,p,.32,.035,r),l(m,1.31,p,.054,.29,s),l(m,1.44,p,.16,.031,s)}else if(b===2){F(m,t+1.45,-p,.42,.88,1.04,o);for(let O=-1;O<=1;O++)lt(m+.217,t+1.46,-p+O*.318,.308,.84,x[O+1]).rotation.y=Math.PI/2}else for(let O=0;O<4;O++)F(m-.315+O*.21,t+1.01,-p,.18,.012,.29,16774115),l(m-.315+O*.21,1.02,p,.039,.008,O%2?1381653:13439540);const N=Re(512,112,O=>{O.fillStyle="#27151a",O.fillRect(0,0,512,112),O.strokeStyle="#ffc968",O.strokeRect(4,4,504,104),O.fillStyle="#ffe09a",O.textAlign="center",O.font="bold 54px serif",O.fillText(S.toUpperCase(),256,76,478)});lt(m,t+1.2,-p+.78,.91,.201,N),ys.push({x:m,d:p+1.56,yaw:0,kind:"dealer"});for(const O of[-1.62,1.62,-.78,.78]){const G=m+1.68*Math.sin(O),k=p-1.68*Math.cos(O);w(G,k,O+Math.PI,.57),O!==.78&&ys.push({x:G,d:k,yaw:O+Math.PI,kind:"player"})}}for(let m=0;m<6;m++){const p=(m+.5)*Math.PI/3;ys.push({...Ms(p,3.37),yaw:p,kind:"staff"})}for(let m=0;m<18;m++){const p=m*2.4,S=Ms(p,6.3+m%4*.67);Math.abs(S.x-e)>1.5&&kd(S.x,S.d)&&!Fa.some(b=>Math.hypot(b.x-S.x,b.d-S.d)<2.38)&&ys.push({...S,yaw:p+1.1,kind:"guest"})}if(c(),!de){n.traverse(p=>{p.isMesh&&p.layers.enable(2)});const m=new Oi(new Nn(2.8,18.7),{textureWidth:512,textureHeight:320,color:10066329,multisample:0});Ir||(m.getRenderTarget().texture.type=dn),m.camera.layers.set(2),m.rotation.x=-Math.PI/2,m.position.set(e,t+.027,-26.78),Object.assign(m.material,{transparent:!0,opacity:.24,depthWrite:!1}),m.material.fragmentShader=m.material.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","gl_FragColor = vec4( blendOverlay( base.rgb, color ), 0.23 );"),n.add(m)}}const Oh=[[1.66,19],[2.18,21.35],[1.52,23.3]];function Xy(n,t){return t<17.15?Nh(n,t):Math.abs(n)>3.48||t>27.46||n<-1.63&&t>18.1&&t<23.7||t>23.82&&Math.abs(n)>2.14||t>24.98&&t<26.97&&Math.abs(Math.abs(n)-1.06)<.86?!1:!Oh.some(([e,i])=>Math.abs(n-e)<1.07&&Math.abs(t-i)<.65)}function jy(n,t){const e=ye,i=1058122,s=13472326,r=10621755,{place:o,finish:a}=ks(n),c=(u,d,v,x,M,g)=>o(Xe,u,e+d,-v,x,M,x,g);for(const u of[-1,1])F(u*3.94,e+2,-22.29,.15,4.1,11.42,i),F(u*3.84,e+3.47,-22.29,.12,1.08,11.4,1249826),F(u*3.81,e+.11,-22.29,.08,.2,11.4,s);for(let u=0;u<9;u++)F(0,e+3.91,-17.25-u*1.25,7.8,.16,.12,1051927);for(let u=0;u<12;u++)for(let d=0;d<18;d++)F((u-5.5)*.65,e+.006,-16.95-d*.621,.645,.014,.616,(u+d)%2?15129546:11893321);F(-2.99,e+.53,-20.9,.73,1.06,5.16,6499868),F(-2.97,e+1.11,-20.9,.97,.12,5.28,3547698);for(let u=0;u<55;u++)c(-2.6,.54,18.41+u*.092,.046,1.03,s);for(const u of[.12,1.04])F(-2.56,e+u,-20.9,.04,.034,5.13,16750634,!0);for(const u of[19.56,22.24]){const d=tt(n,new Un(.9,.036,8,40,Math.PI),za,-3.55,e+1.99,-u);d.rotation.y=Math.PI/2;for(let v=0;v<3;v++){const x=1.24+v*.46;F(-3.68,e+x,-u,.34,.04,1.82,s),F(-3.5,e+x,-u,.02,.015,1.8,16756306,!0);for(let M=0;M<10;M++){const g=u+(M-4.5)*.166,A=.95+.11*((M+v)%3),_=[4663308,1593653,9781518,2373465][(M+v)%4];c(-3.65,x+.115*A,g,.094,.2*A,_),c(-3.65,x+.25*A,g,.041,.1*A,_),c(-3.65,x+.303*A,g,.045,.023,s),c(-3.65,x+.104*A,g,.097,.083,M%2?16765590:r)}}}lt(-3.47,e+2,-20.9,.74,.55,Ke("VELVET","#ffbd62",0)).rotation.y=Math.PI/2;function l(u,d,v){c(u,.76,d,.455,.07,s),c(u,.83,d,.45,.115,r);for(const M of[-1,1])for(const g of[-1,1])c(u+M*.135,.38,d+g*.135,.031,.76,s);const x=tt(n,zh,za,u,e+.28,-d);x.scale.setScalar(3.55),x.rotation.x=Math.PI/2,Fn.push({sofa:!1,x:5+d,z:t.z+u,top:e+.89,yaw:v,angle:-.52,range:.93})}for(let u=0;u<6;u++)l(-2.04,18.91+u*.79,Math.PI);for(const[u,d]of Oh){c(u,.035,d,.55,.05,s),c(u,.54,d,.087,1.06,s),c(u,1.065,d,.87,.05,s),c(u,1.1,d,.86,.04,2168364);for(const v of[-1,1])l(u+v*.65,d,v>0?Math.PI:0)}for(let u=0;u<3;u++){const d=24.1+u*.35;F(0,e+.07+u*.14,-(d+27.9)/2,5.15,.14,27.9-d,3478563),F(0,e+.114+u*.14,-d,5.12,.024,.021,16717622,!0)}const f=new Bt({color:16714537});for(let u=0;u<53;u++)c((u-26)*.136,2.16,27.69,.18,3.54,u%2?7343912:4327457);for(const u of[2.36,2.53]){tt(n,new Un(u,.027,8,64,Math.PI),f,0,e+1.34,-27.41);for(const d of[-1,1])F(d*u,e+.88,-27.41,.05,.94,.05,16716842,!0)}lt(0,e+2.98,-27.34,2.36,.66,Ke("VELVET","#ffae69",2));const h=new Ht({color:14541809,envMap:ai,reflectivity:.55,shininess:105});for(const u of[-1,1]){const d=u*1.06;tt(n,fe,h,d,e+2.2,-26).scale.set(.052,3.56,.052),c(d,.44,26,.25,.04,s);for(const v of[19,22,25])c(d,3.68,v,.25,.32,1643813),tt(n,fe,new Bt({color:v===25?16748718:16767650}),d,e+3.51,-v).scale.set(.19,.019,.19)}a()}function Ky(n,t){if(n.lower.visible)for(const{n:e,x:i,variant:s,rest:r}of n.troupe){const o=t+s*2.4,a=.96*t+.52*Math.sin(o*1.57)+s*Math.PI,c=e.resident,l=e.limbs[1],f=.5+.5*Math.sin(o*2.2);c.rotation.y=a,c.position.set(i-.4*Math.cos(a),ye+.43,-26+.4*Math.sin(a)),e.idleNPC(o);for(let w=0;w<2;w++){const E=e.limbs[w],I=w?.23+.96*f:.08;E.hip.rotation.x=-I*.67,E.knee.rotation.x=I,E.ankle.rotation.x=-I*.33,E.hip.rotation.z=w?.13:-.1-.23*f}const h=e.limbs[0];h.arm.rotation.z=r[0]-.84-.74*Math.sin(o*1.58),h.arm.rotation.x=-.43*Math.cos(o*1.34),h.elbow.rotation.x=-.4;const{arm:u,elbow:d}=l,v=e.reach.clone(),x=u.parent.worldToLocal(n.lower.localToWorld(new L(i,ye+2.12+.105*f,-26))).sub(u.position),M=d.position.length(),g=v.length(),A=Math.min(x.length(),M+g-.001),_=(A*A+M*M-g*g)/(2*A);x.normalize();const y=new L(0,0,-1);y.addScaledVector(x,-y.dot(x)).normalize().multiplyScalar(Math.sqrt(Math.max(0,M*M-_*_))).addScaledVector(x,_),u.quaternion.setFromUnitVectors(d.position.clone().normalize(),y.clone().normalize()),d.quaternion.setFromUnitVectors(v.normalize(),x.multiplyScalar(A).sub(y).normalize().applyQuaternion(u.quaternion.clone().invert()))}}function Yy(n){const s=Re(768,200,h=>{h.fillStyle="#100e21",h.fillRect(0,0,768,200),h.strokeStyle=4479743,h.lineWidth=8,h.strokeRect(6,6,756,188),h.textAlign="center",h.fillStyle="white",h.font="900 81px sans-serif",h.fillText("UNDERGROUND",384,99,698),h.fillStyle=4479743,h.font="bold 45px sans-serif",h.fillText(n.casino?"↓   B1   •   CASINO   ↓":n.velvet?"↓   B1   •   LIVE STAGE   ↓":"↓   B1   •   PARTY   ↓",384,163)});n.casino&&lt(0,2.49,.15,2.19,.51,Ke("CASINO ↓","#ffcc55",2)),lt(2.48,2.765,-8.73,2.25,.56,s),lt(2.46,2.76,-6.24,2.13,.54,s);for(const h of[-1,1]){const u=2.48+h*1.035;F(u,1.46,-8.82,.125,2.6,.16,2234671),F(u,1.46,-8.725,.041,2.54,.025,4479743,!0);for(let d=0;d<7;d++)F(u,1.28,-8.61+d*.142,.033,2.15,.033,9991249);for(const d of[.26,1.18,2.34])F(u,d,-8.25,.055,.068,1.03,11831897);F(u-h*.06,.2,-7.07,.036,.014,3.4,4479743,!0)}F(2.48,.09,-9.13,2.24,.2,.58,4995920),F(2.48,2.85,-8.99,2.2,.71,.24,2234671);const r=new ve;n.front.add(r);const o=Ee,a=es;Ee=r,es=new Map;for(let h=0;h<20;h++){const u=.19-(h+1)*.18,d=Od+(h+.5)*.36;F(2.48,u-.12,-d,2.3,.24,.362,h%2?4405588:3419205),F(2.48,u-.014,-d+.171,2.12,.032,.021,h%4?4479743:16713561,!0);for(const v of[-1,1])F(2.48+v*.977,u+.007,-d,.056,.017,.34,4479743,!0),h%3===0&&F(2.48+v*.96,u+.47,-d,.045,.94,.045,12226634)}for(const h of[-1,1]){F(2.48+h*1.14,-.27,-12.96,.14,6.65,8.02,2234671);const u=tt(r,Oe,za,2.48+h*.96,-.71,-13);u.scale.set(.074,.074,8.14),u.rotation.x=-Math.atan(.5);for(let d=0;d<6;d++){const v=9.65+1.24*d;F(2.48+h*1.06,Na(v)+1.6,-v,.04,.69,.045,d%2?16713561:4479743,!0)}}const c=tt(r,jn,new Ah({color:2234671}),2.48,1.2,-13);c.scale.set(2.37,.17,8.81),c.rotation.x=-Math.atan(.5);const l=ye;n.casino||F(0,l-.115,-22.25,8,.23,11.32,2235186),F(-1.32,l+1.98,-16.7,5.36,4,.2,2234671),n.casino||F(0,l+4.11,-22.27,8,.19,11.5,1577763),n.casino||F(0,l+2,-27.98,8.05,4.12,.2,2234671),F(2.48,l+3.54,-16.92,2.31,1.04,.16,2234671);const f=Re(512,128,h=>{h.fillStyle="#101626",h.fillRect(0,0,512,128),h.textAlign="center",h.fillStyle=4479743,h.font="bold 68px sans-serif",h.fillText("↑  STREET",256,89)});if(lt(2.48,l+3.48,-17.02,1.94,.62,f).rotation.y=Math.PI,n.casino)qy(r);else if(n.velvet)jy(r,n);else{const h=lt(0,l+.006,-22.23,7.78,11.2,Di,-Math.PI/2);h.material=new Ht({map:Di,shininess:35,specular:7427191}),h.material.color.set(4792376);for(const v of[-1,1]){F(3.94*v,l+2,-22.29,.15,4.1,11.42,2234671);for(let x=0;x<13;x++){const M=17.34+x*.831;F(v*3.82,l+2,-M,.12,3.99,.21,4534603),x%3===0&&F(v*3.73,l+3.54,-M,.13,.048,.14,13505117,!0)}F(v*3.69,l+.09,-22.25,.056,.038,11.24,16713561,!0);for(let x=0;x<3;x++)F(v*2.97,l+.46+x*.91,-25.07,1.06,.9,.94,1183515),lt(v*2.97,l+.46+x*.91,-24.588,.87,.87,Lr);Yi(v*2,l+.028,-23.51,4,5,v>0?16713561:4479743,!0)}for(let v=0;v<3;v++){const x=24.1+v*.35;F(0,l+.07+v*.14,-(x+27.9)/2,5.08,.14,27.9-x,4335417),F(0,l+.11+v*.14,-x,5.05,.028,.016,v===1?16713561:4479743,!0)}lt(0,l+2.43,-27.84,4.77,1.61,Ke("WOOD BALL   B1",4479743,0));for(let v=0;v<17;v++){const x=.33+Math.abs(Math.sin(v*1.34))*1.53;F((v-8)*.415,l+.45+x/2,-27.87,.2,x,.037,v%3?16713561:4479743,!0)}F(0,l+.925,-25.54,2.68,1.01,.69,1445666),F(0,l+1.442,-25.54,2.78,.074,.77,2364973);for(const v of[.5,1.38])F(0,l+v,-25.18,2.69,.029,.022,16713561,!0);const u=Re(512,288,v=>{v.fillStyle="#091124",v.fillRect(0,0,512,288);for(let x=0;x<160;x++)for(let M=0;M<2;M++){v.fillStyle=M?"#ff4080":"#36ebff";const g=4+32*Math.abs(Math.sin(x*.93+M)*Math.cos(x*.21));v.fillRect(14+x*3,54+M*86-g,2,g*2)}for(let x=0;x<7;x++)v.fillStyle=x===3?"#368bba":"#607290",v.fillRect(14,191+x*13,280+100*Math.cos(x*3),6);v.fillStyle="#fff",v.font="bold 32px monospace",v.fillText("128",417,260)});for(const v of[-1,1]){const x=.94*v;F(v*1.44,l+1.4,-25.58,.19,.16,.91,2363162),F(v*1.44,l+1.49,-25.58,.035,.02,.91,16711718,!0),F(v*.675,l+1.53,-25.145,1.35,.025,.031,16713013,!0);for(let A=0;A<6;A++)for(let _=0;_<4;_++)F(v*(.27+.05*_),l+1.51,-25.82+.061*A,.038,.02,.043,[16713561,4479743,16749335,1572780][_],!0);F(x,l+1.512,-25.59,.86,.064,.55,526610),tt(r,fe,Xe,x,l+1.558,-25.59).scale.set(.325,.036,.325);const g=tt(r,zh,new Bt({color:v<0?4479743:16713561}),x,l+1.575,-25.59);g.rotation.x=Math.PI/2,g.scale.setScalar(2.47);for(let A=0;A<4;A++)for(let _=0;_<3;_++)F(x+v*(.202+A*.047),l+1.554,-25.78+_*.057,.036,.013,.044,[4479743,16713561,16759368][_],!0);F(x,l+1.63,-25.28,.052,.3,.045,1119004),F(x,l+1.833,-25.29,.56,.33,.035,1316390),lt(x,l+1.833,-25.312,.536,.303,u).rotation.y=Math.PI;for(let A=0;A<5;A++){const _=v*(.03+A*.043);F(_,l+1.49,-25.6,.014,.016,.34,6710392),F(_,l+1.512,-25.64+.09*Math.cos(A*4),.031,.022,.061,15855342);for(let y=0;y<4;y++)F(_,l+1.5,-25.34-y*.034,.024,.014,.02,y<3?4479743:16713561,!0)}}for(const v of[-1,1])lt(3.42*v,l+3.14,-20.78,1.2,.81,Ke("DJ",16713561,2)).rotation.y=-v*2.39;F(-.74,l+2.62,-17.02,4.1,.13,.51,2166810),F(-.74,l+2.68,-17.29,4.1,.025,.025,10229313,!0);for(let v=0;v<13;v++)F(-2.72+v*.33,l+3,-17.22,.035,.65,.035,2234671);F(-.74,l+3.32,-17.22,4.1,.045,.05,2234671),F(-3.22,l+.55,-20.88,.86,1.1,4.5,5714246),F(-3.22,l+1.14,-20.88,1,.08,4.64,12817e3),F(-2.773,l+1.02,-20.88,.045,.045,4.5,4479743,!0);for(let v=0;v<3;v++)F(-3.68,l+1.53+v*.52,-20.88,.27,.042,4.51,7872838,!0);n.beams=[];const d=Re(64,128,v=>{const x=v.createLinearGradient(0,0,0,128);x.addColorStop(0,"#fff"),x.addColorStop(.73,"#ddd"),x.addColorStop(1,"#000"),v.fillStyle=x,v.fillRect(0,0,64,128)});for(let v=0;v<12;v++){const x=v<8?4743167:16715855,M=new ve;M.position.set(v<8?(v-3.5)*.91:(v-9.5)*2.12,l+3.97,v<8?-21.28:-19.53),r.add(M),n.beams.push(M);for(const g of[.035,.078,.166])tt(M,new je(g,g*1.55,3.48,12,1,!0),new Bt({color:x,map:d,transparent:!0,opacity:g<.04?.54:g<.1?.2:.064,blending:Mn,depthWrite:!1}),0,-1.74,0)}}ao(r),Ee=o,es=a,n.lower=r}function Jy(n,t){const e=n.front;n.lounge=!0;const i=n.volt,s=i?4:3,r=10.36;i&&(n.roundStage={d:r,r:1.63}),n.lower=new ve,e.add(n.lower);const{place:o,finish:a}=ks(e),c=15117669,l=1249563,f=8983601,h=(m,p,S,b,U,C)=>o(Xe,m,p,-S,2*b,U,2*b,C),u=new Ht({color:c,envMap:ai,reflectivity:.3,shininess:85}),d=new Bt({color:16764536}),v=(m,p=1,S=1)=>ze("./assets/"+(i&&m!=="shelf"&&m!=="wall"?"volt":"xs")+"/"+m+".webp",p,S),x=v("stone",3,5),M=i?v("glass",6,1):v("wall",3,1),g=v("shelf",2,1),A=new Ht({map:x,specular:9997738,shininess:64});F(0,.219,-7.98,8,.44,14.14,l),F(0,5.19,-9.5,8,.22,11.1,l),F(0,2.6,-15,8,5.2,.16,l);for(const m of[-1,1]){F(m*2.78,1.7,-.1,2.01,2.96,.27,l),F(m*1.774,1.7,-.1,.04,2.96,.31,c,!0),F(m*3.945,2.54,-7.49,.11,5.1,15,l);const p=lt(m*3.88,2.66,-8,13.94,4.41,M);p.rotation.y=-m*Math.PI/2,i&&p.material.color.multiplyScalar(.19);for(let S=0;S<6;S++){const b=1.6+S*2.39;F(m*3.82,2.47,-b,.1,4,.14,l),F(m*3.754,2.43,-b,.03,3.91,.033,c,!0)}}const _=lt(0,.445,-7.9,7.81,13.98,x,-Math.PI/2);_.material=A,_.receiveShadow=!0,lt(-3.744,1.99,-4.76,6.82,2.52,g).rotation.y=Math.PI/2;for(let m=0;m<3;m++){const p=1.33+m*.62;F(-3.62,p,-4.76,.28,.039,6.83,l),F(-3.46,p-.025,-4.76,.022,.022,6.8,c,!0);for(let S=0;S<36;S++){const b=1.52+S*.184,U=.19+.034*((m+S)%4),C=[9852195,1324586,6759704,4620145][(S+2*m)%4];h(-3.602,p+.018+U/2,b,.056,U,C),h(-3.602,p+.071+U,b,.025,.112,C),h(-3.602,p+.128+U,b,.028,.022,c),h(-3.602,p+.136,b,.057,.086,S%3?15059869:3677992)}}F(-2.27,.958,-4.75,.57,1.016,6.65,l);const y=lt(-1.974,.968,-4.75,6.65,.92,i?v("glass",6,1):ze("./assets/nova/amber.webp",4,1));y.rotation.y=Math.PI/2,tt(e,Oe,A,-2.25,1.49,-4.75).scale.set(.815,.102,6.8);for(const m of[.54,1.422])F(-1.96,m,-4.75,.035,.027,6.72,c,!0);t(-2.93,4.69,2.14,7.06),Kc(n,-2.16,1.541,4.35);for(let m=0;m<6;m++){const p=2.02+1.04*m;h(-1.54,.486,p,.25,.064,c),h(-1.54,.84,p,.047,.72,c),h(-1.54,1.164,p,.277,.084,c),h(-1.54,1.232,p,.28,.11,l),o(we,-1.275,1.399,-p,.091,.42,.49,3351850),t(-1.54,p,.44,.49),m%2===0&&Fn.push({lounge:!0,sofa:!0,x:-5-p,z:n.z+1.54,top:1.29,yaw:0,range:1.21})}F(2.67,.531,-5,2.43,.17,7.21,4862003),F(1.45,.566,-5,.022,.038,7.22,c,!0);const w=i?new vn({map:v("velvet"),roughness:.86}):we;for(const m of[2.62,5,7.38]){if(i&&m<7){const p=new Ht({color:9721924,transparent:!0,opacity:.52,shininess:97});tt(e,Oe,p,2.97,2,-m-1.12).scale.set(1.52,1.84,.055);for(const S of[2.21,3.73])F(S,2,-m-1.12,.036,1.84,.06,c);F(2.97,2.92,-m-1.12,1.54,.04,.06,c);for(let S=0;S<20;S++)h(2.25+.075*S,2,m+1.12,.007,1.78,10779481)}o(we,3.09,.885,-m,1.13,.53,2.16,f);for(let p=-4;p<=4;p++){const S=p*.325;o(w,2.69+.91*Math.cos(S),1.32,-m+.98*Math.sin(S),.235,1.07,.353,i?16772846:p%2?f:7607341)}for(const p of[-.39,.39])o(w,3.04,1.135,-m+p,.887,.124,.775,i?16777215:10360884);t(3.18,m,1.29,2.15),h(2.084,.66,m,.356,.072,c),h(2.084,1.032,m,.067,.74,c),h(2.084,1.41,m,.473,.069,c),h(2.084,1.454,m,.468,.03,4204857),t(2.084,m,.87,.87),Fn.push({lounge:!0,sofa:!0,x:-5-m+.375,z:n.z-3.016,top:1.2,yaw:0,range:2.12}),!(i&&m>7)&&(h(1.58,1.08,m+.97,.029,.98,c),h(2.51,1.08,m+.97,.029,.98,c),F(2.045,1.56,-m-.97,.966,.034,.034,c))}Kc(n,2.23,1.469,5),F(0,.834,-13.571,7.66,.776,2.713,l),F(0,1.191,-12.202,7.68,.035,.031,c,!0),t(0,13.55,7.9,2.76),lt(0,3.196,-14.847,6.58,3.59,v("led")).material.color.multiplyScalar(1.36),F(0,1.751,-13.255,3.19,1.045,.72,l),F(0,2.29,-13.255,3.22,.066,.804,4341076),F(0,2.27,-12.844,3.23,.02,.019,i?16717874:4968447,!0);for(const m of[-1,1]){i||h(m*2.22,1.36,12.61,.694,.278,c),i||h(m*2.22,1.513,12.61,.677,.046,l);for(let p=0;p<4;p++)F(m*3.335,1.601+p*.794,-13.44,.94,.775,1,526352),lt(m*3.335,1.601+p*.794,-12.93,.704,.704,Lr);F(m*.995,2.51,-13.065,.54,.34,.038,3420995),F(m*.995,2.52,-13.04,.072,.056,.005,12447487,!0),h(m*.55,2.337,13.295,.195,.04,1382176);for(let p=0;p<6;p++)for(let S=0;S<4;S++)F(m*(.03+.043*p),2.36,-13.115-S*.068,.027,.034,.039,[c,1436671,12470509,15144e3][S],!0)}if(i){let m=function(b,U){const C=tt(e,new Un(b,.018,8,96),S,0,U,-r);C.rotation.x=Math.PI/2};const p=new Ht({color:14475759,specular:16777215,shininess:105,envMap:ai,reflectivity:.57}),S=new Bt({color:16715810});S.color.multiplyScalar(2);for(const[b,U]of[[n.roundStage.r,.545],[1.49,.745]])tt(e,new je(b,b,.2,96),A,0,U,-r).receiveShadow=!0,m(b,U+.071),m(b,U-.073);for(const b of[-1,1])tt(e,fe,p,b*.96,2.65,-r).scale.set(.046,3.61,.046),h(b*.96,.862,r,.1,.033,12500670);for(let b=0;b<5;b++){const U=1.12+.53*b,C=4.45+.075*b;tt(e,new je(U,U,.36,96,1,!0),new Ht({color:6685717,side:Ne,shininess:47}),0,C+.18,-r),m(U,C)}for(const b of[3.1,4.8,6.5])F(0,b<4?3.14:4.94,-b,6.6,.028,.038,16715814,!0)}else{for(let p=0;p<4;p++){const S=new ve;e.add(S),S.position.set(0,4.88-.105*p,-8.05),S.rotation.y=.18*(p-1.5);const b=5.55-.84*p,U=6.7-.95*p;for(const C of[-1,1])for(const N of[0,1]){const O=N?C*b/2:0,G=N?0:C*U/2;tt(S,jn,u,O,0,G).scale.set(N?.106:b,.141,N?U:.106),tt(S,jn,d,O,-.074,G).scale.set(N?.052:b,.018,N?U:.052)}}const m=Re(512,256,p=>{for(let S=0;S<64;S++)for(let b=0;b<32;b++)p.fillStyle=["#544775","#fff2c3","#8297d7","#392e51","#dddafa","#655875","#fdd37f"][Math.floor(Math.random()*7)],p.fillRect(S*8,b*8,7,7)});n.ball=tt(e,new ci(.438,48,32),new Ht({map:m,envMap:ai,reflectivity:.3,shininess:64,emissiveMap:m,emissive:8681355}),0,3.966,-7.95),h(0,4.73,7.95,.02,.68,l)}n.beams=[];const I=Re(16,128,m=>{const p=m.createLinearGradient(0,0,0,128);p.addColorStop(0,"white"),p.addColorStop(1,"black"),m.fillStyle=p,m.fillRect(0,0,16,128)});for(let m=0;m<8;m++){const p=m%2?1:-1,S=5.25+Math.floor(m/2)*2.36,b=i?m%3?16714779:14805759:m%4===0||m%4===3?122879:11416319,U=new ve;e.add(U),U.position.set(p*2.79,4.67,-S),tt(U,fe,u,0,0,0).scale.set(.253,.29,.253),tt(U,fe,new Bt({color:b}),0,-.158,0).scale.set(.211,.026,.211);for(const C of[.18,.37])tt(U,new je(.049,C,5.9,12,1,!0),new Bt({map:I,color:b,transparent:!0,blending:Mn,opacity:C<.2?.245:.082,depthWrite:!1}),0,-3.1,0);n.beams.push(U)}a(),e.traverse(m=>{m.isMesh&&m.layers.enable(s)});const R=new Oi(new Nn(7.73,13.7),{textureWidth:de?256:512,textureHeight:de?144:288,multisample:0});R.camera.layers.set(s),Ir||(R.getRenderTarget().texture.type=dn),R.rotation.x=-Math.PI/2,R.position.set(0,.449,-7.85),R.material.transparent=!0,R.material.depthWrite=!1,R.material.fragmentShader=R.material.fragmentShader.replace("color ), 1.0 );","color ), 0.24 );"),R.visible=!1,e.add(R),n.mirror=R}function Vd(){const n=[],t=[];for(let s=0;s<16;s++){const r=s*2.4,o=1.24+.59*Math.sin(s*4),a=.45+.35*Math.cos(s*3);for(let c=0;c<=16;c++){const l=c/16,f=.21*Math.sin(l*Math.PI)*(c%2?.69:1),h=l*o;for(const u of[-1,0,1]){const d=n.length/3;n.push(Math.cos(r)*h+Math.sin(r)*u*f,a*Math.sin(l*2.8)-l*l*.62-Math.abs(u*f)*.69,Math.sin(r)*h-Math.cos(r)*u*f),c&&u!==-1&&t.push(d-4,d-3,d,d,d-1,d-4)}}}const e=new Ce;e.setAttribute("position",new ie(n,3)),e.setIndex(t),e.computeVertexNormals();const i=new Ht({color:4358965,side:Ne,specular:7968317});return{leaves:e,foliage:i}}function Zy(n,t){const e=n.front;n.beach=!0,n.lower=new ve,e.add(n.lower);const{place:i,finish:s}=ks(e),r=16760165,o=16770239,a=9920563,c=(C,N=1,O=1)=>ze("./assets/tide/"+C+".webp",N,O),l=(C,N,O,G,k,Q)=>i(Xe,C,N,-O,2*G,k,2*G,Q),f=Ke("BEACH ↗","#63ffed",0);lt(0,2.61,.19,2.15,.53,f),lt(2.59,2.69,-7.02,1.94,.54,f),lt(2.48,2.74,-9.21,2.03,.55,Ke("EXIT","#ffce82",0)).rotation.y=Math.PI,F(0,6.36,-9.15,8,6.14,.27,3286583);for(const C of[1.42,3.55])F(C,1.69,-9,.046,2.55,.1,r,!0);const h=c("sand",8,12),u=lt(4,.408,-23.4,16,22.2,h,-Math.PI/2);u.material=new Ht({map:h,bumpMap:h,bumpScale:.015,color:14007211}),u.receiveShadow=!0;const d=ze("./assets/palm/deck.webp",1,12);lt(2.63,.443,-19.91,1.65,21.85,d,-Math.PI/2).material.color.set(12818561),F(0,.196,-10.71,8,.42,3.46,a);const v=ze("./assets/palm/green.webp",7,1);for(const C of[-3.91,11.91])lt(C,2.2,-22.1,20.5,3.8,v).rotation.y=C<0?Math.PI/2:-Math.PI/2,F(C,1.03,-22.1,.08,1.26,20.4,3228972);lt(7.93,2.29,-12.36,8,4,v).rotation.y=Math.PI;const x=new Ht({map:c("straw",5,1),side:Ne}),M=c("bamboo",6,1),g=new Bt({color:16767636}),A=new ci(.058,8,6),_=new Bt({color:3220258});for(const C of[14,20.6,26.2]){const N=[];for(let O=0;O<=28;O++){const G=-3.4+O*.51,k=4.98-1.36*Math.sin(Math.PI*O/28);N.push(new L(G,k,-C)),i(Xe,G,k-.095,-C,.085,.152,.085,16767873)}tt(e,new ls(new Bs(N),32,.012,5),_,0,0,0);for(const O of[-3.4,10.88])l(O,2.68,C,.062,4.64,a)}for(let C=0;C<9;C++)for(const N of[1.72,3.54]){const O=11.2+2.28*C;l(N,.62,O,.042,.41,a),l(N,.86,O,.108,.25,r),F(N,.87,-O,.153,.18,.153,16768908,!0),Yi(N,.457,-O,1.48,1.48,16756564,!0)}lt(8.1,2,-16.78,6.34,2.92,ze("./assets/xs/shelf.webp",2,1)).rotation.y=-Math.PI/2,F(6.02,.96,-16.8,.82,1.06,6.44,a),lt(5.59,.95,-16.8,6.44,1.02,M).rotation.y=-Math.PI/2,F(6,1.51,-16.8,1.04,.104,6.61,5255458),F(5.46,1.44,-16.8,.025,.022,6.53,r,!0);for(const C of[5.55,8.23])for(const N of[13.56,20])l(C,2.03,N,.074,3.26,a);tt(e,new je(.37,1,1.27,4,1,!1,Math.PI/4),x,6.94,4.03,-16.8).scale.set(3.38,1,5.71),t(6.9,16.8,2.94,6.7);for(let C=0;C<5;C++){const N=14.24+1.27*C;l(5.04,.84,N,.065,.84,a),l(5.04,1.236,N,.29,.14,14258248),tt(e,A,g,5.89,2.93,-N).scale.set(3,4,3),l(5.89,3.42,N,.015,.68,a),t(5.04,N,.48,.48),Fn.push({tide:!0,sofa:!0,x:-5-N,z:n.z-5.04,top:1.307,yaw:Math.PI,range:1.14})}const y=new Ht({map:ze("./assets/palm/rock.webp")}),w=new Ya(.215);for(let C=0;C<19;C++){const N=C*2*Math.PI/19;tt(e,w,y,-.52+.88*Math.cos(N),.597,-16.61+.88*Math.sin(N)).rotation.y=N}t(-.52,16.61,2.04,2.04),n.flames=[];const E=new yh(.17,1,7),I=[16734473,16758574,16772233].map(C=>new Bt({color:C,transparent:!0,opacity:.82,depthWrite:!1,blending:Mn}));for(let C=0;C<15;C++){const N=C*2.4,O=.58*Math.sqrt(C/15),G=-.52+O*Math.cos(N),k=-16.61+O*Math.sin(N);n.flames.push(tt(e,E,I[C%3],G,.91,k)),i(va,G,.57,k,.15,.18,.64,4924946)}for(const C of[16.61,20.81,23.69]){if(i(we,-2.84,.66,-C,1.18,.5,2.51,o),i(we,-3.33,1.16,-C,.245,.9,2.55,o),t(-2.84,C,1.16,2.52),C>19){for(const N of[-3.61,-.77])for(const O of[-1,1])l(N,1.89,C+O*1.27,.043,2.99,a),i(we,N,1.95,-C+O*1.12,.13,2.75,.22,o);tt(e,new je(.42,1,.81,4,1,!1,Math.PI/4),x,-2.2,3.75,-C).scale.set(2.43,1,2.16)}l(-2.07,.72,C-.98,.21,.59,a),Fn.push({tide:!0,sofa:!0,x:-5-C+.42,z:n.z+2.78,top:.91,yaw:0,range:1.35})}for(const C of[14.57,18.65])i(we,-.62,.675,-C,2.59,.52,.89,o),t(-.62,C,2.55,.88);const R=Vd();for(const[C,N]of[[-3.12,13.8],[-3.23,19],[.1,21.4],[.1,24.32],[9.6,14.4],[10.8,21.8],[10.95,29.3],[-3.45,31]]){const O=4.5+.62*Math.sin(N);for(let G=0;G<21;G++)l(C,.49+G*O/21,N,.175-G*.002,O/20,G%2?a:7554333);tt(e,R.leaves,R.foliage,C,O+.42,-N).rotation.y=N,t(C,N,.29,.29)}const m=new Nn(1.05,2.91,10,22),p=m.attributes.position;for(let C=0;C<p.count;C++){const N=p.getY(C)/1.46,O=p.getX(C);p.setXYZ(C,O*(1-.92*N*N),N*N*.86+O*O*.85,N*1.46)}m.computeVertexNormals(),tt(e,m,new Ht({color:o,side:Ne}),.1,1.05,-22.86),t(.1,22.86,.89,2.72),F(7.87,.468,-25.59,6.73,.125,7.45,6111546),F(7.87,.83,-28.43,6.73,.61,1.72,1317410),F(7.87,1.68,-28.02,3.55,1.1,.56,1382689),F(7.87,1.1,-27.54,6.72,.044,.032,16733747,!0),lt(7.87,3.36,-29.25,6.72,4.55,Ke("TIDE","#34ffef",0)),t(7.87,28.43,6.75,1.74),n.lasers=[];for(const C of[4.54,11.19]){l(C,3.02,29.3,.1,5.31,2368551);for(const N of[1.79,2.76])F(C,N,-27.99,.78,.98,.85,1644836),lt(C,N,-27.54,.68,.68,Lr);for(let N=0;N<3;N++){const O=new ve;e.add(O),O.position.set(C,5.23,-28+N*.45),tt(O,new je(.045,.29,6.32,12,1,!0),new Bt({color:N===1?16730147:1108991,transparent:!0,opacity:.16,blending:Mn,depthWrite:!1}),0,-3.19,0),n.lasers.push(O)}}for(const C of[-3.45,1.16])l(C,1.76,28.33,.044,2.72,a);for(let C=0;C<=24;C++)l(-3.45+4.61*C/24,2.57,28.33,.008,.88,o);for(let C=0;C<=6;C++)F(-1.145,2.13+C*.147,-28.33,4.61,C===6?.044:.012,.015,o);t(-1.145,28.33,4.61,.04),n.volley=tt(e,new ci(.135,20,14),new Ht({color:16768603}),-1,3,-28);const S=c("surf",14,12),b=new Nn(90,70,104,128);n.surfTime={value:0};const U=new Jn({uniforms:{tick:n.surfTime,seaMap:{value:S}},vertexShader:`uniform float tick;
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
   }`});n.surf=tt(e,b,U,4,.35,-68),n.surf.rotation.x=-Math.PI/2,n.surf.frustumCulled=!1,n.skyline=lt(4,7.6,-99,191,65,ze("./assets/moon/bay.webp")),n.skyline.material.color.setScalar(.64),n.skyline.visible=n.surf.visible=!1,s()}function Qy(n,t){const e=t/1.65%2,i=e<1?e:2-e;n.volley.position.set(-1.73+1.23*i,2.71+5.9*i*(1-i),-26.25-4.16*i),n.flames.forEach((s,r)=>{const o=(1.32-.048*r)*(.81+.22*Math.sin(t*11+r)+.17*Math.sin(t*17+r*7));s.scale.y=o,s.position.y=.59+o/2,s.rotation.z=.23*Math.sin(t*6+r)}),n.lasers.forEach((s,r)=>{s.rotation.x=-.85+.22*Math.cos(t+r),s.rotation.z=(r<3?1:-1)*(.6+.31*Math.sin(t*1.5+r))}),n.surfTime.value=t,n.surf.position.z=-68+.47*Math.sin(1.5*t)}function $y(n,t){const e=n.front;n.yard=!0,n.lower=new ve,e.add(n.lower);const{place:i,finish:s}=ks(e),r=16760680,o=4849611,a=(b,U=1,C=1)=>ze("./assets/palm/"+b+".webp",U,C),c=a("green",5,1),l=a("rock"),f=a("tile",1,3),h=new Ht({map:a("deck",3,7),shininess:35,specular:10057562}),u=new Ht({map:l,shininess:50}),d=new Bt({map:ze("./assets/nova/amber.webp",5,1)});function v(b,U,C,N,O,G){const k=lt(b,O,-U,C,N,null,-Math.PI/2);k.material=G,k.receiveShadow=!0}const x=(b,U,C,N,O,G)=>i(Xe,b,U,-C,N*2,O,N*2,G),M=Ke("POOL PARTY","#59ffce",0);lt(0,2.58,.19,2.15,.53,M),lt(2.53,2.72,-7,1.91,.52,M),lt(2.5,2.72,-9.24,1.94,.56,Ke("EXIT","#59ffce",0)).rotation.y=Math.PI;for(const b of[1.42,3.54])F(b,1.66,-9,.065,2.49,.1,o,!0);F(2.48,2.9,-9,2.18,.063,.1,o,!0),F(0,5.68,-9.05,8,4.8,.24,3615034);for(const b of[-1,1])F(3.97*b,2.13,-18.55,.09,5.8,19.1,1586475),lt(b*3.91,2.53,-18.54,18.95,4.46,c).rotation.y=-b*Math.PI/2,F(3.85*b,.49,-18.6,.04,.04,18.7,r,!0);F(0,2.46,-28,8,5.5,.25,599067),lt(0,2.84,-27.85,7.8,4.88,a("green",2)).material.color.set(4547412),v(0,11,7.92,4,.44,h),v(0,24,7.92,8,.44,h),v(-3,16.5,2,7,.44,h),v(2.2,16.5,3.6,7,.44,h),v(-.8,16.5,2.4,7,-.73,new Bt({map:f}));for(const b of[-2,.4])F(b,-.16,-16.5,.045,1.19,7,1605240),F(b,.44,-16.5,.105,.032,7,15129797);F(-.8,-.16,-20,2.4,1.19,.05,1605240);for(let b=0;b<6;b++){const U=.44-.167*(b+1);F(-.8,U-.1,-13.15-.3*b,2.39,.2,.3,5424571),F(-.8,U,-13.02-.3*b,2.39,.018,.02,13303787,!0)}for(const b of[-1.83,.23]){const U=new Bs([[.44,12.64],[1.06,12.8],[.87,13.5],[.35,14.42],[-.54,14.64]].map(([C,N])=>new L(b,C,-N)));tt(e,new ls(U,28,.031,8),Xe,0,0,0)}const g={value:0};n.waterClock=g;const A=new Jn({uniforms:{tick:g},transparent:!0,depthWrite:!1,side:Ne,vertexShader:`varying vec2 st; uniform float tick;
   void main(){st=uv;vec3 p=position;p.z+=.013*sin(uv.x*24.+tick*2.)*cos(uv.y*54.-tick);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st; uniform float tick;
   void main(){vec2 p=st*vec2(18.,54.);float t=tick*.78;
    float a=sin(p.x+t+cos(p.y*1.31+t))+cos(p.y-t+sin(p.x*1.5-t));
    float f=pow(max(0.,1.-abs(a)*.83),6.);
    float b=pow(max(0.,sin(p.y*2.7+a*3.+t)),12.);
    gl_FragColor=vec4(vec3(.005,.51,.46)+vec3(.52,.47,.38)*(f+.55*b),.45+.26*f);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),_=tt(e,new Nn(2.4,7,32,64),A,-.8,.386,-16.5);_.rotation.x=-Math.PI/2,_.renderOrder=2;const y=new Oi(new Nn(2.39,6.99),{textureWidth:de?256:512,textureHeight:de?192:384,multisample:0});y.camera.layers.set(5),Ir||(y.getRenderTarget().texture.type=dn),y.rotation.x=-Math.PI/2,y.position.set(-.8,.361,-16.5),y.material.transparent=!0,y.material.depthWrite=!1,y.material.fragmentShader=y.material.fragmentShader.replace("color ), 1.0 );","color ), 0.52 );"),y.visible=!1,n.waterMirror=y,e.add(y);const w=new Ya(.58,1);for(let b=0;b<4;b++)for(let U=0;U<4;U++){const C=tt(e,w,u,-2.95,.63+b*.56,-12.66-U*.67);C.scale.set(1.46,.83,.99),C.rotation.y=b*7+U}const E=new Bt({color:13303540,transparent:!0,opacity:.51,depthWrite:!1});n.falls=new Ls(fe,E,128),e.add(n.falls),t(-2.95,13.6,1.79,2.91);const{leaves:I,foliage:R}=Vd();for(const[b,U]of[[-3.3,11.4],[3.27,11],[-3.52,15.24],[3.52,20.83],[-3.45,21.3],[3.46,26.8],[-3.46,26.8]]){const C=3.7+.52*Math.sin(U*2);for(let N=0;N<23;N++)x(b,.48+N*C/23,U,.16-N*.002,C/22,N%2?7950377:10052931);tt(e,I,R,b,C+.45,-U).rotation.y=U,x(b,.71,U,.39,.54,9529409),t(b,U,.66,.66)}for(const b of[16.85,19.37]){x(-2.78,1.05,b-.93,.205,.168,8740932),i(we,-3.24,.71,-b,1.08,.55,2.2,16639165),i(we,-3.69,1.17,-b,.22,.82,2.27,16639165);for(const C of[-1,1])x(-2.61,1.91,b+C*1.13,.046,2.91,9131827),i(we,-3.32,1.15,-b+C*.89,.58,.41,.26,2407590);F(-3.2,3.38,-b,1.54,.12,2.42,9724215),F(-3.2,3.31,-b,1.46,.026,2.3,r,!0),t(-3.27,b,1.08,2.23),Fn.push({yard:!0,sofa:!0,x:5+b-.41,z:n.z-3.12,top:.99,yaw:0,range:1.25})}const m=lt(3.82,1.99,-16.36,7.02,2.81,ze("./assets/xs/shelf.webp",2,1));m.rotation.y=-Math.PI/2,F(2.56,.96,-16.36,.67,1.04,7.04,8405799);const p=lt(2.21,.96,-16.36,7,.96,null);p.material=d,p.rotation.y=-Math.PI/2,F(2.56,1.49,-16.36,.91,.104,7.15,1198915),F(2.1,1.43,-16.36,.018,.023,7.15,r,!0),t(3.05,16.36,1.88,7.2);for(let b=0;b<6;b++){const U=13.48+b*1.14;x(1.79,.84,U,.057,.78,12288574),x(1.79,1.23,U,.27,.14,16107133),t(1.79,U,.45,.45),Fn.push({yard:!0,sofa:!0,x:5+U,z:n.z+1.79,top:1.3,yaw:0,range:1.03}),x(2.45,3.84,U,.014,1.68,3745048),tt(e,new ci(.23,16,12),new Bt({color:r,wireframe:!0}),2.45,3,-U).scale.y=1.39,F(2.45,3,-U,.175,.29,.175,16772015,!0)}F(2.45,4.68,-16.36,.18,.18,7.36,7424303),F(0,.54,-24.96,7.77,.2,5.96,6371618),v(0,24.96,7.75,5.95,.648,h),F(0,.623,-21.975,7.72,.032,.037,r,!0),F(0,1.19,-26.35,3.76,1.08,.73,1060132),F(0,1.75,-26.35,3.87,.065,.79,r,!0);for(const b of[-1,1]){x(b*.58,1.81,26.32,.23,.06,1447720),F(b*2.48,1.55,-26.24,.9,1.8,.9,1447194);for(const U of[1.1,1.98])lt(b*2.48,U,-25.77,.74,.74,Lr)}const S=Re(1024,384,b=>{b.fillStyle="#062619",b.fillRect(0,0,1024,384),b.fillStyle="#fff1c6",b.shadowBlur=17,b.shadowColor="#ffac41",b.font="bold 197px sans-serif",b.textAlign="center",b.fillText("PALM",512,325),b.strokeStyle="#59ffbc",b.shadowColor="#20ff99",b.lineWidth=6;for(let U=0;U<8;U++)b.beginPath(),b.moveTo(354+U*33,142-U*10),b.lineTo(437+U*25,75-U*6),b.lineTo(650,44),b.stroke()});lt(0,3.57,-27.79,5.13,1.94,S),n.rays=[];for(const b of[22.2,25.8]){F(0,5.18,-b,8,.15,.18,2103335);for(const U of[-3,-1,1,3]){const C=new ve;e.add(C),C.position.set(U,5.07,-b),tt(C,new je(.033,.24,4.5,12,1,!0),new Bt({color:Math.abs(U)>2?650201:10700543,transparent:!0,opacity:.18,blending:Mn,depthWrite:!1}),0,-2.25,0),n.rays.push(C)}}s(),e.traverse(b=>{b.isMesh&&b!==y&&b.layers.enable(5)})}function t3(n,t){n.waterClock.value=t,n.rays.forEach((e,i)=>{e.rotation.z=.53*Math.sin(t*1.4+i),e.rotation.x=.27*Math.cos(t+i)});for(let e=0;e<128;e++){const i=(t*.89+e*.618)%1;Se.position.set(-2.39+.83*i,2.36-1.92*i*i,-13.59+.71*Math.cos(e*17)),Se.rotation.z=Math.atan2(.83,3.84*i),Se.scale.set(.015+e%4*.009,.24+i*.56,.028),Se.updateMatrix(),n.falls.setMatrixAt(e,Se.matrix)}Se.rotation.z=0,n.falls.instanceMatrix.needsUpdate=!0}const os=10.69;function Oa(n,t){return n<-33&&n>-42&&t>-11.65&&t<-8.32}function Hd(n,t){const e=-n-5;return e<25.7?.19+10.5*Nt.clamp((e-9.5)/16.2,0,1):Oa(n,t)?os-1.17*Math.min(1,(e-28)/1.89):os+.42*Nt.smoothstep(e,37,37.86)}function e3(n,t){const e=os,i=n.front,s=16759397,r=16773845,o=1581116;n.skyBar=!0,n.lower=new ve,i.add(n.lower);const{place:a,finish:c}=ks(i),l=(p,S=1,b=1)=>ze("./assets/moon/"+p+".webp",S,b),f=new Bt({map:l("onyx",4,1)}),h=new Ht({map:l("teak",3,4),specular:8937804,shininess:29}),u=new Ht({color:8893666,transparent:!0,opacity:.13,depthWrite:!1,shininess:105}),d=(p,S,b,U,C,N)=>a(Xe,p,S,-b,2*U,C,2*U,N),v=(p,S,b,U,C,N)=>{const O=lt(p,S,-b,U,C,null,-Math.PI/2);O.material=N,O.receiveShadow=!0},x=Ke("ROOFTOP ↑","#ffd399",0);lt(0,2.67,.21,2.48,.58,x),lt(2.48,2.59,-6.36,2.12,.59,x),lt(2.48,2.6,-8.85,2.12,.59,x),F(0,7.16,-9.14,8,7.7,.27,o),F(-1.27,e/2,-17.41,5.45,e,16.62,o),F(3.8,e/2,-17.41,.42,e,16.62,o),F(2.48,.09,-9.25,2.24,.19,.56,o);for(let p=0;p<60;p++){const S=.19+.175*(p+1),b=9.635+p*.27;if(F(2.48,S/2,-b,2.24,S,.274,6374709),F(2.48,S-.036,-b+.139,2.12,.018,.012,p%3?12093015:s,!0),p%4===0)for(const U of[1.51,3.45])d(U,S+.42,b,.021,.9,s)}for(const p of[1.51,3.45]){const S=tt(i,fe,Xe,p,6.4,-17.6);S.scale.set(.062,Math.hypot(16.2,10.5),.062),S.rotation.x=-Math.atan2(16.2,10.5)}lt(.35,e+1.1,-25.84,1.83,.52,Ke("EXIT ↓","#ffdd9c",0)).rotation.y=Math.PI;for(const p of[-.51,1.21])d(p,e+.62,25.84,.018,1.24,s);F(0,(e-1.3)/2,-34.85,8,e-1.3,18.3,o);for(const[p,S,b,U]of[[0,26.85,8,2.3],[1.825,32.5,4.35,9],[-3.84,32.5,.32,9],[0,40.5,8,7]])F(p,e-.658,-S,b,1.3,U,1585226),v(p,e,S,b,U,h);for(let p=0;p<3;p++){const S=37.145+p*.29,b=.14*(p+1);F(0,e+b/2,-S,8,b,.29,7753011),F(0,e+b-.04,-S+.147,7.93,.021,.013,s,!0)}F(0,e+.202,-40.935,8,.414,6.13,o),v(0,e+.42,40.935,8,6.13,h);for(const p of[-1,1]){tt(i,jn,u,p*3.91,e+.58,-31.84).scale.set(.026,1.16,12.2),tt(i,jn,u,p*3.91,e+1,-40.94).scale.set(.026,1.16,6.12);for(let S=0;S<=12;S++){const b=25.8+S*1.5;d(3.91*p,e+.58+(b>37.7?.42:0),b,.018,1.16,12498860)}F(3.91*p,e+1.16,-31.84,.024,.025,12.2,13160922),F(3.91*p,e+1.58,-40.94,.024,.025,6.12,13160922)}tt(i,jn,u,-1.28,e+.58,-25.82).scale.set(5.4,1.16,.022),tt(i,jn,u,0,e+1,-43.91).scale.set(8,1.16,.022);const M=new je(57,57,59,120,1,!0);M.scale(-1,1,1);const g=l("bay",2,1);n.bay=tt(i,M,new Bt({map:g,side:Ne,fog:!1,depthWrite:!1}),0,e+5.9,-34),n.bay.renderOrder=-100,n.bay.rotation.y=-.89,n.bay.visible=!1;const A=tt(i,new Li(59,96),new Bt({color:270411}),0,-12,-34);A.rotation.x=-Math.PI/2,A.visible=!1,n.horizon=A;const _=l("water",1,3);v(-2.015,e-1.17,32.5,3.33,9,new Bt({map:_}));for(let p=0;p<7;p++){const S=e-.167*(p+1);F(-2.015,S-.09,-28.135-p*.27,3.33,.18,.27,1400970),F(-2.015,S,-28.014-p*.27,3.3,.017,.024,9101055,!0)}const y=new Oi(new Nn(3.33,9),{textureWidth:de?320:640,textureHeight:de?192:384,multisample:0});y.camera.layers.set(6),Ir||(y.getRenderTarget().texture.type=dn),y.rotation.x=-Math.PI/2,y.position.set(-2.015,e-.045,-32.5),y.visible=!1,n.seaMirror=y,i.add(y),y.material.transparent=!0,y.material.depthWrite=!1;const w={value:0};n.tide=w,y.material.uniforms.tide=w,y.material.fragmentShader=`uniform float tide;
`+y.material.fragmentShader.replace("texture2DProj( tDiffuse, vUv )","texture2DProj( tDiffuse, vUv + vec4(.005*sin(vUv.y/vUv.w*156.+tide),.003*cos(vUv.x/vUv.w*124.+tide*1.3),0.,0.)*vUv.w )").replace("color ), 1.0 );","color ), 0.55 );");const E=lt(-2.015,e-.032,-32.5,3.33,9,l("water",1.4,3.4),-Math.PI/2);E.material.transparent=!0,E.material.opacity=.43,E.material.depthWrite=!1,E.renderOrder=3,n.wave=E.material.map;for(const p of[-3.47,-.56]){const S=new Bs([[0,27.7],[.72,27.92],[.41,28.68],[-.55,29.6]].map(([b,U])=>new L(p,e+b,-U)));tt(i,new ls(S,24,.026,8),Xe,0,0,0)}const I=new Ht({color:r,shininess:90,specular:14544639}),R=lt(2.17,e+.53,-30.6,4.66,1.02,null);R.material=f,R.rotation.y=-Math.PI/2,tt(i,jn,I,2.58,e+1.06,-30.6).scale.set(.94,.09,4.66);for(const p of[28.27,32.93])tt(i,fe,f,2.58,e+.52,-p).scale.set(.82,1.04,.82),tt(i,fe,I,2.58,e+1.06,-p).scale.set(.94,.09,.94);F(2.13,e+.064,-30.6,.026,.052,4.69,s,!0),lt(3.84,e+1.63,-30.6,5.7,2.94,ze("./assets/xs/shelf.webp",2,1)).rotation.y=-Math.PI/2;for(let p=0;p<4;p++)F(3.68,e+.82+p*.66,-30.6,.29,.04,5.7,s,!0);t(3.06,30.6,1.85,5.54);for(let p=0;p<4;p++){const S=28.79+p*1.19;d(1.68,e+.05,S,.24,.07,s),d(1.68,e+.41,S,.05,.79,s),d(1.68,e+.81,S,.28,.15,r),t(1.68,S,.46,.46),Fn.push({roof:!0,sofa:!0,x:-5-S,z:n.z-1.68,top:e+.89,yaw:Math.PI,range:1.21})}for(const p of[34.62,36.65]){for(const S of[1.66,3.75])for(const b of[-1,1])d(S,e+1.34,p+.95*b,.023,2.68,s),a(we,S,e+1.36,-p-.83*b,.13,2.57,.23,r);a(we,2.69,e+2.69,-p,2.23,.084,2.01,r),a(we,3.08,e+.26,-p,1.19,.52,1.88,r),a(we,3.64,e+.7,-p,.22,.86,1.86,r),a(we,3.34,e+.72,-p+.7,.24,.39,.38,o),d(2.04,e+.29,p,.061,.58,s),d(2.04,e+.61,p,.365,.07,s),d(2.12,e+.73,p,.064,.17,r),t(3.09,p,1.32,1.94),t(2.04,p,.68,.7),Fn.push({roof:!0,sofa:!0,x:-5-p+.36,z:n.z-3.02,top:e+.52,yaw:0,range:1.95})}tt(i,new Li(2.36,96),new Bt({map:l("lunar")}),0,e+3.36,-43.76).material.color.multiplyScalar(1.12),F(0,e+1.01,-42.42,3.32,1.17,.84,o),F(0,e+.48,-41.98,3.35,.05,.034,s,!0),lt(0,e+1.04,-41.98,2.27,.84,Ke("MOON","#ffcb89",0));for(const p of[-1,1]){d(p*.66,e+1.63,42.4,.24,.065,1119013),F(p*2.76,e+1.3,-42.5,1.02,1.76,.8,o);for(const S of[.89,1.69])lt(p*2.76,e+S,-42.08,.73,.73,Lr)}n.spots=[];for(const p of[-3.45,-2,2,3.45]){const S=new ve;i.add(S),S.position.set(p,e+2.87,-42.64),d(p,e+1.64,42.64,.033,2.45,o),tt(S,fe,Xe,0,0,0).scale.set(.22,.27,.22),tt(S,new je(.036,.189,4.5,12,1,!0),new Bt({color:Math.abs(p)>3?5742079:11224575,transparent:!0,opacity:.15,blending:Mn,depthWrite:!1}),0,-2.36,0),n.spots.push(S)}c(),i.traverse(p=>{p.isMesh&&p!==y&&p!==E&&p.layers.enable(6)})}function n3(n,t,e,i,s,r){const o=t%3===0||t===2,a=!o&&t%2===0,c=o?.44:.19,l=[],{place:f,finish:h}=ks(Ee),u=o?12669799:a?3639171:12415046,d=n===7,v=n===5,x=n===3||v||d,M=x||n===19||n===1||n===4||n===6,g={rearPassage:M,casino:d,underground:x,velvet:v,front:Ee,instances:new ve,side:s,z:r,name:ga[t],club:o,pool:a,color:e,obstacles:l};Gt.push(g),be.add(g.instances);function A(w,E,I,R){l.push([w-I/2-.24,w+I/2+.24,E-R/2-.24,E+R/2+.24])}function _(w,E,I,R,m,p,S){F(w,c+E,-I,R,m,p,S),A(w,I,R,p),ur(w,c+.01,-I,R*1.58,p*1.5,.68)}if(t===0||t===2){g.volt=t===2,Jy(g,A);return}F(0,c/2,o?-5:-6.5,8,c,o?8.14:5.1,3219762),F(0,3.32,-6.5,8,.3,5,3682379),M?(F(-1.31,1.66,-9.02,5.38,3.32,.2,4798803),F(3.79,1.66,-9.02,.42,3.32,.2,4798803),n===4?e3(g,A):n===6?Zy(g,A):n===1?$y(g,A):x?Yy(g):(lt(2.47,2.68,-8.74,2.12,.52,Ke("SPA ↑","#ffd390",2)),lt(2.47,2.63,-6.12,2.1,.5,Ke("BAAN MALI ↑","#ffd390",2)),lt(0,2.57,.19,2.34,.54,Ke("SPA INSIDE ↑","#ffd390",2)))):F(0,1.66,-9.02,8,3.32,.2,4798803);const y=lt(0,c+.004,-5,7.78,7.88,Di,-Math.PI/2);y.material=new Ht({map:Di,specular:4994885,shininess:24}),y.receiveShadow=!0;for(const w of[-1,1]){F(w*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const I of[c+.09,3.03])F(w*3.84,I,-4.48,.044,.036,8.8,e,!0);for(let I=0;I<6;I++)F(w*3.83,1.79,-2-I*1.24,.085,2.45,.09,7229527);A(w*2.63,0,2.7,.4),o&&A(w*2.65,1.15,2.78,.4);const E=o?4.35:3.33;A(w*3.22,E,1.08,2.76),ur(w*3.22,c+.01,-E,1.68,3.5,.72),f(va,w*3.21,c+.14,-E,1,.26,2.72,11964791),f(we,w*3.21,c+.31,-E,1.06,.21,2.76,u);for(let I=-1;I<=1;I++){const R=E+I*.87;f(we,w*3.11,c+.46,-R,.84,.15,.85,u),f(we,w*3.63,c+.8,-R,.23,.88,.86,u);for(const m of[.74,1.04])for(const p of[-.21,.21])f(we,w*3.516,c+m,-R+p,.025,.045,.045,5452344);Fn.push({sofa:!0,x:s*(5+R),z:r+s*w*3.14,top:c+.535,yaw:s*w>0?Math.PI:0,range:1.98})}for(const I of[-1,1])f(we,w*3.2,c+.56,-E+I*1.34,1,.49,.11,u);F(w*2.05,c+.39,-E,.095,.78,.095,13476976),A(w*2.05,E,.79,1.26),f(va,w*2.05,c+.8,-E,.79,.075,1.26,16772570),Kc(g,w*2.05,c+.8375,E),F(w*2.05,2.84,-E,.026,.62,.026,5391443),F(w*2.05,2.52,-E,.46,.09,.46,16766358,!0)}if(o){const w=lt(0,c+.014,-4.22,3.04,4.04,ky,-Math.PI/2);Fd.push({tile:w,venue:g});for(let E=0;E<6;E++)F(0,3.11,-2.32-E*.88,3.35-E*.19,.036,.046,E%2?e:16766461,!0);_(0,.61,7.32,4.2,1.22,1.14,4272972),F(0,c+1.25,-7.32,4.32,.07,1.24,6374507);for(let E=-8;E<=8;E++){const I=.18+br()*.72;F(E*.22,c+.13+I/2,-6.73,.13,I,.035,E%2?e:16749275,!0)}for(const E of[-1,1])if(!((n===1||n===6)&&E===1)){_(E*2.92,1,7.38,1.08,2,1.14,1052183);for(const I of[.56,1.44])lt(E*2.92,c+I,-6.798,.79,.79,Lr).material.alphaTest=.4;F(E*.74,c+1.32,-7.25,1.03,.1,.62,1512486);for(let I=0;I<6;I++)F(E*(.4+.12*I),c+1.39,-7.14,.05,.03,.16,mr[I],!0)}lt(n===1||n===6?-.97:0,2.35,-8.88,4.63,1.43,i)}else{const w=M?-1.23:0,E=M?2.46:0;lt(w,1.72,-8.9,7.73-E,2.87,By),_(w,.58,7.12,7.4-E,1.16,.78,5714246),F(w,1.38,-7.12,7.57-E,.1,.98,11835267),F(w,1.27,-6.71,7.42-E,.042,.04,e,!0);const I=n===4?[-3,-2]:M?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:a?[-3,-2,2,3]:[-3,-2,-1,1,2,3];for(const R of I){A(R,5.96,.56,.57),ur(R,c+.012,-5.96,.94,.82,.72),f(Xe,R,c+.038,-5.96,.51,.076,.51,5854305),f(Xe,R,c+.39,-5.96,.085,.72,.085,13873290),f(Xe,R,c+.24,-6.14,.36,.035,.36,11573632),f(va,R,c+.7,-5.96,.54,.09,.52,11897446),f(we,R,c+.79,-5.96,.56,.14,.53,u);for(const m of[-.18,.18])f(Xe,R+m,c+.89,-5.725,.035,.42,.035,14729102);f(we,R,c+1.12,-5.71,.55,.39,.115,u),Fn.push({sofa:!1,x:s*10.96,z:r+s*R,top:c+.86,yaw:s*Math.PI/2,angle:Math.PI-Math.sign(R)*.73,range:1.38})}a&&(A(0,4.75,1.34,2.36),ur(0,c+.01,-4.75,1.93,3.1,.78),l3(g,c))}h()}const Ar=1.07,Ii=.535,en=.019,Gd=[-Ar,0,Ar].flatMap(n=>[-Ii,Ii].map(t=>({x:n,z:t}))),i3=["White","Red","Yellow","Green","Brown","Blue","Pink","Black"],s3=[16774876,13961761,16764169,33600,9388060,1199831,16742828,1118233],r3=s3.map(n=>new Ht({color:n,shininess:95,specular:16777215})),Wd=new ci(en,24,16);function qd(n){const e=new Uint8Array(4194304);let i=701;const s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:2048},s);for(let a=0;a<1024;a++)for(let c=0;c<1024;c++){const l=a+7*Math.sin(c*.008+a*.017)+4*Math.sin(c*.015-a*.013),f=17*Math.sin(l*.12)+9*Math.sin(l*.8)+23*r[(l+1024|0)%2048]+12*s(),h=35*s()+6*Math.sin(c*2.1+a*1.4)+4*Math.sin(a*.09)+3*Math.sin(c*.03+a*.017),u=(a*1024+c)*4;e[u]=n?119+f:17+h*.5,e[u+1]=n?53+f*.59:121+h,e[u+2]=n?26+f*.33:80+h*.72,e[u+3]=255}const o=new Cr(e,1024,1024);return o.colorSpace=Ve,o.generateMipmaps=!0,o.minFilter=di,o.magFilter=Rn,o.anisotropy=4,o.needsUpdate=!0,new Ht({map:o,bumpMap:o,bumpScale:n?7e-4:.0012,shininess:n?35:4,specular:n?7361862:395527})}const tc=qd(!1),Kr=qd(!0),Yr=new Ht({color:14332534,specular:16772559,shininess:48}),o3=new Bt({color:525833}),Xd=new Bt({color:15727317,transparent:!0,opacity:.68}),a3=new Bt({color:5393,transparent:!0,opacity:.49,depthWrite:!1}),zh=new Un(.055,.007,8,32),jd=new Li(1,32);function tt(n,t,e,i,s,r){const o=new Te(t,e);return o.position.set(i,s,r),n.add(o),o}function ec(n,t,e,i,s,r){const o=tt(n,jd,t,e,i,s);return o.rotation.x=-Math.PI/2,o.scale.setScalar(r),o}function qc(n,t,e){const i=new qm(new Ce().setFromPoints(t),e);return n.add(i),i}function l3(n,t){const e=new ve;e.position.set(0,t+.92,-4.75),e.rotation.y=Math.PI/2,n.front.add(e);const i=(a,c,l,f,h,u,d)=>tt(e,Oe,a,c,l,f).scale.set(h,u,d);i(Kr,0,-.153,0,2.34,.22,1.26),i(Yr,0,-.223,0,2.345,.014,1.265),i(tc,0,-.04,0,2.21,.08,1.14);for(const a of[-1,1]){for(const c of[-1,1]){for(const[l,f,h,u]of[[-.57,.67,.091,Kr],[-.87,.1,.12,Yr],[-.37,.043,.112,Yr],[-.31,.09,.124,Kr]])tt(e,fe,u,a*.93,l,c*.43).scale.set(h*2,f,h*2);i(tc,a*.532,.009,c*(Ii+.018),.96,.038,.036),i(Kr,a*.545,-.014,c*.606,1.016,.091,.085),i(Yr,a*.545,.033,c*.606,.995,.003,.004);for(const l of[.264,.533,.803])ec(e,Xd,a*l,.034,c*.606,.007)}i(tc,a*(Ar+.018),.009,0,.036,.038,.965),i(Kr,a*1.142,-.014,0,.086,.091,1.04),i(Yr,a*1.142,.033,0,.004,.003,.99)}for(const{x:a,z:c}of Gd)ec(e,o3,a,.012,c,.056),tt(e,zh,we,a,.017,c).rotation.x=Math.PI/2;const s=new Mh({color:14937558,transparent:!0,opacity:.68});qc(e,[new L(-.65,.001,-Ii),new L(-.65,.001,Ii)],s),qc(e,Array.from({length:65},(a,c)=>new L(-.65-.17*Math.sin(c*Math.PI/64),.001,.17*Math.cos(c*Math.PI/64))),s);const r=[];function o(a,c,l){const f=tt(e,Wd,r3[a],c,en,l),h=ec(e,a3,c,.002,l,en*1.15);r.push({value:a,mesh:f,shade:h,x:c,z:l,hx:c,hz:l,vx:0,vz:0,out:!1})}o(0,-.736,.08),o(2,-.65,.17),o(3,-.65,-.17),o(4,-.65,0),o(5,0,0),o(6,.525,0),o(7,.877,0);for(let a=0;a<5;a++)for(let c=0;c<=a;c++)o(1,.569+a*.0335,(c-a/2)*.0386);n.table={root:e,balls:r,venue:n,score:0,target:1,shots:0,message:"Drag to aim"}}function Kd(n){for(const t of n.balls)t.mesh.visible=t.shade.visible=!t.out,t.mesh.position.set(t.x,en,t.z),t.shade.position.set(t.x,.002,t.z)}function c3(n,t){const e=(r,o)=>!n.balls.some(a=>!a.out&&a!==t&&Math.hypot(r-a.x,o-a.z)<2*en+1e-4);let i=t.hx,s=t.hz;if(!e(i,s)){const r=t.value&&n.balls.slice(1,7).reverse().find(o=>e(o.hx,o.hz));if(r)i=r.hx,s=r.hz;else for(let o=0;o<100;o++){const a=t.value?-.99+o*.02:-.68-.02*(o%5),c=t.value?s:((o/5|0)-10)*.012;if((t.value||Math.hypot(a+.65,c)<.17)&&e(a,c)){i=a,s=c;break}}}Object.assign(t,{x:i,z:s,out:!1,vx:0,vz:0})}function h3(n){const t=n.balls.some(r=>r.value===1&&!r.out),e=r=>n.target===0?r>=2:r===n.target,i=!n.first||!e(n.first)||n.pots.some(r=>!e(r.value))||n.target!==1&&n.pots.length>1,s=i?-Math.max(4,n.target,n.first,...n.pots.map(r=>r.value)):n.pots.reduce((r,o)=>r+o.value,0);for(const r of n.pots)(!r.value||r.value>1&&(i||n.target===0))&&c3(n,r);n.score+=s,n.message=i?"Foul  "+s:s?"Potted  +"+s:"Miss",!i&&s&&n.target===1?n.target=0:t?n.target=1:n.target=n.balls.slice(1,7).find(r=>!r.out)?.value??8,n.target===8&&(n.message="Table cleared"),n.rolling=!1}function f3(n,t){const e=n.balls;for(const i of e){if(i.out)continue;if(i.x+=i.vx*t,i.z+=i.vz*t,Math.abs(i.z)>Ii-.055&&Gd.some(r=>Math.hypot(i.x-r.x,i.z-r.z)<.049)){i.out=!0,i.vx=i.vz=0,n.pots.push(i);continue}Math.abs(i.x)>Ar-en&&(i.x=Math.sign(i.x)*(Ar-en),i.vx=-Math.sign(i.x)*Math.abs(i.vx)*.82),Math.abs(i.z)>Ii-en&&(i.z=Math.sign(i.z)*(Ii-en),i.vz=-Math.sign(i.z)*Math.abs(i.vz)*.82);const s=Math.hypot(i.vx,i.vz);if(s){const r=Math.max(0,1-t*(.38/s+.19));i.vx*=r,i.vz*=r}}for(let i=0;i<e.length;i++){const s=e[i];if(!s.out)for(let r=i+1;r<e.length;r++){const o=e[r];if(o.out)continue;const a=o.x-s.x,c=o.z-s.z,l=a*a+c*c;if(l>=4*en*en)continue;const f=Math.sqrt(l)||1e-8,h=a/f,u=c/f,d=en-f/2;s.x-=d*h,s.z-=d*u,o.x+=d*h,o.z+=d*u;const v=.975*((s.vx-o.vx)*h+(s.vz-o.vz)*u);v<=0||(!i&&!n.first&&(n.first=o.value),s.vx-=v*h,s.vz-=v*u,o.vx+=v*h,o.vz+=v*u)}}e.some(i=>i.vx||i.vz)||h3(n)}const Ds=[["Singha","LAGER","#fff0c2","#8c5418",10375966,15967783,0],["Chang","LAGER","#115741","#f9e6a7",1800251,16756261,0],["Leo","BEER","#a42018","#ffe6b0",9258007,14783e3,0],["Heineken","LAGER","#107248","#fff5da",2467144,15381295,0],["Guinness","STOUT","#161519","#ebc577",5253654,3347721,0],["Jameson","WHISKEY","#f6e4b8","#7a2f24",2253638,13071388,1],["Bacardi","RUM","#f6ede1","#92252b",15203327,14874623,1],["Absolut","VODKA","#e7f4fa","#164395",11197934,14874879,2],["Gordon’s","GIN","#19462d","#ffd986",3507784,13102010,2],["Patrón","TEQUILA","#ebddbf","#372414",14873070,16509127,2],["Chivas","SCOTCH","#481626","#fbd285",14861208,12870153,2],["Merlot","RED WINE","#412437","#fce7bf",3492644,7343664,1],["Draught","PINT","#ffeac4","#643921",15990783,16029966,3],["Whisky","ON ICE","#ffeac4","#643921",15990783,13000722,4],["Water","SPARKLING","#c6efff","#074364",13168127,12840191,1]],Xc=Re(2048,1024,n=>{Ds.forEach(([t,e,i,s],r)=>{n.save(),n.translate(r%4*512,Math.floor(r/4)*256),n.fillStyle=i,n.fillRect(0,0,512,256),n.textAlign="center",n.strokeStyle=n.fillStyle=s,n.lineWidth=5,n.strokeRect(10,10,492,236),n.lineWidth=1,n.strokeRect(19,19,474,218),n.font="bold 29px Georgia",n.fillText("◆",256,60),n.font="bold 78px Georgia",n.fillText(t,256,142,405),n.font="bold 24px system-ui",n.fillText(e.split("").join(" "),256,191,420),n.font="16px system-ui",n.fillText("•   PATTAYA   /   06   •",256,224),n.restore()})});Xc.anisotropy=4;const ai=new gh(Array.from({length:6},(n,t)=>Re(128,128,e=>{e.fillStyle=t===2?"#c4a787":"#16132b",e.fillRect(0,0,128,128);for(const[i,s,r]of[[9,4,"#61eaff"],[32,12,"#fff4e1"],[48,2,"#ffffff"],[98,7,"#fc5898"]])e.fillStyle=r,e.fillRect(i,9,s,94);e.fillStyle="#fff4d2",e.fillRect(0,12,128,6)}).image));ai.colorSpace=Ve;ai.needsUpdate=!0;const Yd=[[[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],[[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],[[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],[[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],[[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]],Jd=[.256,.299,.252,.165,.102],Zd=[.034,.042,.049,.046,.045],Ur=(n,t=36)=>new Ja(n.map(([e,i])=>new ht(e,i)),t),u3=Yd.map(n=>Ur(n)),Qd=new Ht({map:Xc,emissiveMap:Xc,emissive:6710886,shininess:22}),d3=Ds.map((n,t)=>{const e=Zd[n[6]]+7e-4,i=new je(e,e,.087,24,1,!0,-1.29,2.58),s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t%4+.007+s.getX(r)*.986)/4,(3-Math.floor(t/4)+.007+s.getY(r)*.986)/4);return i}),nl=(n,t)=>new Ht({color:n,transparent:!0,opacity:t,envMap:ai,combine:qa,reflectivity:.76,shininess:115,specular:16777215,depthWrite:!1}),p3=nl(15335423,.64),wu=new Ht({color:16773067}),$d=nl(16777215,.61),t0=new Un(1,.038,6,36),m3=new Ht({color:3612970,specular:8938571}),Mo=Ds.map((n,t)=>{const e=n[6],i=Zd[e],s=Jd[e],r=e>=3,o=new ve,a=tt(o,u3[e],nl(n[4],r?.19:.42),0,0,0);a.renderOrder=4;const c=tt(o,t0,$d,0,s,0);c.rotation.x=Math.PI/2,c.scale.setScalar(r?i-.001:e===0?.013:.016),c.renderOrder=5;const l=new ve;o.add(l),l.position.y=r?.014:.009;const f=[.166,.199,.164,.136,.052][e],h=tt(l,new je(i-.005,e===3?.031:i-.005,f,32),new Ht({color:n[5],emissive:n[5],emissiveIntensity:.16,shininess:70,transparent:!0,opacity:t===14?.36:.89}),0,f/2,0);if(h.renderOrder=2,!r)tt(o,d3[t],Qd,0,.084,0),tt(o,fe,new Ht({color:n[3],shininess:75}),0,s-.034,0).scale.set(e===0?.027:.034,.012,e===0?.027:.034);else if(e===3){tt(l,fe,wu,0,f+.005,0).scale.set(.083,.012,.083);for(let u=0;u<12;u++){const d=u*2.4,v=tt(l,Wd,wu,.035*Math.sin(d),.05+u*.007,.035*Math.cos(d));v.scale.setScalar(.05+u%3*.024),v.renderOrder=3}}else for(let u=0;u<3;u++){const d=tt(l,Oe,p3,.018*Math.cos(u*2.1),.054+u*.004,.018*Math.sin(u*2.1));d.scale.setScalar(.028),d.rotation.set(.3*u,.5*u,.18),d.renderOrder=3}return{group:o,liquid:o.children.indexOf(l)}}),g3=Ur(Yd[0],12),v3=new Ht({envMap:ai,combine:qa,reflectivity:.35,shininess:85});function x3(n,t){const e=new ve;n.front.add(e);const i=new Ls(g3,v3,44),s=new Ls(fe,Xe,44),r=[],o=[],a=[];e.add(i,s);for(let f=0;f<(n.club?0:2);f++){F(n.rearPassage?-1.23:0,1.42+f*.48,-8.76,n.rearPassage?5.04:7.5,.048,.44,16759671,!0);for(let h=0;h<22;h++){const u=f*22+h,d=(t+h+f*5)%12,v=Ds[d],x=-3.34+h*(n.rearPassage?.21:.31),M=1.444+f*.48,g=1.15+d%4*.11,A=.047*g;Se.position.set(x,M,-8.74),Se.scale.set(g*1.5,g,g*1.5),Se.updateMatrix(),i.setMatrixAt(u,Se.matrix),i.setColorAt(u,new Ut(v[4])),Se.position.y+=.256*g,Se.scale.set(.052,.021,.052),Se.updateMatrix(),s.setMatrixAt(u,Se.matrix),s.setColorAt(u,new Ut(v[3]));const _=r.length/3;for(let y=0;y<=6;y++){const w=(y-3)*.38;for(const I of[0,1])r.push(x+(A+.005)*Math.sin(w),M+g*(.034+.093*I),-8.74+(A+.005)*Math.cos(w)),o.push((d%4+.01+.98*y/6)/4,(3-Math.floor(d/4)+.01+.98*I)/4);const E=_+2*y;y<6&&a.push(E,E+2,E+1,E+1,E+2,E+3)}}}const c=new Ce;c.setAttribute("position",new ie(r,3)),c.setAttribute("uv",new ie(o,2)),c.setIndex(a),c.computeVertexNormals(),n.club?e.clear():e.add(new Te(c,Qd)),n.stock=e,n.servings=[];function l(f,h,u,d){const v=Mo[f].group.clone();v.position.set(h,u+.007,-d),n.front.add(v);const x=tt(n.front,fe,m3,h,u+.003,-d);x.scale.set(.132,.006,.132),x.visible=v.visible=!1,n.servings.push({id:f,item:v,base:x,x:n.side*(5+d),z:n.z+n.side*h,remaining:3})}if(n.lounge){for(let f=0;f<12;f++)l(f,-2.028,1.541,1.96+f*.505);for(const f of[2.62,5,7.38])for(const h of[-1,1])l(h===1?12:13,2.013,1.47,f+h*.196);return}for(const f of[-1,1]){const h=n.club?4.35:3.33,u=(n.club?.44:.19)+.8375;l(12,f*2.05,u,h-.36),l((t+(f+1)*3)%12,f*1.82,u,h),l(13,f*2.05,u,h+.36)}if(n.beach){for(let f=0;f<10;f++)l(f,5.62,1.562,14.07+f*.57);for(const f of[16.61,20.81,23.69])l(12,-2.07,1.015,f-.98)}if(n.skyBar){for(let f=0;f<10;f++)l(f,2.25,os+1.105,28.5+f*.46);for(const f of[34.62,36.65])l(12,1.95,os+.646,f-.17)}if(n.yard)for(const f of[16.85,19.37])l(12,-2.78,1.134,f-.93);if(n.yard)for(let f=0;f<12;f++)l(f,2.23,1.542,13.27+f*.56);if(!n.club)for(let f=0;f<Ds.length;f++)l(f,n.rearPassage?-3.4+f*.32:(f-7)*.43,1.43,6.78);if(n.casino)for(let f=0;f<32;f++){const{x:h,d:u}=Ms(f*Math.PI/16,3.975);l(f%14,h,ye+1.11,u)}if(n.velvet)for(const[f,h]of Oh)l(12,f,ye+1.12,h);if(n.velvet)for(let f=0;f<10;f++)l(f,-2.72,ye+1.17,18.77+f*.47);if(t===3)for(let f=0;f<12;f++)l(f,-2.92,ye+1.18,18.98+f*.345)}const jc=[],xa=new Qa(16753748,0,.82,2);be.add(xa);const e0=nl(16768939,.19);e0.reflectivity=.44;const M3=Ur([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]]),y3=Ur([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]]),za=new Ht({color:11495205,specular:16768672,shininess:72,envMap:ai,reflectivity:.32,combine:qa}),_3=Ur([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]]),S3=new Ht({color:16768941,emissive:9061654,shininess:17}),b3=new Bt({color:2627591}),Eu=Ur([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16),A3=new Bt({color:16750635,toneMapped:!1,transparent:!0,opacity:.8,depthWrite:!1}),w3=new Bt({color:16774588,toneMapped:!1}),n0=Re(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,203,115,.85)"),t.addColorStop(.28,"rgba(255,135,39,.32)"),t.addColorStop(1,"rgba(255,92,8,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}),E3=new Bt({map:n0,transparent:!0,blending:Mn,opacity:.48,depthWrite:!1}),T3=new vh({map:n0,transparent:!0,blending:Mn,opacity:.54,depthWrite:!1});function Kc(n,t,e,i){const s=new ve;s.position.set(t,e,-i),n.front.add(s),tt(s,y3,za,0,0,0),tt(s,_3,S3,0,.011,0),tt(s,fe,b3,0,.09,0).scale.set(.003,.015,.003),tt(s,M3,e0,0,0,0).renderOrder=4;const r=tt(s,t0,$d,0,.156,0);r.scale.setScalar(.055),r.rotation.x=Math.PI/2,r.renderOrder=5;const o=tt(s,Eu,A3,0,.094,0);o.renderOrder=2,tt(o,Eu,w3,0,.001,0).scale.set(.58,.67,.58);const a=new ad(T3);a.position.y=.11,a.renderOrder=3,s.add(a);const c=tt(s,jd,E3,0,.001,0);c.rotation.x=-Math.PI/2,jc.push({holder:s,flame:o,halo:a,spill:c,x:n.side*(5+i),z:n.z+n.side*t,phase:jc.length*2.31})}function R3(n,t){let e=2.7;xa.intensity=0;for(const i of jc){const s=Math.hypot(i.x-n.x,i.z-n.z);if(i.holder.visible=s<12,!i.holder.visible)continue;const r=t+i.phase,o=1+.071*Math.sin(r*12.7)+.046*Math.sin(r*19.1)+.038*Math.sin(r*5.3);i.flame.scale.y=o,i.flame.rotation.z=.12*Math.sin(r*4.2)+.055*Math.sin(r*16),i.halo.scale.setScalar(.18*o),i.spill.scale.setScalar(.34*o),s<e&&(e=s,xa.position.set(i.x,i.holder.position.y+.117,i.z),xa.intensity=.042*o*(1-Nt.smoothstep(s,1.35,2.7)))}}const Lr=Re(128,128,n=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])n.fillStyle=e,n.beginPath(),n.arc(64,64,t,0,Math.PI*2),n.fill()});for(let n=0;n<20;n++){const t=n%2?1:-1,e=4-8*Math.floor(n/2);Ee=new xe,Ee.position.set(t*5,0,e),Ee.rotation.y=-t*Math.PI/2,Ee.updateMatrix(),be.add(Ee);const i=n<2?n+2:n===2?0:n===3?1:n,s=i===0?"#ffb933":i===2?"#ff162b":mr[i%6],r=8+n*7%5;n!==6&&n!==4&&n!==1&&i!==0&&i!==2&&F(0,r/2+(n===19?7.6:n===3||n===5||n===7?3.23:1),-10.6,8,r,3.2,3482424),F(0,0,-2,8,.38,4.8,5523803),F(0,.09,.54,8,.18,.3,7365752),F(0,.191,.406,8,.035,.04,s,!0);const o=i===1?2.05:.24+i%4*.28;F(0,3.3,(o-4)/2,8,.26,4+o,4800599),F(0,3.3,o+.01,8,.08,.06,s,!0),F(0,(r+3.43)/2,-2,7.98,r-3.43,4,[6509427,6640742,4670812][n%3]);for(let h=-3;h<4;h+=2)F(h,7.32,.02,1.53,1.66,.09,2169137),F(h,7.32,.08,1.34,1.49,.04,(n+h)%4?2371654:16758884,!0),F(h,7.32,.12,.055,1.5,.06,1512225),F(h,6.45,.18,1.75,.1,.48,8680836);for(const h of[-3.84,3.84])F(h,1.7,.01,.24,3.3,.32,5325659);if(F(0,r,.1,8,.24,.44,9734032),F(0,6.34,.12,8,.14,.42,2367541),n%3!==0){F(0,6.43,.51,7.62,.16,1.04,8550787),F(0,7.33,1,7.65,.058,.06,11645102);for(let h=0;h<33;h++)F(-3.78+h*.236,6.9,1,.033,.86,.038,5261656)}if(r>9)for(let h=-3;h<=3;h+=2){F(h,9,.07,1.45,1.16,.16,2367280);for(let u=0;u<6;u++)F(h,8.54+u*.176,.17,1.44,.047,.1,7431026)}const a=Ke(ga[i],s,i);n3(n,i,s,a,t,e),x3(Gt[n],n);const c=Ny(i===1?"WB":ga[i],i===0?"#00fdff":s);if(i===0){lt(0,4.88,.07,7.96,2.93,Oy);for(let h=0;h<15;h++){const u=3.52+h*.19;for(let d=-3;d<=3;d++){const v=.15+.15*br();F(1.12*d,u,v,1.1,.06,v,9920546),F(1.12*d,u+.027,v*1.5+.01,1.1,.024,.025,h%3?16768869:16775646,!0)}}for(const h of[-2,2])lt(h,4.95,.51,2.54,2.54,c).material.alphaTest=.3}else if(i===2){F(0,4.9,.14,7.98,2.94,.24,3421514);for(let h=0;h<5;h++)for(const u of[-1,1]){const d=new Te(jn,new Bt({color:h%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+h*.54,4.89+u*.48,.36),d.rotation.z=-u*.8,d.scale.set(1.38,.15,.16),Ee.add(d)}lt(1.65,4.87,.29,4.35,1.93,a)}else{const h=i%3*.24;if(lt(0,4.63+h,.15,i%2?7.8:5.8,i%2?2.28:1.83,a),i%2===0)for(let u=0;u<9;u++)F(-3.87+u*.96,4.93,.064,.08,2.85,.12,s,!0)}if(i%3===1){const h=lt(0,3.155,o-1.93,7.9,3.8,Fy,Math.PI/2);h.material.color.multiplyScalar(1.55),h.layers.enable(1);for(let u=-3;u<4;u+=2)for(let d=0;d<2;d++){const v=o-.95-d*1.88;for(let x=0;x<8;x++)for(const M of[-1,1])F(u-.7+x*.2,3.13,v+M*.8,.201,.028,.035,mr[(x+d+3)%6],!0),F(u+M*.8,3.13,v-.7+x*.2,.035,.028,.2,mr[(x+u+5)%6],!0)}}const l=t*(2.7-.4*(i%4)),f=lt(l,4.55+i%3*.43,1.39,i%2?1.96:2.48,i%2?1.96:1.16,i%2?c:a);if(f.material.alphaTest=.35,f.rotation.y=t*Math.PI/2,F(l,5.64+i%3*.43,1.29,.08,.09,2.58,1052184),F(l,5.22+i%3*.43,1.39,.07,.85,.07,1052696),Yi(0,.014,1.48,11,8,i===0?"#ff1625":s,!0),i%3===0||i===2){for(let u=0;u<3;u++)F(0,.22+u*.09,-.15-u*.32,7.64,.08,.35,5326422),F(0,.244+u*.09,.032-u*.32,7.61,.028,.018,i===0||u===1?16768648:16716860,!0);if(i===0||i===2){ao(Gt[n].instances),Gt[n].instances.children.forEach(u=>u.layers.enable(i===2?4:3));continue}const h=Re(768,432,u=>{const d=u.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),u.fillStyle=d,u.fillRect(0,0,768,432),u.strokeStyle=s;for(let v=0;v<11;v++)u.lineWidth=3+v*.34,u.globalAlpha=.18+v*.065,u.beginPath(),u.moveTo(0,12+v*8),u.lineTo(768,12+v*4),u.stroke(),u.beginPath(),u.moveTo(0,420-v*4),u.lineTo(768,420-v*8),u.stroke();u.globalAlpha=1,u.fillStyle="#ede8ff",u.textAlign="center",u.font="italic 900 142px sans-serif",u.fillText(ga[i],384,245,658),u.fillStyle=s,u.font="bold 28px sans-serif",u.fillText("P A T T A Y A    /    N I G H T S",384,316)});h.anisotropy=4;for(const u of[-1,1]){F(u*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])F(u*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),Yi(u*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)F(u*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);lt(u*2.64,1.94,-1.02,2.38,1.35,h);for(let d=0;d<4;d++)F(u*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);F(u*2.62,1.36,.1,2.34,.05,.05,16764531,!0),F(u*1.31,1.75,-1,.068,2.63,.08,s,!0)}Yi(0,.024,.88,8,2.7,"#ff0022",!0),ao(Gt[n].instances);continue}for(let h of[-2.55,2.55])F(h,2.48,-7.9,1.68,.99,.14,1052440),lt(h,2.48,-7.81,1.56,.87,zy);for(let h of[-2,2])F(h,2.95,-.26,.025,.54,.025,2299938),F(h,2.67,-.26,.34,.12,.34,16771771,!0),Yi(h,2.66,-.21,1.54,1.34,"#ffaf55");if(i%3!==0){for(let h=-3.6;h<=3.61;h+=.9)Math.abs(h)>1.2&&F(h,.82,.18,.046,1.26,.046,1841704);for(let h of[.6,1.4])for(const u of[-1,1])F(u*2.48,h,.18,2.3,.053,.06,11183278)}ao(Gt[n].instances)}function ao(n){for(const[t,e]of es){const i=new Ls(jn,t?new Bt:new Ah({emissive:1117720}),e.length);e.forEach(([s,r],o)=>{i.setMatrixAt(o,s),i.setColorAt(o,new Ut(r))}),t?(i.material.color.multiplyScalar(1.92),i.layers.enable(1)):(i.castShadow=!0,i.receiveShadow=!0),n.add(i)}es.clear()}for(let n=0;n<12;n++){const t=5-n*7,e=new Bs([new L(-5,8,t),new L(0,6.4,t+.6),new L(5,8,t+1)]);be.add(new Te(new ls(e,24,.027,5),new Bt({color:1248800})))}for(const n of[10,-74])Ee=new xe,be.add(Ee),Ee.position.z=n,Ee.rotation.y=n>0?Math.PI:0,lt(0,4,0,15,9,Ke("PATTAYA","#f369aa"));const Dr=6.4,il=Gt[19].z+2.48,Ns=(n,t)=>n>13.55&&t<-58.9&&t>-72;function i0(n){return new L(il-n.z,n.y,n.x-Dr)}function Jr(n,t,e){return new L(Dr+e,t,il-n)}const We=new ve,To=3.84,s0=[],r0=[],Bh=[],o0=[],Ts=document.querySelector("#spaButton"),gi=document.querySelector("#spaMenu"),C3=document.querySelector("#spaTitle"),P3=[0,1,2,3,4].map(n=>document.querySelector("#spa"+n));let _s=null,Pn=null,Ro=!1,wr=0,to=[],Yc,Ma,ya;const a0=(To-.19)/8,l0=n=>Nt.clamp(.19+(n-8)*a0,.19,To);function I3(n,t){const e=Math.abs(n);return t<16.36?e<(t<8.3?.8:1.1):t>36.55||e>6.13||t>26.7&&e<.34||Math.abs(t-26.8)<.36&&(Math.abs(e-2.08)>.59||wr===Math.sign(n))?!1:!s0.some(([i,s,r,o])=>n>i&&n<s&&t>r&&t<o)}function U3(){be.add(We);const n=Ee;Ee=We;const t=To,e=12683847,i=16773076,s=5857341,r=(m,p=1,S=1)=>ze("./assets/spa/"+m+".webp",p,S),o=new Ht({map:r("teak",2,1),shininess:32,specular:9791300}),a=new vn({color:i,roughness:.87}),c=new Ht({map:r("silk",2,1)}),l=r("night"),f=r("lotus"),h=new Bt({map:r("lamp")}),u=new Ht({transparent:!0,opacity:.37,color:14742772,shininess:92,depthWrite:!1}),d=new Ht({color:e,envMap:ai,reflectivity:.23,shininess:85}),v=new Map;function x(m,p,S,b,U,C,N,O=0,G=jn){const k=new xe;k.position.set(p,t+S,b),k.scale.set(U,C,N),k.rotation.y=O,k.updateMatrix(),v.has(m)||v.set(m,new Map);const Q=v.get(m);Q.has(G)||Q.set(G,[]),Q.get(G).push(k.matrix)}function M(m,p,S,b){s0.push([m-S/2-.21,m+S/2+.21,p-b/2-.21,p+b/2+.21])}function g(m,p,S,b,U=o){x(U,m,1.78,p,S,3.56,b),M(m,p,S,b)}const A=(m,p,S,b,U=1.42)=>o0.push({x:m,z:p,label:S,type:b,range:U});function _(m,p,S){x(d,m,(3.55+S)/2,p,.027,3.55-S,.027),x(h,m,S,p,.51,.59,.51,0,fe);for(const b of[-1,1])x(d,m,S+b*.28,p,.535,.03,.535,0,fe);Yi(m,t+.03,p,2.7,2.7,16759381,!0)}function y(m,p){x(o,m,.285,p,.49,.56,.49,0,fe);const S=new ci(1,8,6),b=new Ht({color:4548152});for(let U=0;U<11;U++){const C=U*2.4,N=tt(We,S,b,m+Math.sin(C)*.18,t+.91,p+Math.cos(C)*.18);N.scale.set(.093,.55+U%4*.077,.039),N.rotation.set(0,C,.25+.65*U/11,"YXZ")}}function w(m,p,S,b,U,C=!1){const N=Re(768,162,O=>{O.fillStyle="#39251b",O.fillRect(0,0,768,162),O.strokeStyle="#ffcd81",O.lineWidth=5,O.strokeRect(8,8,752,146),O.textAlign="center",O.fillStyle="#ffe1a1",O.font="bold 84px serif",O.fillText(U,384,112,706)});lt(m,t+p,S,b,b*.211,N).rotation.y=C?0:Math.PI}x(o,3.99,-.085,11.76,4.68,7.49,8.44),x(o,-1.88,-.085,11.76,.46,7.49,8.44),x(o,0,-t+.092,7.56,2.82,.192,.92),x(o,0,-t/2-.055,26.5,12.94,t-.12,20.95),x(o,0,3.61,11.63,3.28,.2,8.94),x(o,0,1.33,7.61,3.22,4.49,.18),x(o,0,2.99,16,3.18,1.12,.16),w(0,2.84,16.12,2.48,"GLOW  ↓",!0);for(let m=0;m<24;m++){const p=.19+(m+1)*(t-.19)/24,S=8+(m+.5)/3;if(x(o,0,p-t-.095,S,2.84,.19,.338),F(0,p-.025,S-.166,2.76,.023,.016,16759896,!0),m%3===0)for(const b of[-1,1])x(d,1.26*b,p-t+.47,S,.055,.94,.055)}for(const m of[-1,1]){const p=tt(We,Oe,d,m*1.26,3.035,12);p.rotation.x=-Math.atan(a0),p.scale.set(.077,.077,8.86),x(o,m*1.57,-.15,11.72,.2,7.53,8.64),x(o,m*4.05,1.78,16,4.94,3.56,.2),x(o,m*1.55,-.43,8.25,.24,6.95,.24);for(let S=1;S<5;S++)F(m*1.55,S,8.1,.29,.43,.2,16760946,!0);y(5.7*m,17.15)}w(0,-.64,8.11,3.14,"BAAN MALI"),w(0,-1.12,8.12,2.43,"THAI SPA  ↑"),x(o,0,-.14,26.48,12.96,.28,21),x(o,0,3.64,26.48,13,.17,21.1);for(let m=0;m<43;m++)x(o,m*.3-6.3,3.49,26.48,.238,.09,21);g(0,36.96,13,.16),g(0,31.87,.17,10.18);for(const m of[-1,1]){g(m*6.44,26.5,.16,21,a),x(o,m*4.63,1.78,26.8,3.5,3.56,.17),x(o,m*.63,1.78,26.8,1.26,3.56,.17),x(o,m*2.08,3,26.8,1.67,1.11,.18);const p=tt(We,jn,o,m*2.08,t+1.22,26.69);p.scale.set(1.68,2.44,.1),r0.push({door:p,s:m}),w(m*2.08,2.82,26.68,1.51,m===1?"SUITE 01":"SUITE 02"),A(m*2.08,27.47,"Privacy lock","lock",1.05)}lt(0,t+1.86,25.61,2.59,3.14,f).rotation.y=Math.PI,g(0,25.74,2.61,.14),x(o,0,.5,23.92,2.54,1,.74,0,Oe),M(0,23.92,2.54,.74),x(a,0,1.04,23.92,2.59,.08,.8,0,Oe),w(0,.62,23.536,1.77,"BAAN MALI"),A(0,23.08,"Reception","desk",1.61);for(const m of[-1,1])y(m*1.66,24.66),_(m*1.68,22.88,2.73);for(let m=0;m<3;m++){const p=18.31+m*2.03;_(4.31,p,2.76);const S=new Ht({color:s});x(S,5.11,.48,p,1.15,.43,1.13,0,Oe),x(S,5.58,1.02,p,.3,1.18,1.13,0,Oe),x(S,4.1,.32,p,.63,.62,.97,0,Oe);for(const U of[-1,1])x(S,5.06,.79,p+U*.51,1.03,.23,.166,0,Oe);M(4.83,p,2.1,1.26),A(3.48,p,"Foot massage","foot",1.18),x(o,3.23,.21,p,.48,.4,.48,0,fe);const b=new Ht({color:2306633,specular:12692868,shininess:54});x(b,6.326,1.89,p,.046,2.66,1.92),lt(6.289,t+1.91,p,1.863,2.59,l).rotation.y=-Math.PI/2,x(d,6.26,1.91,p-.41,.04,2.62,.036),x(o,4.36,.29,p-.77,.61,.57,.39,0,Oe),x(h,4.36,.7,p-.77,.19,.25,.19,0,fe);for(let U=0;U<3;U++)x(a,3.99,.636+U*.066,p,.4,.065,.66,0,Oe);for(let U=0;U<10;U++)x(o,6.26,3.14-U*.057,p,.087,.046,1.94);x(o,-4.62,.1,p,3.39,.19,1.9),M(-4.62,p,3.39,1.9),E(-4.57,p,.2,Math.PI/2),A(-2.8,p,"Thai massage","thai",1.23),_(-4.6,p,2.82);for(let U=0;U<12;U++)x(a,-6.12+U*.197,1.77,p+.95,.23,3.31,.065,U%2?.39:-.39);F(-2.91,t+.132,p,.017,.032,1.87,16758087,!0)}function E(m,p,S,b){x(a,m,S+.11,p,1.04,.218,2.23,b,Oe),x(c,m-.67*Math.sin(b),S+.225,p-.67*Math.cos(b),1.052,.021,.58,b),x(a,m+.85*Math.sin(b),S+.28,p+.85*Math.cos(b),.69,.128,.4,b,Oe)}const I=new Ht({color:8833987,transparent:!0,opacity:.77,envMap:ai,reflectivity:.19,shininess:97}),R=new Ht({map:ze("./assets/nova/marble.webp",3,3),shininess:39});for(const m of[-1,1]){const p=C=>m*C;x(o,p(.57),1.04,29.24,.82,2.07,1.85),M(p(.57),29.24,.82,1.85);for(const C of[-.09,.09])x(d,p(1.01),1.17,29.24+C,.052,.46,.041);A(p(1.22),29.24,"Wardrobe","change",1.58),g(p(3),28.02,.13,2.44,a),g(p(3),31.1,.13,1.03,a),g(p(4.71),31.55,3.42,.16),lt(p(4.72),t+1.89,31.454,2.44,2.64,f).rotation.y=Math.PI,x(o,p(4.72),.33,29.6,1,.66,2.18),M(p(4.72),29.6,1.1,2.29),E(p(4.72),29.6,.66,0),A(p(4.03),29.6,"Private massage","private",1.62),y(p(5.91),30.89),_(p(4.72),29.42,2.94),x(R,p(3.25),.012,34.27,6.22,.024,5.18),g(p(2.71),35.37,.14,3.06),g(p(.47),33.85,.85,.12),x(u,p(2.315),1.39,33.85,.76,2.75,.085),M(p(2.315),33.85,.76,.085);for(let C=0;C<2;C++)x(o,p(1.41),.23+C*.26,35.79+C*.64,2.48,.44+C*.52,.65),F(p(1.41),t+.39+C*.52,35.45+C*.64,2.39,.029,.023,16752938,!0);M(p(1.41),36.11,2.48,1.36);for(let C=0;C<13;C++)x(o,p(.21+.195*C),1.54,36.79,.184,3.27,.09);x(o,p(2.29),.4,34.36,.54,.77,.57);for(let C=0;C<8;C++)x(L3,p(2.16+C%3*.13),.81,34.21+.135*Math.floor(C/3),.149,.145,.15,C,Oe);A(p(1.42),35.19,"Sauna","sauna",1.26),_(p(1.45),34.74,2.84);const S=tt(We,new Ja([[0,.05],[.42,.05],[.56,.61],[.55,.65],[.48,.65],[.38,.19],[0,.19]].map(([C,N])=>new ht(C,N)),48),a,p(4.8),t,32.94);S.scale.x=1.97,M(p(4.8),32.94,2.14,1.12),A(p(3.58),32.94,"Soaking bath","bath",1.43);const b=tt(We,fe,I,p(4.8),t+.51,32.94);b.scale.set(1.79,.015,.899),x(d,p(5.88),.5,32.94,.047,.93,.047),x(d,p(5.73),.941,32.94,.35,.042,.042),x(u,p(3.78),1.29,36.07,.066,2.55,1.54),M(p(3.78),36.07,.066,1.54),x(u,p(5.75),1.29,34.68,1.23,2.55,.08),M(p(5.75),34.68,1.23,.08),x(d,p(4.95),3.01,35.83,.041,.99,.041),x(d,p(4.95),2.53,35.83,.55,.055,.55,0,fe),A(p(4.95),35.83,"Rain shower","shower",1.55);for(let C=0;C<3;C++){const N=p(4.48+C*.37),O=32.91+.135*Math.cos(C*4);for(let G=0;G<5;G++)x(a,N+.045*Math.sin(1.257*G),.536,O+.045*Math.cos(1.257*G),.043,.017,.074,1.257*G,Oe);x(d,N,.547,O,.041,.022,.04)}x(o,p(5.91),.172,28.12,.67,.34,.55);for(let C=0;C<2;C++)x(a,p(6.19),1.49,28.7+C*.23,.16,1.09,.265,0,Oe),x(d,p(6.14),2.04,28.7+C*.23,.055,.085,.048);x(c,p(6.075),1.423,28.814,.082,.073,.526);const U=new Ls(fe,I,62);U.visible=!1,We.add(U),Bh.push({rain:U,water:b,s:m});for(let C=0;C<3;C++)x(a,p(5.91),.39+C*.138,28.12,.57,.13,.4,0,Oe),x(d,p(5.29+C*.18),.24,36.62,.096,.31,.096,0,fe);_(p(3.3),32.76,2.79)}for(const[m,p]of v)for(const[S,b]of p){const U=new Ls(S,m,b.length);b.forEach((C,N)=>U.setMatrixAt(N,C)),U.receiveShadow=!0,We.add(U)}ao(We),Ee=n,We.position.set(Dr,0,il),We.rotation.y=Math.PI/2,We.updateMatrixWorld(!0)}const L3=new Ah({color:3748402});U3();const Ba=tt(We,new ci(.087,16,12),new Ht({color:14004072}),0,0,0);Ba.visible=!1;const c0=Array.from({length:10},()=>{const n=new ad(new vh({map:el,transparent:!0,blending:Mn,depthWrite:!1,opacity:.08,color:16770746}));return n.visible=!1,We.add(n),n});let h0="Choose a treatment";function D3(){Yc=Qt.resident.children.find(n=>n.name==="arin-kai"),Ma=Yc.material,ya=Ma.clone(),ya.customProgramCacheKey=()=>"mali-spa-wrap",ya.onBeforeCompile=n=>{Ma.onBeforeCompile(n),n.fragmentShader=n.fragmentShader.replace("vec3 dye=h>0.985?jacket:charcoal;",`
   float belt=abs(h-1.084);
   vec3 dye=(belt<.028 || abs(h-.623)<.012 || abs(ax-.625)<.014 || (frontPanel>.5 && abs(vCut.x-.41*(h-1.18))<.013 && h>1.1))?vec3(.17,.19,.23):vec3(.97,.89,.72);
   if(h<.61 || ax>.64)coverage=0.;
  `).replace("if(h<0.138)","if(h<0.0)")};for(let n=0;n<5;n++){const t=gn[5].resident.children.filter(i=>i.isSkinnedMesh).map(i=>{const s=i.material.clone();if(i.name==="lin"){X0(s,!0);const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-staff",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("float hem=0.80;","float hem=0.075;").replace("vec3(0.93,0.09,0.055)","vec3(.18,.235,.116)").replace("vec3(0.021,0.078,0.18)","vec3(.092,.114,.074)")}}if(/hair/i.test(i.name)&&s.color.set([2561298,3875096,1643285,9064746,1248782][n]),n>=3&&i.name==="lin"){const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-guest",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("vec3(.18,.235,.116)","vec3(.79,.59,.46)").replace("vec3(.092,.114,.074)","vec3(.44,.32,.29)")}}const r=new Pi(i.geometry,s);return r.name=i.name,r.frustumCulled=!1,r}),e=ni(t,!1,!0,!1,Zi[1]);We.add(e.resident),to.push(e),e.resident.position.set(n===0?0:n===1?3.23:-4.1,To,n===0?24.83:n===1?18.31:21.23),e.resident.rotation.y=n===0?Math.PI:n===1?Math.PI/2:-Math.PI/2,e.walkPose(0,0)}}function sl(n){Ro=n,Yc.material=n?ya:Ma}function _a(){const n=i0(at);if(!Ns(at.x,at.z)||n.z<16||se||qe||Kn){_s=null,Ts.hidden=!0;return}let t=1/0;_s=null;for(const e of o0){if(n.z>26.8!=e.z>26.8||e.z>26.8&&e.x*n.x<0||e.type==="lock"&&n.z<27.18||e.type==="sauna"&&n.z<33.82)continue;const i=Math.hypot(n.x-e.x,n.z-e.z);i<e.range&&i<t&&(t=i,_s=e)}if(Ts.hidden=!_s||!gi.hidden,_s){const e=_s,i=e.type==="lock"?wr?"Unlock suite":"Lock suite":e.type==="change"?Ro?"Wear street clothes":"Change into spa wrap":e.label;Ts.textContent=i+(de?"":" [E]")}}function kh(){if(gi.hidden=!0,Qn(),!Pn)return;const{saved:n,angle:t,wasDressed:e,wet:i}=Pn;be.add(Qt.resident),Qt.resident.rotation.set(0,t,0),at.copy(n),Mt.rotation.copy(Pn.view),i&&sl(e),Pn=null,Ba.visible=!1;for(const s of c0)s.visible=!1;for(const s of Bh)s.rain.visible=!1;Xh.style.display="",Qt.walkPose(0,0),ii(0,0,0)}function f0(){if(Pn||!gi.hidden){kh();return}_a();const n=_s;if(!n)return;if(n.type==="lock"){wr=wr?0:Math.sign(n.x),_a();return}if(n.type==="change"){sl(!Ro),_a();return}const t=n.type==="desk"?["Thai • right mats","Foot • left chairs","Oil • private suites","Bath & sauna • suites"]:n.type==="private"?["Oil massage","Aromatherapy","Herbal compress","Head & shoulders"]:n.type==="thai"?["Traditional Thai","Back & shoulders","Leg massage"]:n.type==="foot"?["Foot massage","Reflexology"]:null;if(Qn(),document.pointerLockElement===Tn&&document.exitPointerLock(),!t){Tu(n,n.label);return}C3.textContent=n.type==="desk"?"BAAN MALI  •  Treatment guide":n.label,Ts.hidden=!0,gi.hidden=!1,P3.forEach((e,i)=>{e.hidden=i>=t.length,e.textContent=t[i]||"",e.onclick=()=>{gi.hidden=!0,n.type==="desk"?h0=t[i]:Tu(n,t[i])}})}function Tu(n,t){const e=["bath","shower","sauna"].includes(n.type);Pn={...n,name:t,wet:e,wasDressed:Ro,saved:at.clone(),view:Mt.rotation.clone(),angle:Qt.resident.rotation.y,start:It},We.add(Qt.resident),e&&sl(!0),Xh.style.display="none",Ts.hidden=!1,Ts.textContent="Finish • "+t}Ts.onclick=f0;document.querySelector("#spaClose").onclick=kh;function Ru(n,t,e){const{arm:i,elbow:s}=n.limbs[t],r=t?1:-1,o=n.reach.clone();o.x*=r;const a=i.parent.worldToLocal(e).sub(i.position),c=s.position.length(),l=o.length(),f=Nt.clamp(a.length(),.14,c+l-.001);a.normalize();const h=(f*f+c*c-l*l)/(2*f),u=new L(r,-.3,0);u.addScaledVector(a,-u.dot(a)).normalize().multiplyScalar(Math.sqrt(Math.max(0,c*c-h*h))).addScaledVector(a,h),i.quaternion.setFromUnitVectors(s.position.clone().normalize(),u.clone().normalize()),s.quaternion.setFromUnitVectors(o.normalize(),a.multiplyScalar(f).sub(u).normalize().applyQuaternion(i.quaternion.clone().invert()))}function N3(){const n=i0(at),t=To;if(We.visible=at.z<-42,!Ns(at.x,at.z))return;const e=Pn;n.z<26.4&&Ro&&sl(!1);for(const{s:f,door:h}of r0){const u=wr!==f&&Math.abs(n.z-26.8)<1.72&&Math.abs(n.x-f*2.08)<1.48;h.position.x=f*(u?3.86:2.08)}Fs.textContent=se?"BAAN MALI  /  Return drink to use spa":e?"BAAN MALI  /  "+e.name:n.z<16?"BAAN MALI  /  SPA ↑":n.z<26.8?"BAAN MALI  /  "+h0:"SUITE 0"+(n.x>0?1:2)+(wr?"  •  Locked":""),Zn.visible=!1,me.position.set(at.x,n.y+.92,at.z),me.color.set(16768942),me.intensity=4,fi.forEach((f,h)=>{f.position.copy(Jr(h%2?3.45:-3.45,t+2.79,[19.4,22.5,29.8,34][h])),f.color.set(16760952),f.intensity=9}),Dt.intensity=0;for(const{s:f,water:h,rain:u}of Bh)if(h.position.y=t+.51+.008*Math.sin(It*2.7),u.visible=e?.type==="shower"&&Math.sign(e.x)===f,u.visible){for(let d=0;d<u.count;d++)Se.position.set(f*4.95+.213*Math.sin(d*23),t+2.45-(It*3.72+d*.357)%2.35,35.83+.211*Math.cos(d*3.45)),Se.scale.set(.009,.15,.009),Se.updateMatrix(),u.setMatrixAt(d,Se.matrix);u.instanceMatrix.needsUpdate=!0,u.frustumCulled=!1}for(let f=0;f<to.length;f++){const h=to[f];if(h.idleNPC(It+f),f>=3){const u=f===3;if(h.resident.visible=n.z<26.7&&(!e||(u?e.type!=="foot":e.type!=="thai")),!h.resident.visible)continue;const d=h.resident;if(h.footShadow&&(h.footShadow.visible=!1),u){d.position.set(5.19,t-.24,18.31),d.rotation.set(0,-Math.PI/2,0),h.sitPose();for(const v of h.limbs)v.knee.rotation.x=.31,v.hip.rotation.x=-1.56}else d.position.set(-5.52,t+.564,20.34),d.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ");for(let v=0;v<2;v++){const x=.073*Math.cos(It*2+v);Ru(to[f-2],v,u?Jr(4.13+x,t+.74,18.31+.08*(v?1:-1)):d.localToWorld(new L(v?.08:-.08,1.23+x,-.14)))}continue}if(f){if(h.resident.visible=n.z<26.7,h.resident.position.set(f===1?3.23:-4.17,t+(f===1?-.47:0),f===1?18.31:20.88),h.resident.rotation.set(0,f===1?Math.PI/2:-Math.PI/2,0),h.walkPose(0,0),f===1&&h.sitPose(),h.footShadow&&(h.footShadow.visible=!1),f===2){h.resident.position.y=t-.42;for(const u of h.limbs)u.hip.rotation.x=-.92,u.knee.rotation.x=2.18}for(const[u,d]of h.limbs.entries())d.arm.rotation.z=u?-1.36:1.36,d.elbow.rotation.z=u?-.112:.112}}if(!e)return;const{type:i,name:s}=e,r=Math.sign(e.x),o=e.z,a=It-e.start;e.wet&&c0.forEach((f,h)=>{const u=(a*.34+h*.179)%1;f.visible=!0,f.position.set(r*((i==="bath"?4.59:i==="sauna"?2.3:4.94)+.27*Math.sin(h*4+a)),t+(i==="bath"?.52:i==="sauna"?.89:.08)+u*1.22,i==="sauna"?34.37:i==="bath"?32.94:35.81),f.scale.setScalar(.27+.69*u),f.material.opacity=.12*Math.sin(u*Math.PI)});const c=Qt.resident;c.visible=!0,Qt.footShadow.visible=!1,Qt.walkPose(0,0);const l=(f,h,u,d,v,x)=>{Mt.position.copy(Jr(f,t+h,u)),Mt.lookAt(Jr(d,t+v,x))};if(i==="shower"){c.position.set(r*4.95,t+.03,35.83),c.rotation.set(0,Math.PI,0);for(const f of Qt.limbs)f.arm.rotation.x=-1.5+.25*Math.sin(a*2),f.elbow.rotation.x=-1.23;l(r*4.47,1.73,33.65,r*4.95,1.15,35.82)}else if(i==="bath"||i==="sauna"){const f=i==="bath";if(Qt.sitPose(),c.position.set(r*(f?5.26:1.44),t+(f?-.69:-.44),f?32.94:35.79),c.rotation.set(0,f?-r*Math.PI/2:Math.PI,0),f){for(const h of Qt.limbs)h.knee.rotation.x=.35,h.hip.rotation.x=-1.73;l(r*3.14,1.91,34.15,r*4.9,.65,32.94)}else l(r*1.27,1.77,33.95,r*1.39,.78,35.67)}else{const f=i==="foot",h=i==="private",u=to[f?1:2];if(u.resident.visible=!0,u.walkPose(0,0),f){u.sitPose(),c.position.set(5.19,t-.21,o),c.rotation.set(0,-Math.PI/2,0),Qt.sitPose();for(const d of Qt.limbs)d.knee.rotation.x=.29,d.hip.rotation.x=-1.55;u.resident.position.set(3.23,t-.47,o),l(3.25,1.74,o-1.56,4.33,.91,o)}else{const d=h?.89:.428,v=s.includes("Leg")?-.46:s.includes("Head")?.55:.23;if(c.position.set(h?r*4.72:-5.52,t+d+.142,h?28.65:o),c.rotation.set(Math.PI/2,h?0:Math.PI/2,0,"YXZ"),u.resident.position.set(h?r*4.23:-4.57+v,t+(h?0:-.42),h?29.6+v:o+.49),u.resident.rotation.set(0,h?r*Math.PI/2:Math.PI,0),!h)for(const x of u.limbs)x.hip.rotation.x=-.92,x.knee.rotation.x=2.18;h?l(r*3.26,2.26,28.12,r*4.6,1.11,29.6):l(-2.78,1.88,o-.86,-4.55,.86,o)}for(let d=0;d<2;d++){const v=s.includes("Oil")?1.5:s.includes("Aroma")?1.13:s.includes("Herbal")?1.94:s.includes("Reflex")?4.1:2.85,x=Math.sin(a*v+d*(s.includes("Thai")?.28:2.4)),M=f?.09:s.includes("Leg")?.53:s.includes("Head")?1.51:1.2,g=new L((d?1:-1)*.086,M+.095*x,f?.08:-.139-.02*x);s==="Herbal compress"&&d===0&&(Ba.visible=!0,g.z-=.09,Ba.position.copy(We.worldToLocal(c.localToWorld(g.clone())))),Ru(u,d,f?Jr(4.13+.06*x,t+.74,o+(d?1:-1)*.09):c.localToWorld(g))}}}const u0=document.querySelector("#pad"),Vh=document.querySelector("i"),Rs=new ht,Ti=new Set;let yo=-1,_o=-1,Jc=0,Zc=0;const at=new L,lo=document.querySelector("#djMusic");let En,Ji,d0,Qc=!1,ns=!1,Hh=0;function Gh(){ns||!window.AudioContext||(En||(En=new AudioContext,Ji=En.createGain(),Ji.gain.value=0,Ji.connect(En.destination)),En.state!=="running"&&En.resume().catch(()=>{}))}for(const n of["pointerdown","touchend","keydown"])document.addEventListener(n,Gh,{passive:!0});async function F3(){Qc=!0;try{const n=await fetch("./assets/moon/night.mp3");if(!n.ok)throw Error("DJ audio unavailable");const t=await En.decodeAudioData(await n.arrayBuffer()),e=En.createBufferSource();e.buffer=t,e.loop=!0,e.loopEnd=Math.min(30,t.duration),e.connect(Ji),e.start(),d0=e}catch(n){console.warn(n),ns=!0}finally{Qc=!1}}function Wh(n){Hh=n,lo.hidden=n<=0;const t=En?.state!=="running",e=ns||t?"Play DJ":"Mute DJ";if(lo.textContent!==e&&(lo.textContent=e),!Ji)return;n>0&&!d0&&!Qc&&!ns&&F3();const i=ns||document.hidden?0:n;Ji.level!==i&&(Ji.level=i,Ji.gain.setTargetAtTime(i,En.currentTime,.12))}lo.onclick=()=>{ns=!ns&&En?.state==="running",Gh(),Wh(Hh),lo.blur()};document.addEventListener("visibilitychange",()=>{document.hidden?En?.suspend().catch(()=>{}):!ns&&En&&Gh(),Wh(Hh)});const $c=document.querySelector("#viewMode"),Cu=document.querySelector("#jump"),Cs=document.querySelector("#sprint");let Qt,ri=!1,qe=0,Kn=0,eo=3.05,qh=-1;const co=document.querySelector("#seat"),Xh=document.querySelector("#actions");let ce=null;const Pu=new L,Iu=new yn;function p0(){if(qe||Kn)return null;let n=null,t=1/0;for(const e of Fn){const i=e.x-at.x,s=e.z-at.z,r=i*i+s*s;r>e.range*e.range||r>=t||!e.tide&&!e.roof&&!e.yard&&!e.lounge&&e.sofa&&s*Math.cos(e.yaw)>0||!e.nova&&!e.sofa&&i*Math.sin(e.yaw)<0||(t=r,n=e)}return n}const Co=new rd;Co.background=new Ut(464152);const Hn=new Rh(-1,1,1,-1,.01,5);Hn.position.y=2;Hn.up.set(0,0,-1);Hn.lookAt(0,0,0);const m0=new Qa(16774109,5.2,5);m0.position.set(-.28,1.45,-.24);const g0=new dd(14282495,1.1);g0.position.set(1,2,.45);Co.add(m0,g0,new ud(16775922,11714244,1.34));const Ri=new ve;Co.add(Ri);const O3=new Ht({color:15121272}),th=tt(Ri,new je(.006,.014,.97,16),O3,-.53,.052,0);th.rotation.z=-Math.PI/2;const v0=tt(Ri,fe,new Bt({color:7458798}),-.039,.052,0);v0.scale.set(.012,.013,.012);const x0=qc(Ri,[new L(0,.043,0),new L(1,.043,0)],new d1({color:16775646,dashSize:.024,gapSize:.015}));x0.computeLineDistances();const M0=tt(Ri,new Un(en,.0017,6,32),Xd,0,.043,0);M0.rotation.x=Math.PI/2;const y0=document.querySelector("#snooker"),jh=document.querySelector("#playCue"),rl=document.querySelector("#power"),_0=document.querySelector("#strike"),z3=document.querySelector("#score"),B3=document.querySelector("#notice");let Ye=null,li=0,Er=-1;function S0(){const n=Gn(at.x,at.z);if(!n?.table||se||ce||qe||Kn)return null;const t=Math.max(0,Math.abs(Math.abs(at.x)-9.75)-1.18),e=Math.max(0,Math.abs(at.z-n.z)-.67);return Math.hypot(t,e)<.87?n.table:null}function b0(){if(!Yn||Ye)return;const n=S0();n&&(Qn(),document.pointerLockElement===Tn&&document.exitPointerLock(),Ye=n,n.saved=n.root.position.clone(),Co.add(n.root),n.root.position.set(0,0,0),n.root.rotation.y=0,li=-.03,rl.value="65",document.body.classList.add("atTable"),y0.hidden=!1,Fs.style.display="none",ol())}function A0(){if(!Ye)return;const n=Ye;n.venue.front.add(n.root),n.root.position.copy(n.saved),n.root.rotation.y=Math.PI/2,Ye=null,Er=-1,Qn(),document.body.classList.remove("atTable"),y0.hidden=!0,Fs.style.display=""}function ol(){const n=Ye;z3.textContent="Score "+n.score+"   ·   Shots "+n.shots+"   ·   "+(n.target===8?"Finished":"On "+(n.target?i3[n.target]:"any colour")),B3.textContent=n.rolling?"Balls in motion":n.message,_0.disabled=n.rolling||n.target===8}function w0(){const n=Ye;if(!n||n.rolling||n.target===8)return;const t=.16+Number(rl.value)*.037;Object.assign(n,{first:0,pots:[],rolling:!0,remainder:0}),n.shots++,n.balls[0].vx=Math.cos(li)*t,n.balls[0].vz=Math.sin(li)*t,ol()}function k3(){const n=Ye;if(n){for(const t of n.balls)Object.assign(t,{x:t.hx,z:t.hz,vx:0,vz:0,out:!1});Object.assign(n,{target:1,score:0,shots:0,rolling:!1,message:"Drag to aim"}),li=-.03,Kd(n),ol()}}document.querySelector("#ccw").onclick=()=>{li-=.004};document.querySelector("#cw").onclick=()=>{li+=.004};de&&(jh.textContent="Play snooker");jh.onclick=b0;_0.onclick=w0;document.querySelector("#rack").onclick=k3;document.querySelector("#leaveCue").onclick=A0;function E0(n){if(!Ye||Ye.rolling)return;const t=an?n.clientY:n.clientX,e=an?innerWidth-n.clientX:n.clientY,i=an?innerHeight:innerWidth,s=an?innerWidth:innerHeight,r=Ye.balls[0],o=(2*t/i-1)*Hn.right-r.x,a=(2*e/s-1)*Hn.top-r.z;Math.hypot(o,a)>.012&&(li=Math.atan2(a,o))}function V3(n){const t=Ye,e=an?innerHeight:innerWidth,i=an?innerWidth:innerHeight,s=Math.max(2.48*i/e,1.35*i/Math.max(100,i-112));if(Hn.top=s/2,Hn.bottom=-s/2,Hn.right=s*e/i/2,Hn.left=-Hn.right,Hn.updateProjectionMatrix(),t.rolling){for(t.remainder+=n;t.rolling&&t.remainder>=1/300;)f3(t,1/300),t.remainder-=1/300;Kd(t),t.rolling||ol()}if(Ri.visible=!t.rolling&&t.target!==8,Ri.visible){th.position.x=-.533-Number(rl.value)*.0012,v0.position.x=th.position.x+.49;const r=t.balls[0],o=Math.cos(li),a=Math.sin(li);Ri.position.set(r.x,0,r.z),Ri.rotation.y=-li;let c=Math.min((Ar-en-Math.sign(o)*r.x)/Math.abs(o),(Ii-en-Math.sign(a)*r.z)/Math.abs(a));for(const l of t.balls){if(l===r||l.out)continue;const f=l.x-r.x,h=l.z-r.z,u=f*o+h*a,d=f*a-h*o;u>0&&Math.abs(d)<2*en&&(c=Math.min(c,u-Math.sqrt(4*en*en-d*d)))}x0.scale.x=M0.position.x=Math.max(.001,c)}sn.render(Co,Hn)}const T0=document.querySelector("#drinks"),Sa=document.querySelector("#grab"),R0=document.querySelector("#cycleDrink"),eh=document.querySelector("#putBack"),tn=new ve;be.add(tn);let se=null,Wn=[],Ps=null,mn=0,ha=null;function So(){const n=Gn(at.x,at.z);if(ha!==n){if(ha)for(const s of ha.servings)s.item.visible=s===se,s.base.visible=!1;ha=n}if(Wn=[],n)for(const s of n.servings){const r=Math.hypot(at.x-s.x,at.z-s.z);s.base.visible=r<7,s.item.visible=s===se||r<7,r<1.56&&!qe&&!Kn&&(s.dist=r,Wn.push(s))}Wn.sort((s,r)=>s.dist-r.dist),Wn.includes(Ps)||(Ps=null);const t=se||Ps||Wn[0];if(T0.hidden=!t,!t)return;const e=Ds[t.id][0],i=(se?mn?"Drinking…":se.remaining?"Drink · "+e+"  "+se.remaining+"/3":"Empty · "+e:"Pick up · "+e)+(de?"":" [G]");Sa.textContent!==i&&(Sa.textContent=i),Sa.disabled=!!se&&(!se.remaining||!!mn),R0.hidden=!!se||Wn.length<2,eh.hidden=!se,eh.disabled=!!mn}function C0(){if(!(!Yn||Ye||mn)){if(se)se.remaining&&(mn=1.48);else{if(So(),se=Ps||Wn[0],!se)return;se.item.visible=!1,tn.add(se.item),se.item.visible=!0,se.item.position.set(0,0,0),Ps=null,U0(0)}So(),se&&(se.item.visible=!0)}}function P0(){if(!se||mn||Ye)return;const n=se;n.base.parent.add(n.item),n.item.position.copy(n.base.position),n.item.position.y+=.004,n.item.rotation.set(0,0,0),n.remaining=3,n.item.children[Mo[n.id].liquid].scale.y=1,n.item.children[Mo[n.id].liquid].visible=!0;const{arm:t,elbow:e}=Qt.limbs[0];t.rotation.set(0,0,1.37),e.rotation.set(0,0,.112),n.item.visible=n.base.visible,se=null,tn.visible=!1,So()}function I0(){!se&&Wn.length>1&&(Ps=Wn[(Wn.indexOf(Ps||Wn[0])+1)%Wn.length],So())}Sa.onclick=C0;R0.onclick=I0;eh.onclick=P0;function U0(n){if(!se)return;const t=Ds[se.id][6],e=Jd[t],i=mn;mn=Math.max(0,mn-n),i>.58&&mn<=.58&&se.remaining--;const s=Nt.smoothstep,r=s(1.48-mn,0,.55)*s(mn,0,.5),o=se.item.children[Mo[se.id].liquid];o.scale.y=Nt.damp(o.scale.y,se.remaining/3,12,n),o.visible=o.scale.y>.018,tn.visible=!0,se.item.visible=!0;const{resident:a,limbs:c}=Qt,l=-r*(t>=3?1.08:1.4),f=e*.38;if(ri||!a.visible){tn.position.set(.176-.15*r,-.236+(.17-e*Math.cos(l*.82))*r-.04*Math.sin(r*Math.PI),-.39+(.267-e*Math.sin(-l*.82))*r),tn.position.applyQuaternion(Mt.quaternion).add(Mt.position),tn.quaternion.copy(Mt.quaternion),tn.rotateX(-l*.82),tn.rotateY(-.25*(1-r));return}const{arm:h,elbow:u}=c[0],d=h.parent,v=new L(-.26,ce?1.27:1.136,.315),x=new L(-.01,1.558,.114);v.lerp(x.add(new L(0,-e*Math.cos(l),-e*Math.sin(l))),r);const g=v.clone().add(new L(-.024,f*Math.cos(l),f*Math.sin(l))).sub(h.position),A=g.length(),_=u.position.length(),y=.338;g.normalize();const w=(_*_+A*A-y*y)/(2*A),E=new L(-.65,-1,0);E.addScaledVector(g,-g.dot(E)).normalize();const I=E.multiplyScalar(Math.sqrt(Math.max(0,_*_-w*w))).addScaledVector(g,w);h.quaternion.setFromUnitVectors(u.position.clone().normalize(),I.clone().normalize());const R=g.multiplyScalar(A).sub(I).normalize().applyQuaternion(h.quaternion.clone().invert());u.quaternion.setFromUnitVectors(new L(-1,0,0),R),tn.position.copy(v).add(d.position).multiply(a.scale).applyQuaternion(a.quaternion).add(a.position),tn.quaternion.copy(a.quaternion),tn.rotateX(l),tn.rotateY(.36)}function L0(){So(),jh.hidden=!S0();const n=ce||p0();if(co.hidden=!n,!n)return;const t=(ce?"Stand up":n.sofa?"Sit on sofa":"Sit on chair")+(de?"":"  [E]");co.textContent!==t&&(co.textContent=t)}function D0(){if(Yn){if(ce)ce=null,at.copy(Pu),Mt.rotation.copy(Iu),Qt.resident.rotation.y=Mt.rotation.y+Math.PI;else{const n=p0();if(!n)return;Pu.copy(at),Iu.copy(Mt.rotation),ce=n,eo=3.05,at.set(n.x,n.top+1.6-.88,n.z),Qt.resident.rotation.y=n.yaw,Mt.rotation.set(ri?-.08:-.22,n.yaw+(ri?Math.PI:n.sofa?-.72:n.angle),0,"YXZ")}Xh.style.display=ce?"none":"",Qn(),L0(),ii(0,0,0)}}co.onclick=()=>{co.blur(),D0()};function N0(){ln&&al(),Yn&&(ri=!ri,ce&&(Mt.rotation.y=ce.yaw+(ri?Math.PI:ce.sofa?-.72:ce.angle)),$c.textContent=ri?"Third person":"First person",Mt.rotation.x=Nt.clamp(Mt.rotation.x,-1.1,ri?1.3:.34),ii(0,0,0))}function F0(){Yn&&!Pn&&gi.hidden&&!ce&&qe===0&&Kn===0&&(Kn=4.85)}$c.onclick=()=>{$c.blur(),N0()};Cu.onclick=()=>{Cu.blur(),F0()};Cs.onpointerdown=n=>{Yn&&(Cs.setPointerCapture(n.pointerId),qh=n.pointerId,Cs.classList.add("active"))};function O0(){qh=-1,Cs.classList.remove("active")}Cs.onlostpointercapture=Cs.onpointercancel=Cs.onpointerup=O0;const Zr=new L,lr=new L;function ii(n,t,e){Os&&Y0(Os);const{resident:i,walkPose:s,idleNPC:r,footShadow:o}=Qt,a=Math.hypot(t,e),c=a/Math.max(.001,n);if(a>1e-5){const f=Math.atan2(t,e)-i.rotation.y;i.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-18*n))}if((Kn||qe)&&(qe+=n*(Kn-7.5*n),Kn-=15*n,qe<=0&&(Kn=qe=0)),i.position.set(at.x,at.y-1.6+qe,at.z),o.position.y=.009-qe/i.scale.y,o.material.opacity=.81-.39*qe,o.visible=!ce,ce?Qt.sitPose():s(a,c,qe),r(It),ri){i.visible=!1,Mt.position.copy(at),Mt.position.y+=qe;return}lr.copy(at),lr.y+=qe*.68-.42,Zr.set(0,0,1).applyQuaternion(Mt.quaternion);let l=3.05;for(let f=.12;f<=3.12;f+=.1){const h=lr.x+Zr.x*f,u=lr.y+Zr.y*f,d=lr.z+Zr.z*f;if(at.x<-13.5&&Gn(at.x,at.z)?.skyBar){if(Math.abs(d+12)>3.68||h<-48.58||u<Hd(h,d)+.08||!ce&&!no(h,d)||h>-14&&u>3.03){l=Math.max(0,f-.14);break}continue}if(ce?.tide){if(d>-16.3||d<-31.5||u<.56||u>3.12){l=Math.max(0,f-.12);break}continue}if(ce?.yard){if(Math.abs(d-4)>3.68||h<14||u<.56||u>3.8){l=Math.max(0,f-.12);break}continue}if(ce?.nova){if(Math.hypot(h-45,d-Gt[7].z-Dn)<4.25||u>ye+5.5){l=Math.max(0,f-.12);break}continue}if(ce&&ce.top<0){if(Math.abs(d-Gn(ce.x,ce.z).z)>3.45||h<22||h>32.4||u>ye+3.8){l=Math.max(0,f-.12);break}continue}if(ce){if(Math.abs(h)>13.6||Math.abs(d-Gn(ce.x,ce.z).z)>3.55||u<.65||u>3.05){l=Math.max(0,f-.12);break}continue}if(at.x>14.5&&Gn(at.x,at.z)?.yard&&u<.52){l=Math.max(0,f-.13);break}if(h>13.55&&Gn(h,d)?.underground){const v=h-5,x=Gn(h,d)?.casino&&v>28.5?ye+5.58:v<17?Na(v)+2.77:ye+3.87;if(!no(h,d)||u<(Gn(h,d)?.casino&&v>=17?ye:Na(v))+.16||u>x){l=Math.max(0,f-.17);break}continue}if(Ns(h,d)||Ns(at.x,at.z)){const v=l0(h-Dr);if(!no(h,d)||u>v+3.34||u<v+.1){l=Math.max(0,f-.12);break}continue}if(d>9.8||d<-73.8||u<at.y-1.28||Math.abs(h)>4.55&&(u>3.02||!no(h,d))){l=Math.max(0,f-.16);break}}eo=Math.min(l,Nt.damp(eo,l,9,n)),i.visible=eo>.76,Mt.position.copy(lr).addScaledVector(Zr,eo)}Mt.rotation.order="YXZ";function Qn(){O0(),Ti.clear(),_o=yo=-1,Rs.set(0,0),Vh.style.transform=""}function z0(){Qn(),at.set(.25,1.61,6.78),Mt.position.copy(at),Mt.rotation.set(-.16,.064,0,"YXZ"),qe=Kn=0,Qt&&(Qt.resident.rotation.y=Math.PI+.064,ii(0,0,0))}z0();const Tn=sn.domElement,H3=document.querySelector("footer");let ka=!Tn.requestPointerLock;function Kh(){const n=document.pointerLockElement===Tn?"Mouse to look　 /　 Esc to release":ka?"Drag to look":"Click to enable mouse look";H3.textContent="WASD to walk　 /　 "+n+"　 /　 Shift to run　 /　 Space to jump　 /　 V for view"}function B0(n,t,e){ln||Pn||!gi.hidden||(Mt.rotation.y-=n*e,Mt.rotation.x=Nt.clamp(Mt.rotation.x-t*e,-1.3,ri?1.3:.34))}function nh(){ka=!0,Kh()}document.addEventListener("pointerlockchange",()=>{Qn(),Kh()});document.addEventListener("pointerlockerror",nh);document.addEventListener("mousemove",n=>{document.pointerLockElement===Tn&&B0(n.movementX,n.movementY,.0023)});Kh();Ih();window.onresize=Ih;if(de){let n=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),i()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const i=()=>requestAnimationFrame(Ih);document.addEventListener("fullscreenchange",n),document.addEventListener("webkitfullscreenchange",n),t?.addEventListener?.("change",i),window.visualViewport?.addEventListener("resize",i),e()}window.onblur=()=>{Qn(),document.pointerLockElement===Tn&&document.exitPointerLock()};const G3=document.querySelector("#novaReels"),W3=[0,1,2].map(n=>document.querySelector("#reel"+n));function k0(n){W3.forEach((t,e)=>{t.textContent="♦♣♥♠7"[n[e]],t.style.color=["#a30d26","#1d3155","#b51d35","#132544","#ae5511"][n[e]],t.animate?.([{transform:"translateY(-12%)",filter:"blur(7px)"},{transform:"translateY(5%)",offset:.8},{transform:"none",filter:"none"}],240+125*e)})}const bo=document.querySelector("#pitPlay"),V0=document.querySelector("#casinoUI"),Va=document.querySelector("#pitResult"),q3=document.querySelector("#balance"),H0=document.querySelector("#betA"),ih=document.querySelector("#betB");let Tr=200,ke=-1,Ao=[],wn=[],cr=[],gr=0;const Uu=[["Red","Black"],["Deal"],["Spin"],["Player","Banker"],["Higher","Lower"],["Deal"],["Seven","Other"],["Spin"]],dr=n=>n%13+1,wi=n=>"A23456789TJQK"[n%13]+"♠♥♦♣"[Math.floor(n/13)],Vn=()=>Ao.splice(Math.floor(Math.random()*Ao.length),1)[0],vs=n=>Math.floor(Math.random()*n);function hr(n){let t=n.reduce((e,i)=>e+Math.min(10,dr(i)),0);return t<=11&&n.some(e=>dr(e)===1)&&(t+=10),t}function ba(n,t=""){H0.textContent=n,ih.hidden=!t,ih.textContent=t,q3.textContent=Tr+" chips  •  Free play"}function Yh(){if(Tr<10){ba("Refill 200 free chips");return}ke===4?(gr=Vn(),ba("Higher than "+wi(gr),"Lower than "+wi(gr))):ba(Uu[ke][0],Uu[ke][1])}function Wi(n,t){Tr+=t,Va.textContent=n+"  ·  "+(t>0?"+"+t:t===0?"Push":t),wn=[],Yh()}function G0(n){if(ke<0)return;if(Tr<10){Tr=200,Va.textContent="Free refill",Yh();return}const t=(e,i)=>Wi(e,i?10:-10);if(wn.length||(Ao=Array.from({length:52},(e,i)=>i)),ke===0){const e=vs(37),i=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(e);t(e+(e?i?" Red":" Black":" Green"),e!==0&&i!==n)}else if(ke===1){if(wn.length?n||wn.push(Vn()):(wn=[Vn(),Vn()],cr=[Vn(),Vn()]),!n&&hr(wn)<21){Va.textContent=wn.map(wi).join(" ")+" ("+hr(wn)+")  •  Dealer "+wi(cr[0]),ba("Hit","Stand");return}for(;hr(cr)<17&&hr(wn)<=21;)cr.push(Vn());const e=hr(wn),i=hr(cr);Wi(wn.map(wi).join(" ")+" ("+e+") vs "+cr.map(wi).join(" ")+" ("+i+")",e>21?-10:i>21?10:10*Math.sign(e-i))}else if(ke===2){const e=[vs(5),vs(5),vs(5)];k0(e),Wi(e.map(i=>"♦♣♥♠7"[i]).join("   "),[0,70,5,-10][new Set(e).size])}else if(ke===3){const e=()=>{const r=dr(Vn());return r<10?r:0};let i=(e()+e())%10,s=(e()+e())%10;if(Math.max(i,s)<8){const r=i<=5?e():-1;r>=0&&(i=(i+r)%10),(r<0?s<=5:s<=2||s===3&&r!==8||s===4&&r>=2&&r<=7||s===5&&r>=4&&r<=7||s===6&&r>=6&&r<=7)&&(s=(s+e())%10)}Wi("Player "+i+"  /  Banker "+s,10*Math.sign(i-s)*(n?-1:1))}else if(ke===4){Ao.splice(gr,1);const e=Vn();Wi(wi(gr)+" → "+wi(e),10*Math.sign(dr(e)-dr(gr))*(n?-1:1))}else if(ke===5){const e=[Vn(),Vn(),Vn()],i=e.map(dr).sort((o,a)=>o-a),s=e.every(o=>Math.floor(o/13)===Math.floor(e[0]/13)),r=new Set(i).size===3&&(i[2]-i[0]===2||i.join()==="1,12,13");Wi(e.map(wi).join("  "),r&&s?400:i[0]===i[2]?300:r?60:s?30:new Set(i).size===2?10:-10)}else if(ke===6){const e=vs(6)+1,i=vs(6)+1;Wi(e+" + "+i+" = "+(e+i),e+i===7?n?-10:50:n?2:-10)}else{const e=[0,5,0,10,0,15,0,50][vs(8)];Wi("Wheel landed on "+e,e-10)}}function Jh(){if(at.x<22.2||ce||qe)return;const n=t=>Math.hypot(at.x-5-t.d,at.z-Gt[7].z-t.x)<2.45;return Fa.find(n)||Fh.find(n)}function W0(){const n=Jh();!n||ke>=0||(Qn(),document.pointerLockElement===Tn&&document.exitPointerLock(),ke=n.i,G3.hidden=ke!==2,ke===2&&k0([4,4,4]),V0.hidden=!1,bo.hidden=!0,document.querySelector("#pitName").textContent=n.name,Va.textContent=["Pick a colour • zero loses","Reach 21 without going over","Pair +5 • triple +70","Closest to nine wins","Ace low • ties push","Pair or better wins","Seven +50 • Other +2","Spin for up to 50 chips"][ke],Ao=Array.from({length:52},(t,e)=>e),Yh())}function q0(){wn.length&&(Tr-=10),ke=-1,wn=[],V0.hidden=!0,Qn()}H0.onclick=()=>G0(!1);ih.onclick=()=>G0(!0);bo.onclick=W0;document.querySelector("#pitExit").onclick=q0;window.onkeydown=n=>{if(Pn||!gi.hidden){!n.repeat&&(n.code==="Escape"||n.code==="KeyE")&&kh();return}if(Yn&&Ns(at.x,at.z)&&n.code==="KeyE"&&!n.repeat){f0();return}if(ke>=0){n.code==="Escape"&&q0();return}if(Yn&&n.code==="KeyP"&&!n.repeat&&Jh()){W0();return}if(!(!Yn||n.altKey||n.ctrlKey||n.metaKey)){if(Ye){if(n.code==="Escape")A0();else{if(n.target===rl)return;n.code==="Space"&&n.target?.tagName!=="BUTTON"?(n.preventDefault(),n.repeat||w0()):(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(li+=n.code==="ArrowLeft"?-.004:.004)}return}if(n.code==="KeyG"||n.code==="KeyB"||n.code==="KeyR"){n.repeat||(n.code==="KeyG"?C0:n.code==="KeyB"?I0:P0)();return}if(n.code==="KeyC"&&!n.repeat){al();return}if(n.code==="KeyP"){n.repeat||b0();return}if(n.code==="KeyE"){n.repeat||D0();return}if(n.code==="Space"){if(n.target?.tagName==="BUTTON"&&document.pointerLockElement!==Tn)return;n.preventDefault(),n.repeat||F0()}else n.code==="KeyV"?n.repeat||N0():Ti.add(n.code)}};window.onkeyup=n=>Ti.delete(n.code);window.onpointerdown=n=>{if(!(Pn||!gi.hidden)&&!(ke>=0)){if(Ye){n.target===Tn&&(Er=n.pointerId,Tn.setPointerCapture(Er),E0(n));return}if(Yn&&!n.target.closest("button")){if(n.pointerType==="mouse"&&n.target===Tn&&!ka){if(n.button!==0||document.pointerLockElement===Tn)return;try{Promise.resolve(Tn.requestPointerLock()).catch(nh)}catch{nh()}if(!ka)return}u0.contains(n.target)?_o=n.pointerId:(yo=n.pointerId,Jc=n.clientX,Zc=n.clientY),n.target.setPointerCapture(n.pointerId)}}};window.onpointermove=n=>{if(Ye){n.pointerId===Er&&E0(n);return}if(n.pointerId===yo){const t=n.clientX-Jc,e=n.clientY-Zc;B0(an?e:t,an?-t:e,.005),Jc=n.clientX,Zc=n.clientY}if(n.pointerId===_o){const t=u0.getBoundingClientRect(),e=n.clientX-t.x-54,i=n.clientY-t.y-54;Rs.set(an?i:e,an?-e:i).divideScalar(42).clampLength(0,1),Vh.style.transform="translate("+Rs.x*42+"px,"+Rs.y*42+"px)"}};window.onpointercancel=window.onpointerup=n=>{n.pointerId===Er&&(Er=-1),n.pointerId===yo&&(yo=-1),n.pointerId===_o&&(_o=-1,Rs.set(0,0),Vh.style.transform="")};const Fs=document.createElement("div");Fs.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(Fs);function Gn(n,t){if(n<-17.36&&t<-16&&t>-32)return Gt[6];if(n>=33.1&&t<-3.7&&t>-31.3||n>=22.15&&t<-16.01&&t>-24)return Gt[7];if(Math.abs(n)<4.3)return null;const e=Math.floor((8-t)/8);return Gt[e*2+(n>0?1:0)]}async function Lu(n){const[t,e]=(await Da.get(Ad(1,"base")[n])).trim().split("."),i=Uint8Array.from(atob(t),w=>w.charCodeAt(0)),s=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(s).arrayBuffer()),o=new DataView(r.buffer),a=o.getUint32(0,!0),c=o.getUint32(4,!0);if(8+13*a+c*2!==r.length||a>65535)throw Error("Invalid NPC data");const l=new Ce,f=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*2),d=new Float32Array(a*3),v=new Float32Array(a*3),x=(w,E)=>r[8+w*a+E]+256*r[8+(w+1)*a+E],M=(w,E)=>w>=2**(E-1)?w-2**E:w;for(let w=0;w<a;w++){const E=w*3;for(let b=0;b<3;b++)f[E+b]=M(x(2*b,w),16)/12e3,h[E+b]=M(r[8+(10+b)*a+w],8)/127;u[w*2]=x(6,w)/65535,u[w*2+1]=x(8,w)/65535;const I=f[E],R=f[E+1],m=f[E+2],p=Nt.smoothstep(R,1.43,1.53),S=Nt.smoothstep(R,1.02,1.4);d[E+1]=.005*S,d[E+2]=.006*S*(1-p),v[E]=p*(.12*m-.0072*I),v[E+2]=p*(-.12*I-.0072*m)}const g=new Uint16Array(c);let A=0;for(let w=0;w<c;w++){if(A=A+o.getUint16(8+a*13+w*2,!0)&65535,A>=a)throw Error("NPC triangle outside vertex range");g[w]=A}l.setIndex(new Ue(g,1)),l.setAttribute("position",new Ue(f,3)),l.setAttribute("normal",new Ue(h,3)),l.setAttribute("uv",new Ue(u,2)),l.morphTargetsRelative=!0,l.morphAttributes.position=[new Ue(d,3),new Ue(v,3)];const _=await new Eh().loadAsync("data:image/webp;base64,"+e);_.colorSpace=Ve;const y=new Te(l,new vn({map:_,side:n?Ne:Ui,alphaTest:n?.42:0,roughness:.78,emissiveMap:_,emissive:7630968}));return y.receiveShadow=!0,y}function X3(n,t){const e=n.geometry.clone(),{position:i,uv:s,normal:r}=e.attributes,o=Nt.smoothstep;for(let a=0;a<i.count;a++){const c=i.getX(a),l=i.getY(a),f=i.getZ(a),h=o(l,1.485,1.545),u=Math.exp(-(((l-1.59)/.04)**2));i.setXYZ(a,c*(1+h*(.035+.09*u)),l-.012*h,f*(1-.052*h))}if(!t){let a=function(M,g,A){const _=u.length/3,y=24;g.forEach(([w,E,I,R,m],p)=>{for(let S=0;S<=y;S++){const b=S/y*Math.PI*2,U=Math.sin(b),C=Math.cos(b);if(u.push(M*E+R*U,w,I+m*C),v.push(U,0,C),d.push(A?.3+.04*U:.776+.02*U,A?.31+(w-c)*.8:.14+(w-.06)*.093),S<y&&p>0){const N=_+p*(y+1)+S;l.push(N-y-1,N-y,N,N-y,N+1,N)}}})};const c=.689,l=[],f=new Set,h=e.index.array;for(let M=0;M<h.length;M+=3){const g=[h[M],h[M+1],h[M+2]];if(g.every(A=>A<4500)){if(g.every(A=>i.getY(A)<.689))continue;for(const A of g)i.getY(A)<.689&&f.add(A)}l.push(...g)}for(const M of f)i.setY(M,.689);const u=Array.from(i.array),d=Array.from(s.array),v=Array.from(r.array),x=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const M of[-1,1])a(M,x,!1),a(M,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(l);for(const[M,g,A]of[["position",u,3],["uv",d,2],["normal",v,3]])e.setAttribute(M,new ie(g,A));e.morphAttributes.position=e.morphAttributes.position.map(M=>{const g=new Float32Array(u.length);return g.set(M.array),new Ue(g,3)})}return new Te(e,n.material)}function j3(n,t){const e=new vn({color:15316848,metalness:.35,roughness:.38}),i=new vn({color:1475718,roughness:.63}),s=new vn({color:3153434,roughness:.63}),r=new vn({color:1384748});function o(f,h,u,d,v,x){const M=new Te(h,u);return M.position.set(d,v,x),f.add(M),M}o(n,new ci(.067,24,16),s,0,1.758,-.023).scale.set(1.06,.84,.96),o(n,new Un(.048,.008,8,32),i,0,1.719,-.016).rotation.x=Math.PI/2;for(let f=0;f<6;f++){const h=o(n,new Un(.059,.009,7,28),s,0,1.758,-.023);h.rotation.y=f*.53,h.scale.y=.84}for(const f of[-1,1])o(n,new Un(.031,.0028,8,32),r,f*.037,1.619,.153).scale.y=.87,o(n,new Xn(.004,.004,.137),e,f*.071,1.622,.089).rotation.y=-f*.15;o(n,new Xn(.015,.003,.003),e,0,1.626,.155);const c=new Bs([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(f=>new L(...f)));o(t,new ls(c,48,.013,8),r,0,0,0);const l=o(t,new Xn(.179,.143,.07),i,-.088,1.018,.146);o(l,new Xn(.18,.066,.012),i,0,.033,.041),o(l,new Xn(.033,.023,.012),e,0,.002,.052),l.rotation.z=.14}const gn=[];function K3(){const e=new Uint16Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=2*Math.PI*(r/256-.5),a=Math.PI*(s/128-.5),c=(d,v,x,M)=>Math.exp(-(((o-d)/x)**2+((a-v)/M)**2)),l=c(-2.7,.19,.13,.53)*6,f=c(.25,.27,.14,.46)*5,h=c(1.98,.52,.32,.15)*7+c(-.9,.65,.4,.1)*4,u=[h+l+.14*f,h*.89+l*.14+f*.73,h*.8+.4*l+f,1];for(let d=0;d<4;d++)e[(s*256+r)*4+d]=Rm.toHalfFloat(u[d])}const i=new Cr(e,256,128,Cn,zs);return i.mapping=Aa,i.needsUpdate=!0,i}const Qr=Ir?K3():null;async function Xi(n,t=3,e=null){const[i,s,r]=(await ca(n,t)).split("."),o=Uint8Array.from(atob(i),_=>_.charCodeAt(0)),a=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),c=await new Response(a).arrayBuffer(),[l,f]=new Uint32Array(c,0,2);if(l>65535||8+l*21+f*2!==c.byteLength)throw Error("Invalid FBX part "+n);const h=new Uint8Array(c,8),u=new Ce;let d=0;function v(_,y,w,E=1,I=!1){const R=new w(l*y);for(let m=0;m<y;m++){const p=d*l;for(let S=0;S<l;S++){let b=h[p+S];w===Float32Array&&(b+=256*h[p+l+S],_==="position"&&b>=32768&&(b-=65536)),R[S*y+m]=b/E}d+=w===Float32Array?2:1}u.setAttribute(_,new Ue(R,y,I))}v("position",3,Float32Array,16e3),v("uv",2,Float32Array,65535),v("normal",3,Int8Array,1,!0),v("skinIndex",4,Uint8Array),v("skinWeight",4,Uint8Array,1,!0),u.setIndex(new Ue(new Uint16Array(c.slice(8+l*21)),1));const x=async _=>{const y=await new Eh().loadAsync("data:image/webp;base64,"+_);return y.anisotropy=de?2:4,y};if(t==="harpy"){const[_,y]=await Promise.all([x(s),x(r)]);_.colorSpace=Ve;const w=new Pi(u,new vn({map:_,normalMap:y,normalScale:new ht(.48,.48),side:Ne,roughness:.57,envMap:Qr,envMapIntensity:.54}));return w.name="harpy",w.receiveShadow=!0,w.frustumCulled=!1,w}if(t===9){const[_,y]=await Promise.all([x(s),x(r)]);_.colorSpace=y.colorSpace=Ve;const w={Skin:{map:e[0].material.map,normalMap:e[0].material.normalMap,normalScale:new ht(.5,.5)},Eyes:{map:e[1].material.map,roughness:.21},"Honey brown":{color:8737586},Ivory:{map:_,roughness:.39},Sand:{map:y,roughness:.72},Camel:{color:10844245,roughness:.32},Sash:{color:7357222},Brass:{color:16235878,metalness:.78,roughness:.23},Scarf:{color:15911835}};let E=0;const I=Md.groups.map(([m,p],S)=>(u.addGroup(E,p,S),E+=p,new vn({side:Ne,roughness:.55,envMap:Qr,envMapIntensity:.5,...w[m]})));if(E!==f)throw Error("Invalid Mira material groups");const R=new Pi(u,I);return R.name="mira",R.receiveShadow=!0,R.frustumCulled=!1,R}const M=await x(n==="body"?await ca(Uh?"ultra":"skin"):s);M.colorSpace=Ve;const g=n==="body"?new h1({map:M,normalMap:await x(await ca("normal")),normalScale:new ht(.85,.85),roughnessMap:await x(await ca("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:Qr,envMapIntensity:.86,side:Ne}):new vn({map:M,roughness:n==="eyes"?.24:.76,side:Ne});r&&(g.normalMap=await x(r),g.normalScale.setScalar(.55)),(n==="eyes"||n==="hair")&&(g.envMap=Qr,g.envMapIntensity=n==="eyes"?1.1:.35,g.roughness=n==="eyes"?.16:.42),n==="hair"&&(g.alphaTest=.37,g.alphaToCoverage=!0),t!==3&&(g.envMap=Qr,g.envMapIntensity=.43,g.roughness=.52,n==="kai"||n==="lin"?X0(g,t===6):n==="brown"||n==="hazel"?g.roughness=.16:(g.alphaTest=.32,g.color.set(t===5?4731178:6564150)));const A=new Pi(u,g);return A.name=n,A.receiveShadow=!0,A.frustumCulled=!1,A}function Y3(n){return n.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",i=e?t.geometry.clone():t.geometry,s=t.material.clone();if(t.name==="hair"&&s.color.set(4597046),e){const o=i.attributes.position,a=new Float32Array(o.count),c=Nt.smoothstep;for(let l=0;l<o.count;l++){const f=Math.abs(o.getX(l)),h=o.getY(l),u=o.getZ(l),d=c(u,-.05,.09),v=1.334+d*(.076+.03*c(f,0,.078))-.075*c(f,.115,.18),x=Math.min(h-1.229,v-h,.184-f),M=Math.min(h-1.292,1.517-h,.013-Math.abs(f-.092-.019*c(h,1.32,1.5))),g=1.043+.033*c(f,.04,.175),A=.802+(.136+.044*d)*c(f,.032,.192),_=Math.min(g-h,h-A,.218-f);if(a[l]=Math.max(x,M,_),x>0&&u>.17){const y=c(x,0,.028);o.setZ(l,u+y*(.003-.84*Math.max(0,u-.246)))}h>1.505&&h<1.623&&o.setX(l,o.getX(l)*(1-.084*Math.sin((h-1.505)*Math.PI/.118)))}i.setAttribute("fabricDistance",new Ue(a,1)),s.color.set(16769743),s.customProgramCacheKey=()=>"mali-swimwear-v1",s.onBeforeCompile=l=>{l.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
`+l.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vFit=fabricDistance;
     vWeave=position.xy;
    `),l.fragmentShader=`varying float vFit; varying vec2 vWeave;
`+l.fragmentShader.replace("#include <map_fragment>",`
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
     `)}}const r=new Pi(i,s);return r.name=t.name,r.receiveShadow=!0,r.frustumCulled=!1,r})}const Zi=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function X0(n,t){n.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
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
  `)}}function j0(n){const t=n.getAttribute("normal");n.deleteAttribute("normal"),n.computeVertexNormals();const e=n.getAttribute("normal"),i=new L;for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),i.lengthSq()<.5&&(i.fromBufferAttribute(t,s),i.lengthSq()<.5&&i.set(0,1,0),i.normalize(),e.setXYZ(s,i.x,i.y,i.z))}function K0(n){const e=new Uint8Array(262144);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(s*256+r)*4,a=(r*157+s*97+r*s*17)%113/113,c=n?(r+s)%8<4:(r>>2^s>>2)&1,l=n?r%64<3||s%64<3:(r+s)%128<3,f=Math.floor(180+c*38+a*30-(l?43:0));e[o]=e[o+1]=e[o+2]=f,e[o+3]=255}const i=new Cr(e,256,256);return i.wrapS=i.wrapT=Is,i.generateMipmaps=!0,i.minFilter=di,i.magFilter=Rn,i.needsUpdate=!0,i}function J3(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Nt.smoothstep;for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getY(a),f=s.getZ(a);const h=r(l,1.535,1.58)*(1-r(l,1.595,1.67));if(c*=1+.135*h,f+=.008*h*r(f,.01,.06),t.name==="parted"){const u=r(l,1.71,1.8);l+=u*(.03+.012*Math.cos(72*c)),c+=.026*u,f+=.021*u}if(t.name==="kai"){const u=r(l,.89,1.04)*(1-r(l,1.43,1.52))*(1-r(Math.abs(c),.17,.24));c*=1+.115*u,f*=1+.15*u;const d=r(l,.095,.2)*(1-r(l,.73,.92));if(c+=(c-Math.sign(c)*.082)*d*.17,f*=1+.15*d,l<.15){const v=1-r(l,.085,.15);c+=(c-Math.sign(c)*.082)*v*.17,f*=1+v*.095,l+=.012*v*r(l,.014,.045)}}s.setXYZ(a,c,l,f)}if(j0(e),t.name==="parted"&&i.color.set(16768957),t.name==="kai"){i.color.set(16777215);const a=K0(!1);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"arin-woven-2",i.onBeforeCompile=c=>{c.uniforms.uTextile={value:a},c.vertexShader=`varying vec3 vCut;
`+c.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vCut=position;
    `),c.fragmentShader=`uniform sampler2D uTextile; varying vec3 vCut;
`+c.fragmentShader.replace("#include <map_fragment>",`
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
    `)}}const o=new Pi(e,i);return o.name="arin-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function Z3(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Nt.smoothstep;for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getY(a),f=s.getZ(a);const h=r(l,1.46,1.52)*(1-r(l,1.53,1.59));if(c*=1+.09*h,f+=h*.006*r(f,-.04,.01),t.name==="longhair"){const u=r(l,1.64,1.735);c-=.022*u,l+=.018*u;const d=1-r(f,-.115,-.06);l+=d*.055*(1-r(l,1.49,1.64)),f-=.018*d}if(t.name==="lin"){const u=r(l,.96,1.09)*(1-r(l,1.4,1.49))*(1-r(Math.abs(c),.13,.21));c*=1+.105*u,f+=.12*u*(f+.065);const d=r(l,.085,.19)*(1-r(l,.68,.92));c+=(c-Math.sign(c)*.082)*.24*d,f+=(f+.05)*.25*d;const v=1-r(l,.06,.13);c+=(c-Math.sign(c)*.082)*.135*v,f+=.012*v*r(f,-.025,.05)}s.setXYZ(a,c,l,f)}if(j0(e),t.name==="longhair"&&i.color.set(16762018),t.name==="lin"){i.color.set(16777215);const a=K0(!0);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"nara-teal-twill-v2",i.onBeforeCompile=c=>{c.uniforms.uTextile={value:a},c.vertexShader=`varying vec3 vTailor;
`+c.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vTailor=position;
    `),c.fragmentShader=`uniform sampler2D uTextile; varying vec3 vTailor;
`+c.fragmentShader.replace("#include <map_fragment>",`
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
    `)}}const o=new Pi(e,i);return o.name="nara-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function ni(n,t,e=!1,i=!1,s=null){const r=new ve,o=s?.profile??Ua[(s?.id??(i?4:e?3:t?2:1))-1];r.name=o.title,r.visible=!1,be.add(r);const a=[],c=new ve;r.add(c);const l=new Hc,f=[];function h(R,m,p,S){const b=new Hc;return b.position.set(m,p,S),R.add(b),b}const u=[l];for(const R of[-1,1]){const m=h(l,R*.09,.94,0),p=h(m,0,-.42,0),S=h(p,0,-.42,0),b=h(l,R*.156,1.406,0),U=h(b,R*.064,-.25,-.025);f.push({hip:m,knee:p,ankle:S,arm:b,elbow:U}),u.push(m,p,S,b,U)}let d;if(e){for(const[R,m]of[-1,1].entries()){const{hip:p,knee:S,ankle:b,arm:U,elbow:C}=f[R];if(s){p.position.set(m*.082,...s.hip),S.position.set(0,...s.knee),b.position.set(0,...s.foot),U.position.set(m*s.shoulder[0],s.shoulder[1],s.shoulder[2]),C.position.set(m*s.elbow[0],0,s.elbow[1]);continue}p.position.set(m*.055,.961,-.003),S.position.set(m*.061,-.46,.015),b.position.set(m*.011,-.395,-.019),U.position.set(m*.162,1.404,.02),C.position.set(m*.143,-.21,-.008)}d=h(l,0,...s?s.neck:[1.5,.008]),u.push(d)}function v(R){const m=R.geometry,p=m.attributes.position,S=new Uint16Array(p.count*4),b=new Float32Array(p.count*4),U=Nt.smoothstep;for(let N=0;N<p.count;N++){const O=p.getX(N),G=p.getY(N),k=4*N,Q=O<0?1:6,it=U(Math.abs(O),.149,.172)*U(G,t?.72:.65,t?.748:.72)*(1-U(G,1.32,1.47)),dt=(1-it)*(1-U(G,.83,1.03))*U(Math.abs(O),0,.05),Ct=1-U(G,.45,.58),Wt=1-U(G,.065,.15),qt=1-U(G,1.1,1.21);S[k+1]=Q,S[k+2]=Q+1,S[k+3]=Q+2,b[k]=1-dt,b[k+1]=dt*(1-Ct),b[k+2]=dt*(Ct-Wt),b[k+3]=dt*Wt,it>0&&(S[k+2]=Q+3,S[k+3]=Q+4,b[k]=1-it-dt,b[k+2]=it*(1-qt),b[k+3]=it*qt)}m.setAttribute("skinIndex",new Ue(S,4)),m.setAttribute("skinWeight",new Ue(b,4));const C=new Pi(m,R.material);return C.add(l),C.bind(new Ca(u)),C.receiveShadow=!0,C.frustumCulled=!1,C}const x={phase:0,speed:0,pause:o.pause,goal:new L(o.goal[0],0,o.goal[1]),pace:1.04,blocked:0};function M(){const R=r.position,m=x.goal;do m.set((Math.random()-.5)*7.3,0,Nt.clamp(R.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(m.x-R.x,m.z-R.z)<4);x.pace=(t?.77:.86)+Math.random()*.4}function g(R,m,p=0){const S=s?.id===7?Nt.smoothstep(m,2.4,5):0,b=s?.id===7?1.48+.92*S:t?.99:1.08;x.phase=(x.phase+R/b)%1;const U=Nt.smoothstep(m,0,.79),C=Math.sin(x.phase*Math.PI*2),N=U*(.012+.037*(1-C*C));l.position.set(.021*C*U,-N,0);for(let O=0;O<2;O++){const{hip:G,knee:k,ankle:Q,arm:it,elbow:dt}=f[O],Ct=(x.phase+O*.5)%1,Wt=Math.max(0,Ct*2-1),qt=U*Math.min(.405,b*.25)*(Ct<.5?1-4*Ct:-Math.cos(Math.PI*Wt)),Xt=U*(.096+.085*S)*Math.sin(Math.PI*Wt)**2,K=.84-N-Xt,J=Math.acos(Math.min(1,Math.hypot(K,qt)/.84));G.rotation.x=-Math.atan2(qt,K)-J,k.rotation.x=2*J,Q.rotation.x=-G.rotation.x-k.rotation.x,it.rotation.x=qt*.94,dt.rotation.x=-U*.13-qt*.23-S*.55,p>0&&(G.rotation.x-=p*(O?.34:.67),k.rotation.x+=p*.8,it.rotation.x+=p*(O?-.4:.4))}c.position.copy(l.position)}function A(){l.position.set(0,0,0);for(const{hip:R,knee:m,ankle:p,arm:S,elbow:b}of f)R.rotation.x=-1.52,m.rotation.x=1.66,p.rotation.x=-.14,S.rotation.x=-.32,b.rotation.x=-.91}function _(R){if(!r.visible)return;const m=r.position,p=x,S=p.goal,b=S.x-m.x,U=S.z-m.z,C=Math.hypot(b,U);if(p.pause>0){p.pause-=R,p.pause<=0&&C<.35&&M(),g(0,0);return}if(C<.05){p.pause=1+Math.random()*3,p.speed=0,g(0,0);return}const N=at.x-m.x,O=at.z-m.z,G=(N*b+O*U)/C,k=(N*U-O*b)/C;let Q=Math.atan2(b,U);if(G>0&&G<1.75&&Math.abs(k)<.98){const J=Math.abs(m.x)>2.9?-Math.sign(m.x*U||1):k>=0?-1:1;Q+=J*1.29*(1-Math.abs(k))*(1-G/2.4)}for(const J of gn){if(J.resident===r)continue;const gt=J.resident.position,Ot=gt.x-m.x,At=gt.z-m.z,ne=(Ot*b+At*U)/C,He=(Ot*U-At*b)/C;ne>0&&ne<2&&Math.abs(He)<.94&&(Q+=(He>.04?-1:1)*1.38*(1-Math.abs(He))*(1-ne/2.5))}const it=Q-r.rotation.y,dt=Math.atan2(Math.sin(it),Math.cos(it));r.rotation.y+=Nt.clamp(dt,-R*3.3,R*3.3);const Ct=Math.min(p.pace,C*2.6)*Math.max(0,Math.cos(dt));p.speed+=Nt.clamp(Ct-p.speed,-R*3,R*1.8);const Wt=Nt.clamp(m.x+Math.sin(r.rotation.y)*R*p.speed,-3.88,3.88),qt=Nt.clamp(m.z+Math.cos(r.rotation.y)*R*p.speed,-71,7);let Xt=Math.hypot(Wt-m.x,qt-m.z);const K=Math.hypot(Wt-at.x,qt-at.z);K<.66&&K<Math.hypot(N,O)&&(Xt=0);for(const J of gn){if(J.resident===r)continue;const gt=J.resident.position;Math.hypot(Wt-gt.x,qt-gt.z)<.76&&(Xt=0)}Xt>0&&m.set(Wt,m.y,qt),p.blocked=Xt<R*.08?p.blocked+R:0,p.blocked>1.15&&(M(),p.blocked=0),g(Xt,Xt/Math.max(R,1e-4))}if(e){r.add(l),l.updateMatrixWorld(!0);const R=new Ca(u);for(const m of n)m.bind(R),r.add(m);for(const[m,p]of[-1,1].entries())if(s?.id!=="harpy"){if(s){f[m].arm.rotation.z=-p*(s.id===9?1.24:s.id===8?1.32:s.id===6?1.36:s.id===7?1.37:1.43),f[m].elbow.rotation.z=-p*.112;continue}f[m].arm.rotation.z=-p*.352,f[m].elbow.rotation.z=-p*.15}s?.id===8&&r.scale.set(1.035,.987,1.06),s?.id===7&&r.scale.set(1.055,1.032,1.055),i&&(r.scale.set(.965,.943,.97),x.pace=.94)}else{const R=v(n[0]);a.push(R,n[1]),r.add(R),c.add(n[1])}r.position.set(...o.spawn.slice(0,3)),r.rotation.y=o.spawn[3],r.visible=!0,Ln.shadow.needsUpdate=!0;const y=Ee;Ee=r,ur(0,.009,0,.83,.62,.81),Ee=y;function w(R){if(e){s&&(R+=o.pause*2),i&&(R+=3.4),d.rotation.y=Math.sin(R*.67)*.16,d.rotation.x=Math.cos(R*1.52)*.024;return}t&&(R+=2.19);for(const m of a)m.morphTargetInfluences[0]=Math.sin(R*1.78)*.5+.5,m.morphTargetInfluences[1]=Math.sin(R*.64)*.65+.18*Math.sin(R*1.17)}const E=new ve;t&&(r.scale.set(.98,.916,.97),c.add(E),j3(E,c));const I=s?.id==="harpy"?[1.517,.088]:e?s?s.id===5?[1.645,.106]:[1.568,.063]:[1.616,.144]:[1.562,.15];return{resident:r,limbs:f,walker:c,lip:new L(0,...I),reach:n_(s?.id??(e?3:1)),stroll:x,animatedParts:a,roam:_,idleNPC:w,head:E,walkPose:g,sitPose:A,footShadow:r.children.find(R=>R.geometry===Dd)}}async function Q3(){const n=await Xi("harpy","harpy"),e=ni([n],!1,!0,!1,{id:"harpy",profile:rh,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]});gn.push(e)}const nc=new WeakMap;function $3(n){if(n.index.count<4500)return n;if(nc.has(n))return nc.get(n);const{position:t,uv:e}=n.attributes,i=new Map,s=new Uint32Array(t.count),r=[];for(let c=0;c<t.count;c++){const l=t.getY(c)>1.48?.018:.034,f=Math.round(t.getX(c)/l)+128*Math.round(t.getZ(c)/l)+16384*Math.round(t.getY(c)/l);let h=i.get(f);h===void 0&&(i.set(f,c),h=c),s[c]=Math.abs(e.getX(c)-e.getX(h))+Math.abs(e.getY(c)-e.getY(h))<.072?h:c}const o=n.index.array;for(let c=0;c<o.length;c+=3){const l=s[o[c]],f=s[o[c+1]],h=s[o[c+2]];l!==f&&l!==h&&f!==h&&r.push(l,f,h)}const a=new Ce;for(const[c,l]of Object.entries(n.attributes))a.setAttribute(c,l);return a.setIndex(r),nc.set(n,a),a}function qi(n){const t=[],e=[16777215,16748203,8760063,14263039,16764816,9306111];function i(a,c,l,f,h){const d=gn[a].resident.children.filter(A=>A.isSkinnedMesh).map(A=>{const _=A.material.clone();if(_.onBeforeCompile=A.material.onBeforeCompile,_.customProgramCacheKey=A.material.customProgramCacheKey,/body|eye|kai|lin|hair/i.test(A.name)||_.color.multiply(new Ut(e[h%6])),(n.casino||n.lounge)&&a>=4){const w=f==="staff"||f==="dealer",E=n.lounge?f==="performer":f==="dancer",I=_.onBeforeCompile,R=_.customProgramCacheKey(),m=[".022,.04,.095",".123,.014,.033",".018,.014,.017",".7,.59,.41",".06,.23,.23",".23,.11,.32"][h%6];_.customProgramCacheKey=()=>R+(n.lounge?"-xs-":"-nova-")+(w?"vest":E?n.volt&&h===4?"red":"glitter":m),_.onBeforeCompile=function(p,S){I.call(this,p,S);const b=w?"(high>waist && (across>.205 || (high>1.25 && across<(high-1.25)*.31)) ? vec3(.91,.82,.7) : vec3(.017,.011,.02))":E?"vec3(.58,.008,.035)*(0.78+1.7*pow(abs(sin(278.*vGarment.x)*cos(311.*vGarment.y)),9.))":"high>waist?vec3("+m+"):vec3(.025,.021,.034)";p.fragmentShader=p.fragmentShader.replace("high>waist?topDye:shortsDye",b).replace("h>1.056?jacket:suit",E?"vec3(.65,.006,.038)*(0.88+2.1*pow(abs(sin(220.*vTailor.x)*cos(310.*vTailor.y)),8.))":"h>1.056?jacket:suit").replace("float hem=0.635;","float hem=0.105;"),n.lounge&&E&&(!n.volt||h===2)&&(p.fragmentShader=p.fragmentShader.replace("vec3(.58,.008,.035)","vec3(.75,.8,.92)"))},E&&/hair/i.test(A.name)&&_.color.set([3938322,2626596,2168865,10906696,4595481][h-1]),E&&(_.roughness=.32,_.metalness=.13)}else if(f==="dj"){const w=_.onBeforeCompile,E=_.customProgramCacheKey();_.customProgramCacheKey=()=>E+"-b1-shirt",_.onBeforeCompile=function(I,R){w.call(this,I,R),I.fragmentShader=I.fragmentShader.replace("vec3(0.012,0.044,0.14)","vec3(.012,.009,.016)")}}else!n.lounge&&!n.casino&&f==="dancer"&&_.emissive&&_.map&&(_.emissiveMap=_.map,_.emissive.set(10686520));const y=new Pi(A.geometry,_);return y.name=A.name,y.frustumCulled=!1,y.userData.detail=A.geometry,y.userData.far=f==="dj"?A.geometry:$3(A.geometry),y}),v=a===4?Zi[0]:a===5?Zi[1]:a===6?{...Zi[1],id:8}:null,x=ni(d,!1,!0,a===3,v);n.lower.add(x.resident),x.resident.position.set(c,ye+(f==="dj"?.428:.023),-l);const M=h*2.39996;x.resident.scale.multiplyScalar(f==="dj"?h===1?.94:1:.98+.063*Math.sin(M));const g=f==="dj"?0:Math.PI+.52*Math.cos(M);x.resident.rotation.y=g,x.resident.name="B1 "+f+" "+h,t.push({n:x,x:c,d:l,yaw:g,phase:M,kind:f,variant:h,rest:x.limbs.map(A=>A.arm.rotation.z)})}if(n.lounge||n.yard||n.skyBar||n.beach){let a=function(f,h,u,d,v,x,M){i(f,h,u,x,M);const g=t[t.length-1],A=g.n;return g.yaw=v,(x==="performer"||x==="dj")&&A.resident.traverse(_=>{_.isSkinnedMesh&&_.layers.enable(n.skyBar?6:n.yard?5:n.volt?4:3)}),A.resident.position.y=d,A.resident.rotation.y=v,x==="seated"&&(A.resident.position.y+=.09-A.limbs[0].hip.position.y*A.resident.scale.y,A.sitPose(),A.footShadow&&(A.footShadow.visible=!1)),A};if(n.beach){a(4,7.87,28.72,1.14,0,"dj",2),a(4,7.02,16.8,.42,-Math.PI/2,"staff",3);for(const f of[16.61,20.81,23.69])a(f===20.81?4:5,-2.78,f+.43,.91,Math.PI/2,"seated",3);for(const f of[14.57,18.65])for(const h of[-1.22,-.14])a(h<-1?6:4,h,f,.94,f<16?Math.PI:0,"seated",f<16?1:2);for(let f=0;f<4;f++)for(let h=0;h<5;h++){const u=f*5+h;a([4,5,6,3,2][(u+f)%5],5.39+h*1.23+.16*Math.sin(u),22.55+f*1.31+.18*Math.cos(u),.54,Math.PI+1.52*Math.sin(u*4),"dancer",u)}for(let f=0;f<4;f++)a([4,6,5,3][f],[-1.73,-.5,.32,-2.41][f],f%2?30.7:25.96,.42,f%2?0:Math.PI,"volley",f);n.troupe=t;return}if(n.skyBar){const f=os;a(4,0,43.17,f+.43,0,"dj",2),a(4,3.39,30.64,f+.01,-Math.PI/2,"staff",3);for(const h of[34.62,36.65])a(h<36?5:6,3.04,h+.4,f+.52,-Math.PI/2,"seated",4);for(let h=0;h<3;h++)for(let u=0;u<6;u++){const d=h*6+u;a([5,4,6,2,3][d%5],(u-2.5)*1.08+.13*Math.sin(d),38.56+h*1.29+.11*Math.cos(d),f+.43,Math.PI+1.62*Math.sin(d*5),"dancer",d)}for(let h=0;h<2;h++){const u=a(4+h,-2.84+h*1.24,32.58+h*.47,f-1.17,h?-1.95:1.19,"bather",h);u.footShadow&&(u.footShadow.visible=!1)}n.troupe=t;return}if(n.yard){a(4,0,27,.65,0,"dj",2),a(5,3.26,16,.45,-Math.PI/2,"staff",1);for(const f of[16.85,19.37])a(f<18?4:5,-3.13,f+.41,.99,Math.PI/2,"seated",3);for(let f=0;f<3;f++)for(let h=0;h<6;h++){const u=f*6+h;a([4,5,6,2,3][u%5],(h-2.5)*1.09+.15*Math.sin(u),22.7+f*1.13+.13*Math.cos(u),.66,Math.PI+1.58*Math.sin(u*3.4),"dancer",u)}for(let f=0;f<4;f++){const h=a([4,5,6,4][f],f%2?-.12:-1.51,15.85+f*.96,-.73,f%2?-1.1:1.51,"bather",f);h.footShadow&&(h.footShadow.visible=!1)}n.troupe=t;return}a(4,0,13.91,1.23,0,"dj",2);for(const f of[-1,1])a(5,f*(n.volt?.65:2.22),n.roundStage?.d??12.61,n.volt?.85:1.54,0,"performer",f+3);a(n.volt?4:5,-3.05,4.78,.45,Math.PI/2,"staff",3);const c=a(5,1.1,5,.45,0,"server",4);tt(c.resident,fe,Xe,0,1.12,.33).scale.set(.41,.014,.41);const l=Mo[12].group.clone();l.position.set(0,1.128,.33),c.resident.add(l);for(let f=0;f<3;f++)a(4+f,-1.54,3.06+f*2.08,1.29,-Math.PI/2,"seated",f),a(6-f,3.016,3.01+f*2.38,1.2,-Math.PI/2,"seated",f+3);if(n.volt){for(const f of[-1,1])for(let h=0;h<4;h++)for(let u=0;u<2;u++){const d=h*2+u+(f>0?8:0);a([4,6,3,5,2][d%5],f*(2.24+.85*u+.08*Math.sin(d)),8.98+h*.885+.09*Math.cos(d),.455,-f*1.5+.79*Math.sin(d*4),"dancer",d)}for(let f=0;f<2;f++)a([6,4][f],(f-.5)*3.28,11.77,.455,.65*Math.cos(f*4),"dancer",16+f)}else for(let f=0;f<4;f++)for(let h=0;h<7;h++){if(h===3&&f%2===0||h===6&&f===0)continue;const u=f*7+h;a([4,5,6,3,2][u%5],(h-3)*.94+.126*Math.sin(u*5),8.63+f*.91+.13*Math.cos(u*3),.455,Math.PI+1.74*Math.sin(u*7),"dancer",u)}n.troupe=t;return}if(n.casino){for(let a=0;a<5;a++){const c=Dn+(a-2)*1.048,l=xo-.77+.27*Math.abs(a-2);i(a%2?6:5,c,l,"dancer",a+1);const f=t[a];f.yaw=(a-2)*.19,f.n.resident.position.y=ye+1.41,f.n.resident.scale.setScalar(1+.025*Math.sin(a*7)),f.n.resident.traverse(h=>{h.isSkinnedMesh&&h.layers.enable(2)})}ys.forEach(({x:a,d:c,kind:l,yaw:f},h)=>{if(de&&l==="seated"&&h%3===0)return;i(l==="dealer"||l==="staff"?4:[4,5,6,4,4,5,6][h%7],a,c,l,7+h);const d=t[t.length-1];d.yaw=f,(l==="seated"||l==="player")&&(d.n.resident.position.y=ye+(l==="player"?.615:Math.hypot(a-Dn,c-xo)<5?.81:.705)-d.n.limbs[0].hip.position.y*d.n.resident.scale.y+.09,d.n.sitPose(),d.n.footShadow&&(d.n.footShadow.visible=!1))}),n.troupe=t;return}if(n.velvet){i(5,-1.06,26,"performer",1),i(6,1.06,26,"performer",2),n.troupe=t;return}i(4,-.44,26.15,"dj",1),i(4,.44,26.14,"dj",2);const s=[5,4,6,3,4,5,6,4,5,2,6,4,5],r=de?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27],o=de?7:9;for(let a=0;a<o;a++)for(let c=0;c<r.length;c++){const l=a*r.length+c,f=17.87+a*(5.98/(o-1))+.11*Math.sin(l*2.47);!a&&r[c]>1.4||i(s[(l+4*a)%s.length],r[c]-(c===0?.17:0)+.085*Math.cos(l*1.84),f,"dancer",l+3)}n.troupe=t}function Ss(n,t,e){const i=n.lower.visible&&(n.lounge||n.yard||n.skyBar||n.beach||e.x>18),s=t*2*Math.PI*128/60;for(const{n:r,x:o,d:a,yaw:c,phase:l,kind:f,variant:h,rest:u}of n.troupe){const d=r.resident;if(d.visible=i,!i)continue;if(n.casino&&f!=="dancer"){const E=5+a-e.x,I=n.z+o-e.z;if(!ln&&E*Math.sin(Mt.rotation.y)+I*Math.cos(Mt.rotation.y)>3.6){d.visible=!1;continue}}const v=f==="dj",x=s+l,M=Math.sin(x*.5+l),g=.5+.5*Math.sin(x),A=r.limbs[0].hip.parent,_=f==="server"?2.16*Math.sin(t*.54):0,y=Math.hypot(e.x-n.side*(5+a+_),e.z-n.z-n.side*o);for(const E of d.children)E.isSkinnedMesh&&(E.geometry=!ln&&y<1.65?E.userData.detail:E.userData.far);if(f==="volley"){const E=Math.pow(Math.max(0,Math.cos(t*Math.PI/1.65+h*Math.PI)),h<2?10:3);d.visible=y>.5,d.position.y=.42+E*(h<2?.29:.024),d.rotation.y=c+.12*M,r.idleNPC(t+l);for(const{arm:I,elbow:R}of r.limbs)I.rotation.x=-.49-E*(h<2?2.42:.54),R.rotation.x=-.38;continue}if(f==="bather"){d.visible=y>.53,d.position.y=(n.skyBar?os-1.17:-.73)+.025*M,d.rotation.y=c+.17*M,r.idleNPC(t+l);for(const{arm:E,elbow:I}of r.limbs)E.rotation.x=-.92+.14*M,I.rotation.x=-.57;continue}if(n.lounge&&f==="server"){d.position.z=-a-_,d.rotation.y=Math.PI/2+1.57*Math.tanh(5*Math.cos(t*.54)),d.visible=y>.55,r.walkPose(Math.abs(d.position.z-(r.lastZ??d.position.z)),1.17*Math.abs(Math.cos(t*.54))),r.lastZ=d.position.z;for(const{arm:E,elbow:I}of r.limbs)E.rotation.x=-.36,I.rotation.x=-1.19;continue}if(n.casino&&f!=="dancer"||(n.lounge||n.yard||n.skyBar||n.beach)&&(f==="staff"||f==="seated")){if(d.visible=y>.45,!d.visible)continue;const E=f==="staff"||f==="dealer";d.rotation.y=c+.058*M,r.idleNPC(t+l),A.rotation.z=.018*M;for(let I=0;I<2;I++){const{arm:R,elbow:m}=r.limbs[I];R.rotation.z=u[I]+(2*I-1)*.09,R.rotation.x=E?-.48+.33*Math.sin(t*1.6+l+I):-.22+.08*M,m.rotation.x=E?-.78+.24*M:-.74+.24*Math.cos(t+l+I)}continue}const w=v||ln?0:Math.sign(o-n.side*(e.z-n.z))*.43*(1-Nt.smoothstep(y,.18,.7));if(d.position.x=o+w,!ln&&!v&&Math.hypot(e.x-n.side*(5+a),e.z-n.z-n.side*d.position.x)<.36){d.visible=!1;continue}if(d.rotation.y=c+.17*M,n.casino||f==="performer"){const E=Nt.smoothstep((t+h*.56)%8,6.4,7.95);d.rotation.y+=2*Math.PI*E+.15*Math.sin(t*2.4)}A.position.set(.033*M,-(v?.016:.044)*g,0),A.rotation.z=.042*M,r.idleNPC(t+l);for(let E=0;E<2;E++){const{arm:I,elbow:R,hip:m,knee:p,ankle:S}=r.limbs[E],b=2*E-1,U=v?0:Nt.smoothstep(Math.sin(.164*x+b*2+l),-.22,.67),C=.08+(v?.1:.24)*g;m.rotation.x=-C+.043*M*b,p.rotation.x=C*2,S.rotation.x=-C,I.rotation.z=u[E]+b*(v?.04:.16+.13*U),I.rotation.x=v?-.59+.16*Math.sin(x*.43+b):-.17-U*2.36+.13*M*b,R.rotation.x=v?-.85+.21*Math.cos(x*.43+b):-.84+.51*U+.17*Math.cos(x+b)}}}const Qi=document.querySelector("#djView");let ln=!1;const Du=new yn;function al(){!ln&&Qi.hidden||(ln?(Mt.rotation.copy(Du),Mt.fov=70,Mt.updateProjectionMatrix()):Du.copy(Mt.rotation),ln=!ln,Qi.textContent=ln?"Exit DJ view":"DJ view",Qi.blur())}Qi.onclick=al;function t_(n){const t=Gt[3],e=Gn(at.x,at.z),i=e?.casino&&at.x>32&&!ce&&bo.hidden&&(T0.hidden||!!se);Qi.hidden=!i&&(at.x<22.1||e!==t),ln&&(n||Qi.hidden||qe)&&al();const s=i?ln?"Exit casino view":"Casino view":ln?"Exit DJ view":"DJ view";if(Qi.textContent!==s&&(Qi.textContent=s),!ln)return;if(Qt.resident.visible=!1,tn.visible=!1,i){Mt.fov=Math.max(55,2*Math.atan(.86/Mt.aspect)*180/Math.PI),Mt.updateProjectionMatrix(),Mt.position.set(34.15,ye+2.48,e.z+Dn),Mt.rotation.set(.012,-Math.PI/2,0,"YXZ");return}const r=Math.max(52,2*Math.atan(.73/Mt.aspect)*180/Math.PI);Mt.fov!==r&&(Mt.fov=r,Mt.updateProjectionMatrix()),Mt.position.set(32.77,ye+2.55,t.z),Mt.rotation.set(-.23,Math.PI/2,0,"YXZ")}const e_=Promise.all([...Da.values(),...bd]).then(async()=>{La(92,"Preparing characters · "+Sd);const n=await Promise.all([Lu(0),Lu(1)]),t=n.map((a,c)=>X3(a,c===1));gn.push(ni(n,!1),ni(t,!0));const e=await Promise.all([Xi("body"),Xi("jean"),Xi("shirt"),Xi("eyes"),Xi("hair")]);gn.push(ni(e,!1,!0),ni(Y3(e),!1,!0,!0));let i,s,r;for(const a of Zi){const c=await Promise.all(a.parts.map(l=>Xi(l,a.id)));a.id===5&&(i=J3(c)),a.id===6&&(r=c,s=Z3(c)),gn.push(ni(c,!1,!0,!1,a))}Qt=ni(i,!1,!0,!1,{...Zi[0],id:7}),z0(),gn.push(ni(s,!1,!0,!1,{...Zi[1],id:8}));const o=await Xi("mira",9,r);gn.push(ni([o],!1,!0,!1,{...Zi[1],id:9})),await Q3(),qi(Gt[6]),typeof location<"u"&&location.hash==="#tide"&&(at.set(-1,1.61,Gt[6].z),Mt.rotation.set(-.04,Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=-Math.PI/2,ii(0,0,0)),qi(Gt[4]),typeof location<"u"&&location.hash==="#moon"&&(at.set(-1,1.61,Gt[4].z),Mt.rotation.set(-.04,Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=-Math.PI/2,ii(0,0,0)),qi(Gt[1]),typeof location<"u"&&location.hash==="#palm"&&(at.set(1.05,1.61,Gt[1].z),Mt.rotation.set(-.04,-Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=Math.PI/2,ii(0,0,0)),qi(Gt[0]),typeof location<"u"&&location.hash==="#volt"&&(at.set(-1,1.61,Gt[0].z),Mt.rotation.set(-.02,Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=-Math.PI/2,ii(0,0,0)),qi(Gt[2]),typeof location<"u"&&location.hash==="#xs"&&(at.set(-1,1.61,Gt[2].z),Mt.rotation.set(-.02,Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=-Math.PI/2,ii(0,0,0)),qi(Gt[3]),qi(Gt[5]),qi(Gt[7]),D3(),typeof location<"u"&&location.hash==="#spa"&&(at.set(1.05,1.61,Gt[19].z),Mt.rotation.set(-.055,-Math.PI/2,0,"YXZ"),Qt.resident.rotation.y=Math.PI/2,ii(0,0,0)),Da.clear()});function n_(n){return n==="harpy"?new L(.069,-.264,-.024):n<=2?new L(.012,-.362,.152):n<=4?new L(.198,-.345,0):n===5?new L(.441,0,.061):new L(.36,0,.057)}const sh=1.55,Nu=.52;let Os=null;function i_(n){if(!n.bag.length){n.bag=["hand","arm","shoulder"];for(let t=2;t>0;t--){const e=Math.floor(Math.random()*(t+1));[n.bag[t],n.bag[e]]=[n.bag[e],n.bag[t]]}n.bag[2]===n.spot&&([n.bag[0],n.bag[2]]=[n.bag[2],n.bag[0]])}n.spot=n.bag.pop(),n.from=n.to??0,n.to=n.spot==="hand"?1:n.spot==="arm"?.26+Math.random()*.24:0,n.start=n.tap,n.next=n.tap+2.1+Math.random()*.85}function wo(n,t,e,i){const s=n.limbs[0].arm.parent,r=n.limbs[0].hip.position.y;s.quaternion.setFromAxisAngle(t,e),s.position.set(0,-r,0).applyQuaternion(s.quaternion),s.position.y+=r-i;const o=Math.acos(Math.max(0,1-i/.91));for(const a of n.limbs)a.hip.quaternion.copy(s.quaternion).invert(),a.hip.rotateX(-o),a.knee.rotation.x=2*o,a.ankle.rotation.x=-o;n.walker.position.copy(s.position),n.walker.quaternion.copy(s.quaternion)}const Ha=new L(1,0,0);function Y0(n){n.leaning&&(wo(n.npc,Ha,0,0),wo(Qt,Ha,0,0),n.leaning=!1)}function s_(n,t){const e=n.npc.resident,i=Qt.resident,s=n.npc.lip,r=new L(.081*n.sign,1.635,.043);i.localToWorld(r);const o=e.position.clone().sub(r);o.y=0;const a=o.length();o.normalize().applyQuaternion(i.quaternion.clone().invert());const c=new L(o.z,0,-o.x),l=n.npc.limbs[0].hip.position.y,f=s.y-l,h=a-s.z*e.scale.z-.008,u=Math.min(.42,Math.max(0,h*.64)),d=(f*Math.sin(u)+s.z*Math.cos(u))*e.scale.z,v=new L(.081*n.sign,0,.043).dot(o);let x=Math.asin(Nt.clamp((a-d-.005)/.69,0,.58));for(let w=0;w<2;w++){const E=.665*Math.sin(x)+v*(1-Math.cos(x));x+=Nt.clamp((a-d-.005)/i.scale.x-E,-.035,.035)}const M=Math.atan2(r.x-e.position.x,r.z-e.position.z),g=Math.atan2(i.position.x-e.position.x,i.position.z-e.position.z),A=M-g;e.rotation.y=g+t*Math.atan2(Math.sin(A),Math.cos(A));const _=(l+f*Math.cos(u)-s.z*Math.sin(u))*e.scale.y,y=r.y-i.scale.y*(.665*(1-Math.cos(x))+v*Math.sin(x))-_;if(wo(n.npc,Ha,u*t,Math.max(0,-y)*t),wo(Qt,c,x*t,Nt.clamp(y/Qt.resident.scale.y,0,.23)*t),se&&i.visible&&!ri){const w=Qt.limbs[0].arm.parent;i.worldToLocal(tn.position),tn.position.applyQuaternion(w.quaternion).add(w.position),i.localToWorld(tn.position),tn.quaternion.premultiply(i.quaternion.clone().invert()).premultiply(w.quaternion).premultiply(i.quaternion)}n.leaning=!0}function r_(n){n.tap>=n.next&&i_(n);const t=Qt.limbs[n.sign>0?1:0],e=t.arm.getWorldPosition(new L),i=t.elbow.getWorldPosition(new L),s=t.elbow.localToWorld(new L(.345*n.sign,0,.045)),r=Nt.smoothstep(n.tap-n.start,0,.72);let o=Nt.lerp(n.from,n.to,r);se&&n.sign<0&&mn&&(o=Math.min(o,.42));const a=o<.5?e.lerp(i,o*2):i.lerp(s,2*o-1),c=n.npc.resident.position.clone().sub(a);return c.y=0,a.addScaledVector(c.normalize(),.077-.038*o),a.y+=.035*(1-o),a}function Fu(n){n.limb.arm.quaternion.copy(n.restArm),n.limb.elbow.quaternion.copy(n.restElbow),n.npc.stroll.speed=0,n.npc.stroll.pause=.25,n.npc.stroll.blocked=0,n.npc.passed=n.tap>0&&Math.hypot(at.x-n.npc.resident.position.x,at.z-n.npc.resident.position.z)<=sh,n.npc.retry=n.npc.passed?0:1.25,Os=null}function o_(n){const e=n.resident.position.clone().sub(Qt.resident.position),i=new L(1,0,0).applyQuaternion(Qt.resident.quaternion),s=i.dot(e)>=0?1:-1,o=new L(-e.z,0,e.x).dot(i)*s>=0?1:-1,a=n.limbs[o===1?1:0],c=a.arm.quaternion.clone(),l=a.elbow.quaternion.clone(),f=n.reach.clone();f.x*=o,Os={npc:n,limb:a,restArm:c,restElbow:l,side:o,sign:s,reach:f,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}}function a_(n,t,e){const{npc:i,limb:s,restArm:r,restElbow:o,side:a,sign:c,reach:l}=n,f=i.resident,h=f.position,{arm:u,elbow:d}=s,v=at.x-h.x,x=at.z-h.z,M=Math.hypot(v,x);if(Y0(n),n.age+=t,!n.withdraw&&(!e||M>1.92||!n.tap&&n.age>4||n.tap&&(M>.79||Math.hypot(at.x-n.anchor.x,at.z-n.anchor.z)>.018))&&(n.withdraw=1),n.withdraw){const k=1-Math.exp(-18*t);u.quaternion.slerp(r,k),d.quaternion.slerp(o,k),n.withdraw+=t,n.withdraw>=1.27&&Fu(n);return}const g=Math.atan2(v,x)-f.rotation.y,A=Math.atan2(Math.sin(g),Math.cos(g));if(f.rotation.y+=Nt.clamp(A,-t*5,t*5),!n.tap){const k=Math.min(Math.max(0,M-.66),t*.94*Math.max(0,Math.cos(A))),Q=c*(-v*Math.cos(Qt.resident.rotation.y)+x*Math.sin(Qt.resident.rotation.y)),it=Q<.54&&M<1.28&&Math.abs(A)<.42,dt=it?Math.min(k,.36*t):k,Ct=it?Math.min(.72*t,.55-Q)*a:0,Wt=h.x+(v*dt+x*Ct)/(M||1),qt=h.z+(x*dt-v*Ct)/(M||1);if((k>0||Ct)&&(Math.abs(Wt)>3.88||qt>7||qt<-71||gn.some(K=>{const J=K.resident.position;return K!==i&&Math.hypot(J.x-Wt,J.z-qt)<.76}))){Fu(n);return}h.set(Wt,h.y,qt);const Xt=Math.hypot(dt,Ct);if(i.walkPose(Xt,Xt/Math.max(t,.001)),it||M>.674||Math.abs(A)>.12)return;n.anchor=at.clone(),i.walkPose(0,0),r.copy(u.quaternion),o.copy(d.quaternion)}n.tap+=t,n.tap>=Nu+10.1&&n.kiss<2.25&&(n.kiss||!mn)&&(n.kiss+=t);const _=Nt.smoothstep(n.kiss,0,.85)*(1-Nt.smoothstep(n.kiss,1.35,2.2)),y=r_(n);f.worldToLocal(y);const w=y.sub(u.position),E=d.position.length(),I=l.length(),R=Math.sqrt(Math.max(0,(E+I-.006)**2-w.x**2-w.z**2)),m=Nt.clamp(-w.y-R,0,.195);_>0?s_(n,_):m>0&&(wo(i,Ha,0,m),n.leaning=!0,w.y+=m);const p=w.length();w.normalize();const S=Math.min(E+I-.002,Math.max(.16,p)),b=(S*S+E*E-I*I)/(2*S),U=new L(a*.68,-1,0);U.addScaledVector(w,-U.dot(w)).normalize(),U.multiplyScalar(Math.sqrt(Math.max(0,E*E-b*b))).addScaledVector(w,b);const C=new is().setFromUnitVectors(d.position.clone().normalize(),U.clone().normalize()),N=w.multiplyScalar(S).sub(U).normalize().applyQuaternion(C.clone().invert()),O=new is().setFromUnitVectors(l.clone().normalize(),N),G=Nt.smoothstep(n.tap,.07,Nu)*(1-.98*_);u.quaternion.copy(r).slerp(C,G),d.quaternion.copy(o).slerp(O,G)}function l_(n){const t=at.z<7.5&&Yn&&!!Qt&&!Ye&&!ce&&!qe&&!Kn&&Math.abs(at.x)<4.12;let e=null,i=sh;for(const s of gn){const r=s.resident.position,o=Math.hypot(at.x-r.x,at.z-r.z);if(o>sh&&(s.passed=!1,s.retry=0),s.retry>0){s.retry-=n;continue}!t||Os||s.passed||!s.resident.visible||o>i||(e=s,i=o)}return e&&o_(e),t}function c_(n,t){const e=l_(n);for(const i of gn)Os?.npc===i?a_(Os,n,e):i.roam(n),i.idleNPC(t),i.animatedParts.length&&(i.head.rotation.y=.12*i.animatedParts[1].morphTargetInfluences[1],i.head.position.y=.005*i.animatedParts[1].morphTargetInfluences[0])}function Ga(n,t){return n>18&&n<25&&t>2&&t<4.4}function Ou(n,t){if(Oa(n,t)!==Oa(at.x,at.z)&&(n<-33.12||t<-11.31||t>-8.68)||Ga(n,t)!==Ga(at.x,at.z)&&(n>18.12||t<2.31||t>4.09))return!1;for(const{resident:e}of gn)if(Math.hypot(n-e.position.x,t-e.position.z)<.49)return!1;return no(n,t)}function no(n,t){if(Ns(n,t))return I3(il-t,n-Dr);if(t>7.5||t<-71.5)return!1;const e=Gn(n,t);if(!e)return!0;const i=Math.abs(n)-5,s=e.side*(t-e.z);return i<-.46?!0:e.underground&&i>8.55?e.casino?kd(s,i):e.velvet?Xy(s,i):Nh(s,i):e.beach&&i>8.55?i<9.45?s>1.68&&s<3.28:i>34.1||s<-3.52||s>(i<12.72?3.52:11.5)?!1:!e.obstacles.some(([r,o,a,c])=>s>r&&s<o&&i>a&&i<c):e.skyBar&&i>8.55?i<26?s>1.72&&s<3.24:i>41.56||Math.abs(s)>3.54||i<26.23&&s<1.72?!1:!e.obstacles.some(([r,o,a,c])=>s>r&&s<o&&i>a&&i<c):e.yard&&i>8.55?i<9.45?s>1.68&&s<3.28:i>25.46||Math.abs(s)>3.49?!1:!e.obstacles.some(([r,o,a,c])=>s>r&&s<o&&i>a&&i<c):e.roundStage&&Math.hypot(s,i-e.roundStage.d)<e.roundStage.r+.26||e.lounge&&i<.56&&Math.abs(s)>1.53||i>(e.lounge?12:8.58)||Math.abs(s)>3.52?!1:!e.obstacles.some(([r,o,a,c])=>s>r&&s<o&&i>a&&i<c)}let It=0;function h_(n){It+=n;const t=at,e=ce||Pn||!gi.hidden?0:n*(qh!==-1||Ti.has("ShiftLeft")||Ti.has("ShiftRight")?5:2.4),i=Math.ceil(e/.09)||1;for(let _=0;_<i;_++){const y=t.x+ho.x*e/i,w=t.z+ho.z*e/i;Ou(y,t.z)&&(t.x=y),Ou(t.x,w)&&(t.z=w)}for(const _ of Gt){const y=Math.abs(t.z-_.z)<85&&(Math.abs(t.x)<6.5||_.side===Math.sign(t.x)||Math.abs(t.z-_.z)<26);_.stock.visible=Math.abs(t.z-_.z)<18,_.front.visible=_.instances.visible=y}const s=Gn(t.x,t.z),r=Math.abs(t.x)-5,o=s?.lounge&&r>1.4&&r<8.6?.17*Nt.smoothstep(s.z-t.z,1.25,1.55):0,a=s?.yard?Ga(t.x,t.z)?-1.17*Nt.clamp((r-13)/1.8,0,1):.21*Nt.smoothstep(r,21.75,22.25):0,l=(s?.beach&&r>12.4?r>21.86&&r<29.32&&s.z-t.z>4.5&&s.z-t.z<11.24?.09:r<30.8&&Math.abs(s.z-t.z-2.63)<.83?0:-.032:0)+a+o+.19*Nt.smoothstep(r,-.7,-.24)+(s?.club?.25*Nt.smoothstep(r,-.09,.95):0),f=s?.underground&&r>8.55;ce||(s?.skyBar&&r>8.55?t.y=1.61+Hd(t.x,t.z):Ns(t.x,t.z)?t.y=1.61+l0(t.x-Dr):f?t.y=1.61+(s.casino&&r>=17?ye:Na(r)):t.y=Nt.damp(t.y,1.61+l,13,n));for(const _ of[Gt[0],Gt[2]])_.lower.visible=s===_||Math.abs(t.z-_.z)<5.5&&t.x>=-5&&t.x<4,_.mirror.visible=s===_&&r>0,_.lower.visible&&(_.ball&&(_.ball.rotation.y=It*.63),_.beams.forEach((y,w)=>{y.rotation.z=(w%2?-1:1)*(.54+.24*Math.sin(It*1.5+w*.76)),y.rotation.x=.35*Math.sin(It*1.1+w)}),Ss(_,It,t));const h=Gt[4],u=Gt[6];u.lower.visible=s===u&&r>3,u.skyline.visible=u.surf.visible=u.lower.visible,u.lower.visible&&Qy(u,It),Ss(u,It,t);const d=Math.hypot(r-28,u.z-t.z-7.87);Wh(s===u?.67*(1-Nt.smoothstep(d,2,22)):s===h?Nt.smoothstep(r,10,26)*(.22+.43*Nt.smoothstep(r,26,42)):0),h.horizon.visible=h.bay.visible=s===h&&r>10,h.lower.visible=s===h&&r>19,h.seaMirror.visible=s===h&&r>22,h.lower.visible&&(h.tide.value=It*1.75,h.wave.offset.set(.032*Math.sin(It),It*.024),h.spots.forEach((_,y)=>{_.rotation.x=-.96+.24*Math.sin(It+y),_.rotation.z=.48*Math.sin(It*1.4+y)}),Ss(h,It,t));const v=Gt[1];v.lower.visible=s===v&&r>3,v.waterMirror.visible=s===v&&r>8.2,v.lower.visible&&(t3(v,It),Ss(v,It,t));const x=Gt[3];x.lower.visible=s===x&&r>0,x.lower.visible&&x.beams.forEach((_,y)=>{_.rotation.x=.11+.16*Math.sin(It*.87+y*.73),_.rotation.z=(y<8?-.184*(y-3.5):-.48*(y-9.5))+.14*Math.sin(It*1.23+y*.47)}),Ss(x,It,t),Gt[5].lower.visible=s===Gt[5]&&r>0,Ky(Gt[5],It),Gt[7].lower.visible=s===Gt[7]&&r>0,Ss(Gt[7],It,t);const M=ke<0&&Jh();bo.hidden=!M,M&&(bo.textContent="Play "+M.name+(de?"":" [P]"));const g=s&&r>0,A=s===u&&g?r<9?"TIDE  /  BEACH ↗ BACK RIGHT":"TIDE  /  BEACH CLUB":s===h&&g?r<9?"MOON  /  ROOFTOP ↗ BACK RIGHT":r<25.7?"MOON  /  SKY BAR STAIRS":Oa(t.x,t.z)?"MOON  /  POOL • EXIT VIA STEPS":"MOON  /  ROOFTOP SKY BAR":s===v&&g?r<9?"PALM  /  POOL PARTY ↗ BACK RIGHT":Ga(t.x,t.z)?"PALM  /  POOL • EXIT VIA STEPS":"PALM  /  BACKYARD POOL CLUB":s===Gt[19]&&g?"GLOW  /  BAAN MALI ↑ BACK RIGHT":s?.casino&&g?f?r<16.6?"NOVA  /  CASINO STAIRS":"NOVA  /  CASINO   •   ROUND BAR":"NOVA  /  CASINO → BACK RIGHT":s?.velvet&&g?f?r<16.6?"VELVET  /  B1 STAIRS":"VELVET  /  LIVE STAGE":"VELVET  /  B1 → BACK RIGHT":f?r<16.6?"WOOD BALL  /  B1 STAIRS":"WOOD BALL  /  UNDERGROUND PARTY":s?.underground&&g?"WOOD BALL  /  B1 → BACK RIGHT":g?s.name+"  /  "+(s.club?"DJ CLUB":s.pool?"SNOOKER LOUNGE":"SPORTS BAR"):"";if(Fs.textContent!==A&&(Fs.textContent=A),Hy(t,s,r),R3(t,It),me.intensity=g?Math.min(1,r/3)*9:0,g&&(me.position.set(s.side*9.3,2.8,s.z+(s.club?Math.cos(It*.93)*.86:0)),me.color.set(s.club?s.color:16764315)),s===u&&r>8&&(me.position.set(-21.61,1.27,u.z+.52),me.color.set(16742690),me.intensity=9+1.44*Math.sin(It*11)+.87*Math.cos(It*19),Dt.position.set(-32.31,5.31,u.z-7.8),Dt.target.position.set(-29.7,.5,u.z-7.82+1.66*Math.sin(It)),Dt.color.set(16768930),Dt.intensity=34,fi.forEach((_,y)=>{_.position.set(-5-[16.54,22.5,25.96,26.45][y],3,u.z-[6.1,-1.66,5.14,9.93][y]),_.color.set([16756836,16764800,1245169,16729654][y]),_.intensity=[14,10,15,14][y]})),s===h&&r>8){const _=os;me.position.set(-35.46,_+2.18,h.z-2.37),me.color.set(16763024),Dt.position.set(-44.9,_+4.6,h.z),Dt.target.position.set(-46.14,_+.57,h.z+1.41*Math.sin(It)),Dt.color.set(16772310),Dt.intensity=32,fi.forEach((y,w)=>{y.position.set(-5-[30.58,35.5,39.16,41.58][w],_+[.82,2.32,2.47,2.91][w],h.z+[2,-2.03,2.15,-1.87][w]),y.color.set([2146303,16760187,4946687,11556351][w]),y.intensity=[6,8,14,11][w]}),r<26&&(me.position.set(t.x,t.y+1,t.z),me.intensity=5)}if(s===v&&r>8&&(me.position.set(21,2.8,6.34),me.color.set(16761200),Dt.position.set(28.7,4.91,4),Dt.target.position.set(29.6,.7,4+Math.sin(It)*1.86),Dt.color.set(16768445),Dt.intensity=33,fi.forEach((_,y)=>{_.position.set(18.5+3.82*y,y<2?1.4:3.24,4+[-1.38,-.51,-2.67,1.46][y]),_.color.set([4915183,1302527,16757075,9653247][y]),_.intensity=y<2?5:14})),s?.volt&&g&&(me.position.set(-9.6,2.74,s.z+2),me.color.set(16763790),Dt.position.set(-12.65,4.72,s.z),Dt.target.position.set(-15.36,1.53,s.z+.53*Math.sin(It)),Dt.color.set(16772325),Dt.intensity=31,fi.forEach((_,y)=>{_.position.set(y<2?-14.77:y===2?-10:-17.1,y<2?2.9:3.2,s.z+[2.43,-2.43,-2.3,0][y]),_.color.set(y===2?16755833:y===3?16768967:16716329),_.intensity=y<2?13+3*Math.sin(It*5+y):8})),s===Gt[2]&&g){const _=s;me.position.set(-10,2.73,_.z+1.68),me.color.set(16763783),Dt.position.set(-15,4.75,_.z),Dt.target.position.set(-17.5,1.45,_.z+1.1*Math.sin(It)),Dt.color.set(16772576),Dt.intensity=35,fi.forEach((y,w)=>{y.position.set(-14.45-2.9*(w>>1),3.63,_.z+(w%2?-2.1:2.1)),y.color.set(w%2?10046207:2612991),y.intensity=10+3*Math.sin(It*6+w)})}if(f){const _=r>16.55;me.position.set(t.x,t.y+1.01,t.z),me.color.set(_?16725622:16765357),me.intensity=_?20:8,Dt.intensity=_?65+9*Math.sin(It*13.4):0,_&&s.casino?(me.color.set(16769202),me.intensity=5,fi.forEach((y,w)=>{const E=w*Math.PI/2+It*.19;y.position.set(45+2.6*Math.cos(E),ye+3.96,s.z+Dn+2.6*Math.sin(E)),y.color.set([16746666,11314175,16763794,16768681][w]),y.intensity=17}),Dt.position.set(42.2,1.11,s.z+Dn),Dt.target.position.set(45,ye+1.35,s.z+Dn+.6*Math.cos(It)),Dt.color.set(16772047),Dt.intensity=27,Dt.shadow.needsUpdate=!de):_&&s.velvet?(me.color.set(16768693),me.intensity=6,fi.forEach((y,w)=>{y.position.set(w<2?24.5+w*3:30.37,ye+2.75,s.z+[-1.8,1.4,-1.22,1.22][w]),y.color.set([16755529,16772558,16728679,8490239][w]),y.intensity=w<2?13:9+2*Math.sin(It*1.82+w)}),Dt.position.set(29,.19,s.z),Dt.target.position.set(31,ye+.65,s.z+.82*Math.sin(It)),Dt.color.set(16768959),Dt.intensity=28,Dt.shadow.needsUpdate=!de):_&&(ln&&me.position.set(27,ye+2.93,s.z),fi.forEach((y,w)=>{y.position.set(w<2?25.3:28.8,ye+2.63,s.z+(w%2?1.67:-1.67)),y.color.set([16711745,16717641,16713266,6638335][w]),y.intensity=18+4*Math.sin(It*6.7+w)}),Dt.position.set(29.9,.22,s.z),Dt.target.position.set(27.6+1.6*Math.sin(It),ye,s.z+2.2*Math.sin(It*1.3)),Dt.color.set(16716890),Dt.shadow.needsUpdate=!de)}for(const{tile:_,venue:y}of Fd){const w=1.65+.27*Math.sin(It*2.2+y.z);_.material.color.setRGB(w,w,w)}}const f_=new S1,ho=new L;e_.then(async()=>{La(96,"Preparing lights and reflections"),await new Promise(n=>requestAnimationFrame(()=>n())),await sn.compileAsync?.(be,Mt),sn.render(be,Mt),La(100,"Ready"),requestAnimationFrame(()=>{Sy.remove(),Qn(),Yn=!0,sn.setAnimationLoop(u_)})}).catch(n=>{console.error(n),_d.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function u_(){const n=Math.min(f_.getDelta(),.06);if(Ye){V3(n);return}if(ke>=0){It+=n,Ss(Gt[7],It,at),sn.render(be,Mt);return}ho.set(Rs.x+Number(Ti.has("KeyD"))-Number(Ti.has("KeyA")),0,Rs.y+Number(Ti.has("KeyS"))-Number(Ti.has("KeyW"))),ho.clampLength(0,1).applyAxisAngle(Mt.up,Mt.rotation.y);const t=at.x,e=at.z;h_(n),ii(n,at.x-t,at.z-e),U0(n),L0(),c_(n,It),t_(ho.lengthSq()>.001),Pn||_a(),N3(),Eo.position.copy(Mt.position),Ld.uniforms.seconds.value=It,sn.render(be,Mt)}
