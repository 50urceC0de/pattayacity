(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ad="harpy",od="HARPY",ld=[1.52,.009,.78,-.42],cd=[2.18,-8.25],hd=5,ud={harpy:[["assets/aa38a955-543f-468d-85a6-46c63e0085d9/4b3b807e-6440-4df5-9d62-0db2326f0550.bin",7e5,"1f08f6c5935d"],["assets/aa38a955-543f-468d-85a6-46c63e0085d9/d75c22a7-eb91-4a0f-97a5-102cb04d2010.bin",392274,"019946ea4f8f"]]},Kl={id:ad,title:od,spawn:ld,goal:cd,pause:hd,parts:ud};const Yl="180",fd=0,Ic=1,dd=2,hu=1,uu=2,Qn=3,si=0,sn=1,$e=2,Mi=0,qi=1,Yi=2,Nc=3,Fc=4,pd=5,Vi=100,md=101,gd=102,vd=103,xd=104,Md=200,_d=201,yd=202,Sd=203,Ko=204,Yo=205,bd=206,Ad=207,Ed=208,wd=209,Td=210,Rd=211,Cd=212,Pd=213,Ud=214,Jo=0,Zo=1,Qo=2,Rs=3,$o=4,tl=5,el=6,nl=7,Oa=0,Ld=1,za=2,_i=0,Dd=1,fu=2,Id=3,Nd=4,Fd=5,Od=6,zd=7,Oc="attached",Bd="detached",du=300,Cs=301,Ps=302,Ma=303,il=304,Ba=306,Us=1e3,Gi=1001,_a=1002,pn=1003,kd=1004,Ir=1005,fn=1006,eo=1007,Vn=1008,In=1009,pu=1010,mu=1011,vr=1012,Jl=1013,Ji=1014,Un=1015,$i=1016,Zl=1017,Ql=1018,xr=1020,gu=35902,vu=35899,xu=1021,Mu=1022,dn=1023,Mr=1026,_r=1027,$l=1028,tc=1029,_u=1030,ec=1031,nc=1033,ua=33776,fa=33777,da=33778,pa=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,vl=37814,xl=37815,Ml=37816,_l=37817,yl=37818,Sl=37819,bl=37820,Al=37821,El=36492,wl=36494,Tl=36495,Rl=36283,Cl=36284,Pl=36285,Ul=36286,Vd=3200,Hd=3201,ka=0,Gd=1,vi="",Ae="srgb",Ls="srgb-linear",ya="linear",re="srgb",es=7680,zc=519,Wd=512,qd=513,Xd=514,yu=515,jd=516,Kd=517,Yd=518,Jd=519,Ll=35044,Bc="300 es",Hn=2e3,Sa=2001;class ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kc=1234567;const ur=Math.PI/180,Ds=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Zd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qd(i,t,e){return i!==t?(e-i)/(t-i):0}function fr(i,t,e){return(1-e)*i+e*t}function $d(i,t,e,n){return fr(i,t,1-Math.exp(-e*n))}function tp(i,t=1){return t-Math.abs(ic(i,t*2)-t)}function ep(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ip(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sp(i,t){return i+Math.random()*(t-i)}function rp(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(kc=i);let t=kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function op(i){return i*ur}function lp(i){return i*Ds}function cp(i){return(i&i-1)===0&&i!==0}function hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),f=a((t+n)/2),h=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*f,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*f,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*f,o*c);break;case"XZX":i.set(o*f,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*f,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xt={DEG2RAD:ur,RAD2DEG:Ds,generateUUID:Gn,clamp:Gt,euclideanModulo:ic,mapLinear:Zd,inverseLerp:Qd,lerp:fr,damp:$d,pingpong:tp,smoothstep:ep,smootherstep:np,randInt:ip,randFloat:sp,randFloatSpread:rp,seededRandom:ap,degToRad:op,radToDeg:lp,isPowerOfTwo:cp,ceilPowerOfTwo:hp,floorPowerOfTwo:up,setQuaternionFromProperEuler:fp,normalize:ne,denormalize:Rn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ai{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3];const u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||l!==u||c!==d||f!==m){let g=1-o;const p=l*u+c*d+f*m+h*v,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const A=Math.sqrt(M),w=Math.atan2(A,p*b);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A}const x=o*b;if(l=l*g+u*x,c=c*g+d*x,f=f*g+m*x,h=h*g+v*x,g===1-o){const A=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=A,c*=A,f*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*h+l*d-c*u,t[e+1]=l*m+f*u+c*h-o*d,t[e+2]=c*m+f*d+o*u-l*h,t[e+3]=f*m-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new R,Vc=new Ai;class Ht{constructor(t,e,n,s,r,a,o,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],b=s[1],M=s[4],x=s[7],A=s[2],w=s[5],P=s[8];return r[0]=a*v+o*b+l*A,r[3]=a*g+o*M+l*w,r[6]=a*p+o*x+l*P,r[1]=c*v+f*b+h*A,r[4]=c*g+f*M+h*w,r[7]=c*p+f*x+h*P,r[2]=u*v+d*b+m*A,r[5]=u*g+d*M+m*w,r[8]=u*p+d*x+m*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,m=e*h+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*c-f*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(io.makeScale(t,e)),this}rotate(t){return this.premultiply(io.makeRotation(-t)),this}translate(t,e){return this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const io=new Ht;function Su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dp(){const i=yr("canvas");return i.style.display="block",i}const Hc={};function Sr(i){i in Hc||(Hc[i]=!0,console.warn(i))}function pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Gc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){const i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}const te=mp();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ns;class gp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=yr("canvas")),ns.width=t.width,ns.height=t.height;const s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vp=0;class sc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xp=0;const ro=new R;class Ve extends ks{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Gi,s=Gi,r=fn,a=Vn,o=dn,l=In,c=Ve.DEFAULT_ANISOTROPY,f=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Gn(),this.name="",this.source=new sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ro).x}get height(){return this.source.getSize(ro).y}get depth(){return this.source.getSize(ro).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=du;Ve.DEFAULT_ANISOTROPY=1;class Qt{constructor(t=0,e=0,n=0,s=1){Qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(d+1)/2,A=(p+1)/2,w=(f+u)/4,P=(h+v)/4,T=(m+g)/4;return M>x&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=P/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-v)/b,this.z=(u-f)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mp extends ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new sc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Mp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bu extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _p extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Fr.subVectors(this.max,js),is.subVectors(t.a,js),ss.subVectors(t.b,js),rs.subVectors(t.c,js),li.subVectors(ss,is),ci.subVectors(rs,ss),Ii.subVectors(is,rs);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ii.z,Ii.y,li.z,0,-li.x,ci.z,0,-ci.x,Ii.z,0,-Ii.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ii.y,Ii.x,0];return!ao(e,is,ss,rs,Fr)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,is,ss,rs,Fr))?!1:(Or.crossVectors(li,ci),e=[Or.x,Or.y,Or.z],ao(e,is,ss,rs,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new R,new R,new R,new R,new R,new R,new R,new R],En=new R,Nr=new Ri,is=new R,ss=new R,rs=new R,li=new R,ci=new R,Ii=new R,js=new R,Fr=new R,Or=new R,Ni=new R;function ao(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),f=n.dot(Ni);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const yp=new Ri,Ks=new R,oo=new R;class Ci{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);const e=Ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(oo)),this.expandByPoint(Ks.copy(t.center).sub(oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new R,lo=new R,zr=new R,hi=new R,co=new R,Br=new R,ho=new R;class rc{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lo.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(lo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(zr),o=hi.dot(this.direction),l=-hi.dot(zr),c=hi.lengthSq(),f=Math.abs(1-a*a);let h,u,d,m;if(f>0)if(h=a*l-o,u=a*o-l,m=r*f,h>=0)if(u>=-m)if(u<=m){const v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lo).addScaledVector(zr,u),d}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){co.subVectors(e,t),Br.subVectors(n,t),ho.crossVectors(co,Br);let a=this.direction.dot(ho),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,t);const l=o*this.direction.dot(Br.crossVectors(hi,Br));if(l<0)return null;const c=o*this.direction.dot(co.cross(hi));if(c<0||l+c>a)return null;const f=-o*hi.dot(ho);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g)}set(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=a*f,d=a*h,m=o*f,v=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*f,d=l*h,m=c*f,v=c*h;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*f,d=l*h,m=c*f,v=c*h;e[0]=u-v*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*f,d=a*h,m=o*f,v=o*h;e[0]=l*f,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*f,e[4]=v-u*h,e[8]=m*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+m,e[10]=u-v*h}else if(t.order==="XZY"){const u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,bp)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ui.crossVectors(n,ln),ui.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ui.crossVectors(n,ln)),ui.normalize(),kr.crossVectors(ln,ui),s[0]=ui.x,s[4]=kr.x,s[8]=ln.x,s[1]=ui.y,s[5]=kr.y,s[9]=ln.y,s[2]=ui.z,s[6]=kr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],b=n[3],M=n[7],x=n[11],A=n[15],w=s[0],P=s[4],T=s[8],_=s[12],y=s[1],U=s[5],D=s[9],N=s[13],k=s[2],V=s[6],W=s[10],Y=s[14],B=s[3],et=s[7],st=s[11],ft=s[15];return r[0]=a*w+o*y+l*k+c*B,r[4]=a*P+o*U+l*V+c*et,r[8]=a*T+o*D+l*W+c*st,r[12]=a*_+o*N+l*Y+c*ft,r[1]=f*w+h*y+u*k+d*B,r[5]=f*P+h*U+u*V+d*et,r[9]=f*T+h*D+u*W+d*st,r[13]=f*_+h*N+u*Y+d*ft,r[2]=m*w+v*y+g*k+p*B,r[6]=m*P+v*U+g*V+p*et,r[10]=m*T+v*D+g*W+p*st,r[14]=m*_+v*N+g*Y+p*ft,r[3]=b*w+M*y+x*k+A*B,r[7]=b*P+M*U+x*V+A*et,r[11]=b*T+M*D+x*W+A*st,r[15]=b*_+M*N+x*Y+A*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*o*u+n*c*u+s*o*d-n*l*d)+v*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*f-r*l*f)+g*(+e*c*h-e*o*d-r*a*h+n*a*d+r*o*f-n*c*f)+p*(-s*o*f-e*l*h+e*o*u+s*a*h-n*a*u+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],b=h*g*c-v*u*c+v*l*d-o*g*d-h*l*p+o*u*p,M=m*u*c-f*g*c-m*l*d+a*g*d+f*l*p-a*u*p,x=f*v*c-m*h*c+m*o*d-a*v*d-f*o*p+a*h*p,A=m*h*l-f*v*l-m*o*u+a*v*u+f*o*g-a*h*g,w=e*b+n*M+s*x+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/w;return t[0]=b*P,t[1]=(v*u*r-h*g*r-v*s*d+n*g*d+h*s*p-n*u*p)*P,t[2]=(o*g*r-v*l*r+v*s*c-n*g*c-o*s*p+n*l*p)*P,t[3]=(h*l*r-o*u*r-h*s*c+n*u*c+o*s*d-n*l*d)*P,t[4]=M*P,t[5]=(f*g*r-m*u*r+m*s*d-e*g*d-f*s*p+e*u*p)*P,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*P,t[7]=(a*u*r-f*l*r+f*s*c-e*u*c-a*s*d+e*l*d)*P,t[8]=x*P,t[9]=(m*h*r-f*v*r-m*n*d+e*v*d+f*n*p-e*h*p)*P,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*P,t[11]=(f*o*r-a*h*r-f*n*c+e*h*c+a*n*d-e*o*d)*P,t[12]=A*P,t[13]=(f*v*s-m*h*s+m*n*u-e*v*u-f*n*g+e*h*g)*P,t[14]=(m*o*s-a*v*s-m*n*l+e*v*l+a*n*g-e*o*g)*P,t[15]=(a*h*s-f*o*s+f*n*l-e*h*l-a*n*u+e*o*u)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,m=r*h,v=a*f,g=a*h,p=o*h,b=l*c,M=l*f,x=l*h,A=n.x,w=n.y,P=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+x)*A,s[2]=(m-M)*A,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+M)*P,s[9]=(g-b)*P,s[10]=(1-(u+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=as.set(s[0],s[1],s[2]).length();const a=as.set(s[4],s[5],s[6]).length(),o=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);const c=1/r,f=1/a,h=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=f,wn.elements[5]*=f,wn.elements[6]*=f,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,e.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Hn,l=!1){const c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Hn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Sa)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn,l=!1){const c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Hn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Sa)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const as=new R,wn=new jt,Sp=new R(0,0,0),bp=new R(1,1,1),ui=new R,kr=new R,ln=new R,qc=new jt,Xc=new Ai;class rn{constructor(t=0,e=0,n=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Au{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ap=0;const jc=new R,os=new Ai,Yn=new jt,Vr=new R,Ys=new R,Ep=new R,wp=new Ai,Kc=new R(1,0,0),Yc=new R(0,1,0),Jc=new R(0,0,1),Zc={type:"added"},Tp={type:"removed"},ls={type:"childadded",child:null},uo={type:"childremoved",child:null};class ce extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ce.DEFAULT_UP.clone();const t=new R,e=new rn,n=new Ai,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ht}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ys,Vr,this.up):Yn.lookAt(Vr,Ys,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Yn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),uo.child=t,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ce.DEFAULT_UP=new R(0,1,0);ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new R,Jn=new R,fo=new R,Zn=new R,cs=new R,hs=new R,Qc=new R,po=new R,mo=new R,go=new R,vo=new Qt,xo=new Qt,Mo=new Qt;class Sn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Jn.subVectors(n,e),fo.subVectors(t,e);const a=Tn.dot(Tn),o=Tn.dot(Jn),l=Tn.dot(fo),c=Jn.dot(Jn),f=Jn.dot(fo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return vo.setScalar(0),xo.setScalar(0),Mo.setScalar(0),vo.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,n),Mo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(Mo,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Jn.subVectors(t,e),Tn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Tn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;cs.subVectors(s,n),hs.subVectors(r,n),po.subVectors(t,n);const l=cs.dot(po),c=hs.dot(po);if(l<=0&&c<=0)return e.copy(n);mo.subVectors(t,s);const f=cs.dot(mo),h=hs.dot(mo);if(f>=0&&h<=f)return e.copy(s);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(cs,a);go.subVectors(t,r);const d=cs.dot(go),m=hs.dot(go);if(m>=0&&d<=m)return e.copy(r);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(hs,o);const g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return Qc.subVectors(r,s),o=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(Qc,o);const p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function _o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=ic(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_o(a,r,t+1/3),this.g=_o(a,r,t),this.b=_o(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=Eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return te.workingToColorSpace(We.copy(this),t),Math.round(Gt(We.r*255,0,255))*65536+Math.round(Gt(We.g*255,0,255))*256+Math.round(Gt(We.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(We.copy(this),e);const n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Ae){te.workingToColorSpace(We.copy(this),t);const e=We.r,n=We.g,s=We.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Hr);const n=fr(fi.h,Hr.h,e),s=fr(fi.s,Hr.s,e),r=fr(fi.l,Hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Rt;Rt.NAMES=Eu;let Rp=0;class ai extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=qi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=Yo,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Se extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $n=Cp();function Cp(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,r[l]=c|f}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Pp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Gt(i,-65504,65504),$n.floatView[0]=i;const t=$n.uint32View[0],e=t>>23&511;return $n.baseTable[e]+((t&8388607)>>$n.shiftTable[e])}function Up(i){const t=i>>10;return $n.uint32View[0]=$n.mantissaTable[$n.offsetTable[t]+(i&1023)]+$n.exponentTable[t],$n.floatView[0]}class Lp{static toHalfFloat(t){return Pp(t)}static fromHalfFloat(t){return Up(t)}}const Te=new R,Gr=new ut;let Dp=0;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class wu extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tu extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ip=0;const xn=new jt,yo=new ce,us=new R,cn=new Ri,Js=new Ri,De=new R;class Re extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?Tu:wu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return yo.lookAt(t),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(cn.min,Js.min),cn.expandByPoint(De),De.addVectors(cn.max,Js.max),cn.expandByPoint(De)):(cn.expandByPoint(Js.min),cn.expandByPoint(Js.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)De.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),De.add(us)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new R,l[T]=new R;const c=new R,f=new R,h=new R,u=new ut,d=new ut,m=new ut,v=new R,g=new R;function p(T,_,y){c.fromBufferAttribute(n,T),f.fromBufferAttribute(n,_),h.fromBufferAttribute(n,y),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,_),m.fromBufferAttribute(r,y),f.sub(c),h.sub(c),d.sub(u),m.sub(u);const U=1/(d.x*m.y-m.x*d.y);isFinite(U)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(U),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(U),o[T].add(v),o[_].add(v),o[y].add(v),l[T].add(g),l[_].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,_=b.length;T<_;++T){const y=b[T],U=y.start,D=y.count;for(let N=U,k=U+D;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new R,x=new R,A=new R,w=new R;function P(T){A.fromBufferAttribute(s,T),w.copy(A);const _=o[T];M.copy(_),M.sub(A.multiplyScalar(A.dot(_))).normalize(),x.crossVectors(w,_);const U=x.dot(l[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,U)}for(let T=0,_=b.length;T<_;++T){const y=b[T],U=y.start,D=y.count;for(let N=U,k=U+D;N<k;N+=3)P(t.getX(N+0)),P(t.getX(N+1)),P(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,f=new R,h=new R;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new ge(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const r=t.morphAttributes;for(const c in r){const f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,f=a.length;c<f;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new jt,Fi=new rc,Wr=new Ci,th=new R,qr=new R,Xr=new R,jr=new R,So=new R,Kr=new R,eh=new R,Yr=new R;class de extends ce{constructor(t=new Re,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=o[l],h=r[l];f!==0&&(So.fromBufferAttribute(h,t),a?Kr.addScaledVector(So,f):Kr.addScaledVector(So.sub(e),f))}e.add(Kr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Wr,th)===null||Fi.origin.distanceToSquared(th)>(t.far-t.near)**2))&&($c.copy(r).invert(),Fi.copy(t.ray).applyMatrix4($c),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,A=M;x<A;x+=3){const w=o.getX(x),P=o.getX(x+1),T=o.getX(x+2);s=Jr(this,p,t,n,c,f,h,w,P,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const b=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);s=Jr(this,a,t,n,c,f,h,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,A=M;x<A;x+=3){const w=x,P=x+1,T=x+2;s=Jr(this,p,t,n,c,f,h,w,P,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const b=g,M=g+1,x=g+2;s=Jr(this,a,t,n,c,f,h,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Np(i,t,e,n,s,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Yr);return c<e.near||c>e.far?null:{distance:c,point:Yr.clone(),object:i}}function Jr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,qr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,jr);const f=Np(i,t,e,n,qr,Xr,jr,eh);if(f){const h=new R;Sn.getBarycoord(eh,qr,Xr,jr,h),s&&(f.uv=Sn.getInterpolatedAttribute(s,o,l,c,h,new ut)),r&&(f.uv1=Sn.getInterpolatedAttribute(r,o,l,c,h,new ut)),a&&(f.normal=Sn.getInterpolatedAttribute(a,o,l,c,h,new R),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};Sn.getNormal(qr,Xr,jr,u.normal),f.face=u,f.barycoord=h}return f}class bn extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],f=[],h=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(h,2));function m(v,g,p,b,M,x,A,w,P,T,_){const y=x/P,U=A/T,D=x/2,N=A/2,k=w/2,V=P+1,W=T+1;let Y=0,B=0;const et=new R;for(let st=0;st<W;st++){const ft=st*U-N;for(let wt=0;wt<V;wt++){const kt=wt*y-D;et[v]=kt*b,et[g]=ft*M,et[p]=k,c.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[p]=w>0?1:-1,f.push(et.x,et.y,et.z),h.push(wt/P),h.push(1-st/T),Y+=1}}for(let st=0;st<T;st++)for(let ft=0;ft<P;ft++){const wt=u+ft+V*st,kt=u+ft+V*(st+1),Ot=u+(ft+1)+V*(st+1),zt=u+(ft+1)+V*st;l.push(wt,kt,zt),l.push(kt,Ot,zt),B+=6}o.addGroup(d,B,_),d+=B,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Is(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Is(i[e]);for(const s in n)t[s]=n[s]}return t}function Fp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Cu={clone:Is,merge:Ze};var Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pu extends ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new R,nh=new ut,ih=new ut;class Qe extends Pu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fs=-90,ds=1;class Bp extends ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qe(fs,ds,t,e);s.layers=this.layers,this.add(s);const r=new Qe(fs,ds,t,e);r.layers=this.layers,this.add(r);const a=new Qe(fs,ds,t,e);a.layers=this.layers,this.add(a);const o=new Qe(fs,ds,t,e);o.layers=this.layers,this.add(o);const l=new Qe(fs,ds,t,e);l.layers=this.layers,this.add(l);const c=new Qe(fs,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ac extends Ve{constructor(t=[],e=Cs,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kp extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ac(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Mi});r.uniforms.tEquirect.value=e;const a=new de(s,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=fn),new Bp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Be extends ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vp={type:"move"};class bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Uu extends ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new R;class ba{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ba(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Lu extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const Zs=new R,ms=new R,gs=new R,vs=new ut,Qs=new ut,Du=new jt,Zr=new R,$s=new R,Qr=new R,sh=new ut,Ao=new ut,rh=new ut;class Gp extends ce{constructor(t=new Lu){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hp(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new ba(n,3,0,!1)),ps.setAttribute("uv",new ba(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;$r(Zr.set(-.5,-.5,0),gs,a,ms,s,r),$r($s.set(.5,-.5,0),gs,a,ms,s,r),$r(Qr.set(.5,.5,0),gs,a,ms,s,r),sh.set(0,0),Ao.set(1,0),rh.set(1,1);let o=t.ray.intersectTriangle(Zr,$s,Qr,!1,Zs);if(o===null&&($r($s.set(-.5,.5,0),gs,a,ms,s,r),Ao.set(0,1),o=t.ray.intersectTriangle(Zr,Qr,$s,!1,Zs),o===null))return;const l=t.ray.origin.distanceTo(Zs);l<t.near||l>t.far||e.push({distance:l,point:Zs.clone(),uv:Sn.getInterpolation(Zs,Zr,$s,Qr,sh,Ao,rh,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $r(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qs.x=r*vs.x-s*vs.y,Qs.y=s*vs.x+r*vs.y):Qs.copy(vs),i.copy(t),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(Du)}const ah=new R,oh=new Qt,lh=new Qt,Wp=new R,ch=new jt,ta=new R,Eo=new Ci,hh=new jt,wo=new rc;class yi extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oc,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ta),this.boundingBox.expandByPoint(ta)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ci),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ta),this.boundingSphere.expandByPoint(ta)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(s),t.ray.intersectsSphere(Eo)!==!1&&(hh.copy(s).invert(),wo.copy(t.ray).applyMatrix4(hh),!(this.boundingBox!==null&&wo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Qt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;oh.fromBufferAttribute(s.attributes.skinIndex,t),lh.fromBufferAttribute(s.attributes.skinWeight,t),ah.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=lh.getComponent(r);if(a!==0){const o=oh.getComponent(r);ch.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Wp.copy(ah).applyMatrix4(ch),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Dl extends ce{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Vs extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,l,c=pn,f=pn,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uh=new jt,qp=new jt;class Aa{constructor(t=[],e=[]){this.uuid=Gn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:qp;uh.multiplyMatrices(o,e[r]),uh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Aa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Vs(e,t,t,dn,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Dl),this.bones.push(a),this.boneInverses.push(new jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class fh extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new jt,dh=new jt,ea=[],ph=new Ri,Xp=new jt,tr=new de,er=new Ci;class Ea extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),ph.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(ph)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),er.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),dh.multiplyMatrices(n,xs),tr.matrixWorld=dh,tr.raycast(t,ea);for(let a=0,o=ea.length;a<o;a++){const l=ea[a];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,$l,Un));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const To=new R,jp=new R,Kp=new Ht;class gi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=To.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(To),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(To).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new Ci,Yp=new ut(.5,.5),na=new R;class oc{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],b=r[12],M=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,d-f,p-m,A-b).normalize(),s[1].setComponents(c+a,d+f,p+m,A+b).normalize(),s[2].setComponents(c+o,d+h,p+v,A+M).normalize(),s[3].setComponents(c-o,d-h,p-v,A-M).normalize(),n)s[4].setComponents(l,u,g,x).normalize(),s[5].setComponents(c-l,d-u,p-g,A-x).normalize();else if(s[4].setComponents(c-l,d-u,p-g,A-x).normalize(),e===Hn)s[5].setComponents(c+l,d+u,p+g,A+x).normalize();else if(e===Sa)s[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);const e=Yp.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lc extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wa=new R,Ta=new R,mh=new jt,nr=new rc,ia=new Ci,Ro=new R,gh=new R;class Jp extends ce{constructor(t=new Re,e=new lc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wa.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Ta);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;mh.copy(s).invert(),nr.copy(t.ray).applyMatrix4(mh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=f.getX(v),b=f.getX(v+1),M=sa(this,t,nr,l,p,b,v);M&&e.push(M)}if(this.isLineLoop){const v=f.getX(m-1),g=f.getX(d),p=sa(this,t,nr,l,v,g,m-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=sa(this,t,nr,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=sa(this,t,nr,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sa(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(wa.fromBufferAttribute(o,s),Ta.fromBufferAttribute(o,r),e.distanceSqToSegment(wa,Ta,Ro,gh)>n)return;Ro.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ro);if(!(c<t.near||c>t.far))return{distance:c,point:gh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class Zp extends Ve{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Iu extends Ve{constructor(t,e,n=Ji,s,r,a,o=pn,l=pn,c,f=Mr,h=1){if(f!==Mr&&f!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Nu extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Va extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new R,f=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pi extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let m=0;const v=[],g=n/2;let p=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function b(){const x=new R,A=new R;let w=0;const P=(e-t)/n;for(let T=0;T<=r;T++){const _=[],y=T/r,U=y*(e-t)+t;for(let D=0;D<=s;D++){const N=D/s,k=N*l+o,V=Math.sin(k),W=Math.cos(k);A.x=U*V,A.y=-y*n+g,A.z=U*W,h.push(A.x,A.y,A.z),x.set(V,P,W).normalize(),u.push(x.x,x.y,x.z),d.push(N,1-y),_.push(m++)}v.push(_)}for(let T=0;T<s;T++)for(let _=0;_<r;_++){const y=v[_][T],U=v[_+1][T],D=v[_+1][T+1],N=v[_][T+1];(t>0||_!==0)&&(f.push(y,U,N),w+=3),(e>0||_!==r-1)&&(f.push(U,D,N),w+=3)}c.addGroup(p,w,0),p+=w}function M(x){const A=m,w=new ut,P=new R;let T=0;const _=x===!0?t:e,y=x===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*y,0),u.push(0,y,0),d.push(.5,.5),m++;const U=m;for(let D=0;D<=s;D++){const k=D/s*l+o,V=Math.cos(k),W=Math.sin(k);P.x=_*W,P.y=g*y,P.z=_*V,h.push(P.x,P.y,P.z),u.push(0,y,0),w.x=V*.5+.5,w.y=W*.5*y+.5,d.push(w.x,w.y),m++}for(let D=0;D<s;D++){const N=A+D,k=U+D;x===!0?f.push(k,k+1,N):f.push(k+1,k,N),T+=3}c.addGroup(p,T,x===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const f=n[s],u=n[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,s=[],r=[],a=[],o=new R,l=new jt;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Gt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fu extends oi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qp extends Fu{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function cc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ra=new R,Co=new cc,Po=new cc,Uo=new cc;class Ha extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),c=ra);const h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ra),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Co.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,m,v,g),Po.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,m,v,g),Uo.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,m,v,g)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),Po.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),Uo.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(Co.calc(l),Po.calc(l),Uo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $p(i,t){const e=1-i;return e*e*t}function t0(i,t){return 2*(1-i)*i*t}function e0(i,t){return i*i*t}function dr(i,t,e,n){return $p(i,t)+t0(i,e)+e0(i,n)}function n0(i,t){const e=1-i;return e*e*e*t}function i0(i,t){const e=1-i;return 3*e*e*i*t}function s0(i,t){return 3*(1-i)*i*i*t}function r0(i,t){return i*i*i*t}function pr(i,t,e,n,s){return n0(i,t)+i0(i,e)+s0(i,n)+r0(i,s)}class a0 extends oi{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class o0 extends oi{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y),pr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class l0 extends oi{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends oi{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h0 extends oi{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(t,s.x,r.x,a.x),dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ou extends oi{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(t,s.x,r.x,a.x),dr(t,s.y,r.y,a.y),dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class u0 extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(vh(o,l.x,c.x,f.x,h.x),vh(o,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var f0=Object.freeze({__proto__:null,ArcCurve:Qp,CatmullRomCurve3:Ha,CubicBezierCurve:a0,CubicBezierCurve3:o0,EllipseCurve:Fu,LineCurve:l0,LineCurve3:c0,QuadraticBezierCurve:h0,QuadraticBezierCurve3:Ou,SplineCurve:u0});class hc extends Re{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Gt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],f=1/e,h=new R,u=new ut,d=new R,m=new R,v=new R;let g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let b=0;b<=e;b++){const M=n+b*f*s,x=Math.sin(M),A=Math.cos(M);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*x,h.y=t[w].y,h.z=t[w].x*A,a.push(h.x,h.y,h.z),u.x=b/e,u.y=w/(t.length-1),o.push(u.x,u.y);const P=l[3*w+0]*x,T=l[3*w+1],_=l[3*w+0]*A;c.push(P,T,_)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){const x=M+b*t.length,A=x,w=x+t.length,P=x+t.length+1,T=x+1;r.push(A,w,T),r.push(P,T,w)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hc(t.points,t.segments,t.phiStart,t.phiLength)}}class Hs extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){const b=p*u-a;for(let M=0;M<c;M++){const x=M*h-r;m.push(x,-b,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const M=b+c*p,x=b+c*(p+1),A=b+1+c*(p+1),w=b+1+c*p;d.push(M,x,w),d.push(x,A,w)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Tr extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const f=[],h=new R,u=new R,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const b=[],M=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const w=A/e;h.x=-t*Math.cos(s+w*r)*Math.sin(a+M*o),h.y=t*Math.cos(a+M*o),h.z=t*Math.sin(s+w*r)*Math.sin(a+M*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(w+x,1-M),b.push(c++)}f.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const M=f[p][b+1],x=f[p][b],A=f[p+1][b],w=f[p+1][b+1];(p!==0||a>0)&&d.push(M,x,w),(p!==n-1||l<Math.PI)&&d.push(x,A,w)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],f=new R,h=new R,u=new R;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;a.push(v,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rr extends Re{constructor(t=new Ou(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,c=new ut;let f=new R;const h=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function v(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),b(),p()}function g(M){f=t.getPointAt(M/e,f);const x=a.normals[M],A=a.binormals[M];for(let w=0;w<=s;w++){const P=w/s*Math.PI*2,T=Math.sin(P),_=-Math.cos(P);l.x=_*x.x+T*A.x,l.y=_*x.y+T*A.y,l.z=_*x.z+T*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){const A=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),P=(s+1)*M+x,T=(s+1)*(M-1)+x;m.push(A,w,T),m.push(w,P,T)}}function b(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)c.x=M/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rr(new f0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class An extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class d0 extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class He extends ai{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zu extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class p0 extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class m0 extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class g0 extends lc{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}const Lo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class v0{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){const h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){const d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const x0=new v0;class uc{constructor(t){this.manager=t!==void 0?t:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}uc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ms=new WeakMap;class M0 extends uc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Lo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Ms.get(a);h===void 0&&(h=[],Ms.set(a,h)),h.push({onLoad:e,onError:s})}return a}const o=yr("img");function l(){f(),e&&e(this);const h=Ms.get(this)||[];for(let u=0;u<h.length;u++){const d=h[u];d.onLoad&&d.onLoad(this)}Ms.delete(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),Lo.remove(`image:${t}`);const u=Ms.get(this)||[];for(let d=0;d<u.length;d++){const m=u[d];m.onError&&m.onError(h)}Ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Lo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class fc extends uc{constructor(t){super(t)}load(t,e,n,s){const r=new Ve,a=new M0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ga extends ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bu extends Ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new jt,xh=new R,Mh=new R;class dc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oc,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(xh),Mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mh),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _0 extends dc{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ds*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class y0 extends Ga{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.target=new ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const _h=new jt,ir=new R,Io=new R;class S0 extends dc{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),Io.copy(n.position),Io.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Io),n.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),_h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h,n.coordinateSystem,n.reversedDepth)}}class Wa extends Ga{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new S0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pc extends Pu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class b0 extends dc{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ku extends Ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.target=new ce,this.shadow=new b0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class A0 extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class E0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function yh(i,t,e,n){const s=w0(n);switch(e){case xu:return i*t;case $l:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(i,16)*Math.max(t,8)/4;case sl:case al:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case El:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w0(i){switch(i){case In:case pu:return{byteLength:1,components:1};case vr:case mu:case $i:return{byteLength:2,components:1};case Zl:case Ql:return{byteLength:2,components:4};case Ji:case Jl:case Un:return{byteLength:4,components:1};case gu:case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);function Vu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function T0(i){const t=new WeakMap;function e(o,l){const c=o.array,f=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const f=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){const m=h[u],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mm=`#ifdef USE_GRADIENTMAP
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
}`,gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,Tm=`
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Om=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jm=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,Wg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,tv=`#define TOON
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
}`,ev=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,rv=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:P0,alphamap_pars_fragment:U0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:I0,aomap_pars_fragment:N0,batching_pars_vertex:F0,batching_vertex:O0,begin_vertex:z0,beginnormal_vertex:B0,bsdfs:k0,iridescence_fragment:V0,bumpmap_pars_fragment:H0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:X0,color_fragment:j0,color_pars_fragment:K0,color_pars_vertex:Y0,color_vertex:J0,common:Z0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:$0,displacementmap_pars_vertex:tm,displacementmap_vertex:em,emissivemap_fragment:nm,emissivemap_pars_fragment:im,colorspace_fragment:sm,colorspace_pars_fragment:rm,envmap_fragment:am,envmap_common_pars_fragment:om,envmap_pars_fragment:lm,envmap_pars_vertex:cm,envmap_physical_pars_fragment:_m,envmap_vertex:hm,fog_vertex:um,fog_pars_vertex:fm,fog_fragment:dm,fog_pars_fragment:pm,gradientmap_pars_fragment:mm,lightmap_pars_fragment:gm,lights_lambert_fragment:vm,lights_lambert_pars_fragment:xm,lights_pars_begin:Mm,lights_toon_fragment:ym,lights_toon_pars_fragment:Sm,lights_phong_fragment:bm,lights_phong_pars_fragment:Am,lights_physical_fragment:Em,lights_physical_pars_fragment:wm,lights_fragment_begin:Tm,lights_fragment_maps:Rm,lights_fragment_end:Cm,logdepthbuf_fragment:Pm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Im,map_pars_fragment:Nm,map_particle_fragment:Fm,map_particle_pars_fragment:Om,metalnessmap_fragment:zm,metalnessmap_pars_fragment:Bm,morphinstance_vertex:km,morphcolor_vertex:Vm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Wm,normal_fragment_begin:qm,normal_fragment_maps:Xm,normal_pars_fragment:jm,normal_pars_vertex:Km,normal_vertex:Ym,normalmap_pars_fragment:Jm,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:$m,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:ag,roughnessmap_fragment:og,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:fg,skinbase_vertex:dg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:vg,specularmap_pars_fragment:xg,tonemapping_fragment:Mg,tonemapping_pars_fragment:_g,transmission_fragment:yg,transmission_pars_fragment:Sg,uv_pars_fragment:bg,uv_pars_vertex:Ag,uv_vertex:Eg,worldpos_vertex:wg,background_vert:Tg,background_frag:Rg,backgroundCube_vert:Cg,backgroundCube_frag:Pg,cube_vert:Ug,cube_frag:Lg,depth_vert:Dg,depth_frag:Ig,distanceRGBA_vert:Ng,distanceRGBA_frag:Fg,equirect_vert:Og,equirect_frag:zg,linedashed_vert:Bg,linedashed_frag:kg,meshbasic_vert:Vg,meshbasic_frag:Hg,meshlambert_vert:Gg,meshlambert_frag:Wg,meshmatcap_vert:qg,meshmatcap_frag:Xg,meshnormal_vert:jg,meshnormal_frag:Kg,meshphong_vert:Yg,meshphong_frag:Jg,meshphysical_vert:Zg,meshphysical_frag:Qg,meshtoon_vert:$g,meshtoon_frag:tv,points_vert:ev,points_frag:nv,shadow_vert:iv,shadow_frag:sv,sprite_vert:rv,sprite_frag:av},ot={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},kn={basic:{uniforms:Ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ze([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ze([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ze([ot.points,ot.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ze([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ze([ot.common,ot.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ze([ot.sprite,ot.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ze([ot.common,ot.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ze([ot.lights,ot.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};kn.physical={uniforms:Ze([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const aa={r:0,b:0,g:0},zi=new rn,ov=new jt;function lv(i,t,e,n,s,r,a){const o=new Rt(0);let l=r===!0?0:1,c,f,h=null,u=0,d=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const A=m(M);A===null?p(o,l):A&&A.isColor&&(p(A,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,x){const A=m(x);A&&(A.isCubeTexture||A.mapping===Ba)?(f===void 0&&(f=new de(new bn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Is(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),zi.copy(x.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(zi)),f.material.toneMapped=te.getTransfer(A.colorSpace)!==re,(h!==A||u!==A.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new de(new Hs(2,2),new ri({name:"BackgroundMaterial",uniforms:Is(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=te.getTransfer(A.colorSpace)!==re,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(aa,Ru(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,x,a)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:g,dispose:b}}function cv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(y,U,D,N,k){let V=!1;const W=h(N,D,U);r!==W&&(r=W,c(r.object)),V=d(y,N,D,k),V&&m(y,N,D,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(y,U,D,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function h(y,U,D){const N=D.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let V=k[U.id];V===void 0&&(V={},k[U.id]=V);let W=V[N];return W===void 0&&(W=u(l()),V[N]=W),W}function u(y){const U=[],D=[],N=[];for(let k=0;k<e;k++)U[k]=0,D[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,U,D,N){const k=r.attributes,V=U.attributes;let W=0;const Y=D.getAttributes();for(const B in Y)if(Y[B].location>=0){const st=k[B];let ft=V[B];if(ft===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function m(y,U,D,N){const k={},V=U.attributes;let W=0;const Y=D.getAttributes();for(const B in Y)if(Y[B].location>=0){let st=V[B];st===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(st=y.instanceColor));const ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),k[B]=ft,W++}r.attributes=k,r.attributesNum=W,r.index=N}function v(){const y=r.newAttributes;for(let U=0,D=y.length;U<D;U++)y[U]=0}function g(y){p(y,0)}function p(y,U){const D=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;D[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),k[y]!==U&&(i.vertexAttribDivisor(y,U),k[y]=U)}function b(){const y=r.newAttributes,U=r.enabledAttributes;for(let D=0,N=U.length;D<N;D++)U[D]!==y[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function M(y,U,D,N,k,V,W){W===!0?i.vertexAttribIPointer(y,U,D,k,V):i.vertexAttribPointer(y,U,D,N,k,V)}function x(y,U,D,N){v();const k=N.attributes,V=D.getAttributes(),W=U.defaultAttributeValues;for(const Y in V){const B=V[Y];if(B.location>=0){let et=k[Y];if(et===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const st=et.normalized,ft=et.itemSize,wt=t.get(et);if(wt===void 0)continue;const kt=wt.buffer,Ot=wt.type,zt=wt.bytesPerElement,j=Ot===i.INT||Ot===i.UNSIGNED_INT||et.gpuType===Jl;if(et.isInterleavedBufferAttribute){const J=et.data,dt=J.stride,Pt=et.offset;if(J.isInstancedInterleavedBuffer){for(let _t=0;_t<B.locationSize;_t++)p(B.location+_t,J.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<B.locationSize;_t++)g(B.location+_t);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let _t=0;_t<B.locationSize;_t++)M(B.location+_t,ft/B.locationSize,Ot,st,dt*zt,(Pt+ft/B.locationSize*_t)*zt,j)}else{if(et.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)p(B.location+J,et.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let J=0;J<B.locationSize;J++)g(B.location+J);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let J=0;J<B.locationSize;J++)M(B.location+J,ft/B.locationSize,Ot,st,ft*zt,ft/B.locationSize*J*zt,j)}}else if(W!==void 0){const st=W[Y];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(B.location,st);break;case 3:i.vertexAttrib3fv(B.location,st);break;case 4:i.vertexAttrib4fv(B.location,st);break;default:i.vertexAttrib1fv(B.location,st)}}}}b()}function A(){T();for(const y in n){const U=n[y];for(const D in U){const N=U[D];for(const k in N)f(N[k].object),delete N[k];delete U[D]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const U=n[y.id];for(const D in U){const N=U[D];for(const k in N)f(N[k].object),delete N[k];delete U[D]}delete n[y.id]}function P(y){for(const U in n){const D=n[U];if(D[y.id]===void 0)continue;const N=D[y.id];for(const k in N)f(N[k].object),delete N[k];delete D[y.id]}}function T(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function hv(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function a(c,f,h){h!==0&&(i.drawArraysInstanced(n,c,f,h),e.update(f,n,h))}function o(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];e.update(d,n,1)}function l(c,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=f[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function uv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==dn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const T=P===$i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==In&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Un&&!T)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function fv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new gi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{const b=r?0:n,M=b*4;let x=p.clippingState||null;l.value=x,x=f(m,u,M,d);for(let A=0;A!==M;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)a.copy(h[M]).applyMatrix4(b,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function dv(i){let t=new WeakMap;function e(a,o){return o===Ma?a.mapping=Cs:o===il&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ma||o===il)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new kp(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ss=4,Sh=[.125,.215,.35,.446,.526,.582],Hi=20,No=new pc,bh=new Rt;let Fo=null,Oo=0,zo=0,Bo=!1;const ki=(1+Math.sqrt(5))/2,_s=1/ki,Ah=[new R(-ki,_s,0),new R(ki,_s,0),new R(-_s,0,ki),new R(_s,0,ki),new R(0,ki,-_s),new R(0,ki,_s),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],pv=new R;class Eh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=pv}=r;Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fo,Oo,zo),this._renderer.xr.enabled=Bo,t.scissorTest=!1,oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:$i,format:dn,colorSpace:Ls,depthBuffer:!1},s=wh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mv(r)),this._blurMaterial=gv(r,t,e)}return s}_compileMaterial(t){const e=new de(this._lodPlanes[0],t);this._renderer.compile(e,No)}_sceneToCubeUV(t,e,n,s,r){const l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bh),h.toneMapping=_i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new Se({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new de(new bn,v);let p=!1;const b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,p=!0):(v.color.copy(bh),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[M],r.y,r.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[M]));const A=this._cubeSize;oa(s,x*A,M>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,No)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ah[(s-r-1)%Ah.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new de(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hi-1),v=r/m,g=isFinite(r)?1+Math.floor(f*v):Hi;g>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);const p=[];let b=0;for(let P=0;P<Hi;++P){const T=P/v,_=Math.exp(-T*T/2);p.push(_),P===0?b+=_:P<g&&(b+=2*_)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;const x=this._sizeLods[s],A=3*x*(s>M-Ss?s-M+Ss:0),w=4*(this._cubeSize-x);oa(e,A,w,3*x,2*x),l.setRenderTarget(e),l.render(h,No)}}function mv(i){const t=[],e=[],n=[];let s=i;const r=i-Ss+1+Sh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ss?l=Sh[a-i+Ss-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*d),M=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let w=0;w<d;w++){const P=w%3*2/3-1,T=w>2?0:-1,_=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];b.set(_,v*m*w),M.set(u,g*m*w);const y=[w,w,w,w,w,w];x.set(y,p*m*w)}const A=new Re;A.setAttribute("position",new ge(b,v)),A.setAttribute("uv",new ge(M,g)),A.setAttribute("faceIndex",new ge(x,p)),t.push(A),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wh(i,t,e){const n=new Ei(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gv(i,t,e){const n=new Float32Array(Hi),s=new R(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Th(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Rh(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function vv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ma||l===il,f=l===Cs||l===Ps;if(c||f){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Eh(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Eh(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function xv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,t,e,n){const s={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const b=d.array;v=d.version;for(let M=0,x=b.length;M<x;M+=3){const A=b[M+0],w=b[M+1],P=b[M+2];u.push(A,w,w,P,P,A)}}else if(m!==void 0){const b=m.array;v=m.version;for(let M=0,x=b.length/3-1;M<x;M+=3){const A=M+0,w=M+1,P=M+2;u.push(A,w,w,P,P,A)}}else return;const g=new(Su(u)?Tu:wu)(u,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function _v(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function f(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(u,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function yv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sv(i,t,e){const n=new WeakMap,s=new Qt;function r(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let y=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let A=o.attributes.position.count*x,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const P=new Float32Array(A*w*4*h),T=new bu(P,A,w,h);T.type=Un,T.needsUpdate=!0;const _=x*4;for(let U=0;U<h;U++){const D=p[U],N=b[U],k=M[U],V=A*w*4*U;for(let W=0;W<D.count;W++){const Y=W*_;m===!0&&(s.fromBufferAttribute(D,W),P[V+Y+0]=s.x,P[V+Y+1]=s.y,P[V+Y+2]=s.z,P[V+Y+3]=0),v===!0&&(s.fromBufferAttribute(N,W),P[V+Y+4]=s.x,P[V+Y+5]=s.y,P[V+Y+6]=s.z,P[V+Y+7]=0),g===!0&&(s.fromBufferAttribute(k,W),P[V+Y+8]=s.x,P[V+Y+9]=s.y,P[V+Y+10]=s.z,P[V+Y+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new ut(A,w)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function bv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Hu=new Ve,Ch=new Iu(1,1),Gu=new bu,Wu=new _p,qu=new ac,Ph=[],Uh=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Ih=new Float32Array(4);function Gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qa(i,t){let e=Uh[t];e===void 0&&(e=new Int32Array(t),Uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Av(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Rv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Pe(e,n))return;Ih.set(n),i.uniformMatrix2fv(this.addr,!1,Ih),Ue(e,n)}}function Cv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Pe(e,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),Ue(e,n)}}function Pv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Pe(e,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Ue(e,n)}}function Uv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Nv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Bv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=yu,r=Ch):r=Hu,e.setTexture2D(t||r,s)}function kv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wu,s)}function Vv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qu,s)}function Hv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gu,s)}function Gv(i){switch(i){case 5126:return Av;case 35664:return Ev;case 35665:return wv;case 35666:return Tv;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Uv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Iv;case 5125:return Nv;case 36294:return Fv;case 36295:return Ov;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Wv(i,t){i.uniform1fv(this.addr,t)}function qv(i,t){const e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Xv(i,t){const e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function jv(i,t){const e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function Kv(i,t){const e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yv(i,t){const e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jv(i,t){const e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zv(i,t){i.uniform1iv(this.addr,t)}function Qv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function tx(i,t){i.uniform4iv(this.addr,t)}function ex(i,t){i.uniform1uiv(this.addr,t)}function nx(i,t){i.uniform2uiv(this.addr,t)}function ix(i,t){i.uniform3uiv(this.addr,t)}function sx(i,t){i.uniform4uiv(this.addr,t)}function rx(i,t,e){const n=this.cache,s=t.length,r=qa(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Hu,r[a])}function ax(i,t,e){const n=this.cache,s=t.length,r=qa(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wu,r[a])}function ox(i,t,e){const n=this.cache,s=t.length,r=qa(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||qu,r[a])}function lx(i,t,e){const n=this.cache,s=t.length,r=qa(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gu,r[a])}function cx(i){switch(i){case 5126:return Wv;case 35664:return qv;case 35665:return Xv;case 35666:return jv;case 35674:return Kv;case 35675:return Yv;case 35676:return Jv;case 5124:case 35670:return Zv;case 35667:case 35671:return Qv;case 35668:case 35672:return $v;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}class hx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gv(e.type)}}class ux{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cx(e.type)}}class fx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function Nh(i,t){i.seq.push(t),i.map[t.id]=t}function dx(i,t,e){const n=i.name,s=n.length;for(ko.lastIndex=0;;){const r=ko.exec(n),a=ko.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nh(e,c===void 0?new hx(o,i,t):new ux(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new fx(o),Nh(e,h)),e=h}}}class ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);dx(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Fh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const px=37297;let mx=0;function gx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Oh=new Ht;function vx(i){te._getMatrix(Oh,te.workingColorSpace,i);const t=`mat3( ${Oh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+gx(i.getShaderSource(t),o)}else return r}function xx(i,t){const e=vx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mx(i,t){let e;switch(t){case Dd:e="Linear";break;case fu:e="Reinhard";break;case Id:e="Cineon";break;case Nd:e="ACESFilmic";break;case Od:e="AgX";break;case zd:e="Neutral";break;case Fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const la=new R;function _x(){te.getLuminanceCoefficients(la);const i=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Sx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function cr(i){return i!==""}function Bh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(Ax,wx)}const Ex=new Map;function wx(i,t){let e=qt[t];if(e===void 0){const n=Ex.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}const Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(Tx,Rx)}function Rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Cx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Px(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ux(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function Lx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oa:t="ENVMAP_BLENDING_MULTIPLY";break;case Ld:t="ENVMAP_BLENDING_MIX";break;case za:t="ENVMAP_BLENDING_ADD";break}return t}function Dx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ix(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Cx(e),c=Px(e),f=Ux(e),h=Lx(e),u=Dx(e),d=yx(e),m=Sx(r),v=s.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(g=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?qt.tonemapping_pars_fragment:"",e.toneMapping!==_i?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,xx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=Il(a),a=Bh(a,e),a=kh(a,e),o=Il(o),o=Bh(o,e),o=kh(o,e),a=Vh(a),o=Vh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+g+a,x=b+p+o,A=Fh(s,s.VERTEX_SHADER,M),w=Fh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(U){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(A)||"",k=s.getShaderInfoLog(w)||"",V=D.trim(),W=N.trim(),Y=k.trim();let B=!0,et=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,w);else{const st=zh(s,A,"vertex"),ft=zh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+st+`
`+ft)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||Y==="")&&(et=!1);et&&(U.diagnostics={runnable:B,programLog:V,vertexShader:{log:W,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(A),s.deleteShader(w),T=new ma(s,v),_=bx(s,v)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,px)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let Nx=0;class Fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ox(t),e.set(t,n)),n}}class Ox{constructor(t){this.id=Nx++,this.code=t,this.usedTimes=0}}function zx(i,t,e,n,s,r,a){const o=new Au,l=new Fx,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,y,U,D,N){const k=D.fog,V=N.geometry,W=_.isMeshStandardMaterial?D.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||W),B=Y&&Y.mapping===Ba?Y.image.height:null,et=m[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const st=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=st!==void 0?st.length:0;let wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let kt,Ot,zt,j;if(et){const ee=kn[et];kt=ee.vertexShader,Ot=ee.fragmentShader}else kt=_.vertexShader,Ot=_.fragmentShader,l.update(_),zt=l.getVertexShaderID(_),j=l.getFragmentShaderID(_);const J=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Pt=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,Kt=!!_.map,we=!!_.matcap,L=!!Y,pe=!!_.aoMap,Bt=!!_.lightMap,Lt=!!_.bumpMap,xt=!!_.normalMap,me=!!_.displacementMap,Mt=!!_.emissiveMap,Wt=!!_.metalnessMap,Le=!!_.roughnessMap,be=_.anisotropy>0,C=_.clearcoat>0,S=_.dispersion>0,z=_.iridescence>0,K=_.sheen>0,Q=_.transmission>0,q=be&&!!_.anisotropyMap,At=C&&!!_.clearcoatMap,rt=C&&!!_.clearcoatNormalMap,yt=C&&!!_.clearcoatRoughnessMap,St=z&&!!_.iridescenceMap,nt=z&&!!_.iridescenceThicknessMap,ht=K&&!!_.sheenColorMap,Ut=K&&!!_.sheenRoughnessMap,bt=!!_.specularMap,lt=!!_.specularColorMap,Vt=!!_.specularIntensityMap,I=Q&&!!_.transmissionMap,it=Q&&!!_.thicknessMap,at=!!_.gradientMap,mt=!!_.alphaMap,$=_.alphaTest>0,Z=!!_.alphaHash,vt=!!_.extensions;let It=_i;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(It=i.toneMapping);const le={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:Ot,defines:_.defines,customVertexShaderID:zt,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&N.instanceColor!==null,instancingMorph:Pt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ls,alphaToCoverage:!!_.alphaToCoverage,map:Kt,matcap:we,envMap:L,envMapMode:L&&Y.mapping,envMapCubeUVHeight:B,aoMap:pe,lightMap:Bt,bumpMap:Lt,normalMap:xt,displacementMap:u&&me,emissiveMap:Mt,normalMapObjectSpace:xt&&_.normalMapType===Gd,normalMapTangentSpace:xt&&_.normalMapType===ka,metalnessMap:Wt,roughnessMap:Le,anisotropy:be,anisotropyMap:q,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:rt,clearcoatRoughnessMap:yt,dispersion:S,iridescence:z,iridescenceMap:St,iridescenceThicknessMap:nt,sheen:K,sheenColorMap:ht,sheenRoughnessMap:Ut,specularMap:bt,specularColorMap:lt,specularIntensityMap:Vt,transmission:Q,transmissionMap:I,thicknessMap:it,gradientMap:at,opaque:_.transparent===!1&&_.blending===qi&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:$,alphaHash:Z,combine:_.combine,mapUv:Kt&&v(_.map.channel),aoMapUv:pe&&v(_.aoMap.channel),lightMapUv:Bt&&v(_.lightMap.channel),bumpMapUv:Lt&&v(_.bumpMap.channel),normalMapUv:xt&&v(_.normalMap.channel),displacementMapUv:me&&v(_.displacementMap.channel),emissiveMapUv:Mt&&v(_.emissiveMap.channel),metalnessMapUv:Wt&&v(_.metalnessMap.channel),roughnessMapUv:Le&&v(_.roughnessMap.channel),anisotropyMapUv:q&&v(_.anisotropyMap.channel),clearcoatMapUv:At&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(_.sheenRoughnessMap.channel),specularMapUv:bt&&v(_.specularMap.channel),specularColorMapUv:lt&&v(_.specularColorMap.channel),specularIntensityMapUv:Vt&&v(_.specularIntensityMap.channel),transmissionMapUv:I&&v(_.transmissionMap.channel),thicknessMapUv:it&&v(_.thicknessMap.channel),alphaMapUv:mt&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xt||be),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Kt||mt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:Kt&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===re,decodeVideoTextureEmissive:Mt&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$e,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:vt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&_.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function p(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)y.push(U),y.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(b(y,_),M(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function b(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){const y=m[_.type];let U;if(y){const D=kn[y];U=Cu.clone(D.uniforms)}else U=_.uniforms;return U}function A(_,y){let U;for(let D=0,N=f.length;D<N;D++){const k=f[D];if(k.cacheKey===y){U=k,++U.usedTimes;break}}return U===void 0&&(U=new Ix(i,y,_,r),f.push(U)),U}function w(_){if(--_.usedTimes===0){const y=f.indexOf(_);f[y]=f[f.length-1],f.pop(),_.destroy()}}function P(_){l.remove(_)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:P,programs:f,dispose:T}}function Bx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,u,d,m,v,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function o(h,u,d,m,v,g){const p=a(h,u,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,u,d,m,v,g){const p=a(h,u,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||kx),n.length>1&&n.sort(u||Gh),s.length>1&&s.sort(u||Gh)}function f(){for(let h=t,u=i.length;h<u;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function Vx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Wh,i.set(n,[a])):s>=r.length?(a=new Wh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Rt};break;case"SpotLight":e={position:new R,direction:new R,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Gx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Wx=0;function qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xx(i){const t=new Hx,e=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,r=new jt,a=new jt;function o(c){let f=0,h=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,b=0,M=0,x=0,A=0,w=0,P=0;c.sort(qx);for(let _=0,y=c.length;_<y;_++){const U=c[_],D=U.color,N=U.intensity,k=U.distance,V=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=D.r*N,h+=D.g*N,u+=D.b*N;else if(U.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(U.sh.coefficients[W],N);P++}else if(U.isDirectionalLight){const W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Y=U.shadow,B=e.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=U.shadow.matrix,b++}n.directional[d]=W,d++}else if(U.isSpotLight){const W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(D).multiplyScalar(N),W.distance=k,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[v]=W;const Y=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,Y.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[v]=Y.matrix,U.castShadow){const B=e.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=V,x++}v++}else if(U.isRectAreaLight){const W=t.get(U);W.color.copy(D).multiplyScalar(N),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=W,g++}else if(U.isPointLight){const W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){const Y=U.shadow,B=e.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=U.shadow.matrix,M++}n.point[m]=W,m++}else if(U.isHemisphereLight){const W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(N),W.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==b||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==A||T.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,T.directionalLength=d,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=b,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=A,T.numLightProbes=P,n.version=Wx++)}function l(c,f){let h=0,u=0,d=0,m=0,v=0;const g=f.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(M.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function qh(i){const t=new Xx(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function jx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new qh(i),t.set(s,[o])):r>=a.length?(o=new qh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function Jx(i,t,e){let n=new oc;const s=new ut,r=new ut,a=new Qt,o=new p0({depthPacking:Hd}),l=new m0,c={},f=e.maxTextureSize,h={[si]:sn,[sn]:si,[$e]:$e},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Kx,fragmentShader:Yx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new Re;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new de(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hu;let p=this.type;this.render=function(w,P,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const _=i.getRenderTarget(),y=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=p!==Qn&&this.type===Qn,k=p===Qn&&this.type!==Qn;for(let V=0,W=w.length;V<W;V++){const Y=w[V],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const et=B.getFrameExtents();if(s.multiply(et),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/et.x),s.x=r.x*et.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/et.y),s.y=r.y*et.y,B.mapSize.y=r.y)),B.map===null||N===!0||k===!0){const ft=this.type!==Qn?{minFilter:pn,magFilter:pn}:{};B.map!==null&&B.map.dispose(),B.map=new Ei(s.x,s.y,ft),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const st=B.getViewportCount();for(let ft=0;ft<st;ft++){const wt=B.getViewport(ft);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),D.viewport(a),B.updateMatrices(Y,ft),n=B.getFrustum(),x(P,T,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===Qn&&b(B,T),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,y,U)};function b(w,P){const T=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ei(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,T,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,T,d,v,null)}function M(w,P,T,_){let y=null;const U=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)y=U;else if(y=T.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const D=y.uuid,N=P.uuid;let k=c[D];k===void 0&&(k={},c[D]=k);let V=k[N];V===void 0&&(V=y.clone(),k[N]=V,P.addEventListener("dispose",A)),y=V}if(y.visible=P.visible,y.wireframe=P.wireframe,_===Qn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:h[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=i.properties.get(y);D.light=T}return y}function x(w,P,T,_,y){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Qn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const N=t.update(w),k=w.material;if(Array.isArray(k)){const V=N.groups;for(let W=0,Y=V.length;W<Y;W++){const B=V[W],et=k[B.materialIndex];if(et&&et.visible){const st=M(w,et,_,y);w.onBeforeShadow(i,w,P,T,N,st,B),i.renderBufferDirect(T,null,N,st,w,B),w.onAfterShadow(i,w,P,T,N,st,B)}}}else if(k.visible){const V=M(w,k,_,y);w.onBeforeShadow(i,w,P,T,N,V,null),i.renderBufferDirect(T,null,N,V,w,null),w.onAfterShadow(i,w,P,T,N,V,null)}}const D=w.children;for(let N=0,k=D.length;N<k;N++)x(D[N],P,T,_,y)}function A(w){w.target.removeEventListener("dispose",A);for(const T in c){const _=c[T],y=w.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const Zx={[Jo]:Zo,[Qo]:el,[$o]:nl,[Rs]:tl,[Zo]:Jo,[el]:Qo,[nl]:$o,[tl]:Rs};function Qx(i,t){function e(){let I=!1;const it=new Qt;let at=null;const mt=new Qt(0,0,0,0);return{setMask:function($){at!==$&&!I&&(i.colorMask($,$,$,$),at=$)},setLocked:function($){I=$},setClear:function($,Z,vt,It,le){le===!0&&($*=It,Z*=It,vt*=It),it.set($,Z,vt,It),mt.equals(it)===!1&&(i.clearColor($,Z,vt,It),mt.copy(it))},reset:function(){I=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let I=!1,it=!1,at=null,mt=null,$=null;return{setReversed:function(Z){if(it!==Z){const vt=t.get("EXT_clip_control");Z?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),it=Z;const It=$;$=null,this.setClear(It)}},getReversed:function(){return it},setTest:function(Z){Z?J(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Z){at!==Z&&!I&&(i.depthMask(Z),at=Z)},setFunc:function(Z){if(it&&(Z=Zx[Z]),mt!==Z){switch(Z){case Jo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Z}},setLocked:function(Z){I=Z},setClear:function(Z){$!==Z&&(it&&(Z=1-Z),i.clearDepth(Z),$=Z)},reset:function(){I=!1,at=null,mt=null,$=null,it=!1}}}function s(){let I=!1,it=null,at=null,mt=null,$=null,Z=null,vt=null,It=null,le=null;return{setTest:function(ee){I||(ee?J(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ee){it!==ee&&!I&&(i.stencilMask(ee),it=ee)},setFunc:function(ee,Xn,On){(at!==ee||mt!==Xn||$!==On)&&(i.stencilFunc(ee,Xn,On),at=ee,mt=Xn,$=On)},setOp:function(ee,Xn,On){(Z!==ee||vt!==Xn||It!==On)&&(i.stencilOp(ee,Xn,On),Z=ee,vt=Xn,It=On)},setLocked:function(ee){I=ee},setClear:function(ee){le!==ee&&(i.clearStencil(ee),le=ee)},reset:function(){I=!1,it=null,at=null,mt=null,$=null,Z=null,vt=null,It=null,le=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,M=null,x=null,A=null,w=null,P=new Rt(0,0,0),T=0,_=!1,y=null,U=null,D=null,N=null,k=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=Y>=2);let et=null,st={};const ft=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),kt=new Qt().fromArray(ft),Ot=new Qt().fromArray(wt);function zt(I,it,at,mt){const $=new Uint8Array(4),Z=i.createTexture();i.bindTexture(I,Z),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<at;vt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(it+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return Z}const j={};j[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Rs),Lt(!1),xt(Ic),J(i.CULL_FACE),pe(Mi);function J(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function dt(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function Pt(I,it){return h[I]!==it?(i.bindFramebuffer(I,it),h[I]=it,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=it),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=it),!0):!1}function _t(I,it){let at=d,mt=!1;if(I){at=u.get(it),at===void 0&&(at=[],u.set(it,at));const $=I.textures;if(at.length!==$.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,vt=$.length;Z<vt;Z++)at[Z]=i.COLOR_ATTACHMENT0+Z;at.length=$.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function Kt(I){return m!==I?(i.useProgram(I),m=I,!0):!1}const we={[Vi]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};we[vd]=i.MIN,we[xd]=i.MAX;const L={[Md]:i.ZERO,[_d]:i.ONE,[yd]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[bd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(I,it,at,mt,$,Z,vt,It,le,ee){if(I===Mi){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),I!==pd){if(I!==g||ee!==_){if((p!==Vi||x!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,x=Vi),ee)switch(I){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,M=null,A=null,w=null,P.set(0,0,0),T=0,g=I,_=ee}return}$=$||it,Z=Z||at,vt=vt||mt,(it!==p||$!==x)&&(i.blendEquationSeparate(we[it],we[$]),p=it,x=$),(at!==b||mt!==M||Z!==A||vt!==w)&&(i.blendFuncSeparate(L[at],L[mt],L[Z],L[vt]),b=at,M=mt,A=Z,w=vt),(It.equals(P)===!1||le!==T)&&(i.blendColor(It.r,It.g,It.b,le),P.copy(It),T=le),g=I,_=!1}function Bt(I,it){I.side===$e?dt(i.CULL_FACE):J(i.CULL_FACE);let at=I.side===sn;it&&(at=!at),Lt(at),I.blending===qi&&I.transparent===!1?pe(Mi):pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const mt=I.stencilWrite;o.setTest(mt),mt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function xt(I){I!==fd?(J(i.CULL_FACE),I!==U&&(I===Ic?i.cullFace(i.BACK):I===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),U=I}function me(I){I!==D&&(W&&i.lineWidth(I),D=I)}function Mt(I,it,at){I?(J(i.POLYGON_OFFSET_FILL),(N!==it||k!==at)&&(i.polygonOffset(it,at),N=it,k=at)):dt(i.POLYGON_OFFSET_FILL)}function Wt(I){I?J(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Le(I){I===void 0&&(I=i.TEXTURE0+V-1),et!==I&&(i.activeTexture(I),et=I)}function be(I,it,at){at===void 0&&(et===null?at=i.TEXTURE0+V-1:at=et);let mt=st[at];mt===void 0&&(mt={type:void 0,texture:void 0},st[at]=mt),(mt.type!==I||mt.texture!==it)&&(et!==at&&(i.activeTexture(at),et=at),i.bindTexture(I,it||j[I]),mt.type=I,mt.texture=it)}function C(){const I=st[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(I){kt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),kt.copy(I))}function Ut(I){Ot.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Ot.copy(I))}function bt(I,it){let at=c.get(it);at===void 0&&(at=new WeakMap,c.set(it,at));let mt=at.get(I);mt===void 0&&(mt=i.getUniformBlockIndex(it,I.name),at.set(I,mt))}function lt(I,it){const mt=c.get(it).get(I);l.get(it)!==mt&&(i.uniformBlockBinding(it,mt,I.__bindingPointIndex),l.set(it,mt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},et=null,st={},h={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,M=null,x=null,A=null,w=null,P=new Rt(0,0,0),T=0,_=!1,y=null,U=null,D=null,N=null,k=null,kt.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:dt,bindFramebuffer:Pt,drawBuffers:_t,useProgram:Kt,setBlending:pe,setMaterial:Bt,setFlipSided:Lt,setCullFace:xt,setLineWidth:me,setPolygonOffset:Mt,setScissorTest:Wt,activeTexture:Le,bindTexture:be,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:St,texImage3D:nt,updateUBOMapping:bt,uniformBlockBinding:lt,texStorage2D:rt,texStorage3D:yt,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:At,scissor:ht,viewport:Ut,reset:Vt}}function $x(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return d?new OffscreenCanvas(C,S):yr("canvas")}function v(C,S,z){let K=1;const Q=be(C);if((Q.width>z||Q.height>z)&&(K=z/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(K*Q.width),At=Math.floor(K*Q.height);h===void 0&&(h=m(q,At));const rt=S?m(q,At):h;return rt.width=q,rt.height=At,rt.getContext("2d").drawImage(C,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+At+")."),rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,S,z,K,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=S;if(S===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),S===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),S===i.RGBA){const At=Q?ya:te.getTransfer(K);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=At===re?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(C,S){let z;return C?S===null||S===Ji||S===xr?z=i.DEPTH24_STENCIL8:S===Un?z=i.DEPTH32F_STENCIL8:S===vr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ji||S===xr?z=i.DEPTH_COMPONENT24:S===Un?z=i.DEPTH_COMPONENT32F:S===vr&&(z=i.DEPTH_COMPONENT16),z}function A(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){const S=C.target;S.removeEventListener("dispose",w),T(S),S.isVideoTexture&&f.delete(S)}function P(C){const S=C.target;S.removeEventListener("dispose",P),y(S)}function T(C){const S=n.get(C);if(S.__webglInit===void 0)return;const z=C.source,K=u.get(z);if(K){const Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(C),Object.keys(K).length===0&&u.delete(z)}n.remove(C)}function _(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const z=C.source,K=u.get(z);delete K[S.__cacheKey],a.memory.textures--}function y(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=C.textures;for(let K=0,Q=z.length;K<Q;K++){const q=n.get(z[K]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(C)}let U=0;function D(){U=0}function N(){const C=U;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),U+=1,C}function k(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){const z=n.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,C,S);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function W(C,S){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){j(z,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Y(C,S){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){j(z,C,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function B(C,S){const z=n.get(C);if(C.version>0&&z.__version!==C.version){J(z,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const et={[Us]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},st={[pn]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},ft={[Wd]:i.NEVER,[Jd]:i.ALWAYS,[qd]:i.LESS,[yu]:i.LEQUAL,[Xd]:i.EQUAL,[Yd]:i.GEQUAL,[jd]:i.GREATER,[Kd]:i.NOTEQUAL};function wt(C,S){if(S.type===Un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===eo||S.magFilter===Ir||S.magFilter===Vn||S.minFilter===fn||S.minFilter===eo||S.minFilter===Ir||S.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,et[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,st[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,st[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==Ir&&S.minFilter!==Vn||S.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function kt(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",w));const K=S.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const q=k(S);if(q!==C.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[q].usedTimes++;const At=Q[C.__cacheKey];At!==void 0&&(Q[C.__cacheKey].usedTimes--,At.usedTimes===0&&_(S)),C.__cacheKey=q,C.__webglTexture=Q[q].texture}return z}function Ot(C,S,z){return Math.floor(Math.floor(C/z)/S)}function zt(C,S,z,K){const q=C.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,K,S.data);else{q.sort((nt,ht)=>nt.start-ht.start);let At=0;for(let nt=1;nt<q.length;nt++){const ht=q[At],Ut=q[nt],bt=ht.start+ht.count,lt=Ot(Ut.start,S.width,4),Vt=Ot(ht.start,S.width,4);Ut.start<=bt+1&&lt===Vt&&Ot(Ut.start+Ut.count-1,S.width,4)===lt?ht.count=Math.max(ht.count,Ut.start+Ut.count-ht.start):(++At,q[At]=Ut)}q.length=At+1;const rt=i.getParameter(i.UNPACK_ROW_LENGTH),yt=i.getParameter(i.UNPACK_SKIP_PIXELS),St=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let nt=0,ht=q.length;nt<ht;nt++){const Ut=q[nt],bt=Math.floor(Ut.start/4),lt=Math.ceil(Ut.count/4),Vt=bt%S.width,I=Math.floor(bt/S.width),it=lt,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,Vt,I,it,at,z,K,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function j(C,S,z){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);const Q=kt(C,S),q=S.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+z);const At=n.get(q);if(q.version!==At.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);const rt=te.getPrimaries(te.workingColorSpace),yt=S.colorSpace===vi?null:te.getPrimaries(S.colorSpace),St=S.colorSpace===vi||rt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=v(S.image,!1,s.maxTextureSize);nt=Le(S,nt);const ht=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type);let bt=M(S.internalFormat,ht,Ut,S.colorSpace,S.isVideoTexture);wt(K,S);let lt;const Vt=S.mipmaps,I=S.isVideoTexture!==!0,it=At.__version===void 0||Q===!0,at=q.dataReady,mt=A(S,nt);if(S.isDepthTexture)bt=x(S.format===_r,S.type),it&&(I?e.texStorage2D(i.TEXTURE_2D,1,bt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,ht,Ut,null));else if(S.isDataTexture)if(Vt.length>0){I&&it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Vt[0].width,Vt[0].height);for(let $=0,Z=Vt.length;$<Z;$++)lt=Vt[$],I?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,lt.width,lt.height,ht,Ut,lt.data):e.texImage2D(i.TEXTURE_2D,$,bt,lt.width,lt.height,0,ht,Ut,lt.data);S.generateMipmaps=!1}else I?(it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,nt.width,nt.height),at&&zt(S,nt,ht,Ut)):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,ht,Ut,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){I&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,Vt[0].width,Vt[0].height,nt.depth);for(let $=0,Z=Vt.length;$<Z;$++)if(lt=Vt[$],S.format!==dn)if(ht!==null)if(I){if(at)if(S.layerUpdates.size>0){const vt=yh(lt.width,lt.height,S.format,S.type);for(const It of S.layerUpdates){const le=lt.data.subarray(It*vt/lt.data.BYTES_PER_ELEMENT,(It+1)*vt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,It,lt.width,lt.height,1,ht,le)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,lt.width,lt.height,nt.depth,ht,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,bt,lt.width,lt.height,nt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,lt.width,lt.height,nt.depth,ht,Ut,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,bt,lt.width,lt.height,nt.depth,0,ht,Ut,lt.data)}else{I&&it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Vt[0].width,Vt[0].height);for(let $=0,Z=Vt.length;$<Z;$++)lt=Vt[$],S.format!==dn?ht!==null?I?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,lt.width,lt.height,ht,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,bt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,lt.width,lt.height,ht,Ut,lt.data):e.texImage2D(i.TEXTURE_2D,$,bt,lt.width,lt.height,0,ht,Ut,lt.data)}else if(S.isDataArrayTexture)if(I){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,nt.width,nt.height,nt.depth),at)if(S.layerUpdates.size>0){const $=yh(nt.width,nt.height,S.format,S.type);for(const Z of S.layerUpdates){const vt=nt.data.subarray(Z*$/nt.data.BYTES_PER_ELEMENT,(Z+1)*$/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,nt.width,nt.height,1,ht,Ut,vt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,nt.width,nt.height,nt.depth,0,ht,Ut,nt.data);else if(S.isData3DTexture)I?(it&&e.texStorage3D(i.TEXTURE_3D,mt,bt,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,nt.width,nt.height,nt.depth,0,ht,Ut,nt.data);else if(S.isFramebufferTexture){if(it)if(I)e.texStorage2D(i.TEXTURE_2D,mt,bt,nt.width,nt.height);else{let $=nt.width,Z=nt.height;for(let vt=0;vt<mt;vt++)e.texImage2D(i.TEXTURE_2D,vt,bt,$,Z,0,ht,Ut,null),$>>=1,Z>>=1}}else if(Vt.length>0){if(I&&it){const $=be(Vt[0]);e.texStorage2D(i.TEXTURE_2D,mt,bt,$.width,$.height)}for(let $=0,Z=Vt.length;$<Z;$++)lt=Vt[$],I?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ht,Ut,lt):e.texImage2D(i.TEXTURE_2D,$,bt,ht,Ut,lt);S.generateMipmaps=!1}else if(I){if(it){const $=be(nt);e.texStorage2D(i.TEXTURE_2D,mt,bt,$.width,$.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,bt,ht,Ut,nt);g(S)&&p(K),At.__version=q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function J(C,S,z){if(S.image.length!==6)return;const K=kt(C,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);const q=n.get(Q);if(Q.version!==q.__version||K===!0){e.activeTexture(i.TEXTURE0+z);const At=te.getPrimaries(te.workingColorSpace),rt=S.colorSpace===vi?null:te.getPrimaries(S.colorSpace),yt=S.colorSpace===vi||At===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const St=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let Z=0;Z<6;Z++)!St&&!nt?ht[Z]=v(S.image[Z],!0,s.maxCubemapSize):ht[Z]=nt?S.image[Z].image:S.image[Z],ht[Z]=Le(S,ht[Z]);const Ut=ht[0],bt=r.convert(S.format,S.colorSpace),lt=r.convert(S.type),Vt=M(S.internalFormat,bt,lt,S.colorSpace),I=S.isVideoTexture!==!0,it=q.__version===void 0||K===!0,at=Q.dataReady;let mt=A(S,Ut);wt(i.TEXTURE_CUBE_MAP,S);let $;if(St){I&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Vt,Ut.width,Ut.height);for(let Z=0;Z<6;Z++){$=ht[Z].mipmaps;for(let vt=0;vt<$.length;vt++){const It=$[vt];S.format!==dn?bt!==null?I?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,0,0,It.width,It.height,bt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,Vt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,0,0,It.width,It.height,bt,lt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,Vt,It.width,It.height,0,bt,lt,It.data)}}}else{if($=S.mipmaps,I&&it){$.length>0&&mt++;const Z=be(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Vt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(nt){I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ht[Z].width,ht[Z].height,bt,lt,ht[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,ht[Z].width,ht[Z].height,0,bt,lt,ht[Z].data);for(let vt=0;vt<$.length;vt++){const le=$[vt].image[Z].image;I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,0,0,le.width,le.height,bt,lt,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,Vt,le.width,le.height,0,bt,lt,le.data)}}else{I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,bt,lt,ht[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,bt,lt,ht[Z]);for(let vt=0;vt<$.length;vt++){const It=$[vt];I?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,0,0,bt,lt,It.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,Vt,bt,lt,It.image[Z])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),q.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function dt(C,S,z,K,Q,q){const At=r.convert(z.format,z.colorSpace),rt=r.convert(z.type),yt=M(z.internalFormat,At,rt,z.colorSpace),St=n.get(S),nt=n.get(z);if(nt.__renderTarget=S,!St.__hasExternalTextures){const ht=Math.max(1,S.width>>q),Ut=Math.max(1,S.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,yt,ht,Ut,S.depth,0,At,rt,null):e.texImage2D(Q,q,yt,ht,Ut,0,At,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,nt.__webglTexture,0,me(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,nt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,q=x(S.stencilBuffer,Q),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=me(S);Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,q,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{const K=S.textures;for(let Q=0;Q<K.length;Q++){const q=K[Q],At=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),yt=M(q.internalFormat,At,rt,q.colorSpace),St=me(S);z&&Mt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,yt,S.width,S.height):Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const Q=K.__webglTexture,q=me(S);if(S.depthTexture.format===Mr)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===_r)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Kt(C){const S=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?_t(S.__webglFramebuffer[0],C):_t(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),Pt(S.__webglDepthbuffer[K],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Pt(S.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(C,S,z){const K=n.get(C);S!==void 0&&dt(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Kt(C)}function L(C){const S=C.texture,z=n.get(C),K=n.get(S);C.addEventListener("dispose",P);const Q=C.textures,q=C.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),q){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)z.__webglFramebuffer[rt][yt]=i.createFramebuffer()}else z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)z.__webglFramebuffer[rt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(At)for(let rt=0,yt=Q.length;rt<yt;rt++){const St=n.get(Q[rt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){const yt=Q[rt];z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);const St=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),ht=M(yt.internalFormat,St,nt,yt.colorSpace,C.isXRRenderTarget===!0),Ut=me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ht,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),wt(i.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)dt(z.__webglFramebuffer[rt][yt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt);else dt(z.__webglFramebuffer[rt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let rt=0,yt=Q.length;rt<yt;rt++){const St=Q[rt],nt=n.get(St);let ht=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,nt.__webglTexture),wt(ht,St),dt(z.__webglFramebuffer,C,St,i.COLOR_ATTACHMENT0+rt,ht,0),g(St)&&p(ht)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,K.__webglTexture),wt(rt,S),S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)dt(z.__webglFramebuffer[yt],C,S,i.COLOR_ATTACHMENT0,rt,yt);else dt(z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,rt,0);g(S)&&p(rt),e.unbindTexture()}C.depthBuffer&&Kt(C)}function pe(C){const S=C.textures;for(let z=0,K=S.length;z<K;z++){const Q=S[z];if(g(Q)){const q=b(C),At=n.get(Q).__webglTexture;e.bindTexture(q,At),p(q),e.unbindTexture()}}}const Bt=[],Lt=[];function xt(C){if(C.samples>0){if(Mt(C)===!1){const S=C.textures,z=C.width,K=C.height;let Q=i.COLOR_BUFFER_BIT;const q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),rt=S.length>1;if(rt)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const yt=C.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<S.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const nt=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,Q,i.NEAREST),l===!0&&(Bt.length=0,Lt.length=0,Bt.push(i.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Bt.push(q),Lt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const nt=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(C){const S=a.render.frame;f.get(C)!==S&&(f.set(C,S),C.update())}function Le(C,S){const z=C.colorSpace,K=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Ls&&z!==vi&&(te.getTransfer(z)===re?(K!==dn||Q!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=we,this.setupRenderTarget=L,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Mt}function t1(i,t){function e(n,s=vi){let r;const a=te.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===$i)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===dn)return i.RGBA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===_u)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===Ml||n===_l||n===yl||n===Sl||n===bl||n===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`;class i1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Nu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ri({vertexShader:e1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s1 extends ks{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new i1,p={},b=e.getContextAttributes();let M=null,x=null;const A=[],w=[],P=new ut;let T=null;const _=new Qe;_.viewport=new Qt;const y=new Qe;y.viewport=new Qt;const U=[_,y],D=new A0;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=A[j];return J===void 0&&(J=new bo,A[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=A[j];return J===void 0&&(J=new bo,A[j]=J),J.getGripSpace()},this.getHand=function(j){let J=A[j];return J===void 0&&(J=new bo,A[j]=J),J.getHandSpace()};function V(j){const J=w.indexOf(j.inputSource);if(J===-1)return;const dt=A[J];dt!==void 0&&(dt.update(j.inputSource,j.frame,c||a),dt.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<A.length;j++){const J=w[j];J!==null&&(w[j]=null,A[j].disconnect(J))}N=null,k=null,g.reset();for(const j in p)delete p[j];t.setRenderTarget(M),d=null,u=null,h=null,s=null,x=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Pt=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=b.stencil?_r:Mr,Pt=b.stencil?xr:Ji);const Kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Ei(u.textureWidth,u.textureHeight,{format:dn,type:In,depthTexture:new Iu(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const dt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ei(d.framebufferWidth,d.framebufferHeight,{format:dn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(j){for(let J=0;J<j.removed.length;J++){const dt=j.removed[J],Pt=w.indexOf(dt);Pt>=0&&(w[Pt]=null,A[Pt].disconnect(dt))}for(let J=0;J<j.added.length;J++){const dt=j.added[J];let Pt=w.indexOf(dt);if(Pt===-1){for(let Kt=0;Kt<A.length;Kt++)if(Kt>=w.length){w.push(dt),Pt=Kt;break}else if(w[Kt]===null){w[Kt]=dt,Pt=Kt;break}if(Pt===-1)break}const _t=A[Pt];_t&&_t.connect(dt)}}const B=new R,et=new R;function st(j,J,dt){B.setFromMatrixPosition(J.matrixWorld),et.setFromMatrixPosition(dt.matrixWorld);const Pt=B.distanceTo(et),_t=J.projectionMatrix.elements,Kt=dt.projectionMatrix.elements,we=_t[14]/(_t[10]-1),L=_t[14]/(_t[10]+1),pe=(_t[9]+1)/_t[5],Bt=(_t[9]-1)/_t[5],Lt=(_t[8]-1)/_t[0],xt=(Kt[8]+1)/Kt[0],me=we*Lt,Mt=we*xt,Wt=Pt/(-Lt+xt),Le=Wt*-Lt;if(J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Le),j.translateZ(Wt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),_t[10]===-1)j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const be=we+Wt,C=L+Wt,S=me-Le,z=Mt+(Pt-Le),K=pe*L/C*be,Q=Bt*L/C*be;j.projectionMatrix.makePerspective(S,z,K,Q,be,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ft(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let J=j.near,dt=j.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),D.near=y.near=_.near=J,D.far=y.far=_.far=dt,(N!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,k=D.far),D.layers.mask=j.layers.mask|6,_.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;const Pt=j.parent,_t=D.cameras;ft(D,Pt);for(let Kt=0;Kt<_t.length;Kt++)ft(_t[Kt],Pt);_t.length===2?st(D,_,y):D.projectionMatrix.copy(_.projectionMatrix),wt(j,D,Pt)};function wt(j,J,dt){dt===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ds*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let kt=null;function Ot(j,J){if(f=J.getViewerPose(c||a),m=J,f!==null){const dt=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Pt=!1;dt.length!==D.cameras.length&&(D.cameras.length=0,Pt=!0);for(let L=0;L<dt.length;L++){const pe=dt[L];let Bt=null;if(d!==null)Bt=d.getViewport(pe);else{const xt=h.getViewSubImage(u,pe);Bt=xt.viewport,L===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let Lt=U[L];Lt===void 0&&(Lt=new Qe,Lt.layers.enable(L),Lt.viewport=new Qt,U[L]=Lt),Lt.matrix.fromArray(pe.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(pe.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),L===0&&(D.matrix.copy(Lt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pt===!0&&D.cameras.push(Lt)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const L=h.getDepthInformation(dt[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let L=0;L<dt.length;L++){const pe=dt[L].camera;if(pe){let Bt=p[pe];Bt||(Bt=new Nu,p[pe]=Bt);const Lt=h.getCameraImage(pe);Bt.sourceTexture=Lt}}}}for(let dt=0;dt<A.length;dt++){const Pt=w[dt],_t=A[dt];Pt!==null&&_t!==void 0&&_t.update(Pt,J,c||a)}kt&&kt(j,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const zt=new Vu;zt.setAnimationLoop(Ot),this.setAnimationLoop=function(j){kt=j},this.dispose=function(){}}}const Bi=new rn,r1=new jt;function a1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ru(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,x=b.envMapRotation;M&&(g.envMap.value=M,Bi.copy(x),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(Bi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o1(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(m(b),x=f(b),s[b.id]=x,b.addEventListener("dispose",g));const A=M.program;n.updateUBOMapping(b,A);const w=t.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function f(b){const M=h();b.__bindingPointIndex=M;const x=i.createBuffer(),A=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const M=s[b.id],x=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,P=x.length;w<P;w++){const T=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,y=T.length;_<y;_++){const U=T[_];if(d(U,w,_,A)===!0){const D=U.__offset,N=Array.isArray(U.value)?U.value:[U.value];let k=0;for(let V=0;V<N.length;V++){const W=N[V],Y=v(W);typeof W=="number"||typeof W=="boolean"?(U.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,D+k,U.__data)):W.isMatrix3?(U.__data[0]=W.elements[0],U.__data[1]=W.elements[1],U.__data[2]=W.elements[2],U.__data[3]=0,U.__data[4]=W.elements[3],U.__data[5]=W.elements[4],U.__data[6]=W.elements[5],U.__data[7]=0,U.__data[8]=W.elements[6],U.__data[9]=W.elements[7],U.__data[10]=W.elements[8],U.__data[11]=0):(W.toArray(U.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,x,A){const w=b.value,P=M+"_"+x;if(A[P]===void 0)return typeof w=="number"||typeof w=="boolean"?A[P]=w:A[P]=w.clone(),!0;{const T=A[P];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return A[P]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(b){const M=b.uniforms;let x=0;const A=16;for(let P=0,T=M.length;P<T;P++){const _=Array.isArray(M[P])?M[P]:[M[P]];for(let y=0,U=_.length;y<U;y++){const D=_[y],N=Array.isArray(D.value)?D.value:[D.value];for(let k=0,V=N.length;k<V;k++){const W=N[k],Y=v(W),B=x%A,et=B%Y.boundary,st=B+et;x+=et,st!==0&&A-st<Y.storage&&(x+=A-st),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=Y.storage}}}const w=x%A;return w>0&&(x+=A-w),b.__size=x,b.__cache={},this}function v(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){const M=b.target;M.removeEventListener("dispose",g);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class l1{constructor(t={}){const{canvas:e=dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=Ae;let w=0,P=0,T=null,_=-1,y=null;const U=new Qt,D=new Qt;let N=null;const k=new Rt(0);let V=0,W=e.width,Y=e.height,B=1,et=null,st=null;const ft=new Qt(0,0,W,Y),wt=new Qt(0,0,W,Y);let kt=!1;const Ot=new oc;let zt=!1,j=!1;const J=new jt,dt=new R,Pt=new Qt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function we(){return T===null?B:1}let L=n;function pe(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",$,!1),L===null){const F="webgl2";if(L=pe(F,E),L===null)throw pe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Bt,Lt,xt,me,Mt,Wt,Le,be,C,S,z,K,Q,q,At,rt,yt,St,nt,ht,Ut,bt,lt,Vt;function I(){Bt=new xv(L),Bt.init(),bt=new t1(L,Bt),Lt=new uv(L,Bt,t,bt),xt=new Qx(L,Bt),Lt.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),me=new yv(L),Mt=new Bx,Wt=new $x(L,Bt,xt,Mt,Lt,bt,me),Le=new dv(x),be=new vv(x),C=new T0(L),lt=new cv(L,C),S=new Mv(L,C,me,lt),z=new bv(L,S,C,me),nt=new Sv(L,Lt,Wt),rt=new fv(Mt),K=new zx(x,Le,be,Bt,Lt,lt,rt),Q=new a1(x,Mt),q=new Vx,At=new jx(Bt),St=new lv(x,Le,be,xt,z,d,l),yt=new Jx(x,z,Lt),Vt=new o1(L,me,Lt,xt),ht=new hv(L,Bt,me),Ut=new _v(L,Bt,me),me.programs=K.programs,x.capabilities=Lt,x.extensions=Bt,x.properties=Mt,x.renderLists=q,x.shadowMap=yt,x.state=xt,x.info=me}I();const it=new s1(x,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Bt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Bt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(W,Y,!1))},this.getSize=function(E){return E.set(W,Y)},this.setSize=function(E,F,H=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,Y=F,e.width=Math.floor(E*B),e.height=Math.floor(F*B),H===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(W*B,Y*B).floor()},this.setDrawingBufferSize=function(E,F,H){W=E,Y=F,B=H,e.width=Math.floor(E*H),e.height=Math.floor(F*H),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,F,H,G){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,F,H,G),xt.viewport(U.copy(ft).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(wt)},this.setScissor=function(E,F,H,G){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,F,H,G),xt.scissor(D.copy(wt).multiplyScalar(B).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(E){xt.setScissorTest(kt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,H=!0){let G=0;if(E){let O=!1;if(T!==null){const tt=T.texture.format;O=tt===nc||tt===ec||tt===tc}if(O){const tt=T.texture.type,ct=tt===In||tt===Ji||tt===vr||tt===xr||tt===Zl||tt===Ql,gt=St.getClearColor(),pt=St.getClearAlpha(),Ct=gt.r,Dt=gt.g,Et=gt.b;ct?(m[0]=Ct,m[1]=Dt,m[2]=Et,m[3]=pt,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=Ct,v[1]=Dt,v[2]=Et,v[3]=pt,L.clearBufferiv(L.COLOR,0,v))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",$,!1),St.dispose(),q.dispose(),At.dispose(),Mt.dispose(),Le.dispose(),be.dispose(),z.dispose(),lt.dispose(),Vt.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",On),it.removeEventListener("sessionend",Rc),Li.stop()};function at(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=me.autoReset,F=yt.enabled,H=yt.autoUpdate,G=yt.needsUpdate,O=yt.type;I(),me.autoReset=E,yt.enabled=F,yt.autoUpdate=H,yt.needsUpdate=G,yt.type=O}function $(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Z(E){const F=E.target;F.removeEventListener("dispose",Z),vt(F)}function vt(E){It(E),Mt.remove(E)}function It(E){const F=Mt.get(E).programs;F!==void 0&&(F.forEach(function(H){K.releaseProgram(H)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,H,G,O,tt){F===null&&(F=_t);const ct=O.isMesh&&O.matrixWorld.determinant()<0,gt=td(E,F,H,G,O);xt.setMaterial(G,ct);let pt=H.index,Ct=1;if(G.wireframe===!0){if(pt=S.getWireframeAttribute(H),pt===void 0)return;Ct=2}const Dt=H.drawRange,Et=H.attributes.position;let Yt=Dt.start*Ct,se=(Dt.start+Dt.count)*Ct;tt!==null&&(Yt=Math.max(Yt,tt.start*Ct),se=Math.min(se,(tt.start+tt.count)*Ct)),pt!==null?(Yt=Math.max(Yt,0),se=Math.min(se,pt.count)):Et!=null&&(Yt=Math.max(Yt,0),se=Math.min(se,Et.count));const Me=se-Yt;if(Me<0||Me===1/0)return;lt.setup(O,G,gt,H,pt);let he,oe=ht;if(pt!==null&&(he=C.get(pt),oe=Ut,oe.setIndex(he)),O.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*we()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(O.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),xt.setLineWidth(Tt*we()),O.isLineSegments?oe.setMode(L.LINES):O.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else O.isPoints?oe.setMode(L.POINTS):O.isSprite&&oe.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Tt=O._multiDrawStarts,ve=O._multiDrawCounts,$t=O._multiDrawCount,an=pt?C.get(pt).bytesPerElement:1,ts=Mt.get(G).currentProgram.getUniforms();for(let on=0;on<$t;on++)ts.setValue(L,"_gl_DrawID",on),oe.render(Tt[on]/an,ve[on])}else if(O.isInstancedMesh)oe.renderInstances(Yt,Me,O.count);else if(H.isInstancedBufferGeometry){const Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ve=Math.min(H.instanceCount,Tt);oe.renderInstances(Yt,Me,ve)}else oe.render(Yt,Me)};function le(E,F,H){E.transparent===!0&&E.side===$e&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,Dr(E,F,H),E.side=si,E.needsUpdate=!0,Dr(E,F,H),E.side=$e):Dr(E,F,H)}this.compile=function(E,F,H=null){H===null&&(H=E),p=At.get(H),p.init(F),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==H&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const tt=O.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){const gt=tt[ct];le(gt,H,O),G.add(gt)}else le(tt,H,O),G.add(tt)}),p=M.pop(),G},this.compileAsync=function(E,F,H=null){const G=this.compile(E,F,H);return new Promise(O=>{function tt(){if(G.forEach(function(ct){Mt.get(ct).currentProgram.isReady()&&G.delete(ct)}),G.size===0){O(E);return}setTimeout(tt,10)}Bt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ee=null;function Xn(E){ee&&ee(E)}function On(){Li.stop()}function Rc(){Li.start()}const Li=new Vu;Li.setAnimationLoop(Xn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){ee=E,it.setAnimationLoop(E),E===null?Li.stop():Li.start()},it.addEventListener("sessionstart",On),it.addEventListener("sessionend",Rc),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,T),p=At.get(E,M.length),p.init(F),M.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ot.setFromProjectionMatrix(J,Hn,F.reversedDepth),j=this.localClippingEnabled,zt=rt.init(this.clippingPlanes,j),g=q.get(E,b.length),g.init(),b.push(g),it.enabled===!0&&it.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&$a(tt,F,-1/0,x.sortObjects)}$a(E,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(et,st),Kt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Kt&&St.addToRenderList(g,E),this.info.render.frame++,zt===!0&&rt.beginShadows();const H=p.state.shadowsArray;yt.render(H,E,F),zt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const tt=F.cameras;if(O.length>0)for(let ct=0,gt=tt.length;ct<gt;ct++){const pt=tt[ct];Pc(G,O,E,pt)}Kt&&St.render(E);for(let ct=0,gt=tt.length;ct<gt;ct++){const pt=tt[ct];Cc(g,E,pt,pt.viewport)}}else O.length>0&&Pc(G,O,E,F),Kt&&St.render(E),Cc(g,E,F);T!==null&&P===0&&(Wt.updateMultisampleRenderTarget(T),Wt.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(x,E,F),lt.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],zt===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function $a(E,F,H,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ot.intersectsSprite(E)){G&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);const ct=z.update(E),gt=E.material;gt.visible&&g.push(E,ct,gt,H,Pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ot.intersectsObject(E))){const ct=z.update(E),gt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Pt.copy(ct.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){const pt=ct.groups;for(let Ct=0,Dt=pt.length;Ct<Dt;Ct++){const Et=pt[Ct],Yt=gt[Et.materialIndex];Yt&&Yt.visible&&g.push(E,ct,Yt,H,Pt.z,Et)}}else gt.visible&&g.push(E,ct,gt,H,Pt.z,null)}}const tt=E.children;for(let ct=0,gt=tt.length;ct<gt;ct++)$a(tt[ct],F,H,G)}function Cc(E,F,H,G){const O=E.opaque,tt=E.transmissive,ct=E.transparent;p.setupLightsView(H),zt===!0&&rt.setGlobalState(x.clippingPlanes,H),G&&xt.viewport(U.copy(G)),O.length>0&&Lr(O,F,H),tt.length>0&&Lr(tt,F,H),ct.length>0&&Lr(ct,F,H),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Pc(E,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ei(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?$i:In,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const tt=p.state.transmissionRenderTarget[G.id],ct=G.viewport||U;tt.setSize(ct.z*x.transmissionResolutionScale,ct.w*x.transmissionResolutionScale);const gt=x.getRenderTarget(),pt=x.getActiveCubeFace(),Ct=x.getActiveMipmapLevel();x.setRenderTarget(tt),x.getClearColor(k),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&St.render(H);const Dt=x.toneMapping;x.toneMapping=_i;const Et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),zt===!0&&rt.setGlobalState(x.clippingPlanes,G),Lr(E,H,G),Wt.updateMultisampleRenderTarget(tt),Wt.updateRenderTargetMipmap(tt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let se=0,Me=F.length;se<Me;se++){const he=F[se],oe=he.object,Tt=he.geometry,ve=he.material,$t=he.group;if(ve.side===$e&&oe.layers.test(G.layers)){const an=ve.side;ve.side=sn,ve.needsUpdate=!0,Uc(oe,H,G,Tt,ve,$t),ve.side=an,ve.needsUpdate=!0,Yt=!0}}Yt===!0&&(Wt.updateMultisampleRenderTarget(tt),Wt.updateRenderTargetMipmap(tt))}x.setRenderTarget(gt,pt,Ct),x.setClearColor(k,V),Et!==void 0&&(G.viewport=Et),x.toneMapping=Dt}function Lr(E,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,tt=E.length;O<tt;O++){const ct=E[O],gt=ct.object,pt=ct.geometry,Ct=ct.group;let Dt=ct.material;Dt.allowOverride===!0&&G!==null&&(Dt=G),gt.layers.test(H.layers)&&Uc(gt,F,H,pt,Dt,Ct)}}function Uc(E,F,H,G,O,tt){E.onBeforeRender(x,F,H,G,O,tt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,F,H,G,E,tt),O.transparent===!0&&O.side===$e&&O.forceSinglePass===!1?(O.side=sn,O.needsUpdate=!0,x.renderBufferDirect(H,F,G,O,E,tt),O.side=si,O.needsUpdate=!0,x.renderBufferDirect(H,F,G,O,E,tt),O.side=$e):x.renderBufferDirect(H,F,G,O,E,tt),E.onAfterRender(x,F,H,G,O,tt)}function Dr(E,F,H){F.isScene!==!0&&(F=_t);const G=Mt.get(E),O=p.state.lights,tt=p.state.shadowsArray,ct=O.state.version,gt=K.getParameters(E,O.state,tt,F,H),pt=K.getProgramCacheKey(gt);let Ct=G.programs;G.environment=E.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(E.isMeshStandardMaterial?be:Le).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",Z),Ct=new Map,G.programs=Ct);let Dt=Ct.get(pt);if(Dt!==void 0){if(G.currentProgram===Dt&&G.lightsStateVersion===ct)return Dc(E,gt),Dt}else gt.uniforms=K.getUniforms(E),E.onBeforeCompile(gt,x),Dt=K.acquireProgram(gt,pt),Ct.set(pt,Dt),G.uniforms=gt.uniforms;const Et=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=rt.uniform),Dc(E,gt),G.needsLights=nd(E),G.lightsStateVersion=ct,G.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Dt,G.uniformsList=null,Dt}function Lc(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=ma.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Dc(E,F){const H=Mt.get(E);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function td(E,F,H,G,O){F.isScene!==!0&&(F=_t),Wt.resetTextureUnits();const tt=F.fog,ct=G.isMeshStandardMaterial?F.environment:null,gt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ls,pt=(G.isMeshStandardMaterial?be:Le).get(G.envMap||ct),Ct=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Dt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Et=!!H.morphAttributes.position,Yt=!!H.morphAttributes.normal,se=!!H.morphAttributes.color;let Me=_i;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Me=x.toneMapping);const he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oe=he!==void 0?he.length:0,Tt=Mt.get(G),ve=p.state.lights;if(zt===!0&&(j===!0||E!==y)){const Ye=E===y&&G.id===_;rt.setState(G,E,Ye)}let $t=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ve.state.version||Tt.outputColorSpace!==gt||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==pt||G.fog===!0&&Tt.fog!==tt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==rt.numPlanes||Tt.numIntersection!==rt.numIntersection)||Tt.vertexAlphas!==Ct||Tt.vertexTangents!==Dt||Tt.morphTargets!==Et||Tt.morphNormals!==Yt||Tt.morphColors!==se||Tt.toneMapping!==Me||Tt.morphTargetsCount!==oe)&&($t=!0):($t=!0,Tt.__version=G.version);let an=Tt.currentProgram;$t===!0&&(an=Dr(G,F,O));let ts=!1,on=!1,Xs=!1;const xe=an.getUniforms(),gn=Tt.uniforms;if(xt.useProgram(an.program)&&(ts=!0,on=!0,Xs=!0),G.id!==_&&(_=G.id,on=!0),ts||y!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xe.setValue(L,"projectionMatrix",E.projectionMatrix),xe.setValue(L,"viewMatrix",E.matrixWorldInverse);const tn=xe.map.cameraPosition;tn!==void 0&&tn.setValue(L,dt.setFromMatrixPosition(E.matrixWorld)),Lt.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,on=!0,Xs=!0)}if(O.isSkinnedMesh){xe.setOptional(L,O,"bindMatrix"),xe.setOptional(L,O,"bindMatrixInverse");const Ye=O.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),xe.setValue(L,"boneTexture",Ye.boneTexture,Wt))}O.isBatchedMesh&&(xe.setOptional(L,O,"batchingTexture"),xe.setValue(L,"batchingTexture",O._matricesTexture,Wt),xe.setOptional(L,O,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",O._indirectTexture,Wt),xe.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",O._colorsTexture,Wt));const vn=H.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&nt.update(O,H,an),(on||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,xe.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(gn.envMap.value=pt,gn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),on&&(xe.setValue(L,"toneMappingExposure",x.toneMappingExposure),Tt.needsLights&&ed(gn,Xs),tt&&G.fog===!0&&Q.refreshFogUniforms(gn,tt),Q.refreshMaterialUniforms(gn,G,B,Y,p.state.transmissionRenderTarget[E.id]),ma.upload(L,Lc(Tt),gn,Wt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ma.upload(L,Lc(Tt),gn,Wt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(L,"center",O.center),xe.setValue(L,"modelViewMatrix",O.modelViewMatrix),xe.setValue(L,"normalMatrix",O.normalMatrix),xe.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ye=G.uniformsGroups;for(let tn=0,to=Ye.length;tn<to;tn++){const Di=Ye[tn];Vt.update(Di,an),Vt.bind(Di,an)}}return an}function ed(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function nd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,F,H){const G=Mt.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Mt.get(E.texture).__webglTexture=F,Mt.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const H=Mt.get(E);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const id=L.createFramebuffer();this.setRenderTarget=function(E,F=0,H=0){T=E,w=F,P=H;let G=!0,O=null,tt=!1,ct=!1;if(E){const pt=Mt.get(E);if(pt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(pt.__webglFramebuffer===void 0)Wt.setupRenderTarget(E);else if(pt.__hasExternalTextures)Wt.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Et=E.depthTexture;if(pt.__boundDepthTexture!==Et){if(Et!==null&&Mt.has(Et)&&(E.width!==Et.image.width||E.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(E)}}const Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ct=!0);const Dt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?O=Dt[F][H]:O=Dt[F],tt=!0):E.samples>0&&Wt.useMultisampledRTT(E)===!1?O=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?O=Dt[H]:O=Dt,U.copy(E.viewport),D.copy(E.scissor),N=E.scissorTest}else U.copy(ft).multiplyScalar(B).floor(),D.copy(wt).multiplyScalar(B).floor(),N=kt;if(H!==0&&(O=id),xt.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&xt.drawBuffers(E,O),xt.viewport(U),xt.scissor(D),xt.setScissorTest(N),tt){const pt=Mt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,H)}else if(ct){const pt=F;for(let Ct=0;Ct<E.textures.length;Ct++){const Dt=Mt.get(E.textures[Ct]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ct,Dt.__webglTexture,H,pt)}}else if(E!==null&&H!==0){const pt=Mt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pt.__webglTexture,H)}_=-1},this.readRenderTargetPixels=function(E,F,H,G,O,tt,ct,gt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(pt=pt[ct]),pt){xt.bindFramebuffer(L.FRAMEBUFFER,pt);try{const Ct=E.textures[gt],Dt=Ct.format,Et=Ct.type;if(!Lt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&H>=0&&H<=E.height-O&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(F,H,G,O,bt.convert(Dt),bt.convert(Et),tt))}finally{const Ct=T!==null?Mt.get(T).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,F,H,G,O,tt,ct,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(pt=pt[ct]),pt)if(F>=0&&F<=E.width-G&&H>=0&&H<=E.height-O){xt.bindFramebuffer(L.FRAMEBUFFER,pt);const Ct=E.textures[gt],Dt=Ct.format,Et=Ct.type;if(!Lt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Yt),L.bufferData(L.PIXEL_PACK_BUFFER,tt.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(F,H,G,O,bt.convert(Dt),bt.convert(Et),0);const se=T!==null?Mt.get(T).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,se);const Me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await pp(L,Me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Yt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,tt),L.deleteBuffer(Yt),L.deleteSync(Me),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,H=0){const G=Math.pow(2,-H),O=Math.floor(E.image.width*G),tt=Math.floor(E.image.height*G),ct=F!==null?F.x:0,gt=F!==null?F.y:0;Wt.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,ct,gt,O,tt),xt.unbindTexture()};const sd=L.createFramebuffer(),rd=L.createFramebuffer();this.copyTextureToTexture=function(E,F,H=null,G=null,O=0,tt=null){tt===null&&(O!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=O,O=0):tt=0);let ct,gt,pt,Ct,Dt,Et,Yt,se,Me;const he=E.isCompressedTexture?E.mipmaps[tt]:E.image;if(H!==null)ct=H.max.x-H.min.x,gt=H.max.y-H.min.y,pt=H.isBox3?H.max.z-H.min.z:1,Ct=H.min.x,Dt=H.min.y,Et=H.isBox3?H.min.z:0;else{const vn=Math.pow(2,-O);ct=Math.floor(he.width*vn),gt=Math.floor(he.height*vn),E.isDataArrayTexture?pt=he.depth:E.isData3DTexture?pt=Math.floor(he.depth*vn):pt=1,Ct=0,Dt=0,Et=0}G!==null?(Yt=G.x,se=G.y,Me=G.z):(Yt=0,se=0,Me=0);const oe=bt.convert(F.format),Tt=bt.convert(F.type);let ve;F.isData3DTexture?(Wt.setTexture3D(F,0),ve=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),ve=L.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),ve=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const $t=L.getParameter(L.UNPACK_ROW_LENGTH),an=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ts=L.getParameter(L.UNPACK_SKIP_PIXELS),on=L.getParameter(L.UNPACK_SKIP_ROWS),Xs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,he.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,he.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,Dt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Et);const xe=E.isDataArrayTexture||E.isData3DTexture,gn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const vn=Mt.get(E),Ye=Mt.get(F),tn=Mt.get(vn.__renderTarget),to=Mt.get(Ye.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,to.__webglFramebuffer);for(let Di=0;Di<pt;Di++)xe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,O,Et+Di),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,tt,Me+Di)),L.blitFramebuffer(Ct,Dt,ct,gt,Yt,se,ct,gt,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||Mt.has(E)){const vn=Mt.get(E),Ye=Mt.get(F);xt.bindFramebuffer(L.READ_FRAMEBUFFER,sd),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,rd);for(let tn=0;tn<pt;tn++)xe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vn.__webglTexture,O,Et+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vn.__webglTexture,O),gn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ye.__webglTexture,tt,Me+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,tt),O!==0?L.blitFramebuffer(Ct,Dt,ct,gt,Yt,se,ct,gt,L.COLOR_BUFFER_BIT,L.NEAREST):gn?L.copyTexSubImage3D(ve,tt,Yt,se,Me+tn,Ct,Dt,ct,gt):L.copyTexSubImage2D(ve,tt,Yt,se,Ct,Dt,ct,gt);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(ve,tt,Yt,se,Me,ct,gt,pt,oe,Tt,he.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(ve,tt,Yt,se,Me,ct,gt,pt,oe,he.data):L.texSubImage3D(ve,tt,Yt,se,Me,ct,gt,pt,oe,Tt,he):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,tt,Yt,se,ct,gt,oe,Tt,he.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,tt,Yt,se,he.width,he.height,oe,he.data):L.texSubImage2D(L.TEXTURE_2D,tt,Yt,se,ct,gt,oe,Tt,he);L.pixelStorei(L.UNPACK_ROW_LENGTH,$t),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ts),L.pixelStorei(L.UNPACK_SKIP_ROWS,on),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xs),tt===0&&F.generateMipmaps&&L.generateMipmap(ve),xt.unbindTexture()},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&Wt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Wt.setTextureCube(E,0):E.isData3DTexture?Wt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Wt.setTexture2DArray(E,0):Wt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){w=0,P=0,T=null,xt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}const sr=new R;function Mn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;sr.copy(t),sr[n]=0,sr.normalize();const c=.5*a/(a+o),f=1-sr.angleTo(i)/l;return Math.sign(sr[e])===1?f*c:o/(a+o)+c+c*(1-f)}class gc extends bn{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new R,c=new R,f=new R(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,v=new R,g=.5/a;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=f.x*Math.sign(l.x)+c.x*r,h[p+1]=f.y*Math.sign(l.y)+c.y*r,h[p+2]=f.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[b+0]=Mn(v,c,"z","y",r,n),d[b+1]=1-Mn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[b+0]=1-Mn(v,c,"z","y",r,n),d[b+1]=1-Mn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[b+0]=1-Mn(v,c,"x","z",r,t),d[b+1]=Mn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[b+0]=1-Mn(v,c,"x","z",r,t),d[b+1]=1-Mn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[b+0]=1-Mn(v,c,"x","y",r,t),d[b+1]=1-Mn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[b+0]=Mn(v,c,"x","y",r,t),d[b+1]=1-Mn(v,c,"y","x",r,e);break}}static fromJSON(t){return new gc(t.width,t.height,t.depth,t.segments,t.radius)}}const c1=9,h1="NPC 09 • MIRA",u1=[-.22,.01,2.48,.14],f1=[-2.35,-9],d1=7,p1={mira:[["assets/d0090872-ead6-48b8-8bd2-953af8904452/026eeb26-d2e6-46c7-bf9b-8c45c0c61812.bin",75e4,"e7c430f87663"],["assets/d0090872-ead6-48b8-8bd2-953af8904452/adf1fedb-4a05-4025-9f59-da6817edbe9a.bin",577062,"32a504f5b3e6"]]},m1=[["Honey brown",11046],["Eyes",2304],["Skin",66228],["Ivory",21252],["Sand",14640],["Camel",19632],["Sash",3708],["Brass",10560],["Scarf",4524]],Xu={id:c1,title:h1,spawn:u1,goal:f1,pause:d1,parts:p1,groups:m1},g1=8,v1="NPC 08 • NARA",x1=[.42,.009,3.34,-.055],M1=[-1.45,-9],_1=20,y1=6,S1={},b1={id:g1,title:v1,spawn:x1,goal:M1,pause:_1,sharedWith:y1,parts:S1},A1=7,E1="NPC 07 • ARIN",w1=[-2.14,.009,-1.05,.52],T1=[2.25,4.63],R1=2.1,C1=5,P1={},U1={id:A1,title:E1,spawn:w1,goal:T1,pause:R1,sharedWith:C1,parts:P1},L1=1,D1="NPC 01 • VOLT",I1=[-1.18,.006,2.76,.38],N1=[1.7,4.45],F1=2.6,O1={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},z1={id:L1,title:D1,spawn:I1,goal:N1,pause:F1,parts:O1},B1=2,k1="NPC 02 • PALM",V1=[1.47,.006,2.16,-.32],H1=[2.7,-6.1],G1=4.1,W1={},q1=1,X1={id:B1,title:k1,spawn:V1,goal:H1,pause:G1,parts:W1,sharedWith:q1},j1=3,K1="NPC 03 • IRIS",Y1=[-.35,.006,-1.4,.22],J1=[-2.35,5.65],Z1=1.65,Q1={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},$1={id:j1,title:K1,spawn:Y1,goal:J1,pause:Z1,parts:Q1},tM=4,eM="NPC 04 • MALI",nM=[2.63,.006,-2.65,-.65],iM=[.78,4.85],sM=3.25,rM={},aM=3,oM={id:tM,title:eM,spawn:nM,goal:iM,pause:sM,parts:rM,sharedWith:aM},lM=5,cM="NPC 05 • KAI",hM=[-2.72,.009,-4.9,.39],uM=[-1.5,5.4],fM=1.2,dM={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},pM={id:lM,title:cM,spawn:hM,goal:uM,pause:fM,parts:dM},mM=6,gM="NPC 06 • LIN",vM=[1.33,.009,-6.3,-.28],xM=[2.7,3.7],MM=2.8,_M={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},yM={id:mM,title:gM,spawn:vM,goal:xM,pause:MM,parts:_M};class Cr extends de{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Qe;const n=this,s=e.color!==void 0?new Rt(e.color):new Rt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||Cr.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,f=new gi,h=new R,u=new R,d=new R,m=new jt,v=new R(0,0,-1),g=new Qt,p=new R,b=new R,M=new Qt,x=new jt,A=this.camera,w=new Ei(r,a,{samples:c,type:$i}),P=new ri({name:l.name!==void 0?l.name:"unspecified",uniforms:Cu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});P.uniforms.tDiffuse.value=w.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=x,this.material=P,this.onBeforeRender=function(T,_,y){if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(u,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(u),m.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(d),b.subVectors(u,v),b.reflect(h).negate(),b.add(u),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(h),A.lookAt(b),A.far=y.far,A.updateMatrixWorld(),A.projectionMatrix.copy(y.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(n.matrixWorld),f.setFromNormalAndCoplanarPoint(h,u),f.applyMatrix4(A.matrixWorldInverse),g.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const D=A.projectionMatrix;M.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],M.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],M.z=-1,M.w=(1+D.elements[10])/D.elements[14],g.multiplyScalar(2/g.dot(M)),D.elements[2]=g.x,D.elements[6]=g.y,D.elements[10]=g.z+1-o,D.elements[14]=g.w,n.visible=!1;const N=T.getRenderTarget(),k=T.xr.enabled,V=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(w),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(_,A),T.xr.enabled=k,T.shadowMap.autoUpdate=V,T.setRenderTarget(N);const W=y.viewport;W!==void 0&&T.state.viewport(W),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}Cr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const SM="data:image/jpeg;base64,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",bM="data:image/jpeg;base64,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",AM="data:image/jpeg;base64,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",ye=new Uu,Nt=new Qe(70,1,.045,155),Ke=new l1({antialias:!0});document.body.append(Ke.domElement);const Fe=matchMedia("(pointer: coarse)").matches,ju=Ke.extensions.has("EXT_color_buffer_float")||Ke.extensions.has("EXT_color_buffer_half_float");Ke.shadowMap.enabled=!0;Ke.shadowMap.type=uu;Ke.toneMapping=fu;Ke.toneMappingExposure=1.08;let Xe=!1;function vc(){const i=Fe&&innerHeight>innerWidth;i!==Xe&&(Xe=i,Ui());const t=Xe?innerHeight:innerWidth,e=Xe?innerWidth:innerHeight;Fe&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:Xe?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",Xe));const n=Math.min(devicePixelRatio,2,Math.sqrt((Fe?14e5:4147200)/(innerWidth*innerHeight)));Ke.setPixelRatio(n),Ke.setSize(t,e),Nt.aspect=t/e,Nt.updateProjectionMatrix()}ye.fog=null;ye.add(new Bu(16773624,13350619,1.54));const mn=new ku(11913983,1.62);mn.castShadow=!0;mn.shadow.mapSize.setScalar(Fe?1024:2048);Object.assign(mn.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});mn.shadow.camera.updateProjectionMatrix();mn.shadow.bias=-22e-5;mn.shadow.normalBias=.028;mn.shadow.autoUpdate=!1;ye.add(mn,mn.target);let Xh=1/0;function Ku(i){const t=Math.round(i/6)*6;Xh!==t&&(Xh=t,mn.position.set(8,28,t+13),mn.target.position.set(0,0,t),mn.shadow.needsUpdate=!0)}Ku(6);function ke(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Zp(n);return s.colorSpace=Ae,s}const EM=document.querySelector("#loading"),Yu=document.querySelector("#stage"),wM=document.querySelector("#meter"),TM=document.querySelector("#percent"),xc=!Fe&&Ke.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,Ju=xc?"8K":"4K",Zu=[];let qn=!1;const Ra=[z1,X1,$1,oM,pM,yM,U1,b1,Xu],Xa={};function Qu(i,t){if(i==="harpy")return Kl.parts[t].map(n=>n[0]);const e=Ra[i-1].sharedWith||i;return Ra[e-1].parts[t].map(n=>n[0])}for(const i of[...Ra,Kl])for(const[t,e]of Object.entries(i.parts))if(t!==(xc?"skin":"ultra"))for(const[n,s,r]of e)Xa[n]=[s,r];const Mc=Object.keys(Xa),jh=Mc.reduce((i,t)=>i+Xa[t][0],0);let Vo=0,Ho=0;function Ca(i,t){wM.value=i,TM.textContent=i+"%",Yu.textContent=t}const $u=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),RM=$u.then(async i=>{const t=new Map;if(i)try{for(const e of await i.keys()){const n=new URL(e.url);n.pathname.endsWith(".dat")&&t.set(n.searchParams.get("v"),e)}}catch{}return t});async function CM(i){const[t,e]=Xa[i],n="./"+i+"?v="+e,s=await $u;let r=await s?.match(n).catch(()=>null);const a=(await RM).get(e);!r&&a&&(r=await s.match(a).catch(()=>null));let o=r&&await r.text();if(o?.length===t){if(Ho++,a)try{await s.put(n,new Response(o)),await s.delete(a)}catch{}}else{if(r=await fetch(n,{cache:"no-cache"}),!r.ok)throw Error(i+" "+r.status);if(o=await r.text(),o.length!==t)throw Error("Incomplete "+i);s&&await s.put(n,new Response(o)).catch(()=>{})}return Vo+=t,Ca(Math.floor(Vo/jh*90),(Ho===0?"Downloading assets":Ho===Mc.length?"Loaded from cache":"Loading assets")+" · "+Ju+" · "+(Vo/1e6).toFixed(1)+" / "+(jh/1e6).toFixed(1)+" MB"),o}const Pa=new Map(Mc.map(i=>[i,CM(i)]));async function ca(i,t=3){const e=Qu(t,i);return(await Promise.all(e.map(n=>Pa.get(n)))).join("")}function Pr(i,t=1,e=1){let n,s;Zu.push(new Promise((a,o)=>{n=a,s=o}));const r=new fc().load(i,n,void 0,s);return r.colorSpace=Ae,r.wrapS=r.wrapT=_a,r.repeat.set(t,e),r.anisotropy=4,r}const _c=new bn,PM=new Hs;let Si=new Map;const qe=new ce;let tf,_e=new ce;function X(i,t,e,n,s,r,a,o=!1){qe.position.set(i,t,e),qe.scale.set(n,s,r),qe.updateMatrix(),Si.has(o)||Si.set(o,[]),Si.get(o).push([qe.matrix.clone().premultiply(_e.matrix),a])}function ae(i,t,e,n,s,r,a=0){const o=new de(PM,new Se({map:r,side:$e}));return o.position.set(i,t,e),o.scale.set(n,s,1),o.rotation.x=a,a===0&&t>1&&r!==tf&&(o.layers.enable(1),o.material.color.multiplyScalar(t>3?1.38:.92)),_e.add(o),o}ye.add(_e);let Go=671;function Ns(){return Go=1664525*Go+1013904223>>>0,Go/4294967296}const wi=ke(1024,1024,i=>{i.fillStyle="#47404e",i.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let n=-1;n<16;n++){const s=64*n+32*(e%2),r=e*32,a=92+Math.floor(Ns()*14);i.fillStyle="rgb("+a+","+(a-6)+","+(a+9)+")",i.fillRect(s+1,r+1,63,31),i.fillStyle="#ffffff28",i.fillRect(s+1,r+1,62,1),i.fillStyle="#130c232b",i.fillRect(s+1,r+31,63,1)}const t=i.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const n=(Ns()-.5)*24;for(let s=0;s<3;s++)t.data[e+s]+=n}i.putImageData(t,0,0)});wi.wrapS=wi.wrapT=Us;wi.repeat.set(2,19.2);wi.anisotropy=8;const ef=ae(0,0,-36,10,96,wi,-Math.PI/2);ef.material=new He({map:wi,bumpMap:wi,bumpScale:.009,specular:4207432,shininess:14});const nf=ae(0,.001,-36,10,96,Pr(AM,2,16),-Math.PI/2);Object.assign(nf.material,{transparent:!0,opacity:.17,depthWrite:!1});nf.renderOrder=-2;ef.receiveShadow=!0;const UM={name:"PaverReflection",uniforms:{...Cr.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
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
  }`},Fn=new Cr(new Hs(10,96),{textureWidth:Fe?320:576,textureHeight:Fe?224:384,shader:UM,multisample:0,clipBias:2e-4});Fn.position.set(0,.003,-36);Fn.rotation.x=-Math.PI/2;Fn.material.uniforms.blocks.value=wi;Object.assign(Fn.material,{transparent:!0,depthWrite:!1,blending:Yi});Fn.renderOrder=-1;ju||(Fn.getRenderTarget().texture.type=In);Fn.camera.layers.set(1);ye.add(Fn);const LM=Fn.onBeforeRender,Kh=new R(0,-100,0),Yh=new Ai;let Jh=0;Fn.onBeforeRender=function(...i){Nt.position.distanceToSquared(Kh)<1e-5&&Yh.angleTo(Nt.quaternion)<.001&&Jh===Nt.aspect||(LM.apply(this,i),Kh.copy(Nt.position),Yh.copy(Nt.quaternion),Jh=Nt.aspect)};const DM=ke(256,256,i=>{i.fillStyle="#302d37",i.beginPath(),i.arc(128,128,126,0,Math.PI*2),i.fill(),i.strokeStyle="#827c87",i.lineWidth=3;for(let t of[102,118,124])i.beginPath(),i.arc(128,128,t,0,Math.PI*2),i.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(i.fillStyle="#605a63",i.fillRect(124+t,125+e,9,5))});for(let i=0;i<6;i++){const t=ae(i%2?2.6:-1.6,.006,-i*13,.83,.83,DM,-Math.PI/2);t.material.alphaTest=.5}const IM=ke(16,512,i=>{const t=i.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),i.fillStyle=t,i.fillRect(0,0,16,512)});ye.background=IM;const yc=ke(256,256,i=>{const t=i.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),i.fillStyle=t,i.fillRect(0,0,256,256)});tf=yc;function bs(i,t,e,n,s,r,a=!1){const o=ae(i,t,e,n,s,yc,a?-Math.PI/2:0);Object.assign(o.material,{transparent:!0,depthWrite:!1,fog:!1,blending:Yi,opacity:a?.052:.026}),o.material.color.set(r)}const sf=new Va(.5,40);function As(i,t,e,n,s,r){const a=new Se({color:0,alphaMap:yc,transparent:!0,opacity:r,depthWrite:!1,blending:qi,toneMapped:!1,fog:!1}),o=new de(sf,a);o.position.set(i,t,e),o.rotation.x=-Math.PI/2,o.scale.set(n,s,1),o.renderOrder=1,_e.add(o)}for(let i=0;i<10;i++)for(const t of[-4.18,4.18])As(t,.008,4-i*8,1.15,10,.46);const NM=new Tr(.21,14,10),rf=new Se({color:16730419});rf.color.multiplyScalar(3.6);const FM=new Se({color:16758585}),OM=new Pi(.1,.1,.06,12);for(const i of[-18,-39,-58]){const t=[];for(let n=-5;n<=5;n++){const s=5.47+.045*n*n;if(t.push(new R(n,s,i)),n%2!==0)continue;const r=new de(NM,rf);r.layers.enable(1),r.position.set(n,s-.28,i),r.scale.y=1.26,ye.add(r);for(const a of[-.53,-.03]){const o=new de(OM,FM);o.position.set(n,s+a,i),ye.add(o)}bs(n,s-.29,i+.01,1.52,1.52,"#ff5019")}const e=new Rr(new Ha(t),28,.014,5);ye.add(new de(e,new Se({color:1380122})))}const ws=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],ga=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function Fs(i,t,e=0){return ke(768,256,n=>{const s=n.createLinearGradient(0,0,0,256);if(s.addColorStop(0,"#393046"),s.addColorStop(.6,"#100e20"),s.addColorStop(1,"#211527"),n.fillStyle=s,n.fillRect(0,0,768,256),n.shadowColor=n.strokeStyle=t,n.lineWidth=5,n.shadowBlur=8,e%3===0&&n.strokeRect(10,10,748,236),e%3===1)for(let r=0;r<28;r++)for(const a of[13,243])n.fillStyle="#fff3cd",n.fillRect(16+r*27,a-4,8,8);n.textAlign="center",n.fillStyle=e%3===2?t:"white",n.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let r=0;r<3;r++)n.fillText(i,384,164,700);n.fillStyle="#fff3ea",n.font="bold 29px sans-serif",n.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function zM(i,t){return ke(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(i,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const BM=Pr(bM,3,1),kM=Pr(SM,2,1),VM=Pr("data:image/jpeg;base64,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"),HM=Pr("data:image/jpeg;base64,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"),nn=[],GM=ke(512,512,i=>{i.fillStyle="#110e24",i.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const n=ws[Math.floor(Ns()*ws.length)];i.shadowBlur=7,i.shadowColor=n,i.strokeStyle=n,i.lineWidth=2,i.strokeRect(t+3,e+3,58,58),i.fillStyle=n+"42",i.fillRect(t+4,e+4,56,56)}}),Ti=ke(512,512,i=>{i.fillStyle="#231624",i.fillRect(0,0,512,512);for(let t=0;t<22;t++)i.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],i.fillRect(0,t*24,512,23),i.fillStyle="#1d1725",i.fillRect(Ns()*512,t*24,2,24)});Ti.wrapS=Ti.wrapT=Us;Ti.repeat.set(2,2);const zn=new Wa(16764074,0,8,1.7);ye.add(zn);const af=[],WM=new Rt(16770008),Nl=Array.from({length:4},()=>{const i=new Wa(16777215,0,7,1.7);return ye.add(i),i}),ue=new y0(16764566,0,7,1.13,.68,1.65);ue.castShadow=!Fe;ue.shadow.mapSize.setScalar(512);ue.shadow.normalBias=.017;ue.shadow.bias=-45e-5;ue.shadow.camera.near=.18;ue.shadow.autoUpdate=!1;ue.position.set(0,3,0);ue.shadow.needsUpdate=!0;let Zh=null;ye.add(ue,ue.target);function qM(i,t,e){Ku(i.z);const n=Math.floor((4-i.z)/8);for(let r=0;r<4;r++){const a=Nl[r],o=(n+Math.floor(r/2))*2+r%2,l=nn[o];if(!l){a.intensity=0;continue}const c=1-Xt.smoothstep(Math.abs(i.z-l.z),3.6,8);a.position.set(3.92*l.side,1.58,l.z),a.color.set(l.name==="XS"?"#ff1336":l.name==="WOOD BALL"?"#54c6ff":l.color),a.intensity=c*9.5,a.color.lerp(WM,.19)}const s=e>0&&t;if(ue.intensity=s?16*Xt.smoothstep(e,0,2):0,s){ue.position.set(t.side*10.58,3.08,t.z+.62);const r=t.club?Math.sin(Oe*.93+t.z)*1.48:0;ue.target.position.set(t.side*9.12,.3,t.z+r),!Fe&&(t!==Zh||t.club)&&(ue.shadow.needsUpdate=!0),ue.color.set(t.club?15059199:16764309)}Zh=s?t:null,Fn.visible=e<2.5}function XM(){const t=new Uint8Array(1048576);let e=12917;const n=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=[8,32,128,256].map(o=>({size:o,values:Float32Array.from({length:o*o},n)}));function r({size:o,values:l},c,f){const h=c*o/512,u=f*o/512,d=h|0,m=u|0,v=(p,b)=>l[p%o+o*(b%o)],g=Xt.lerp;return g(g(v(d,m),v(d+1,m),h-d),g(v(d,m+1),v(d+1,m+1),h-d),u-m)}for(let o=0;o<512;o++)for(let l=0;l<512;l++){const c=Math.min(l,o,511-l,511-o),f=Math.min(l,512-l)<Math.min(o,512-o)?o:l,h=r(s[2],l,o)*.65+r(s[3],l,o)*.35;let u=161+29*r(s[0],l,o)+20*r(s[1],l,o)+32*h+13*n();u-=Math.max(0,.38-h)*130,u-=72*Math.exp(-(((c-24)/3)**2))+35*Math.exp(-c/11),c>=15&&c<=17&&f%15<10&&(u=255);const d=(l+o*512)*4;t[d]=t[d+1]=t[d+2]=Math.min(255,u),t[d+3]=255}const a=new Vs(t,512,512);return a.colorSpace=Ae,a.generateMipmaps=!0,a.minFilter=Vn,a.magFilter=fn,a.anisotropy=4,a.needsUpdate=!0,a}const Qh=XM(),pi=new An({map:Qh,bumpMap:Qh,bumpScale:.0025,roughness:.47}),Wo=new An({map:Ti,roughness:.39}),xi=new An({metalness:.42,roughness:.25}),ja=new gc(1,1,1,2,.105),Nn=new Pi(.5,.5,1,20),Ua=[];function of(i){const t=new Map;function e(s,r,a,o,l,c,f,h){t.has(s)||t.set(s,[]),qe.position.set(r,a,o),qe.scale.set(l,c,f),qe.updateMatrix(),t.get(s).push([qe.matrix.clone(),h])}function n(){for(const[s,r]of t){const a=new Ea(s===xi?Nn:ja,s,r.length);r.forEach(([o,l],c)=>{a.setMatrixAt(c,o),a.setColorAt(c,new Rt(l))}),a.receiveShadow=!0,i.add(a)}}return{place:e,finish:n}}const je=-3.41,lf=9.4;function La(i){const t=Xt.clamp((i-lf)/.36,0,20),e=Xt.clamp((i-24.1)/.35,0,3);return .19-t*.18+e*.14}function cf(i,t){return t>27.45||i<-3.52||i>3.5?!1:t<17.15?i>=1.81&&i<=3.15:!(t>24.91&&t<26.15&&Math.abs(i)<1.62||Math.abs(t-26.23)<.42&&Math.abs(Math.abs(i)-.67)<.4||i<-2.46&&t>18.25&&t<23.52||Math.abs(i)>2.06&&t>23.82)}const Sc=[[1.66,19],[2.18,21.35],[1.52,23.3]];function jM(i,t){return t<17.15?cf(i,t):Math.abs(i)>3.48||t>27.46||i<-1.63&&t>18.1&&t<23.7||t>23.82&&Math.abs(i)>2.14||t>24.98&&t<26.97&&Math.abs(Math.abs(i)-1.06)<.86?!1:!Sc.some(([e,n])=>Math.abs(i-e)<1.07&&Math.abs(t-n)<.65)}function KM(i,t){const e=je,n=1058122,s=13472326,r=10621755,{place:a,finish:o}=of(i),l=(u,d,m,v,g,p)=>a(xi,u,e+d,-m,v,g,v,p);for(const u of[-1,1])X(u*3.94,e+2,-22.29,.15,4.1,11.42,n),X(u*3.84,e+3.47,-22.29,.12,1.08,11.4,1249826),X(u*3.81,e+.11,-22.29,.08,.2,11.4,s);for(let u=0;u<9;u++)X(0,e+3.91,-17.25-u*1.25,7.8,.16,.12,1051927);for(let u=0;u<12;u++)for(let d=0;d<18;d++)X((u-5.5)*.65,e+.006,-16.95-d*.621,.645,.014,.616,(u+d)%2?15129546:11893321);X(-2.99,e+.53,-20.9,.73,1.06,5.16,6499868),X(-2.97,e+1.11,-20.9,.97,.12,5.28,3547698);for(let u=0;u<55;u++)l(-2.6,.54,18.41+u*.092,.046,1.03,s);for(const u of[.12,1.04])X(-2.56,e+u,-20.9,.04,.034,5.13,16750634,!0);for(const u of[19.56,22.24]){const d=Jt(i,new Wn(.9,.036,8,40,Math.PI),Ia,-3.55,e+1.99,-u);d.rotation.y=Math.PI/2;for(let m=0;m<3;m++){const v=1.24+m*.46;X(-3.68,e+v,-u,.34,.04,1.82,s),X(-3.5,e+v,-u,.02,.015,1.8,16756306,!0);for(let g=0;g<10;g++){const p=u+(g-4.5)*.166,b=.95+.11*((g+m)%3),M=[4663308,1593653,9781518,2373465][(g+m)%4];l(-3.65,v+.115*b,p,.094,.2*b,M),l(-3.65,v+.25*b,p,.041,.1*b,M),l(-3.65,v+.303*b,p,.045,.023,s),l(-3.65,v+.104*b,p,.097,.083,g%2?16765590:r)}}}ae(-3.47,e+2,-20.9,.74,.55,Fs("VELVET","#ffbd62",0)).rotation.y=Math.PI/2;function c(u,d,m){l(u,.76,d,.455,.07,s),l(u,.83,d,.45,.115,r);for(const g of[-1,1])for(const p of[-1,1])l(u+g*.135,.38,d+p*.135,.031,.76,s);const v=Jt(i,bc,Ia,u,e+.28,-d);v.scale.setScalar(3.55),v.rotation.x=Math.PI/2,Ua.push({sofa:!1,x:5+d,z:t.z+u,top:e+.89,yaw:m,angle:-.52,range:.93})}for(let u=0;u<6;u++)c(-2.04,18.91+u*.79,Math.PI);for(const[u,d]of Sc){l(u,.035,d,.55,.05,s),l(u,.54,d,.087,1.06,s),l(u,1.065,d,.87,.05,s),l(u,1.1,d,.86,.04,2168364);for(const m of[-1,1])c(u+m*.65,d,m>0?Math.PI:0)}for(let u=0;u<3;u++){const d=24.1+u*.35;X(0,e+.07+u*.14,-(d+27.9)/2,5.15,.14,27.9-d,3478563),X(0,e+.114+u*.14,-d,5.12,.024,.021,16717622,!0)}const f=new Se({color:16714537});for(let u=0;u<53;u++)l((u-26)*.136,2.16,27.69,.18,3.54,u%2?7343912:4327457);for(const u of[2.36,2.53]){Jt(i,new Wn(u,.027,8,64,Math.PI),f,0,e+1.34,-27.41);for(const d of[-1,1])X(d*u,e+.88,-27.41,.05,.94,.05,16716842,!0)}ae(0,e+2.98,-27.34,2.36,.66,Fs("VELVET","#ffae69",2));const h=new He({color:14541809,envMap:Ws,reflectivity:.55,shininess:105});for(const u of[-1,1]){const d=u*1.06;Jt(i,Nn,h,d,e+2.2,-26).scale.set(.052,3.56,.052),l(d,.44,26,.25,.04,s);for(const m of[19,22,25])l(d,3.68,m,.25,.32,1643813),Jt(i,Nn,new Se({color:m===25?16748718:16767650}),d,e+3.51,-m).scale.set(.19,.019,.19)}o()}function YM(i,t){if(i.lower.visible)for(const{n:e,x:n,variant:s,rest:r}of i.troupe){const a=t+s*2.4,o=.96*t+.52*Math.sin(a*1.57)+s*Math.PI,l=e.resident,c=e.limbs[1],f=.5+.5*Math.sin(a*2.2);l.rotation.y=o,l.position.set(n-.4*Math.cos(o),je+.43,-26+.4*Math.sin(o)),e.idleNPC(a);for(let A=0;A<2;A++){const w=e.limbs[A],P=A?.23+.96*f:.08;w.hip.rotation.x=-P*.67,w.knee.rotation.x=P,w.ankle.rotation.x=-P*.33,w.hip.rotation.z=A?.13:-.1-.23*f}const h=e.limbs[0];h.arm.rotation.z=r[0]-.84-.74*Math.sin(a*1.58),h.arm.rotation.x=-.43*Math.cos(a*1.34),h.elbow.rotation.x=-.4;const{arm:u,elbow:d}=c,m=e.reach.clone(),v=u.parent.worldToLocal(i.lower.localToWorld(new R(n,je+2.12+.105*f,-26))).sub(u.position),g=d.position.length(),p=m.length(),b=Math.min(v.length(),g+p-.001),M=(b*b+g*g-p*p)/(2*b);v.normalize();const x=new R(0,0,-1);x.addScaledVector(v,-x.dot(v)).normalize().multiplyScalar(Math.sqrt(Math.max(0,g*g-M*M))).addScaledVector(v,M),u.quaternion.setFromUnitVectors(d.position.clone().normalize(),x.clone().normalize()),d.quaternion.setFromUnitVectors(m.normalize(),v.multiplyScalar(b).sub(x).normalize().applyQuaternion(u.quaternion.clone().invert()))}}function JM(i){const s=ke(768,200,h=>{h.fillStyle="#100e21",h.fillRect(0,0,768,200),h.strokeStyle=4479743,h.lineWidth=8,h.strokeRect(6,6,756,188),h.textAlign="center",h.fillStyle="white",h.font="900 81px sans-serif",h.fillText("UNDERGROUND",384,99,698),h.fillStyle=4479743,h.font="bold 45px sans-serif",h.fillText(i.velvet?"↓   B1   •   LIVE STAGE   ↓":"↓   B1   •   PARTY   ↓",384,163)});ae(2.48,2.765,-8.73,2.25,.56,s),ae(2.46,2.76,-6.24,2.13,.54,s);for(const h of[-1,1]){const u=2.48+h*1.035;X(u,1.46,-8.82,.125,2.6,.16,2234671),X(u,1.46,-8.725,.041,2.54,.025,4479743,!0);for(let d=0;d<7;d++)X(u,1.28,-8.61+d*.142,.033,2.15,.033,9991249);for(const d of[.26,1.18,2.34])X(u,d,-8.25,.055,.068,1.03,11831897);X(u-h*.06,.2,-7.07,.036,.014,3.4,4479743,!0)}X(2.48,.09,-9.13,2.24,.2,.58,4995920),X(2.48,2.85,-8.99,2.2,.71,.24,2234671);const r=new Be;i.front.add(r);const a=_e,o=Si;_e=r,Si=new Map;for(let h=0;h<20;h++){const u=.19-(h+1)*.18,d=lf+(h+.5)*.36;X(2.48,u-.12,-d,2.3,.24,.362,h%2?4405588:3419205),X(2.48,u-.014,-d+.171,2.12,.032,.021,h%4?4479743:16713561,!0);for(const m of[-1,1])X(2.48+m*.977,u+.007,-d,.056,.017,.34,4479743,!0),h%3===0&&X(2.48+m*.96,u+.47,-d,.045,.94,.045,12226634)}for(const h of[-1,1]){X(2.48+h*1.14,-.27,-12.96,.14,6.65,8.02,2234671);const u=Jt(r,ja,Ia,2.48+h*.96,-.71,-13);u.scale.set(.074,.074,8.14),u.rotation.x=-Math.atan(.5);for(let d=0;d<6;d++){const m=9.65+1.24*d;X(2.48+h*1.06,La(m)+1.6,-m,.04,.69,.045,d%2?16713561:4479743,!0)}}const l=Jt(r,_c,new zu({color:2234671}),2.48,1.2,-13);l.scale.set(2.37,.17,8.81),l.rotation.x=-Math.atan(.5);const c=je;X(0,c-.115,-22.25,8,.23,11.32,2235186),X(-1.32,c+1.98,-16.7,5.36,4,.2,2234671),X(0,c+4.11,-22.27,8,.19,11.5,1577763),X(0,c+2,-27.98,8.05,4.12,.2,2234671),X(2.48,c+3.54,-16.92,2.31,1.04,.16,2234671);const f=ke(512,128,h=>{h.fillStyle="#101626",h.fillRect(0,0,512,128),h.textAlign="center",h.fillStyle=4479743,h.font="bold 68px sans-serif",h.fillText("↑  STREET",256,89)});if(ae(2.48,c+3.48,-17.02,1.94,.62,f).rotation.y=Math.PI,i.velvet)KM(r,i);else{const h=ae(0,c+.006,-22.23,7.78,11.2,Ti,-Math.PI/2);h.material=new He({map:Ti,shininess:35,specular:7427191}),h.material.color.set(4792376);for(const m of[-1,1]){X(3.94*m,c+2,-22.29,.15,4.1,11.42,2234671);for(let v=0;v<13;v++){const g=17.34+v*.831;X(m*3.82,c+2,-g,.12,3.99,.21,4534603),v%3===0&&X(m*3.73,c+3.54,-g,.13,.048,.14,13505117,!0)}X(m*3.69,c+.09,-22.25,.056,.038,11.24,16713561,!0);for(let v=0;v<3;v++)X(m*2.97,c+.46+v*.91,-25.07,1.06,.9,.94,1183515),ae(m*2.97,c+.46+v*.91,-24.588,.87,.87,Af);bs(m*2,c+.028,-23.51,4,5,m>0?16713561:4479743,!0)}for(let m=0;m<3;m++){const v=24.1+m*.35;X(0,c+.07+m*.14,-(v+27.9)/2,5.08,.14,27.9-v,4335417),X(0,c+.11+m*.14,-v,5.05,.028,.016,m===1?16713561:4479743,!0)}ae(0,c+2.43,-27.84,4.77,1.61,Fs("WOOD BALL   B1",4479743,0));for(let m=0;m<17;m++){const v=.33+Math.abs(Math.sin(m*1.34))*1.53;X((m-8)*.415,c+.45+v/2,-27.87,.2,v,.037,m%3?16713561:4479743,!0)}X(0,c+.925,-25.54,2.68,1.01,.69,1445666),X(0,c+1.442,-25.54,2.78,.074,.77,2364973);for(const m of[.5,1.38])X(0,c+m,-25.18,2.69,.029,.022,16713561,!0);const u=ke(512,288,m=>{m.fillStyle="#091124",m.fillRect(0,0,512,288);for(let v=0;v<160;v++)for(let g=0;g<2;g++){m.fillStyle=g?"#ff4080":"#36ebff";const p=4+32*Math.abs(Math.sin(v*.93+g)*Math.cos(v*.21));m.fillRect(14+v*3,54+g*86-p,2,p*2)}for(let v=0;v<7;v++)m.fillStyle=v===3?"#368bba":"#607290",m.fillRect(14,191+v*13,280+100*Math.cos(v*3),6);m.fillStyle="#fff",m.font="bold 32px monospace",m.fillText("128",417,260)});for(const m of[-1,1]){const v=.94*m;X(m*1.44,c+1.4,-25.58,.19,.16,.91,2363162),X(m*1.44,c+1.49,-25.58,.035,.02,.91,16711718,!0),X(m*.675,c+1.53,-25.145,1.35,.025,.031,16713013,!0);for(let b=0;b<6;b++)for(let M=0;M<4;M++)X(m*(.27+.05*M),c+1.51,-25.82+.061*b,.038,.02,.043,[16713561,4479743,16749335,1572780][M],!0);X(v,c+1.512,-25.59,.86,.064,.55,526610),Jt(r,Nn,xi,v,c+1.558,-25.59).scale.set(.325,.036,.325);const p=Jt(r,bc,new Se({color:m<0?4479743:16713561}),v,c+1.575,-25.59);p.rotation.x=Math.PI/2,p.scale.setScalar(2.47);for(let b=0;b<4;b++)for(let M=0;M<3;M++)X(v+m*(.202+b*.047),c+1.554,-25.78+M*.057,.036,.013,.044,[4479743,16713561,16759368][M],!0);X(v,c+1.63,-25.28,.052,.3,.045,1119004),X(v,c+1.833,-25.29,.56,.33,.035,1316390),ae(v,c+1.833,-25.312,.536,.303,u).rotation.y=Math.PI;for(let b=0;b<5;b++){const M=m*(.03+b*.043);X(M,c+1.49,-25.6,.014,.016,.34,6710392),X(M,c+1.512,-25.64+.09*Math.cos(b*4),.031,.022,.061,15855342);for(let x=0;x<4;x++)X(M,c+1.5,-25.34-x*.034,.024,.014,.02,x<3?4479743:16713561,!0)}}for(const m of[-1,1])ae(3.42*m,c+3.14,-20.78,1.2,.81,Fs("DJ",16713561,2)).rotation.y=-m*2.39;X(-.74,c+2.62,-17.02,4.1,.13,.51,2166810),X(-.74,c+2.68,-17.29,4.1,.025,.025,10229313,!0);for(let m=0;m<13;m++)X(-2.72+m*.33,c+3,-17.22,.035,.65,.035,2234671);X(-.74,c+3.32,-17.22,4.1,.045,.05,2234671),X(-3.22,c+.55,-20.88,.86,1.1,4.5,5714246),X(-3.22,c+1.14,-20.88,1,.08,4.64,12817e3),X(-2.773,c+1.02,-20.88,.045,.045,4.5,4479743,!0);for(let m=0;m<3;m++)X(-3.68,c+1.53+m*.52,-20.88,.27,.042,4.51,7872838,!0);i.beams=[];const d=ke(64,128,m=>{const v=m.createLinearGradient(0,0,0,128);v.addColorStop(0,"#fff"),v.addColorStop(.73,"#ddd"),v.addColorStop(1,"#000"),m.fillStyle=v,m.fillRect(0,0,64,128)});for(let m=0;m<12;m++){const v=m<8?4743167:16715855,g=new Be;g.position.set(m<8?(m-3.5)*.91:(m-9.5)*2.12,c+3.97,m<8?-21.28:-19.53),r.add(g),i.beams.push(g);for(const p of[.035,.078,.166])Jt(g,new Pi(p,p*1.55,3.48,12,1,!0),new Se({color:v,map:d,transparent:!0,opacity:p<.04?.54:p<.1?.2:.064,blending:Yi,depthWrite:!1}),0,-1.74,0)}}Bl(r),_e=a,Si=o,i.lower=r}function ZM(i,t,e,n,s,r){const a=t%3===0||t===2,o=!a&&t%2===0,l=a?.44:.19,c=[],{place:f,finish:h}=of(_e),u=a?12669799:o?3639171:12415046,d=i===5,m=i===3||d,v={underground:m,velvet:d,front:_e,instances:new Be,side:s,z:r,name:ga[t],club:a,pool:o,color:e,obstacles:c};nn.push(v),ye.add(v.instances);function g(M,x,A,w){c.push([M-A/2-.24,M+A/2+.24,x-w/2-.24,x+w/2+.24])}function p(M,x,A,w,P,T,_){X(M,l+x,-A,w,P,T,_),g(M,A,w,T),As(M,l+.01,-A,w*1.58,T*1.5,.68)}X(0,l/2,a?-5:-6.5,8,l,a?8.14:5.1,3219762),X(0,3.32,-6.5,8,.3,5,3682379),m?(X(-1.31,1.66,-9.02,5.38,3.32,.2,4798803),X(3.79,1.66,-9.02,.42,3.32,.2,4798803),JM(v)):X(0,1.66,-9.02,8,3.32,.2,4798803);const b=ae(0,l+.004,-5,7.78,7.88,Ti,-Math.PI/2);b.material=new He({map:Ti,specular:4994885,shininess:24}),b.receiveShadow=!0;for(const M of[-1,1]){X(M*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const A of[l+.09,3.03])X(M*3.84,A,-4.48,.044,.036,8.8,e,!0);for(let A=0;A<6;A++)X(M*3.83,1.79,-2-A*1.24,.085,2.45,.09,7229527);g(M*2.63,0,2.7,.4),a&&g(M*2.65,1.15,2.78,.4);const x=a?4.35:3.33;g(M*3.22,x,1.08,2.76),As(M*3.22,l+.01,-x,1.68,3.5,.72),f(Wo,M*3.21,l+.14,-x,1,.26,2.72,11964791),f(pi,M*3.21,l+.31,-x,1.06,.21,2.76,u);for(let A=-1;A<=1;A++){const w=x+A*.87;f(pi,M*3.11,l+.46,-w,.84,.15,.85,u),f(pi,M*3.63,l+.8,-w,.23,.88,.86,u);for(const P of[.74,1.04])for(const T of[-.21,.21])f(pi,M*3.516,l+P,-w+T,.025,.045,.045,5452344);Ua.push({sofa:!0,x:s*(5+w),z:r+s*M*3.14,top:l+.535,yaw:s*M>0?Math.PI:0,range:1.98})}for(const A of[-1,1])f(pi,M*3.2,l+.56,-x+A*1.34,1,.49,.11,u);X(M*2.05,l+.39,-x,.095,.78,.095,13476976),g(M*2.05,x,.79,1.26),f(Wo,M*2.05,l+.8,-x,.79,.075,1.26,16772570),b_(v,M*2.05,l+.8375,x),X(M*2.05,2.84,-x,.026,.62,.026,5391443),X(M*2.05,2.52,-x,.46,.09,.46,16766358,!0)}if(a){const M=ae(0,l+.014,-4.22,3.04,4.04,GM,-Math.PI/2);af.push({tile:M,venue:v});for(let x=0;x<6;x++)X(0,3.11,-2.32-x*.88,3.35-x*.19,.036,.046,x%2?e:16766461,!0);p(0,.61,7.32,4.2,1.22,1.14,4272972),X(0,l+1.25,-7.32,4.32,.07,1.24,6374507);for(let x=-8;x<=8;x++){const A=.18+Ns()*.72;X(x*.22,l+.13+A/2,-6.73,.13,A,.035,x%2?e:16749275,!0)}for(const x of[-1,1]){p(x*2.92,1,7.38,1.08,2,1.14,1052183);for(const A of[.56,1.44])ae(x*2.92,l+A,-6.798,.79,.79,Af).material.alphaTest=.4;X(x*.74,l+1.32,-7.25,1.03,.1,.62,1512486);for(let A=0;A<6;A++)X(x*(.4+.12*A),l+1.39,-7.14,.05,.03,.16,ws[A],!0)}ae(0,2.35,-8.88,4.63,1.43,n)}else{const M=m?-1.23:0,x=m?2.46:0;ae(M,1.72,-8.9,7.73-x,2.87,HM),p(M,.58,7.12,7.4-x,1.16,.78,5714246),X(M,1.38,-7.12,7.57-x,.1,.98,11835267),X(M,1.27,-6.71,7.42-x,.042,.04,e,!0);const A=m?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:o?[-3,-2,2,3]:[-3,-2,-1,1,2,3];for(const w of A){g(w,5.96,.56,.57),As(w,l+.012,-5.96,.94,.82,.72),f(xi,w,l+.038,-5.96,.51,.076,.51,5854305),f(xi,w,l+.39,-5.96,.085,.72,.085,13873290),f(xi,w,l+.24,-6.14,.36,.035,.36,11573632),f(Wo,w,l+.7,-5.96,.54,.09,.52,11897446),f(pi,w,l+.79,-5.96,.56,.14,.53,u);for(const P of[-.18,.18])f(xi,w+P,l+.89,-5.725,.035,.42,.035,14729102);f(pi,w,l+1.12,-5.71,.55,.39,.115,u),Ua.push({sofa:!1,x:s*10.96,z:r+s*w,top:l+.86,yaw:s*Math.PI/2,angle:Math.PI-Math.sign(w)*.73,range:1.38})}o&&(g(0,4.75,1.34,2.36),As(0,l+.01,-4.75,1.93,3.1,.78),i_(v,l))}h()}const Os=1.07,ii=.535,Ne=.019,hf=[-Os,0,Os].flatMap(i=>[-ii,ii].map(t=>({x:i,z:t}))),QM=["White","Red","Yellow","Green","Brown","Blue","Pink","Black"],$M=[16774876,13961761,16764169,33600,9388060,1199831,16742828,1118233],t_=$M.map(i=>new He({color:i,shininess:95,specular:16777215})),uf=new Tr(Ne,24,16);function ff(i){const e=new Uint8Array(4194304);let n=701;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:2048},s);for(let o=0;o<1024;o++)for(let l=0;l<1024;l++){const c=o+7*Math.sin(l*.008+o*.017)+4*Math.sin(l*.015-o*.013),f=17*Math.sin(c*.12)+9*Math.sin(c*.8)+23*r[(c+1024|0)%2048]+12*s(),h=35*s()+6*Math.sin(l*2.1+o*1.4)+4*Math.sin(o*.09)+3*Math.sin(l*.03+o*.017),u=(o*1024+l)*4;e[u]=i?119+f:17+h*.5,e[u+1]=i?53+f*.59:121+h,e[u+2]=i?26+f*.33:80+h*.72,e[u+3]=255}const a=new Vs(e,1024,1024);return a.colorSpace=Ae,a.generateMipmaps=!0,a.minFilter=Vn,a.magFilter=fn,a.anisotropy=4,a.needsUpdate=!0,new He({map:a,bumpMap:a,bumpScale:i?7e-4:.0012,shininess:i?35:4,specular:i?7361862:395527})}const qo=ff(!1),rr=ff(!0),ar=new He({color:14332534,specular:16772559,shininess:48}),e_=new Se({color:525833}),df=new Se({color:15727317,transparent:!0,opacity:.68}),n_=new Se({color:5393,transparent:!0,opacity:.49,depthWrite:!1}),bc=new Wn(.055,.007,8,32),pf=new Va(1,32);function Jt(i,t,e,n,s,r){const a=new de(t,e);return a.position.set(n,s,r),i.add(a),a}function Xo(i,t,e,n,s,r){const a=Jt(i,pf,t,e,n,s);return a.rotation.x=-Math.PI/2,a.scale.setScalar(r),a}function Fl(i,t,e){const n=new Jp(new Re().setFromPoints(t),e);return i.add(n),n}function i_(i,t){const e=new Be;e.position.set(0,t+.92,-4.75),e.rotation.y=Math.PI/2,i.front.add(e);const n=(o,l,c,f,h,u,d)=>Jt(e,ja,o,l,c,f).scale.set(h,u,d);n(rr,0,-.153,0,2.34,.22,1.26),n(ar,0,-.223,0,2.345,.014,1.265),n(qo,0,-.04,0,2.21,.08,1.14);for(const o of[-1,1]){for(const l of[-1,1]){for(const[c,f,h,u]of[[-.57,.67,.091,rr],[-.87,.1,.12,ar],[-.37,.043,.112,ar],[-.31,.09,.124,rr]])Jt(e,Nn,u,o*.93,c,l*.43).scale.set(h*2,f,h*2);n(qo,o*.532,.009,l*(ii+.018),.96,.038,.036),n(rr,o*.545,-.014,l*.606,1.016,.091,.085),n(ar,o*.545,.033,l*.606,.995,.003,.004);for(const c of[.264,.533,.803])Xo(e,df,o*c,.034,l*.606,.007)}n(qo,o*(Os+.018),.009,0,.036,.038,.965),n(rr,o*1.142,-.014,0,.086,.091,1.04),n(ar,o*1.142,.033,0,.004,.003,.99)}for(const{x:o,z:l}of hf)Xo(e,e_,o,.012,l,.056),Jt(e,bc,pi,o,.017,l).rotation.x=Math.PI/2;const s=new lc({color:14937558,transparent:!0,opacity:.68});Fl(e,[new R(-.65,.001,-ii),new R(-.65,.001,ii)],s),Fl(e,Array.from({length:65},(o,l)=>new R(-.65-.17*Math.sin(l*Math.PI/64),.001,.17*Math.cos(l*Math.PI/64))),s);const r=[];function a(o,l,c){const f=Jt(e,uf,t_[o],l,Ne,c),h=Xo(e,n_,l,.002,c,Ne*1.15);r.push({value:o,mesh:f,shade:h,x:l,z:c,hx:l,hz:c,vx:0,vz:0,out:!1})}a(0,-.736,.08),a(2,-.65,.17),a(3,-.65,-.17),a(4,-.65,0),a(5,0,0),a(6,.525,0),a(7,.877,0);for(let o=0;o<5;o++)for(let l=0;l<=o;l++)a(1,.569+o*.0335,(l-o/2)*.0386);i.table={root:e,balls:r,venue:i,score:0,target:1,shots:0,message:"Drag to aim"}}function mf(i){for(const t of i.balls)t.mesh.visible=t.shade.visible=!t.out,t.mesh.position.set(t.x,Ne,t.z),t.shade.position.set(t.x,.002,t.z)}function s_(i,t){const e=(r,a)=>!i.balls.some(o=>!o.out&&o!==t&&Math.hypot(r-o.x,a-o.z)<2*Ne+1e-4);let n=t.hx,s=t.hz;if(!e(n,s)){const r=t.value&&i.balls.slice(1,7).reverse().find(a=>e(a.hx,a.hz));if(r)n=r.hx,s=r.hz;else for(let a=0;a<100;a++){const o=t.value?-.99+a*.02:-.68-.02*(a%5),l=t.value?s:((a/5|0)-10)*.012;if((t.value||Math.hypot(o+.65,l)<.17)&&e(o,l)){n=o,s=l;break}}}Object.assign(t,{x:n,z:s,out:!1,vx:0,vz:0})}function r_(i){const t=i.balls.some(r=>r.value===1&&!r.out),e=r=>i.target===0?r>=2:r===i.target,n=!i.first||!e(i.first)||i.pots.some(r=>!e(r.value))||i.target!==1&&i.pots.length>1,s=n?-Math.max(4,i.target,i.first,...i.pots.map(r=>r.value)):i.pots.reduce((r,a)=>r+a.value,0);for(const r of i.pots)(!r.value||r.value>1&&(n||i.target===0))&&s_(i,r);i.score+=s,i.message=n?"Foul  "+s:s?"Potted  +"+s:"Miss",!n&&s&&i.target===1?i.target=0:t?i.target=1:i.target=i.balls.slice(1,7).find(r=>!r.out)?.value??8,i.target===8&&(i.message="Table cleared"),i.rolling=!1}function a_(i,t){const e=i.balls;for(const n of e){if(n.out)continue;if(n.x+=n.vx*t,n.z+=n.vz*t,Math.abs(n.z)>ii-.055&&hf.some(r=>Math.hypot(n.x-r.x,n.z-r.z)<.049)){n.out=!0,n.vx=n.vz=0,i.pots.push(n);continue}Math.abs(n.x)>Os-Ne&&(n.x=Math.sign(n.x)*(Os-Ne),n.vx=-Math.sign(n.x)*Math.abs(n.vx)*.82),Math.abs(n.z)>ii-Ne&&(n.z=Math.sign(n.z)*(ii-Ne),n.vz=-Math.sign(n.z)*Math.abs(n.vz)*.82);const s=Math.hypot(n.vx,n.vz);if(s){const r=Math.max(0,1-t*(.38/s+.19));n.vx*=r,n.vz*=r}}for(let n=0;n<e.length;n++){const s=e[n];if(!s.out)for(let r=n+1;r<e.length;r++){const a=e[r];if(a.out)continue;const o=a.x-s.x,l=a.z-s.z,c=o*o+l*l;if(c>=4*Ne*Ne)continue;const f=Math.sqrt(c)||1e-8,h=o/f,u=l/f,d=Ne-f/2;s.x-=d*h,s.z-=d*u,a.x+=d*h,a.z+=d*u;const m=.975*((s.vx-a.vx)*h+(s.vz-a.vz)*u);m<=0||(!n&&!i.first&&(i.first=a.value),s.vx-=m*h,s.vz-=m*u,a.vx+=m*h,a.vz+=m*u)}}e.some(n=>n.vx||n.vz)||r_(i)}const Zi=[["Singha","LAGER","#fff0c2","#8c5418",10375966,15967783,0],["Chang","LAGER","#115741","#f9e6a7",1800251,16756261,0],["Leo","BEER","#a42018","#ffe6b0",9258007,14783e3,0],["Heineken","LAGER","#107248","#fff5da",2467144,15381295,0],["Guinness","STOUT","#161519","#ebc577",5253654,3347721,0],["Jameson","WHISKEY","#f6e4b8","#7a2f24",2253638,13071388,1],["Bacardi","RUM","#f6ede1","#92252b",15203327,14874623,1],["Absolut","VODKA","#e7f4fa","#164395",11197934,14874879,2],["Gordon’s","GIN","#19462d","#ffd986",3507784,13102010,2],["Patrón","TEQUILA","#ebddbf","#372414",14873070,16509127,2],["Chivas","SCOTCH","#481626","#fbd285",14861208,12870153,2],["Merlot","RED WINE","#412437","#fce7bf",3492644,7343664,1],["Draught","PINT","#ffeac4","#643921",15990783,16029966,3],["Whisky","ON ICE","#ffeac4","#643921",15990783,13000722,4],["Water","SPARKLING","#c6efff","#074364",13168127,12840191,1]],Ol=ke(2048,1024,i=>{Zi.forEach(([t,e,n,s],r)=>{i.save(),i.translate(r%4*512,Math.floor(r/4)*256),i.fillStyle=n,i.fillRect(0,0,512,256),i.textAlign="center",i.strokeStyle=i.fillStyle=s,i.lineWidth=5,i.strokeRect(10,10,492,236),i.lineWidth=1,i.strokeRect(19,19,474,218),i.font="bold 29px Georgia",i.fillText("◆",256,60),i.font="bold 78px Georgia",i.fillText(t,256,142,405),i.font="bold 24px system-ui",i.fillText(e.split("").join(" "),256,191,420),i.font="16px system-ui",i.fillText("•   PATTAYA   /   06   •",256,224),i.restore()})});Ol.anisotropy=4;const Ws=new ac(Array.from({length:6},(i,t)=>ke(128,128,e=>{e.fillStyle=t===2?"#c4a787":"#16132b",e.fillRect(0,0,128,128);for(const[n,s,r]of[[9,4,"#61eaff"],[32,12,"#fff4e1"],[48,2,"#ffffff"],[98,7,"#fc5898"]])e.fillStyle=r,e.fillRect(n,9,s,94);e.fillStyle="#fff4d2",e.fillRect(0,12,128,6)}).image));Ws.colorSpace=Ae;Ws.needsUpdate=!0;const gf=[[[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],[[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],[[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],[[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],[[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]],vf=[.256,.299,.252,.165,.102],xf=[.034,.042,.049,.046,.045],qs=(i,t=36)=>new hc(i.map(([e,n])=>new ut(e,n)),t),o_=gf.map(i=>qs(i)),Mf=new He({map:Ol,emissiveMap:Ol,emissive:6710886,shininess:22}),l_=Zi.map((i,t)=>{const e=xf[i[6]]+7e-4,n=new Pi(e,e,.087,24,1,!0,-1.29,2.58),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t%4+.007+s.getX(r)*.986)/4,(3-Math.floor(t/4)+.007+s.getY(r)*.986)/4);return n}),Ka=(i,t)=>new He({color:i,transparent:!0,opacity:t,envMap:Ws,combine:za,reflectivity:.76,shininess:115,specular:16777215,depthWrite:!1}),c_=Ka(15335423,.64),$h=new He({color:16773067}),_f=Ka(16777215,.61),yf=new Wn(1,.038,6,36),h_=new He({color:3612970,specular:8938571}),Da=Zi.map((i,t)=>{const e=i[6],n=xf[e],s=vf[e],r=e>=3,a=new Be,o=Jt(a,o_[e],Ka(i[4],r?.19:.42),0,0,0);o.renderOrder=4;const l=Jt(a,yf,_f,0,s,0);l.rotation.x=Math.PI/2,l.scale.setScalar(r?n-.001:e===0?.013:.016),l.renderOrder=5;const c=new Be;a.add(c),c.position.y=r?.014:.009;const f=[.166,.199,.164,.136,.052][e],h=Jt(c,new Pi(n-.005,e===3?.031:n-.005,f,32),new He({color:i[5],emissive:i[5],emissiveIntensity:.16,shininess:70,transparent:!0,opacity:t===14?.36:.89}),0,f/2,0);if(h.renderOrder=2,!r)Jt(a,l_[t],Mf,0,.084,0),Jt(a,Nn,new He({color:i[3],shininess:75}),0,s-.034,0).scale.set(e===0?.027:.034,.012,e===0?.027:.034);else if(e===3){Jt(c,Nn,$h,0,f+.005,0).scale.set(.083,.012,.083);for(let u=0;u<12;u++){const d=u*2.4,m=Jt(c,uf,$h,.035*Math.sin(d),.05+u*.007,.035*Math.cos(d));m.scale.setScalar(.05+u%3*.024),m.renderOrder=3}}else for(let u=0;u<3;u++){const d=Jt(c,ja,c_,.018*Math.cos(u*2.1),.054+u*.004,.018*Math.sin(u*2.1));d.scale.setScalar(.028),d.rotation.set(.3*u,.5*u,.18),d.renderOrder=3}return{group:a,liquid:a.children.indexOf(c)}}),u_=qs(gf[0],12),f_=new He({envMap:Ws,combine:za,reflectivity:.35,shininess:85});function d_(i,t){const e=new Be;i.front.add(e);const n=new Ea(u_,f_,44),s=new Ea(Nn,xi,44),r=[],a=[],o=[];e.add(n,s);for(let f=0;f<(i.club?0:2);f++){X(i.underground?-1.23:0,1.42+f*.48,-8.76,i.underground?5.04:7.5,.048,.44,16759671,!0);for(let h=0;h<22;h++){const u=f*22+h,d=(t+h+f*5)%12,m=Zi[d],v=-3.34+h*(i.underground?.21:.31),g=1.444+f*.48,p=1.15+d%4*.11,b=.047*p;qe.position.set(v,g,-8.74),qe.scale.set(p*1.5,p,p*1.5),qe.updateMatrix(),n.setMatrixAt(u,qe.matrix),n.setColorAt(u,new Rt(m[4])),qe.position.y+=.256*p,qe.scale.set(.052,.021,.052),qe.updateMatrix(),s.setMatrixAt(u,qe.matrix),s.setColorAt(u,new Rt(m[3]));const M=r.length/3;for(let x=0;x<=6;x++){const A=(x-3)*.38;for(const P of[0,1])r.push(v+(b+.005)*Math.sin(A),g+p*(.034+.093*P),-8.74+(b+.005)*Math.cos(A)),a.push((d%4+.01+.98*x/6)/4,(3-Math.floor(d/4)+.01+.98*P)/4);const w=M+2*x;x<6&&o.push(w,w+2,w+1,w+1,w+2,w+3)}}}const l=new Re;l.setAttribute("position",new ie(r,3)),l.setAttribute("uv",new ie(a,2)),l.setIndex(o),l.computeVertexNormals(),i.club?e.clear():e.add(new de(l,Mf)),i.stock=e,i.servings=[];function c(f,h,u,d){const m=Da[f].group.clone();m.position.set(h,u+.007,-d),i.front.add(m);const v=Jt(i.front,Nn,h_,h,u+.003,-d);v.scale.set(.132,.006,.132),v.visible=m.visible=!1,i.servings.push({id:f,item:m,base:v,x:i.side*(5+d),z:i.z+i.side*h,remaining:3})}for(const f of[-1,1]){const h=i.club?4.35:3.33,u=(i.club?.44:.19)+.8375;c(12,f*2.05,u,h-.36),c((t+(f+1)*3)%12,f*1.82,u,h),c(13,f*2.05,u,h+.36)}if(!i.club)for(let f=0;f<Zi.length;f++)c(f,i.underground?-3.4+f*.32:(f-7)*.43,1.43,6.78);if(i.velvet)for(const[f,h]of Sc)c(12,f,je+1.12,h);if(i.velvet)for(let f=0;f<10;f++)c(f,-2.72,je+1.17,18.77+f*.47);if(t===3)for(let f=0;f<12;f++)c(f,-2.92,je+1.18,18.98+f*.345)}const zl=[],va=new Wa(16753748,0,.82,2);ye.add(va);const Sf=Ka(16768939,.19);Sf.reflectivity=.44;const p_=qs([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]]),m_=qs([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]]),Ia=new He({color:11495205,specular:16768672,shininess:72,envMap:Ws,reflectivity:.32,combine:za}),g_=qs([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]]),v_=new He({color:16768941,emissive:9061654,shininess:17}),x_=new Se({color:2627591}),tu=qs([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16),M_=new Se({color:16750635,toneMapped:!1,transparent:!0,opacity:.8,depthWrite:!1}),__=new Se({color:16774588,toneMapped:!1}),bf=ke(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,203,115,.85)"),t.addColorStop(.28,"rgba(255,135,39,.32)"),t.addColorStop(1,"rgba(255,92,8,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),y_=new Se({map:bf,transparent:!0,blending:Yi,opacity:.48,depthWrite:!1}),S_=new Lu({map:bf,transparent:!0,blending:Yi,opacity:.54,depthWrite:!1});function b_(i,t,e,n){const s=new Be;s.position.set(t,e,-n),i.front.add(s),Jt(s,m_,Ia,0,0,0),Jt(s,g_,v_,0,.011,0),Jt(s,Nn,x_,0,.09,0).scale.set(.003,.015,.003),Jt(s,p_,Sf,0,0,0).renderOrder=4;const r=Jt(s,yf,_f,0,.156,0);r.scale.setScalar(.055),r.rotation.x=Math.PI/2,r.renderOrder=5;const a=Jt(s,tu,M_,0,.094,0);a.renderOrder=2,Jt(a,tu,__,0,.001,0).scale.set(.58,.67,.58);const o=new Gp(S_);o.position.y=.11,o.renderOrder=3,s.add(o);const l=Jt(s,pf,y_,0,.001,0);l.rotation.x=-Math.PI/2,zl.push({holder:s,flame:a,halo:o,spill:l,x:i.side*(5+n),z:i.z+i.side*t,phase:zl.length*2.31})}function A_(i,t){let e=2.7;va.intensity=0;for(const n of zl){const s=Math.hypot(n.x-i.x,n.z-i.z);if(n.holder.visible=s<12,!n.holder.visible)continue;const r=t+n.phase,a=1+.071*Math.sin(r*12.7)+.046*Math.sin(r*19.1)+.038*Math.sin(r*5.3);n.flame.scale.y=a,n.flame.rotation.z=.12*Math.sin(r*4.2)+.055*Math.sin(r*16),n.halo.scale.setScalar(.18*a),n.spill.scale.setScalar(.34*a),s<e&&(e=s,va.position.set(n.x,n.holder.position.y+.117,n.z),va.intensity=.042*a*(1-Xt.smoothstep(s,1.35,2.7)))}}const Af=ke(128,128,i=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])i.fillStyle=e,i.beginPath(),i.arc(64,64,t,0,Math.PI*2),i.fill()});for(let i=0;i<20;i++){const t=i%2?1:-1,e=4-8*Math.floor(i/2);_e=new ce,_e.position.set(t*5,0,e),_e.rotation.y=-t*Math.PI/2,_e.updateMatrix(),ye.add(_e);const n=i<2?i+2:i===2?0:i===3?1:i,s=n===0?"#ffb933":n===2?"#ff162b":ws[n%6],r=8+i*7%5;X(0,r/2+(i===3||i===5?3.23:1),-10.6,8,r,3.2,3482424),X(0,0,-2,8,.38,4.8,5523803),X(0,.09,.54,8,.18,.3,7365752),X(0,.191,.406,8,.035,.04,s,!0);const a=n===1?2.05:.24+n%4*.28;X(0,3.3,(a-4)/2,8,.26,4+a,4800599),X(0,3.3,a+.01,8,.08,.06,s,!0),X(0,(r+3.43)/2,-2,7.98,r-3.43,4,[6509427,6640742,4670812][i%3]);for(let h=-3;h<4;h+=2)X(h,7.32,.02,1.53,1.66,.09,2169137),X(h,7.32,.08,1.34,1.49,.04,(i+h)%4?2371654:16758884,!0),X(h,7.32,.12,.055,1.5,.06,1512225),X(h,6.45,.18,1.75,.1,.48,8680836);for(const h of[-3.84,3.84])X(h,1.7,.01,.24,3.3,.32,5325659);if(X(0,r,.1,8,.24,.44,9734032),X(0,6.34,.12,8,.14,.42,2367541),i%3!==0){X(0,6.43,.51,7.62,.16,1.04,8550787),X(0,7.33,1,7.65,.058,.06,11645102);for(let h=0;h<33;h++)X(-3.78+h*.236,6.9,1,.033,.86,.038,5261656)}if(r>9)for(let h=-3;h<=3;h+=2){X(h,9,.07,1.45,1.16,.16,2367280);for(let u=0;u<6;u++)X(h,8.54+u*.176,.17,1.44,.047,.1,7431026)}const o=Fs(ga[n],s,n);ZM(i,n,s,o,t,e),d_(nn[i],i);const l=zM(n===1?"WB":ga[n],n===0?"#00fdff":s);if(n===0){ae(0,4.88,.07,7.96,2.93,kM);for(let h=0;h<15;h++){const u=3.52+h*.19;for(let d=-3;d<=3;d++){const m=.15+.15*Ns();X(1.12*d,u,m,1.1,.06,m,9920546),X(1.12*d,u+.027,m*1.5+.01,1.1,.024,.025,h%3?16768869:16775646,!0)}}for(const h of[-2,2])ae(h,4.95,.51,2.54,2.54,l).material.alphaTest=.3}else if(n===2){X(0,4.9,.14,7.98,2.94,.24,3421514);for(let h=0;h<5;h++)for(const u of[-1,1]){const d=new de(_c,new Se({color:h%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+h*.54,4.89+u*.48,.36),d.rotation.z=-u*.8,d.scale.set(1.38,.15,.16),_e.add(d)}ae(1.65,4.87,.29,4.35,1.93,o)}else{const h=n%3*.24;if(ae(0,4.63+h,.15,n%2?7.8:5.8,n%2?2.28:1.83,o),n%2===0)for(let u=0;u<9;u++)X(-3.87+u*.96,4.93,.064,.08,2.85,.12,s,!0)}if(n%3===1){const h=ae(0,3.155,a-1.93,7.9,3.8,BM,Math.PI/2);h.material.color.multiplyScalar(1.55),h.layers.enable(1);for(let u=-3;u<4;u+=2)for(let d=0;d<2;d++){const m=a-.95-d*1.88;for(let v=0;v<8;v++)for(const g of[-1,1])X(u-.7+v*.2,3.13,m+g*.8,.201,.028,.035,ws[(v+d+3)%6],!0),X(u+g*.8,3.13,m-.7+v*.2,.035,.028,.2,ws[(v+u+5)%6],!0)}}const c=t*(2.7-.4*(n%4)),f=ae(c,4.55+n%3*.43,1.39,n%2?1.96:2.48,n%2?1.96:1.16,n%2?l:o);if(f.material.alphaTest=.35,f.rotation.y=t*Math.PI/2,X(c,5.64+n%3*.43,1.29,.08,.09,2.58,1052184),X(c,5.22+n%3*.43,1.39,.07,.85,.07,1052696),bs(0,.014,1.48,11,8,n===0?"#ff1625":s,!0),n%3===0||n===2){for(let u=0;u<3;u++)X(0,.22+u*.09,-.15-u*.32,7.64,.08,.35,5326422),X(0,.244+u*.09,.032-u*.32,7.61,.028,.018,u===1?16768648:16716860,!0);const h=ke(768,432,u=>{const d=u.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),u.fillStyle=d,u.fillRect(0,0,768,432),u.strokeStyle=s;for(let m=0;m<11;m++)u.lineWidth=3+m*.34,u.globalAlpha=.18+m*.065,u.beginPath(),u.moveTo(0,12+m*8),u.lineTo(768,12+m*4),u.stroke(),u.beginPath(),u.moveTo(0,420-m*4),u.lineTo(768,420-m*8),u.stroke();u.globalAlpha=1,u.fillStyle="#ede8ff",u.textAlign="center",u.font="italic 900 142px sans-serif",u.fillText(ga[n],384,245,658),u.fillStyle=s,u.font="bold 28px sans-serif",u.fillText("P A T T A Y A    /    N I G H T S",384,316)});h.anisotropy=4;for(const u of[-1,1]){X(u*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])X(u*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),bs(u*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)X(u*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);ae(u*2.64,1.94,-1.02,2.38,1.35,h);for(let d=0;d<4;d++)X(u*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);X(u*2.62,1.36,.1,2.34,.05,.05,16764531,!0),X(u*1.31,1.75,-1,.068,2.63,.08,s,!0)}bs(0,.024,.88,8,2.7,"#ff0022",!0),Bl(nn[i].instances);continue}for(let h of[-2.55,2.55])X(h,2.48,-7.9,1.68,.99,.14,1052440),ae(h,2.48,-7.81,1.56,.87,VM);for(let h of[-2,2])X(h,2.95,-.26,.025,.54,.025,2299938),X(h,2.67,-.26,.34,.12,.34,16771771,!0),bs(h,2.66,-.21,1.54,1.34,"#ffaf55");if(n%3!==0){for(let h=-3.6;h<=3.61;h+=.9)Math.abs(h)>1.2&&X(h,.82,.18,.046,1.26,.046,1841704);for(let h of[.6,1.4])for(const u of[-1,1])X(u*2.48,h,.18,2.3,.053,.06,11183278)}Bl(nn[i].instances)}function Bl(i){for(const[t,e]of Si){const n=new Ea(_c,t?new Se:new zu({emissive:1117720}),e.length);e.forEach(([s,r],a)=>{n.setMatrixAt(a,s),n.setColorAt(a,new Rt(r))}),t?(n.material.color.multiplyScalar(1.92),n.layers.enable(1)):(n.castShadow=!0,n.receiveShadow=!0),i.add(n)}Si.clear()}for(let i=0;i<12;i++){const t=5-i*7,e=new Ha([new R(-5,8,t),new R(0,6.4,t+.6),new R(5,8,t+1)]);ye.add(new de(new Rr(e,24,.027,5),new Se({color:1248800})))}for(const i of[10,-74])_e=new ce,ye.add(_e),_e.position.z=i,_e.rotation.y=i>0?Math.PI:0,ae(0,4,0,15,9,Fs("PATTAYA","#f369aa"));const Ef=document.querySelector("#pad"),Ac=document.querySelector("i"),Xi=new ut,ti=new Set;let br=-1,Ar=-1,kl=0,Vl=0;const Ft=new R,Hl=document.querySelector("#viewMode"),eu=document.querySelector("#jump"),ji=document.querySelector("#sprint");let Ee,Cn=!1,ze=0,Ln=0,hr=3.05,Ec=-1;const mr=document.querySelector("#seat"),E_=document.querySelector("#actions");let fe=null;const nu=new R,iu=new rn;function wf(){if(ze||Ln)return null;let i=null,t=1/0;for(const e of Ua){const n=e.x-Ft.x,s=e.z-Ft.z,r=n*n+s*s;r>e.range*e.range||r>=t||e.sofa&&s*Math.cos(e.yaw)>0||!e.sofa&&n*Math.sin(e.yaw)<0||(t=r,i=e)}return i}const Ur=new Uu;Ur.background=new Rt(464152);const _n=new pc(-1,1,1,-1,.01,5);_n.position.y=2;_n.up.set(0,0,-1);_n.lookAt(0,0,0);const Tf=new Wa(16774109,5.2,5);Tf.position.set(-.28,1.45,-.24);const Rf=new ku(14282495,1.1);Rf.position.set(1,2,.45);Ur.add(Tf,Rf,new Bu(16775922,11714244,1.34));const ei=new Be;Ur.add(ei);const w_=new He({color:15121272}),Gl=Jt(ei,new Pi(.006,.014,.97,16),w_,-.53,.052,0);Gl.rotation.z=-Math.PI/2;const Cf=Jt(ei,Nn,new Se({color:7458798}),-.039,.052,0);Cf.scale.set(.012,.013,.012);const Pf=Fl(ei,[new R(0,.043,0),new R(1,.043,0)],new g0({color:16775646,dashSize:.024,gapSize:.015}));Pf.computeLineDistances();const Uf=Jt(ei,new Wn(Ne,.0017,6,32),df,0,.043,0);Uf.rotation.x=Math.PI/2;const Lf=document.querySelector("#snooker"),wc=document.querySelector("#playCue"),Ya=document.querySelector("#power"),Df=document.querySelector("#strike"),T_=document.querySelector("#score"),R_=document.querySelector("#notice");let Ce=null,Dn=0,zs=-1;function If(){const i=bi(Ft.x,Ft.z);if(!i?.table||Zt||fe||ze||Ln)return null;const t=Math.max(0,Math.abs(Math.abs(Ft.x)-9.75)-1.18),e=Math.max(0,Math.abs(Ft.z-i.z)-.67);return Math.hypot(t,e)<.87?i.table:null}function Nf(){if(!qn||Ce)return;const i=If();i&&(Ui(),document.pointerLockElement===Pn&&document.exitPointerLock(),Ce=i,i.saved=i.root.position.clone(),Ur.add(i.root),i.root.position.set(0,0,0),i.root.rotation.y=0,Dn=-.03,Ya.value="65",document.body.classList.add("atTable"),Lf.hidden=!1,Bs.style.display="none",Ja())}function Ff(){if(!Ce)return;const i=Ce;i.venue.front.add(i.root),i.root.position.copy(i.saved),i.root.rotation.y=Math.PI/2,Ce=null,zs=-1,Ui(),document.body.classList.remove("atTable"),Lf.hidden=!0,Bs.style.display=""}function Ja(){const i=Ce;T_.textContent="Score "+i.score+"   ·   Shots "+i.shots+"   ·   "+(i.target===8?"Finished":"On "+(i.target?QM[i.target]:"any colour")),R_.textContent=i.rolling?"Balls in motion":i.message,Df.disabled=i.rolling||i.target===8}function Of(){const i=Ce;if(!i||i.rolling||i.target===8)return;const t=.16+Number(Ya.value)*.037;Object.assign(i,{first:0,pots:[],rolling:!0,remainder:0}),i.shots++,i.balls[0].vx=Math.cos(Dn)*t,i.balls[0].vz=Math.sin(Dn)*t,Ja()}function C_(){const i=Ce;if(i){for(const t of i.balls)Object.assign(t,{x:t.hx,z:t.hz,vx:0,vz:0,out:!1});Object.assign(i,{target:1,score:0,shots:0,rolling:!1,message:"Drag to aim"}),Dn=-.03,mf(i),Ja()}}document.querySelector("#ccw").onclick=()=>{Dn-=.004};document.querySelector("#cw").onclick=()=>{Dn+=.004};Fe&&(wc.textContent="Play snooker");wc.onclick=Nf;Df.onclick=Of;document.querySelector("#rack").onclick=C_;document.querySelector("#leaveCue").onclick=Ff;function zf(i){if(!Ce||Ce.rolling)return;const t=Xe?i.clientY:i.clientX,e=Xe?innerWidth-i.clientX:i.clientY,n=Xe?innerHeight:innerWidth,s=Xe?innerWidth:innerHeight,r=Ce.balls[0],a=(2*t/n-1)*_n.right-r.x,o=(2*e/s-1)*_n.top-r.z;Math.hypot(a,o)>.012&&(Dn=Math.atan2(o,a))}function P_(i){const t=Ce,e=Xe?innerHeight:innerWidth,n=Xe?innerWidth:innerHeight,s=Math.max(2.48*n/e,1.35*n/Math.max(100,n-112));if(_n.top=s/2,_n.bottom=-s/2,_n.right=s*e/n/2,_n.left=-_n.right,_n.updateProjectionMatrix(),t.rolling){for(t.remainder+=i;t.rolling&&t.remainder>=1/300;)a_(t,1/300),t.remainder-=1/300;mf(t),t.rolling||Ja()}if(ei.visible=!t.rolling&&t.target!==8,ei.visible){Gl.position.x=-.533-Number(Ya.value)*.0012,Cf.position.x=Gl.position.x+.49;const r=t.balls[0],a=Math.cos(Dn),o=Math.sin(Dn);ei.position.set(r.x,0,r.z),ei.rotation.y=-Dn;let l=Math.min((Os-Ne-Math.sign(a)*r.x)/Math.abs(a),(ii-Ne-Math.sign(o)*r.z)/Math.abs(o));for(const c of t.balls){if(c===r||c.out)continue;const f=c.x-r.x,h=c.z-r.z,u=f*a+h*o,d=f*o-h*a;u>0&&Math.abs(d)<2*Ne&&(l=Math.min(l,u-Math.sqrt(4*Ne*Ne-d*d)))}Pf.scale.x=Uf.position.x=Math.max(.001,l)}Ke.render(Ur,_n)}const U_=document.querySelector("#drinks"),xa=document.querySelector("#grab"),Bf=document.querySelector("#cycleDrink"),Wl=document.querySelector("#putBack"),Ie=new Be;ye.add(Ie);let Zt=null,yn=[],Ki=null,en=0,ha=null;function Er(){const i=bi(Ft.x,Ft.z);if(ha!==i){if(ha)for(const s of ha.servings)s.item.visible=s===Zt,s.base.visible=!1;ha=i}if(yn=[],i)for(const s of i.servings){const r=Math.hypot(Ft.x-s.x,Ft.z-s.z);s.base.visible=r<7,s.item.visible=s===Zt||r<7,r<1.56&&!ze&&!Ln&&(s.dist=r,yn.push(s))}yn.sort((s,r)=>s.dist-r.dist),yn.includes(Ki)||(Ki=null);const t=Zt||Ki||yn[0];if(U_.hidden=!t,!t)return;const e=Zi[t.id][0],n=(Zt?en?"Drinking…":Zt.remaining?"Drink · "+e+"  "+Zt.remaining+"/3":"Empty · "+e:"Pick up · "+e)+(Fe?"":" [G]");xa.textContent!==n&&(xa.textContent=n),xa.disabled=!!Zt&&(!Zt.remaining||!!en),Bf.hidden=!!Zt||yn.length<2,Wl.hidden=!Zt,Wl.disabled=!!en}function kf(){if(!(!qn||Ce||en)){if(Zt)Zt.remaining&&(en=1.48);else{if(Er(),Zt=Ki||yn[0],!Zt)return;Zt.item.visible=!1,Ie.add(Zt.item),Zt.item.visible=!0,Zt.item.position.set(0,0,0),Ki=null,Gf(0)}Er(),Zt&&(Zt.item.visible=!0)}}function Vf(){if(!Zt||en||Ce)return;const i=Zt;i.base.parent.add(i.item),i.item.position.copy(i.base.position),i.item.position.y+=.004,i.item.rotation.set(0,0,0),i.remaining=3,i.item.children[Da[i.id].liquid].scale.y=1,i.item.children[Da[i.id].liquid].visible=!0;const{arm:t,elbow:e}=Ee.limbs[0];t.rotation.set(0,0,1.37),e.rotation.set(0,0,.112),i.item.visible=i.base.visible,Zt=null,Ie.visible=!1,Er()}function Hf(){!Zt&&yn.length>1&&(Ki=yn[(yn.indexOf(Ki||yn[0])+1)%yn.length],Er())}xa.onclick=kf;Bf.onclick=Hf;Wl.onclick=Vf;function Gf(i){if(!Zt)return;const t=Zi[Zt.id][6],e=vf[t],n=en;en=Math.max(0,en-i),n>.58&&en<=.58&&Zt.remaining--;const s=Xt.smoothstep,r=s(1.48-en,0,.55)*s(en,0,.5),a=Zt.item.children[Da[Zt.id].liquid];a.scale.y=Xt.damp(a.scale.y,Zt.remaining/3,12,i),a.visible=a.scale.y>.018,Ie.visible=!0,Zt.item.visible=!0;const{resident:o,limbs:l}=Ee,c=-r*(t>=3?1.08:1.4),f=e*.38;if(Cn||!o.visible){Ie.position.set(.176-.15*r,-.236+(.17-e*Math.cos(c*.82))*r-.04*Math.sin(r*Math.PI),-.39+(.267-e*Math.sin(-c*.82))*r),Ie.position.applyQuaternion(Nt.quaternion).add(Nt.position),Ie.quaternion.copy(Nt.quaternion),Ie.rotateX(-c*.82),Ie.rotateY(-.25*(1-r));return}const{arm:h,elbow:u}=l[0],d=h.parent,m=new R(-.26,fe?1.27:1.136,.315),v=new R(-.01,1.558,.114);m.lerp(v.add(new R(0,-e*Math.cos(c),-e*Math.sin(c))),r);const p=m.clone().add(new R(-.024,f*Math.cos(c),f*Math.sin(c))).sub(h.position),b=p.length(),M=u.position.length(),x=.338;p.normalize();const A=(M*M+b*b-x*x)/(2*b),w=new R(-.65,-1,0);w.addScaledVector(p,-p.dot(w)).normalize();const P=w.multiplyScalar(Math.sqrt(Math.max(0,M*M-A*A))).addScaledVector(p,A);h.quaternion.setFromUnitVectors(u.position.clone().normalize(),P.clone().normalize());const T=p.multiplyScalar(b).sub(P).normalize().applyQuaternion(h.quaternion.clone().invert());u.quaternion.setFromUnitVectors(new R(-1,0,0),T),Ie.position.copy(m).add(d.position).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),Ie.quaternion.copy(o.quaternion),Ie.rotateX(c),Ie.rotateY(.36)}function Wf(){Er(),wc.hidden=!If();const i=fe||wf();if(mr.hidden=!i,!i)return;const t=(fe?"Stand up":i.sofa?"Sit on sofa":"Sit on chair")+(Fe?"":"  [E]");mr.textContent!==t&&(mr.textContent=t)}function qf(){if(qn){if(fe)fe=null,Ft.copy(nu),Nt.rotation.copy(iu),Ee.resident.rotation.y=Nt.rotation.y+Math.PI;else{const i=wf();if(!i)return;nu.copy(Ft),iu.copy(Nt.rotation),fe=i,hr=3.05,Ft.set(i.x,i.top+1.6-.88,i.z),Ee.resident.rotation.y=i.yaw,Nt.rotation.set(Cn?-.08:-.22,i.yaw+(Cn?Math.PI:i.sofa?-.72:i.angle),0,"YXZ")}E_.style.display=fe?"none":"",Ui(),Wf(),Za(0,0,0)}}mr.onclick=()=>{mr.blur(),qf()};function Xf(){un&&Qa(),qn&&(Cn=!Cn,fe&&(Nt.rotation.y=fe.yaw+(Cn?Math.PI:fe.sofa?-.72:fe.angle)),Hl.textContent=Cn?"Third person":"First person",Nt.rotation.x=Xt.clamp(Nt.rotation.x,-1.1,Cn?1.3:.34),Za(0,0,0))}function jf(){qn&&!fe&&ze===0&&Ln===0&&(Ln=4.85)}Hl.onclick=()=>{Hl.blur(),Xf()};eu.onclick=()=>{eu.blur(),jf()};ji.onpointerdown=i=>{qn&&(ji.setPointerCapture(i.pointerId),Ec=i.pointerId,ji.classList.add("active"))};function Kf(){Ec=-1,ji.classList.remove("active")}ji.onlostpointercapture=ji.onpointercancel=ji.onpointerup=Kf;const or=new R,ys=new R;function Za(i,t,e){Qi&&$f(Qi);const{resident:n,walkPose:s,idleNPC:r,footShadow:a}=Ee,o=Math.hypot(t,e),l=o/Math.max(.001,i);if(o>1e-5){const f=Math.atan2(t,e)-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-18*i))}if((Ln||ze)&&(ze+=i*(Ln-7.5*i),Ln-=15*i,ze<=0&&(Ln=ze=0)),n.position.set(Ft.x,Ft.y-1.6+ze,Ft.z),a.position.y=.009-ze/n.scale.y,a.material.opacity=.81-.39*ze,a.visible=!fe,fe?Ee.sitPose():s(o,l,ze),r(Oe),Cn){n.visible=!1,Nt.position.copy(Ft),Nt.position.y+=ze;return}ys.copy(Ft),ys.y+=ze*.68-.42,or.set(0,0,1).applyQuaternion(Nt.quaternion);let c=3.05;for(let f=.12;f<=3.12;f+=.1){const h=ys.x+or.x*f,u=ys.y+or.y*f,d=ys.z+or.z*f;if(fe&&fe.top<0){if(Math.abs(d-bi(fe.x,fe.z).z)>3.45||h<22||h>32.4||u>je+3.8){c=Math.max(0,f-.12);break}continue}if(fe){if(Math.abs(h)>13.6||Math.abs(d-bi(fe.x,fe.z).z)>3.55||u<.65||u>3.05){c=Math.max(0,f-.12);break}continue}if(h>13.55&&bi(h,d)?.underground){const m=h-5,v=m<17?La(m)+2.77:je+3.87;if(!jl(h,d)||u<La(m)+.16||u>v){c=Math.max(0,f-.17);break}continue}if(d>9.8||d<-73.8||u<Ft.y-1.28||Math.abs(h)>4.55&&(u>3.02||!jl(h,d))){c=Math.max(0,f-.16);break}}hr=Math.min(c,Xt.damp(hr,c,9,i)),n.visible=hr>.76,Nt.position.copy(ys).addScaledVector(or,hr)}Nt.rotation.order="YXZ";function Ui(){Kf(),ti.clear(),Ar=br=-1,Xi.set(0,0),Ac.style.transform=""}function Yf(){Ui(),Ft.set(.25,1.61,6.78),Nt.position.copy(Ft),Nt.rotation.set(-.16,.064,0,"YXZ"),ze=Ln=0,Ee&&(Ee.resident.rotation.y=Math.PI+.064,Za(0,0,0))}Yf();const Pn=Ke.domElement,L_=document.querySelector("footer");let Na=!Pn.requestPointerLock;function Tc(){const i=document.pointerLockElement===Pn?"Mouse to look　 /　 Esc to release":Na?"Drag to look":"Click to enable mouse look";L_.textContent="WASD to walk　 /　 "+i+"　 /　 Shift to run　 /　 Space to jump　 /　 V for view"}function Jf(i,t,e){un||(Nt.rotation.y-=i*e,Nt.rotation.x=Xt.clamp(Nt.rotation.x-t*e,-1.3,Cn?1.3:.34))}function ql(){Na=!0,Tc()}document.addEventListener("pointerlockchange",()=>{Ui(),Tc()});document.addEventListener("pointerlockerror",ql);document.addEventListener("mousemove",i=>{document.pointerLockElement===Pn&&Jf(i.movementX,i.movementY,.0023)});Tc();vc();window.onresize=vc;if(Fe){let i=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),n()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const n=()=>requestAnimationFrame(vc);document.addEventListener("fullscreenchange",i),document.addEventListener("webkitfullscreenchange",i),t?.addEventListener?.("change",n),window.visualViewport?.addEventListener("resize",n),e()}window.onblur=()=>{Ui(),document.pointerLockElement===Pn&&document.exitPointerLock()};window.onkeydown=i=>{if(!(!qn||i.altKey||i.ctrlKey||i.metaKey)){if(Ce){if(i.code==="Escape")Ff();else{if(i.target===Ya)return;i.code==="Space"&&i.target?.tagName!=="BUTTON"?(i.preventDefault(),i.repeat||Of()):(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(Dn+=i.code==="ArrowLeft"?-.004:.004)}return}if(i.code==="KeyG"||i.code==="KeyB"||i.code==="KeyR"){i.repeat||(i.code==="KeyG"?kf:i.code==="KeyB"?Hf:Vf)();return}if(i.code==="KeyC"&&!i.repeat){Qa();return}if(i.code==="KeyP"){i.repeat||Nf();return}if(i.code==="KeyE"){i.repeat||qf();return}if(i.code==="Space"){if(i.target?.tagName==="BUTTON"&&document.pointerLockElement!==Pn)return;i.preventDefault(),i.repeat||jf()}else i.code==="KeyV"?i.repeat||Xf():ti.add(i.code)}};window.onkeyup=i=>ti.delete(i.code);window.onpointerdown=i=>{if(Ce){i.target===Pn&&(zs=i.pointerId,Pn.setPointerCapture(zs),zf(i));return}if(qn&&!i.target.closest("button")){if(i.pointerType==="mouse"&&i.target===Pn&&!Na){if(i.button!==0||document.pointerLockElement===Pn)return;try{Promise.resolve(Pn.requestPointerLock()).catch(ql)}catch{ql()}if(!Na)return}Ef.contains(i.target)?Ar=i.pointerId:(br=i.pointerId,kl=i.clientX,Vl=i.clientY),i.target.setPointerCapture(i.pointerId)}};window.onpointermove=i=>{if(Ce){i.pointerId===zs&&zf(i);return}if(i.pointerId===br){const t=i.clientX-kl,e=i.clientY-Vl;Jf(Xe?e:t,Xe?-t:e,.005),kl=i.clientX,Vl=i.clientY}if(i.pointerId===Ar){const t=Ef.getBoundingClientRect(),e=i.clientX-t.x-54,n=i.clientY-t.y-54;Xi.set(Xe?n:e,Xe?-e:n).divideScalar(42).clampLength(0,1),Ac.style.transform="translate("+Xi.x*42+"px,"+Xi.y*42+"px)"}};window.onpointercancel=window.onpointerup=i=>{i.pointerId===zs&&(zs=-1),i.pointerId===br&&(br=-1),i.pointerId===Ar&&(Ar=-1,Xi.set(0,0),Ac.style.transform="")};const Bs=document.createElement("div");Bs.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(Bs);function bi(i,t){if(Math.abs(i)<4.3)return null;const e=Math.floor((8-t)/8);return nn[e*2+(i>0?1:0)]}async function su(i){const[t,e]=(await Pa.get(Qu(1,"base")[i])).trim().split("."),n=Uint8Array.from(atob(t),A=>A.charCodeAt(0)),s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(s).arrayBuffer()),a=new DataView(r.buffer),o=a.getUint32(0,!0),l=a.getUint32(4,!0);if(8+13*o+l*2!==r.length||o>65535)throw Error("Invalid NPC data");const c=new Re,f=new Float32Array(o*3),h=new Float32Array(o*3),u=new Float32Array(o*2),d=new Float32Array(o*3),m=new Float32Array(o*3),v=(A,w)=>r[8+A*o+w]+256*r[8+(A+1)*o+w],g=(A,w)=>A>=2**(w-1)?A-2**w:A;for(let A=0;A<o;A++){const w=A*3;for(let D=0;D<3;D++)f[w+D]=g(v(2*D,A),16)/12e3,h[w+D]=g(r[8+(10+D)*o+A],8)/127;u[A*2]=v(6,A)/65535,u[A*2+1]=v(8,A)/65535;const P=f[w],T=f[w+1],_=f[w+2],y=Xt.smoothstep(T,1.43,1.53),U=Xt.smoothstep(T,1.02,1.4);d[w+1]=.005*U,d[w+2]=.006*U*(1-y),m[w]=y*(.12*_-.0072*P),m[w+2]=y*(-.12*P-.0072*_)}const p=new Uint16Array(l);let b=0;for(let A=0;A<l;A++){if(b=b+a.getUint16(8+o*13+A*2,!0)&65535,b>=o)throw Error("NPC triangle outside vertex range");p[A]=b}c.setIndex(new ge(p,1)),c.setAttribute("position",new ge(f,3)),c.setAttribute("normal",new ge(h,3)),c.setAttribute("uv",new ge(u,2)),c.morphTargetsRelative=!0,c.morphAttributes.position=[new ge(d,3),new ge(m,3)];const M=await new fc().loadAsync("data:image/webp;base64,"+e);M.colorSpace=Ae;const x=new de(c,new An({map:M,side:i?$e:si,alphaTest:i?.42:0,roughness:.78,emissiveMap:M,emissive:7630968}));return x.receiveShadow=!0,x}function D_(i,t){const e=i.geometry.clone(),{position:n,uv:s,normal:r}=e.attributes,a=Xt.smoothstep;for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getY(o),f=n.getZ(o),h=a(c,1.485,1.545),u=Math.exp(-(((c-1.59)/.04)**2));n.setXYZ(o,l*(1+h*(.035+.09*u)),c-.012*h,f*(1-.052*h))}if(!t){let o=function(g,p,b){const M=u.length/3,x=24;p.forEach(([A,w,P,T,_],y)=>{for(let U=0;U<=x;U++){const D=U/x*Math.PI*2,N=Math.sin(D),k=Math.cos(D);if(u.push(g*w+T*N,A,P+_*k),m.push(N,0,k),d.push(b?.3+.04*N:.776+.02*N,b?.31+(A-l)*.8:.14+(A-.06)*.093),U<x&&y>0){const V=M+y*(x+1)+U;c.push(V-x-1,V-x,V,V-x,V+1,V)}}})};const l=.689,c=[],f=new Set,h=e.index.array;for(let g=0;g<h.length;g+=3){const p=[h[g],h[g+1],h[g+2]];if(p.every(b=>b<4500)){if(p.every(b=>n.getY(b)<.689))continue;for(const b of p)n.getY(b)<.689&&f.add(b)}c.push(...p)}for(const g of f)n.setY(g,.689);const u=Array.from(n.array),d=Array.from(s.array),m=Array.from(r.array),v=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const g of[-1,1])o(g,v,!1),o(g,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(c);for(const[g,p,b]of[["position",u,3],["uv",d,2],["normal",m,3]])e.setAttribute(g,new ie(p,b));e.morphAttributes.position=e.morphAttributes.position.map(g=>{const p=new Float32Array(u.length);return p.set(g.array),new ge(p,3)})}return new de(e,i.material)}function I_(i,t){const e=new An({color:15316848,metalness:.35,roughness:.38}),n=new An({color:1475718,roughness:.63}),s=new An({color:3153434,roughness:.63}),r=new An({color:1384748});function a(f,h,u,d,m,v){const g=new de(h,u);return g.position.set(d,m,v),f.add(g),g}a(i,new Tr(.067,24,16),s,0,1.758,-.023).scale.set(1.06,.84,.96),a(i,new Wn(.048,.008,8,32),n,0,1.719,-.016).rotation.x=Math.PI/2;for(let f=0;f<6;f++){const h=a(i,new Wn(.059,.009,7,28),s,0,1.758,-.023);h.rotation.y=f*.53,h.scale.y=.84}for(const f of[-1,1])a(i,new Wn(.031,.0028,8,32),r,f*.037,1.619,.153).scale.y=.87,a(i,new bn(.004,.004,.137),e,f*.071,1.622,.089).rotation.y=-f*.15;a(i,new bn(.015,.003,.003),e,0,1.626,.155);const l=new Ha([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(f=>new R(...f)));a(t,new Rr(l,48,.013,8),r,0,0,0);const c=a(t,new bn(.179,.143,.07),n,-.088,1.018,.146);a(c,new bn(.18,.066,.012),n,0,.033,.041),a(c,new bn(.033,.023,.012),e,0,.002,.052),c.rotation.z=.14}const hn=[];function N_(){const e=new Uint16Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const a=2*Math.PI*(r/256-.5),o=Math.PI*(s/128-.5),l=(d,m,v,g)=>Math.exp(-(((a-d)/v)**2+((o-m)/g)**2)),c=l(-2.7,.19,.13,.53)*6,f=l(.25,.27,.14,.46)*5,h=l(1.98,.52,.32,.15)*7+l(-.9,.65,.4,.1)*4,u=[h+c+.14*f,h*.89+c*.14+f*.73,h*.8+.4*c+f,1];for(let d=0;d<4;d++)e[(s*256+r)*4+d]=Lp.toHalfFloat(u[d])}const n=new Vs(e,256,128,dn,$i);return n.mapping=Ma,n.needsUpdate=!0,n}const lr=ju?N_():null;async function mi(i,t=3,e=null){const[n,s,r]=(await ca(i,t)).split("."),a=Uint8Array.from(atob(n),M=>M.charCodeAt(0)),o=new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip")),l=await new Response(o).arrayBuffer(),[c,f]=new Uint32Array(l,0,2);if(c>65535||8+c*21+f*2!==l.byteLength)throw Error("Invalid FBX part "+i);const h=new Uint8Array(l,8),u=new Re;let d=0;function m(M,x,A,w=1,P=!1){const T=new A(c*x);for(let _=0;_<x;_++){const y=d*c;for(let U=0;U<c;U++){let D=h[y+U];A===Float32Array&&(D+=256*h[y+c+U],M==="position"&&D>=32768&&(D-=65536)),T[U*x+_]=D/w}d+=A===Float32Array?2:1}u.setAttribute(M,new ge(T,x,P))}m("position",3,Float32Array,16e3),m("uv",2,Float32Array,65535),m("normal",3,Int8Array,1,!0),m("skinIndex",4,Uint8Array),m("skinWeight",4,Uint8Array,1,!0),u.setIndex(new ge(new Uint16Array(l.slice(8+c*21)),1));const v=async M=>{const x=await new fc().loadAsync("data:image/webp;base64,"+M);return x.anisotropy=Fe?2:4,x};if(t==="harpy"){const[M,x]=await Promise.all([v(s),v(r)]);M.colorSpace=Ae;const A=new yi(u,new An({map:M,normalMap:x,normalScale:new ut(.48,.48),side:$e,roughness:.57,envMap:lr,envMapIntensity:.54}));return A.name="harpy",A.receiveShadow=!0,A.frustumCulled=!1,A}if(t===9){const[M,x]=await Promise.all([v(s),v(r)]);M.colorSpace=x.colorSpace=Ae;const A={Skin:{map:e[0].material.map,normalMap:e[0].material.normalMap,normalScale:new ut(.5,.5)},Eyes:{map:e[1].material.map,roughness:.21},"Honey brown":{color:8737586},Ivory:{map:M,roughness:.39},Sand:{map:x,roughness:.72},Camel:{color:10844245,roughness:.32},Sash:{color:7357222},Brass:{color:16235878,metalness:.78,roughness:.23},Scarf:{color:15911835}};let w=0;const P=Xu.groups.map(([_,y],U)=>(u.addGroup(w,y,U),w+=y,new An({side:$e,roughness:.55,envMap:lr,envMapIntensity:.5,...A[_]})));if(w!==f)throw Error("Invalid Mira material groups");const T=new yi(u,P);return T.name="mira",T.receiveShadow=!0,T.frustumCulled=!1,T}const g=await v(i==="body"?await ca(xc?"ultra":"skin"):s);g.colorSpace=Ae;const p=i==="body"?new d0({map:g,normalMap:await v(await ca("normal")),normalScale:new ut(.85,.85),roughnessMap:await v(await ca("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:lr,envMapIntensity:.86,side:$e}):new An({map:g,roughness:i==="eyes"?.24:.76,side:$e});r&&(p.normalMap=await v(r),p.normalScale.setScalar(.55)),(i==="eyes"||i==="hair")&&(p.envMap=lr,p.envMapIntensity=i==="eyes"?1.1:.35,p.roughness=i==="eyes"?.16:.42),i==="hair"&&(p.alphaTest=.37,p.alphaToCoverage=!0),t!==3&&(p.envMap=lr,p.envMapIntensity=.43,p.roughness=.52,i==="kai"||i==="lin"?O_(p,t===6):i==="brown"||i==="hazel"?p.roughness=.16:(p.alphaTest=.32,p.color.set(t===5?4731178:6564150)));const b=new yi(u,p);return b.name=i,b.receiveShadow=!0,b.frustumCulled=!1,b}function F_(i){return i.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",n=e?t.geometry.clone():t.geometry,s=t.material.clone();if(t.name==="hair"&&s.color.set(4597046),e){const a=n.attributes.position,o=new Float32Array(a.count),l=Xt.smoothstep;for(let c=0;c<a.count;c++){const f=Math.abs(a.getX(c)),h=a.getY(c),u=a.getZ(c),d=l(u,-.05,.09),m=1.334+d*(.076+.03*l(f,0,.078))-.075*l(f,.115,.18),v=Math.min(h-1.229,m-h,.184-f),g=Math.min(h-1.292,1.517-h,.013-Math.abs(f-.092-.019*l(h,1.32,1.5))),p=1.043+.033*l(f,.04,.175),b=.802+(.136+.044*d)*l(f,.032,.192),M=Math.min(p-h,h-b,.218-f);if(o[c]=Math.max(v,g,M),v>0&&u>.17){const x=l(v,0,.028);a.setZ(c,u+x*(.003-.84*Math.max(0,u-.246)))}h>1.505&&h<1.623&&a.setX(c,a.getX(c)*(1-.084*Math.sin((h-1.505)*Math.PI/.118)))}n.setAttribute("fabricDistance",new ge(o,1)),s.color.set(16769743),s.customProgramCacheKey=()=>"mali-swimwear-v1",s.onBeforeCompile=c=>{c.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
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
     `)}}const r=new yi(n,s);return r.name=t.name,r.receiveShadow=!0,r.frustumCulled=!1,r})}const Wi=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function O_(i,t){i.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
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
  `)}}function Zf(i){const t=i.getAttribute("normal");i.deleteAttribute("normal"),i.computeVertexNormals();const e=i.getAttribute("normal"),n=new R;for(let s=0;s<e.count;s++)n.fromBufferAttribute(e,s),n.lengthSq()<.5&&(n.fromBufferAttribute(t,s),n.lengthSq()<.5&&n.set(0,1,0),n.normalize(),e.setXYZ(s,n.x,n.y,n.z))}function Qf(i){const e=new Uint8Array(262144);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const a=(s*256+r)*4,o=(r*157+s*97+r*s*17)%113/113,l=i?(r+s)%8<4:(r>>2^s>>2)&1,c=i?r%64<3||s%64<3:(r+s)%128<3,f=Math.floor(180+l*38+o*30-(c?43:0));e[a]=e[a+1]=e[a+2]=f,e[a+3]=255}const n=new Vs(e,256,256);return n.wrapS=n.wrapT=Us,n.generateMipmaps=!0,n.minFilter=Vn,n.magFilter=fn,n.needsUpdate=!0,n}function z_(i){return i.map(t=>{const e=t.geometry.clone(),n=t.material.clone(),s=e.attributes.position,r=Xt.smoothstep;for(let o=0;o<s.count;o++){let l=s.getX(o),c=s.getY(o),f=s.getZ(o);const h=r(c,1.535,1.58)*(1-r(c,1.595,1.67));if(l*=1+.135*h,f+=.008*h*r(f,.01,.06),t.name==="parted"){const u=r(c,1.71,1.8);c+=u*(.03+.012*Math.cos(72*l)),l+=.026*u,f+=.021*u}if(t.name==="kai"){const u=r(c,.89,1.04)*(1-r(c,1.43,1.52))*(1-r(Math.abs(l),.17,.24));l*=1+.115*u,f*=1+.15*u;const d=r(c,.095,.2)*(1-r(c,.73,.92));if(l+=(l-Math.sign(l)*.082)*d*.17,f*=1+.15*d,c<.15){const m=1-r(c,.085,.15);l+=(l-Math.sign(l)*.082)*m*.17,f*=1+m*.095,c+=.012*m*r(c,.014,.045)}}s.setXYZ(o,l,c,f)}if(Zf(e),t.name==="parted"&&n.color.set(16768957),t.name==="kai"){n.color.set(16777215);const o=Qf(!1);n.envMapIntensity=.64,n.customProgramCacheKey=()=>"arin-woven-2",n.onBeforeCompile=l=>{l.uniforms.uTextile={value:o},l.vertexShader=`varying vec3 vCut;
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
    `)}}const a=new yi(e,n);return a.name="arin-"+t.name,a.receiveShadow=!0,a.frustumCulled=!1,a})}function B_(i){return i.map(t=>{const e=t.geometry.clone(),n=t.material.clone(),s=e.attributes.position,r=Xt.smoothstep;for(let o=0;o<s.count;o++){let l=s.getX(o),c=s.getY(o),f=s.getZ(o);const h=r(c,1.46,1.52)*(1-r(c,1.53,1.59));if(l*=1+.09*h,f+=h*.006*r(f,-.04,.01),t.name==="longhair"){const u=r(c,1.64,1.735);l-=.022*u,c+=.018*u;const d=1-r(f,-.115,-.06);c+=d*.055*(1-r(c,1.49,1.64)),f-=.018*d}if(t.name==="lin"){const u=r(c,.96,1.09)*(1-r(c,1.4,1.49))*(1-r(Math.abs(l),.13,.21));l*=1+.105*u,f+=.12*u*(f+.065);const d=r(c,.085,.19)*(1-r(c,.68,.92));l+=(l-Math.sign(l)*.082)*.24*d,f+=(f+.05)*.25*d;const m=1-r(c,.06,.13);l+=(l-Math.sign(l)*.082)*.135*m,f+=.012*m*r(f,-.025,.05)}s.setXYZ(o,l,c,f)}if(Zf(e),t.name==="longhair"&&n.color.set(16762018),t.name==="lin"){n.color.set(16777215);const o=Qf(!0);n.envMapIntensity=.64,n.customProgramCacheKey=()=>"nara-teal-twill-v2",n.onBeforeCompile=l=>{l.uniforms.uTextile={value:o},l.vertexShader=`varying vec3 vTailor;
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
    `)}}const a=new yi(e,n);return a.name="nara-"+t.name,a.receiveShadow=!0,a.frustumCulled=!1,a})}function Bn(i,t,e=!1,n=!1,s=null){const r=new Be,a=s?.profile??Ra[(s?.id??(n?4:e?3:t?2:1))-1];r.name=a.title,r.visible=!1,ye.add(r);const o=[],l=new Be;r.add(l);const c=new Dl,f=[];function h(T,_,y,U){const D=new Dl;return D.position.set(_,y,U),T.add(D),D}const u=[c];for(const T of[-1,1]){const _=h(c,T*.09,.94,0),y=h(_,0,-.42,0),U=h(y,0,-.42,0),D=h(c,T*.156,1.406,0),N=h(D,T*.064,-.25,-.025);f.push({hip:_,knee:y,ankle:U,arm:D,elbow:N}),u.push(_,y,U,D,N)}let d;if(e){for(const[T,_]of[-1,1].entries()){const{hip:y,knee:U,ankle:D,arm:N,elbow:k}=f[T];if(s){y.position.set(_*.082,...s.hip),U.position.set(0,...s.knee),D.position.set(0,...s.foot),N.position.set(_*s.shoulder[0],s.shoulder[1],s.shoulder[2]),k.position.set(_*s.elbow[0],0,s.elbow[1]);continue}y.position.set(_*.055,.961,-.003),U.position.set(_*.061,-.46,.015),D.position.set(_*.011,-.395,-.019),N.position.set(_*.162,1.404,.02),k.position.set(_*.143,-.21,-.008)}d=h(c,0,...s?s.neck:[1.5,.008]),u.push(d)}function m(T){const _=T.geometry,y=_.attributes.position,U=new Uint16Array(y.count*4),D=new Float32Array(y.count*4),N=Xt.smoothstep;for(let V=0;V<y.count;V++){const W=y.getX(V),Y=y.getY(V),B=4*V,et=W<0?1:6,st=N(Math.abs(W),.149,.172)*N(Y,t?.72:.65,t?.748:.72)*(1-N(Y,1.32,1.47)),ft=(1-st)*(1-N(Y,.83,1.03))*N(Math.abs(W),0,.05),wt=1-N(Y,.45,.58),kt=1-N(Y,.065,.15),Ot=1-N(Y,1.1,1.21);U[B+1]=et,U[B+2]=et+1,U[B+3]=et+2,D[B]=1-ft,D[B+1]=ft*(1-wt),D[B+2]=ft*(wt-kt),D[B+3]=ft*kt,st>0&&(U[B+2]=et+3,U[B+3]=et+4,D[B]=1-st-ft,D[B+2]=st*(1-Ot),D[B+3]=st*Ot)}_.setAttribute("skinIndex",new ge(U,4)),_.setAttribute("skinWeight",new ge(D,4));const k=new yi(_,T.material);return k.add(c),k.bind(new Aa(u)),k.receiveShadow=!0,k.frustumCulled=!1,k}const v={phase:0,speed:0,pause:a.pause,goal:new R(a.goal[0],0,a.goal[1]),pace:1.04,blocked:0};function g(){const T=r.position,_=v.goal;do _.set((Math.random()-.5)*7.3,0,Xt.clamp(T.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(_.x-T.x,_.z-T.z)<4);v.pace=(t?.77:.86)+Math.random()*.4}function p(T,_,y=0){const U=s?.id===7?Xt.smoothstep(_,2.4,5):0,D=s?.id===7?1.48+.92*U:t?.99:1.08;v.phase=(v.phase+T/D)%1;const N=Xt.smoothstep(_,0,.79),k=Math.sin(v.phase*Math.PI*2),V=N*(.012+.037*(1-k*k));c.position.set(.021*k*N,-V,0);for(let W=0;W<2;W++){const{hip:Y,knee:B,ankle:et,arm:st,elbow:ft}=f[W],wt=(v.phase+W*.5)%1,kt=Math.max(0,wt*2-1),Ot=N*Math.min(.405,D*.25)*(wt<.5?1-4*wt:-Math.cos(Math.PI*kt)),zt=N*(.096+.085*U)*Math.sin(Math.PI*kt)**2,j=.84-V-zt,J=Math.acos(Math.min(1,Math.hypot(j,Ot)/.84));Y.rotation.x=-Math.atan2(Ot,j)-J,B.rotation.x=2*J,et.rotation.x=-Y.rotation.x-B.rotation.x,st.rotation.x=Ot*.94,ft.rotation.x=-N*.13-Ot*.23-U*.55,y>0&&(Y.rotation.x-=y*(W?.34:.67),B.rotation.x+=y*.8,st.rotation.x+=y*(W?-.4:.4))}l.position.copy(c.position)}function b(){c.position.set(0,0,0);for(const{hip:T,knee:_,ankle:y,arm:U,elbow:D}of f)T.rotation.x=-1.52,_.rotation.x=1.66,y.rotation.x=-.14,U.rotation.x=-.32,D.rotation.x=-.91}function M(T){if(!r.visible)return;const _=r.position,y=v,U=y.goal,D=U.x-_.x,N=U.z-_.z,k=Math.hypot(D,N);if(y.pause>0){y.pause-=T,y.pause<=0&&k<.35&&g(),p(0,0);return}if(k<.05){y.pause=1+Math.random()*3,y.speed=0,p(0,0);return}const V=Ft.x-_.x,W=Ft.z-_.z,Y=(V*D+W*N)/k,B=(V*N-W*D)/k;let et=Math.atan2(D,N);if(Y>0&&Y<1.75&&Math.abs(B)<.98){const J=Math.abs(_.x)>2.9?-Math.sign(_.x*N||1):B>=0?-1:1;et+=J*1.29*(1-Math.abs(B))*(1-Y/2.4)}for(const J of hn){if(J.resident===r)continue;const dt=J.resident.position,Pt=dt.x-_.x,_t=dt.z-_.z,Kt=(Pt*D+_t*N)/k,we=(Pt*N-_t*D)/k;Kt>0&&Kt<2&&Math.abs(we)<.94&&(et+=(we>.04?-1:1)*1.38*(1-Math.abs(we))*(1-Kt/2.5))}const st=et-r.rotation.y,ft=Math.atan2(Math.sin(st),Math.cos(st));r.rotation.y+=Xt.clamp(ft,-T*3.3,T*3.3);const wt=Math.min(y.pace,k*2.6)*Math.max(0,Math.cos(ft));y.speed+=Xt.clamp(wt-y.speed,-T*3,T*1.8);const kt=Xt.clamp(_.x+Math.sin(r.rotation.y)*T*y.speed,-3.88,3.88),Ot=Xt.clamp(_.z+Math.cos(r.rotation.y)*T*y.speed,-71,7);let zt=Math.hypot(kt-_.x,Ot-_.z);const j=Math.hypot(kt-Ft.x,Ot-Ft.z);j<.66&&j<Math.hypot(V,W)&&(zt=0);for(const J of hn){if(J.resident===r)continue;const dt=J.resident.position;Math.hypot(kt-dt.x,Ot-dt.z)<.76&&(zt=0)}zt>0&&_.set(kt,_.y,Ot),y.blocked=zt<T*.08?y.blocked+T:0,y.blocked>1.15&&(g(),y.blocked=0),p(zt,zt/Math.max(T,1e-4))}if(e){r.add(c),c.updateMatrixWorld(!0);const T=new Aa(u);for(const _ of i)_.bind(T),r.add(_);for(const[_,y]of[-1,1].entries())if(s?.id!=="harpy"){if(s){f[_].arm.rotation.z=-y*(s.id===9?1.24:s.id===8?1.32:s.id===6?1.36:s.id===7?1.37:1.43),f[_].elbow.rotation.z=-y*.112;continue}f[_].arm.rotation.z=-y*.352,f[_].elbow.rotation.z=-y*.15}s?.id===8&&r.scale.set(1.035,.987,1.06),s?.id===7&&r.scale.set(1.055,1.032,1.055),n&&(r.scale.set(.965,.943,.97),v.pace=.94)}else{const T=m(i[0]);o.push(T,i[1]),r.add(T),l.add(i[1])}r.position.set(...a.spawn.slice(0,3)),r.rotation.y=a.spawn[3],r.visible=!0,mn.shadow.needsUpdate=!0;const x=_e;_e=r,As(0,.009,0,.83,.62,.81),_e=x;function A(T){if(e){s&&(T+=a.pause*2),n&&(T+=3.4),d.rotation.y=Math.sin(T*.67)*.16,d.rotation.x=Math.cos(T*1.52)*.024;return}t&&(T+=2.19);for(const _ of o)_.morphTargetInfluences[0]=Math.sin(T*1.78)*.5+.5,_.morphTargetInfluences[1]=Math.sin(T*.64)*.65+.18*Math.sin(T*1.17)}const w=new Be;t&&(r.scale.set(.98,.916,.97),l.add(w),I_(w,l));const P=s?.id==="harpy"?[1.517,.088]:e?s?s.id===5?[1.645,.106]:[1.568,.063]:[1.616,.144]:[1.562,.15];return{resident:r,limbs:f,walker:l,lip:new R(0,...P),reach:q_(s?.id??(e?3:1)),stroll:v,animatedParts:o,roam:M,idleNPC:A,head:w,walkPose:p,sitPose:b,footShadow:r.children.find(T=>T.geometry===sf)}}async function k_(){const i=await mi("harpy","harpy"),e=Bn([i],!1,!0,!1,{id:"harpy",profile:Kl,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]});hn.push(e)}const jo=new WeakMap;function V_(i){if(i.index.count<4500)return i;if(jo.has(i))return jo.get(i);const{position:t,uv:e}=i.attributes,n=new Map,s=new Uint32Array(t.count),r=[];for(let l=0;l<t.count;l++){const c=t.getY(l)>1.48?.018:.034,f=Math.round(t.getX(l)/c)+128*Math.round(t.getZ(l)/c)+16384*Math.round(t.getY(l)/c);let h=n.get(f);h===void 0&&(n.set(f,l),h=l),s[l]=Math.abs(e.getX(l)-e.getX(h))+Math.abs(e.getY(l)-e.getY(h))<.072?h:l}const a=i.index.array;for(let l=0;l<a.length;l+=3){const c=s[a[l]],f=s[a[l+1]],h=s[a[l+2]];c!==f&&c!==h&&f!==h&&r.push(c,f,h)}const o=new Re;for(const[l,c]of Object.entries(i.attributes))o.setAttribute(l,c);return o.setIndex(r),jo.set(i,o),o}function ru(i){const t=[],e=[16777215,16748203,8760063,14263039,16764816,9306111];function n(o,l,c,f,h){const d=hn[o].resident.children.filter(b=>b.isSkinnedMesh).map(b=>{const M=b.material.clone();if(M.onBeforeCompile=b.material.onBeforeCompile,M.customProgramCacheKey=b.material.customProgramCacheKey,/body|eye|kai|lin|hair/i.test(b.name)||M.color.multiply(new Rt(e[h%6])),f==="dj"){const A=M.onBeforeCompile,w=M.customProgramCacheKey();M.customProgramCacheKey=()=>w+"-b1-shirt",M.onBeforeCompile=function(P,T){A.call(this,P,T),P.fragmentShader=P.fragmentShader.replace("vec3(0.012,0.044,0.14)","vec3(.012,.009,.016)")}}else f==="dancer"&&M.emissive&&M.map&&(M.emissiveMap=M.map,M.emissive.set(10686520));const x=new yi(b.geometry,M);return x.name=b.name,x.frustumCulled=!1,x.userData.detail=b.geometry,x.userData.far=f==="dj"?b.geometry:V_(b.geometry),x}),m=o===4?Wi[0]:o===5?Wi[1]:o===6?{...Wi[1],id:8}:null,v=Bn(d,!1,!0,o===3,m);i.lower.add(v.resident),v.resident.position.set(l,je+(f==="dj"?.428:.023),-c);const g=h*2.39996;v.resident.scale.multiplyScalar(f==="dj"?h===1?.94:1:.98+.063*Math.sin(g));const p=f==="dj"?0:Math.PI+.52*Math.cos(g);v.resident.rotation.y=p,v.resident.name="B1 "+f+" "+h,t.push({n:v,x:l,d:c,yaw:p,phase:g,kind:f,variant:h,rest:v.limbs.map(b=>b.arm.rotation.z)})}if(i.velvet){n(5,-1.06,26,"performer",1),n(6,1.06,26,"performer",2),i.troupe=t;return}n(4,-.44,26.15,"dj",1),n(4,.44,26.14,"dj",2);const s=[5,4,6,3,4,5,6,4,5,2,6,4,5],r=Fe?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27],a=Fe?7:9;for(let o=0;o<a;o++)for(let l=0;l<r.length;l++){const c=o*r.length+l,f=17.87+o*(5.98/(a-1))+.11*Math.sin(c*2.47);!o&&r[l]>1.4||n(s[(c+4*o)%s.length],r[l]-(l===0?.17:0)+.085*Math.cos(c*1.84),f,"dancer",c+3)}i.troupe=t}function H_(i,t,e){const n=i.lower.visible&&e.x>18,s=t*2*Math.PI*128/60;for(const{n:r,x:a,d:o,yaw:l,phase:c,kind:f,variant:h,rest:u}of i.troupe){const d=r.resident;if(d.visible=n,!n)continue;const m=f==="dj",v=s+c,g=Math.sin(v*.5+c),p=.5+.5*Math.sin(v),b=r.limbs[0].hip.parent,M=Math.hypot(e.x-5-o,e.z-i.z-a);for(const A of d.children)A.isSkinnedMesh&&(A.geometry=!un&&M<1.65?A.userData.detail:A.userData.far);const x=m||un?0:Math.sign(i.z+a-e.z)*.43*(1-Xt.smoothstep(M,.18,.7));if(d.position.x=a+x,!un&&!m&&Math.hypot(e.x-5-o,e.z-i.z-d.position.x)<.36){d.visible=!1;continue}d.rotation.y=l+.17*g,b.position.set(.033*g,-(m?.016:.044)*p,0),b.rotation.z=.042*g,r.idleNPC(t+c);for(let A=0;A<2;A++){const{arm:w,elbow:P,hip:T,knee:_,ankle:y}=r.limbs[A],U=2*A-1,D=m?0:Xt.smoothstep(Math.sin(.164*v+U*2+c),-.22,.67),N=.08+(m?.1:.24)*p;T.rotation.x=-N+.043*g*U,_.rotation.x=N*2,y.rotation.x=-N,w.rotation.z=u[A]+U*(m?.04:.16+.13*D),w.rotation.x=m?-.59+.16*Math.sin(v*.43+U):-.17-D*2.36+.13*g*U,P.rotation.x=m?-.85+.21*Math.cos(v*.43+U):-.84+.51*D+.17*Math.cos(v+U)}}}const Ts=document.querySelector("#djView");let un=!1;const au=new rn;function Qa(){!un&&Ts.hidden||(un?(Nt.rotation.copy(au),Nt.fov=70,Nt.updateProjectionMatrix()):au.copy(Nt.rotation),un=!un,Ts.textContent=un?"Exit DJ view":"DJ view",Ts.blur())}Ts.onclick=Qa;function G_(i){const t=nn[3];if(Ts.hidden=Ft.x<22.1||bi(Ft.x,Ft.z)!==t,un&&(i||Ts.hidden||ze)&&Qa(),!un)return;Ee.resident.visible=!1,Ie.visible=!1;const e=Math.max(52,2*Math.atan(.73/Nt.aspect)*180/Math.PI);Nt.fov!==e&&(Nt.fov=e,Nt.updateProjectionMatrix()),Nt.position.set(32.77,je+2.55,t.z),Nt.rotation.set(-.23,Math.PI/2,0,"YXZ")}const W_=Promise.all([...Pa.values(),...Zu]).then(async()=>{Ca(92,"Preparing characters · "+Ju);const i=await Promise.all([su(0),su(1)]),t=i.map((o,l)=>D_(o,l===1));hn.push(Bn(i,!1),Bn(t,!0));const e=await Promise.all([mi("body"),mi("jean"),mi("shirt"),mi("eyes"),mi("hair")]);hn.push(Bn(e,!1,!0),Bn(F_(e),!1,!0,!0));let n,s,r;for(const o of Wi){const l=await Promise.all(o.parts.map(c=>mi(c,o.id)));o.id===5&&(n=z_(l)),o.id===6&&(r=l,s=B_(l)),hn.push(Bn(l,!1,!0,!1,o))}Ee=Bn(n,!1,!0,!1,{...Wi[0],id:7}),Yf(),hn.push(Bn(s,!1,!0,!1,{...Wi[1],id:8}));const a=await mi("mira",9,r);hn.push(Bn([a],!1,!0,!1,{...Wi[1],id:9})),await k_(),ru(nn[3]),ru(nn[5]),Pa.clear()});function q_(i){return i==="harpy"?new R(.069,-.264,-.024):i<=2?new R(.012,-.362,.152):i<=4?new R(.198,-.345,0):i===5?new R(.441,0,.061):new R(.36,0,.057)}const Xl=1.55,ou=.52;let Qi=null;function X_(i){if(!i.bag.length){i.bag=["hand","arm","shoulder"];for(let t=2;t>0;t--){const e=Math.floor(Math.random()*(t+1));[i.bag[t],i.bag[e]]=[i.bag[e],i.bag[t]]}i.bag[2]===i.spot&&([i.bag[0],i.bag[2]]=[i.bag[2],i.bag[0]])}i.spot=i.bag.pop(),i.from=i.to??0,i.to=i.spot==="hand"?1:i.spot==="arm"?.26+Math.random()*.24:0,i.start=i.tap,i.next=i.tap+2.1+Math.random()*.85}function wr(i,t,e,n){const s=i.limbs[0].arm.parent,r=i.limbs[0].hip.position.y;s.quaternion.setFromAxisAngle(t,e),s.position.set(0,-r,0).applyQuaternion(s.quaternion),s.position.y+=r-n;const a=Math.acos(Math.max(0,1-n/.91));for(const o of i.limbs)o.hip.quaternion.copy(s.quaternion).invert(),o.hip.rotateX(-a),o.knee.rotation.x=2*a,o.ankle.rotation.x=-a;i.walker.position.copy(s.position),i.walker.quaternion.copy(s.quaternion)}const Fa=new R(1,0,0);function $f(i){i.leaning&&(wr(i.npc,Fa,0,0),wr(Ee,Fa,0,0),i.leaning=!1)}function j_(i,t){const e=i.npc.resident,n=Ee.resident,s=i.npc.lip,r=new R(.081*i.sign,1.635,.043);n.localToWorld(r);const a=e.position.clone().sub(r);a.y=0;const o=a.length();a.normalize().applyQuaternion(n.quaternion.clone().invert());const l=new R(a.z,0,-a.x),c=i.npc.limbs[0].hip.position.y,f=s.y-c,h=o-s.z*e.scale.z-.008,u=Math.min(.42,Math.max(0,h*.64)),d=(f*Math.sin(u)+s.z*Math.cos(u))*e.scale.z,m=new R(.081*i.sign,0,.043).dot(a);let v=Math.asin(Xt.clamp((o-d-.005)/.69,0,.58));for(let A=0;A<2;A++){const w=.665*Math.sin(v)+m*(1-Math.cos(v));v+=Xt.clamp((o-d-.005)/n.scale.x-w,-.035,.035)}const g=Math.atan2(r.x-e.position.x,r.z-e.position.z),p=Math.atan2(n.position.x-e.position.x,n.position.z-e.position.z),b=g-p;e.rotation.y=p+t*Math.atan2(Math.sin(b),Math.cos(b));const M=(c+f*Math.cos(u)-s.z*Math.sin(u))*e.scale.y,x=r.y-n.scale.y*(.665*(1-Math.cos(v))+m*Math.sin(v))-M;if(wr(i.npc,Fa,u*t,Math.max(0,-x)*t),wr(Ee,l,v*t,Xt.clamp(x/Ee.resident.scale.y,0,.23)*t),Zt&&n.visible&&!Cn){const A=Ee.limbs[0].arm.parent;n.worldToLocal(Ie.position),Ie.position.applyQuaternion(A.quaternion).add(A.position),n.localToWorld(Ie.position),Ie.quaternion.premultiply(n.quaternion.clone().invert()).premultiply(A.quaternion).premultiply(n.quaternion)}i.leaning=!0}function K_(i){i.tap>=i.next&&X_(i);const t=Ee.limbs[i.sign>0?1:0],e=t.arm.getWorldPosition(new R),n=t.elbow.getWorldPosition(new R),s=t.elbow.localToWorld(new R(.345*i.sign,0,.045)),r=Xt.smoothstep(i.tap-i.start,0,.72);let a=Xt.lerp(i.from,i.to,r);Zt&&i.sign<0&&en&&(a=Math.min(a,.42));const o=a<.5?e.lerp(n,a*2):n.lerp(s,2*a-1),l=i.npc.resident.position.clone().sub(o);return l.y=0,o.addScaledVector(l.normalize(),.077-.038*a),o.y+=.035*(1-a),o}function lu(i){i.limb.arm.quaternion.copy(i.restArm),i.limb.elbow.quaternion.copy(i.restElbow),i.npc.stroll.speed=0,i.npc.stroll.pause=.25,i.npc.stroll.blocked=0,i.npc.passed=i.tap>0&&Math.hypot(Ft.x-i.npc.resident.position.x,Ft.z-i.npc.resident.position.z)<=Xl,i.npc.retry=i.npc.passed?0:1.25,Qi=null}function Y_(i){const e=i.resident.position.clone().sub(Ee.resident.position),n=new R(1,0,0).applyQuaternion(Ee.resident.quaternion),s=n.dot(e)>=0?1:-1,a=new R(-e.z,0,e.x).dot(n)*s>=0?1:-1,o=i.limbs[a===1?1:0],l=o.arm.quaternion.clone(),c=o.elbow.quaternion.clone(),f=i.reach.clone();f.x*=a,Qi={npc:i,limb:o,restArm:l,restElbow:c,side:a,sign:s,reach:f,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}}function J_(i,t,e){const{npc:n,limb:s,restArm:r,restElbow:a,side:o,sign:l,reach:c}=i,f=n.resident,h=f.position,{arm:u,elbow:d}=s,m=Ft.x-h.x,v=Ft.z-h.z,g=Math.hypot(m,v);if($f(i),i.age+=t,!i.withdraw&&(!e||g>1.92||!i.tap&&i.age>4||i.tap&&(g>.79||Math.hypot(Ft.x-i.anchor.x,Ft.z-i.anchor.z)>.018))&&(i.withdraw=1),i.withdraw){const B=1-Math.exp(-18*t);u.quaternion.slerp(r,B),d.quaternion.slerp(a,B),i.withdraw+=t,i.withdraw>=1.27&&lu(i);return}const p=Math.atan2(m,v)-f.rotation.y,b=Math.atan2(Math.sin(p),Math.cos(p));if(f.rotation.y+=Xt.clamp(b,-t*5,t*5),!i.tap){const B=Math.min(Math.max(0,g-.66),t*.94*Math.max(0,Math.cos(b))),et=l*(-m*Math.cos(Ee.resident.rotation.y)+v*Math.sin(Ee.resident.rotation.y)),st=et<.54&&g<1.28&&Math.abs(b)<.42,ft=st?Math.min(B,.36*t):B,wt=st?Math.min(.72*t,.55-et)*o:0,kt=h.x+(m*ft+v*wt)/(g||1),Ot=h.z+(v*ft-m*wt)/(g||1);if((B>0||wt)&&(Math.abs(kt)>3.88||Ot>7||Ot<-71||hn.some(j=>{const J=j.resident.position;return j!==n&&Math.hypot(J.x-kt,J.z-Ot)<.76}))){lu(i);return}h.set(kt,h.y,Ot);const zt=Math.hypot(ft,wt);if(n.walkPose(zt,zt/Math.max(t,.001)),st||g>.674||Math.abs(b)>.12)return;i.anchor=Ft.clone(),n.walkPose(0,0),r.copy(u.quaternion),a.copy(d.quaternion)}i.tap+=t,i.tap>=ou+10.1&&i.kiss<2.25&&(i.kiss||!en)&&(i.kiss+=t);const M=Xt.smoothstep(i.kiss,0,.85)*(1-Xt.smoothstep(i.kiss,1.35,2.2)),x=K_(i);f.worldToLocal(x);const A=x.sub(u.position),w=d.position.length(),P=c.length(),T=Math.sqrt(Math.max(0,(w+P-.006)**2-A.x**2-A.z**2)),_=Xt.clamp(-A.y-T,0,.195);M>0?j_(i,M):_>0&&(wr(n,Fa,0,_),i.leaning=!0,A.y+=_);const y=A.length();A.normalize();const U=Math.min(w+P-.002,Math.max(.16,y)),D=(U*U+w*w-P*P)/(2*U),N=new R(o*.68,-1,0);N.addScaledVector(A,-N.dot(A)).normalize(),N.multiplyScalar(Math.sqrt(Math.max(0,w*w-D*D))).addScaledVector(A,D);const k=new Ai().setFromUnitVectors(d.position.clone().normalize(),N.clone().normalize()),V=A.multiplyScalar(U).sub(N).normalize().applyQuaternion(k.clone().invert()),W=new Ai().setFromUnitVectors(c.clone().normalize(),V),Y=Xt.smoothstep(i.tap,.07,ou)*(1-.98*M);u.quaternion.copy(r).slerp(k,Y),d.quaternion.copy(a).slerp(W,Y)}function Z_(i){const t=qn&&!!Ee&&!Ce&&!fe&&!ze&&!Ln&&Math.abs(Ft.x)<4.12;let e=null,n=Xl;for(const s of hn){const r=s.resident.position,a=Math.hypot(Ft.x-r.x,Ft.z-r.z);if(a>Xl&&(s.passed=!1,s.retry=0),s.retry>0){s.retry-=i;continue}!t||Qi||s.passed||!s.resident.visible||a>n||(e=s,n=a)}return e&&Y_(e),t}function Q_(i,t){const e=Z_(i);for(const n of hn)Qi?.npc===n?J_(Qi,i,e):n.roam(i),n.idleNPC(t),n.animatedParts.length&&(n.head.rotation.y=.12*n.animatedParts[1].morphTargetInfluences[1],n.head.position.y=.005*n.animatedParts[1].morphTargetInfluences[0])}function cu(i,t){for(const{resident:e}of hn)if(Math.hypot(i-e.position.x,t-e.position.z)<.49)return!1;return jl(i,t)}function jl(i,t){if(t>7.5||t<-71.5)return!1;const e=bi(i,t);if(!e)return!0;const n=Math.abs(i)-5,s=e.side*(t-e.z);return n<-.46?!0:e.underground&&n>8.55?e.velvet?jM(s,n):cf(s,n):n>8.58||Math.abs(s)>3.52?!1:!e.obstacles.some(([r,a,o,l])=>s>r&&s<a&&n>o&&n<l)}let Oe=0;function $_(i){Oe+=i;const t=Ft,e=fe?0:i*(Ec!==-1||ti.has("ShiftLeft")||ti.has("ShiftRight")?5:2.4),n=Math.ceil(e/.09)||1;for(let h=0;h<n;h++){const u=t.x+gr.x*e/n,d=t.z+gr.z*e/n;cu(u,t.z)&&(t.x=u),cu(t.x,d)&&(t.z=d)}for(const h of nn){const u=Math.abs(t.z-h.z)<85&&(Math.abs(t.x)<6.5||h.side===Math.sign(t.x)||Math.abs(t.z-h.z)<26);h.stock.visible=Math.abs(t.z-h.z)<18,h.front.visible=h.instances.visible=u}const s=bi(t.x,t.z),r=Math.abs(t.x)-5,a=.19*Xt.smoothstep(r,-.7,-.24)+(s?.club?.25*Xt.smoothstep(r,-.09,.95):0),o=s?.underground&&r>8.55;fe||(o?t.y=1.61+La(r):t.y=Xt.damp(t.y,1.61+a,13,i));const l=nn[3];l.lower.visible=s===l&&r>0,l.lower.visible&&l.beams.forEach((h,u)=>{h.rotation.x=.11+.16*Math.sin(Oe*.87+u*.73),h.rotation.z=(u<8?-.184*(u-3.5):-.48*(u-9.5))+.14*Math.sin(Oe*1.23+u*.47)}),H_(l,Oe,t),nn[5].lower.visible=s===nn[5]&&r>0,YM(nn[5],Oe);const c=s&&r>0,f=s?.velvet&&c?o?r<16.6?"VELVET  /  B1 STAIRS":"VELVET  /  LIVE STAGE":"VELVET  /  B1 → BACK RIGHT":o?r<16.6?"WOOD BALL  /  B1 STAIRS":"WOOD BALL  /  UNDERGROUND PARTY":s?.underground&&c?"WOOD BALL  /  B1 → BACK RIGHT":c?s.name+"  /  "+(s.club?"DJ CLUB":s.pool?"SNOOKER LOUNGE":"SPORTS BAR"):"";if(Bs.textContent!==f&&(Bs.textContent=f),qM(t,s,r),A_(t,Oe),zn.intensity=c?Math.min(1,r/3)*9:0,c&&(zn.position.set(s.side*9.3,2.8,s.z+(s.club?Math.cos(Oe*.93)*.86:0)),zn.color.set(s.club?s.color:16764315)),o){const h=r>16.55;zn.position.set(t.x,t.y+1.01,t.z),zn.color.set(h?16725622:16765357),zn.intensity=h?20:8,ue.intensity=h?65+9*Math.sin(Oe*13.4):0,h&&s.velvet?(zn.color.set(16768693),zn.intensity=6,Nl.forEach((u,d)=>{u.position.set(d<2?24.5+d*3:30.37,je+2.75,s.z+[-1.8,1.4,-1.22,1.22][d]),u.color.set([16755529,16772558,16728679,8490239][d]),u.intensity=d<2?13:9+2*Math.sin(Oe*1.82+d)}),ue.position.set(29,.19,s.z),ue.target.position.set(31,je+.65,s.z+.82*Math.sin(Oe)),ue.color.set(16768959),ue.intensity=28,ue.shadow.needsUpdate=!Fe):h&&(un&&zn.position.set(27,je+2.93,s.z),Nl.forEach((u,d)=>{u.position.set(d<2?25.3:28.8,je+2.63,s.z+(d%2?1.67:-1.67)),u.color.set([16711745,16717641,16713266,6638335][d]),u.intensity=18+4*Math.sin(Oe*6.7+d)}),ue.position.set(29.9,.22,s.z),ue.target.position.set(27.6+1.6*Math.sin(Oe),je,s.z+2.2*Math.sin(Oe*1.3)),ue.color.set(16716890),ue.shadow.needsUpdate=!Fe)}for(const{tile:h,venue:u}of af){const d=1.65+.27*Math.sin(Oe*2.2+u.z);h.material.color.setRGB(d,d,d)}}const ty=new E0,gr=new R;W_.then(async()=>{Ca(96,"Preparing lights and reflections"),await new Promise(i=>requestAnimationFrame(()=>i())),await Ke.compileAsync?.(ye,Nt),Ke.render(ye,Nt),Ca(100,"Ready"),requestAnimationFrame(()=>{EM.remove(),Ui(),qn=!0,Ke.setAnimationLoop(ey)})}).catch(i=>{console.error(i),Yu.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function ey(){const i=Math.min(ty.getDelta(),.06);if(Ce){P_(i);return}gr.set(Xi.x+Number(ti.has("KeyD"))-Number(ti.has("KeyA")),0,Xi.y+Number(ti.has("KeyS"))-Number(ti.has("KeyW"))),gr.clampLength(0,1).applyAxisAngle(Nt.up,Nt.rotation.y);const t=Ft.x,e=Ft.z;$_(i),Za(i,Ft.x-t,Ft.z-e),Gf(i),Wf(),Q_(i,Oe),G_(gr.lengthSq()>.001),Ke.render(ye,Nt)}
